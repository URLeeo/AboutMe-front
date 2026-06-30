import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(value?: string | null) {
  if (!value) return "Present";
  return new Intl.DateTimeFormat("en", { month: "short", year: "numeric" }).format(new Date(value));
}

export function toDateInput(value?: string | null) {
  if (!value) return "";
  return value.slice(0, 10);
}

export function getProfileId(profile: { id?: string; ID?: string } | null | undefined) {
  return profile?.id ?? profile?.ID ?? "";
}

export function unwrapApiResponse<T>(response: unknown): T | null {
  if (!response || typeof response !== "object") return null;
  if ("data" in response) return (response as { data?: T | null }).data ?? null;
  return response as T;
}

export function getArrayFromResponse<T>(response: unknown): T[] {
  const data = unwrapApiResponse<unknown>(response);
  if (Array.isArray(data)) return data as T[];
  if (data && typeof data === "object" && "items" in data) {
    const items = (data as { items?: unknown }).items;
    return Array.isArray(items) ? items as T[] : [];
  }
  return [];
}

export function getErrorMessage(error: unknown, fallback = "Something went wrong") {
  if (error instanceof Error) return error.message;
  if (error && typeof error === "object" && "message" in error) {
    const message = (error as { message?: unknown }).message;
    if (typeof message === "string") return message;
  }
  return fallback;
}
