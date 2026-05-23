import { getApiBaseUrl } from "@/lib/api/config";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.text();
  const base = getApiBaseUrl();
  try {
    const res = await fetch(`${base}/api/auth/register-admin`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      cache: "no-store",
    });
    const text = await res.text();
    return new NextResponse(text || null, {
      status: res.status,
      headers: text ? { "Content-Type": "application/json" } : undefined,
    });
  } catch {
    return NextResponse.json(
      {
        message: "Não foi possível contactar a API. Verifique API_URL no Railway.",
        apiBase: base,
      },
      { status: 502 },
    );
  }
}
