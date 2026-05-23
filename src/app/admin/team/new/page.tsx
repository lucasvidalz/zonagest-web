import { EmployeeForm } from "@/components/forms/employee-form";
import { PageHeader } from "@/components/page-header";

export default function NewEmployeePage() {
  return (
    <>
      <PageHeader title="Novo funcionário" backHref="/admin/team" />
      <EmployeeForm isNew />
    </>
  );
}
