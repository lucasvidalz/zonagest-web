import { OccurrenceForm } from "@/components/forms/occurrence-form";
import { fetchEnvironments } from "@/lib/api/environments";
import { SELECT_PAGE_SIZE } from "@/lib/api/pagination";
import { fetchTasks } from "@/lib/api/tasks";
import { requireWorker } from "@/lib/auth/server";

export default async function WorkerOccurrencePage({
  searchParams,
}: {
  searchParams: Promise<{ taskId?: string }>;
}) {
  const { taskId } = await searchParams;
  const { token } = await requireWorker();
  const [envPage, taskPage] = await Promise.all([
    fetchEnvironments(token, { page: 1, pageSize: SELECT_PAGE_SIZE }),
    fetchTasks(token, { page: 1, pageSize: SELECT_PAGE_SIZE }),
  ]);
  const tasks = taskPage.items;

  return (
    <>
      <h2 className="mb-6 text-xl font-semibold text-slate-900">Registrar ocorrência</h2>
      <OccurrenceForm
        environments={envPage.items}
        tasks={tasks}
        defaultTaskId={taskId}
      />
    </>
  );
}
