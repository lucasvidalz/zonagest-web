import { PageHeader } from "@/components/page-header";
import { fetchTaskTemplates } from "@/lib/api/task-templates";
import { requireAdmin } from "@/lib/auth/server";
import Link from "next/link";

export default async function TaskTypesPage() {
  const { token } = await requireAdmin();
  const templates = await fetchTaskTemplates(token);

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
        {templates.map((t) => (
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
    </>
  );
}
