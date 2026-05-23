import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { fetchEnvironments } from "@/lib/api/environments";
import { fetchTasks } from "@/lib/api/tasks";
import { requireWorker } from "@/lib/auth/server";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function WorkerTaskDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { token, user } = await requireWorker();
  const [tasks, envs] = await Promise.all([fetchTasks(token), fetchEnvironments(token)]);
  const task = tasks.find((t) => t.id === id && t.responsavelUserId === user.id);
  if (!task) notFound();

  const envName = envs.find((e) => e.id === task.ambienteId)?.nome ?? "—";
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
