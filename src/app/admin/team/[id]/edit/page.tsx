import { EmployeeForm } from "@/components/forms/employee-form";
import { PageHeader } from "@/components/page-header";
import { fetchEmployees } from "@/lib/api/employees";
import { SELECT_PAGE_SIZE } from "@/lib/api/pagination";
import { fetchUsers } from "@/lib/api/users";
import { requireAdmin } from "@/lib/auth/server";
import { notFound } from "next/navigation";

export default async function EditEmployeePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { token } = await requireAdmin();
  const [empPage, userPage] = await Promise.all([
    fetchEmployees(token, { page: 1, pageSize: SELECT_PAGE_SIZE }),
    fetchUsers(token, { page: 1, pageSize: SELECT_PAGE_SIZE }).catch(() => ({ items: [] })),
  ]);
  const employee = empPage.items.find((e) => e.id === id);
  const user = employee ? userPage.items.find((u) => u.id === employee.userId) : undefined;
  if (!employee || !user) notFound();

  return (
    <>
      <PageHeader title="Editar funcionário" backHref={`/admin/team/${id}`} />
      <EmployeeForm employee={employee} user={user} />
    </>
  );
}
