import { PRIORITY_LABELS, TASK_STATUS_LABELS } from "@/lib/format";

const STATUS_COLORS: Record<string, string> = {
  PENDENTE: "bg-slate-100 text-slate-700",
  ATRIBUIDA: "bg-blue-50 text-blue-800",
  VISUALIZADA: "bg-indigo-50 text-indigo-800",
  EM_ANDAMENTO: "bg-amber-50 text-amber-900",
  PAUSADA: "bg-orange-50 text-orange-900",
  CONCLUIDA: "bg-emerald-50 text-emerald-800",
  ATRASADA: "bg-red-50 text-red-800",
  CANCELADA: "bg-slate-100 text-slate-500",
};

export function StatusBadge({ status }: { status: string }) {
  const label = TASK_STATUS_LABELS[status] ?? status;
  const color = STATUS_COLORS[status] ?? "bg-slate-100 text-slate-700";
  return (
    <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${color}`}>
      {label}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: string }) {
  const label = PRIORITY_LABELS[priority] ?? priority;
  return (
    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
      {label}
    </span>
  );
}
