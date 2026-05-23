import { apiFetch } from "./client";
import type { ReportSummary } from "./types";

export function fetchReports(token: string) {
  return apiFetch<ReportSummary>("/api/reports", { token, cache: "no-store" });
}
