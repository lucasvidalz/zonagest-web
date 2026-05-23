import Link from "next/link";

type Props = {
  page: number;
  totalPages: number;
  totalCount: number;
  pageSize: number;
  basePath: string;
  extraQuery?: Record<string, string | undefined>;
};

function hrefFor(
  basePath: string,
  page: number,
  pageSize: number,
  extra?: Record<string, string | undefined>,
) {
  const q = new URLSearchParams();
  q.set("page", String(page));
  q.set("pageSize", String(pageSize));
  if (extra) {
    for (const [k, v] of Object.entries(extra)) {
      if (v) q.set(k, v);
    }
  }
  const qs = q.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

export function Pagination({
  page,
  totalPages,
  totalCount,
  pageSize,
  basePath,
  extraQuery,
}: Props) {
  if (totalCount === 0) return null;

  const from = (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, totalCount);

  return (
    <nav
      className="mt-6 flex flex-col gap-3 border-t border-slate-200 pt-4 sm:flex-row sm:items-center sm:justify-between"
      aria-label="Paginação"
    >
      <p className="text-sm text-slate-600">
        {from}–{to} de {totalCount}
        {totalPages > 1 ? ` · página ${page} de ${totalPages}` : null}
      </p>
      <div className="flex flex-wrap gap-2">
        {page > 1 ? (
          <Link
            href={hrefFor(basePath, page - 1, pageSize, extraQuery)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
          >
            Anterior
          </Link>
        ) : (
          <span className="rounded-lg border border-slate-100 px-3 py-1.5 text-sm text-slate-400">
            Anterior
          </span>
        )}
        {page < totalPages ? (
          <Link
            href={hrefFor(basePath, page + 1, pageSize, extraQuery)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
          >
            Próxima
          </Link>
        ) : (
          <span className="rounded-lg border border-slate-100 px-3 py-1.5 text-sm text-slate-400">
            Próxima
          </span>
        )}
      </div>
    </nav>
  );
}
