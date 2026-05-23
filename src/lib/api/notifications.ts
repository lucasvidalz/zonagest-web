import { apiFetch } from "./client";
import type { PageParams, PagedResult } from "./pagination";
import { buildPageQuery } from "./pagination";
import type { Notification } from "./types";

export function fetchNotifications(token: string, params: PageParams = {}) {
  return apiFetch<PagedResult<Notification>>(
    `/api/notifications${buildPageQuery(params)}`,
    { token, cache: "no-store" },
  );
}

export function markNotificationRead(token: string, id: string) {
  return apiFetch<void>(`/api/notifications/${id}/read`, { token, method: "PATCH" });
}
