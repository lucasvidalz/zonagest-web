import { apiFetch } from "./client";
import type { Occurrence, OccurrenceCreateRequest } from "./types";

export function fetchOccurrences(token: string) {
  return apiFetch<Occurrence[]>("/api/occurrences", { token, cache: "no-store" });
}

export function createOccurrence(token: string, body: OccurrenceCreateRequest) {
  return apiFetch<void>("/api/occurrences", {
    token,
    method: "POST",
    body: JSON.stringify(body),
  });
}
