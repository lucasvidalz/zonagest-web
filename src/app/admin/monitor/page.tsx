import { PageHeader } from "@/components/page-header";
import { Pagination } from "@/components/pagination";
import { StatusBadge } from "@/components/status-badge";
import { DEFAULT_PAGE_SIZE, parsePage } from "@/lib/api/pagination";
import { fetchTasks } from "@/lib/api/tasks";
import { requireAdmin } from "@/lib/auth/server";
import Link from "next/link";

export default async function MonitorPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const page = parsePage((await searchParams).page);
  const { token } = await requireAdmin();
  const taskPage = await fetchTasks(token, { page, pageSize: DEFAULT_PAGE_SIZE });

  return (
    <>
      <PageHeader title="Monitoramento" backHref="/admin/more" />
      <ul className="space-y-2">
        {taskPage.items.map((t) => (
          <li key={t.id}>
            <Link
              href={`/admin/tasks/${t.id}`}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm"
            >
              <span className="font-medium text-slate-900">{t.titulo}</span>
              <StatusBadge status={t.status} />
            </Link>
          </li>
        ))}
      </ul>
      <Pagination
        page={taskPage.page}
        totalPages={taskPage.totalPages}
        totalCount={taskPage.totalCount}
        pageSize={taskPage.pageSize}
        basePath="/admin/monitor"
      />
    </>
  );
}
