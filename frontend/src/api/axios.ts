import axios from "axios";
import { getOrReuseKey } from "../lib/idempotency";
import { toApiError } from "./errorHandler";
let onUnauthorized: (() => void) | null = null;
let token:(() => string|null) | null = null;
export const setUnauthorizedHandler = (
  callback: () => void
) => {
  onUnauthorized = callback;
};
export const getToken = (
  callback: () => string|null
) => {token=callback}
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(async (config) => {

  const key = await getOrReuseKey(config.data);
  if (config.method?.toLowerCase() === "post") {
    config.headers.set("Idempotency-Key", key);
  }

  if (
    config.url !== "/auth/register" &&
    config.url !== "/auth/login"){
    config.headers.set("Authorization", `Bearer ${token?.() ?? ""}`);
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      onUnauthorized?.();
    }

    return Promise.reject(toApiError(error));
  }
);

export default api;