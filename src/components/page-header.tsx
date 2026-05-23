import Link from "next/link";

export function PageHeader({
  title,
  backHref,
  action,
}: {
  title: string;
  backHref?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        {backHref ? (
          <Link
            href={backHref}
            className="rounded-lg border border-slate-200 px-2 py-1 text-sm text-slate-600 hover:bg-white"
          >
            ← Voltar
          </Link>
        ) : null}
        <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
      </div>
      {action}
    </div>
  );
}
