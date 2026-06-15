# AUDIT.md — Portfolio (état des lieux + plan d'action)

Contexte pour Claude Code : synthèse des audits des maquettes Figma existantes
(fichier `CV - BOOK`) et des décisions de refonte. À lire avec le `CLAUDE.md`.
Source Figma : https://www.figma.com/design/tbcIxay99KOrNHoe54fUbA/CV---BOOK

---

## Constat central

Les 5 case studies partagent le même gabarit de rédaction, donc les **mêmes 3
trous structurels** :
1. Pas de section **« Défi / avant »** explicite (sauf Babilou, partiellement).
2. **Aucun chiffre d'impact** nulle part dans tout le portfolio.
3. Aucune section **« Ce que je referais différemment »** nulle part.

Bonne nouvelle : corriger le **gabarit une fois** (imposer ces 3 blocs comme
structure standard) résout le problème sur les 5 projets simultanément.

Règle absolue : **n'inventer aucun chiffre ni résultat.** Si une métrique manque,
mettre un placeholder explicite `{{À COMPLÉTER : ...}}`, jamais une valeur fictive.

---

## Audit — Home

1. **Positionnement en 5 secondes — problème majeur.**
   - Le hero affiche « Bonjour galadrim » : c'était une **version personnalisée**
     pour une candidature précise. → Décision : en faire une **feature**, pas un
     bug (voir « Décisions de refonte »).
   - Nom de William absent du hero, pas de titre de poste en grand, pas de photo.
   - Paragraphe d'intro dense, en prose continue : non scannable, surtout mobile.
   - CTA contact quasi invisible (juste un numéro en petit texte).

2. **Liste de projets.** 5 cards (logo, titre, client, tag, description courte,
   CTA). Structure de card cohérente et répétée — bon point.

3. **Impact mesurable — absent.** Les descriptions de cards présentent
   l'entreprise au lieu d'accrocher sur un résultat. Aucune micro-métrique.

4. **Lisibilité mobile — non vérifiable.** Frame fournie en desktop 1440px
   uniquement. Tags en haut à droite des cards à repenser pour mobile. → Exige
   une frame mobile dédiée.

5. **Craft visuel.** Effet « mur de logos » coloré (couleurs de marque des 5
   clients) qui contredit la direction sobre. Structure de card identique x5,
   très répétitive. Le bandeau hero arrondi est un bon début de geste graphique
   mais reste neutre.

---

## Audit — Case studies (5)

### PARCEL Design System (Manutan) — stratégique
- Rôle affiché : « Design System Manager », équipe 1 Head of Design / 6 Product
  Designers / 2 UXR.
- **Points forts** : tokens réels montrés (Core + Parcel/Pichon/Middle Office,
  mapping sémantique) = craft visible et difficile à faussement reproduire ;
  accroche « Un Design System sans gouvernance meurt » = parti pris assumé.
- **Trous** : défi initial quasi absent (on part dans le « comment ») ;
  contribution perso vs collective floue (tout au « je » générique) ; sections
  Fondations/Composants/Doc rédigées en description de livrable plutôt qu'en
  décision + alternative écartée ; **aucun résultat chiffré** ; pas de rétro.
- Volume ~350-400 mots (cible 800-1500) — le déficit vient des blocs manquants.
- Mobile : le dump complet des tokens sera illisible au scroll mobile → version
  condensée (tokens sémantiques clés + lien Supernova).

### Halo Design System (La Poste) — stratégique
- Rôle : « Design System Designer », équipe 3 UI Designer / 1 DA. Verbe
  « j'ai contribué » (plus honnête que PARCEL) mais part perso vs équipe encore
  floue.
- Structure quasi identique à PARCEL → **risque de redondance** : lus à la suite,
  les deux DS se ressemblent (même registre de phrases). Un recruteur qui scanne
  peut percevoir un copier-coller.
- **Différenciateur sous-exploité** : contrainte multi-plateforme (web / Android /
  **automates terrain**) = cas limite technique rare et mémorable, actuellement
  réduit à une puce.
- Mêmes trous : pas de défi, pas de chiffres, pas de rétro.

