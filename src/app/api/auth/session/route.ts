import { AUTH_COOKIE, USER_COOKIE } from "@/lib/auth/constants";
import { sessionCookieOptions } from "@/lib/auth/cookie-options";
import type { User } from "@/lib/api/types";
import { NextResponse } from "next/server";

const cookieOptions = sessionCookieOptions();

export async function POST(request: Request) {
  const body = (await request.json()) as { accessToken: string; user: User };
  const response = NextResponse.json({ ok: true });
  response.cookies.set(AUTH_COOKIE, body.accessToken, cookieOptions);
  response.cookies.set(USER_COOKIE, JSON.stringify(body.user), cookieOptions);
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.delete(AUTH_COOKIE);
  response.cookies.delete(USER_COOKIE);
  return response;
}
