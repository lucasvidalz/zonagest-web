import { fetchTaskHistory } from "@/lib/api/task-history";
import { requireWorker } from "@/lib/auth/server";
import { formatMillis } from "@/lib/format";

export default async function WorkerHistoryPage() {
  const { token, user } = await requireWorker();
  const all = await fetchTaskHistory(token, user.id);
  const sorted = [...all].sort((a, b) => b.dataHoraMillis - a.dataHoraMillis);

  return (
    <>
      <h2 className="mb-6 text-xl font-semibold text-slate-900">Histórico</h2>
      <ul className="space-y-2">
        {sorted.map((h) => (
          <li
            key={h.id}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm"
          >
            <p className="text-slate-800">{h.descricao}</p>
            <p className="mt-1 text-xs text-slate-400">{formatMillis(h.dataHoraMillis)}</p>
          </li>
        ))}
      </ul>
      {sorted.length === 0 ? <p className="text-slate-600">Nenhum registro ainda.</p> : null}
    </>
  );
}
