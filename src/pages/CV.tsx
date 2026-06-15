import ObfuscatedEmail from "../components/ObfuscatedEmail";
import { CONTACT } from "../data/contact";

/** Mise en valeur des chiffres-clés (accent bleu, cf. CLAUDE.md). */
function Highlight({ children }: { children: string }) {
  return <strong className="font-semibold text-text-accent">{children}</strong>;
}

interface ExperienceProps {
  title: string;
  meta: string;
  bullets: React.ReactNode[];
}

function Experience({ title, meta, bullets }: ExperienceProps) {
  return (
    <article className="break-inside-avoid">
      <h3 className="text-[11px] font-semibold leading-tight text-text-primary">{title}</h3>
      <p className="mt-[1px] text-[9px] text-text-secondary">{meta}</p>
      <ul className="mt-[3px] flex flex-col gap-[2px] text-[9.5px] leading-[1.35] text-text-primary">
        {bullets.map((bullet, index) => (
          <li key={index} className="flex gap-[5px]">
            <span aria-hidden="true" className="text-text-accent">
              —
            </span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

function SidebarSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="break-inside-avoid">
      <h2 className="border-b border-border-default pb-[2px] text-[10px] font-semibold uppercase tracking-[0.12em] text-text-accent">
        {title}
      </h2>
      <div className="mt-[5px]">{children}</div>
    </section>
  );
}

function SkillPills({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-[4px]">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-sm bg-bg-accent-subtle px-[5px] py-[2px] text-[8.5px] leading-[1.3] text-text-primary"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function CV() {
  return (
    <div className="bg-bg-subtle py-[5mm] print:bg-transparent print:py-0">
      <p className="cv-no-print mx-auto mb-[5mm] max-w-[210mm] px-400 text-center text-body-sm text-text-secondary">
        Aperçu A4 — pour exporter en PDF : <kbd className="rounded-sm border border-border-default px-100">Cmd</kbd>+
        <kbd className="rounded-sm border border-border-default px-100">P</kbd>, destination « Enregistrer en PDF ».
      </p>

      <div className="cv-page relative bg-grid-paper mx-auto bg-bg-default font-sans text-text-primary shadow-card print:shadow-none">
        {/* En-tête — nom dédoublé bleu + contour orange (accent réservé au nom) */}
        <header className="text-center">
          <div className="relative inline-block">
            <p
              aria-hidden="true"
              className="pointer-events-none absolute left-[2px] top-[2px] select-none whitespace-nowrap font-display text-[32px] font-bold leading-none tracking-[-0.02em] text-transparent [-webkit-text-stroke:1px_var(--color-accent-2)]"
            >
              WILLIAM JI
            </p>
            <h1 className="relative whitespace-nowrap font-display text-[32px] font-bold leading-none tracking-[-0.02em] text-text-accent">
              WILLIAM JI
            </h1>
          </div>
          <p className="mt-[4px] text-[11px] font-medium uppercase tracking-[0.2em] text-text-secondary">
            Design System Manager
          </p>
        </header>

        {/* Deux colonnes — large : expériences ; étroite : formations / compétences / langues / contact */}
        <div className="mt-[10px] grid grid-cols-[1fr_minmax(0,62mm)] gap-[8mm] border-t border-border-default pt-[8px]">
          {/* Colonne large — Expériences */}
          <div>
            <h2 className="border-b border-border-default pb-[2px] text-[10px] font-semibold uppercase tracking-[0.12em] text-text-accent">
              Expérience professionnelle
            </h2>

            <div className="mt-[6px] flex flex-col gap-[7px]">
              <Experience
                title="Design System Manager & Lead UI Designer"
                meta="Consulting · Manutan · Gonesse · Jan 2024 – Déc 2025"
                bullets={[
                  <>
                    Pilotage de la création, structuration et maintenance d'un Design
                    System multi-marques (PARCEL) — adopté sur <Highlight>+90%</Highlight> des
                    nouveaux écrans.
                  </>,
                  "Définition des standards UI et des bonnes pratiques design ; gouvernance d'adoption (pas de passage en dev sans le DS).",
                  "Évangélisation et accompagnement des équipes produit, design et tech.",
                  "Conception de wireframes HD et interfaces complexes ; tests utilisateurs.",
                ]}
              />

              <Experience
                title="Lead UI Designer"
                meta="Digilityx · Paris · Sept 2023 – Aujourd'hui"
                bullets={[
                  "Direction artistique sur des projets digitaux clients.",
                  "Refonte graphique et conception d'interfaces ; prototypes animés.",
                  "Ateliers de co-création, veille graphique et techno.",
                  "Intégration des maquettes sur Webflow (dont accessibilité : contraste AA).",
                ]}
              />

              <Experience
                title="UI Designer / Design System Designer"
                meta="Pollux · DOCAPOSTE · Paris · Sept 2019 – Sept 2023"
                bullets={[
                  "Conception d'interfaces UI et wireframes HD pour des produits B2B.",
                  <>
                    Création et évolution d'un Design System multi-produits (Halo, La
                    Poste) : <Highlight>~25 composants</Highlight>, multi-plateforme
                    web/Android/automates ; obtention d'un budget dédié au passage en dev.
                  </>,
                  "Prototypes animés, tests utilisateurs, ateliers de co-création.",
                  "Intégration de maquettes sur Webflow.",
                ]}
              />

              <Experience
                title="UX/UI Designer Junior"
                meta="Blackbeans · Paris · Sept 2017 – Sept 2019"
                bullets={[
                  "Conception de wireframes et interfaces UI ; identités graphiques et UI Kits.",
                  "Intégration web (HTML, CSS, JavaScript) ; prototypes animés ; co-création.",
                ]}
              />
            </div>
          </div>

          {/* Colonne étroite — Formations / Compétences / Langues / Centres d'intérêt / Contact */}
          <div className="flex flex-col gap-[10px]">
            <SidebarSection title="Formations">
              <div className="flex flex-col gap-[6px] text-[9.5px] leading-[1.35] text-text-primary">
                <div>
                  <p className="font-semibold">Product Design</p>
                  <p className="text-text-secondary">
                    The Design Crew · 2022 · Paris
                    <br />
                    Formation Advanced
                  </p>
                </div>
                <div>
                  <p className="font-semibold">Mastère expert en stratégie digitale</p>
                  <p className="text-text-secondary">
                    Digital Campus Paris · 2017–2019 · Paris
                    <br />
                    5e année spécialité UX design
                  </p>
                </div>
              </div>
            </SidebarSection>

            <SidebarSection title="Compétences">
              <div className="flex flex-col gap-[6px]">
                <div>
                  <p className="mb-[3px] text-[9px] font-medium text-text-secondary">Prototypage &amp; UI</p>
                  <SkillPills
                    items={[
                      "Figma (wireframes HD, prototypage avancé)",
                      "Figma Make",
                      "Prototypes animés",
                      "HTML5 / CSS / jQuery",
                      "Webflow",
                    ]}
                  />
                </div>
                <div>
                  <p className="mb-[3px] text-[9px] font-medium text-text-secondary">Design System</p>
                  <SkillPills
                    items={[
                      "Figma (Variables/Tokens, Composants)",
                      "Storybook",
                      "Zeroheight / Supernova",
                      "Notion (documentation)",
                    ]}
                  />
                </div>
              </div>
            </SidebarSection>

            <SidebarSection title="Langues">
              <ul className="text-[9.5px] leading-[1.35] text-text-primary">
                <li>Anglais — B2+</li>
                <li>Chinois — conversationnel</li>
              </ul>
            </SidebarSection>

            <SidebarSection title="Centres d'intérêt">
              <p className="text-[9.5px] leading-[1.35] text-text-primary">
                Sport (football) · Cultures asiatiques · Domotique
              </p>
            </SidebarSection>

            <SidebarSection title="Contact">
              <ul className="flex flex-col gap-[3px] text-[9.5px] leading-[1.35] text-text-primary">
                <li>
                  <ObfuscatedEmail className="text-text-accent underline underline-offset-2 hover:text-text-accent-hover focus-visible:text-text-accent-hover" />
                </li>
                <li>06 26 29 13 31</li>
                <li>
                  <a
                    href={CONTACT.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-text-accent underline underline-offset-2 hover:text-text-accent-hover focus-visible:text-text-accent-hover"
                  >
                    in/jiwilliam
                  </a>
                </li>
                <li className="text-text-secondary">
                  Book : {"{{À COMPLÉTER : URL portfolio}}"}
                </li>
              </ul>
            </SidebarSection>
          </div>
        </div>

        {/* Signature discrète, écho du portfolio */}
        <div className="absolute bottom-[6mm] right-[16mm] flex items-center gap-[6px]">
          <span aria-hidden="true" className="h-px w-[20px] bg-bg-accent" />
          <span className="text-[9px] font-medium tracking-[0.05em] text-text-accent">季威</span>
        </div>
      </div>
    </div>
  );
}
