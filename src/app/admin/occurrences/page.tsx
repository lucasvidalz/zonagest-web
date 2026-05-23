import { PageHeader } from "@/components/page-header";
import { fetchEnvironments } from "@/lib/api/environments";
import { fetchOccurrences } from "@/lib/api/occurrences";
import { requireAdmin } from "@/lib/auth/server";
import { formatMillis, OCCURRENCE_TYPE_LABELS } from "@/lib/format";

export default async function AdminOccurrencesPage() {
  const { token } = await requireAdmin();
  const [occurrences, envs] = await Promise.all([
    fetchOccurrences(token),
    fetchEnvironments(token),
  ]);
  const envMap = new Map(envs.map((e) => [e.id, e.nome]));

  return (
    <>
      <PageHeader title="Ocorrências" backHref="/admin/more" />
      <ul className="space-y-2">
        {occurrences.map((o) => (
          <li
            key={o.id}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm"
          >
            <p className="font-medium text-slate-900">
              {OCCURRENCE_TYPE_LABELS[o.tipo] ?? o.tipo} · {o.status}
            </p>
            <p className="text-slate-600">{o.descricao}</p>
            <p className="mt-1 text-xs text-slate-400">
              {envMap.get(o.ambienteId) ?? "—"} · {formatMillis(o.dataHoraMillis)}
            </p>
          </li>
        ))}
      </ul>
      {occurrences.length === 0 ? <p className="text-slate-600">Nenhuma ocorrência.</p> : null}
    </>
  );
}
