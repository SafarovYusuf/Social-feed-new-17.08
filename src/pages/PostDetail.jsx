import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Avatar from "../components/Avatar.jsx";
import TagChip from "../components/TagChip.jsx";
import CommentItem from "../components/CommentItem.jsx";
import { api } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function PostDetail() {
  const { currentUser } = useAuth();
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    Promise.all([api.getPost(id), api.getComments(id)])
      .then(([postData, commentData]) => {
        setPost(postData);
        setComments(Array.isArray(commentData) ? commentData : []);
      })
      .finally(() => setLoading(false));
  }, [id]);

  async function handleAddComment() {
    if (!newComment.trim()) return;
    const comment = await api.addComment(id, newComment.trim());
    setComments((c) => [comment, ...c]);
    setNewComment("");
  }

  async function handleDeleteComment(commentId) {
    await api.deleteComment(commentId);
    setComments((c) => c.filter((cm) => cm._id !== commentId));
  }

  async function handleDeletePost() {
    if (!confirm("Postni o'chirishga ishonchingiz komilmi?")) return;
    await api.deletePost(id);
    navigate("/");
  }

  if (loading) {
    return <p className="text-center py-20 text-muted">Yuklanmoqda…</p>;
  }

  if (!post) {
    return <p className="text-center py-20 text-muted">Post topilmadi.</p>;
  }

  const isAuthor = post.author?._id === currentUser?._id;

  return (
    <main className="max-w-2xl mx-auto px-6 py-10">
      {post.coverImage && (
        <img
          src={post.coverImage}
          alt={post.title}
          className="w-full h-80 object-cover rounded-xl2 mb-8"
        />
      )}

      <h1 className="font-serif text-4xl font-semibold leading-tight mb-6">
        {post.title}
      </h1>

      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Avatar
            src={post.author?.avatar}
            name={post.author?.name}
            size={40}
          />
          <div>
            <p className="font-medium">{post.author?.name}</p>
            <p className="text-sm text-muted">
              {new Date(post.createdAt).toLocaleDateString("uz-UZ", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </p>
          </div>
        </div>
        {isAuthor && (
          <div className="flex items-center gap-3 text-muted">
            <button
              onClick={() => navigate(`/posts/${id}/edit`)}
              aria-label="Postni tahrirlash"
              className="hover:text-ink"
            >
              ✏️
            </button>
            <button
              onClick={handleDeletePost}
              aria-label="Postni o'chirish"
              className="hover:text-red-500"
            >
              🗑
            </button>
          </div>
        )}
      </div>

      <div className="prose prose-lg max-w-none text-ink/90 leading-relaxed whitespace-pre-line mb-8">
        {post.content}
      </div>

      {post.tags?.length > 0 && (
        <div className="flex gap-2 flex-wrap mb-10">
          {post.tags.map((tag, i) => (
            <TagChip key={tag} label={tag} primary={i === 0} />
          ))}
        </div>
      )}

      <section className="bg-white border border-line rounded-xl2 p-6">
        <h2 className="font-serif text-2xl font-semibold mb-4">
          Responses ({comments.length})
        </h2>

        {currentUser ? (
          <>
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="What are your thoughts?"
              rows={3}
              className="w-full bg-paper border border-line rounded-xl2 p-4 outline-none resize-none mb-3"
            />
            <div className="flex justify-end mb-4">
              <button
                onClick={handleAddComment}
                className="px-5 py-2 rounded-full bg-accent text-white text-sm font-medium"
              >
                Post comment
              </button>
            </div>
          </>
        ) : (
          <p className="text-sm text-muted bg-paper border border-line rounded-xl2 p-4 mb-4">
            Izoh qoldirish uchun{" "}
            <Link to="/login" className="text-accent font-medium">
              kiring
            </Link>{" "}
            yoki{" "}
            <Link to="/register" className="text-accent font-medium">
              ro'yxatdan o'ting
            </Link>
            .
          </p>
        )}

        <div>
          {comments.map((c) => (
            <CommentItem
              key={c._id}
              comment={c}
              currentUserId={currentUser?._id}
              onDelete={handleDeleteComment}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
