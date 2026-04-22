import type { ReactNode } from "react";

type ModuleHeaderProps = {
  title: string;
  description?: string;
  actions?: ReactNode;
  meta?: ReactNode;
};

export function ModuleHeader({
  title,
  description,
  actions,
  meta,
}: ModuleHeaderProps) {
  return (
    <section className="flex flex-col gap-4 border-b border-[var(--border-soft)] pb-5 md:flex-row md:items-end md:justify-between">
      <div>
        {meta ? (
          <div className="mb-3 flex flex-wrap items-center gap-2 text-sm text-[var(--text-muted)]">
            {meta}
          </div>
        ) : null}
        <h1 className="text-2xl font-semibold tracking-[-0.03em] text-[var(--text-main)] md:text-3xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-2 max-w-3xl text-sm leading-6 text-[var(--text-muted)]">
            {description}
          </p>
        ) : null}
      </div>

      {actions ? <div className="flex flex-wrap gap-3">{actions}</div> : null}
    </section>
  );
}
