"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { saveEnvironmentAction } from "@/lib/actions/admin";
import { ApiError } from "@/lib/api/client";
import type { WorkEnvironment } from "@/lib/api/types";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function EnvironmentForm({ env }: { env?: WorkEnvironment }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    try {
      await saveEnvironmentAction({
        id: env?.id ?? crypto.randomUUID(),
        nome: String(fd.get("nome")),
        codigo: String(fd.get("codigo")),
        unidade: String(fd.get("unidade")),
        setor: String(fd.get("setor")),
        tipo: String(fd.get("tipo")),
        descricao: String(fd.get("descricao")),
        criticidade: fd.get("criticidade") as WorkEnvironment["criticidade"],
        status: fd.get("status") as WorkEnvironment["status"],
      });
      router.push("/admin/environments");
      router.refresh();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Erro ao salvar.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="max-w-lg space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <Input label="Nome" name="nome" required defaultValue={env?.nome} />
      <Input label="Código" name="codigo" required defaultValue={env?.codigo} />
      <Input label="Unidade" name="unidade" required defaultValue={env?.unidade} />
      <Input label="Setor" name="setor" required defaultValue={env?.setor} />
      <Input label="Tipo" name="tipo" required defaultValue={env?.tipo} />
      <Textarea label="Descrição" name="descricao" rows={3} defaultValue={env?.descricao} />
      <Select label="Criticidade" name="criticidade" defaultValue={env?.criticidade ?? "MEDIA"}>
        <option value="BAIXA">Baixa</option>
        <option value="MEDIA">Média</option>
        <option value="ALTA">Alta</option>
        <option value="CRITICA">Crítica</option>
      </Select>
      <Select label="Status" name="status" defaultValue={env?.status ?? "ATIVO"}>
        <option value="ATIVO">Ativo</option>
        <option value="INATIVO">Inativo</option>
      </Select>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <Button type="submit" disabled={loading}>
        {loading ? "Salvando…" : "Salvar"}
      </Button>
    </form>
  );
}
