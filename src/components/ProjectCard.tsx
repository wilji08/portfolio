import { Link } from "react-router-dom";
import type { Project } from "../data/projects";
import ClientLogo from "./ClientLogo";

interface ProjectCardProps {
  project: Project;
}

function TypeBadge({ type }: { type: Project["type"] }) {
  return (
    <p className="text-caption font-medium uppercase tracking-[0.08em] text-text-secondary">
      {type}
    </p>
  );
}

/** Flèche "ouvrir" — accent uniquement au survol/focus de la card. */
function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="size-[1.25rem] shrink-0 text-text-secondary transition-all duration-[var(--duration-default)] ease-[var(--ease-default)] group-hover:-translate-y-100 group-hover:translate-x-100 group-hover:text-text-accent group-focus-visible:-translate-y-100 group-focus-visible:translate-x-100 group-focus-visible:text-text-accent motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
    >
      <path
        d="M7 17 17 7M9 7h8v8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      to={project.href}
      aria-label={`Voir le projet ${project.title}`}
      className="group flex h-full flex-col overflow-hidden rounded-lg bg-neutral-0 shadow-card ring-1 ring-border-default transition-colors duration-[var(--duration-default)] ease-[var(--ease-default)] hover:ring-border-accent focus-visible:ring-border-accent"
    >
      {/* Zone haute — logo client + flèche uniquement ; fond teinté accent
          (bleu très clair), légèrement plus saturé au survol/focus pour
          rester perceptible en plus de la flèche/bordure.
          Hauteur réduite au strict nécessaire (contenu minimal). */}
      <div className="flex flex-col gap-200 bg-bg-accent-subtle p-600 transition-colors duration-[var(--duration-default)] ease-[var(--ease-default)] group-hover:bg-bg-accent-subtle-hover group-focus-visible:bg-bg-accent-subtle-hover sm:p-800">
        <div className="flex justify-end">
          <ArrowIcon />
        </div>

        <div className="flex items-center justify-center py-400">
          <ClientLogo client={project.client} />
        </div>
      </div>

      {/* Bande basse — titre + type à gauche, affordance à droite ; absorbe
          l'écart de hauteur entre les titres pour garder des cards
          de même hauteur. */}
      <div className="flex flex-1 items-center justify-between gap-300 p-600 sm:p-800">
        <div className="min-w-0 flex-1">
          <TypeBadge type={project.type} />
          <h3 className="mt-100 text-lg font-semibold leading-snug text-balance transition-colors duration-[var(--duration-default)] ease-[var(--ease-default)] group-hover:text-text-accent group-focus-visible:text-text-accent">
            {project.title}
          </h3>
        </div>

        {/* Indication visuelle uniquement — toute la card est le lien,
            ce libellé ne doit pas être un second élément focusable. */}
        <span
          aria-hidden="true"
          className="inline-flex shrink-0 items-center whitespace-nowrap rounded-md border border-border-default px-300 py-200 text-body-sm font-medium text-text-primary transition-colors duration-[var(--duration-default)] ease-[var(--ease-default)] group-hover:border-border-accent group-hover:text-text-accent group-focus-visible:border-border-accent group-focus-visible:text-text-accent"
        >
          Voir le projet
        </span>
      </div>
    </Link>
  );
}
