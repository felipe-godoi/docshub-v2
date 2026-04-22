import type { ReactNode } from "react";
import { Badge, Button } from "@docshub/ui";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  auxiliary?: ReactNode;
};

export function PageIntro({
  eyebrow,
  title,
  description,
  actionLabel,
  actionHref,
  auxiliary,
}: PageIntroProps) {
  return (
    <section className="relative overflow-hidden rounded-[36px] p-6 md:p-8">
      <div className="absolute inset-0 rounded-[36px] bg-[linear-gradient(135deg,var(--panel-strong),transparent_72%)]" />
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="relative max-w-3xl">
          <Badge tone="accent">{eyebrow}</Badge>
          <h1 className="page-title mt-5 text-4xl text-[var(--text-main)] md:text-6xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-[var(--text-main)]/82">
            {description}
          </p>
        </div>

        <div className="relative flex flex-col items-start gap-3">
          {auxiliary}
          {actionLabel && actionHref ? (
            <Button href={actionHref}>{actionLabel}</Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
