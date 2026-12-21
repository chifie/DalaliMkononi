import { get, post, put, del } from "./client";

export interface Property {
  id: string;
  title: string;
  description: string | null;
  price: number;
  location: string;
  address: string | null;
  bedrooms: number | null;
  bathrooms: number | null;
  area_sqm: number | null;
  category_id: string | null;
  category_name: string | null;
  category_slug: string | null;
  landlord_id: string;
  landlord_name: string | null;
  landlord_phone: string | null;
  landlord_avatar: string | null;
  status: string;
  vacant: boolean;
  is_verified: boolean;
  images: string[];
  amenities: string[];
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface PropertyListResponse {
  properties: Property[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export async function getAllProperties(params?: Record<string, string>) {
  const qs = params ? "?" + new URLSearchParams(params).toString() : "";
  return get<PropertyListResponse>(`/properties${qs}`);
}

export async function getFeaturedProperties(limit = 6) {
  return get<{ properties: Property[] }>(`/properties/featured?limit=${limit}`);
}

export async function getProperty(id: string) {
  return get<{ property: Property }>(`/properties/${id}`);
}

export async function getMyProperties(page = 1, limit = 20) {
  return get<PropertyListResponse>(`/properties/my?page=${page}&limit=${limit}`);
}

export async function createProperty(data: Record<string, unknown>) {
  return post<{ message: string; property: Property }>("/properties", data);
}

export async function updateProperty(id: string, data: Record<string, unknown>) {
  return put<{ message: string; property: Property }>(`/properties/${id}`, data);
}

export async function deleteProperty(id: string) {
  return del<{ message: string }>(`/properties/${id}`);
}
