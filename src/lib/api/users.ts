import { apiFetch } from "./client";
import type { PageParams, PagedResult } from "./pagination";
import { buildPageQuery } from "./pagination";
import type { User } from "./types";

export function fetchUsers(token: string, params: PageParams = {}) {
  return apiFetch<PagedResult<User>>(`/api/users${buildPageQuery(params)}`, {
    token,
    cache: "no-store",
  });
}

export function fetchUser(token: string, id: string) {
  return apiFetch<User>(`/api/users/${id}`, { token, cache: "no-store" });
}
