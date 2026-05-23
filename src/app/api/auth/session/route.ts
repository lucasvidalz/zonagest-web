import { AUTH_COOKIE, USER_COOKIE } from "@/lib/auth/constants";
import type { User } from "@/lib/api/types";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = (await request.json()) as { accessToken: string; user: User };
  const jar = await cookies();
  jar.set(AUTH_COOKIE, body.accessToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  jar.set(USER_COOKIE, JSON.stringify(body.user), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return NextResponse.json({ ok: true });
}

export async function DELETE() {
  const jar = await cookies();
  jar.delete(AUTH_COOKIE);
  jar.delete(USER_COOKIE);
  return NextResponse.json({ ok: true });
}
