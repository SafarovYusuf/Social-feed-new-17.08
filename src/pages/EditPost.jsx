import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import TagChip from "../components/TagChip.jsx";
import { api } from "../api.js";

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.getPost(id).then((post) => {
      setTitle(post.title);
      setContent(post.content);
      setCoverImage(post.coverImage ?? "");
      setTags(post.tags ?? []);
      setLoading(false);
    });
  }, [id]);

  function handleCoverChange(e) {
    const file = e.target.files?.[0];
    if (file) setCoverImage(URL.createObjectURL(file));
  }

  function addTag(e) {
    if (e.key === "Enter" && tagInput.trim()) {
      e.preventDefault();
      if (!tags.includes(tagInput.trim())) setTags([...tags, tagInput.trim()]);
      setTagInput("");
    }
  }

  async function handleUpdate() {
    setSaving(true);
    try {
      await api.updatePost(id, { title, content, coverImage, tags });
      navigate(`/posts/${id}`);
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p className="text-center py-20 text-muted">Yuklanmoqda…</p>;
  }

  return (
    <main className="max-w-2xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-serif text-3xl font-semibold">Edit Post</h1>
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="px-4 py-2 rounded-full border border-line text-sm"
          >
            Cancel
          </button>
          <button
            onClick={handleUpdate}
            disabled={saving}
            className="px-4 py-2 rounded-full bg-accent text-white text-sm font-medium disabled:opacity-50"
          >
            {saving ? "Yangilanmoqda…" : "Update"}
          </button>
        </div>
      </div>

      <div className="bg-white border border-line rounded-xl2 p-6">
        <label className="block rounded-xl2 overflow-hidden mb-6 cursor-pointer">
          {coverImage && (
            <img
              src={coverImage}
              alt=""
              className="w-full h-56 object-cover rounded-xl2"
            />
          )}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleCoverChange}
          />
        </label>

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full font-serif text-3xl font-semibold bg-transparent outline-none mb-6"
        />

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={10}
          className="w-full bg-transparent outline-none resize-none text-lg leading-relaxed mb-6"
        />

        <div className="border-t border-line pt-4">
          <p className="text-sm font-medium text-muted mb-2">Tags</p>
          <div className="flex items-center gap-2 flex-wrap">
            {tags.map((tag) => (
              <TagChip
                key={tag}
                label={tag}
                onRemove={() => setTags(tags.filter((t) => t !== tag))}
              />
            ))}
            <input
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={addTag}
              placeholder="Add a tag..."
              className="flex-1 min-w-[120px] bg-transparent outline-none text-sm"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
