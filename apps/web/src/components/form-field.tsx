import type { PropsWithChildren, ReactNode } from "react";

type FormFieldProps = PropsWithChildren<{
  label: string;
  hint?: string;
  icon?: ReactNode;
}>;

export function FormField({ children, label, hint, icon }: FormFieldProps) {
  return (
    <label className="grid gap-3">
      <span className="flex items-center gap-2 text-sm font-semibold text-[var(--text-main)]">
        {icon}
        {label}
      </span>
      {children}
      {hint ? (
        <span className="text-sm leading-6 text-[var(--text-muted)]">{hint}</span>
      ) : null}
    </label>
  );
}
