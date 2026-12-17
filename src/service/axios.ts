import axios from "axios";
import { getToken, removeToken } from "./tokenStorage";

export const api = axios.create({
  baseURL: "https://sky-ops-mu.vercel.app/api",
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = "Bearer " + token;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError<{ message: string }>(error)) {
      if (error.response) {
        const status = error.response.status;
        const url = error.config?.url ?? "";
        const isAuthRequest = url === "/login" || url === "/register";

        if ((status === 401 || status === 403) && !isAuthRequest) {
          removeToken();
          window.location.assign("/login");
        }
        error.message = error.response.data?.message ?? error.message;
      } else {
        error.message = "Server not reachable";
      }
    }
    return Promise.reject(error);
  },
);
