import { apiFetch } from "./client";
import type { Employee, EmployeeUpsertRequest } from "./types";

export function fetchEmployees(token: string) {
  return apiFetch<Employee[]>("/api/employees", { token, cache: "no-store" });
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
