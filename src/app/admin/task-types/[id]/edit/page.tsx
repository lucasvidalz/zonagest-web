import { TaskTemplateForm } from "@/components/forms/task-template-form";
import { DeleteTemplateButton } from "@/components/delete-template-button";
import { PageHeader } from "@/components/page-header";
import { fetchEnvironments } from "@/lib/api/environments";
import { SELECT_PAGE_SIZE } from "@/lib/api/pagination";
import { fetchTaskTemplates } from "@/lib/api/task-templates";
import { requireAdmin } from "@/lib/auth/server";
import { notFound } from "next/navigation";

export default async function EditTaskTypePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { token } = await requireAdmin();
  const [tplPage, envPage] = await Promise.all([
    fetchTaskTemplates(token, { page: 1, pageSize: SELECT_PAGE_SIZE }),
    fetchEnvironments(token, { page: 1, pageSize: SELECT_PAGE_SIZE }),
  ]);
  const template = tplPage.items.find((t) => t.id === id);
  if (!template) notFound();

  return (
    <>
      <PageHeader
        title="Editar tipo"
        backHref="/admin/task-types"
        action={<DeleteTemplateButton id={id} />}
      />
      <TaskTemplateForm template={template} environments={envPage.items} />
    </>
  );
}
