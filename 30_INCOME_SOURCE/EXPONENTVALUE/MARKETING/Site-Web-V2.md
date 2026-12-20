---
type: doc
title: Site web V2 — architecture et contenu
status: draft
business: "[[30_INCOME_SOURCE/EXPONENTVALUE/BUSINESS|ExponentValue]]"
domain: business
project: "[[30_INCOME_SOURCE/EXPONENTVALUE/PROJECTS/exponentvalue-web/HANDOFF|exponentvalue-web]]"
source: "[[30_INCOME_SOURCE/EXPONENTVALUE/RESEARCH/vision|Discussion de repositionnement (vision.md), temps 2 l. 944-1220, 1599-1700 et §12-13 l. 3246-3415]]"
origin: ai
agent: claude-code
verified: false
created: 2026-10-25
updated: 2026-11-14
review: 2026-12-06
tags:
  - topic/business
---

# 🌐 Site web V2 — architecture et contenu

> **Statut d'implémentation (2026-11-14)** : une V2 en français est codée dans `04_code/` et **en ligne depuis le 2026-11-13** sur exponentvalue.com, avant la validation de D1-D3 et du choix de langue : les textes en ligne restent des propositions à relire. Déploiement : [[30_INCOME_SOURCE/EXPONENTVALUE/PROJECTS/exponentvalue-web/05_release/Fiche-deploiement|fiche de déploiement]] ; état et reste à faire : [[30_INCOME_SOURCE/EXPONENTVALUE/PROJECTS/exponentvalue-web/HANDOFF|HANDOFF]].

> Le site V2 est une **V2 stratégique, pas un simple redesign** : on conserve Next.js, le design system et les composants ; on change le positionnement, l'architecture d'information et le discours (vision.md, l. 1916-1932). Les textes ci-dessous sont des **propositions** ; ils s'écrivent définitivement **après** les décisions D1-D3 et le choix de langue.

## 1. Parcours de lecture

V1 : *AI Agents → ExponentOS → Method → Vertical Packs → Contact*
V2 : **Problèmes → Systèmes → Applications → Automatisation/IA → Valeur mesurable → Extension**

Le visiteur doit comprendre en cinq secondes : « Ils construisent des logiciels qui vont réellement faire fonctionner mon entreprise » (l. 992-994).

## 2. Page d'accueil — huit sections (l. 3266-3365)

| # | Section | Titre proposé (EN) | Titre proposé (FR) | Contenu |
|---|---|---|---|---|
| 1 | Hero | Turn business problems into systems that work. | Transformez vos problèmes d'entreprise en systèmes qui fonctionnent. | Ce que nous faisons, pour qui, ce que le client peut attendre. CTA : *Find Your Opportunity* / *Explore Our Solutions* — *Trouver mon opportunité* / *Voir ce que nous construisons*. Visuels : interfaces de logiciels (étiquetées « maquette » tant qu'elles ne sont pas réelles) |
| 2 | Les problèmes | Your business is full of friction. | Votre entreprise est pleine de frictions. | Cartes : trop de travail manuel · argent difficile à suivre · documents dispersés · clients qui attendent · décisions sans données fiables · processus qui dépendent de quelques personnes. Chaque carte renvoie à une solution |
| 3 | What We Build | Systems designed around your business. | Des systèmes conçus autour de votre entreprise. | Les huit familles ([[Catalogue-Produits]]) |
| 4 | Comment nous créons la valeur | From operational pain to measurable improvement. | De la douleur opérationnelle à l'amélioration mesurable. | Diagnose → Design → Build → Automate → Measure → Improve |
| 5 | ExponentOS | One intelligent layer. Connected business systems. | Une couche intelligente. Des systèmes connectés. | Explication courte, **sans** laisser croire que tout est disponible |
| 6 | EXPONENT Framework | — | Notre méthode | Les huit étapes ([[Methode-EXPONENT]]) |
| 7 | Value Scan | Find where your business is losing time and value. | Trouvez où votre entreprise perd du temps et de la valeur. | Diagnostic guidé ([[Exponent-Business-Value-Scan]]) |
| 8 | CTA final | Your next improvement starts with one problem. | Votre prochaine amélioration commence par un problème. | *Start Your Value Scan* — *Lancer mon Value Scan* |

