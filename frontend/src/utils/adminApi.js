import axios from "axios";

// Separate instance for the Admin Panel: uses a Bearer token (from localStorage)
// instead of cookies, so the panel keeps working even when frontend & backend
// are deployed on different domains (cross-site cookies are often blocked).
const adminApi = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

adminApi.interceptors.request.use((config) => {
  const token = localStorage.getItem("ssc_admin_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default adminApi;
