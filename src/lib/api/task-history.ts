import { apiFetch } from "./client";
import type { PageParams, PagedResult } from "./pagination";
import { buildPageQuery } from "./pagination";
import type { TaskHistoryEntry } from "./types";

export function fetchTaskHistory(
  token: string,
  params: PageParams & { userId?: string } = {},
) {
  return apiFetch<PagedResult<TaskHistoryEntry>>(
    `/api/task-history${buildPageQuery(params)}`,
    { token, cache: "no-store" },
  );
}

export function appendTaskHistory(token: string, taskId: string, descricao: string) {
  return apiFetch<void>(`/api/task-history/${taskId}`, {
    token,
    method: "POST",
    body: JSON.stringify({ descricao }),
  });
}
