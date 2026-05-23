import { AUTH_COOKIE, USER_COOKIE } from "@/lib/auth/constants";
import type { User } from "@/lib/api/types";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function HomePage() {
  const jar = await cookies();
  const token = jar.get(AUTH_COOKIE)?.value;
  const userRaw = jar.get(USER_COOKIE)?.value;
  if (!token || !userRaw) redirect("/login");

  let user: User;
  try {
    user = JSON.parse(userRaw) as User;
  } catch {
    redirect("/login");
  }

  redirect(user.profile === "ADMIN" ? "/admin" : "/worker");
}
