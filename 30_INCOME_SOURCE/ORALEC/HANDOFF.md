---
type: handoff
title: "Handoff — oralec (site web)"
project: "oralec"
updated: "2026-11-15"
last_agent: claude-code
origin: ai
agent: claude-code
verified: false
---

# 🤝 Handoff

> Le **seul** fichier qu'un agent (ou moi dans 3 semaines) doit lire pour reprendre ce projet.

## État actuel

Site vitrine **Oralec** (Next.js 16, React 19, Tailwind 4, shadcn/ui) dans `04_code/` : **trois métiers — électricité, climatisation et froid, plomberie — plus la maintenance transversale**. Tout est statique, sans base de données ni serveur ; WhatsApp et téléphone sont les canaux de conversion. **Non publiable en l'état** : coordonnées, NINEA/RC et domaine sont encore des placeholders.

**Le 2026-11-15, la plomberie a été réintroduite** (retirée le 2026-10-01). Détail dans `03_project_monitoring/ETAT_REFONTE_ORALEC.md` (section du 15 novembre) et dans `SESSIONS/2026-11-15 Claude Code - Retour de la plomberie.md`.

## Ce qui est terminé

- Refonte Oralec du 2026-10-01 (nom, charte, shadcn/ui, Phosphor) et logo officiel du 2026-10-04.
- Plomberie : page `/services/plomberie`, page locale `/plomberie-dakar`, accueil (six cartes), parcours « J'ai un problème », formulaire de contact, JSON-LD `Plumber`, textes « deux métiers » repris dans FAQ, secteurs, contrats et pages Particuliers / Professionnels / À propos.
- `tsc --noEmit` et `eslint` : aucune erreur ; build de production OK (29 routes) ; 18 URL contrôlées sur le serveur de production, mobile sans débordement (détail dans `ETAT_REFONTE_ORALEC.md`).
- Doublon « | Oralec | Oralec » dans les titres des six pages locales : corrigé dans `zones.ts`. Pas revérifié par un nouveau build (changement de chaîne seul, `tsc` et `eslint` verts).
- `.claude/launch.json` créé (serveur de production local sur le port 3100 : `npm --prefix 04_code run start`), conformément au README ; il faut un `npm run build` avant.

## Ce qui reste

- **Bloquants de mise en ligne** (inchangés) : téléphone, WhatsApp, e-mail, adresse, NINEA, RC, raison sociale, domaine → `04_code/src/content/site.ts` ; droits des deux images `public/images/*` → `images.ts`.
- **Plomberie** : photo d'en-tête provisoire (`technicienUniforme`, banque d'images) à remplacer par une vraie photo de chantier ; relecture des textes par le dirigeant, surtout le contexte local de `/plomberie-dakar` ; décider si la plomberie est incluse dans les contrats Essentiel / Business / Premium.
- Avis clients réels (3 minimum) et réalisations documentées (3 minimum) pour afficher ces sections.
- Build : 12 avertissements CSS et 2,7 min de compilation, car Tailwind lit `.next/` (dont `.next/dev`, 654 Mo). Piste non testée : `@source not "../../.next";` dans `src/app/globals.css`.

## Bloqueurs

- **Le code n'est versionné nulle part de façon vérifiée.** `04_code/` est ignoré par le dépôt du vault (`.gitignore`, ligne `04_code/`), `04_code/` n'a pas de `.git`, et le dépôt GitHub `exhorte/oralec` annoncé par le README répond « introuvable » (404) depuis `gh` et `git ls-remote` le 2026-11-15 — supprimé, renommé, privé sous un autre compte, ou simple problème d'authentification : **non tranché**. À vérifier en premier ; tant que ce n'est pas fait, les changements du 2026-11-15 n'existent que sur ce disque.

## Dernières décisions

- La plomberie revient comme un métier à part entière (pas un sous-point de la maintenance) : le descripteur de marque devient « Électricité, Climatisation & Plomberie », dérivé de `metiersListe` dans `site.ts`.
- Photo plomberie : réutilisation d'une photo de banque existante plutôt qu'une nouvelle photo cherchée à l'aveugle (pas d'URL inventée).

## Prochaines actions

1. Vérifier le dépôt GitHub (voir « Bloqueurs ») et mettre le code sous contrôle de version.
2. Fournir une photo de plomberie et la déclarer dans `04_code/src/content/images.ts`.
3. Faire valider les textes de plomberie par le dirigeant.
4. Remplir les placeholders de `site.ts`, puis le lot 2 du plan (domaine, déploiement, fiche Google Business Profile).

## Fichiers importants

- `02_plan/PLAN_SITE_ORALEC.md` — plan produit et arbitrages.
- `03_project_monitoring/ETAT_REFONTE_ORALEC.md` — état et vérifications.
- `04_code/README.md` — démarrage, organisation, **liste des endroits à toucher pour ajouter ou retirer un métier**.
- `04_code/src/content/` — tout le contenu éditorial (`services.ts`, `zones.ts`, `site.ts`…).

## Liens importants

- Aucun lien externe fiable pour l'instant (le dépôt GitHub est injoignable).

## Instructions pour le prochain agent

- Réponds en français. Lire ce fichier, puis `04_code/README.md`.
- `04_code/AGENTS.md` demande de lire `node_modules/next/dist/docs/` avant d'écrire du code Next.js : cette version a des changements cassants.
- Les textes de `04_code/src/content/` contiennent des **espaces insécables** (U+00A0) avant `? ! : ;` : un copier-coller ordinaire ne les retrouve pas, et un nouveau texte doit les respecter.
- Vérifications : `npx tsc --noEmit`, `npx eslint`, `npm run build` (le build de production peut dépasser 2 minutes).
