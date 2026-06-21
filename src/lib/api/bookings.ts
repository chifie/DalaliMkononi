import { get, post, put } from "./client";

export interface Booking {
  id: string;
  property_id: string;
  tenant_id: string;
  scheduled_at: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  notes: string | null;
  property_title: string | null;
  property_location: string | null;
  property_images: string[] | null;
  landlord_name: string | null;
  landlord_phone: string | null;
  tenant_name: string | null;
  tenant_phone: string | null;
  created_at: string;
  updated_at: string;
}

export async function createBooking(data: {
  property_id: string;
  scheduled_at: string;
  notes?: string;
}) {
  return post<{ message: string; booking: Booking }>("/bookings", data);
}

export async function getMyBookings(page = 1, limit = 20, status?: string) {
  let url = `/bookings?page=${page}&limit=${limit}`;
  if (status) url += `&status=${status}`;
  return get<{
    bookings: Booking[];
    pagination: { page: number; limit: number; total: number; totalPages: number };
  }>(url);
}

export async function getBooking(id: string) {
  return get<{ booking: Booking }>(`/bookings/${id}`);
}

export async function updateBookingStatus(id: string, status: string) {
  return put<{ message: string; booking: Booking }>(`/bookings/${id}/status`, { status });
}

export async function cancelBooking(id: string) {
  return put<{ message: string }>(`/bookings/${id}/cancel`);
}
