import Link from "next/link";
import { FilePlus2, FolderKanban, LibraryBig } from "lucide-react";
import {
  activities,
  documents,
  members,
  projectOptions,
} from "@docshub/domain";
import { Badge, Button, Card, Stat } from "@docshub/ui";
import { ModuleHeader } from "@/components/module-header";
import { documentStatusTone, projectStatusTone, roleTone } from "@/lib/presenters";

const quickLinks = [
  {
    title: "Projetos",
    description: "Gerencie ownership, status e documentos relacionados.",
    href: "/projetos",
  },
  {
    title: "Documentos",
    description: "Acesse a fila operacional e entre no editor dedicado.",
    href: "/documentos",
  },
  {
    title: "Membros",
    description: "Controle convites, equipes e papeis do workspace.",
    href: "/membros",
  },
];

export default function HomePage() {
  return (
    <div className="grid gap-6">
      <ModuleHeader
        title="Dashboard"
        description="Visao operacional dos modulos principais, atividades recentes e atalhos de trabalho."
        meta={<Badge tone="neutral">Workspace interno</Badge>}
        actions={
          <Button
            href="/documentos/novo"
            size="icon"
            aria-label="Novo documento"
            title="Novo documento"
          >
            <FilePlus2 className="h-4 w-4" />
          </Button>
        }
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Stat label="Projetos ativos" value={`${projectOptions.length}`}>
          Base atual de iniciativas cadastradas.
        </Stat>
        <Stat label="Documentos" value={`${documents.length}`}>
          Entre em listas ou siga para a edicao detalhada.
        </Stat>
        <Stat label="Membros" value={`${members.length}`}>
          Governanca simples por role e equipe.
        </Stat>
        <Stat label="Atividades" value={`${activities.length}`}>
          Atualizacoes recentes no workspace.
        </Stat>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[var(--text-main)]">
                Modulos
              </p>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Fluxos principais do produto interno.
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {quickLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-[24px] border border-[var(--border-soft)] bg-[var(--surface-1)] p-5 transition hover:border-[var(--secondary-hover-border)] hover:bg-[var(--secondary-hover-bg)]"
              >
                <p className="text-base font-semibold text-[var(--text-main)]">
                  {item.title}
                </p>
                <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">
                  {item.description}
                </p>
              </Link>
            ))}
          </div>
        </Card>

        <Card>
          <p className="text-sm font-semibold text-[var(--text-main)]">
            Atividade recente
          </p>
          <div className="mt-5 grid gap-3">
            {activities.map((activity) => (
              <div
                key={activity.id}
                className="rounded-[22px] border border-[var(--border-soft)] bg-[var(--surface-1)] p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <Badge tone="neutral">{activity.tipo}</Badge>
                  <span className="text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    {activity.horario}
                  </span>
                </div>
                <p className="mt-3 text-sm font-semibold text-[var(--text-main)]">
                  {activity.titulo}
                </p>
                <p className="mt-1 text-sm text-[var(--text-muted)]">
                  {activity.contexto}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[var(--text-main)]">
                Projetos em acompanhamento
              </p>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Resumo rapido do que exige contexto.
              </p>
            </div>
            <Button
              href="/projetos"
              variant="secondary"
              size="icon"
              aria-label="Ver todos os projetos"
              title="Ver todos os projetos"
            >
              <FolderKanban className="h-4 w-4" />
            </Button>
          </div>

          <div className="mt-5 overflow-hidden rounded-[24px] border border-[var(--border-soft)]">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-[var(--surface-1)] text-[var(--text-muted)]">
                <tr>
                  <th className="px-4 py-3 font-medium">Projeto</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Docs</th>
                  <th className="px-4 py-3 font-medium">Atualizado</th>
                </tr>
              </thead>
              <tbody>
                {projectOptions.map((project) => (
                  <tr
                    key={project.id}
                    className="border-t border-[var(--border-soft)]"
                  >
                    <td className="px-4 py-4">
                      <Link
                        href={`/projetos/${project.id}`}
                        className="font-semibold text-[var(--text-main)]"
                      >
                        {project.nome}
                      </Link>
                      <p className="mt-1 text-xs text-[var(--text-muted)]">
                        {project.descricao}
                      </p>
                    </td>
                    <td className="px-4 py-4">
                      <Badge tone={projectStatusTone(project.status)}>
                        {project.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-4 text-[var(--text-main)]">
                      {project.totalDocumentos}
                    </td>
                    <td className="px-4 py-4 text-[var(--text-muted)]">
                      {project.updatedAt}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[var(--text-main)]">
                Documentos recentes
              </p>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Conteudos que podem demandar revisao.
              </p>
            </div>
            <Button
              href="/documentos"
              variant="secondary"
              size="icon"
              aria-label="Abrir fila de documentos"
              title="Abrir fila de documentos"
            >
              <LibraryBig className="h-4 w-4" />
            </Button>
          </div>

          <div className="mt-5 grid gap-3">
            {documents.map((document) => (
              <Link
                key={document.id}
                href={`/documentos/${document.id}`}
                className="rounded-[22px] border border-[var(--border-soft)] bg-[var(--surface-1)] p-4 transition hover:border-[var(--secondary-hover-border)] hover:bg-[var(--secondary-hover-bg)]"
              >
                <div className="flex items-center gap-2">
                  <Badge tone={documentStatusTone(document.status)}>
                    {document.status.replace("_", " ")}
                  </Badge>
                  <Badge tone={roleTone(document.roleMinima)}>
                    {document.roleMinima}
                  </Badge>
                </div>
                <p className="mt-3 text-sm font-semibold text-[var(--text-main)]">
                  {document.titulo}
                </p>
                <p className="mt-1 text-sm text-[var(--text-muted)]">
                  {document.updatedAt}
                </p>
              </Link>
            ))}
          </div>
        </Card>
      </section>
    </div>
  );
}
