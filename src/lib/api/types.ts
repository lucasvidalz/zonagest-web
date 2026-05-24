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
  mustChangePassword?: boolean;
}

export interface LoginResponse {
  accessToken: string;
  user: User;
}

export interface ApiErrorBody {
  message?: string;
}

export interface Employee {
  id: string;
  userId: string;
  cargo: string;
  turno: string;
  telefone: string;
  ambientesVinculadosIds: string[];
}

export interface EmployeeUpsertRequest {
  employeeId?: string | null;
  userId?: string | null;
  name: string;
  email: string;
  matricula: string;
  cargo: string;
  turno: string;
  telefone: string;
  profile: UserProfile;
  ambientesVinculadosIds?: string[] | null;
  initialPassword?: string | null;
}

export interface WorkEnvironment {
  id: string;
  nome: string;
  codigo: string;
  unidade: string;
  setor: string;
  tipo: string;
  descricao: string;
  criticidade: EnvironmentCriticality;
  status: EntityStatus;
}

export interface TaskTemplate {
  id: string;
  nome: string;
  descricao: string;
  categoria: string;
  prioridade: TaskPriority;
  duracaoEstimadaMinutos: number;
  ambienteCompativelId: string | null;
  exigeChecklist: boolean;
  exigeEvidencia: boolean;
  status: EntityStatus;
  checklistItens: string[];
}

export interface TaskItem {
  id: string;
  titulo: string;
  descricao: string;
  ambienteId: string;
  tipoTarefaId: string;
  responsavelUserId: string;
  prioridade: TaskPriority;
  status: TaskStatus;
  dataCriacaoMillis: number;
  prazoMillis: number | null;
  dataInicioMillis: number | null;
  dataConclusaoMillis: number | null;
  observacao: string | null;
  motivoPausa: string | null;
}

export interface TaskCreateRequest {
  id?: string | null;
  titulo: string;
  descricao: string;
  ambienteId: string;
  tipoTarefaId: string;
  responsavelUserId: string;
  prioridade: TaskPriority;
  prazoMillis: number | null;
}

export interface TaskStatusPatch {
  status: TaskStatus;
  observacao?: string | null;
  motivoPausa?: string | null;
}

export interface TaskHistoryEntry {
  id: string;
  taskId: string;
  userId: string;
  descricao: string;
  dataHoraMillis: number;
}

export interface Notification {
  id: string;
  usuarioId: string;
  titulo: string;
  mensagem: string;
  tipo: NotificationType;
  lida: boolean;
  dataHoraMillis: number;
}

export interface Occurrence {
  id: string;
  tarefaId: string | null;
  usuarioId: string;
  ambienteId: string;
  tipo: OccurrenceType;
  descricao: string;
  dataHoraMillis: number;
  status: OccurrenceStatus;
}

export interface OccurrenceCreateRequest {
  tarefaId?: string | null;
  ambienteId: string;
  tipo: OccurrenceType;
  descricao: string;
}

export interface DashboardSummary {
  pendentes: number;
  emAndamento: number;
  concluidasHoje: number;
  atrasadas: number;
  ambientesCriticos: number;
  funcionariosAtivos: number;
}

export interface LabelCount {
  label: string;
  count: number;
}

export interface StatusCount {
  status: TaskStatus;
  count: number;
}

export interface ReportSummary {
  concluidasPorPeriodo: LabelCount[];
  atrasosPorFuncionario: LabelCount[];
  produtividadePorAmbiente: LabelCount[];
  distribuicaoPorStatus: StatusCount[];
}

export interface EmployeeWithUser {
  employee: Employee;
  user: User;
}
