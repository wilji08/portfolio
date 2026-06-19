import ObfuscatedEmail from "../components/ObfuscatedEmail";
import { CONTACT } from "../data/contact";

const PORTFOLIO_URL = "https://williamji.vercel.app/";
const PORTFOLIO_URL_DISPLAY = "williamji.vercel.app";

/** Étiquette de section — écho de SectionHeading, adaptée aux tailles fixes
 * nécessaires pour un rendu impression fiable (cf. .pdf-page). */
function Eyebrow({
  children,
  accent = "accent",
}: {
  children: string;
  accent?: "accent" | "accent-2";
}) {
  return (
    <div className="flex items-center gap-[8px]">
      <span
        aria-hidden="true"
        className={`block size-[10px] shrink-0 rounded-sm ${
          accent === "accent" ? "bg-bg-accent" : "bg-bg-accent-2"
        }`}
      />
      <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-text-secondary">
        {children}
      </p>
    </div>
  );
}

/** Chiffre-clé mis en avant, en bleu accent (cf. CLAUDE.md). */
function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-display text-[28px] font-bold leading-none text-text-accent">{value}</p>
      <p className="mt-[3px] text-[9.5px] leading-[1.3] text-text-secondary">{label}</p>
    </div>
  );
}

interface ProjectBlockProps {
  title: string;
  meta: string;
  challengeTitle?: string;
  challenge: string;
  decisionTitle: string;
  decision: string;
  metrics: { value: string; label: string }[];
}

/** Bloc projet — Défi / Décision + chiffres-clés. `break-inside-avoid` pour
 * ne jamais couper un projet entre deux pages à l'impression. */
function ProjectBlock({
  title,
  meta,
  challengeTitle = "Le défi",
  challenge,
  decisionTitle,
  decision,
  metrics,
}: ProjectBlockProps) {
  return (
    <article className="break-inside-avoid rounded-[10px] border border-border-default p-[16px]">
      <h3 className="font-display text-[19px] font-semibold leading-tight text-text-primary">{title}</h3>
      <p className="mt-[2px] text-[10.5px] text-text-secondary">{meta}</p>

      <div className="mt-[12px] grid grid-cols-2 gap-[12px]">
        <div>
          <p className="text-[9px] font-medium uppercase tracking-[0.1em] text-text-secondary">
            {challengeTitle}
          </p>
          <p className="mt-[4px] text-[11px] leading-[1.5] text-text-primary">{challenge}</p>
        </div>
        <div className="rounded-[6px] border-l-[3px] border-border-accent bg-bg-accent-subtle p-[10px]">
          <p className="text-[9px] font-medium uppercase tracking-[0.1em] text-text-accent">
            {decisionTitle}
          </p>
          <p className="mt-[4px] text-[11px] leading-[1.5] text-text-primary">{decision}</p>
        </div>
      </div>

      <div className="mt-[12px] flex flex-wrap gap-[28px] border-t border-border-default pt-[12px]">
        {metrics.map((metric) => (
          <Metric key={metric.label} value={metric.value} label={metric.label} />
        ))}
      </div>
    </article>
  );
}

