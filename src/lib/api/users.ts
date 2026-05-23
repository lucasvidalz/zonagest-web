import { apiFetch } from "./client";
import type { User } from "./types";

export function fetchUsers(token: string) {
  return apiFetch<User[]>("/api/users", { token, cache: "no-store" });
}

export function fetchUser(token: string, id: string) {
  return apiFetch<User>(`/api/users/${id}`, { token, cache: "no-store" });
}
