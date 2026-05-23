import { PageHeader } from "@/components/page-header";
import { PriorityBadge, StatusBadge } from "@/components/status-badge";
import { fetchEnvironments } from "@/lib/api/environments";
import { SELECT_PAGE_SIZE } from "@/lib/api/pagination";
import { fetchTaskById } from "@/lib/api/tasks";
import { fetchTaskTemplates } from "@/lib/api/task-templates";
import { fetchUsers } from "@/lib/api/users";
import { requireAdmin } from "@/lib/auth/server";
import { formatMillis } from "@/lib/format";
import { notFound } from "next/navigation";

export default async function TaskDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { token } = await requireAdmin();
  const [task, envPage, tplPage, userPage] = await Promise.all([
    fetchTaskById(token, id).catch(() => null),
    fetchEnvironments(token, { page: 1, pageSize: SELECT_PAGE_SIZE }),
    fetchTaskTemplates(token, { page: 1, pageSize: SELECT_PAGE_SIZE }),
    fetchUsers(token, { page: 1, pageSize: SELECT_PAGE_SIZE }).catch(() => ({ items: [] })),
  ]);
  if (!task) notFound();
  const envs = envPage.items;
  const templates = tplPage.items;
  const users = userPage.items;

  return (
    <>
      <PageHeader title={task.titulo} backHref="/admin/tasks" />
      <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex gap-2">
          <StatusBadge status={task.status} />
          <PriorityBadge priority={task.prioridade} />
        </div>
        <p className="text-sm text-slate-700">{task.descricao}</p>
        <dl className="grid gap-2 text-sm sm:grid-cols-2">
          <Row label="Ambiente" value={envs.find((e) => e.id === task.ambienteId)?.nome ?? "—"} />
          <Row label="Tipo" value={templates.find((t) => t.id === task.tipoTarefaId)?.nome ?? "—"} />
          <Row label="Responsável" value={users.find((u) => u.id === task.responsavelUserId)?.name ?? "—"} />
          <Row label="Prazo" value={formatMillis(task.prazoMillis)} />
          <Row label="Criada em" value={formatMillis(task.dataCriacaoMillis)} />
          {task.observacao ? <Row label="Observação" value={task.observacao} /> : null}
          {task.motivoPausa ? <Row label="Motivo pausa" value={task.motivoPausa} /> : null}
        </dl>
      </div>
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-slate-500">{label}</dt>
      <dd className="font-medium text-slate-900">{value}</dd>
    </div>
  );
}