export default function PortfolioPdf() {
  return (
    <div className="bg-bg-subtle py-[5mm] print:bg-transparent print:py-0">
      <p className="pdf-no-print mx-auto mb-[5mm] max-w-[210mm] px-400 text-center text-body-sm text-text-secondary">
        Aperçu A4 (4 pages) — pour exporter en PDF :{" "}
        <kbd className="rounded-sm border border-border-default px-100">Cmd</kbd>+
        <kbd className="rounded-sm border border-border-default px-100">P</kbd>, destination « Enregistrer en
        PDF ». Cette page n'est pas liée depuis le site.
      </p>

      <div className="mx-auto flex w-[210mm] flex-col gap-[5mm] print:gap-0">
        {/* ============================================================
            PAGE 1 — COUVERTURE
           ============================================================ */}
        <section className="pdf-page relative flex flex-col bg-bg-default bg-grid-paper font-sans text-text-primary shadow-card print:shadow-none">
          {/* Signature, écho du hero */}
          <div className="flex items-center gap-[10px]">
            <span aria-hidden="true" className="h-[2px] w-[28px] bg-bg-accent-2" />
            <span className="text-[12px] font-medium tracking-[0.05em] text-text-accent">季威</span>
          </div>

          <div className="flex flex-1 flex-col justify-center gap-[20px]">
            {/* Nom-signature dédoublé bleu / contour orange — identique au hero */}
            <div className="relative" aria-hidden="true">
              <p className="pointer-events-none absolute left-[3px] top-[3px] select-none whitespace-nowrap font-display text-[64px] font-bold leading-[0.95] tracking-[-0.02em] text-transparent [-webkit-text-stroke:2px_var(--color-accent-2)]">
                WILLIAM JI
              </p>
              <p className="relative whitespace-nowrap font-display text-[64px] font-bold leading-[0.95] tracking-[-0.02em] text-text-accent">
                WILLIAM JI
              </p>
            </div>

            <h1 className="font-display text-[24px] font-semibold leading-tight text-text-primary">
              UI Designer &amp; Design System Manager
            </h1>

            <p className="max-w-[150mm] text-[12.5px] leading-[1.6] text-text-secondary">
              Je conçois des interfaces qui allient esthétique, utilisabilité et accessibilité, et je pilote
              des Design Systems — de l'architecture des tokens à la gouvernance et à l'adoption par les
              équipes.
            </p>

            <a
              href={PORTFOLIO_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-[6px] inline-flex w-fit items-center gap-[10px] rounded-md bg-bg-accent px-[20px] py-[12px] text-[13px] font-medium text-text-on-accent"
            >
              Portfolio interactif <span aria-hidden="true">→</span> {PORTFOLIO_URL_DISPLAY}
            </a>
          </div>

          <div className="flex items-center gap-[8px] border-t border-border-default pt-[12px] text-[11px] text-text-secondary">
            <ObfuscatedEmail className="text-text-primary" />
            <span aria-hidden="true" className="text-text-muted">
              ·
            </span>
            <span>in/jiwilliam</span>
          </div>
        </section>

        {/* ============================================================
            PAGE 2 — DESIGN SYSTEMS
           ============================================================ */}
        <section className="pdf-page relative flex flex-col bg-bg-default font-sans text-text-primary shadow-card print:shadow-none">
          <Eyebrow>01 — Design Systems</Eyebrow>
          <h2 className="mt-[6px] font-display text-[26px] font-semibold text-text-primary">
            Design Systems
          </h2>

          <div className="mt-[18px] flex flex-col gap-[16px]">
            <ProjectBlock
              title="PARCEL Design System"
              meta="Manutan · Design System Manager · 2 ans"
              challenge="Un Design System existait déjà, mais n'était pas utilisé par les équipes. L'enjeu : en construire un réellement adopté, pas seulement documenté."
              decisionTitle="Décision signature"
              decision="Mise en place d'une règle de gouvernance — aucun écran ne passe en développement sans être conçu avec le Design System — accompagnée de formations et d'un suivi régulier de l'adoption."
              metrics={[
                { value: "+90%", label: "des nouveaux écrans utilisent le DS" },
                { value: "~30", label: "composants" },
                { value: "3", label: "marques couvertes" },
                { value: "6", label: "Product Designers accompagnés" },
              ]}
            />

            <ProjectBlock
              title="Halo Design System"
              meta="La Poste · Design System Designer, responsable composants"
              challenge="Un système multi-plateforme à couvrir : web, Android et automates tactiles en points de vente, avec des contraintes de fiabilité très différentes."
              decisionTitle="Décision"
              decision="Architecture à deux niveaux (fondations communes, déclinaisons par plateforme) et composants automates simplifiés pour fiabiliser l'usage tactile en conditions réelles."
              metrics={[
                { value: "~25", label: "composants" },
                { value: "3", label: "plateformes — web, Android, automates" },
                { value: "Budget", label: "dédié obtenu pour le passage en dev" },
              ]}
            />
          </div>
        </section>

        {/* ============================================================
            PAGE 3 — UX & WEBFLOW
           ============================================================ */}
        <section className="pdf-page relative flex flex-col bg-bg-default font-sans text-text-primary shadow-card print:shadow-none">
          <Eyebrow accent="accent-2">02 — UX &amp; Webflow</Eyebrow>
          <h2 className="mt-[6px] font-display text-[26px] font-semibold text-text-primary">
            UX &amp; Webflow
          </h2>

          <div className="mt-[18px] flex flex-col gap-[16px]">
            <ProjectBlock
              title="Parcours Search Babilou"
              meta="Babilou · UX/UI Designer, seul sur le projet"
              challenge="Simplifier le parcours de recherche d'une crèche, tout en distinguant clairement les établissements Babilou des établissements partenaires."
              decisionTitle="Démarche"
              decision="Démarche itérative : audit du parcours existant, nouvelles versions testées et ajustées avec de vrais parents jusqu'à validation."
              metrics={[{ value: "Validé", label: "en tests utilisateurs et mis en production" }]}
            />

            <article className="break-inside-avoid rounded-[10px] border border-border-default p-[16px]">
              <h3 className="font-display text-[19px] font-semibold leading-tight text-text-primary">
                Refontes Webflow — Digilityx &amp; Cedhys
              </h3>
              <p className="mt-[2px] text-[10.5px] text-text-secondary">
                UX/UI Designer &amp; Intégrateur Webflow, de bout en bout
              </p>

              <div className="mt-[12px] grid grid-cols-2 gap-[12px]">
                <div className="rounded-[6px] border-l-[3px] border-border-accent bg-bg-accent-subtle p-[10px]">
                  <p className="text-[9px] font-medium uppercase tracking-[0.1em] text-text-accent">
                    Digilityx
                  </p>
                  <p className="mt-[4px] text-[11px] leading-[1.5] text-text-primary">
                    Ajustement du rouge de marque pour atteindre la conformité d'accessibilité AA, et
                    passage à des fonds clairs pour améliorer la lisibilité.
                  </p>
                </div>
                <div className="rounded-[6px] border-l-[3px] border-border-accent bg-bg-accent-subtle p-[10px]">
                  <p className="text-[9px] font-medium uppercase tracking-[0.1em] text-text-accent">
                    Cedhys
                  </p>
                  <p className="mt-[4px] text-[11px] leading-[1.5] text-text-primary">
                    Modernisation visuelle et clarification de la hiérarchie de l'information du site
                    institutionnel — cedhys.com.
                  </p>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* ============================================================
            PAGE 4 — CONTACT
           ============================================================ */}
        <section className="pdf-page relative flex flex-col bg-bg-default bg-grid-paper font-sans text-text-primary shadow-card print:shadow-none">
          <div className="flex items-center gap-[10px]">
            <span aria-hidden="true" className="h-[2px] w-[28px] bg-bg-accent-2" />
            <span className="text-[12px] font-medium tracking-[0.05em] text-text-accent">季威</span>
          </div>

          <div className="flex flex-1 flex-col justify-center gap-[20px]">
            <h2 className="max-w-[150mm] font-display text-[26px] font-semibold leading-tight text-text-primary">
              Découvrir les études de cas complètes
            </h2>

            <a
              href={PORTFOLIO_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit items-center gap-[10px] rounded-md bg-bg-accent px-[20px] py-[12px] text-[13px] font-medium text-text-on-accent"
            >
              Voir le portfolio <span aria-hidden="true">→</span> {PORTFOLIO_URL_DISPLAY}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-[8px] border-t border-border-default pt-[12px] text-[11px] text-text-secondary">
            <p className="font-medium text-text-primary">{CONTACT.name}</p>
            <span aria-hidden="true" className="text-text-muted">
              ·
            </span>
            <ObfuscatedEmail className="text-text-primary" />
            <span aria-hidden="true" className="text-text-muted">
              ·
            </span>
            <span>06 26 29 13 31</span>
            <span aria-hidden="true" className="text-text-muted">
              ·
            </span>
            <span>in/jiwilliam</span>
          </div>
        </section>
      </div>
    </div>
  );
}
