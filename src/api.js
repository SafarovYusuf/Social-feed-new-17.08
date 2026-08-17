export const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function authHeaders() {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(),
      ...options.headers,
    },
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || "So'rov bajarilmadi");
  }
  return res.json();
}

export const api = {
  register: (data) =>
    request(`/api/v1/auth/register`, {
      method: "POST",
      body: JSON.stringify(data),
    }),
  login: (data) =>
    request(`/api/v1/auth/login`, {
      method: "POST",
      body: JSON.stringify(data),
    }),
  getPosts: (page = 1, limit = 10) =>
    request(`/api/v1/posts?page=${page}&limit=${limit}`),
  getPost: (id) => request(`/api/v1/posts/${id}`),
  createPost: (data) =>
    request(`/api/v1/posts`, { method: "POST", body: JSON.stringify(data) }),
  updatePost: (id, data) =>
    request(`/api/v1/posts/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  deletePost: (id) => request(`/api/v1/posts/${id}`, { method: "DELETE" }),
  getComments: (postId) => request(`/api/v1/posts/${postId}/comments`),
  addComment: (postId, content) =>
    request(`/api/v1/posts/${postId}/comments`, {
      method: "POST",
      body: JSON.stringify({ content }),
    }),
  deleteComment: (id) =>
    request(`/api/v1/comments/${id}`, { method: "DELETE" }),
  getMe: () => request(`/api/v1/auth/me`),
  updateProfile: (formData) =>
    fetch(`${API_BASE_URL}/api/v1/auth/update`, {
      method: "PUT",
      headers: { ...authHeaders() },
      body: formData,
    }).then((res) => res.json()),
};
