/**
 * Données des projets — repris des maquettes Figma "CV - BOOK" (cf. AUDIT.md
 * pour la synthèse détaillée par projet).
 * Ordre volontaire (cf. AUDIT.md) : les 2 Design Systems en tête
 * (signal prioritaire pour un poste UI/DS), puis Babilou (gabarit de
 * référence), puis les refontes Cedhys/Digilityx.
 *
 * `metric` : micro-métrique discrète affichée dans la bande basse de la
 * card. Placeholder explicite (`{{...}}`) tant que la vraie donnée n'est
 * pas fournie — ne jamais inventer de chiffre.
 *
 * `href` : route interne vers la case study.
 * `externalUrl` : lien vers le site live (CTA "Voir le site"), si connu.
 */

export type ProjectType = "Design System" | "Refonte UX" | "Webflow";

export interface Project {
  id: string;
  title: string;
  client: string;
  type: ProjectType;
  description: string;
  metric: string;
  href: string;
  externalUrl?: string;
  /** Si `false`, le site live est temporairement indisponible : le CTA externe est désactivé. Par défaut `true` quand `externalUrl` est renseigné. */
  isLive?: boolean;
}

export const projects: Project[] = [
  {
    id: "parcel",
    title: "PARCEL Design System",
    client: "Manutan",
    type: "Design System",
    description:
      "Gouvernance d'un Design System multi-marques pour un acteur e-commerce B2B opérant à l'échelle d'un groupe.",
    metric: "~30 composants",
    href: "/projets/parcel",
  },
  {
    id: "halo",
    title: "Halo Design System",
    client: "La Poste",
    type: "Design System",
    description:
      "Un Design System unique pour couvrir le web, Android et les automates terrain d'un groupe multi-activités.",
    metric: "Web · Android · automates",
    href: "/projets/halo",
  },
  {
    id: "babilou",
    title: "Parcours Search Babilou",
    client: "Babilou",
    type: "Refonte UX",
    description:
      "Refonte d'un parcours de recherche : audit UX annoté, nouvelle version, tests utilisateurs et itérations.",
    metric: "Validé en tests utilisateurs",
    href: "/projets/babilou",
  },
  {
    id: "cedhys",
    title: "Site institutionnel CEDHYS",
    client: "CEDHYS",
    type: "Webflow",
    description:
      "Refonte du site institutionnel de l'association de référence des DSI francophones du secteur Sciences de la Vie, intégration Webflow.",
    metric: "Refonte · Webflow",
    href: "/projets/cedhys",
    externalUrl: "https://www.cedhys.com/",
  },
  {
    id: "digilityx",
    title: "Site agence DIGILITYX",
    client: "Digilityx",
    type: "Webflow",
    description:
      "Refonte du site d'une agence digitale, avec un travail dédié sur l'accessibilité de l'identité de marque.",
    metric: "Refonte · Webflow",
    href: "/projets/digilityx",
    externalUrl: "https://www.digilityx.com/",
    isLive: true,
  },
];
