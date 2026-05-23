const PRODUCTION_API_DEFAULT =
  "https://zonagest-api-production.up.railway.app";

function normalizeApiUrl(raw: string | undefined): string | null {
  if (raw == null) return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.startsWith("${")) return null;

  let url = trimmed.replace(/\/$/, "");
  if (!/^https?:\/\//i.test(url)) {
    url = `https://${url}`;
  }

  try {
    const parsed = new URL(url);
    if (!parsed.hostname) return null;
    return parsed.origin;
  } catch {
    return null;
  }
}

/** URL da API .NET — runtime no servidor; build-time no bundle do cliente (NEXT_PUBLIC_*). */
export function getApiBaseUrl(): string {
  const candidates =
    typeof window === "undefined"
      ? [process.env.API_URL, process.env.NEXT_PUBLIC_API_URL]
      : [process.env.NEXT_PUBLIC_API_URL];

  for (const raw of candidates) {
    const normalized = normalizeApiUrl(raw);
    if (normalized) return normalized;
  }

  if (process.env.NODE_ENV === "production") {
    return PRODUCTION_API_DEFAULT;
  }

  return "http://localhost:8080";
}
