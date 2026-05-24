import { ChangePasswordForm } from "./change-password-form";
import { requireSession } from "@/lib/auth/server";
import { redirect } from "next/navigation";

export default async function ChangePasswordPage() {
  const session = await requireSession();
  if (!session.user.mustChangePassword) {
    redirect(session.user.profile === "ADMIN" ? "/admin" : "/worker");
  }
  return <ChangePasswordForm user={session.user} />;
}
