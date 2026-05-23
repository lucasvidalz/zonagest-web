import { NotificationList } from "@/components/notification-list";
import { PageHeader } from "@/components/page-header";
import { Pagination } from "@/components/pagination";
import { fetchNotifications } from "@/lib/api/notifications";
import { DEFAULT_PAGE_SIZE, parsePage } from "@/lib/api/pagination";
import { requireAdmin } from "@/lib/auth/server";

export default async function AdminNotificationsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const page = parsePage((await searchParams).page);
  const { token } = await requireAdmin();
  const notifPage = await fetchNotifications(token, { page, pageSize: DEFAULT_PAGE_SIZE });

  return (
    <>
      <PageHeader title="Notificações" backHref="/admin/more" />
      <NotificationList items={notifPage.items} mode="admin" />
      <Pagination
        page={notifPage.page}
        totalPages={notifPage.totalPages}
        totalCount={notifPage.totalCount}
        pageSize={notifPage.pageSize}
        basePath="/admin/notifications"
      />
    </>
  );
}
