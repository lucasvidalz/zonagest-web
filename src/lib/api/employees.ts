import { apiFetch } from "./client";
import type { PageParams, PagedResult } from "./pagination";
import { buildPageQuery } from "./pagination";
import type { Employee, EmployeeUpsertRequest } from "./types";

export function fetchEmployees(token: string, params: PageParams = {}) {
  return apiFetch<PagedResult<Employee>>(
    `/api/employees${buildPageQuery(params)}`,
    { token, cache: "no-store" },
  );
}

export function upsertEmployee(token: string, body: EmployeeUpsertRequest) {
  return apiFetch<void>("/api/employees", {
    token,
    method: "POST",
    body: JSON.stringify(body),
  });
}

export function deleteEmployee(token: string, id: string) {
  return apiFetch<void>(`/api/employees/${id}`, { token, method: "DELETE" });
}
