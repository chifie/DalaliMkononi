import { get } from "./client";

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  icon: string | null;
  created_at: string;
}

export async function getAllCategories() {
  return get<{ categories: Category[] }>("/categories");
}

export async function getCategory(slug: string) {
  return get<{ category: Category }>(`/categories/${slug}`);
}

export async function getCategoryProperties(slug: string, page = 1, limit = 20) {
  return get<{
    properties: Record<string, unknown>[];
    pagination: { page: number; limit: number; total: number; totalPages: number };
  }>(`/categories/${slug}/properties?page=${page}&limit=${limit}`);
}
