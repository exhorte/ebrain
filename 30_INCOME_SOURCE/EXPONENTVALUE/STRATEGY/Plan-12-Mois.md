---
type: doc
title: Plan de développement sur 12 mois — ExponentValue
status: draft
business: "[[30_INCOME_SOURCE/EXPONENTVALUE/BUSINESS|ExponentValue]]"
domain: business
source: "[[30_INCOME_SOURCE/EXPONENTVALUE/RESEARCH/vision|Discussion de repositionnement (vision.md), §17 l. 3605-3777]]"
origin: ai
agent: claude-code
verified: false
created: 2026-10-25
updated: 2026-11-14
review: 2026-11-30
tags:
  - topic/business
---

# 🗓️ Plan de développement sur 12 mois

> Les périodes sont des **objectifs de planification, pas des délais garantis** : à ajuster selon les ressources, la difficulté des intégrations et les résultats de la validation commerciale (vision.md, l. 3609). Les durées viennent de la discussion ; **l'ancrage calendaire est une proposition** : mois 1 = novembre 2026, démarrage lundi 2026-11-02 (semaine ISO 2026-W45).

## Vue d'ensemble

| Phase | Durée (discussion) | Calendrier proposé | Objectif | Passage à la phase suivante |
|---|---|---|---|---|
| 0 — Correctifs | immédiat (hors plan) | avant 2026-11-02 | Site utilisable pour recevoir des prospects | E-mail qui reçoit, mesure d'audience |
| 1 — Clarifier et valider | semaines 1-4 | 2026-11-02 → 2026-11-29 (W45-W48) | Savoir quel problème résoudre en premier | Pouvoir dire quel problème, pour qui, et pourquoi il paierait |
| 2 — Business Value Scan | semaines 5-8 | 2026-11-30 → 2026-12-27 (W49-W52) | Un outil qui identifie et qualifie les opportunités | Recommandations utiles, pas un score arbitraire |
| 3 — Premier produit (MVP) | mois 3-5 | janv. → mars 2027 | MVP du produit retenu | Résout le problème en environnement contrôlé et testable par un client |
| 4 — Pilotes | mois 5-7 | mars → mai 2027 | Valeur réelle en opérations quotidiennes | Preuves d'usage et de valeur, pas seulement une démo |
| 5 — Premières briques ExponentOS | mois 7-9 | mai → juil. 2027 | Réutiliser ce qui a fait ses preuves | Les composants simplifient au moins un cas réel |
| 6 — Étendre le portefeuille | mois 9-12 | juil. → oct. 2027 | Une extension choisie sur besoin observé | Besoin validé et réutilisation des actifs |

## Phase 0 — Correctifs du site (P0 de l'analyse)

Voir [[ANALYSE-2026-10-25]] §4 : réception de `contact@exponentvalue.com` (aucun MX constaté), changement du mot de passe exposé dans `exponentvalue-roi/03_Project_monitoring/supabase-vercel.md`, redirection `www`, mesure d'audience respectueuse de la vie privée, vérification du doublon `free_domain`. Aucune modification sur Hostinger sans accord explicite d'Exhorte.

