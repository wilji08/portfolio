import { useSearchParams } from "react-router-dom";
import AvatarPortrait from "./AvatarPortrait";
import { ButtonAnchor } from "./Button";
import { CONTACT } from "../data/contact";

const MAX_NAME_LENGTH = 40;

/** Met en majuscule la première lettre de chaque mot/segment (ex. "galadrim" → "Galadrim", "jean-paul" → "Jean-Paul"), reste en minuscules sinon. */
function capitalize(name: string): string {
  return name
    .toLowerCase()
    .split(/(\s+|-)/)
    .map((part) => (part ? part.charAt(0).toUpperCase() + part.slice(1) : part))
    .join("");
}

/**
 * Nettoie le paramètre `?to=` : longueur raisonnable, espaces superflus
 * retirés, casse normalisée. React échappe déjà le contenu affiché (pas de
 * risque XSS), cette fonction ne sert qu'à éviter qu'une valeur absurde
 * casse la mise en page du hero.
 */
function sanitizeRecipient(raw: string | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  return capitalize(trimmed.slice(0, MAX_NAME_LENGTH));
}

export default function Hero() {
  const [searchParams] = useSearchParams();
  const recipient = sanitizeRecipient(searchParams.get("to"));

  return (
    <header className="relative h-[90vh] overflow-y-auto overflow-x-hidden border-b border-border-default bg-grid-paper px-[var(--grid-size)] py-[calc(var(--grid-size)*2)]">
      <div className="relative mx-auto flex h-full w-full max-w-6xl flex-col items-start [justify-content:safe_center]">
        {/* Marque/signature — ancrée en haut à gauche, jamais centrée */}
        <div className="absolute left-0 top-0 flex items-center gap-300">
          <span aria-hidden="true" className="h-0.5 w-800 bg-bg-accent-2" />
          <span className="text-body font-medium tracking-[0.05em] text-text-accent">
            季威
          </span>
        </div>

        {/* Bloc principal — groupé et centré dans les 90vh, rythme vertical
            cale sur --grid-size. En lg+, texte et portrait se partagent la
            largeur ; en deçà, le portrait se replace sous le texte. */}
        <div className="flex flex-col gap-[calc(var(--grid-size)*2)] py-[calc(var(--grid-size)*2)] lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-[var(--grid-size)]">
            <div className="flex flex-col gap-200">
              {/* Eyebrow personnalisé (?to=) — au-dessus de la signature, en accent. */}
              {recipient && (
                <p className="text-body font-bold text-text-accent-2">Bonjour {recipient}</p>
              )}

              {/* Nom-signature dédoublé */}
              <div className="relative" aria-hidden="true">
                <p className="pointer-events-none absolute left-200 top-200 select-none whitespace-nowrap font-display text-[clamp(1.5rem,0.75rem+4.25vw,4.25rem)] font-bold leading-[0.95] tracking-[-0.02em] text-transparent [-webkit-text-stroke:1.5px_var(--color-accent-2)]">
                  William JI
                </p>
                <p className="relative whitespace-nowrap font-display text-[clamp(1.5rem,0.75rem+4.25vw,4.25rem)] font-bold leading-[0.95] tracking-[-0.02em] text-text-accent">
                  William JI
                </p>
              </div>
            </div>

            <div className="max-w-2xl">
              <h1 className="text-h2 text-balance lg:whitespace-nowrap">
                UI Designer &amp; Design System Manager
              </h1>

              <p className="mt-[var(--grid-size)] text-body text-text-secondary">
                Je conçois des interfaces qui allient esthétique, utilisabilité et
                accessibilité, et je pilote des Design Systems — de l'architecture
                des tokens à la gouvernance et à l'adoption par les équipes. Je
                maîtrise aussi Webflow, pour relier conception et développement.
              </p>

              <div className="mt-[var(--grid-size)] flex flex-wrap items-center gap-400">
                <ButtonAnchor
                  variant="primary"
                  href="/CV-William-Ji.pdf"
                  download
                  aria-label="Télécharger le CV (PDF)"
                  className="inline-flex items-center"
                >
                  Télécharger le CV
                </ButtonAnchor>
                <ButtonAnchor
                  variant="secondary"
                  href={CONTACT.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center"
                >
                  LinkedIn
                </ButtonAnchor>
              </div>
            </div>
          </div>

          {/* Portrait — posé sur la grille, dédoublé bleu/orange comme le titre */}
          <AvatarPortrait className="w-[13rem] shrink-0 self-center sm:w-[16rem] lg:w-[19rem] lg:translate-x-[var(--grid-size)] lg:self-auto xl:w-[22rem] xl:translate-x-[calc(var(--grid-size)*2)]" />
        </div>
      </div>
    </header>
  );
}
