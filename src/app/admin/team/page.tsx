import { PageHeader } from "@/components/page-header";
import { loadEmployeesWithUsers } from "@/lib/data/employees";
import { requireAdmin } from "@/lib/auth/server";
import Link from "next/link";

export default async function TeamPage() {
  const { token } = await requireAdmin();
  let items: Awaited<ReturnType<typeof loadEmployeesWithUsers>> = [];
  let error: string | null = null;
  try {
    items = await loadEmployeesWithUsers(token);
  } catch {
    error = "Não foi possível carregar a equipe.";
  }

  return (
    <>
      <PageHeader
        title="Equipe"
        action={
          <Link
            href="/admin/team/new"
            className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700"
          >
            Novo funcionário
          </Link>
        }
      />
      {error ? <p className="text-sm text-amber-800">{error}</p> : null}
      {items.length === 0 && !error ? (
        <p className="text-slate-600">Nenhum funcionário cadastrado.</p>
      ) : (
        <ul className="space-y-2">
          {items.map(({ employee, user }) => (
            <li key={employee.id}>
              <Link
                href={`/admin/team/${employee.id}`}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm hover:border-teal-200"
              >
                <div>
                  <p className="font-medium text-slate-900">{user.name}</p>
                  <p className="text-sm text-slate-500">
                    {user.email} · {employee.cargo}
                  </p>
                </div>
                <span className="text-xs text-slate-400">→</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
