/**
 * Frontend configuration — API base URL and other constants.
 * In development, point to your local backend.
 * In production, use the deployed backend URL.
 */
export const API_BASE_URL =
  (import.meta as any).env?.VITE_API_BASE_URL ||
  "http://localhost:3001/api";

export const AUTH_TOKEN_KEY = "dm_auth_token";
