import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { fetchTasks } from "@/lib/api/tasks";
import { requireAdmin } from "@/lib/auth/server";
import Link from "next/link";

export default async function MonitorPage() {
  const { token } = await requireAdmin();
  const tasks = await fetchTasks(token);

  return (
    <>
      <PageHeader title="Monitoramento" backHref="/admin/more" />
      <ul className="space-y-2">
        {tasks.map((t) => (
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
    </>
  );
}
