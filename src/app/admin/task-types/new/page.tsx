import { TaskTemplateForm } from "@/components/forms/task-template-form";
import { PageHeader } from "@/components/page-header";
import { fetchEnvironments } from "@/lib/api/environments";
import { SELECT_PAGE_SIZE } from "@/lib/api/pagination";
import { requireAdmin } from "@/lib/auth/server";

export default async function NewTaskTypePage() {
  const { token } = await requireAdmin();
  const envPage = await fetchEnvironments(token, { page: 1, pageSize: SELECT_PAGE_SIZE });
  return (
    <>
      <PageHeader title="Novo tipo de tarefa" backHref="/admin/task-types" />
      <TaskTemplateForm environments={envPage.items} />
    </>
  );
}
