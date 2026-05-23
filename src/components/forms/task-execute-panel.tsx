"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  completeTaskAction,
  markTaskVisualizedAction,
  pauseTaskAction,
  resumeTaskAction,
  startTaskAction,
} from "@/lib/actions/worker";
import type { TaskItem, TaskStatus } from "@/lib/api/types";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function TaskExecutePanel({ task }: { task: TaskItem }) {
  const router = useRouter();
  const [motivo, setMotivo] = useState("");
  const [obs, setObs] = useState(task.observacao ?? "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run(action: () => Promise<void>) {
    setLoading(true);
    setError(null);
    try {
      await action();
      router.refresh();
    } catch {
      setError("Não foi possível atualizar a tarefa.");
    } finally {
      setLoading(false);
    }
  }

  const s = task.status as TaskStatus;

  return (
    <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      {error ? <p className="text-sm text-red-600">{error}</p> : null}

      {s === "ATRIBUIDA" ? (
        <Button disabled={loading} onClick={() => run(() => markTaskVisualizedAction(task.id))}>
          Marcar como visualizada
        </Button>
      ) : null}

      {s === "VISUALIZADA" ? (
        <Button disabled={loading} onClick={() => run(() => startTaskAction(task.id))}>
          Iniciar tarefa
        </Button>
      ) : null}

      {s === "EM_ANDAMENTO" ? (
        <>
          <Input
            label="Motivo da pausa"
            value={motivo}
            onChange={(e) => setMotivo(e.target.value)}
          />
          <Button
            disabled={loading || !motivo.trim()}
            onClick={() => run(() => pauseTaskAction(task.id, motivo.trim()))}
          >
            Pausar
          </Button>
          <Textarea label="Observação" value={obs} onChange={(e) => setObs(e.target.value)} rows={2} />
          <Button disabled={loading} onClick={() => run(() => completeTaskAction(task.id, obs))}>
            Concluir tarefa
          </Button>
        </>
      ) : null}

      {s === "PAUSADA" ? (
        <Button disabled={loading} onClick={() => run(() => resumeTaskAction(task.id))}>
          Retomar
        </Button>
      ) : null}

      {s === "CONCLUIDA" ? (
        <p className="text-sm text-emerald-700">Tarefa concluída.</p>
      ) : null}
    </div>
  );
}
