import { NotificationList } from "@/components/notification-list";
import { PageHeader } from "@/components/page-header";
import { fetchNotifications } from "@/lib/api/notifications";
import { requireAdmin } from "@/lib/auth/server";

export default async function AdminNotificationsPage() {
  const { token, user } = await requireAdmin();
  const all = await fetchNotifications(token);
  const items = all.filter((n) => n.usuarioId === user.id);

  return (
    <>
      <PageHeader title="Notificações" backHref="/admin/more" />
      <NotificationList items={items} mode="admin" />
    </>
  );
}