### Parcours Search Babilou — meilleure structure du lot ⭐
- Structure : Audit UX (captures annotées : « CTA non explicite », « fil d'ariane
  mal positionné », « mauvaise qualité d'image ») → Nouvelle version → Tests
  utilisateurs & itérations.
- **La case study la plus proche du standard** : défi montré visuellement, solution
  reliée à l'audit, boucle de test/itération. → Sert de **gabarit narratif** pour
  les autres.
- Manque encore : chiffres (taux de complétion, baisse rebond, résultats de tests)
  et section « ce que je referais différemment ».

### Site institutionnel CEDHYS — priorité basse
- Rôle : UX/UI Designer - Intégrateur Webflow, refonte courte (mai 2024).
- Moins aligné avec le positionnement DS/lead (pas de composants/tokens/gouvernance)
  mais utile pour montrer la double compétence Webflow.
- Mêmes trous : défi flou, pas de métriques, pas de rétro.

### Site agence Digilityx — priorité basse, mais 1 pépite
- Rôle identique à Cedhys, refonte Jan-Mars 2024.
- **Pépite cachée** : « le rouge de l'identité a été ajusté pour respecter le
  contraste accessibilité tout en conservant l'ADN de marque » = preuve d'expertise
  accessibilité, noyée en une phrase. → À sortir en encart dédié.
- Autres décisions bien argumentées (abandon fonds sombres → fonds clairs pour la
  lisibilité). Mêmes trous par ailleurs.

---

## Décisions de refonte (prises avec l'utilisateur)

- **Hero personnalisable, pas générique forcé.** Le « Bonjour galadrim » était une
  version perso volontaire. → Garder le mécanisme : accroche **générique par
  défaut** (Nom + « UI Designer & Design System », soignée, scannable en 5s) +
  paramètre d'URL `?to=NomBoite` qui injecte « Bonjour {NomBoite} » quand présent.
  Le mécanisme devient une démo de savoir-faire produit.
- **Garder les logos clients, mais les désaturer.** Manutan / La Poste / Babilou =
  preuve sociale forte. Traitement niveaux de gris par défaut, **couleur au
  survol** : sobriété + crédibilité conservées.
- **Babilou = projet vitrine ET gabarit**, pas un projet secondaire. Sa logique
  « problème visuel annoté → solution → validation » est le modèle à répliquer.
- **Différencier PARCEL et Halo dès l'angle d'attaque** : PARCEL = gouvernance
  multi-marques à l'échelle groupe ; Halo = contraintes multi-devices / automates
  terrain.
- **Sortir l'encart accessibilité de Digilityx** de l'ombre (signal très valorisé
  pour ce profil).
- **Contribution perso vs collective** : reformuler pour claimer le vrai niveau de
  responsabilité sans s'attribuer le travail de l'équipe (à caler selon le rôle
  réel sur chaque projet).

---

## Plan d'action priorisé

### Quick wins (faisables immédiatement, sans attendre de chiffres)
- Hero : version générique soignée + personnalisation `?to=`.
- CTA contact visible (bouton + mail/LinkedIn) dans le hero.
- Réordonner la home : PARCEL + Halo en tête, puis Babilou, puis Cedhys/Digilityx.
- Logos clients en niveaux de gris + couleur au survol.
- Encart accessibilité dédié (Digilityx).

### Contenu — le gros morceau (nécessite les vrais chiffres)
- Définir le **gabarit 4 blocs** : Défi → Ma contribution → Décisions +
  justification → Résultats mesurables, + section « Ce que je referais
  différemment ».
- L'appliquer **d'abord à Babilou** (page de référence), puis PARCEL et Halo
  (différenciés), puis Cedhys / Digilityx.
- Pour chaque projet : trouver 1-2 métriques réelles (nb de gammes/produits
  couverts, nb de composants documentés, nb de personnes formées, résultats de
  tests). Placeholder `{{À COMPLÉTER}}` si la donnée manque encore.

### À traiter après la refonte du contenu
- Frames / layouts mobiles dédiés (cards home, double-colonne Cedhys/Digilityx,
  section Fondations PARCEL/Halo en version condensée).

---

## Métriques à fournir par l'utilisateur (trous à combler)

- **PARCEL** : nb de gammes/produits équipés, nb de composants documentés, nb de
  designers/devs utilisateurs, nb de personnes formées.
- **Halo** : nb de plateformes/devices supportés, ampleur du déploiement.
- **Babilou** : résultats de tests utilisateurs (taux, avant/après, même
  qualitatif).
