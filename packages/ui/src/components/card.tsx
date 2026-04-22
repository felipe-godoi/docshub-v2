import type { HTMLAttributes, PropsWithChildren } from "react";
import { cn } from "../lib/cn";

type CardProps = PropsWithChildren<HTMLAttributes<HTMLDivElement>>;

export function Card({ children, className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "panel-strong rounded-[28px] border border-[var(--border-soft)] p-6 shadow-[0_18px_45px_rgba(17,24,39,0.06)]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
