import axios from "axios";

const api = axios.create({ baseURL: "/api" });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auth
export const register    = (data) => api.post("/auth/register", data);
export const login       = (data) => api.post("/auth/login", data);
export const getMe       = ()     => api.get("/auth/me");

// Pins
export const getAllPins  = ()     => api.get("/pins");
export const getPin      = (id)   => api.get(`/pins/${id}`);
export const createPin   = (form) => api.post("/pins", form, { headers: { "Content-Type": "multipart/form-data" } });
export const deletePin   = (id)   => api.delete(`/pins/${id}`);
export const likePin     = (id)   => api.put(`/pins/${id}/like`);

// Users
export const getUser     = (id)   => api.get(`/users/${id}`);
export const getUserPins = (id)   => api.get(`/users/${id}/pins`);
export const updateProfile = (data) => api.put("/users/profile", data);

export default api;
