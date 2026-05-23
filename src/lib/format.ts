export function formatMillis(ms: number | null | undefined): string {
  if (!ms) return "—";
  return new Date(ms).toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function hoursFromNow(hours: number): number {
  return Date.now() + hours * 60 * 60 * 1000;
}

export const TASK_STATUS_LABELS: Record<string, string> = {
  PENDENTE: "Pendente",
  ATRIBUIDA: "Atribuída",
  VISUALIZADA: "Visualizada",
  EM_ANDAMENTO: "Em andamento",
  PAUSADA: "Pausada",
  CONCLUIDA: "Concluída",
  ATRASADA: "Atrasada",
  CANCELADA: "Cancelada",
};

export const PRIORITY_LABELS: Record<string, string> = {
  BAIXA: "Baixa",
  MEDIA: "Média",
  ALTA: "Alta",
  CRITICA: "Crítica",
};

export const OCCURRENCE_TYPE_LABELS: Record<string, string> = {
  AMBIENTE_INACESSIVEL: "Ambiente inacessível",
  FALTA_MATERIAL: "Falta de material",
  PROBLEMA_EQUIPAMENTO: "Problema no equipamento",
  RISCO_OPERACIONAL: "Risco operacional",
  OUTRO: "Outro",
};
