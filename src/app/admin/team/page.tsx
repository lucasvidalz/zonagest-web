import { AppShell } from "@/components/app-shell";
import { requireAdmin } from "@/lib/auth/server";

export default async function AdminTeamPage() {
  const { user } = await requireAdmin();
  return (
    <AppShell user={user} title="Equipe" nav={[{ href: "/admin", label: "Início" }, { href: "/admin/team", label: "Equipe" }]}>
      <p className="text-slate-600">Cadastro de funcionários — em construção.</p>
    </AppShell>
  );
}
