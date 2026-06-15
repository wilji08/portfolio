import { ButtonLink } from "../Button";

interface ProjectNavProps {
  next?: {
    title: string;
    client: string;
    href: string;
  };
}

/** Navigation de fin de case study — retour à la liste, projet suivant. */
export default function ProjectNav({ next }: ProjectNavProps) {
  return (
    <nav
      aria-label="Navigation projet"
      className="border-t border-border-default bg-grid-paper px-[var(--grid-size)] py-[calc(var(--grid-size)*2)]"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-600 sm:flex-row sm:items-center sm:justify-between">
        <ButtonLink
          to="/#projets"
          variant="secondary"
          className="inline-flex items-center"
        >
          ← Tous les projets
        </ButtonLink>

        {next && (
          <ButtonLink
            to={next.href}
            variant="secondary"
            className="group inline-flex items-center justify-between gap-400 sm:justify-end"
          >
            <span className="text-right">
              <span className="block text-caption uppercase tracking-[0.08em] text-text-secondary">
                Projet suivant
              </span>
              <span className="block text-body font-medium text-text-primary transition-colors duration-[var(--duration-default)] ease-[var(--ease-default)] group-hover:text-text-accent">
                {next.title} — {next.client}
              </span>
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="size-[1.25rem] shrink-0 text-text-secondary transition-all duration-[var(--duration-default)] ease-[var(--ease-default)] group-hover:translate-x-100 group-hover:text-text-accent motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
            >
              <path
                d="M5 12h14M13 6l6 6-6 6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </ButtonLink>
        )}
      </div>
    </nav>
  );
}
