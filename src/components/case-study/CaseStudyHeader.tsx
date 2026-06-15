import { Link } from "react-router-dom";
import ClientLogo from "../ClientLogo";
import { TEXT_LINK_CLASSNAME } from "../Link";
import type { ReactNode } from "react";

interface CaseStudyHeaderProps {
  client: string;
  type: string;
  title: string;
  tagline: ReactNode;
  role: ReactNode;
  duration: ReactNode;
  tools: ReactNode;
}

/** En-tête de case study — back link, identité projet, accroche, méta Rôle/Durée/Outils. */
export default function CaseStudyHeader({
  client,
  type,
  title,
  tagline,
  role,
  duration,
  tools,
}: CaseStudyHeaderProps) {
  return (
    <header className="border-b border-border-default bg-grid-paper px-[var(--grid-size)] py-[calc(var(--grid-size)*2)]">
      <div className="mx-auto max-w-6xl">
        <Link to="/#projets" className={`inline-flex items-center gap-200 ${TEXT_LINK_CLASSNAME}`}>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-[1.25rem]">
            <path
              d="M19 12H5M11 6l-6 6 6 6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Tous les projets
        </Link>

        <div className="mt-[var(--grid-size)] max-w-3xl">
          <div className="flex items-center gap-300">
            <ClientLogo client={client} size="sm" />
            <p className="text-caption font-medium uppercase tracking-[0.08em] text-text-secondary">
              {client} — {type}
            </p>
          </div>

          <h1 className="mt-300 font-display text-h1 text-balance">{title}</h1>

          <p className="mt-[var(--grid-size)] text-body-lg text-text-secondary">{tagline}</p>
        </div>

        <dl className="mt-[calc(var(--grid-size)*2)] grid grid-cols-1 gap-600 border-t border-border-default pt-800 sm:grid-cols-3">
          <div>
            <dt className="text-caption font-medium uppercase tracking-[0.08em] text-text-secondary">
              Rôle
            </dt>
            <dd className="mt-100 text-body">{role}</dd>
          </div>
          <div>
            <dt className="text-caption font-medium uppercase tracking-[0.08em] text-text-secondary">
              Durée
            </dt>
            <dd className="mt-100 text-body">{duration}</dd>
          </div>
          <div>
            <dt className="text-caption font-medium uppercase tracking-[0.08em] text-text-secondary">
              Outils
            </dt>
            <dd className="mt-100 text-body">{tools}</dd>
          </div>
        </dl>
      </div>
    </header>
  );
}
