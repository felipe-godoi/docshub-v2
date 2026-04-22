import type { PropsWithChildren } from "react";

type StatProps = PropsWithChildren<{
  label: string;
  value: string;
}>;

export function Stat({ label, value, children }: StatProps) {
  return (
    <div className="panel-soft rounded-[24px] border border-[var(--border-soft)] p-4">
      <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
        {label}
      </p>
      <p className="mt-3 text-3xl font-semibold text-[var(--text-main)]">
        {value}
      </p>
      {children ? (
        <div className="mt-2 text-sm text-[var(--text-muted)]">{children}</div>
      ) : null}
    </div>
  );
}
