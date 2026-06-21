import { api, setToken, clearToken } from "./client";

export interface LoginRequest {
  identifier: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  full_name: string;
  phone?: string;
  role?: "tenant" | "landlord";
}

export interface User {
  id: string;
  email: string;
  full_name: string;
  phone: string | null;
  role: "tenant" | "landlord" | "admin";
  avatar_url: string | null;
  is_verified: boolean;
  created_at: string;
}

export interface AuthResponse {
  message: string;
  user: User;
  token: string;
}

export async function login(data: LoginRequest, remember: boolean) {
  const res = await api<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  });
  setToken(res.token, remember);
  return res;
}

export async function register(data: RegisterRequest) {
  const res = await api<AuthResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  });
  setToken(res.token, true);
  return res;
}

export async function logout() {
  try {
    await api("/auth/logout", { method: "POST" });
  } catch {
    // ignore network errors on logout
  } finally {
    clearToken();
  }
}

export async function getMe() {
  return api<{ user: User }>("/auth/me", { method: "GET" });
}
