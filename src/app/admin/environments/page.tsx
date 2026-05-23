import { AppShell } from "@/components/app-shell";
import { requireAdmin } from "@/lib/auth/server";

export default async function AdminEnvironmentsPage() {
  const { user } = await requireAdmin();
  return (
    <AppShell
      user={user}
      title="Ambientes"
      nav={[{ href: "/admin", label: "Início" }, { href: "/admin/environments", label: "Ambientes" }]}
    >
      <p className="text-slate-600">Ambientes de trabalho — em construção.</p>
    </AppShell>
  );
}
