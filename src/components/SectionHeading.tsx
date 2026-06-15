interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  /** Couleur du marqueur — écho discret du motif de tokens du hero. */
  accent?: "accent" | "accent-2";
}

export default function SectionHeading({ eyebrow, title, accent = "accent" }: SectionHeadingProps) {
  return (
    <div>
      <div className="flex items-center gap-200">
        <span
          aria-hidden="true"
          className={`size-300 shrink-0 rounded-sm ${
            accent === "accent" ? "bg-bg-accent" : "bg-bg-accent-2"
          }`}
        />
        <p className="text-caption font-medium uppercase tracking-[0.08em] text-text-secondary">
          {eyebrow}
        </p>
      </div>
      <h2 className="mt-100 font-display text-h1 text-balance">{title}</h2>
    </div>
  );
}
