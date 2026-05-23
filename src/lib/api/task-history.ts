import { apiFetch } from "./client";
import type { TaskHistoryEntry } from "./types";

export function fetchTaskHistory(token: string, userId?: string) {
  const q = userId ? `?userId=${encodeURIComponent(userId)}` : "";
  return apiFetch<TaskHistoryEntry[]>(`/api/task-history${q}`, {
    token,
    cache: "no-store",
  });
}

export function appendTaskHistory(token: string, taskId: string, descricao: string) {
  return apiFetch<void>(`/api/task-history/${taskId}`, {
    token,
    method: "POST",
    body: JSON.stringify({ descricao }),
  });
}
