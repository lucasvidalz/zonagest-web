"use server";

import { createOccurrence } from "@/lib/api/occurrences";
import { markNotificationRead } from "@/lib/api/notifications";
import { appendTaskHistory } from "@/lib/api/task-history";
import { patchTaskStatus } from "@/lib/api/tasks";
import type { OccurrenceCreateRequest, TaskStatus, TaskStatusPatch } from "@/lib/api/types";
import { requireWorker } from "@/lib/auth/server";
import { revalidatePath } from "next/cache";

export async function patchTaskStatusAction(
  taskId: string,
  patch: TaskStatusPatch,
  historyDesc?: string,
) {
  const { token } = await requireWorker();
  await patchTaskStatus(token, taskId, patch);
  if (historyDesc) {
    await appendTaskHistory(token, taskId, historyDesc);
  }
  revalidatePath("/worker");
  revalidatePath(`/worker/tasks/${taskId}`);
  revalidatePath(`/worker/tasks/${taskId}/execute`);
  revalidatePath("/worker/history");
}

export async function markTaskVisualizedAction(taskId: string) {
  await patchTaskStatusAction(taskId, { status: "VISUALIZADA" as TaskStatus });
}

export async function startTaskAction(taskId: string) {
  await patchTaskStatusAction(
    taskId,
    { status: "EM_ANDAMENTO" as TaskStatus },
    "Iniciou a tarefa",
  );
}

export async function pauseTaskAction(taskId: string, motivoPausa: string) {
  await patchTaskStatusAction(
    taskId,
    { status: "PAUSADA" as TaskStatus, motivoPausa },
    `Pausou: ${motivoPausa}`,
  );
}

export async function resumeTaskAction(taskId: string) {
  await patchTaskStatusAction(taskId, { status: "EM_ANDAMENTO" as TaskStatus });
}

export async function completeTaskAction(taskId: string, observacao?: string) {
  await patchTaskStatusAction(
    taskId,
    { status: "CONCLUIDA" as TaskStatus, observacao: observacao ?? null },
    "Concluiu a tarefa",
  );
}

export async function createOccurrenceAction(data: OccurrenceCreateRequest) {
  const { token } = await requireWorker();
  await createOccurrence(token, data);
  revalidatePath("/worker/occurrence");
}

export async function markNotificationReadWorkerAction(id: string) {
  const { token } = await requireWorker();
  await markNotificationRead(token, id);
  revalidatePath("/worker/notifications");
}
