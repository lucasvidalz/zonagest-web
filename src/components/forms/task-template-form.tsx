"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { saveTaskTemplateAction } from "@/lib/actions/admin";
import { ApiError } from "@/lib/api/client";
import type { TaskTemplate, WorkEnvironment } from "@/lib/api/types";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function TaskTemplateForm({
  template,
  environments,
}: {
  template?: TaskTemplate;
  environments: WorkEnvironment[];
}) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    const checklist = String(fd.get("checklist") || "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    try {
      await saveTaskTemplateAction({
        id: template?.id ?? crypto.randomUUID(),
        nome: String(fd.get("nome")),
        descricao: String(fd.get("descricao")),
        categoria: String(fd.get("categoria")),
        prioridade: fd.get("prioridade") as TaskTemplate["prioridade"],
        duracaoEstimadaMinutos: Number(fd.get("duracao")) || 30,
        ambienteCompativelId: String(fd.get("ambienteId") || "") || null,
        exigeChecklist: fd.get("exigeChecklist") === "on",
        exigeEvidencia: fd.get("exigeEvidencia") === "on",
        status: (fd.get("status") as TaskTemplate["status"]) || "ATIVO",
        checklistItens: checklist,
      });
      router.push("/admin/task-types");
      router.refresh();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Erro ao salvar.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="max-w-lg space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <Input label="Nome" name="nome" required defaultValue={template?.nome} />
      <Textarea label="Descrição" name="descricao" rows={2} defaultValue={template?.descricao} />
      <Input label="Categoria" name="categoria" required defaultValue={template?.categoria} />
      <Select label="Prioridade" name="prioridade" defaultValue={template?.prioridade ?? "MEDIA"}>
        <option value="BAIXA">Baixa</option>
        <option value="MEDIA">Média</option>
        <option value="ALTA">Alta</option>
        <option value="CRITICA">Crítica</option>
      </Select>
      <Input
        label="Duração estimada (min)"
        name="duracao"
        type="number"
        min={1}
        defaultValue={template?.duracaoEstimadaMinutos ?? 30}
      />
      <Select label="Ambiente compatível" name="ambienteId" defaultValue={template?.ambienteCompativelId ?? ""}>
        <option value="">— Nenhum —</option>
        {environments.map((e) => (
          <option key={e.id} value={e.id}>
            {e.nome}
          </option>
        ))}
      </Select>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="exigeChecklist" defaultChecked={template?.exigeChecklist} />
        Exige checklist
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="exigeEvidencia" defaultChecked={template?.exigeEvidencia} />
        Exige evidência
      </label>
      <Textarea
        label="Itens do checklist (um por linha)"
        name="checklist"
        rows={4}
        defaultValue={template?.checklistItens?.join("\n")}
      />
      <Select label="Status" name="status" defaultValue={template?.status ?? "ATIVO"}>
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
