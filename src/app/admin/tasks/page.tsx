import { AppShell } from "@/components/app-shell";
import { requireAdmin } from "@/lib/auth/server";

export default async function AdminTasksPage() {
  const { user } = await requireAdmin();
  return (
    <AppShell
      user={user}
      title="Tarefas"
      nav={[
        { href: "/admin", label: "Início" },
        { href: "/admin/tasks", label: "Tarefas" },
        { href: "/admin/team", label: "Equipe" },
      ]}
    >
      <p className="text-slate-600">Listagem e criação de tarefas — em construção.</p>
    </AppShell>
  );
}
