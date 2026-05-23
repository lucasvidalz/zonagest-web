import { apiFetch } from "./client";
import type { PageParams, PagedResult } from "./pagination";
import { buildPageQuery } from "./pagination";
import type { TaskTemplate } from "./types";

export function fetchTaskTemplates(token: string, params: PageParams = {}) {
  return apiFetch<PagedResult<TaskTemplate>>(
    `/api/task-templates${buildPageQuery(params)}`,
    { token, cache: "no-store" },
  );
}

export function upsertTaskTemplate(token: string, body: TaskTemplate) {
  return apiFetch<void>("/api/task-templates", {
    token,
    method: "POST",
    body: JSON.stringify(body),
  });
}

export function deleteTaskTemplate(token: string, id: string) {
  return apiFetch<void>(`/api/task-templates/${id}`, { token, method: "DELETE" });
}
