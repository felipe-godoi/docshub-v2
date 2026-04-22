import { ArrowLeft, FilePlus2 } from "lucide-react";
import { notFound } from "next/navigation";
import { getDocumentById, getProjectById, roleLabels } from "@docshub/domain";
import { Badge, Button, Card } from "@docshub/ui";
import { MarkdownEditor } from "@/components/markdown-editor";
import { ModuleHeader } from "@/components/module-header";
import { getInitialDocumentContent } from "@/lib/document-content";
import { documentStatusTone, roleTone } from "@/lib/presenters";

type DocumentDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function DocumentDetailPage({
  params,
}: DocumentDetailPageProps) {
  const { id } = await params;
  const document = getDocumentById(id);

  if (!document) {
    notFound();
  }

  const project = getProjectById(document.projetoId);

  return (
    <div className="grid gap-6">
      <ModuleHeader
        title={document.titulo}
        description={document.resumo}
        meta={
          <>
            <Badge tone={documentStatusTone(document.status)}>
              {document.status.replace("_", " ")}
            </Badge>
            <Badge tone={roleTone(document.roleMinima)}>
              {roleLabels[document.roleMinima]}
            </Badge>
            <Badge tone="neutral">{project?.nome ?? "Sem projeto"}</Badge>
          </>
        }
        actions={
          <>
            <Button
              href="/documentos"
              variant="secondary"
              size="icon"
              aria-label="Voltar para documentos"
              title="Voltar para documentos"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <Button
              href="/documentos/novo"
              size="icon"
              aria-label="Novo documento"
              title="Novo documento"
            >
              <FilePlus2 className="h-4 w-4" />
            </Button>
          </>
        }
      />

      <div className="grid gap-6">
        <Card className="flex min-h-[680px] flex-col">
          <MarkdownEditor
            initialValue={getInitialDocumentContent(document.id)}
            title="Conteudo"
            description="Tela dedicada para edicao detalhada do documento, com preview alternavel e modal ampliado."
            minHeightClassName="min-h-[700px]"
          />
        </Card>

        <div className="grid gap-6 xl:grid-cols-2">
          <Card>
            <div className="border-b border-[var(--border-soft)] pb-4">
              <p className="text-sm font-semibold text-[var(--text-main)]">
                Metadados
              </p>
            </div>
            <div className="mt-5 grid gap-3 text-sm text-[var(--text-muted)]">
              <div className="rounded-[24px] bg-[var(--surface-1)] p-4">
                <p className="font-semibold text-[var(--text-main)]">Autores</p>
                <p className="mt-2">{document.autores.join(", ")}</p>
              </div>
              <div className="rounded-[24px] bg-[var(--surface-1)] p-4">
                <p className="font-semibold text-[var(--text-main)]">Atualizacao</p>
                <p className="mt-2">{document.updatedAt}</p>
              </div>
              <div className="rounded-[24px] bg-[var(--surface-1)] p-4">
                <p className="font-semibold text-[var(--text-main)]">Leitura</p>
                <p className="mt-2">{document.tempoLeitura}</p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="border-b border-[var(--border-soft)] pb-4">
              <p className="text-sm font-semibold text-[var(--text-main)]">
                Colaboracao
              </p>
            </div>
            <div className="mt-5 grid gap-3">
              <div className="rounded-[24px] bg-[var(--surface-1)] p-4">
                <p className="font-semibold text-[var(--text-main)]">
                  7 sugestoes abertas
                </p>
                <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">
                  Comentarios e ajustes por trecho podem ser conectados aqui.
                </p>
              </div>
              <div className="rounded-[24px] bg-[var(--surface-1)] p-4">
                <p className="font-semibold text-[var(--text-main)]">
                  Aprovacao centralizada
                </p>
                <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">
                  A tela segue preparada para fluxo futuro de revisao editorial.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
