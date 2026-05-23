import { Pagination } from "@/components/pagination";
import { DEFAULT_PAGE_SIZE, parsePage } from "@/lib/api/pagination";
import { fetchTaskHistory } from "@/lib/api/task-history";
import { requireWorker } from "@/lib/auth/server";
import { formatMillis } from "@/lib/format";

export default async function WorkerHistoryPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const page = parsePage((await searchParams).page);
  const { token, user } = await requireWorker();
  const historyPage = await fetchTaskHistory(token, {
    page,
    pageSize: DEFAULT_PAGE_SIZE,
    userId: user.id,
  });

  return (
    <>
      <h2 className="mb-6 text-xl font-semibold text-slate-900">Histórico</h2>
      <ul className="space-y-2">
        {historyPage.items.map((h) => (
          <li
            key={h.id}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm"
          >
            <p className="text-slate-800">{h.descricao}</p>
            <p className="mt-1 text-xs text-slate-400">{formatMillis(h.dataHoraMillis)}</p>
          </li>
        ))}
      </ul>
      {historyPage.items.length === 0 ? <p className="text-slate-600">Nenhum registro ainda.</p> : null}
      <Pagination
        page={historyPage.page}
        totalPages={historyPage.totalPages}
        totalCount={historyPage.totalCount}
        pageSize={historyPage.pageSize}
        basePath="/worker/history"
      />
    </>
  );
}
