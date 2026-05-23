"use client";

import type { User } from "@/lib/api/types";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Props = {
  user: User;
  title: string;
  children: React.ReactNode;
  nav?: { href: string; label: string }[];
};

export function AppShell({ user, title, children, nav = [] }: Props) {
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/session", { method: "DELETE" });
    router.replace("/login");
    router.refresh();
  }

  return (
    <div className="flex min-h-full flex-col bg-slate-50">
      <header className="border-b border-slate-200 bg-white px-4 py-3 shadow-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-teal-700">
              ZonaGest
            </p>
            <h1 className="text-lg font-semibold text-slate-900">{title}</h1>
          </div>
          <div className="flex items-center gap-3 text-right text-sm">
            <div>
              <p className="font-medium text-slate-900">{user.name}</p>
              <p className="text-slate-500">{user.profile === "ADMIN" ? "Administrador" : "Funcionário"}</p>
            </div>
            <button
              type="button"
              onClick={logout}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-slate-600 hover:bg-slate-50"
            >
              Sair
            </button>
          </div>
        </div>
        {nav.length > 0 ? (
          <nav className="mx-auto mt-3 flex max-w-5xl gap-2 overflow-x-auto pb-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-teal-50 hover:text-teal-800"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        ) : null}
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6">{children}</main>
    </div>
  );
}
