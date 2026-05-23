"use client";

import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { createOccurrenceAction } from "@/lib/actions/worker";
import { ApiError } from "@/lib/api/client";
import type { OccurrenceType, TaskItem, WorkEnvironment } from "@/lib/api/types";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function OccurrenceForm({
  environments,
  tasks,
  defaultTaskId,
}: {
  environments: WorkEnvironment[];
  tasks: TaskItem[];
  defaultTaskId?: string;
}) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    const taskId = String(fd.get("tarefaId") || "") || null;
    try {
      await createOccurrenceAction({
        ambienteId: String(fd.get("ambienteId")),
        tipo: fd.get("tipo") as OccurrenceType,
        descricao: String(fd.get("descricao")),
        tarefaId: taskId,
      });
      router.push("/worker");
      router.refresh();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Erro ao registrar.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="max-w-lg space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <Select label="Ambiente" name="ambienteId" required>
        <option value="">Selecione…</option>
        {environments.map((e) => (
          <option key={e.id} value={e.id}>
            {e.nome}
          </option>
        ))}
      </Select>
      <Select label="Tipo" name="tipo" required>
        <option value="AMBIENTE_INACESSIVEL">Ambiente inacessível</option>
        <option value="FALTA_MATERIAL">Falta de material</option>
        <option value="PROBLEMA_EQUIPAMENTO">Problema no equipamento</option>
        <option value="RISCO_OPERACIONAL">Risco operacional</option>
        <option value="OUTRO">Outro</option>
      </Select>
      <Select label="Tarefa relacionada (opcional)" name="tarefaId" defaultValue={defaultTaskId ?? ""}>
        <option value="">— Nenhuma —</option>
        {tasks.map((t) => (
          <option key={t.id} value={t.id}>
            {t.titulo}
          </option>
        ))}
      </Select>
      <Textarea label="Descrição" name="descricao" rows={4} required />
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <Button type="submit" disabled={loading}>
        {loading ? "Enviando…" : "Registrar ocorrência"}
      </Button>
    </form>
  );
}
