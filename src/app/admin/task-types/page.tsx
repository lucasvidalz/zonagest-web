import { PageHeader } from "@/components/page-header";
import { Pagination } from "@/components/pagination";
import { fetchTaskTemplates } from "@/lib/api/task-templates";
import { DEFAULT_PAGE_SIZE, parsePage } from "@/lib/api/pagination";
import { requireAdmin } from "@/lib/auth/server";
import Link from "next/link";

export default async function TaskTypesPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const page = parsePage((await searchParams).page);
  const { token } = await requireAdmin();
  const templates = await fetchTaskTemplates(token, { page, pageSize: DEFAULT_PAGE_SIZE });

  return (
    <>
      <PageHeader
        title="Tipos de tarefa"
        backHref="/admin/more"
        action={
          <Link
            href="/admin/task-types/new"
            className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700"
          >
            Novo tipo
          </Link>
        }
      />
      <ul className="space-y-2">
        {templates.items.map((t) => (
          <li key={t.id}>
            <Link
              href={`/admin/task-types/${t.id}/edit`}
              className="block rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm hover:border-teal-200"
            >
              <p className="font-medium">{t.nome}</p>
              <p className="text-sm text-slate-500">
                {t.categoria} · {t.prioridade} · {t.duracaoEstimadaMinutos} min
              </p>
            </Link>
          </li>
        ))}
      </ul>
      <Pagination
        page={templates.page}
        totalPages={templates.totalPages}
        totalCount={templates.totalCount}
        pageSize={templates.pageSize}
        basePath="/admin/task-types"
      />
    </>
  );
}
