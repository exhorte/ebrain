---
type: handoff
title: "Handoff — exponentvalue-web"
project: "[[30_INCOME_SOURCE/EXPONENTVALUE/BUSINESS|ExponentValue]]"
updated: "2026-11-15"
last_agent: claude-code
---

# 🤝 Handoff

> Le **seul** fichier à lire pour reprendre la refonte du site exponentvalue.com.

## État actuel
**Mise à jour du 2026-11-15 (interface plus vivante), EN LIGNE :** commitée par Exhorte (`4f9ad93`, via la branche `feat/ui-nav-hero-methode` fusionnée dans `main`), publiée sur `deploy` (`8aa072e`) et servie par exponentvalue.com (HTML et image identiques à `deploy`, pages contrôlées) : barre de navigation flottante et translucide (verre clair ou sombre selon la surface, inspirée de palantir.com), hero en deux colonnes avec à gauche l'image « mains + anneau lumineux » détourée (`public/images/hero-mains-cercle.webp`), section « Notre méthode » de l'accueil en cartes animées au défilement avec formes au trait qui se tracent et se retirent (idée de morningside.ai, formes propres). Vérifié : types, lint, build, navigateur desktop et mobile (en local), puis le site en ligne. Reste : droits d'usage de l'image à confirmer. Détail : `SESSIONS/2026-11-15 Claude Code - Barre flottante, image du hero et méthode animée.md` ; références et script de détourage : `06_assets/ui-2026-11-15/`.

