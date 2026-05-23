import { PageHeader } from "@/components/page-header";
import { Pagination } from "@/components/pagination";
import { DEFAULT_PAGE_SIZE, parsePage } from "@/lib/api/pagination";
import { loadEmployeesWithUsers } from "@/lib/data/employees";
import { requireAdmin } from "@/lib/auth/server";
import Link from "next/link";

export default async function TeamPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const sp = await searchParams;
  const page = parsePage(sp.page);
  const { token } = await requireAdmin();

  let result: Awaited<ReturnType<typeof loadEmployeesWithUsers>> | null = null;
  let error: string | null = null;
  try {
    result = await loadEmployeesWithUsers(token, { page, pageSize: DEFAULT_PAGE_SIZE });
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
      {result && result.items.length === 0 && !error ? (
        <p className="text-slate-600">Nenhum funcionário cadastrado.</p>
      ) : null}
      {result ? (
        <>
          <ul className="space-y-2">
            {result.items.map(({ employee, user }) => (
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
          <Pagination
            page={result.page}
            totalPages={result.totalPages}
            totalCount={result.totalCount}
            pageSize={result.pageSize}
            basePath="/admin/team"
          />
        </>
      ) : null}
    </>
  );
}
