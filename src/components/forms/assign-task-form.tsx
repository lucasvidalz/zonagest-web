"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { assignTaskAction } from "@/lib/actions/admin";
import { ApiError } from "@/lib/api/client";
import type { TaskTemplate, User, WorkEnvironment } from "@/lib/api/types";
import { hoursFromNow } from "@/lib/format";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function AssignTaskForm({
  environments,
  templates,
  workers,
}: {
  environments: WorkEnvironment[];
  templates: TaskTemplate[];
  workers: User[];
}) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    const hours = Number(fd.get("prazoHoras")) || 24;
    const templateId = String(fd.get("tipoTarefaId"));
    const template = templates.find((t) => t.id === templateId);
    try {
      await assignTaskAction({
        titulo: String(fd.get("titulo")),
        descricao: String(fd.get("descricao")),
        ambienteId: String(fd.get("ambienteId")),
        tipoTarefaId: templateId,
        responsavelUserId: String(fd.get("responsavelUserId")),
        prioridade: (fd.get("prioridade") || template?.prioridade || "MEDIA") as
          | "BAIXA"
          | "MEDIA"
          | "ALTA"
          | "CRITICA",
        prazoMillis: hoursFromNow(hours),
      });
      router.push("/admin/tasks");
      router.refresh();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Erro ao atribuir tarefa.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="max-w-lg space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <Input label="Título" name="titulo" required />
      <Textarea label="Descrição" name="descricao" rows={3} required />
      <Select label="Ambiente" name="ambienteId" required>
        <option value="">Selecione…</option>
        {environments.map((e) => (
          <option key={e.id} value={e.id}>
            {e.nome}
          </option>
        ))}
      </Select>
      <Select label="Tipo de tarefa" name="tipoTarefaId" required>
        <option value="">Selecione…</option>
        {templates.map((t) => (
          <option key={t.id} value={t.id}>
            {t.nome}
          </option>
        ))}
      </Select>
      <Select label="Responsável" name="responsavelUserId" required>
        <option value="">Selecione…</option>
        {workers.map((w) => (
          <option key={w.id} value={w.id}>
            {w.name}
          </option>
        ))}
      </Select>
      <Select label="Prioridade" name="prioridade" defaultValue="MEDIA">
        <option value="BAIXA">Baixa</option>
        <option value="MEDIA">Média</option>
        <option value="ALTA">Alta</option>
        <option value="CRITICA">Crítica</option>
      </Select>
      <Input label="Prazo (horas)" name="prazoHoras" type="number" min={1} defaultValue={24} />
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <Button type="submit" disabled={loading}>
        {loading ? "Atribuindo…" : "Atribuir tarefa"}
      </Button>
    </form>
  );
}
