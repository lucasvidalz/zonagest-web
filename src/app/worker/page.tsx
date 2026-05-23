import { AppShell } from "@/components/app-shell";
import { apiFetch } from "@/lib/api/client";
import { requireWorker } from "@/lib/auth/server";

interface TaskItem {
  id: string;
  titulo: string;
  descricao: string;
  status: string;
  prioridade: string;
}

export default async function WorkerHomePage() {
  const { token, user } = await requireWorker();
  let tasks: TaskItem[] = [];
  let error: string | null = null;
  try {
    tasks = await apiFetch<TaskItem[]>("/api/tasks", { token, cache: "no-store" });
  } catch {
    error = "Não foi possível carregar suas tarefas.";
  }

  return (
    <AppShell
      user={user}
      title="Minhas tarefas"
      nav={[
        { href: "/worker", label: "Tarefas" },
        { href: "/worker/notifications", label: "Avisos" },
      ]}
    >
      {error ? (
        <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm">{error}</p>
      ) : tasks.length === 0 ? (
        <p className="text-slate-600">Nenhuma tarefa atribuída no momento.</p>
      ) : (
        <ul className="space-y-3">
          {tasks.map((t) => (
            <li
              key={t.id}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="font-semibold text-slate-900">{t.titulo}</h2>
                  <p className="mt-1 text-sm text-slate-600 line-clamp-2">{t.descricao}</p>
                </div>
                <span className="shrink-0 rounded-full bg-teal-50 px-2 py-0.5 text-xs font-medium text-teal-800">
                  {t.status}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </AppShell>
  );
}
