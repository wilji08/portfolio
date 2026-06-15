interface ImagePlaceholderProps {
  label: string;
  /** Ratio Tailwind, ex. "aspect-[16/9]" (par défaut) ou "aspect-[4/3]". */
  aspect?: string;
}

/** Emplacement visuel réservé (capture, schéma) — à remplacer par un vrai média. */
export default function ImagePlaceholder({ label, aspect = "aspect-[16/9]" }: ImagePlaceholderProps) {
  return (
    <div
      className={`flex ${aspect} w-full items-center justify-center rounded-lg border border-dashed border-border-strong bg-bg-subtle px-600 text-center text-body-sm text-text-secondary`}
    >
      {label}
    </div>
  );
}
