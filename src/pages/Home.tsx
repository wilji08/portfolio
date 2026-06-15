import Hero from "../components/Hero";
import ObfuscatedEmail from "../components/ObfuscatedEmail";
import ProjectCard from "../components/ProjectCard";
import SectionHeading from "../components/SectionHeading";
import { ButtonAnchor } from "../components/Button";
import { projects } from "../data/projects";
import { CONTACT } from "../data/contact";

// Liens du pied de page : même taille/style que le reste de la ligne
// (texte gris discret), seul l'effet hover/focus les distingue.
const FOOTER_LINK_CLASSNAME =
  "transition-colors duration-[var(--duration-default)] ease-[var(--ease-default)] hover:text-text-accent focus-visible:text-text-accent";

export default function Home() {
  return (
    <div>
      <Hero />

      <main className="bg-bg-surface-tint">
        {/* Indicateur de scroll — affordance visuelle vers la section
            Projets ; pas de libellé pour éviter le doublon avec le titre
            "02 — Sélection / Projets" juste en dessous. */}
        <div className="flex justify-center pt-[var(--grid-size)]">
          <a
            href="#projets"
            aria-label="Voir les projets"
            className="flex flex-col items-center text-text-secondary transition-colors duration-[var(--duration-default)] ease-[var(--ease-default)] hover:text-text-accent focus-visible:text-text-accent"
          >
            <span aria-hidden="true" className="relative h-1200 w-0.5 overflow-hidden bg-border-strong">
              <span className="scroll-cue-dot absolute left-0 top-0 h-600 w-0.5 bg-bg-accent" />
            </span>
          </a>
        </div>

        <section id="projets" className="mx-auto max-w-6xl px-400 pb-2400 pt-800 sm:px-800 sm:pb-3200 sm:pt-1200">
          <SectionHeading eyebrow="02 — Sélection" title="Projets" accent="accent" />

          <div className="mt-1600 grid grid-cols-1 gap-600 sm:grid-cols-2 sm:gap-800 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      </main>

      <footer className="relative overflow-hidden border-t border-border-default bg-grid-paper px-400 py-1600 sm:px-800 sm:py-2400">
        <div className="relative mx-auto max-w-6xl">
          {/* Marque/signature — écho discret du hero, alignée sur la même
              gouttière que le reste du contenu (pas le bord de l'écran) */}
          <div className="absolute right-0 top-0 hidden items-center gap-300 sm:flex">
            <span className="text-body font-medium tracking-[0.05em] text-text-accent">
              季威
            </span>
            <span aria-hidden="true" className="h-0.5 w-800 bg-bg-accent-2" />
          </div>

          <SectionHeading eyebrow="03 — Contact" title="Travaillons ensemble." />

          <p className="mt-400 max-w-2xl text-body-lg text-text-secondary">
            {CONTACT.name} — UI Designer &amp; Design System Manager. Disponible
            pour des missions de conception d'interface et de pilotage de Design
            System.
          </p>

          <div className="mt-800 flex flex-col gap-600 sm:flex-row sm:items-center sm:gap-800">
            <ButtonAnchor
              variant="primary"
              href="/CV-William-Ji.pdf"
              download
              aria-label="Télécharger le CV (PDF)"
              className="inline-flex items-center justify-center sm:justify-start"
            >
              Télécharger le CV
            </ButtonAnchor>

            <ButtonAnchor
              variant="secondary"
              href={CONTACT.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center sm:justify-start"
            >
              LinkedIn
            </ButtonAnchor>

            <ObfuscatedEmail className="font-display text-h3 text-text-primary transition-colors duration-[var(--duration-default)] ease-[var(--ease-default)] hover:text-text-accent focus-visible:text-text-accent" />
          </div>

          <div className="mt-1600 flex flex-col gap-300 border-t border-border-default pt-800 text-body text-text-secondary sm:flex-row sm:items-baseline sm:justify-between">
            <div className="flex flex-wrap items-baseline gap-300">
              <p className="font-medium text-text-primary">{CONTACT.name}</p>
              <span aria-hidden="true" className="text-text-muted">
                ·
              </span>
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noreferrer"
                className={FOOTER_LINK_CLASSNAME}
              >
                LinkedIn
              </a>
              <span aria-hidden="true" className="text-text-muted">
                ·
              </span>
              <ObfuscatedEmail className={FOOTER_LINK_CLASSNAME} />
            </div>
            <p>2026 / Portfolio</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
