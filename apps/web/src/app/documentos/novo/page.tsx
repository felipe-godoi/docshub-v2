import { ArrowLeft, BookOpenText, Save, ShieldCheck } from "lucide-react";
import { projectOptions, roleLabels } from "@docshub/domain";
import { Badge, Button, Card, Input, Select, Textarea } from "@docshub/ui";
import { MarkdownEditor } from "@/components/markdown-editor";
import { FormField } from "@/components/form-field";
import { ModuleHeader } from "@/components/module-header";
import { getInitialDocumentContent } from "@/lib/document-content";

export default function NewDocumentPage() {
  return (
    <div className="grid gap-6">
      <ModuleHeader
        title="Editor de documento"
        description="Tela dedicada para criar ou editar conteudo com mais contexto, metadados e espaco de trabalho."
        meta={<Badge tone="accent">Edicao dedicada</Badge>}
        actions={
          <>
            <Button
              href="/documentos"
              variant="secondary"
              size="icon"
              aria-label="Voltar para lista"
              title="Voltar para lista"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <Button
              type="submit"
              form="document-editor-form"
              size="icon"
              aria-label="Salvar documento"
              title="Salvar documento"
            >
              <Save className="h-4 w-4" />
            </Button>
          </>
        }
      />

      <div className="grid gap-6">
        <Card>
          <form id="document-editor-form" className="grid gap-5">
            <FormField label="Titulo" icon={<BookOpenText className="h-4 w-4" />}>
              <Input placeholder="Ex.: Guia de deploy em producao" required />
            </FormField>

            <FormField label="Slug">
              <Input placeholder="guia-deploy-producao" required />
            </FormField>

            <FormField label="Projeto">
              <Select defaultValue={projectOptions[0]?.id}>
                {projectOptions.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.nome}
                  </option>
                ))}
              </Select>
            </FormField>

            <div className="grid gap-5 md:grid-cols-2">
              <FormField label="Status">
                <Select defaultValue="rascunho">
                  <option value="rascunho">Rascunho</option>
                  <option value="em_revisao">Em revisao</option>
                  <option value="publicado">Publicado</option>
                </Select>
              </FormField>

              <FormField
                label="Role minima"
                icon={<ShieldCheck className="h-4 w-4" />}
              >
                <Select defaultValue="leitura">
                  {Object.entries(roleLabels).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </Select>
              </FormField>
            </div>

            <FormField label="Resumo">
              <Textarea placeholder="Resumo para listagem e contexto editorial." />
            </FormField>

            <div className="grid gap-5 md:grid-cols-2">
              <FormField label="Autores">
                <Input placeholder="Marina, Felipe" />
              </FormField>
              <FormField label="Tags">
                <Input placeholder="deploy, producao, ops" />
              </FormField>
            </div>
          </form>
        </Card>

        <Card className="flex min-h-[640px] flex-col">
          <MarkdownEditor
            initialValue={getInitialDocumentContent()}
            fieldName="conteudo"
            formId="document-editor-form"
            minHeightClassName="min-h-[680px]"
          />
        </Card>
      </div>
    </div>
  );
}
