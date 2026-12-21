import { get, post, put, del } from "./client";

export interface Invoice {
  id: string;
  tenant_id: string;
  landlord_id: string;
  property_id: string | null;
  property_title: string | null;
  property_location: string | null;
  tenant_name: string | null;
  tenant_phone: string | null;
  landlord_name: string | null;
  landlord_phone: string | null;
  amount: number;
  due_date: string;
  status: "pending" | "paid" | "overdue" | "cancelled";
  payment_method: string | null;
  payment_reference: string | null;
  paid_at: string | null;
  description: string | null;
  created_at: string;
  updated_at: string;
}

export interface InvoiceListResponse {
  invoices: Invoice[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export async function getMyInvoices(page = 1, limit = 20, status?: string) {
  let url = `/invoices?page=${page}&limit=${limit}`;
  if (status) url += `&status=${status}`;
  return get<InvoiceListResponse>(url);
}

export async function getInvoice(id: string) {
  return get<{ invoice: Invoice }>(`/invoices/${id}`);
}

export async function createInvoice(data: Record<string, unknown>) {
  return post<{ message: string; invoice: Invoice }>("/invoices", data);
}

export async function payInvoice(id: string, payment_method?: string, payment_reference?: string) {
  return put<{ message: string; invoice: Invoice }>(`/invoices/${id}/pay`, {
    payment_method,
    payment_reference,
  });
}

export async function updateInvoiceStatus(id: string, status: string) {
  return put<{ message: string; invoice: Invoice }>(`/invoices/${id}/status`, { status });
}

export async function deleteInvoice(id: string) {
  return del<{ message: string }>(`/invoices/${id}`);
}
