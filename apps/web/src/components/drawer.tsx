"use client";

import type { PropsWithChildren } from "react";
import { X } from "lucide-react";
import { Button, cn } from "@docshub/ui";

type DrawerProps = PropsWithChildren<{
  open: boolean;
  title: string;
  description?: string;
  onClose: () => void;
  size?: "default" | "wide";
}>;

export function Drawer({
  open,
  title,
  description,
  onClose,
  size = "default",
  children,
}: DrawerProps) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[rgba(15,23,42,0.36)]">
      <button
        type="button"
        className="flex-1 cursor-default"
        aria-label="Fechar drawer"
        onClick={onClose}
      />
      <aside
        className={cn(
          "flex h-full w-full max-w-xl flex-col border-l border-[var(--border-soft)] bg-[var(--surface-0)] shadow-[0_28px_60px_rgba(15,23,42,0.18)]",
          size === "wide" && "max-w-2xl",
        )}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-soft)] px-5 py-4">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.02em] text-[var(--text-main)]">
              {title}
            </h2>
            {description ? (
              <p className="mt-1 text-sm leading-6 text-[var(--text-muted)]">
                {description}
              </p>
            ) : null}
          </div>

          <Button
            type="button"
            variant="ghost"
            onClick={onClose}
            className="h-10 w-10 rounded-2xl border border-[var(--border-soft)] p-0 text-[var(--text-main)]"
            aria-label="Fechar"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">{children}</div>
      </aside>
    </div>
  );
}
