import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { fetchEnvironments } from "@/lib/api/environments";
import { SELECT_PAGE_SIZE } from "@/lib/api/pagination";
import { fetchTaskById } from "@/lib/api/tasks";
import { requireWorker } from "@/lib/auth/server";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function WorkerTaskDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { token } = await requireWorker();
  const [task, envPage] = await Promise.all([
    fetchTaskById(token, id).catch(() => null),
    fetchEnvironments(token, { page: 1, pageSize: SELECT_PAGE_SIZE }),
  ]);
  if (!task) notFound();

  const envName = envPage.items.find((e) => e.id === task.ambienteId)?.nome ?? "—";
  const canExecute = !["CONCLUIDA", "CANCELADA"].includes(task.status);

  return (
    <>
      <PageHeader title={task.titulo} backHref="/worker" />
      <div className="mb-4 space-y-3 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <StatusBadge status={task.status} />
        <p className="text-sm text-slate-700">{task.descricao}</p>
        <p className="text-sm text-slate-500">Ambiente: {envName}</p>
      </div>
      {canExecute ? (
        <Link
          href={`/worker/tasks/${id}/execute`}
          className="inline-block rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700"
        >
          Abrir execução
        </Link>
      ) : null}
    </>
  );
}
