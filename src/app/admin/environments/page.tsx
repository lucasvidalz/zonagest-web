import { PageHeader } from "@/components/page-header";
import { Pagination } from "@/components/pagination";
import { fetchEnvironments } from "@/lib/api/environments";
import { DEFAULT_PAGE_SIZE, parsePage } from "@/lib/api/pagination";
import { requireAdmin } from "@/lib/auth/server";
import Link from "next/link";

export default async function EnvironmentsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const page = parsePage((await searchParams).page);
  const { token } = await requireAdmin();
  let envPage;
  try {
    envPage = await fetchEnvironments(token, { page, pageSize: DEFAULT_PAGE_SIZE });
  } catch {
    return <p className="text-sm text-amber-800">Não foi possível carregar ambientes.</p>;
  }

  return (
    <>
      <PageHeader
        title="Ambientes de trabalho"
        action={
          <Link
            href="/admin/environments/new"
            className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700"
          >
            Novo ambiente
          </Link>
        }
      />
      <ul className="space-y-2">
        {envPage.items.map((e) => (
          <li key={e.id}>
            <Link
              href={`/admin/environments/${e.id}`}
              className="flex justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm hover:border-teal-200"
            >
              <div>
                <p className="font-medium text-slate-900">{e.nome}</p>
                <p className="text-sm text-slate-500">
                  {e.codigo} · {e.setor} · {e.criticidade}
                </p>
              </div>
              <span className="text-xs text-slate-400">→</span>
            </Link>
          </li>
        ))}
      </ul>
      {envPage.items.length === 0 ? <p className="text-slate-600">Nenhum ambiente.</p> : null}
      <Pagination
        page={envPage.page}
        totalPages={envPage.totalPages}
        totalCount={envPage.totalCount}
        pageSize={envPage.pageSize}
        basePath="/admin/environments"
      />
    </>
  );
}
