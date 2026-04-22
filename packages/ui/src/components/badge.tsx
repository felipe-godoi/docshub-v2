import type { PropsWithChildren } from "react";
import { cn } from "../lib/cn";

type BadgeProps = PropsWithChildren<{
  tone?: "neutral" | "accent" | "success" | "warning";
  className?: string;
}>;

export function Badge({
  children,
  tone = "neutral",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium tracking-[0.16em] uppercase",
        tone === "neutral" &&
          "border border-[var(--border-soft)] bg-[var(--surface-1)] text-[var(--text-main)]",
        tone === "accent" &&
          "border border-[var(--secondary-hover-border)] bg-[var(--accent-soft)] text-[var(--secondary-hover-text)]",
        tone === "success" && "bg-[var(--success-bg)] text-[var(--success-fg)]",
        tone === "warning" && "bg-[var(--warning-bg)] text-[var(--warning-fg)]",
        className,
      )}
    >
      {children}
    </span>
  );
}
