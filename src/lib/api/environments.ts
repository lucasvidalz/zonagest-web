import { apiFetch } from "./client";
import type { PageParams, PagedResult } from "./pagination";
import { buildPageQuery } from "./pagination";
import type { WorkEnvironment } from "./types";

export function fetchEnvironments(token: string, params: PageParams = {}) {
  return apiFetch<PagedResult<WorkEnvironment>>(
    `/api/environments${buildPageQuery(params)}`,
    { token, cache: "no-store" },
  );
}

export function upsertEnvironment(token: string, body: WorkEnvironment) {
  return apiFetch<void>("/api/environments", {
    token,
    method: "POST",
    body: JSON.stringify(body),
  });
}

export function deleteEnvironment(token: string, id: string) {
  return apiFetch<void>(`/api/environments/${id}`, { token, method: "DELETE" });
}
