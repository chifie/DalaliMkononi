import { get, put, del } from "./client";

export interface UserRecord {
  id: string;
  email: string;
  full_name: string;
  phone: string | null;
  role: "tenant" | "landlord" | "admin";
  avatar_url: string | null;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

export async function getProfile() {
  return get<{ user: UserRecord }>("/users/me");
}

export async function updateProfile(data: Record<string, unknown>) {
  return put<{ message: string; user: UserRecord }>("/users/me", data);
}

export async function getLandlords() {
  return get<{ landlords: UserRecord[] }>("/users/landlords");
}

export async function getAllUsers(page = 1, limit = 20, role?: string) {
  let url = `/users?page=${page}&limit=${limit}`;
  if (role) url += `&role=${role}`;
  return get<{
    users: UserRecord[];
    pagination: { page: number; limit: number; total: number; totalPages: number };
  }>(url);
}

export async function getUser(id: string) {
  return get<{ user: UserRecord }>(`/users/${id}`);
}

export async function deleteUser(id: string) {
  return del(`/users/${id}`);
}
