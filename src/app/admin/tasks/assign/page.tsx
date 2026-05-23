import { AssignTaskForm } from "@/components/forms/assign-task-form";
import { PageHeader } from "@/components/page-header";
import { fetchEnvironments } from "@/lib/api/environments";
import { fetchTaskTemplates } from "@/lib/api/task-templates";
import { fetchUsers } from "@/lib/api/users";
import { requireAdmin } from "@/lib/auth/server";

export default async function AssignTaskPage() {
  const { token } = await requireAdmin();
  const [environments, templates, users] = await Promise.all([
    fetchEnvironments(token),
    fetchTaskTemplates(token),
    fetchUsers(token).catch(() => []),
  ]);
  const workers = users.filter((u) => u.profile === "FUNCIONARIO" && u.status === "ATIVO");

  return (
    <>
      <PageHeader title="Atribuir tarefa" backHref="/admin/tasks" />
      <AssignTaskForm environments={environments} templates={templates} workers={workers} />
    </>
  );
}