**Mise à jour du 2026-11-13 (déploiement automatique) : la refonte V2 (en français) est EN LIGNE sur `https://exponentvalue.com/` et chaque push sur `main` se déploie tout seul.** Chaîne : push sur `main` → GitHub Actions construit `out/` → publié sur la branche `deploy` → Hostinger (hPanel > Avancé > GIT, répertoire `public_html`) tire `deploy`. **Hostinger ne suit que `deploy`** (suivre `main` déploierait le code source et casserait le site) ; ne jamais commiter sur `deploy`, ne plus modifier `public_html` à la main, ne pas désactiver « Déploiement automatique ». Prouvé par un vrai push (`240c467` → commit `1f5ba87` sur `deploy` → déployé à 21:59 sans clic). Fiche complète (principe, preuves, retour arrière, ce qui n'est pas vérifié) : `05_release/Fiche-deploiement.md`. Détail de session : `SESSIONS/2026-11-13 Claude Code - Déploiement automatique Hostinger.md`. Dépôt : `main` à `2263f41`. Le paragraphe suivant et les mises à jour d'octobre décrivent l'état d'AVANT (site V1, « non déployé ») : historique.

Ancien état (avant le 2026-11-13) : le site en ligne (`https://exponentvalue.com/`, 6 pages en anglais) était le build statique Next.js du 12/09/2026, identique à `04_code/out/`. Dépôt GitHub public `exhorte/exponent.com` (1 commit). Hébergé chez Hostinger (Business Web Hosting, 203,88 €/an). L'analyse complète est faite : voir `01_context/ANALYSE-2026-10-25.md`.

**Mise à jour du 2026-10-25 (session « Vision V2 »)** : la discussion de repositionnement `../../RESEARCH/vision.md` a été analysée et convertie en documents stratégiques (vision, stratégie, plan 12 mois, produits, offres, marché, site V2…). La nouvelle direction proposée est « Intelligent Business Systems » : le client entre par son problème, ExponentOS passe en coulisses, le Business Value Scan devient la porte d'entrée. Tout est en statut **proposé**, rien n'est validé par Exhorte. Point d'entrée : `../../RESEARCH/Synthese-Vision-V2.md`.

**Mise à jour du 2026-10-25 (session « Refonte V2 du site »)** : la V2 est **implémentée dans `04_code/`** (non commitée, non déployée) : accueil en 7 sections, pages Solutions, Méthode (EXPONENT en 8 étapes), ExponentOS, Entreprise, Contact / Value Scan.

**Mise à jour du 2026-10-25 (retours sur `ExponentValue1.pdf`)** : le site est **entièrement en français** (`lang="fr"`, URL `/solutions`, `/methode`, `/exponentos`, `/entreprise`, `/contact`). Schémas du hero et d'ExponentOS sans cadre (texte seul), paragraphe du hero retiré, carrés rouges retirés, cartes allégées et aérées, conteneur élargi (1680 px, marges 24 → 80 px), focus clavier discret (filet de 1 px ; simple soulignement dans la navigation). Rouge conservé en petit : numéros, lien actif, erreurs de formulaire. Anciennes URL V1 redirigées en 301 (`/platform`, `/method`, `/sectors`, `/company`). Slogan FR « Compressez le temps. Amplifiez la valeur. » à valider (`lib/site.ts`). Vidéos et images décoratives retirées. Lint et build passent ; 202 liens/ancres vérifiés. Le site en ligne est toujours la V1. Détail et décisions à valider : `SESSIONS/2026-10-25 Claude Code - Refonte site V2.md`.

**Mise à jour du 2026-11-03 (nouveaux logos)** : logos et icônes du site remplacés par le kit `06_assets/Exponentvalue branding assets/exports_v2` (nouveau symbole contouré, nouveau logo « Exponentvalue »). En-tête : `public/logo-black.svg` ; pied de page : `public/logo-white.svg` ; schéma du hero : `components/Logomark.tsx` ; favicon `app/icon.svg` + `app/favicon.ico` ; `app/apple-icon.png` ; icônes PWA `public/icon-192.png` et `icon-512.png` ; carte de partage `app/opengraph-image.png` (désormais noire, logo blanc). PNG et ICO copiés à l'identique ; SVG sans le bloc de métadonnées C2PA, tracé inchangé. Le calculateur ROI (`exponentvalue-roi/04_code`, dépôt git séparé) a reçu le même kit à la demande d'Exhorte : `src/components/layout/logo.tsx` (symbole `LogoMark` et logo complet `Logo`, SVG inline en `currentColor`, tracés dans `logo-paths.ts`) et `src/app/favicon.ico` (copie exacte du kit) ; non commité. Pas d'`icon.svg` ni d'`apple-icon` ajoutés côté ROI : `src/proxy.ts` redirige vers `/login` tout ce qui n'est pas dans son `matcher`, il faudrait y exclure ces fichiers. `04_code/exponentvalue-site.zip` régénéré (89 fichiers, 618 Ko). Détail : `SESSIONS/2026-11-03 Claude Code - Nouveaux logos.md`.

## Ce qui est terminé
- **Refonte V2 codée** (voir ci-dessus) : nouveau design system sobre (tokens dans `app/globals.css`, accent `#ec3013` tiré de la carte sociale), contenu partagé dans `lib/content.ts`, métadonnées/canoniques/JSON-LD, anciennes URL (`/platform`, `/method`, `/sectors`) redirigées en 301 par `.htaccess`.
- Analyse du code, du site en ligne, de Hostinger (hébergement, domaines, DNS, abonnements) et de GitHub.
- Diagnostic, priorités P0/P1/P2, architecture cible, phasage → `01_context/ANALYSE-2026-10-25.md`.
- Analyse de `vision.md` et rédaction (propositions) de `BUSINESS.md`, `Company-Profile`, `Vision`, `Strategy`, de `Site-Web-V2` (`../../MARKETING/`), des fiches produits, des offres, du plan 12 mois, des objectifs, des risques et de 3 décisions (`../../DECISIONS/`).

## Ce qui reste
- **Interface du 2026-11-15** (en ligne depuis `4f9ad93`) : confirmer les droits d'usage de l'image des mains ; une version plus grande (≥ 1 000 px) serait plus nette (script : `06_assets/ui-2026-11-15/extract_hands.py`). Non vérifié : Safari, Firefox, vrai réglage « réduire les animations ». `components/FlowDiagram.tsx` n'est plus utilisé (gardé). Suite possible : cartes animées sur /methode.
- **Relire et valider la V2** (textes, statuts de la page ExponentOS, accent rouge-orangé) : elle est **déjà en ligne** depuis le 2026-11-13 (commits `f5083fb` puis `240c467`). Toute correction passe par un commit sur `main` (déploiement automatique, voir « État actuel »).
- **Suivi du 2026-11-14** : fichiers mis à jour pour refléter « V2 en ligne + déploiement automatique » : `../../COMPANY/Company-Profile.md` (jalons), `../../STRATEGY/Risques.md` (R12, niveau non réévalué), `../../STRATEGY/Plan-12-Mois.md` (phase 0), `../../MARKETING/Site-Web-V2.md` (statut d'implémentation), `../../BUSINESS.md`, et `04_code/_INDEX.md` (**modification locale non commitée** dans le dépôt public : à commiter ou à retirer du dépôt, au choix d'Exhorte). Non touchés volontairement : `NOW.md`, `2026-Q4.md`, `1-Year.md` (objectifs ExponentValue « à compléter » : c'est à Exhorte de les fixer). Le skill `hostinger-github-autodeploy` décrit désormais ce flux (flux B, site statique) : `SESSIONS/2026-11-13 Claude Code - Variante site statique du skill Hostinger.md`.
- README (section Déploiement réécrite) : commité et poussé par Exhorte le 2026-11-13 (`2263f41`). Observation : Next génère un identifiant de build aléatoire à chaque build, donc **chaque push sur `main`, même un simple changement de README, republie ~60 fichiers sur `deploy` et déclenche un redéploiement Hostinger** (inoffensif ; ne pas figer l'identifiant : `/_next/static/` est servi en cache `immutable`).
- **Vérifier dans hPanel (Sauvegardes)** qu'une sauvegarde quotidienne récente existe (non contrôlée avant le premier déploiement), et regarder dans Fichiers s'il reste d'anciens fichiers V1 dans `public_html`.
- **Formulaire** : il prépare un e-mail (`mailto:`), il n'envoie rien. Un vrai envoi suppose de réparer la messagerie (pas de MX) puis un service ou script serveur.
- **Pages légales / pied de page** : forme juridique, pays, mentions légales, réseaux sociaux non fournis : rien n'a été inventé.
- **Géographie** : la V2 ne cite plus l'Afrique de l'Ouest ni la francophonie (le brief n'en parle pas) : à arbitrer. Une version anglaise n'existe plus ; à décider si elle est utile.
- **P0** : vérifier la réception de `contact@exponentvalue.com` (aucun MX dans le DNS), changer le mot de passe en clair de `exponentvalue-roi/03_Project_monitoring/supabase-vercel.md`, rediriger `www`, ajouter une mesure d'audience, vérifier le doublon `free_domain` dans hPanel.
- **Stratégie** : les notes sont rédigées mais **non validées** ; Exhorte doit répondre à `70_INBOX/To-Process/2026-10-25 EV - Questions ouvertes.md` et aux 10 décisions du §6 de l'analyse. `Company-Profile` garde des champs vides (création, forme juridique, pays).
- Ensuite : textes FR/EN (après décision sur le premier produit et la langue), maquettes, développement, intégration du calculateur ROI comme Value Scan public.

## Bloqueurs
- Décisions D1-D3 (`../../DECISIONS/`) en attente : repositionnement, premier produit (hypothèse Reconcile vs Inventory & Cash Control), rôle d'ExponentOS et des agents.
- Cible géographique, langue, prix et capacité du fondateur non décidés : ils conditionnent les textes et le design.

## Dernières décisions
- Aucune décision acceptée. Trois décisions **proposées** le 2026-10-25 : D1 repositionnement « Business Systems », D2 premier produit (entretiens avant tout développement), D3 ExponentOS en coulisses et vocabulaire métier plutôt qu'« agents ».
- Écarts à arbitrer entre la V2 de `Site-Web-V2` et l'architecture du §5 de l'analyse (`/roi` ≈ Value Scan, `/solutions/stock-tresorerie` dépend du premier produit).

## Prochaines actions
1. Répondre aux questions ouvertes et trancher D1-D3.
2. Corriger les points P0.
3. Démarrer les entretiens clients (`../../RESEARCH/Guide-Entretiens-Clients.md`).
4. Une fois le premier produit choisi, écrire les textes de `Site-Web-V2`.

## Fichiers importants
- `../../RESEARCH/Synthese-Vision-V2.md` et `../../STRATEGY/Plan-12-Mois.md`
- `../../MARKETING/Site-Web-V2.md`
- `01_context/ANALYSE-2026-10-25.md`
- `04_code/` (dépôt `exhorte/exponent.com`, ne pas y committer les notes du vault)
- `06_assets/logo_icon/Exponentvalue branding assets/` (kit de marque)

## Liens importants
- Site : https://exponentvalue.com/
- Dépôt : https://github.com/exhorte/exponent.com
- hPanel : https://hpanel.hostinger.com/websites/exponentvalue.com (déploiement : Avancé > GIT, ou `/websites/exponentvalue.com/advanced/git`)
- Actions GitHub : https://github.com/exhorte/exponent.com/actions ; fiche de déploiement : `05_release/Fiche-deploiement.md`
- Projet voisin : `PROJECTS/exponentvalue-roi/` (calculateur ROI)

## Instructions pour le prochain agent
- Lire d'abord `01_context/ANALYSE-2026-10-25.md`.
- Ne rien modifier sur Hostinger (DNS, e-mail, déploiement) sans l'accord explicite d'Exhorte.
- Déploiement : seul `main` reçoit des commits (par Exhorte) ; `deploy` est écrite par le workflow ; Hostinger ne suit que `deploy`. Ne jamais envoyer un `out/` construit sous Windows dans `public_html` (arborescence `__next.*` différente de celle de GitHub).
- Ne jamais inventer d'informations sur l'entreprise : poser la question.
