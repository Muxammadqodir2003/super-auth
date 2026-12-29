import axios from "axios";
import { BASE_URL } from ".";
import { getToken, setToken } from "@/lib/token";

const $api = axios.create({
  withCredentials: true,
  baseURL: BASE_URL,
});

$api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

$api.interceptors.response.use(
  (config) => {
    return config;
  },
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._isRetry) {
      originalRequest._isRetry = true;

      try {
        const { data } = await $api.post("/auth/refresh");
        setToken({ accessToken: data.accessToken });
        return $api.request(originalRequest);
      } catch {
        console.log("Not authorized");
      }
    }

    throw error;
  },
);

export default $api;
