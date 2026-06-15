import CaseStudyHeader from "../../components/case-study/CaseStudyHeader";
import CaseStudyImage from "../../components/case-study/CaseStudyImage";
import CaseStudySection from "../../components/case-study/CaseStudySection";
import DecisionBlock from "../../components/case-study/DecisionBlock";
import ProjectNav from "../../components/case-study/ProjectNav";

import vueImg from "../../assets/digilityx/vue.png";
import contrasteImg from "../../assets/digilityx-optimized/contraste.png";
import iterationImg from "../../assets/digilityx-optimized/iteration.png";

export default function Digilityx() {
  return (
    <div>
      <CaseStudyHeader
        client="Digilityx"
        type="Refonte · Webflow"
        title="Site agence DIGILITYX"
        tagline={
          <>
            Refondre le site d'une agence pour renforcer son identité tout en
            améliorant la lisibilité.
          </>
        }
        role="UX/UI Designer & Intégrateur Webflow — de bout en bout"
        duration="Janvier–Mars 2024 · 3 mois"
        tools="Figma, Webflow"
      />

      <div className="mx-auto max-w-6xl px-400 pt-1600 sm:px-800 sm:pt-2400">
        <CaseStudyImage
          src={vueImg}
          alt="Vue d'ensemble du site DIGILITYX — comparaison avant/après de la page d'accueil"
          aspect="aspect-[8/5]"
        />
      </div>

      {/* 01 — Le défi */}
      <CaseStudySection number="1" title="Le défi">
        <p>
          Refondre le site d'une agence pour renforcer son identité tout en
          améliorant la lisibilité.
        </p>
      </CaseStudySection>

      {/* 02 — Ma contribution */}
      <CaseStudySection number="2" title="Ma contribution" tinted>
        <p>Conception et intégration Webflow de bout en bout.</p>
      </CaseStudySection>

      {/* 03 — Décisions de design */}
      <CaseStudySection number="3" title="Décisions de design">
        <div className="flex flex-col gap-600">
          {/* Décision signature : accessibilité de l'identité de marque */}
          <div className="rounded-lg border-l-4 border-border-accent bg-bg-accent-subtle p-600 sm:p-800">
            <span className="text-caption font-medium uppercase tracking-[0.08em] text-text-accent">
              Décision clé — Accessibilité
            </span>
            <h3 className="mt-100 text-h3 text-text-primary">
              Un rouge de marque conforme WCAG AA
            </h3>
            <dl className="mt-400 flex flex-col gap-400">
              <div>
                <dt className="text-caption font-medium uppercase tracking-[0.08em] text-text-secondary">
                  Décision
                </dt>
                <dd className="mt-100 text-body-lg text-text-primary">
                  Le rouge de l'identité de marque ne respectait pas le
                  contraste minimum WCAG AA. Je l'ai ajusté pour atteindre la
                  conformité tout en le gardant fidèle à l'ADN visuel de la
                  marque.
                </dd>
              </div>
              <div>
                <dt className="text-caption font-medium uppercase tracking-[0.08em] text-text-secondary">
                  Pourquoi
                </dt>
                <dd className="mt-100 text-body-lg text-text-secondary">
                  Concilier accessibilité et identité, sans sacrifier l'un
                  pour l'autre.
                </dd>
              </div>
            </dl>
            <div className="mt-600">
              <CaseStudyImage
                src={contrasteImg}
                alt="Comparaison avant/après — rouge de marque ajusté pour la conformité WCAG AA"
                aspect="aspect-[6/5]"
              />
            </div>
          </div>

          <DecisionBlock
            title="Lisibilité — fonds clairs"
            decision="Passage de fonds sombres à des fonds clairs pour améliorer le confort de lecture."
            why="Les fonds sombres d'origine créaient une fatigue visuelle et un rendu lourd, peu aéré. Le passage à des fonds clairs a allégé l'ensemble et amélioré le confort de lecture."
          >
            <CaseStudyImage
              src={iterationImg}
              alt="Nouvelle interface DIGILITYX — fonds clairs pour améliorer le confort de lecture"
              aspect="aspect-[2/3]"
            />
          </DecisionBlock>
        </div>
      </CaseStudySection>

      {/* 04 — Résultat */}
      <CaseStudySection number="4" title="Résultat" tinted>
        <div className="rounded-lg border-l-4 border-border-accent bg-bg-accent-subtle p-600 sm:p-800">
          <span className="text-caption font-medium uppercase tracking-[0.08em] text-text-accent">
            Résultat
          </span>
          <p className="mt-100 font-display text-h3 text-text-primary">
            Site refondu et mis en ligne — consultable sur{" "}
            <a
              href="https://www.digilityx.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 transition-colors duration-[var(--duration-default)] ease-[var(--ease-default)] hover:text-text-accent focus-visible:text-text-accent"
            >
              digilityx.com
            </a>
          </p>
        </div>
      </CaseStudySection>

      <ProjectNav />
    </div>
  );
}
