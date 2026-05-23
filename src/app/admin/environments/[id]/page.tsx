import { DeleteEnvironmentButton } from "@/components/delete-environment-button";
import { PageHeader } from "@/components/page-header";
import { fetchEnvironments } from "@/lib/api/environments";
import { SELECT_PAGE_SIZE } from "@/lib/api/pagination";
import { requireAdmin } from "@/lib/auth/server";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function EnvironmentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { token } = await requireAdmin();
  const envPage = await fetchEnvironments(token, { page: 1, pageSize: SELECT_PAGE_SIZE });
  const env = envPage.items.find((e) => e.id === id);
  if (!env) notFound();

  return (
    <>
      <PageHeader
        title={env.nome}
        backHref="/admin/environments"
        action={
          <div className="flex gap-2">
            <Link
              href={`/admin/environments/${id}/edit`}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm"
            >
              Editar
            </Link>
            <DeleteEnvironmentButton id={id} />
          </div>
        }
      />
      <dl className="space-y-2 rounded-xl border border-slate-200 bg-white p-6 text-sm shadow-sm">
        <Row label="Código" value={env.codigo} />
        <Row label="Unidade" value={env.unidade} />
        <Row label="Setor" value={env.setor} />
        <Row label="Tipo" value={env.tipo} />
        <Row label="Criticidade" value={env.criticidade} />
        <Row label="Status" value={env.status} />
        <Row label="Descrição" value={env.descricao || "—"} />
      </dl>
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-slate-500">{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  );
}
