import { getApiBaseUrl } from "@/lib/api/config";

/** Cookies httpOnly: Secure só quando a API é HTTPS (evita falha em npm start + localhost). */
export function sessionCookieOptions() {
  const secure = getApiBaseUrl().startsWith("https://");
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure,
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  };
}
