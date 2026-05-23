import { TaskTemplateForm } from "@/components/forms/task-template-form";
import { PageHeader } from "@/components/page-header";
import { fetchEnvironments } from "@/lib/api/environments";
import { requireAdmin } from "@/lib/auth/server";

export default async function NewTaskTypePage() {
  const { token } = await requireAdmin();
  const environments = await fetchEnvironments(token);
  return (
    <>
      <PageHeader title="Novo tipo de tarefa" backHref="/admin/task-types" />
      <TaskTemplateForm environments={environments} />
    </>
  );
}
