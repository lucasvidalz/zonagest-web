import { TaskExecutePanel } from "@/components/forms/task-execute-panel";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { fetchTasks } from "@/lib/api/tasks";
import { requireWorker } from "@/lib/auth/server";
import { notFound } from "next/navigation";

export default async function TaskExecutePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { token, user } = await requireWorker();
  const tasks = await fetchTasks(token);
  const task = tasks.find((t) => t.id === id && t.responsavelUserId === user.id);
  if (!task) notFound();

  return (
    <>
      <PageHeader title="Executar tarefa" backHref={`/worker/tasks/${id}`} />
      <div className="mb-4 flex items-center gap-2">
        <span className="font-medium text-slate-900">{task.titulo}</span>
        <StatusBadge status={task.status} />
      </div>
      <TaskExecutePanel task={task} />
    </>
  );
}
