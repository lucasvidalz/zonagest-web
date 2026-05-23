import { apiFetch } from "./client";
import type { PageParams, PagedResult } from "./pagination";
import { buildPageQuery } from "./pagination";
import type { Occurrence, OccurrenceCreateRequest } from "./types";

export function fetchOccurrences(token: string, params: PageParams = {}) {
  return apiFetch<PagedResult<Occurrence>>(
    `/api/occurrences${buildPageQuery(params)}`,
    { token, cache: "no-store" },
  );
}

export function createOccurrence(token: string, body: OccurrenceCreateRequest) {
  return apiFetch<void>("/api/occurrences", {
    token,
    method: "POST",
    body: JSON.stringify(body),
  });
}
