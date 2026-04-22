"use client";

import { useMemo, useState } from "react";
import { Code2, Eye, Maximize2, PencilLine } from "lucide-react";
import { Badge, Button, Textarea, cn } from "@docshub/ui";
import { MarkdownPreview } from "@/components/markdown-preview";
import { Modal } from "@/components/modal";

type MarkdownEditorProps = {
  initialValue: string;
  title?: string;
  description?: string;
  minHeightClassName?: string;
  fieldName?: string;
  formId?: string;
};

type EditorMode = "edit" | "preview";

const DEFAULT_TITLE = "Conteudo do documento";
const DEFAULT_DESCRIPTION =
  "Edite em markdown com suporte a HTML basico para recursos utilitarios.";

export function MarkdownEditor({
  initialValue,
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  minHeightClassName = "min-h-[620px]",
  fieldName,
  formId,
}: MarkdownEditorProps) {
  const [content, setContent] = useState(initialValue);
  const [mode, setMode] = useState<EditorMode>("edit");
  const [previewOpen, setPreviewOpen] = useState(false);

  const wordCount = useMemo(() => {
    const normalized = content.trim();

    if (!normalized) {
      return 0;
    }

    return normalized.split(/\s+/).length;
  }, [content]);

  const activeButtonClasses =
    "border-transparent bg-[var(--accent-strong)] text-[var(--accent-contrast)] shadow-[0_14px_34px_rgba(29,78,216,0.22)] hover:border-transparent hover:text-[var(--accent-contrast)]";

  return (
    <>
      {fieldName ? (
        <textarea
          hidden
          readOnly
          name={fieldName}
          form={formId}
          value={content}
        />
      ) : null}

      <div className="flex items-center justify-between gap-4 border-b border-[var(--border-soft)] pb-4">
        <div>
          <p className="text-sm font-semibold text-[var(--text-main)]">{title}</p>
          <p className="mt-1 text-sm text-[var(--text-muted)]">{description}</p>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2">
          <Badge tone="neutral">Markdown</Badge>
          <Badge tone="accent">HTML basico</Badge>
          <Badge tone="success">{wordCount} palavras</Badge>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-soft)] py-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setMode("edit")}
            className={cn(
              "inline-flex cursor-pointer items-center justify-center rounded-full border p-2 text-sm font-semibold transition",
              "border-[var(--border-soft)] bg-[var(--surface-0)] text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]",
              mode === "edit" && activeButtonClasses,
            )}
            aria-pressed={mode === "edit"}
            aria-label="Modo de edicao"
            title="Modo de edicao"
          >
            <PencilLine className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setMode("preview")}
            className={cn(
              "inline-flex cursor-pointer items-center justify-center rounded-full border p-2 text-sm font-semibold transition",
              "border-[var(--border-soft)] bg-[var(--surface-0)] text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]",
              mode === "preview" && activeButtonClasses,
            )}
            aria-pressed={mode === "preview"}
            aria-label="Modo preview"
            title="Modo preview"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="neutral">
            <span className="inline-flex items-center gap-1">
              <Code2 className="h-3.5 w-3.5" />
              `details`, `mark`, `kbd`
            </span>
          </Badge>
          <Button
            type="button"
            variant="secondary"
            onClick={() => setPreviewOpen(true)}
            size="icon"
            aria-label="Abrir preview expandido"
            title="Abrir preview expandido"
          >
            <Maximize2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className={cn("pt-5", minHeightClassName)}>
        {mode === "edit" ? (
          <div className="grid h-full gap-5 xl:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)]">
            <Textarea
              value={content}
              onChange={(event) => setContent(event.target.value)}
              className={cn(
                "h-full min-h-[560px] rounded-[30px] bg-[var(--surface-1)] px-6 py-5",
                "font-[ui-monospace,SFMono-Regular,monospace] text-[15px] leading-7",
              )}
              placeholder="# Escreva seu documento aqui"
              spellCheck={false}
            />

            <div className="rounded-[30px] border border-[var(--border-soft)] bg-[var(--surface-1)] p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[var(--text-main)]">
                    Preview rapido
                  </p>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">
                    Atualizacao em tempo real para revisar estrutura, blocos e HTML.
                  </p>
                </div>
                <Badge tone="neutral">Atualiza ao digitar</Badge>
              </div>

              <div className="mt-5 max-h-[560px] overflow-y-auto rounded-[24px] border border-[var(--border-soft)] bg-[var(--surface-0)] p-5">
                <MarkdownPreview content={content} />
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-[30px] border border-[var(--border-soft)] bg-[var(--surface-1)] p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-[var(--text-main)]">
                  Preview do documento
                </p>
                <p className="mt-1 text-sm text-[var(--text-muted)]">
                  Inspecione o conteudo em foco total antes de salvar ou publicar.
                </p>
              </div>
              <Button
                type="button"
                variant="secondary"
                onClick={() => setMode("edit")}
                size="icon"
                aria-label="Voltar para edicao"
                title="Voltar para edicao"
              >
                <PencilLine className="h-4 w-4" />
              </Button>
            </div>

            <div className="mt-5 min-h-[560px] rounded-[24px] border border-[var(--border-soft)] bg-[var(--surface-0)] p-6">
              <MarkdownPreview content={content} />
            </div>
          </div>
        )}
      </div>

      <Modal
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title="Preview expandido"
        description="Leitura ampliada do documento com a mesma renderizacao usada no preview inline."
        size="wide"
        panelClassName="max-h-[82vh]"
      >
        <div className="mx-auto w-full rounded-[32px] border border-[var(--border-soft)] bg-[var(--surface-1)] p-6 md:p-8">
          <MarkdownPreview content={content} />
        </div>
      </Modal>
    </>
  );
}
