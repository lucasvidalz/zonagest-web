import { PageHeader } from "@/components/page-header";
import { Pagination } from "@/components/pagination";
import { fetchEnvironments } from "@/lib/api/environments";
import { fetchOccurrences } from "@/lib/api/occurrences";
import { DEFAULT_PAGE_SIZE, parsePage, SELECT_PAGE_SIZE } from "@/lib/api/pagination";
import { requireAdmin } from "@/lib/auth/server";
import { formatMillis, OCCURRENCE_TYPE_LABELS } from "@/lib/format";

export default async function AdminOccurrencesPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const page = parsePage((await searchParams).page);
  const { token } = await requireAdmin();
  const [occPage, envPage] = await Promise.all([
    fetchOccurrences(token, { page, pageSize: DEFAULT_PAGE_SIZE }),
    fetchEnvironments(token, { page: 1, pageSize: SELECT_PAGE_SIZE }),
  ]);
  const envMap = new Map(envPage.items.map((e) => [e.id, e.nome]));

  return (
    <>
      <PageHeader title="Ocorrências" backHref="/admin/more" />
      <ul className="space-y-2">
        {occPage.items.map((o) => (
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
      {occPage.items.length === 0 ? <p className="text-slate-600">Nenhuma ocorrência.</p> : null}
      <Pagination
        page={occPage.page}
        totalPages={occPage.totalPages}
        totalCount={occPage.totalCount}
        pageSize={occPage.pageSize}
        basePath="/admin/occurrences"
      />
    </>
  );
}
