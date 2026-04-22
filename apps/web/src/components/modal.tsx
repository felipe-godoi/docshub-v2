"use client";

import {
  useEffect,
  useId,
  type PropsWithChildren,
} from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { Button, cn } from "@docshub/ui";

type ModalProps = PropsWithChildren<{
  open: boolean;
  title: string;
  description?: string;
  onClose: () => void;
  size?: "default" | "wide" | "fullscreen";
  panelClassName?: string;
  bodyClassName?: string;
}>;

export function Modal({
  open,
  title,
  description,
  onClose,
  size = "default",
  panelClassName,
  bodyClassName,
  children,
}: ModalProps) {
  const titleId = useId();

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [onClose, open]);

  if (typeof document === "undefined" || !open) {
    return null;
  }

  return createPortal(
    <div
      className={cn(
        "fixed inset-0 z-[120] flex bg-[rgba(15,23,42,0.48)] px-4 py-6",
        size === "fullscreen" && "px-0 py-0",
      )}
    >
      <button
        type="button"
        className="absolute inset-0"
        aria-label="Fechar modal"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cn(
          "panel-strong relative z-10 flex w-full flex-col overflow-hidden border border-[var(--border-soft)] shadow-[0_28px_80px_rgba(15,23,42,0.28)]",
          size === "default" &&
            "m-auto max-h-[90vh] max-w-3xl rounded-[32px]",
          size === "wide" && "m-auto max-h-[90vh] max-w-5xl rounded-[32px]",
          size === "fullscreen" && "h-full rounded-none border-0 shadow-none",
          panelClassName,
        )}
      >
        <div
          className={cn(
            "flex items-start justify-between gap-4 border-b border-[var(--border-soft)] px-6 py-5",
            size === "fullscreen" && "px-8 py-6 md:px-10",
          )}
        >
          <div>
            <h2
              id={titleId}
              className="text-xl font-semibold tracking-[-0.02em] text-[var(--text-main)]"
            >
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

        <div
          className={cn(
            "overflow-y-auto px-6 py-6",
            size === "fullscreen" && "flex-1 px-8 py-8 md:px-10",
            bodyClassName,
          )}
        >
          {children}
        </div>
      </div>
    </div>,
    document.body,
  );
}
