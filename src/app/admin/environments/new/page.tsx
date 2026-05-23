import { EnvironmentForm } from "@/components/forms/environment-form";
import { PageHeader } from "@/components/page-header";

export default function NewEnvironmentPage() {
  return (
    <>
      <PageHeader title="Novo ambiente" backHref="/admin/environments" />
      <EnvironmentForm />
    </>
  );
}
