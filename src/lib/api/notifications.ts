import { apiFetch } from "./client";
import type { Notification } from "./types";

export function fetchNotifications(token: string) {
  return apiFetch<Notification[]>("/api/notifications", { token, cache: "no-store" });
}

export function markNotificationRead(token: string, id: string) {
  return apiFetch<void>(`/api/notifications/${id}/read`, { token, method: "PATCH" });
}
