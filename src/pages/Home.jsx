import { useEffect, useState } from "react";
import PostCard from "../components/PostCard.jsx";
import { api } from "../api.js";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    api
      .getPosts(page, 10)
      .then((data) => {
        const list = Array.isArray(data) ? data : (data.posts ?? []);
        setPosts(list);
        setTotalPages(data.totalPages ?? 1);
        setError(null);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [page]);

  return (
    <main className="max-w-2xl mx-auto px-6 py-10">
      {loading && (
        <div className="space-y-6">
          {[1, 2].map((i) => (
            <div
              key={i}
              className="animate-pulse bg-white rounded-xl2 border border-line overflow-hidden"
            >
              <div className="h-64 bg-line" />
              <div className="p-6 space-y-3">
                <div className="h-4 w-24 bg-line rounded" />
                <div className="h-6 w-3/4 bg-line rounded" />
                <div className="h-4 w-full bg-line rounded" />
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && error && (
        <p className="text-center text-red-500 py-10">{error}</p>
      )}

      {!loading && !error && posts.length === 0 && (
        <p className="text-center text-muted py-10">
          Hozircha postlar yo'q — birinchi bo'lib ulashing.
        </p>
      )}

      {!loading && !error && (
        <div className="space-y-8">
          {posts.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-10 pt-6 border-t border-line">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-4 py-2 rounded-full border border-line text-sm disabled:opacity-40"
          >
            ← Previous
          </button>
          <span className="text-sm text-muted">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-4 py-2 rounded-full border border-line text-sm disabled:opacity-40"
          >
            Next →
          </button>
        </div>
      )}
    </main>
  );
}
