"use client";

import { ThemeToggle } from "@/components/theme-toggle";
import { Button, cn } from "@docshub/ui";
import {
  Bell,
  BookText,
  FolderKanban,
  LayoutGrid,
  Menu,
  Search,
  Sparkles,
  Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { PropsWithChildren } from "react";

const navigation = [
  { href: "/", label: "Dashboard", icon: LayoutGrid },
  { href: "/projetos", label: "Projetos", icon: FolderKanban },
  { href: "/documentos", label: "Documentos", icon: BookText },
  { href: "/membros", label: "Membros", icon: Users },
];

export function AppShell({ children }: PropsWithChildren) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <div className="flex min-h-screen">
        <aside className="hidden w-72 shrink-0 border-r border-[var(--sidebar-border)] bg-[var(--sidebar-bg)] px-5 py-6 lg:fixed lg:inset-y-0 lg:left-0 lg:z-40 lg:flex lg:flex-col lg:overflow-y-auto">
          <Link href="/" className="flex items-center gap-3 px-2">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-strong)] text-[var(--accent-contrast)] shadow-[0_12px_30px_rgba(15,23,42,0.18)]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p
                className="text-xs font-semibold uppercase tracking-[0.18em]"
                style={{ color: "var(--sidebar-muted)" }}
              >
                Workspace
              </p>
              <p
                className="text-lg font-semibold"
                style={{ color: "var(--sidebar-text)" }}
              >
                DocsHub
              </p>
            </div>
          </Link>

          <nav className="mt-10 grid gap-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active =
                item.href === "/"
                  ? pathname === item.href
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-colors",
                    active
                      ? "hover:bg-[var(--sidebar-active-bg)]"
                      : "hover:bg-[rgba(255,255,255,0.06)] hover:text-[var(--sidebar-text)]",
                  )}
                  style={
                    active
                      ? {
                          backgroundColor: "var(--sidebar-active-bg)",
                          color: "var(--sidebar-active-text)",
                        }
                      : { color: "var(--sidebar-muted)" }
                  }
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        <div className="flex min-h-screen flex-1 flex-col lg:pl-72">
          <header className="z-30 border-b border-[var(--border-soft)] bg-[var(--header-bg)]/95 backdrop-blur">
            <div className="flex h-18 items-center gap-3 px-4 md:px-6">
              <button
                type="button"
                className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-0)] text-[var(--text-main)] lg:hidden"
                aria-label="Abrir navegacao"
              >
                <Menu className="h-5 w-5" />
              </button>

              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  Aplicacao
                </p>
                <p className="truncate text-lg font-semibold text-[var(--text-main)]">
                  DocsHub
                </p>
              </div>

              <div className="hidden items-center gap-2 rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-0)] px-3 md:flex">
                <Search className="h-4 w-4 text-[var(--text-muted)]" />
                <span className="text-sm text-[var(--text-muted)]">
                  Busca global
                </span>
              </div>

              <Button
                type="button"
                variant="ghost"
                className="relative h-11 w-11 rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-0)] p-0 text-[var(--text-main)] hover:bg-[var(--surface-1)]"
                aria-label="Notificacoes"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
              </Button>

              <ThemeToggle />

              <div className="hidden min-w-[160px] rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-0)] px-4 py-2 md:block">
                <p className="text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Usuario
                </p>
                <p className="text-sm font-semibold text-[var(--text-main)]">
                  Em breve
                </p>
              </div>
            </div>
          </header>

          <main className="flex-1 px-4 py-6 md:px-6 md:py-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
