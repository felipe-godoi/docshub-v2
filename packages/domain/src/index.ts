export type Role = "leitura" | "sugestor" | "editor_chefe";

export type Project = {
  id: string;
  nome: string;
  slug: string;
  descricao: string;
  status: "ativo" | "planejamento" | "arquivado";
  totalDocumentos: number;
  totalMembros: number;
  updatedAt: string;
  destaque: string;
  stack: string[];
};

export type DocumentStatus = "rascunho" | "em_revisao" | "publicado";

export type Document = {
  id: string;
  titulo: string;
  slug: string;
  projetoId: string;
  resumo: string;
  status: DocumentStatus;
  roleMinima: Role;
  updatedAt: string;
  autores: string[];
  tags: string[];
  tempoLeitura: string;
};

export type Member = {
  id: string;
  nome: string;
  email: string;
  role: Role;
  equipe: string;
  status: "ativo" | "convidado";
};

export type ActivityItem = {
  id: string;
  tipo: "sugestao" | "edicao" | "comentario";
  titulo: string;
  contexto: string;
  horario: string;
};

export const roleLabels: Record<Role, string> = {
  leitura: "Apenas leitura",
  sugestor: "Sugerir edicoes",
  editor_chefe: "Editor chefe",
};

export const projectOptions: Project[] = [
  {
    id: "proj-orion",
    nome: "Orion Platform",
    slug: "orion-platform",
    descricao:
      "Base de conhecimento do produto principal, com guias de entrega, arquitetura e operacao.",
    status: "ativo",
    totalDocumentos: 16,
    totalMembros: 8,
    updatedAt: "Hoje, 14:20",
    destaque: "Alinhar runbooks e decisoes tecnicas em um unico lugar.",
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
  },
  {
    id: "proj-pulse",
    nome: "Pulse Analytics",
    slug: "pulse-analytics",
    descricao:
      "Documentacao do modulo de analytics colaborativo com historico de sugestoes.",
    status: "planejamento",
    totalDocumentos: 7,
    totalMembros: 4,
    updatedAt: "Ontem, 18:05",
    destaque: "Organizar taxonomia de eventos e dashboards compartilhados.",
    stack: ["Python", "dbt", "Metabase"],
  },
  {
    id: "proj-atlas",
    nome: "Atlas Docs",
    slug: "atlas-docs",
    descricao:
      "Repositorio editorial para guias internos, playbooks e onboarding de produto.",
    status: "ativo",
    totalDocumentos: 22,
    totalMembros: 11,
    updatedAt: "Seg, 09:12",
    destaque: "Centralizar conhecimento institucional e reduzir duplicidade.",
    stack: ["Markdown", "Webhooks", "Search"],
  },
];

export const documents: Document[] = [
  {
    id: "doc-arquitetura",
    titulo: "Arquitetura do workspace colaborativo",
    slug: "arquitetura-workspace-colaborativo",
    projetoId: "proj-orion",
    resumo:
      "Visao geral do editor em tempo real, servicos de publicacao e pipeline de indexacao.",
    status: "publicado",
    roleMinima: "leitura",
    updatedAt: "Hoje, 13:48",
    autores: ["Marina", "Felipe"],
    tags: ["arquitetura", "realtime", "editorial"],
    tempoLeitura: "8 min",
  },
  {
    id: "doc-governanca",
    titulo: "Governanca de revisoes e sugestoes",
    slug: "governanca-revisoes-sugestoes",
    projetoId: "proj-atlas",
    resumo:
      "Fluxo para receber sugestoes, revisar alteracoes e promover conteudo oficial.",
    status: "em_revisao",
    roleMinima: "sugestor",
    updatedAt: "Hoje, 10:15",
    autores: ["Camila"],
    tags: ["workflow", "revisao"],
    tempoLeitura: "5 min",
  },
  {
    id: "doc-taxonomia",
    titulo: "Taxonomia de eventos e naming",
    slug: "taxonomia-eventos-naming",
    projetoId: "proj-pulse",
    resumo:
      "Padroes de naming para eventos, ownership e relacao com dashboards.",
    status: "rascunho",
    roleMinima: "editor_chefe",
    updatedAt: "Ontem, 16:42",
    autores: ["Rafael", "Bianca"],
    tags: ["analytics", "dados"],
    tempoLeitura: "11 min",
  },
  {
    id: "doc-onboarding",
    titulo: "Onboarding editorial para novos membros",
    slug: "onboarding-editorial-novos-membros",
    projetoId: "proj-atlas",
    resumo:
      "Guia rapido de acesso, boas praticas de escrita e responsabilidade por role.",
    status: "publicado",
    roleMinima: "leitura",
    updatedAt: "Seg, 11:03",
    autores: ["Lia"],
    tags: ["onboarding", "times"],
    tempoLeitura: "6 min",
  },
];

export const members: Member[] = [
  {
    id: "mem-marina",
    nome: "Marina Costa",
    email: "marina@docshub.dev",
    role: "editor_chefe",
    equipe: "Produto",
    status: "ativo",
  },
  {
    id: "mem-felipe",
    nome: "Felipe Alves",
    email: "felipe@docshub.dev",
    role: "sugestor",
    equipe: "Engenharia",
    status: "ativo",
  },
  {
    id: "mem-lia",
    nome: "Lia Duarte",
    email: "lia@docshub.dev",
    role: "leitura",
    equipe: "CS",
    status: "convidado",
  },
];

export const projectMemberships: Record<string, string[]> = {
  "proj-orion": ["mem-marina", "mem-felipe"],
  "proj-pulse": ["mem-felipe"],
  "proj-atlas": ["mem-marina", "mem-lia"],
};

export const activities: ActivityItem[] = [
  {
    id: "act-1",
    tipo: "sugestao",
    titulo: "Nova sugestao na secao de taxonomia",
    contexto: "Pulse Analytics",
    horario: "ha 12 min",
  },
  {
    id: "act-2",
    tipo: "edicao",
    titulo: "Atualizacao no guia de arquitetura",
    contexto: "Orion Platform",
    horario: "ha 34 min",
  },
  {
    id: "act-3",
    tipo: "comentario",
    titulo: "Feedback no onboarding editorial",
    contexto: "Atlas Docs",
    horario: "ha 1h",
  },
];

export function getProjectById(projectId: string) {
  return projectOptions.find((project) => project.id === projectId);
}

export function getDocumentById(documentId: string) {
  return documents.find((document) => document.id === documentId);
}

export function getDocumentsByProject(projectId: string) {
  return documents.filter((document) => document.projetoId === projectId);
}

export function getMembersByProject(projectId: string) {
  const membershipIds = projectMemberships[projectId] ?? [];
  return members.filter((member) => membershipIds.includes(member.id));
}
