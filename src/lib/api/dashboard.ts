import { apiFetch } from "./client";
import type { DashboardSummary } from "./types";

export function fetchDashboard(token: string) {
  return apiFetch<DashboardSummary>("/api/dashboard", { token, cache: "no-store" });
}
