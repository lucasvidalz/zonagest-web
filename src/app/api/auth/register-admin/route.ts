import { getApiBaseUrl } from "@/lib/api/config";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.text();
  const res = await fetch(`${getApiBaseUrl()}/api/auth/register-admin`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
  });
  const text = await res.text();
  return new NextResponse(text || null, {
    status: res.status,
    headers: text ? { "Content-Type": "application/json" } : undefined,
  });
}
