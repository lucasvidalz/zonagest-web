"use client";

import { AuthPageShell } from "@/components/auth-page-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { changePassword } from "@/lib/auth/change-password";
import { ApiError } from "@/lib/api/client";
import type { User } from "@/lib/api/types";
import { useState } from "react";

export function ChangePasswordForm({ user }: { user: User }) {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const fd = new FormData(e.currentTarget);
    const currentPassword = String(fd.get("currentPassword"));
    const newPassword = String(fd.get("newPassword"));
    const confirm = String(fd.get("confirmPassword"));

    if (newPassword.length < 6) {
      setError("A nova senha deve ter pelo menos 6 caracteres.");
      return;
    }
    if (newPassword !== confirm) {
      setError("A confirmação não coincide com a nova senha.");
      return;
    }

    setLoading(true);
    try {
      await changePassword({ currentPassword, newPassword });
      const dest = user.profile === "ADMIN" ? "/admin" : "/worker";
      window.location.assign(dest);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Não foi possível alterar a senha.");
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
        <h1 className="mt-2 text-2xl font-bold text-slate-900">Definir nova senha</h1>
        <p className="mt-1 text-sm text-slate-500">
          Olá, {user.name}. No primeiro acesso é obrigatório trocar a senha inicial definida pelo
          administrador.
        </p>
      </div>
      <form className="space-y-4" onSubmit={onSubmit}>
        <Input
          label="Senha atual (inicial)"
          name="currentPassword"
          type="password"
          autoComplete="current-password"
          required
        />
        <Input
          label="Nova senha"
          name="newPassword"
          type="password"
          autoComplete="new-password"
          required
          minLength={6}
        />
        <Input
          label="Confirmar nova senha"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          required
          minLength={6}
        />
        {error ? (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
            {error}
          </p>
        ) : null}
        <Button type="submit" fullWidth disabled={loading}>
          {loading ? "Salvando…" : "Continuar"}
        </Button>
      </form>
    </AuthPageShell>
  );
}
