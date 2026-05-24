import { AUTH_COOKIE, USER_COOKIE } from "@/lib/auth/constants";
import type { User } from "@/lib/api/types";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC = ["/login", "/register"];
const CHANGE_PASSWORD_PATH = "/change-password";

/** Rotas de API que devem funcionar sem sessão ou durante troca de senha. */
function isPublicApi(pathname: string) {
  return (
    pathname === "/api/auth/session" ||
    pathname === "/api/auth/login" ||
    pathname === "/api/auth/register-admin" ||
    pathname === "/api/auth/change-password"
  );
}

function isChangePasswordRoute(pathname: string) {
  return pathname === CHANGE_PASSWORD_PATH || pathname.startsWith(`${CHANGE_PASSWORD_PATH}/`);
}

function readUser(req: NextRequest): User | null {
  const raw = req.cookies.get(USER_COOKIE)?.value;
  if (!raw) return null;
  try {
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(AUTH_COOKIE)?.value;
  const user = readUser(request);

  if (isPublicApi(pathname)) {
    return NextResponse.next();
  }

  if (token && user?.mustChangePassword) {
    if (!isChangePasswordRoute(pathname)) {
      return NextResponse.redirect(new URL(CHANGE_PASSWORD_PATH, request.url));
    }
    return NextResponse.next();
  }

  if (PUBLIC.some((p) => pathname.startsWith(p))) {
    if (token && user) {
      if (user.mustChangePassword) {
        return NextResponse.redirect(new URL(CHANGE_PASSWORD_PATH, request.url));
      }
      const dest = user.profile === "ADMIN" ? "/admin" : "/worker";
      return NextResponse.redirect(new URL(dest, request.url));
    }
    return NextResponse.next();
  }

  if (!token || !user) {
    const login = new URL("/login", request.url);
    login.searchParams.set("from", pathname);
    return NextResponse.redirect(login);
  }

  if (pathname.startsWith("/admin") && user.profile !== "ADMIN") {
    return NextResponse.redirect(new URL("/worker", request.url));
  }

  if (pathname.startsWith("/worker") && user.profile !== "FUNCIONARIO") {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|sw.js|manifest.json|icons).*)"],
};
