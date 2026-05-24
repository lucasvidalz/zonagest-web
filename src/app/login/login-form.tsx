"use client";

import { AuthPageShell } from "@/components/auth-page-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { login } from "@/lib/auth/api";
import { ApiError } from "@/lib/api/client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

export function LoginForm() {
  const searchParams = useSearchParams();
  const from = searchParams.get("from");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await login({ email: email.trim(), password });
      const sessionRes = await fetch("/api/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accessToken: res.accessToken, user: res.user }),
      });
      if (!sessionRes.ok) {
        throw new Error("Não foi possível gravar a sessão.");
      }
      if (res.user.mustChangePassword) {
        window.location.assign("/change-password");
        return;
      }
      const defaultDest = res.user.profile === "ADMIN" ? "/admin" : "/worker";
      const dest =
        from &&
        from.startsWith("/") &&
        !from.startsWith("/login") &&
        !from.startsWith("/api")
          ? from
          : defaultDest;
      window.location.assign(dest);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Não foi possível entrar.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthPageShell>
      <div className="mb-6 text-center sm:mb-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">
          ZonaGest
        </p>
        <h1 className="mt-2 text-2xl font-bold text-slate-900">Entrar</h1>
        <p className="mt-1 text-sm text-slate-500">
          Acesse com o e-mail cadastrado na sua organização.
        </p>
      </div>
      <form className="space-y-4" onSubmit={onSubmit}>
        <Input
          label="E-mail"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          label="Senha"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error ? (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
            {error}
          </p>
        ) : null}
        <Button type="submit" fullWidth disabled={loading}>
          {loading ? "Entrando…" : "Entrar"}
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-600">
        Primeiro acesso?{" "}
        <Link href="/register" className="font-semibold text-teal-700 hover:underline">
          Criar conta de administrador
        </Link>
      </p>
    </AuthPageShell>
  );
}
