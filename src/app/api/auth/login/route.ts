import { getApiBaseUrl } from "@/lib/api/config";
import { NextResponse } from "next/server";

async function forwardToApi(path: string, request: Request) {
  const body = await request.text();
  let res: Response;
  try {
    res = await fetch(`${getApiBaseUrl()}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      cache: "no-store",
    });
  } catch {
    return NextResponse.json(
      { message: "Não foi possível contactar a API. Verifique API_URL no Railway." },
      { status: 502 },
    );
  }
  const text = await res.text();
  if (!text && res.status >= 400) {
    return NextResponse.json(
      { message: "Erro na API (sem detalhe). Confira Jwt__Key e logs do serviço da API." },
      { status: res.status },
    );
  }
  return new NextResponse(text || null, {
    status: res.status,
    headers: text ? { "Content-Type": "application/json" } : undefined,
  });
}

export async function POST(request: Request) {
  return forwardToApi("/api/auth/login", request);
}
