import CaseStudyHeader from "../../components/case-study/CaseStudyHeader";
import CaseStudyImage from "../../components/case-study/CaseStudyImage";
import CaseStudySection from "../../components/case-study/CaseStudySection";
import DecisionBlock from "../../components/case-study/DecisionBlock";
import ProjectNav from "../../components/case-study/ProjectNav";

import apercuTokensImg from "../../assets/halo/architecture.png";
import composantsWebImg from "../../assets/halo/vue d'ensemble.png";

export default function Halo() {
  return (
    <div>
      <CaseStudyHeader
        client="La Poste"
        type="Design System"
        title="Halo Design System"
        tagline={
          <>
            Concevoir des composants qui tiennent autant sur le web que sur
            des automates tactiles en libre-service — manipulés debout,
            parfois avec des gants, en extérieur. Un même socle, des contextes
            d'usage radicalement différents.
          </>
        }
        role="Design System Designer — responsable des composants"
        duration="1 an"
        tools="Figma, Zeroheight"
      />

      <div className="mx-auto max-w-6xl px-400 pt-1600 sm:px-800 sm:pt-2400">
        <CaseStudyImage
          src={apercuTokensImg}
          alt="Vue d'ensemble du socle de fondations Halo — palette de couleurs, typographie et pictogrammes documentés"
          aspect="aspect-[7/8]"
        />
      </div>

      {/* 01 — Le défi */}
      <CaseStudySection number="1" title="Le défi">
        <p>
          Halo devait servir des canaux très différents : web, Android, et
          des automates tactiles physiques en point de contact. Or un
          composant pensé pour une souris ou un smartphone ne tient pas tel
          quel sur une borne en libre-service — interactions moins précises,
          états fragiles, conditions d'usage difficiles.
        </p>
        <p>
          Le défi : un design system cohérent qui absorbe ces différences de
          technologie et d'usage sans se fragmenter.
        </p>
      </CaseStudySection>

      {/* 02 — Ma contribution */}
      <CaseStudySection number="2" title="Ma contribution" tinted>
        <p>
          J'étais responsable de l'ensemble des composants du système, au
          sein d'une équipe de 3 designers pilotée par un Design System
          Manager. Au-delà de la production, j'ai porté l'évangélisation :
          présentations et travail de conviction pour faire adopter le DS par
          les équipes.
        </p>
        <div className="grid gap-400 sm:grid-cols-2">
          <div className="rounded-lg border border-border-default bg-neutral-0 p-600">
            <h3 className="text-h3 text-text-primary">Mon rôle</h3>
            <p className="mt-200 text-body-lg text-text-secondary">
              Ownership de l'ensemble des composants du système : conception,
              déclinaisons par plateforme (web, Android, automates), et
              évangélisation auprès des équipes pour faire adopter le DS.
            </p>
          </div>
          <div className="rounded-lg border border-border-default bg-neutral-0 p-600">
            <h3 className="text-h3 text-text-primary">
              Le travail de l'équipe (3 designers, sous la direction d'un
              Design System Manager)
            </h3>
            <p className="mt-200 text-body-lg text-text-secondary">
              Pilotage global du Design System et contributions sur les
              autres volets du système.
            </p>
          </div>
        </div>
      </CaseStudySection>

      {/* 03 — Décisions de design + justification */}
      <CaseStudySection number="3" title="Décisions de design">
        <div className="flex flex-col gap-600">
          <DecisionBlock
            title="Architecture à deux niveaux"
            decision="Plutôt que de forcer un composant unique sur tous les supports, une architecture à deux niveaux : un socle de fondations partagé (tokens, couleurs, typographie, espacements) commun à toutes les plateformes, et au-dessus des composants déclinés selon le contexte — web et Android d'un côté, composants dédiés aux automates de l'autre, mais bâtis sur les mêmes fondations."
            why="La cohérence vient du socle, la robustesse vient de la spécialisation."
          >
            <CaseStudyImage
              src={composantsWebImg}
              alt="Documentation des composants Halo DS - Web (Status Tag, Input Text, Buttons) avec leurs états"
              aspect="aspect-[4/3]"
            />
          </DecisionBlock>

          {/* Décision signature : simplification pour le tactile physique */}
          <div className="rounded-lg border-l-4 border-border-accent bg-bg-accent-subtle p-600 sm:p-800">
            <span className="text-caption font-medium uppercase tracking-[0.08em] text-text-accent">
              Décision clé
            </span>
            <h3 className="mt-100 text-h3 text-text-primary">
              Simplification pour le tactile physique
            </h3>
            <dl className="mt-400 flex flex-col gap-400">
              <div>
                <dt className="text-caption font-medium uppercase tracking-[0.08em] text-text-secondary">
                  Décision
                </dt>
                <dd className="mt-100 text-body-lg text-text-primary">
                  Pour les automates, j'ai délibérément simplifié les
                  composants : moins d'états, suppression des interactions
                  fragiles peu fiables sur un écran tactile direct en
                  libre-service.
                </dd>
              </div>
              <div>
                <dt className="text-caption font-medium uppercase tracking-[0.08em] text-text-secondary">
                  Pourquoi
                </dt>
                <dd className="mt-100 text-body-lg text-text-secondary">
                  Sur une borne sans souris ni survol, manipulée debout et
                  parfois avec des gants, la fiabilité prime sur la richesse
                  d'interaction. Chaque état retiré était un point de
                  défaillance en moins.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </CaseStudySection>

      {/* 04 — Résultats mesurables */}
      <CaseStudySection number="4" title="Résultats mesurables" tinted>
        {/* Résultat principal — l'évangélisation aboutit à un engagement budgétaire, en écho au défi d'adoption */}
        <div className="rounded-lg border-l-4 border-border-accent bg-bg-accent-subtle p-600 sm:p-800">
          <span className="text-caption font-medium uppercase tracking-[0.08em] text-text-accent">
            Résultat clé
          </span>
          <p className="mt-100 font-display text-h3 text-text-primary">
            Un budget dédié obtenu pour le développement du design system
          </p>
          <p className="mt-200 text-body-lg text-text-secondary">
            Au-delà de la conception, mon travail de conviction auprès des
            équipes et des décideurs a permis de sécuriser un budget dédié au
            développement du design system — la preuve concrète que sa valeur
            a été reconnue au niveau de l'organisation.
          </p>
        </div>

        <dl className="grid grid-cols-1 gap-400 sm:grid-cols-3">
          <div className="rounded-lg border border-border-default bg-neutral-0 px-600 py-400">
            <dd className="font-display text-h2 text-text-primary">~25</dd>
            <dt className="mt-100 text-body-sm text-text-secondary">composants sous ma responsabilité</dt>
          </div>
          <div className="rounded-lg border border-border-default bg-neutral-0 px-600 py-400">
            <dd className="font-display text-h2 text-text-primary">3</dd>
            <dt className="mt-100 text-body-sm text-text-secondary">contextes (web · Android · automates)</dt>
          </div>
          <div className="rounded-lg border border-border-default bg-neutral-0 px-600 py-400">
            <dd className="font-display text-h2 text-text-primary">1</dd>
            <dt className="mt-100 text-body-sm text-text-secondary">socle de fondations partagé</dt>
          </div>
        </dl>
      </CaseStudySection>

      <ProjectNav next={{ title: "Parcours Search Babilou", client: "Babilou", href: "/projets/babilou" }} />
    </div>
  );
}
