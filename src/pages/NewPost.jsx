import { useState } from "react";
import { useNavigate } from "react-router-dom";
import TagChip from "../components/TagChip.jsx";
import { api } from "../api.js";

export default function NewPost() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState("");
  const [saving, setSaving] = useState(false);

  function handleCoverChange(e) {
    const file = e.target.files?.[0];
    if (file) setCoverImage(URL.createObjectURL(file));
  }

  function addTag(e) {
    if (e.key === "Enter" && tagInput.trim()) {
      e.preventDefault();
      if (!tags.includes(tagInput.trim())) {
        setTags([...tags, tagInput.trim()]);
      }
      setTagInput("");
    }
  }

  async function handlePublish() {
    if (!title.trim() || !content.trim()) return;
    setSaving(true);
    try {
      const post = await api.createPost({ title, content, coverImage, tags });
      navigate(`/posts/${post._id}`);
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="max-w-2xl mx-auto px-6 py-6">
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={() => navigate(-1)}
          className="text-2xl leading-none"
          aria-label="Yopish"
        >
          ×
        </button>
        <div className="flex items-center gap-6">
          <button className="text-sm text-muted hover:text-ink">
            Save Draft
          </button>
          <button
            onClick={handlePublish}
            disabled={saving}
            className="px-5 py-2 rounded-full bg-accent text-white text-sm font-medium disabled:opacity-50"
          >
            {saving ? "Nashr qilinmoqda…" : "Publish ➤"}
          </button>
        </div>
      </div>

      <label className="block border-2 border-dashed border-line rounded-xl2 bg-white/60 h-72 flex flex-col items-center justify-center cursor-pointer overflow-hidden mb-6">
        {coverImage ? (
          <img src={coverImage} alt="" className="w-full h-full object-cover" />
        ) : (
          <>
            <span className="text-3xl mb-2">🖼️</span>
            <span className="font-medium">Add a high-quality cover image</span>
            <span className="text-muted text-sm">1200×600 recommended</span>
          </>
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
        placeholder="Enter title..."
        className="w-full font-serif text-4xl font-semibold bg-transparent outline-none placeholder:text-ink/20 mb-6"
      />

      <div className="flex items-center gap-2 flex-wrap border-b border-line pb-4 mb-6">
        <span>🏷️</span>
        {tags.map((tag) => (
          <TagChip
            key={tag}
            label={tag}
            primary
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

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Start writing your story..."
        rows={12}
        className="w-full bg-transparent outline-none resize-none text-lg leading-relaxed placeholder:text-muted"
      />
    </main>
  );
}
