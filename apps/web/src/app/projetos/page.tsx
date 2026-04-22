"use client";

import { FilePlus2, FolderOpen, Plus, Save, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { projectOptions } from "@docshub/domain";
import { Badge, Button, Card, Input, Select, Textarea } from "@docshub/ui";
import { Drawer } from "@/components/drawer";
import { FormField } from "@/components/form-field";
import { ModuleHeader } from "@/components/module-header";
import { projectStatusTone } from "@/lib/presenters";

export default function ProjectsPage() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const drawerOpen = searchParams.get("new") === "1";

  function openDrawer() {
    router.replace(`${pathname}?new=1`, { scroll: false });
  }

  function closeDrawer() {
    router.replace(pathname, { scroll: false });
  }

  return (
    <>
      <div className="grid gap-6">
        <ModuleHeader
          title="Projetos"
          description="Lista operacional de projetos com contexto basico, status e acesso rapido aos detalhes."
          meta={<Badge tone="neutral">{projectOptions.length} registros</Badge>}
          actions={
            <>
              <Input
                aria-label="Buscar projeto"
                placeholder="Buscar projeto"
                className="min-w-52"
              />
              <Button
                type="button"
                onClick={openDrawer}
                size="icon"
                aria-label="Novo projeto"
                title="Novo projeto"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </>
          }
        />

        <section className="grid gap-4 md:grid-cols-3">
          <Card>
            <p className="text-sm text-[var(--text-muted)]">Ativos</p>
            <p className="mt-2 text-3xl font-semibold text-[var(--text-main)]">
              {projectOptions.filter((project) => project.status === "ativo").length}
            </p>
          </Card>
          <Card>
            <p className="text-sm text-[var(--text-muted)]">Planejamento</p>
            <p className="mt-2 text-3xl font-semibold text-[var(--text-main)]">
              {
                projectOptions.filter((project) => project.status === "planejamento")
                  .length
              }
            </p>
          </Card>
          <Card>
            <p className="text-sm text-[var(--text-muted)]">Documentos totais</p>
            <p className="mt-2 text-3xl font-semibold text-[var(--text-main)]">
              {projectOptions.reduce(
                (total, project) => total + project.totalDocumentos,
                0,
              )}
            </p>
          </Card>
        </section>

        <Card className="overflow-hidden p-0">
          <div className="flex flex-wrap items-center gap-3 border-b border-[var(--border-soft)] px-5 py-4">
            <Select defaultValue="todos" className="max-w-44">
              <option value="todos">Todos os status</option>
              <option value="ativo">Ativos</option>
              <option value="planejamento">Planejamento</option>
              <option value="arquivado">Arquivados</option>
            </Select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead className="bg-[var(--surface-1)] text-[var(--text-muted)]">
                <tr>
                  <th className="px-5 py-3 font-medium">Projeto</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium">Membros</th>
                  <th className="px-5 py-3 font-medium">Documentos</th>
                  <th className="px-5 py-3 font-medium">Atualizado</th>
                  <th className="px-5 py-3 font-medium">Acoes</th>
                </tr>
              </thead>
              <tbody>
                {projectOptions.map((project) => (
                  <tr key={project.id} className="border-t border-[var(--border-soft)]">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-[var(--text-main)]">
                        {project.nome}
                      </p>
                      <p className="mt-1 text-xs leading-5 text-[var(--text-muted)]">
                        {project.descricao}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <Badge tone={projectStatusTone(project.status)}>
                        {project.status}
                      </Badge>
                    </td>
                    <td className="px-5 py-4 text-[var(--text-main)]">
                      {project.totalMembros}
                    </td>
                    <td className="px-5 py-4 text-[var(--text-main)]">
                      {project.totalDocumentos}
                    </td>
                    <td className="px-5 py-4 text-[var(--text-muted)]">
                      {project.updatedAt}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex gap-2">
                        <Button
                          href={`/projetos/${project.id}`}
                          variant="secondary"
                          size="icon"
                          aria-label={`Abrir projeto ${project.nome}`}
                          title={`Abrir projeto ${project.nome}`}
                        >
                          <FolderOpen className="h-4 w-4" />
                        </Button>
                        <Button
                          href="/documentos/novo"
                          variant="secondary"
                          size="icon"
                          aria-label={`Novo documento para ${project.nome}`}
                          title={`Novo documento para ${project.nome}`}
                        >
                          <FilePlus2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <Drawer
        open={drawerOpen}
        title="Novo projeto"
        description="Cadastro rapido para abrir um novo modulo de documentacao."
        onClose={closeDrawer}
      >
        <form className="grid gap-5">
          <FormField label="Nome do projeto">
            <Input placeholder="Ex.: Core Platform" required />
          </FormField>

          <FormField label="Slug">
            <Input placeholder="core-platform" required />
          </FormField>

          <FormField label="Status">
            <Select defaultValue="ativo">
              <option value="ativo">Ativo</option>
              <option value="planejamento">Planejamento</option>
              <option value="arquivado">Arquivado</option>
            </Select>
          </FormField>

          <FormField label="Descricao">
            <Textarea
              placeholder="Resumo operacional do objetivo do projeto."
              required
            />
          </FormField>

          <FormField label="Ownership">
            <Input placeholder="Ex.: Produto + Engenharia" required />
          </FormField>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              type="submit"
              size="icon"
              aria-label="Salvar projeto"
              title="Salvar projeto"
            >
              <Save className="h-4 w-4" />
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={closeDrawer}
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
