interface CaseStudyImageProps {
  src: string;
  alt: string;
  /** Ratio Tailwind, ex. "aspect-[16/9]" (par défaut) ou "aspect-[4/3]". */
  aspect?: string;
}

/** Capture ou schéma réel illustrant une décision de design. */
export default function CaseStudyImage({ src, alt, aspect = "aspect-[16/9]" }: CaseStudyImageProps) {
  return (
    <div className={`${aspect} w-full overflow-hidden rounded-lg border border-border-default bg-bg-subtle`}>
      <img src={src} alt={alt} className="size-full object-contain" />
    </div>
  );
}
