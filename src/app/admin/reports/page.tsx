import { PageHeader } from "@/components/page-header";
import { fetchReports } from "@/lib/api/reports";
import { requireAdmin } from "@/lib/auth/server";
import { TASK_STATUS_LABELS } from "@/lib/format";

export default async function ReportsPage() {
  const { token } = await requireAdmin();
  let report = null;
  try {
    report = await fetchReports(token);
  } catch {
    return (
      <>
        <PageHeader title="Relatórios" backHref="/admin/more" />
        <p className="text-sm text-amber-800">Não foi possível carregar relatórios.</p>
      </>
    );
  }

  return (
    <>
      <PageHeader title="Relatórios" backHref="/admin/more" />
      <div className="grid gap-6 md:grid-cols-2">
        <ReportBlock title="Concluídas por período" items={report.concluidasPorPeriodo} />
        <ReportBlock title="Atrasos por funcionário" items={report.atrasosPorFuncionario} />
        <ReportBlock title="Produtividade por ambiente" items={report.produtividadePorAmbiente} />
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <h3 className="mb-3 font-semibold text-slate-900">Distribuição por status</h3>
          <ul className="space-y-1 text-sm">
            {report.distribuicaoPorStatus.map((s) => (
              <li key={s.status} className="flex justify-between">
                <span>{TASK_STATUS_LABELS[s.status] ?? s.status}</span>
                <span className="font-medium">{s.count}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

function ReportBlock({
  title,
  items,
}: {
  title: string;
  items: { label: string; count: number }[];
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="mb-3 font-semibold text-slate-900">{title}</h3>
      <ul className="space-y-1 text-sm">
        {items.map((i) => (
          <li key={i.label} className="flex justify-between">
            <span className="text-slate-600">{i.label}</span>
            <span className="font-medium">{i.count}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
