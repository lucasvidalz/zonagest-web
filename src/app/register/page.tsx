"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { registerAdmin } from "@/lib/auth/api";
import { ApiError } from "@/lib/api/client";
import Link from "next/link";
import { useState } from "react";

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [matricula, setMatricula] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await registerAdmin({
        fullName: fullName.trim(),
        email: email.trim(),
        matricula: matricula.trim(),
        password,
      });
      const sessionRes = await fetch("/api/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accessToken: res.accessToken, user: res.user }),
      });
      if (!sessionRes.ok) {
        throw new Error("Não foi possível gravar a sessão.");
      }
      window.location.assign("/admin");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Não foi possível cadastrar.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-full flex-col items-center justify-center bg-gradient-to-b from-slate-900 via-slate-800 to-teal-900 px-4 py-12">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">
            ZonaGest
          </p>
          <h1 className="mt-2 text-2xl font-bold text-slate-900">Novo administrador</h1>
          <p className="mt-1 text-sm text-slate-500">
            Cada administrador tem um espaço isolado (equipe, ambientes e tarefas).
          </p>
        </div>
        <form className="space-y-4" onSubmit={onSubmit}>
          <Input label="Nome completo" required value={fullName} onChange={(e) => setFullName(e.target.value)} />
          <Input label="E-mail" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          <Input label="Matrícula" required value={matricula} onChange={(e) => setMatricula(e.target.value)} />
          <Input label="Senha (mín. 6)" type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} />
          {error ? (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
              {error}
            </p>
          ) : null}
          <Button type="submit" fullWidth disabled={loading}>
            {loading ? "Criando…" : "Criar conta"}
          </Button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-600">
          Já tem conta?{" "}
          <Link href="/login" className="font-semibold text-teal-700 hover:underline">
            Entrar
          </Link>
        </p>
      </div>
    </div>
  );
}
