# CLAUDE.md — Portfolio (UI Design & Design System)

Contexte persistant pour Claude Code. Objectif : auditer puis améliorer un
portfolio personnel, en lisant les maquettes via le serveur MCP Figma.

## Projet

- Portfolio personnel de William — UI Designer & Design System.
- But : décrocher des postes **UI Design / Design System** (incl. lead/manager).
- Lecteur cible : recruteur ou hiring manager qui **scanne en quelques secondes**,
  **souvent sur mobile**. Le portfolio doit convaincre vite et se lire au pouce.
- Source de vérité visuelle : les fichiers Figma (lus via MCP). Demander la frame
  ou l'URL si elle n'est pas fournie ; ne pas inventer le contenu d'un écran.

## Stack

- Vite + React + TypeScript.
- Tailwind CSS v4 (config CSS-first via @theme — pas de tailwind.config.js).
- Design tokens définis dans le CSS via @theme (sémantiques, centralisés).
- Mobile-first. Accessibilité visée : WCAG 2.2 AA minimum.

## Positionnement (ce que le portfolio doit prouver)

- En 5 secondes sur la home : **qui je suis, ce que je fais, 3 à 6 meilleurs
  projets, et un contact directement accessible**.
- Mettre en avant les marqueurs d'un profil UI + DS : **architecture de
  composants, design tokens, gouvernance et adoption, accessibilité,
  documentation**.
- Montrer **rigueur ET craft visuel**. Éviter le « dopamine design » saturé :
  pour ce profil, la sobriété maîtrisée est plus crédible que l'esbroufe.

## Direction esthétique (repères 2026)

- **Se démarquer de la « sameness » des templates générés par IA** : privilégier
  un craft visible et des partis pris assumés.
- Registre **« Resonant Stark »** : essentiel, beaucoup de whitespace, typos
  fines, micro-interactions discrètes qui donnent vie sans encombrer.
- **Typographie comme architecture** : grandes échelles maîtrisées, variable
  fonts, hiérarchie nette. Pas de typo décorative gratuite.
- Grille assouplie possible (anti-grille mesurée), dégradés doux ok si sobres.
- **Palette sobre et intentionnelle** plutôt que saturée.
- **Performance = décision de design** : CSS léger plutôt que JS lourd, images
  optimisées (WebP/AVIF), chargement rapide.

## Standard des études de cas (obligatoire)

Structurer CHAQUE case study autour de 4 blocs :
1. **Le défi** — problème + contraintes.
2. **Ma contribution précise** — mon rôle exact.
3. **Décisions de design + justification** — le raisonnement, pas que le rendu.
4. **Résultats mesurables** — chiffres d'impact (adoption, temps gagné, etc.).

Règles :
- **Mener avec le problème ET le résultat**, avant de montrer le process.
- Viser **800–1500 mots** par étude, avec un bon rythme visuel (alterner
  documentation de process et écrans finaux).
- **Lisibilité mobile** vérifiée pour chaque étude.
- Finir par une section **« Ce que je referais différemment »** (montre du recul).
- Pour un profil DS : exposer tokens, états de composants, règles de gouvernance,
  avant/après d'adoption.

## Conventions Design System

> À COMPLÉTER avec les conventions réelles de William. Valeurs de départ :
- **Tokens** : nommage sémantique (`color.text.primary`, `space.300`,
  `radius.md`), jamais de valeurs codées en dur dans les composants.
- **Composants** : nommage cohérent, tous les états documentés
  (default / hover / focus / disabled / error).
- **Accessibilité** : contraste AA mini, focus visibles, navigation clavier
  complète, cibles tactiles ≥ 44px.

## Règles de collaboration avec Claude Code

- **Auditer avant de générer.** Ne pas produire de code tant que les priorités
  ne sont pas validées.
- **Générer par morceaux** (ex. « d'abord le header », « puis telle case
  study ») plutôt que tout d'un coup — meilleurs résultats sur gros fichiers.
- **Vérifier le responsive mobile** à chaque écran produit.
- **Demander confirmation** avant tout refactor important.
- Classer les recommandations par **impact / effort**.

## Commandes

## Commandes

- Dev : `npm run dev`
- Build : `npm run build`
- Aperçu prod : `npm run preview`
- Lint : `npm run lint`
