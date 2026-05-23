import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { fetchEnvironments } from "@/lib/api/environments";
import { fetchTasks } from "@/lib/api/tasks";
import { fetchUsers } from "@/lib/api/users";
import { requireAdmin } from "@/lib/auth/server";
import { formatMillis } from "@/lib/format";
import Link from "next/link";

export default async function AdminTasksPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status: filterStatus } = await searchParams;
  const { token } = await requireAdmin();
  const [tasks, envs, users] = await Promise.all([
    fetchTasks(token),
    fetchEnvironments(token),
    fetchUsers(token).catch(() => []),
  ]);

  const envMap = new Map(envs.map((e) => [e.id, e.nome]));
  const userMap = new Map(users.map((u) => [u.id, u.name]));

  const filtered = filterStatus
    ? tasks.filter((t) => t.status === filterStatus)
    : tasks;

  const statuses = [...new Set(tasks.map((t) => t.status))];

  return (
    <>
      <PageHeader
        title="Tarefas"
        action={
          <Link
            href="/admin/tasks/assign"
            className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700"
          >
            Atribuir tarefa
          </Link>
        }
      />
      <div className="mb-4 flex flex-wrap gap-2">
        <Link
          href="/admin/tasks"
          className={`rounded-full px-3 py-1 text-xs ${!filterStatus ? "bg-teal-600 text-white" : "bg-slate-100"}`}
        >
          Todas
        </Link>
        {statuses.map((s) => (
          <Link
            key={s}
            href={`/admin/tasks?status=${s}`}
            className={`rounded-full px-3 py-1 text-xs ${filterStatus === s ? "bg-teal-600 text-white" : "bg-slate-100"}`}
          >
            {s}
          </Link>
        ))}
      </div>
      <ul className="space-y-2">
        {filtered.map((t) => (
          <li key={t.id}>
            <Link
              href={`/admin/tasks/${t.id}`}
              className="block rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm hover:border-teal-200"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-medium text-slate-900">{t.titulo}</p>
                  <p className="text-sm text-slate-500">
                    {envMap.get(t.ambienteId) ?? "—"} · {userMap.get(t.responsavelUserId) ?? "—"}
                  </p>
                  <p className="text-xs text-slate-400">
                    Prazo: {formatMillis(t.prazoMillis)}
                  </p>
                </div>
                <StatusBadge status={t.status} />
              </div>
            </Link>
          </li>
        ))}
      </ul>
      {filtered.length === 0 ? <p className="text-slate-600">Nenhuma tarefa.</p> : null}
    </>
  );
}
