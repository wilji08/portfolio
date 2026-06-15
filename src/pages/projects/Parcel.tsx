import CaseStudyHeader from "../../components/case-study/CaseStudyHeader";
import CaseStudyImage from "../../components/case-study/CaseStudyImage";
import CaseStudySection from "../../components/case-study/CaseStudySection";
import DecisionBlock from "../../components/case-study/DecisionBlock";
import ProjectNav from "../../components/case-study/ProjectNav";
import tokenImg from "../../assets/manutan/token.png";
import composantImg from "../../assets/manutan/composant.png";
import documentationImg from "../../assets/manutan/documentation.png";

export default function Parcel() {
  return (
    <div>
      <CaseStudyHeader
        client="Manutan"
        type="Design System"
        title="PARCEL Design System"
        tagline={
          <>
            Manutan disposait déjà d'un design system — mais personne ne
            l'utilisait. J'ai conçu et piloté PARCEL pour qu'il soit, cette
            fois, réellement adopté : un système multi-marques que les équipes
            produit utilisent au quotidien.
          </>
        }
        role="Design System Manager"
        duration="2 ans"
        tools="Figma, Supernova, Storybook"
      />

      {/* 01 — Le défi */}
      <CaseStudySection number="1" title="Le défi">
        <p>
          Manutan opère plusieurs marques avec une interface incohérente d'un
          produit à l'autre, des composants redéveloppés en double par chaque
          équipe, et aucune gouvernance commune. Un design system existait
          déjà, mais il n'était pas utilisé.
        </p>
        <p>
          Le véritable enjeu n'était donc pas d'en créer un de plus : c'était
          d'en bâtir un que les équipes adoptent vraiment.
        </p>
      </CaseStudySection>

      {/* 02 — Ma contribution */}
      <CaseStudySection number="2" title="Ma contribution" tinted>
        <p>
          J'ai piloté et produit PARCEL de bout en bout : définition de
          l'architecture, des règles de gouvernance et des arbitrages, en
          parallèle de la conception des fondations et des composants.
          J'ai travaillé avec une équipe de 6 Product Designers et 2 UX
          Researchers, sous la direction d'un Head of Design.
        </p>
        <div className="grid gap-400 sm:grid-cols-2">
          <div className="rounded-lg border border-border-default bg-neutral-0 p-600">
            <h3 className="text-h3 text-text-primary">Mon rôle</h3>
            <p className="mt-200 text-body-lg text-text-secondary">
              Architecture, gouvernance et production du système : définition
              des fondations (tokens, composants), des règles d'adoption et
              des arbitrages de gouvernance.
            </p>
          </div>
          <div className="rounded-lg border border-border-default bg-neutral-0 p-600">
            <h3 className="text-h3 text-text-primary">
              Le travail de l'équipe (6 Product Designers, 2 UX Researchers,
              sous la direction d'un Head of Design)
            </h3>
            <p className="mt-200 text-body-lg text-text-secondary">
              Mise en œuvre de PARCEL à l'échelle des produits, déclinaisons
              par marque, recherche utilisateur.
            </p>
          </div>
        </div>
      </CaseStudySection>

      {/* 03 — Décisions de design + justification */}
      <CaseStudySection number="3" title="Décisions de design">
        <div className="flex flex-col gap-600">
          {/* Décision signature : gouvernance et adoption */}
          <div className="rounded-lg border-l-4 border-border-accent bg-bg-accent-subtle p-600 sm:p-800">
            <span className="text-caption font-medium uppercase tracking-[0.08em] text-text-accent">
              Décision clé
            </span>
            <h3 className="mt-100 text-h3 text-text-primary">
              Gouvernance et adoption
            </h3>
            <dl className="mt-400 flex flex-col gap-400">
              <div>
                <dt className="text-caption font-medium uppercase tracking-[0.08em] text-text-secondary">
                  Décision
                </dt>
                <dd className="mt-100 text-body-lg text-text-primary">
                  La décision la plus structurante n'a pas été technique mais
                  organisationnelle. Pour garantir l'adoption — l'écueil exact
                  qui avait condamné l'ancien système — j'ai posé une règle
                  simple et ferme : aucune maquette ne passe en développement
                  si elle n'utilise pas les tokens et composants de PARCEL.
                </dd>
              </div>
              <div>
                <dt className="text-caption font-medium uppercase tracking-[0.08em] text-text-secondary">
                  Pourquoi
                </dt>
                <dd className="mt-100 text-body-lg text-text-secondary">
                  Je l'ai accompagnée de formations auprès des designers et
                  des développeurs, et de points de suivi individuels avec
                  chaque designer. Le système n'est pas seulement documenté :
                  il est devenu le passage obligé de la production.
                </dd>
              </div>
            </dl>
          </div>

          <DecisionBlock
            title="Fondations — tokens multi-marques"
            decision="Une base de tokens partagée (texte, composants) commune aux trois marques, surmontée de tokens de marque pour absorber les spécificités de chacune."
            why="Un seul système, trois identités, sans duplication."
          >
            <CaseStudyImage
              src={tokenImg}
              alt="Tokens PARCEL — couleurs, typographie et breakpoints documentés dans Supernova"
              aspect="aspect-[4/3]"
            />
            <p className="mt-300 text-body-sm text-text-secondary sm:hidden">
              Version condensée mobile — le détail des couches de tokens
              (base partagée, marque, composant) est disponible dans la
              documentation complète maintenue sur Supernova.
            </p>
          </DecisionBlock>

          <DecisionBlock
            title="Composants"
            decision="Construire une librairie de composants partagée, documentée avec tous ses états (default / hover / focus / disabled / error), utilisable par les 3 marques."
            why="Réduire la duplication entre équipes et fiabiliser l'accessibilité (contrastes, cibles tactiles, navigation clavier) en la traitant une fois, au niveau du composant, plutôt que produit par produit."
          >
            <CaseStudyImage
              src={composantImg}
              alt="Librairie de composants PARCEL — bouton, états default / hover / active / disabled"
            />
          </DecisionBlock>

          <DecisionBlock
            title="Documentation — un choix pragmatique"
            decision="Conserver Supernova, déjà en place, plutôt que d'imposer une migration d'outil."
            why="Forcer un changement aurait déclenché un bras de fer avec la DSI et ralenti le projet pour un gain marginal. La priorité était l'adoption, pas l'outil parfait — avec des besoins plus simples, un Notion aurait d'ailleurs suffi."
          >
            <CaseStudyImage
              src={documentationImg}
              alt="Documentation Supernova — page d'un composant bouton avec ses usages"
            />
          </DecisionBlock>
        </div>
      </CaseStudySection>

      {/* 04 — Résultats mesurables */}
      <CaseStudySection number="4" title="Résultats mesurables" tinted>
        <p>
          L'ancien système n'était pas utilisé. Aujourd'hui, plus de 90% des
          nouveaux écrans sont construits avec PARCEL.
        </p>

        {/* Résultat principal — adoption, en écho à la décision de gouvernance */}
        <div className="rounded-lg border-l-4 border-border-accent bg-bg-accent-subtle p-600 sm:p-800">
          <dd className="font-display text-h1 text-text-accent">90%+</dd>
          <dt className="mt-100 text-body-lg text-text-primary">
            des nouveaux écrans construits avec PARCEL
          </dt>
        </div>

        <dl className="grid grid-cols-1 gap-400 sm:grid-cols-3">
          <div className="rounded-lg border border-border-default bg-neutral-0 px-600 py-400">
            <dd className="font-display text-h2 text-text-primary">3</dd>
            <dt className="mt-100 text-body-sm text-text-secondary">
              marques couvertes (Parcel, Pichon, Middle Office)
            </dt>
          </div>
          <div className="rounded-lg border border-border-default bg-neutral-0 px-600 py-400">
            <dd className="font-display text-h2 text-text-primary">~30</dd>
            <dt className="mt-100 text-body-sm text-text-secondary">composants documentés</dt>
          </div>
          <div className="rounded-lg border border-border-default bg-neutral-0 px-600 py-400">
            <dd className="font-display text-h2 text-text-primary">6</dd>
            <dt className="mt-100 text-body-sm text-text-secondary">
              Product Designers utilisateurs (+ 2 UX Researchers)
            </dt>
          </div>
        </dl>
      </CaseStudySection>

      <ProjectNav next={{ title: "Halo Design System", client: "La Poste", href: "/projets/halo" }} />
    </div>
  );
}
