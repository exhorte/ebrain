---
type: session
date: "2026-10-25"
project: "[[30_BUSINESS/EXPONENTVALUE/BUSINESS|ExponentValue]]"
agent: claude-code
duration:
origin: ai
verified: false
created: "2026-10-25"
---

# 🧑‍💻 Refonte V2 du site exponentvalue.com (implémentation)

## Objectif de la session
Implémenter dans `04_code/` la V2 du site selon le brief « Refonte stratégique et visuelle V2 » : positionnement « intelligent business systems », sans vidéo ni image décorative, sobre, responsive, accessible, performante.

## Ce qui a été fait
- Audit du dépôt (Next.js 16.2.10, export statique, 6 pages, 3 vidéos de 11,2 Mo) et lecture des références Morningside AI (accueil et page Services) : consultées, rien copié.
- Nouveau design system : tokens dans `app/globals.css`, typographie Geist (2 familles), accent `#ec3013` repris de `opengraph-image.png`, surfaces claire / grise / sombre, aucune animation au scroll.
- Pages : accueil (7 sections du brief), Solutions (problèmes, 6 familles Problem / What we build / How it helps, « Not another ERP »), How We Work (3 temps + 8 étapes EXPONENT), ExponentOS (vision + 3 statuts), Company, Contact / Value Scan, 404.
- Composants : Nav accessible (clavier, Échap, `aria-current`), Footer, Section, SectionHeader, Button, ArrowLink, FlowDiagram et OSDiagram (HTML/CSS), StatusBadge, ContactForm.
- Contenu partagé dans `lib/content.ts`, constantes et métadonnées dans `lib/site.ts`.
- SEO : titres, descriptions, canoniques, Open Graph, JSON-LD Organization (nom, url, logo, description), sitemap et manifest mis à jour.
- Nettoyage : suppression de `public/videos/` (3 MP4), HeroVideo, ScrollVideo, GrainOverlay, Marquee, Counter, StatBlock, LayerStack, StepFlow, Reveal, Card et des 3 hooks de scroll. Conservés : logo (`Logomark`), icônes, favicon, `opengraph-image.png`, `.htaccess`.
- `.htaccess` : 301 `/platform`→`/exponentos`, `/method`→`/how-we-work`, `/sectors`→`/solutions` ; réécriture des fichiers de préchargement Next.
- README du dépôt réécrit.

## Décisions
- **Routes renommées** pour suivre la navigation (`/solutions`, `/how-we-work`, `/exponentos`), avec 301 depuis les anciennes. À valider.
- **Accent rouge-orangé `#ec3013`** à la place du bleu (hérité de la référence Palantir) : c'est la couleur de la carte sociale de la marque. Un seul token à changer pour revenir en arrière.
- **Formulaire honnête** : validation + préparation d'un `mailto:`, jamais « envoyé ». Aucun serveur d'envoi n'existe.
- **Statuts ExponentOS** (page `/exponentos`) : « Exists today » = systèmes sur mesure + calculateur ROI interne ; « In early design » = briques réutilisables ; « Long-term vision » = le reste. Rien n'existe du produit lui-même (`PRODUCTS/ExponentOS.md` est `status: idea`) : **à confirmer par Exhorte**.
- Retirés du site : compteurs « 0 action critique sans validation » etc., liste « What we are not » (concurrents cités), équipe « fondateur + agents IA », promesse « réponse sous 48 h » (messagerie non vérifiée), mention Afrique de l'Ouest / francophonie.

## Problèmes rencontrés
- Le volet de capture du navigateur n'affiche que 799 px de large : le rendu bureau a été contrôlé par mesures DOM (1440 px : navigation, grille du hero, aucun débordement), pas par capture complète.
- Le chemin valide du formulaire (ouverture de l'application e-mail) n'a **pas** été déclenché pour ne pas lancer le client e-mail d'Exhorte : seules les erreurs de validation ont été testées.
- `contact@exponentvalue.com` n'a toujours aucun MX : le seul contact du site n'est probablement pas joignable.
- `06_assets/logo_icon/` et `06_assets/videos/` du vault sont vides (modifiés le 25/10 à 14:43, pas par cette session) : le logo vit désormais seulement dans `04_code/` (`components/Logomark.tsx`, `app/icon.svg`, icônes).

## Prochaines actions
- [ ] Relire la V2 en local (`npm run dev`) et valider textes, routes, accent
- [ ] Commiter (identité git existante, sans attribution) puis déployer `out/`
- [ ] Réparer la messagerie (MX, SPF, DKIM, DMARC), puis brancher un vrai envoi de formulaire
- [ ] Fournir : forme juridique, pays, mentions légales, réseaux sociaux
- [ ] Décider langue (FR/EN) et cible géographique

## Fichiers modifiés
- `04_code/` : `app/*`, `components/*`, `lib/*`, `public/.htaccess`, `README.md` (voir `git status`) ; non commité
- `HANDOFF.md` (mis à jour)
