export const ADMIN_NAV = [
  { href: "/admin", label: "Início" },
  { href: "/admin/team", label: "Equipe" },
  { href: "/admin/environments", label: "Locais" },
  { href: "/admin/tasks", label: "Tarefas" },
  { href: "/admin/more", label: "Mais" },
] as const;

export const WORKER_NAV = [
  { href: "/worker", label: "Trabalho" },
  { href: "/worker/history", label: "Histórico" },
  { href: "/worker/notifications", label: "Avisos" },
  { href: "/worker/profile", label: "Perfil" },
] as const;
