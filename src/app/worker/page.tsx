import { StatusBadge } from "@/components/status-badge";
import { fetchTasks } from "@/lib/api/tasks";
import { requireWorker } from "@/lib/auth/server";
import Link from "next/link";

export default async function WorkerHomePage() {
  const { token, user } = await requireWorker();
  let tasks: Awaited<ReturnType<typeof fetchTasks>> = [];
  let error: string | null = null;
  try {
    const all = await fetchTasks(token);
    tasks = all.filter((t) => t.responsavelUserId === user.id);
  } catch {
    error = "Não foi possível carregar suas tarefas.";
  }

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-slate-900">Minhas tarefas</h2>
        <Link
          href="/worker/occurrence"
          className="rounded-lg border border-teal-200 bg-teal-50 px-3 py-1.5 text-sm font-medium text-teal-800"
        >
          Registrar ocorrência
        </Link>
      </div>
      {error ? (
        <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm">{error}</p>
      ) : tasks.length === 0 ? (
        <p className="text-slate-600">Nenhuma tarefa atribuída no momento.</p>
      ) : (
        <ul className="space-y-3">
          {tasks.map((t) => (
            <li key={t.id}>
              <Link
                href={`/worker/tasks/${t.id}`}
                className="block rounded-xl border border-slate-200 bg-white p-4 shadow-sm hover:border-teal-200"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-slate-900">{t.titulo}</h3>
                    <p className="mt-1 text-sm text-slate-600 line-clamp-2">{t.descricao}</p>
                  </div>
                  <StatusBadge status={t.status} />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
