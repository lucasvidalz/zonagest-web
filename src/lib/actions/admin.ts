"use server";

import { deleteEmployee, upsertEmployee } from "@/lib/api/employees";
import { deleteEnvironment, upsertEnvironment } from "@/lib/api/environments";
import { deleteTaskTemplate, upsertTaskTemplate } from "@/lib/api/task-templates";
import { createTask } from "@/lib/api/tasks";
import { markNotificationRead } from "@/lib/api/notifications";
import type {
  EmployeeUpsertRequest,
  TaskCreateRequest,
  TaskTemplate,
  WorkEnvironment,
} from "@/lib/api/types";
import { requireAdmin } from "@/lib/auth/server";
import { revalidatePath } from "next/cache";

export async function saveEmployeeAction(data: EmployeeUpsertRequest) {
  const { token } = await requireAdmin();
  await upsertEmployee(token, data);
  revalidatePath("/admin/team");
}

export async function deleteEmployeeAction(id: string) {
  const { token } = await requireAdmin();
  await deleteEmployee(token, id);
  revalidatePath("/admin/team");
}

export async function saveEnvironmentAction(data: WorkEnvironment) {
  const { token } = await requireAdmin();
  await upsertEnvironment(token, data);
  revalidatePath("/admin/environments");
}

export async function deleteEnvironmentAction(id: string) {
  const { token } = await requireAdmin();
  await deleteEnvironment(token, id);
  revalidatePath("/admin/environments");
}

export async function saveTaskTemplateAction(data: TaskTemplate) {
  const { token } = await requireAdmin();
  await upsertTaskTemplate(token, data);
  revalidatePath("/admin/task-types");
}

export async function deleteTaskTemplateAction(id: string) {
  const { token } = await requireAdmin();
  await deleteTaskTemplate(token, id);
  revalidatePath("/admin/task-types");
}

export async function assignTaskAction(data: TaskCreateRequest) {
  const { token } = await requireAdmin();
  await createTask(token, data);
  revalidatePath("/admin/tasks");
  revalidatePath("/admin/monitor");
}

export async function markNotificationReadAction(id: string) {
  const { token } = await requireAdmin();
  await markNotificationRead(token, id);
  revalidatePath("/admin/notifications");
}
