import { getApiBaseUrl } from "@/lib/api/config";
import { NextResponse } from "next/server";

async function forwardToApi(path: string, request: Request) {
  const body = await request.text();
  const base = getApiBaseUrl();
  const target = `${base}${path}`;

  let res: Response;
  try {
    res = await fetch(target, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      cache: "no-store",
    });
  } catch (err) {
    const hint =
      base.includes("localhost") || base.includes("127.0.0.1")
        ? " API_URL no Railway do web não pode ser localhost."
        : " Confira API_URL (ex.: https://zonagest-api-production.up.railway.app).";
    console.error("[auth/login] fetch failed", { target, err });
    return NextResponse.json(
      {
        message: `Não foi possível contactar a API.${hint}`,
        apiBase: base,
      },
      { status: 502 },
    );
  }

  const text = await res.text();
  if (!text && res.status >= 400) {
    return NextResponse.json(
      {
        message:
          "A API respondeu sem corpo. No serviço da API, defina Jwt__Key com pelo menos 32 caracteres e faça redeploy.",
        apiBase: base,
      },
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
