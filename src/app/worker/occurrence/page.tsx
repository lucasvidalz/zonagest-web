import { OccurrenceForm } from "@/components/forms/occurrence-form";
import { fetchEnvironments } from "@/lib/api/environments";
import { fetchTasks } from "@/lib/api/tasks";
import { requireWorker } from "@/lib/auth/server";

export default async function WorkerOccurrencePage({
  searchParams,
}: {
  searchParams: Promise<{ taskId?: string }>;
}) {
  const { taskId } = await searchParams;
  const { token, user } = await requireWorker();
  const [environments, allTasks] = await Promise.all([
    fetchEnvironments(token),
    fetchTasks(token),
  ]);
  const tasks = allTasks.filter((t) => t.responsavelUserId === user.id);

  return (
    <>
      <h2 className="mb-6 text-xl font-semibold text-slate-900">Registrar ocorrência</h2>
      <OccurrenceForm
        environments={environments}
        tasks={tasks}
        defaultTaskId={taskId}
      />
    </>
  );
}
