import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      return;
    }
    api
      .getMe()
      .then(setCurrentUser)
      .catch(() => localStorage.removeItem("token"))
      .finally(() => setLoading(false));
  }, []);

  async function login({ email, password }) {
    const data = await api.login({ email, password });
    localStorage.setItem("token", data.token);
    setCurrentUser(data.user ?? data);
  }

  async function register({ name, email, password }) {
    const data = await api.register({ name, email, password });
    localStorage.setItem("token", data.token);
    setCurrentUser(data.user ?? data);
  }

  function logout() {
    localStorage.removeItem("token");
    setCurrentUser(null);
  }

  return (
    <AuthContext.Provider
      value={{ currentUser, setCurrentUser, loading, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
