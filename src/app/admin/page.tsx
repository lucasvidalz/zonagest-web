import { AppShell } from "@/components/app-shell";
import { requireAdmin } from "@/lib/auth/server";
import { apiFetch } from "@/lib/api/client";

interface Dashboard {
  pendentes: number;
  emAndamento: number;
  concluidasHoje: number;
  atrasadas: number;
  ambientesCriticos: number;
  funcionariosAtivos: number;
}

export default async function AdminHomePage() {
  const { token, user } = await requireAdmin();

  let dashboard: Dashboard | null = null;
  let dashError: string | null = null;
  try {
    dashboard = await apiFetch<Dashboard>("/api/dashboard", { token, cache: "no-store" });
  } catch {
    dashError = "Não foi possível carregar o painel. Verifique se a API está no ar.";
  }

  const nav = [
    { href: "/admin", label: "Início" },
    { href: "/admin/tasks", label: "Tarefas" },
    { href: "/admin/team", label: "Equipe" },
    { href: "/admin/environments", label: "Ambientes" },
  ];

  return (
    <AppShell user={user} title="Painel do administrador" nav={nav}>
      {dashError ? (
        <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          {dashError}
        </p>
      ) : dashboard ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard label="Pendentes" value={dashboard.pendentes} />
          <StatCard label="Em andamento" value={dashboard.emAndamento} />
          <StatCard label="Concluídas hoje" value={dashboard.concluidasHoje} />
          <StatCard label="Atrasadas" value={dashboard.atrasadas} accent="red" />
          <StatCard label="Ambientes críticos" value={dashboard.ambientesCriticos} />
          <StatCard label="Funcionários ativos" value={dashboard.funcionariosAtivos} />
        </div>
      ) : null}
      <p className="mt-8 text-sm text-slate-500">
        Próximos passos: telas de equipe, ambientes, modelos de tarefa e relatórios (paridade com o app
        Android).
      </p>
    </AppShell>
  );
}

function StatCard({
  label,
  value,
  accent,
}: {
  label: string;
  value: number;
  accent?: "red";
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm text-slate-500">{label}</p>
      <p
        className={`mt-2 text-3xl font-bold ${accent === "red" ? "text-red-600" : "text-slate-900"}`}
      >
        {value}
      </p>
    </div>
  );
}
