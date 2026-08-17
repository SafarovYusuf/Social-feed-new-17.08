import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Avatar from "../components/Avatar.jsx";
import { api } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Profile() {
  const { currentUser, setCurrentUser } = useAuth();
  const [posts, setPosts] = useState([]);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(currentUser?.name ?? "");
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(currentUser?.avatar ?? "");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!currentUser) return;
    api
      .getPosts(1, 100)
      .then((data) => {
        const list = Array.isArray(data) ? data : (data.posts ?? []);
        setPosts(list.filter((p) => p.author?._id === currentUser._id));
      })
      .catch(() => setPosts([]));
  }, [currentUser]);

  function handleAvatarChange(e) {
    const file = e.target.files?.[0];
    if (file) {
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  }

  async function handleSaveProfile() {
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append("name", name);
      if (avatarFile) formData.append("avatar", avatarFile);
      const updated = await api.updateProfile(formData);
      setCurrentUser(updated);
      setEditing(false);
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="max-w-4xl mx-auto px-6 py-10">
      <div className="flex items-start gap-6 mb-10">
        <div className="relative">
          <Avatar src={avatarPreview} name={currentUser?.name} size={120} />
          {editing && (
            <label className="absolute bottom-0 right-0 bg-accent text-white rounded-full w-8 h-8 flex items-center justify-center text-sm cursor-pointer">
              ✎
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleAvatarChange}
              />
            </label>
          )}
        </div>

        <div className="flex-1 pt-2">
          {editing ? (
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="font-serif text-4xl font-semibold bg-transparent outline-none border-b border-line mb-3 w-full"
            />
          ) : (
            <h1 className="font-serif text-4xl font-semibold mb-3">
              {currentUser?.name}
            </h1>
          )}

          {editing ? (
            <div className="flex gap-3">
              <button
                onClick={handleSaveProfile}
                disabled={saving}
                className="px-4 py-2 rounded-full bg-accent text-white text-sm font-medium disabled:opacity-50"
              >
                {saving ? "Saqlanmoqda…" : "Saqlash"}
              </button>
              <button
                onClick={() => setEditing(false)}
                className="px-4 py-2 rounded-full border border-line text-sm"
              >
                Bekor qilish
              </button>
            </div>
          ) : (
            <button
              onClick={() => setEditing(true)}
              className="px-4 py-2 rounded-full border border-line text-sm font-medium flex items-center gap-2"
            >
              ⚙ Edit Profile
            </button>
          )}
        </div>
      </div>

      <div className="border-t border-line pt-8">
        <h2 className="font-serif text-2xl font-semibold mb-6">Your Entries</h2>

        {posts.length === 0 ? (
          <p className="text-muted">Hali postlaringiz yo'q.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <div
                key={post._id}
                className="bg-white rounded-xl2 border border-line overflow-hidden group"
              >
                <Link to={`/posts/${post._id}`}>
                  {post.coverImage && (
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-40 object-cover"
                    />
                  )}
                </Link>
                <div className="p-4">
                  {post.tags?.[0] && (
                    <span className="inline-block bg-accent-light text-accent text-xs font-medium px-2 py-1 rounded-full mb-2">
                      {post.tags[0]}
                    </span>
                  )}
                  <h3 className="font-serif text-lg font-semibold mb-2 leading-snug">
                    {post.title}
                  </h3>
                  <Link
                    to={`/posts/${post._id}/edit`}
                    className="text-sm text-accent font-medium"
                  >
                    Tahrirlash →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
