import CaseStudyHeader from "../../components/case-study/CaseStudyHeader";
import CaseStudyImage from "../../components/case-study/CaseStudyImage";
import CaseStudySection from "../../components/case-study/CaseStudySection";
import DecisionBlock from "../../components/case-study/DecisionBlock";
import ProjectNav from "../../components/case-study/ProjectNav";

import vueEnsembleImg from "../../assets/babilou-optimized/vue-ensemble.png";
import annotationImg from "../../assets/babilou-optimized/annotation.png";
import parcoursFinalImg from "../../assets/babilou-optimized/parcours-mobile.png";
import iterationImg from "../../assets/babilou-optimized/iteration.png";
import syntheseTestsImg from "../../assets/babilou-optimized/test.png";

export default function Babilou() {
  return (
    <div>
      <CaseStudyHeader
        client="Babilou"
        type="Conception de parcours · Tests utilisateurs"
        title="Parcours Search — Babilou"
        tagline={
          <>
            Concevoir, seul, un nouveau parcours de recherche de crèche — de
            l'analyse du besoin parent jusqu'aux tests avec de vrais
            utilisateurs et la mise en production.
          </>
        }
        role="UX/UI Designer — seul sur le projet (conception UX et UI de bout en bout)"
        duration="3 semaines"
        tools="Figma"
      />

      <div className="mx-auto max-w-6xl px-400 pt-1600 sm:px-800 sm:pt-2400">
        <CaseStudyImage
          src={vueEnsembleImg}
          alt="Vue d'ensemble du parcours Search Babilou — écrans mobiles de recherche, résultats et carte des crèches"
          aspect="aspect-[3/2]"
        />
      </div>

      {/* 01 — Le défi */}
      <CaseStudySection number="1" title="Le défi">
        <p>
          Trouver une crèche est un parcours compliqué pour les parents :
          jongler entre disponibilités, localisation et critères personnels.
          À cela s'ajoutait un enjeu propre à Babilou : permettre de
          distinguer clairement les crèches Babilou en propre des crèches
          partenaires.
        </p>
        <p>
          Il fallait concevoir, à partir de zéro, un parcours de recherche à
          la fois simple pour les familles et clair sur cette distinction.
        </p>
      </CaseStudySection>

      {/* 02 — Ma contribution */}
      <CaseStudySection number="2" title="Ma contribution" tinted>
        <p>
          J'ai mené le projet seul, de l'UX à l'UI : analyse du besoin,
          conception du parcours, design des interfaces, puis tests et
          itérations. Une démarche complète, de la définition du problème
          jusqu'à la livraison.
        </p>
      </CaseStudySection>

      {/* 03 — Démarche & décisions */}
      <CaseStudySection number="3" title="Démarche & décisions">
        <p>
          Ma démarche s'est appuyée sur une boucle d'analyse et d'itération.
          J'ai annoté les points de friction — sur l'existant comme sur mes
          propres propositions (clarté des CTA, position du fil d'ariane,
          qualité visuelle) — pour faire évoluer le parcours étape par étape.
          Chaque version était confrontée à des cas d'usage réels avant
          d'être affinée.
        </p>

        <div className="flex flex-col gap-600">
          <DecisionBlock
            title="Analyse & annotations"
            decision="Audit du parcours existant et de mes premières propositions, en annotant directement les écrans : clarté des CTA, position du fil d'ariane, hiérarchie visuelle, distinction crèches en propre / partenaires."
            why="Rendre visibles les points de friction avant de redessiner, plutôt que de partir d'une intuition non vérifiée."
          >
            <CaseStudyImage
              src={annotationImg}
              alt="Capture annotée du parcours existant — CTA non explicite, fil d'ariane mal positionné, mauvaise qualité d'image"
              aspect="aspect-[7/6]"
            />
          </DecisionBlock>

          <DecisionBlock
            title="Conception du parcours"
            decision="Refonte du parcours de recherche de bout en bout : de la formulation du besoin (localisation, disponibilités, critères) jusqu'au résultat, avec une distinction claire entre crèches Babilou et crèches partenaires."
            why="J'ai conçu le parcours en partant du besoin réel des parents — leurs critères, les disponibilités, la localisation — pour structurer la recherche autour de ce qui compte vraiment pour eux. Chaque étape a été simplifiée au maximum pour rendre la recherche d'une crèche la plus fluide possible."
          >
            <CaseStudyImage
              src={parcoursFinalImg}
              alt="Vue d'ensemble des écrans du parcours final — du besoin parent jusqu'au résultat de recherche"
              aspect="aspect-[4/3]"
            />
          </DecisionBlock>

          <DecisionBlock
            title="Itérations"
            decision="Chaque version du parcours a été confrontée à des cas d'usage réels avant d'être affinée, par allers-retours successifs entre conception et test."
            why="Plutôt que de figer une solution d'emblée, j'ai avancé par itérations : les tests faisaient remonter des points de friction concrets, et chaque hypothèse était validée avant de passer à la suite. Le parcours s'est affiné au contact des utilisateurs réels."
          >
            <CaseStudyImage
              src={iterationImg}
              alt="Versions successives des écrans de résultats de recherche, affinées par itérations"
              aspect="aspect-[7/6]"
            />
          </DecisionBlock>
        </div>
      </CaseStudySection>

      {/* 04 — Tests & résultats */}
      <CaseStudySection number="4" title="Tests & résultats" tinted>
        {/* Résultat clé — la boucle de validation, signature de cette case study */}
        <div className="rounded-lg border-l-4 border-border-accent bg-bg-accent-subtle p-600 sm:p-800">
          <span className="text-caption font-medium uppercase tracking-[0.08em] text-text-accent">
            Résultat clé
          </span>
          <p className="mt-100 font-display text-h3 text-text-primary">
            Parcours validé par des tests auprès de vrais parents, puis mis en
            production
          </p>
          <p className="mt-200 text-body-lg text-text-secondary">
            J'ai validé le parcours par des tests de prototype menés avec de
            vrais parents. Ces tests ont confirmé les choix de conception, et
            le parcours a été validé puis mis en production.
          </p>
        </div>

        <CaseStudyImage
          src={syntheseTestsImg}
          alt="Synthèse des tests utilisateurs — compréhension du parcours et recommandations issues des entretiens avec les parents"
        />

        <dl className="grid grid-cols-1 gap-400 sm:grid-cols-3">
          <div className="rounded-lg border border-border-default bg-neutral-0 px-600 py-400">
            <dd className="font-display text-h2 text-text-accent">Tests</dd>
            <dt className="mt-100 text-body-sm text-text-secondary">
              avec de vrais parents
            </dt>
          </div>
          <div className="rounded-lg border border-border-default bg-neutral-0 px-600 py-400">
            <dd className="font-display text-h2 text-text-accent">Validé</dd>
            <dt className="mt-100 text-body-sm text-text-secondary">
              et mis en production
            </dt>
          </div>
          <div className="rounded-lg border border-border-default bg-neutral-0 px-600 py-400">
            <dd className="font-display text-h2 text-text-accent">100%</dd>
            <dt className="mt-100 text-body-sm text-text-secondary">
              UX → UI assuré en autonomie
            </dt>
          </div>
        </dl>
      </CaseStudySection>

      <ProjectNav next={{ title: "Site institutionnel CEDHYS", client: "CEDHYS", href: "/projets/cedhys" }} />
    </div>
  );
}
