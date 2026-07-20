import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  headers: { "Content-Type": "application/json" },
});

// Attach token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("medicare_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ─── AUTH ──────────────────────────────────────────
export const authAPI = {
  login: (data) => API.post("/auth/login", data),
  signup: (data) => API.post("/auth/signup", data),
  forgotPassword: (data) => API.post("/auth/forgot-password", data),
};

// ─── DOCTORS ──────────────────────────────────────
export const doctorAPI = {
  getAll: (params) => API.get("/doctors", { params }),
  getById: (id) => API.get(`/doctors/${id}`),
  search: (query) => API.get("/doctors/search", { params: { q: query } }),
};

// ─── APPOINTMENTS ─────────────────────────────────
export const appointmentAPI = {
  book: (data) => API.post("/appointments", data),
  getSlots: (doctorId, date) =>
    API.get(`/appointments/slots/${doctorId}`, { params: { date } }),
  getUserAppointments: () => API.get("/appointments/my"),
};

// ─── MEDICINES (for FE Dev 2, but API layer ready) ──
export const medicineAPI = {
  getAll: (params) => API.get("/medicines", { params }),
  getById: (id) => API.get(`/medicines/${id}`),
};

// ─── ORDERS ───────────────────────────────────────
export const orderAPI = {
  create: (data) => API.post("/orders", data),
  getMyOrders: () => API.get("/orders/my"),
};

// ─── LAB TESTS ────────────────────────────────────
export const labTestAPI = {
  getAll: () => API.get("/lab-tests"),
  book: (data) => API.post("/lab-tests/book", data),
};

// ─── BLOGS ────────────────────────────────────────
export const blogAPI = {
  getAll: (params) => API.get("/blogs", { params }),
  getById: (id) => API.get(`/blogs/${id}`),
};

// ─── EMERGENCY ────────────────────────────────────
export const emergencyAPI = {
  getAll: () => API.get("/emergency-contacts"),
};

export default API;
