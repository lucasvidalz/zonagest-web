/** Cookies httpOnly: Secure só quando a API é HTTPS (evita falha em npm start + localhost). */
export function sessionCookieOptions() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";
  const secure = apiUrl.startsWith("https://");
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure,
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  };
}
