import { Link } from "react-router-dom";
import Avatar from "./Avatar.jsx";
import TagChip from "./TagChip.jsx";

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("uz-UZ", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function PostCard({ post }) {
  const excerpt =
    post.content?.length > 140
      ? `${post.content.slice(0, 140)}…`
      : post.content;

  return (
    <Link
      to={`/posts/${post._id}`}
      className="block bg-white rounded-xl2 border border-line overflow-hidden hover:shadow-lg transition-shadow"
    >
      {post.coverImage && (
        <img
          src={post.coverImage}
          alt={post.title}
          className="w-full h-64 object-cover"
        />
      )}

      <div className="p-6">
        {post.tags?.length > 0 && (
          <div className="flex gap-2 mb-3">
            {post.tags.slice(0, 2).map((tag, i) => (
              <TagChip key={tag} label={tag} primary={i === 0} />
            ))}
          </div>
        )}

        <h2 className="font-serif text-2xl font-semibold leading-snug mb-2">
          {post.title}
        </h2>

        <p className="text-muted mb-4">{excerpt}</p>

        <div className="border-t border-line pt-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar
              src={post.author?.avatar}
              name={post.author?.name}
              size={32}
            />
            <div className="text-sm">
              <p className="font-medium">{post.author?.name}</p>
              <p className="text-muted">{formatDate(post.createdAt)}</p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-muted text-sm">
            <span>💬</span>
            <span>{post.commentCount ?? 0}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
