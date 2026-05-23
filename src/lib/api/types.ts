export type UserProfile = "ADMIN" | "FUNCIONARIO";
export type EntityStatus = "ATIVO" | "INATIVO";
export type TaskPriority = "BAIXA" | "MEDIA" | "ALTA" | "CRITICA";
export type TaskStatus =
  | "PENDENTE"
  | "ATRIBUIDA"
  | "VISUALIZADA"
  | "EM_ANDAMENTO"
  | "PAUSADA"
  | "CONCLUIDA"
  | "ATRASADA"
  | "CANCELADA";
export type EnvironmentCriticality = "BAIXA" | "MEDIA" | "ALTA" | "CRITICA";
export type NotificationType =
  | "NOVA_TAREFA"
  | "MUDANCA_STATUS"
  | "GERAL"
  | "OCORRENCIA";
export type OccurrenceType =
  | "AMBIENTE_INACESSIVEL"
  | "FALTA_MATERIAL"
  | "PROBLEMA_EQUIPAMENTO"
  | "RISCO_OPERACIONAL"
  | "OUTRO";
export type OccurrenceStatus = "ABERTA" | "EM_ANALISE" | "RESOLVIDA";

export interface User {
  id: string;
  name: string;
  email: string;
  profile: UserProfile;
  matricula: string;
  status: EntityStatus;
}

export interface LoginResponse {
  accessToken: string;
  user: User;
}

export interface ApiErrorBody {
  message?: string;
}
