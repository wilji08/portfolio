import CaseStudyHeader from "../../components/case-study/CaseStudyHeader";
import CaseStudyImage from "../../components/case-study/CaseStudyImage";
import CaseStudySection from "../../components/case-study/CaseStudySection";
import DecisionBlock from "../../components/case-study/DecisionBlock";
import ProjectNav from "../../components/case-study/ProjectNav";

import vueImg from "../../assets/cedhys/vue.png";
import avantApresImg from "../../assets/cedhys-optimized/avantapres.png";
import hierarchieImg from "../../assets/cedhys-optimized/hierarchie.png";

export default function Cedhys() {
  return (
    <div>
      <CaseStudyHeader
        client="CEDHYS"
        type="Refonte · Webflow"
        title="Site institutionnel CEDHYS"
        tagline={
          <>
            Refondre un site institutionnel vieillissant, avec un double
            enjeu : moderniser l'image de marque et clarifier la hiérarchie
            de l'information pour la rendre plus lisible.
          </>
        }
        role="UX/UI Designer & Intégrateur Webflow — de bout en bout"
        duration="Mai 2024 · ~1 mois"
        tools="Figma, Webflow"
      />

      <div className="mx-auto max-w-6xl px-400 pt-1600 sm:px-800 sm:pt-2400">
        <CaseStudyImage
          src={vueImg}
          alt="Vue d'ensemble du site CEDHYS — comparaison avant/après de la page d'accueil"
          aspect="aspect-[8/5]"
        />
      </div>

      {/* 01 — Le défi */}
      <CaseStudySection number="1" title="Le défi">
        <p>
          Refondre un site institutionnel vieillissant, avec un double
          enjeu : moderniser l'image de marque et clarifier la hiérarchie de
          l'information pour la rendre plus lisible.
        </p>
      </CaseStudySection>

      {/* 02 — Ma contribution */}
      <CaseStudySection number="2" title="Ma contribution" tinted>
        <p>
          Projet mené de bout en bout : conception du design et intégration
          complète sous Webflow.
        </p>
      </CaseStudySection>

      {/* 03 — Décisions de design */}
      <CaseStudySection number="3" title="Décisions de design">
        <div className="flex flex-col gap-600">
          <DecisionBlock
            title="Modernisation visuelle"
            decision="Mise à jour de l'identité visuelle du site — typographie, couleurs, mise en page — pour donner une image plus contemporaine de l'association."
            why="Le design d'origine faisait daté et ne reflétait plus le sérieux de l'association. J'ai modernisé l'identité visuelle pour un rendu actuel et crédible."
          >
            <CaseStudyImage
              src={avantApresImg}
              alt="Nouvelle page d'accueil CEDHYS — identité visuelle modernisée"
            />
          </DecisionBlock>

          <DecisionBlock
            title="Hiérarchie de l'information"
            decision="Retravail de la structure et de la hiérarchie des contenus pour rendre l'information plus lisible et plus facile à parcourir."
            why="Les contenus étaient mal structurés et la navigation confuse. J'ai réorganisé l'information et clarifié la navigation pour rendre le site plus lisible et plus simple à parcourir."
          >
            <CaseStudyImage
              src={hierarchieImg}
              alt="Page « Nos activités » du site CEDHYS — nouvelle hiérarchie de l'information"
              aspect="aspect-[4/5]"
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
              href="https://www.cedhys.com/"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2 transition-colors duration-[var(--duration-default)] ease-[var(--ease-default)] hover:text-text-accent focus-visible:text-text-accent"
            >
              cedhys.com
            </a>
          </p>
        </div>
      </CaseStudySection>

      <ProjectNav next={{ title: "Site agence DIGILITYX", client: "Digilityx", href: "/projets/digilityx" }} />
    </div>
  );
}
