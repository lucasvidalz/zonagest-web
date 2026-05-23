import { NotificationList } from "@/components/notification-list";
import { fetchNotifications } from "@/lib/api/notifications";
import { requireWorker } from "@/lib/auth/server";

export default async function WorkerNotificationsPage() {
  const { token, user } = await requireWorker();
  const all = await fetchNotifications(token);
  const items = all.filter((n) => n.usuarioId === user.id);

  return (
    <>
      <h2 className="mb-6 text-xl font-semibold text-slate-900">Avisos</h2>
      <NotificationList items={items} mode="worker" />
    </>
  );
}
