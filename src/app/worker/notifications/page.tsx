import { AppShell } from "@/components/app-shell";
import { requireWorker } from "@/lib/auth/server";

export default async function WorkerNotificationsPage() {
  const { user } = await requireWorker();
  return (
    <AppShell
      user={user}
      title="Avisos"
      nav={[
        { href: "/worker", label: "Tarefas" },
        { href: "/worker/notifications", label: "Avisos" },
      ]}
    >
      <p className="text-slate-600">Notificações — em construção.</p>
    </AppShell>
  );
}
