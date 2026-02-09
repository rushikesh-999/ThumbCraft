import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000", // ✅ MUST be backend
  withCredentials: true
});

export default api;
