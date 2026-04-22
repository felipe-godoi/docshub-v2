"use client";

import { Plus, Save, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { members, roleLabels } from "@docshub/domain";
import { Badge, Button, Card, Input, Select } from "@docshub/ui";
import { Drawer } from "@/components/drawer";
import { FormField } from "@/components/form-field";
import { ModuleHeader } from "@/components/module-header";
import { roleTone } from "@/lib/presenters";

export default function MembersPage() {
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
          title="Membros"
          description="Controle de equipe, papeis e status de acesso no workspace."
          meta={<Badge tone="neutral">{members.length} registros</Badge>}
          actions={
            <>
              <Input
                aria-label="Buscar membro"
                placeholder="Buscar membro"
                className="min-w-52"
              />
              <Button
                type="button"
                onClick={openDrawer}
                size="icon"
                aria-label="Novo membro"
                title="Novo membro"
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
              {members.filter((member) => member.status === "ativo").length}
            </p>
          </Card>
          <Card>
            <p className="text-sm text-[var(--text-muted)]">Convidados</p>
            <p className="mt-2 text-3xl font-semibold text-[var(--text-main)]">
              {members.filter((member) => member.status === "convidado").length}
            </p>
          </Card>
          <Card>
            <p className="text-sm text-[var(--text-muted)]">Roles unicos</p>
            <p className="mt-2 text-3xl font-semibold text-[var(--text-main)]">
              {new Set(members.map((member) => member.role)).size}
            </p>
          </Card>
        </section>

        <Card className="overflow-hidden p-0">
          <div className="flex flex-wrap items-center gap-3 border-b border-[var(--border-soft)] px-5 py-4">
            <Select defaultValue="todos" className="max-w-44">
              <option value="todos">Todas as roles</option>
              <option value="leitura">Leitura</option>
              <option value="sugestor">Sugestor</option>
              <option value="editor_chefe">Editor chefe</option>
            </Select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead className="bg-[var(--surface-1)] text-[var(--text-muted)]">
                <tr>
                  <th className="px-5 py-3 font-medium">Nome</th>
                  <th className="px-5 py-3 font-medium">E-mail</th>
                  <th className="px-5 py-3 font-medium">Equipe</th>
                  <th className="px-5 py-3 font-medium">Role</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {members.map((member) => (
                  <tr key={member.id} className="border-t border-[var(--border-soft)]">
                    <td className="px-5 py-4 font-semibold text-[var(--text-main)]">
                      {member.nome}
                    </td>
                    <td className="px-5 py-4 text-[var(--text-muted)]">
                      {member.email}
                    </td>
                    <td className="px-5 py-4 text-[var(--text-main)]">
                      {member.equipe}
                    </td>
                    <td className="px-5 py-4">
                      <Badge tone={roleTone(member.role)}>
                        {roleLabels[member.role]}
                      </Badge>
                    </td>
                    <td className="px-5 py-4">
                      <Badge tone="neutral">{member.status}</Badge>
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
        title="Novo membro"
        description="Cadastro rapido para adicionar um membro ao workspace."
        onClose={closeDrawer}
      >
        <form className="grid gap-5">
          <FormField label="Nome">
            <Input placeholder="Ex.: Marina Costa" required />
          </FormField>

          <FormField label="E-mail">
            <Input placeholder="marina@empresa.com" type="email" required />
          </FormField>

          <FormField label="Equipe">
            <Input placeholder="Produto" required />
          </FormField>

          <FormField label="Role">
            <Select defaultValue="leitura">
              {Object.entries(roleLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </Select>
          </FormField>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              type="submit"
              size="icon"
              aria-label="Salvar membro"
              title="Salvar membro"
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
