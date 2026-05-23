const PRODUCTION_API_DEFAULT =
  "https://zonagest-api-production.up.railway.app";

/** URL da API .NET — runtime no servidor; build-time no bundle do cliente (NEXT_PUBLIC_*). */
export function getApiBaseUrl(): string {
  const url =
    (typeof window === "undefined"
      ? process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL
      : process.env.NEXT_PUBLIC_API_URL) ??
    (process.env.NODE_ENV === "production"
      ? PRODUCTION_API_DEFAULT
      : "http://localhost:8080");

  return url.replace(/\/$/, "");
}