## 3. « Quel problème voulez-vous résoudre ? » (l. 1239-1289, 2066-2221)

Au lieu de « Services », on présente **6 à 8 problèmes reconnaissables** (pas les 7 catégories avec des dizaines de produits) :

| Phrase du visiteur | Mène à |
|---|---|
| « Nous perdons le fil de notre argent. » | Finance et trésorerie |
| « Nous perdons des heures sur des tâches répétitives. » | Automatisation des processus |
| « Nos documents sont partout. » | Gestion documentaire |
| « Nous ne savons pas ce qui se passe dans notre entreprise. » | Pilotage et intelligence |
| « Nos commerciaux oublient de relancer. » | Ventes et suivi |
| « Trop de stock / pas assez de stock. » | Stocks et achats |
| « Nos clients attendent trop longtemps. » | Opérations client |
| « Notre entreprise dépend trop de quelques personnes. » | Procédures et connaissances |
| « J'ai une idée d'application. » | Application métier sur mesure |

## 4. Page Solutions — structure fixe par famille (l. 3367-3415)

Problème · Ce que nous pouvons construire · Comment le système fonctionne · Résultats à mesurer · Prochaine étape (démarrer un Value Scan). Variante « Dites-nous ce qui vous fait mal » : voir [[Exponent-Business-Value-Scan]] §8.

## 5. Navigation

La discussion propose deux listes ; la première est plus complète, la seconde plus sobre. La discussion recommande de **regrouper des pages au lancement** (l. 3264).

| Version temps 2 (l. 1604-1649) | Version temps 3 (l. 3252-3262) | Proposition de lancement *(IA)* |
|---|---|---|
| Solutions · Products · How We Work · Technology · Industries · Company · [Find Your Opportunity] | Home · Problems · Solutions · Products · How We Work · Technology · Industries · Company · *Start a Value Scan* | **Accueil · Problèmes et solutions · Value Scan · Méthode · Technologie · Entreprise · Contact** + CTA *Start a Value Scan* |

Écarts avec l'architecture proposée dans [[ANALYSE-2026-10-25]] §5 (`/offres`, `/solutions/stock-tresorerie`, `/roi`, `/methode`, `/plateforme`, `/ressources`, `/a-propos`, `/contact`) :
- `/roi` (calculateur public) ≈ **Value Scan** : même idée, deux noms ; à unifier.
- `/solutions/stock-tresorerie` supposait Inventory & Cash Control comme pack phare ; la V2 attend la décision sur le premier produit ([[2026-10-25 Décision - Premier produit]]).
- `/ressources` (articles SEO en français) n'est pas dans la discussion ; à conserver comme piste d'acquisition.
- `Industries` n'est utile que quand il existe des cas d'usage ; à reporter.

## 6. Règles de contenu

- Une signature et un titre par page ([[Positionnement-et-Marque]]).
- Pas d'argument « agents IA » en tête ; fonction métier d'abord.
- Pas de promesse chiffrée sans hypothèses ; **badges d'état** (Disponible · En pilote · En développement · Feuille de route).
- Preuve avant promesse : pilotes, mesures, références autorisées dès qu'elles existent.
- Retirer le vocabulaire interne (« recurring economic engine », liste « What we are not » citant des concurrents) relevé dans l'analyse du site.

## 7. Prérequis techniques (issus de l'analyse du site)

Correctifs P0 · analytics respectueux de la vie privée · formulaire + WhatsApp + prise de rendez-vous · i18n FR/EN · pages légales (forme juridique et pays requis) · vidéos recompressées · canonical/hreflang/JSON-LD · CSP + HSTS. Détail : [[ANALYSE-2026-10-25]] §3-§5.

## 8. À décider

Langue principale · marché géographique · présence du fondateur · nom définitif des produits · maquettes réelles ou étiquetées. → [[2026-10-25 EV - Questions ouvertes]]
