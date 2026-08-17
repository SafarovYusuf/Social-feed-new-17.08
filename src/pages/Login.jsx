import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login({ email, password });
      navigate("/");
    } catch (err) {
      setError(err.message || "Email yoki parol noto'g'ri");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-[calc(100vh-64px)] flex items-center justify-center px-6 bg-gradient-to-b from-accent-light/40 to-paper">
      <div className="w-full max-w-sm bg-white border border-line rounded-xl2 p-8 shadow-sm">
        <h1 className="font-serif text-3xl font-semibold mb-1 text-center">
          SocialFeed
        </h1>
        <p className="text-muted text-center mb-6">Akkauntingizga kiring</p>

        {error && (
          <p className="text-sm text-red-500 bg-red-50 border border-red-100 rounded-lg px-3 py-2 mb-4">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-line rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-accent/40"
              placeholder="husan@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Parol</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-line rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-accent/40"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 rounded-full bg-accent text-white font-medium disabled:opacity-50"
          >
            {loading ? "Kirilmoqda…" : "Kirish"}
          </button>
        </form>

        <p className="text-center text-sm text-muted mt-6">
          Akkauntingiz yo'qmi?{" "}
          <Link to="/register" className="text-accent font-medium">
            Ro'yxatdan o'tish
          </Link>
        </p>
      </div>
    </main>
  );
}
