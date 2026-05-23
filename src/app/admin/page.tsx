import { fetchDashboard } from "@/lib/api/dashboard";
import { requireAdmin } from "@/lib/auth/server";

export default async function AdminHomePage() {
  const { token } = await requireAdmin();

  let dashboard = null;
  let dashError: string | null = null;
  try {
    dashboard = await fetchDashboard(token);
  } catch {
    dashError = "Não foi possível carregar o painel. Verifique se a API está no ar.";
  }

  return (
    <>
      <h2 className="mb-6 text-xl font-semibold text-slate-900">Painel</h2>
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
    </>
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
