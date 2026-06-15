import type { ReactNode } from "react";
import SectionHeading from "../SectionHeading";

interface CaseStudySectionProps {
  number: string;
  title: string;
  children: ReactNode;
  /** Alterne le fond pour rythmer la lecture (cf. CLAUDE.md : alterner doc/écrans). */
  tinted?: boolean;
}

export default function CaseStudySection({ number, title, children, tinted = false }: CaseStudySectionProps) {
  return (
    <section className={tinted ? "bg-bg-surface-tint" : undefined}>
      <div className="mx-auto max-w-6xl px-400 py-1600 sm:px-800 sm:py-2400">
        <SectionHeading eyebrow={`0${number} — ${title}`} title={title} />
        <div className="mt-800 flex flex-col gap-600 text-body-lg text-text-secondary [&>p]:max-w-[70ch]">
          {children}
        </div>
      </div>
    </section>
  );
}
