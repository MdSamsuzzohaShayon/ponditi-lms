/**
 * Pre-configured axios instance for client-side mutations.
 *
 * We use a relative baseURL (`''`) so requests are dispatched to the same origin
 * as the Next.js app. In sandbox preview the gateway forwards them to the backend
 * using the `XTransformPort` query parameter; in production the user can run a
 * reverse proxy or use Next.js rewrites to map /api/* → backend.
 *
 * Server-side reads in `app/page.tsx` use native fetch() with BACKEND_URL directly.
 */
import axios, { AxiosError } from 'axios';
import { BACKEND_PORT, BACKEND_URL } from './keys';

export default axios.create({
  baseURL: `${BACKEND_URL}/api`,
  withCredentials: true
});




export const adminApi = axios.create({
  baseURL: '',
  timeout: 15_000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Always tag requests with the backend port for the gateway router.
adminApi.interceptors.request.use((config) => {
  const separator = config.url?.includes('?') ? '&' : '?';
  config.url = `${config.url}${separator}XTransformPort=${BACKEND_PORT}`;
  return config;
});

// Surface a friendly error message from any backend error shape.
export function extractErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error)) {
    const axiosErr = error as AxiosError<{ msg?: string; message?: string; error?: string }>;
    return (
      axiosErr.response?.data?.msg ??
      axiosErr.response?.data?.message ??
      axiosErr.response?.data?.error ??
      (axiosErr.code === 'ECONNABORTED' ? 'Request timed out' : fallback)
    );
  }
  if (error instanceof Error) return error.message;
  return fallback;
}