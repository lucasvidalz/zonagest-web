import { AssignTaskForm } from "@/components/forms/assign-task-form";
import { PageHeader } from "@/components/page-header";
import { fetchEnvironments } from "@/lib/api/environments";
import { fetchTaskTemplates } from "@/lib/api/task-templates";
import { fetchUsers } from "@/lib/api/users";
import { SELECT_PAGE_SIZE } from "@/lib/api/pagination";
import { requireAdmin } from "@/lib/auth/server";

export default async function AssignTaskPage() {
  const { token } = await requireAdmin();
  const [envPage, tplPage, userPage] = await Promise.all([
    fetchEnvironments(token, { page: 1, pageSize: SELECT_PAGE_SIZE }),
    fetchTaskTemplates(token, { page: 1, pageSize: SELECT_PAGE_SIZE }),
    fetchUsers(token, { page: 1, pageSize: SELECT_PAGE_SIZE }).catch(() => ({ items: [] })),
  ]);
  const workers = userPage.items.filter((u) => u.profile === "FUNCIONARIO" && u.status === "ATIVO");

  return (
    <>
      <PageHeader title="Atribuir tarefa" backHref="/admin/tasks" />
      <AssignTaskForm
        environments={envPage.items}
        templates={tplPage.items}
        workers={workers}
      />
    </>
  );
}
