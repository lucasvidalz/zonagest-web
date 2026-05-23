import { apiFetch } from "./client";
import type { TaskCreateRequest, TaskItem, TaskStatusPatch } from "./types";

export function fetchTasks(token: string) {
  return apiFetch<TaskItem[]>("/api/tasks", { token, cache: "no-store" });
}

export function createTask(token: string, body: TaskCreateRequest) {
  return apiFetch<void>("/api/tasks", {
    token,
    method: "POST",
    body: JSON.stringify(body),
  });
}

export function patchTaskStatus(token: string, id: string, body: TaskStatusPatch) {
  return apiFetch<void>(`/api/tasks/${id}/status`, {
    token,
    method: "PATCH",
    body: JSON.stringify(body),
  });
}
