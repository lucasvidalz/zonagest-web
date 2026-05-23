import { PageHeader } from "@/components/page-header";
import { Pagination } from "@/components/pagination";
import { StatusBadge } from "@/components/status-badge";
import { fetchEnvironments } from "@/lib/api/environments";
import { DEFAULT_PAGE_SIZE, parsePage, SELECT_PAGE_SIZE } from "@/lib/api/pagination";
import { fetchTasks } from "@/lib/api/tasks";
import { fetchUsers } from "@/lib/api/users";
import type { TaskStatus } from "@/lib/api/types";
import { requireAdmin } from "@/lib/auth/server";
import { formatMillis } from "@/lib/format";
import Link from "next/link";

const STATUS_FILTERS: TaskStatus[] = [
  "PENDENTE",
  "ATRIBUIDA",
  "VISUALIZADA",
  "EM_ANDAMENTO",
  "PAUSADA",
  "CONCLUIDA",
  "ATRASADA",
  "CANCELADA",
];

export default async function AdminTasksPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; page?: string; pageSize?: string }>;
}) {
  const sp = await searchParams;
  const filterStatus = sp.status as TaskStatus | undefined;
  const page = parsePage(sp.page);
  const pageSize = sp.pageSize ? Number(sp.pageSize) : DEFAULT_PAGE_SIZE;
  const { token } = await requireAdmin();

  const [taskPage, envPage, userPage] = await Promise.all([
    fetchTasks(token, { page, pageSize, status: filterStatus }),
    fetchEnvironments(token, { page: 1, pageSize: SELECT_PAGE_SIZE }),
    fetchUsers(token, { page: 1, pageSize: SELECT_PAGE_SIZE }).catch(() => ({
      items: [],
    })),
  ]);

  const envMap = new Map(envPage.items.map((e) => [e.id, e.nome]));
  const userMap = new Map(userPage.items.map((u) => [u.id, u.name]));
  const extraQuery = filterStatus ? { status: filterStatus } : undefined;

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
        {STATUS_FILTERS.map((s) => (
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
        {taskPage.items.map((t) => (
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
                  <p className="text-xs text-slate-400">Prazo: {formatMillis(t.prazoMillis)}</p>
                </div>
                <StatusBadge status={t.status} />
              </div>
            </Link>
          </li>
        ))}
      </ul>
      {taskPage.items.length === 0 ? <p className="text-slate-600">Nenhuma tarefa.</p> : null}
      <Pagination
        page={taskPage.page}
        totalPages={taskPage.totalPages}
        totalCount={taskPage.totalCount}
        pageSize={taskPage.pageSize}
        basePath="/admin/tasks"
        extraQuery={extraQuery}
      />
    </>
  );
}
