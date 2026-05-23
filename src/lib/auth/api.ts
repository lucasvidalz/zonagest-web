import { apiFetch } from "@/lib/api/client";
import type { LoginResponse, User } from "@/lib/api/types";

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

export function login(body: LoginRequest) {
  return apiFetch<LoginResponse>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export function registerAdmin(body: RegisterAdminRequest) {
  return apiFetch<LoginResponse>("/api/auth/register-admin", {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export function fetchMe(token: string) {
  return apiFetch<User>("/api/auth/me", { token });
}
