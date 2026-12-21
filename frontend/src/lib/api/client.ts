import { API_BASE_URL, AUTH_TOKEN_KEY } from "@/lib/config";

export class ApiError extends Error {
  status: number;
  data?: Record<string, unknown>;
  constructor(message: string, status: number, data?: Record<string, unknown>) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

function getResponseError(data: unknown): string | null {
  if (
    typeof data === "object" &&
    data !== null &&
    "error" in data &&
    typeof data.error === "string"
  ) {
    return data.error;
  }

  return null;
}

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(AUTH_TOKEN_KEY) || sessionStorage.getItem(AUTH_TOKEN_KEY);
}

export function setToken(token: string, persist: boolean) {
  if (typeof window === "undefined") return;
  const store = persist ? localStorage : sessionStorage;
  const other = persist ? sessionStorage : localStorage;
  store.setItem(AUTH_TOKEN_KEY, token);
  other.removeItem(AUTH_TOKEN_KEY);
}

export function clearToken() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(AUTH_TOKEN_KEY);
  sessionStorage.removeItem(AUTH_TOKEN_KEY);
}

export async function api<T = unknown>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = getToken();

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...((options.headers as Record<string, string>) || {}),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  let data: unknown;
  const text = await response.text();
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }

  if (!response.ok) {
    const message = getResponseError(data) || response.statusText;
    throw new ApiError(message, response.status, data as Record<string, unknown>);
  }

  return data as T;
}

export const get = <T = unknown>(endpoint: string) => api<T>(endpoint, { method: "GET" });
export const post = <T = unknown>(endpoint: string, body?: unknown) =>
  api<T>(endpoint, { method: "POST", body: body ? JSON.stringify(body) : undefined });
export const put = <T = unknown>(endpoint: string, body?: unknown) =>
  api<T>(endpoint, { method: "PUT", body: body ? JSON.stringify(body) : undefined });
export const del = <T = unknown>(endpoint: string) => api<T>(endpoint, { method: "DELETE" });
export const patch = <T = unknown>(endpoint: string, body?: unknown) =>
  api<T>(endpoint, { method: "PATCH", body: body ? JSON.stringify(body) : undefined });
