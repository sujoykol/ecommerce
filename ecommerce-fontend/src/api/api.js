import axios from "axios";

// ✅ Base URLs (change only here)
const API_BASE_URL = "http://localhost:5000/api";
const IMAGE_BASE_URL = "http://localhost:5000/uploads";

// ✅ Axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ Optional: Request interceptor (for auth later)
api.interceptors.request.use(
  (config) => {
    // Example: attach token
    // const token = localStorage.getItem("token");
    // if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ Optional: Response interceptor (global error handling)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response || error.message);
    return Promise.reject(error);
  }
);

// ✅ Export everything
export const IMAGE_URL = IMAGE_BASE_URL;
export default api;