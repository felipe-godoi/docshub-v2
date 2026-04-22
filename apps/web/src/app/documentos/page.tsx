"use client";

import { Copy, FilePenLine, FilePlus2, Pencil, Save, SquarePen, X } from "lucide-react";
import { useState } from "react";
import { documents, getProjectById, projectOptions, roleLabels } from "@docshub/domain";
import { Badge, Button, Card, Input, Select, Textarea } from "@docshub/ui";
import { Drawer } from "@/components/drawer";
import { FormField } from "@/components/form-field";
import { ModuleHeader } from "@/components/module-header";
import { documentStatusTone, roleTone } from "@/lib/presenters";

export default function DocumentsPage() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <div className="grid gap-6">
        <ModuleHeader
          title="Documentos"
          description="Fila operacional de documentos com acesso direto ao editor dedicado."
          meta={<Badge tone="neutral">{documents.length} registros</Badge>}
          actions={
            <>
              <Button
                type="button"
                variant="secondary"
                onClick={() => setDrawerOpen(true)}
                size="icon"
                aria-label="Novo cadastro"
                title="Novo cadastro"
              >
                <FilePlus2 className="h-4 w-4" />
              </Button>
              <Button
                href="/documentos/novo"
                size="icon"
                aria-label="Abrir editor"
                title="Abrir editor"
              >
                <SquarePen className="h-4 w-4" />
              </Button>
            </>
          }
        />

        <section className="grid gap-4 md:grid-cols-4">
          <Card>
            <p className="text-sm text-[var(--text-muted)]">Rascunhos</p>
            <p className="mt-2 text-3xl font-semibold text-[var(--text-main)]">
              {documents.filter((document) => document.status === "rascunho").length}
            </p>
          </Card>
          <Card>
            <p className="text-sm text-[var(--text-muted)]">Em revisao</p>
            <p className="mt-2 text-3xl font-semibold text-[var(--text-main)]">
              {
                documents.filter((document) => document.status === "em_revisao")
                  .length
              }
            </p>
          </Card>
          <Card>
            <p className="text-sm text-[var(--text-muted)]">Publicados</p>
            <p className="mt-2 text-3xl font-semibold text-[var(--text-main)]">
              {documents.filter((document) => document.status === "publicado").length}
            </p>
          </Card>
          <Card>
            <p className="text-sm text-[var(--text-muted)]">Projetos ligados</p>
            <p className="mt-2 text-3xl font-semibold text-[var(--text-main)]">
              {new Set(documents.map((document) => document.projetoId)).size}
            </p>
          </Card>
        </section>

        <Card className="overflow-hidden p-0">
          <div className="flex flex-wrap items-center gap-3 border-b border-[var(--border-soft)] px-5 py-4">
            <Input
              aria-label="Buscar documento"
              placeholder="Buscar documento"
              className="min-w-52 flex-1"
            />
            <Select defaultValue="todos" className="max-w-44">
              <option value="todos">Todos os status</option>
              <option value="rascunho">Rascunho</option>
              <option value="em_revisao">Em revisao</option>
              <option value="publicado">Publicado</option>
            </Select>
            <Select defaultValue="todos" className="max-w-52">
              <option value="todos">Todos os projetos</option>
              {projectOptions.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.nome}
                </option>
              ))}
            </Select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[940px] border-collapse text-left text-sm">
              <thead className="bg-[var(--surface-1)] text-[var(--text-muted)]">
                <tr>
                  <th className="px-5 py-3 font-medium">Documento</th>
                  <th className="px-5 py-3 font-medium">Projeto</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium">Role minima</th>
                  <th className="px-5 py-3 font-medium">Atualizado</th>
                  <th className="px-5 py-3 font-medium">Acoes</th>
                </tr>
              </thead>
              <tbody>
                {documents.map((document) => {
                  const project = getProjectById(document.projetoId);

                  return (
                    <tr
                      key={document.id}
                      className="border-t border-[var(--border-soft)]"
                    >
                      <td className="px-5 py-4">
                        <p className="font-semibold text-[var(--text-main)]">
                          {document.titulo}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-[var(--text-muted)]">
                          {document.resumo}
                        </p>
                      </td>
                      <td className="px-5 py-4 text-[var(--text-main)]">
                        {project?.nome ?? "Sem projeto"}
                      </td>
                      <td className="px-5 py-4">
                        <Badge tone={documentStatusTone(document.status)}>
                          {document.status.replace("_", " ")}
                        </Badge>
                      </td>
                      <td className="px-5 py-4">
                        <Badge tone={roleTone(document.roleMinima)}>
                          {roleLabels[document.roleMinima]}
                        </Badge>
                      </td>
                      <td className="px-5 py-4 text-[var(--text-muted)]">
                        {document.updatedAt}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex gap-2">
                          <Button
                            href={`/documentos/${document.id}`}
                            variant="secondary"
                            size="icon"
                            aria-label={`Editar ${document.titulo}`}
                            title={`Editar ${document.titulo}`}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            type="button"
                            variant="secondary"
                            size="icon"
                            aria-label={`Duplicar ${document.titulo}`}
                            title={`Duplicar ${document.titulo}`}
                            onClick={() => setDrawerOpen(true)}
                          >
                            <Copy className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <Drawer
        open={drawerOpen}
        title="Novo documento"
        description="Cadastro inicial de metadados antes de seguir para a tela de edicao."
        onClose={() => setDrawerOpen(false)}
        size="wide"
      >
        <form className="grid gap-5 md:grid-cols-2">
          <div className="md:col-span-2">
            <FormField label="Titulo">
              <Input placeholder="Ex.: Guia de deploy em producao" required />
            </FormField>
          </div>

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

          <FormField label="Status">
            <Select defaultValue="rascunho">
              <option value="rascunho">Rascunho</option>
              <option value="em_revisao">Em revisao</option>
              <option value="publicado">Publicado</option>
            </Select>
          </FormField>

          <FormField label="Role minima">
            <Select defaultValue="leitura">
              {Object.entries(roleLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </Select>
          </FormField>

          <div className="md:col-span-2">
            <FormField label="Resumo">
              <Textarea placeholder="Resumo curto para listas e contexto inicial." />
            </FormField>
          </div>

          <FormField label="Autores">
            <Input placeholder="Marina, Felipe" />
          </FormField>

          <FormField label="Tags">
            <Input placeholder="deploy, producao, ops" />
          </FormField>

          <div className="md:col-span-2 flex flex-wrap gap-3 pt-2">
            <Button
              type="submit"
              size="icon"
              aria-label="Salvar rascunho"
              title="Salvar rascunho"
            >
              <Save className="h-4 w-4" />
            </Button>
            <Button
              href="/documentos/novo"
              variant="secondary"
              size="icon"
              aria-label="Abrir editor completo"
              title="Abrir editor completo"
            >
              <FilePenLine className="h-4 w-4" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => setDrawerOpen(false)}
              size="icon"
              aria-label="Cancelar"
              title="Cancelar"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </form>
      </Drawer>
    </>
  );
}
