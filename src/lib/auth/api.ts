import { getApiBaseUrl } from "@/lib/api/config";
import type { LoginResponse, User } from "@/lib/api/types";
import { ApiError } from "@/lib/api/client";

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterAdminRequest {
  fullName: string;
  email: string;
  password: string;
  matricula: string;
}

async function parseJsonResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let msg = res.statusText;
    try {
      const body = (await res.json()) as { message?: string };
      if (body.message) msg = body.message;
    } catch {
      /* ignore */
    }
    throw new ApiError(msg, res.status);
  }
  return (await res.json()) as T;
}

/** Login via rota Next (runtime) — não depende de NEXT_PUBLIC no build do browser. */
export async function login(body: LoginRequest) {
  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return parseJsonResponse<LoginResponse>(res);
}

export async function registerAdmin(body: RegisterAdminRequest) {
  const res = await fetch("/api/auth/register-admin", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return parseJsonResponse<LoginResponse>(res);
}

export function fetchMe(token: string) {
  return fetch(`${getApiBaseUrl()}/api/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  }).then((res) => parseJsonResponse<User>(res));
}
