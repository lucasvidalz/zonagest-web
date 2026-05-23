import { NotificationList } from "@/components/notification-list";
import { Pagination } from "@/components/pagination";
import { fetchNotifications } from "@/lib/api/notifications";
import { DEFAULT_PAGE_SIZE, parsePage } from "@/lib/api/pagination";
import { requireWorker } from "@/lib/auth/server";

export default async function WorkerNotificationsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const page = parsePage((await searchParams).page);
  const { token } = await requireWorker();
  const notifPage = await fetchNotifications(token, { page, pageSize: DEFAULT_PAGE_SIZE });

  return (
    <>
      <h2 className="mb-6 text-xl font-semibold text-slate-900">Avisos</h2>
      <NotificationList items={notifPage.items} mode="worker" />
      <Pagination
        page={notifPage.page}
        totalPages={notifPage.totalPages}
        totalCount={notifPage.totalCount}
        pageSize={notifPage.pageSize}
        basePath="/worker/notifications"
      />
    </>
  );
}
