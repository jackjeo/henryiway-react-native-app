import axios, { AxiosInstance } from "axios";

const API_BASE = process.env.API_BASE || "https://api.henryiway.com";

const client: AxiosInstance = axios.create({
  baseURL: API_BASE,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

client.interceptors.request.use((config) => {
  const token = "Bearer Token";
  if (token) {
    config.headers.Authorization = token;
  }
  return config;
});

client.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default client;
