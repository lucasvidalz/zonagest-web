import { getApiBaseUrl } from "@/lib/api/config";
import { AUTH_COOKIE, USER_COOKIE } from "@/lib/auth/constants";
import { sessionCookieOptions } from "@/lib/auth/cookie-options";
import type { User } from "@/lib/api/types";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.text();
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE)?.value;
  if (!token) {
    return NextResponse.json({ message: "Sessão expirada." }, { status: 401 });
  }

  const base = getApiBaseUrl();
  let res: Response;
  try {
    res = await fetch(`${base}/api/auth/change-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body,
      cache: "no-store",
    });
  } catch {
    return NextResponse.json(
      { message: "Não foi possível contactar a API." },
      { status: 502 },
    );
  }

  const text = await res.text();
  if (!res.ok) {
    return new NextResponse(text || JSON.stringify({ message: res.statusText }), {
      status: res.status,
      headers: { "Content-Type": "application/json" },
    });
  }

  const data = JSON.parse(text) as { message: string; user: User };
  const response = NextResponse.json(data);
  const opts = sessionCookieOptions();
  response.cookies.set(USER_COOKIE, JSON.stringify(data.user), opts);
  return response;
}
