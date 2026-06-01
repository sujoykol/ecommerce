// src/services/authService.js
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL 
const API = axios.create({
  baseURL: API_URL, // Change if needed
  withCredentials: true, // Required for cookies (refresh token)
});

export const login = async (email, password) => {
  const res = await API.post("/api/login", { email, password });
  return res.data; // should return { accessToken, user }
};

export const logout = async () => {
  await API.post("/api/logout");
};

export const refreshToken = async () => {
  const res = await API.post("/api/refresh");
  return res.data.accessToken;
};
