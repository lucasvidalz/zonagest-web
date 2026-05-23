import { PageHeader } from "@/components/page-header";
import Link from "next/link";

const LINKS = [
  { href: "/admin/task-types", label: "Tipos de tarefa", desc: "Modelos e checklists" },
  { href: "/admin/monitor", label: "Monitoramento", desc: "Todas as tarefas em tempo real" },
  { href: "/admin/reports", label: "Relatórios", desc: "Métricas e produtividade" },
  { href: "/admin/occurrences", label: "Ocorrências", desc: "Registros dos funcionários" },
  { href: "/admin/notifications", label: "Notificações", desc: "Avisos do sistema" },
  { href: "/admin/profile", label: "Perfil", desc: "Sua conta" },
];

export default function MorePage() {
  return (
    <>
      <PageHeader title="Mais" />
      <ul className="grid gap-3 sm:grid-cols-2">
        {LINKS.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="block rounded-xl border border-slate-200 bg-white p-4 shadow-sm hover:border-teal-200"
            >
              <p className="font-semibold text-slate-900">{l.label}</p>
              <p className="text-sm text-slate-500">{l.desc}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
