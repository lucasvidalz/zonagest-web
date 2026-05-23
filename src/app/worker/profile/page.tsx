import { requireWorker } from "@/lib/auth/server";

export default async function WorkerProfilePage() {
  const { user } = await requireWorker();

  return (
    <>
      <h2 className="mb-6 text-xl font-semibold text-slate-900">Perfil</h2>
      <dl className="rounded-xl border border-slate-200 bg-white p-6 text-sm shadow-sm">
        <Row label="Nome" value={user.name} />
        <Row label="E-mail" value={user.email} />
        <Row label="Matrícula" value={user.matricula} />
        <Row label="Perfil" value="Funcionário" />
        <Row label="Status" value={user.status} />
      </dl>
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="mb-3">
      <dt className="text-slate-500">{label}</dt>
      <dd className="font-medium text-slate-900">{value}</dd>
    </div>
  );
}
