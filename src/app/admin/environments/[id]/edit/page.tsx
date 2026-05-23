import { EnvironmentForm } from "@/components/forms/environment-form";
import { PageHeader } from "@/components/page-header";
import { fetchEnvironments } from "@/lib/api/environments";
import { requireAdmin } from "@/lib/auth/server";
import { notFound } from "next/navigation";

export default async function EditEnvironmentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { token } = await requireAdmin();
  const env = (await fetchEnvironments(token)).find((e) => e.id === id);
  if (!env) notFound();
  return (
    <>
      <PageHeader title="Editar ambiente" backHref={`/admin/environments/${id}`} />
      <EnvironmentForm env={env} />
    </>
  );
}
