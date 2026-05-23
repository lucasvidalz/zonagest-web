import { AUTH_COOKIE, USER_COOKIE } from "@/lib/auth/constants";
import type { User } from "@/lib/api/types";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function requireSession(): Promise<{ token: string; user: User }> {
  const jar = await cookies();
  const token = jar.get(AUTH_COOKIE)?.value;
  const raw = jar.get(USER_COOKIE)?.value;
  if (!token || !raw) redirect("/login");
  try {
    const user = JSON.parse(raw) as User;
    return { token, user };
  } catch {
    redirect("/login");
  }
}

export async function requireAdmin() {
  const session = await requireSession();
  if (session.user.profile !== "ADMIN") redirect("/worker");
  return session;
}

export async function requireWorker() {
  const session = await requireSession();
  if (session.user.profile !== "FUNCIONARIO") redirect("/admin");
  return session;
}
