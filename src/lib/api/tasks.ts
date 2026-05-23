import { apiFetch } from "./client";
import type { PageParams } from "./pagination";
import { buildPageQuery } from "./pagination";
import type { PagedResult } from "./pagination";
import type { TaskCreateRequest, TaskItem, TaskStatus, TaskStatusPatch } from "./types";

export function fetchTasks(
  token: string,
  params: PageParams & { status?: TaskStatus } = {},
) {
  return apiFetch<PagedResult<TaskItem>>(
    `/api/tasks${buildPageQuery(params)}`,
    { token, cache: "no-store" },
  );
}

export function fetchTaskById(token: string, id: string) {
  return apiFetch<TaskItem>(`/api/tasks/${id}`, { token, cache: "no-store" });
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