**Mise à jour 2026-11-14** : la V2 du site est en ligne et son déploiement est automatique depuis le 2026-11-13 ([[30_INCOME_SOURCE/EXPONENTVALUE/PROJECTS/exponentvalue-web/05_release/Fiche-deploiement|fiche de déploiement]]). Cela ne règle aucun des P0 ci-dessus (e-mail, mot de passe exposé, mesure d'audience, `free_domain`), qui n'ont pas été revus ; seul constat : `www.exponentvalue.com` répond (200) le 2026-11-13.

## Phase 1 — Clarifier et valider la stratégie

**Travaux** : proposition de valeur · segments prioritaires · catégories de problèmes · liste de cas d'usage · **entretiens avec des entreprises** · étude de leurs outils et processus · fréquence et coût des problèmes · choix du premier problème.
**Livrables** : positionnement définitif · carte des problèmes · segmentation · liste de cas d'usage · grille d'évaluation ([[Priorisation-Produits]]) · décision sur le premier MVP.
**Outils** : [[Guide-Entretiens-Clients]], [[Hypotheses-a-Valider]], [[2026-10-25 EV - Questions ouvertes]].
**Critère** : expliquer précisément quel problème est résolu, pour qui, et pourquoi cette personne paierait.

## Phase 2 — Développer le Business Value Scan

**Travaux** : questions du diagnostic · règles de calcul · modèle de données · formulaire · génération du rapport · classement des opportunités · demande de consultation · **test avec de vrais utilisateurs**.
**Livrables** : formulaire interactif · moteur de calcul · rapport · classement des opportunités · interface de suivi · première version de l'outil commercial.
**Spécification** : [[Exponent-Business-Value-Scan]]. Point de départ possible : le calculateur `exponentvalue-roi` (VAN, payback, score de faisabilité, export PDF — d'après l'analyse du site, code non réexaminé ici).
**Critère** : des recommandations compréhensibles et utiles.

## Phase 3 — Construire le premier produit

Si le produit retenu est [[Exponent-Reconcile]] : fichiers réellement utilisés par les clients → formats d'import → normalisation → correspondances exactes → correspondances approximatives → interface des exceptions → validations → export → traçabilité → tests sur données représentatives.
**Livrables** : MVP fonctionnel · documentation · jeux de tests · démonstration · rapport de validation · fonctionnalités prioritaires suivantes.
**Critère** : résout correctement le problème défini dans un environnement contrôlé et est assez utile pour être testé par un client.

## Phase 4 — Piloter avec des clients

Sélection de quelques entreprises pilotes · conditions du pilote · **mesure de la situation avant déploiement** · installation · accompagnement · mesure des résultats · retours · corrections · **évaluation de la volonté de payer**.
**Livrables** : retours utilisateurs · indicateurs avant/après · liste des défauts · améliorations prioritaires · premières références autorisées.
**Critère** : preuves d'utilisation et de valeur.
Cadre : [[Strategie-Acquisition]] · [[Mesure-de-la-Valeur]].

## Phase 5 — Premières briques d'ExponentOS

Identifier les composants communs · séparer réutilisable et spécifique · formaliser les permissions · standardiser les journaux d'exécution · définir les interfaces d'intégration · ajouter les mécanismes de contrôle · documenter.
**Livrables** : première version interne d'[[ExponentOS]] · bibliothèque de composants · standards d'intégration · modèle de permissions · traçabilité.
**Critère** : les composants simplifient le développement ou l'exploitation d'au moins un cas réel.

## Phase 6 — Étendre le portefeuille

Candidats : [[Exponent-Flow]], [[Exponent-Docs]], Receivables, Cashflow, une nouvelle intégration, une fonction d'intelligence financière. Choix selon les demandes clients, les coûts et la réutilisation (voir [[Catalogue-Produits]]).
**Livrables** : deuxième produit ou extension majeure · offre commerciale structurée · modèle de support · processus de déploiement · premiers revenus récurrents.

## Articulation avec la refonte du site

| Phase du plan | Étape de la refonte ([[ANALYSE-2026-10-25]] §5) | Remarque |
|---|---|---|
| 0 | Phase 0 — correctifs | identique |
| 1 | Phase 1 — stratégie (atelier) | cette synthèse sert de base à l'atelier |
| 1-2 | Phase 2 — architecture d'information et textes | [[Site-Web-V2]] ; textes écrits **après** la décision sur le premier produit |
| 2-3 | Phases 3-4 — design et développement | intégrer le Value Scan comme page centrale |
| 3-4 | Phase 5 — lancement et mesure | ne présenter comme « disponible » que ce qui l'est |

La discussion recommande de concevoir la V2 du site page par page **avant de toucher au code** (l. 1936-1938) et de repositionner le site **une fois** les familles de solutions et le premier produit clarifiés (l. 4043-4055).

## Hypothèses de capacité

Ce plan suppose un rythme soutenu sur plusieurs fronts. Le nombre d'heures hebdomadaires qu'Exhorte peut y consacrer — alors que Fluent, l'université et le trading sont aussi des priorités ([[NOW]]) — **n'est pas connu** : c'est la première question de [[2026-10-25 EV - Questions ouvertes]]. Si le temps disponible est inférieur à ce que suppose le plan, on allonge les phases plutôt que d'ouvrir plusieurs fronts (principe P4).
