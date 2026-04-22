import Link from "next/link";
import { ArrowLeft, FilePlus2 } from "lucide-react";
import { notFound } from "next/navigation";
import {
  getDocumentsByProject,
  getMembersByProject,
  getProjectById,
  roleLabels,
} from "@docshub/domain";
import { Badge, Button, Card } from "@docshub/ui";
import { ModuleHeader } from "@/components/module-header";
import {
  documentStatusTone,
  projectStatusTone,
  roleTone,
} from "@/lib/presenters";

type ProjectDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) {
    notFound();
  }

  const relatedDocuments = getDocumentsByProject(project.id);
  const relatedMembers = getMembersByProject(project.id);

  return (
    <div className="grid gap-6">
      <ModuleHeader
        title={project.nome}
        description={project.descricao}
        meta={<Badge tone={projectStatusTone(project.status)}>{project.status}</Badge>}
        actions={
          <>
            <Button
              href="/documentos/novo"
              size="icon"
              aria-label="Novo documento"
              title="Novo documento"
            >
              <FilePlus2 className="h-4 w-4" />
            </Button>
            <Button
              href="/projetos"
              variant="secondary"
              size="icon"
              aria-label="Voltar para projetos"
              title="Voltar para projetos"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </>
        }
      />

      <section className="grid gap-4 md:grid-cols-3">
        <Card>
          <p className="text-sm text-[var(--text-muted)]">Destaque</p>
          <p className="mt-3 text-sm leading-6 text-[var(--text-main)]">
            {project.destaque}
          </p>
        </Card>
        <Card>
          <p className="text-sm text-[var(--text-muted)]">Documentos</p>
          <p className="mt-2 text-3xl font-semibold text-[var(--text-main)]">
            {project.totalDocumentos}
          </p>
        </Card>
        <Card>
          <p className="text-sm text-[var(--text-muted)]">Ultima atividade</p>
          <p className="mt-2 text-3xl font-semibold text-[var(--text-main)]">
            {project.updatedAt}
          </p>
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <Card>
          <div className="flex items-center justify-between gap-4 border-b border-[var(--border-soft)] pb-4">
            <div>
              <p className="text-sm font-semibold text-[var(--text-main)]">
                Documentos do projeto
              </p>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Lista vinculada ao projeto.
              </p>
            </div>
            <Badge tone="neutral">{relatedDocuments.length} itens</Badge>
          </div>
          <div className="mt-5 grid gap-3">
            {relatedDocuments.map((document) => (
              <Link key={document.id} href={`/documentos/${document.id}`}>
                <article className="rounded-[24px] border border-[var(--border-soft)] bg-[var(--surface-1)] p-5 transition hover:border-[var(--secondary-hover-border)] hover:bg-[var(--secondary-hover-bg)]">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h3 className="text-base font-semibold text-[var(--text-main)]">
                        {document.titulo}
                      </h3>
                      <p className="mt-1 text-sm text-[var(--text-muted)]">
                        {document.resumo}
                      </p>
                    </div>
                    <Badge tone={documentStatusTone(document.status)}>
                      {document.status.replace("_", " ")}
                    </Badge>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </Card>

        <Card>
          <div className="border-b border-[var(--border-soft)] pb-4">
            <p className="text-sm font-semibold text-[var(--text-main)]">
              Membros do projeto
            </p>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              Roles e governanca.
            </p>
          </div>
          <div className="mt-5 grid gap-3">
            {relatedMembers.map((member) => (
              <div
                key={member.id}
                className="rounded-[24px] border border-[var(--border-soft)] bg-[var(--surface-1)] p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-[var(--text-main)]">
                      {member.nome}
                    </p>
                    <p className="mt-1 text-sm text-[var(--text-muted)]">
                      {member.email}
                    </p>
                  </div>
                  <Badge tone={roleTone(member.role)}>
                    {roleLabels[member.role]}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </div>
  );
}
