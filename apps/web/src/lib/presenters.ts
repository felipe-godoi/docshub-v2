import type { DocumentStatus, Project, Role } from "@docshub/domain";

export function roleTone(role: Role) {
  if (role === "editor_chefe") return "accent";
  if (role === "sugestor") return "warning";
  return "neutral";
}

export function documentStatusTone(status: DocumentStatus) {
  if (status === "publicado") return "success";
  if (status === "em_revisao") return "warning";
  return "neutral";
}

export function projectStatusTone(status: Project["status"]) {
  if (status === "ativo") return "success";
  if (status === "planejamento") return "accent";
  return "neutral";
}
