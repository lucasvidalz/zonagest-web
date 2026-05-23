"use client";

import { markNotificationReadAction } from "@/lib/actions/admin";
import { markNotificationReadWorkerAction } from "@/lib/actions/worker";
import type { Notification } from "@/lib/api/types";
import { formatMillis } from "@/lib/format";
import { useRouter } from "next/navigation";

export function NotificationList({
  items,
  mode,
}: {
  items: Notification[];
  mode: "admin" | "worker";
}) {
  const router = useRouter();

  async function markRead(id: string) {
    if (mode === "admin") {
      await markNotificationReadAction(id);
    } else {
      await markNotificationReadWorkerAction(id);
    }
    router.refresh();
  }

  if (items.length === 0) {
    return <p className="text-slate-600">Nenhuma notificação.</p>;
  }

  return (
    <ul className="space-y-2">
      {items.map((n) => (
        <li
          key={n.id}
          className={`rounded-xl border px-4 py-3 shadow-sm ${
            n.lida ? "border-slate-100 bg-slate-50" : "border-teal-100 bg-white"
          }`}
        >
          <button
            type="button"
            className="w-full text-left"
            onClick={() => !n.lida && markRead(n.id)}
          >
            <p className="font-medium text-slate-900">{n.titulo}</p>
            <p className="text-sm text-slate-600">{n.mensagem}</p>
            <p className="mt-1 text-xs text-slate-400">{formatMillis(n.dataHoraMillis)}</p>
          </button>
        </li>
      ))}
    </ul>
  );
}
