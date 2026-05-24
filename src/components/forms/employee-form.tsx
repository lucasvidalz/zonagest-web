"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { saveEmployeeAction } from "@/lib/actions/admin";
import { ApiError } from "@/lib/api/client";
import type { Employee, User, UserProfile } from "@/lib/api/types";
import { useRouter } from "next/navigation";
import { useState } from "react";

type Props = {
  employee?: Employee;
  user?: User;
  isNew?: boolean;
};

export function EmployeeForm({ employee, user, isNew }: Props) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    if (isNew) {
      const pwd = String(fd.get("password") || "");
      if (pwd.length < 6) {
        setError("Informe uma senha inicial com pelo menos 6 caracteres.");
        setLoading(false);
        return;
      }
    }
    try {
      await saveEmployeeAction({
        employeeId: employee?.id ?? null,
        userId: user?.id ?? null,
        name: String(fd.get("name")),
        email: String(fd.get("email")),
        matricula: String(fd.get("matricula")),
        cargo: String(fd.get("cargo")),
        turno: String(fd.get("turno")),
        telefone: String(fd.get("telefone")),
        profile: (fd.get("profile") as UserProfile) || "FUNCIONARIO",
        initialPassword: isNew ? String(fd.get("password") || "") : null,
        ambientesVinculadosIds: employee?.ambientesVinculadosIds ?? [],
      });
      router.push("/admin/team");
      router.refresh();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Erro ao salvar.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="max-w-lg space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <Input label="Nome" name="name" required defaultValue={user?.name} />
      <Input label="E-mail" name="email" type="email" required defaultValue={user?.email} />
      <Input label="Matrícula" name="matricula" required defaultValue={user?.matricula} />
      <Input label="Cargo" name="cargo" required defaultValue={employee?.cargo} />
      <Input label="Turno" name="turno" required defaultValue={employee?.turno} />
      <Input label="Telefone" name="telefone" defaultValue={employee?.telefone} />
      {isNew ? (
        <>
          <Input
            label="Senha inicial"
            name="password"
            type="password"
            required
            minLength={6}
            autoComplete="new-password"
            placeholder="Mínimo 6 caracteres"
          />
          <p className="-mt-2 text-xs text-slate-500">
            O funcionário usará esta senha no primeiro acesso e será obrigado a defini-la uma nova.
          </p>
        </>
      ) : (
        <Select label="Perfil" name="profile" defaultValue={user?.profile ?? "FUNCIONARIO"}>
          <option value="FUNCIONARIO">Funcionário</option>
          <option value="ADMIN">Administrador</option>
        </Select>
      )}
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <Button type="submit" disabled={loading}>
        {loading ? "Salvando…" : "Salvar"}
      </Button>
    </form>
  );
}
