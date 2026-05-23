import { DeleteEmployeeButton } from "@/components/delete-employee-button";
import { PageHeader } from "@/components/page-header";
import { fetchEmployees } from "@/lib/api/employees";
import { SELECT_PAGE_SIZE } from "@/lib/api/pagination";
import { fetchUsers } from "@/lib/api/users";
import { requireAdmin } from "@/lib/auth/server";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function EmployeeDetailPage({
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
      <PageHeader
        title={user.name}
        backHref="/admin/team"
        action={
          <div className="flex gap-2">
            <Link
              href={`/admin/team/${id}/edit`}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm hover:bg-white"
            >
              Editar
            </Link>
            <DeleteEmployeeButton id={id} />
          </div>
        }
      />
      <dl className="space-y-3 rounded-xl border border-slate-200 bg-white p-6 text-sm shadow-sm">
        <Row label="E-mail" value={user.email} />
        <Row label="Matrícula" value={user.matricula} />
        <Row label="Cargo" value={employee.cargo} />
        <Row label="Turno" value={employee.turno} />
        <Row label="Telefone" value={employee.telefone || "—"} />
        <Row label="Perfil" value={user.profile} />
        <Row label="Status" value={user.status} />
      </dl>
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-slate-500">{label}</dt>
      <dd className="font-medium text-slate-900">{value}</dd>
    </div>
  );
}
