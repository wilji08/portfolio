import type { ReactNode } from "react";

interface DecisionBlockProps {
  title: string;
  decision: ReactNode;
  why: ReactNode;
  children?: ReactNode;
}

/** Décision de design : décision + justification. */
export default function DecisionBlock({ title, decision, why, children }: DecisionBlockProps) {
  return (
    <div className="rounded-lg border border-border-default bg-neutral-0 p-600 sm:p-800">
      <h3 className="text-h3 text-text-primary">{title}</h3>
      <dl className="mt-400 flex flex-col gap-400">
        <div>
          <dt className="text-caption font-medium uppercase tracking-[0.08em] text-text-secondary">
            Décision
          </dt>
          <dd className="mt-100 text-body-lg text-text-primary">{decision}</dd>
        </div>
        <div>
          <dt className="text-caption font-medium uppercase tracking-[0.08em] text-text-secondary">
            Pourquoi
          </dt>
          <dd className="mt-100 text-body-lg text-text-secondary">{why}</dd>
        </div>
      </dl>
      {children && <div className="mt-600">{children}</div>}
    </div>
  );
}
