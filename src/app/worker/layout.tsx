import { AppNav } from "@/components/app-nav";
import { LogoutButton } from "@/components/logout-button";
import { WORKER_NAV } from "@/lib/nav";
import { requireWorker } from "@/lib/auth/server";
import Link from "next/link";

export default async function WorkerLayout({ children }: { children: React.ReactNode }) {
  const { user } = await requireWorker();

  return (
    <div className="flex min-h-full flex-col bg-slate-50">
      <header className="border-b border-slate-200 bg-white px-4 py-3 shadow-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
          <Link href="/worker">
            <p className="text-xs font-medium uppercase tracking-wide text-teal-700">
              ZonaGest
            </p>
            <p className="text-sm font-semibold text-slate-900">Funcionário</p>
          </Link>
          <div className="text-right text-sm">
            <p className="font-medium text-slate-900">{user.name}</p>
            <LogoutButton />
          </div>
        </div>
        <AppNav items={WORKER_NAV} />
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6">{children}</main>
    </div>
  );
}
