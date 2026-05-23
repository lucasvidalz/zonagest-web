import { TaskTemplateForm } from "@/components/forms/task-template-form";
import { DeleteTemplateButton } from "@/components/delete-template-button";
import { PageHeader } from "@/components/page-header";
import { fetchEnvironments } from "@/lib/api/environments";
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
  const [templates, environments] = await Promise.all([
    fetchTaskTemplates(token),
    fetchEnvironments(token),
  ]);
  const template = templates.find((t) => t.id === id);
  if (!template) notFound();

  return (
    <>
      <PageHeader
        title="Editar tipo"
        backHref="/admin/task-types"
        action={<DeleteTemplateButton id={id} />}
      />
      <TaskTemplateForm template={template} environments={environments} />
    </>
  );
}
