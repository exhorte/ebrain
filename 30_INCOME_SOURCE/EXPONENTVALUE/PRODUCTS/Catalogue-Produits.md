---
type: doc
title: Catalogue produits — ExponentValue
status: draft
business: "[[30_INCOME_SOURCE/EXPONENTVALUE/BUSINESS|ExponentValue]]"
domain: business
source: "[[30_INCOME_SOURCE/EXPONENTVALUE/RESEARCH/vision|Discussion de repositionnement (vision.md), §3, §5, §6 et temps 2]]"
origin: ai
agent: claude-code
verified: false
created: 2026-10-25
updated: 2026-10-25
review: 2027-01-31
tags:
  - topic/business
---

# 📦 Catalogue produits — ExponentValue

> **Statut au 2026-10-25** : aucun produit de ce catalogue n'est documenté comme disponible dans le vault. L'existence d'un prototype du vertical « Inventory & Cash Control » reste à confirmer par Exhorte ; le seul actif connu est le calculateur `exponentvalue-roi` (prototype interne). Le catalogue est donc un **portefeuille cible**, pas une liste de fonctionnalités déjà développées (vision.md, l. 2062).

Les noms « Exponent <Fonction> » sont une proposition d'architecture : leur disponibilité commerciale et juridique reste à vérifier avant adoption (l. 2281).

Niveaux de maturité utilisés : **Idée** → **Prototype** → **Pilote** → **Disponible**.

## 1. Les quatre niveaux du portefeuille (l. 2379-2384)

| Niveau | Rôle | Exemples |
|---|---|---|
| 1. Produits clients | Résoudre un problème précis | [[Exponent-Reconcile]], [[Exponent-Flow]], [[Exponent-Docs]] |
| 2. Composants réutilisables | Partagés par plusieurs produits (documents, workflows, permissions…) | Import et normalisation, moteur d'appariement, extraction documentaire, moteur de workflows, journal d'audit |
| 3. Plateforme | Couche commune de contrôle et d'orchestration | [[ExponentOS]] |
| 4. Solutions sectorielles | Déclinaisons spécialisées | Exponent Financial Systems (voir §5) |

Outil d'acquisition transversal : [[Exponent-Business-Value-Scan]].

## 2. Les huit familles de systèmes (l. 2233-2248)

Une famille organise l'offre commerciale ; un produit est plus précis (problème défini, utilisateur cible, fonctionnalités, résultats mesurables, déploiement, prix, roadmap — l. 2287-2295).

| Famille | Fonction principale | Produits envisagés (niveau 2) | Maturité |
|---|---|---|---|
| **Finance Systems** | Visibilité financière et contrôle des flux | Reconcile (rapprochement) · Receivables (créances et impayés) · Cashflow (prévision de trésorerie) · Financial Intelligence (analyse et anomalies) | Idée |
| **Sales Systems** | Prospects, opportunités, suivi commercial | LeadFlow (collecte et qualification) · Follow-up (relances) · Sales Intelligence (pipeline) | Idée |
| **Operations Systems** | Simplifier et automatiser les processus | Flow (automatisation) · Operations Cockpit (suivi) · Process Intelligence (étapes, retards, blocages) | Idée |
| **Document Systems** | Documents → informations exploitables | Docs / Document Intelligence · Knowledge (recherche interne) · Contract Intelligence | Idée |
| **Inventory & Procurement Systems** | Stocks, achats, fournisseurs | Stock · Procurement · Supply Intelligence | Idée |
| **Customer Systems** | Demandes et suivi clients | Customer Operations (WhatsApp, tickets, SLA, satisfaction) | Idée |
| **Intelligence Systems** | Indicateurs, alertes, recommandations | Business Cockpit · Decision Support · Intelligence | Idée |
| **Custom Business Applications** | Applications spécifiques | Application métier · portail client ou fournisseur · interface reliant plusieurs outils · système de gestion spécialisé · moteur de décision · workflow intelligent | Service ([[Parcours-Offres]]) |

Idées du temps 2 non reprises en famille : Exponent People (RH : employés, congés, recrutement, onboarding), Exponent Agents (travailleurs IA dans les systèmes). À réévaluer après les premiers entretiens.

## 3. Séquence de développement

La discussion recommande de **ne pas construire tous ces produits en parallèle** (l. 2713) et de n'avancer dans cet ordre que si le marché le justifie (l. 2711).

| Vague | Contenu | Condition d'entrée |
|---|---|---|
| **0 — Acquisition** | Business Value Scan | Entretiens démarrés (phase 1-2) |
| **1 — Premier produit** | Hypothèse : Exponent Reconcile | Entretiens + [[Priorisation-Produits]] + [[2026-10-25 Décision - Premier produit]] |
| **2 — Produits qui réutilisent la vague 1** | Docs · Flow · Receivables · Cashflow, selon les demandes | Pilotes concluants (phase 4) |
| **3 — Extensions** | Voir §4 | Besoin validé, score élevé |
| **4 — Verticaux** | Financial Systems pour fintechs, banques, assureurs | Produit prioritaire validé |

## 4. Extensions après le noyau (l. 2693-2715)

| Produit | Fonction | Dépendances principales |
|---|---|---|
| Exponent Receivables | Suivre créances et factures impayées | Facturation, paiements, notifications |
| Exponent Cashflow | Prévoir entrées et sorties de trésorerie | Historique financier, créances, dettes, dépenses |
| Exponent Sales | Structurer le suivi commercial | Clients, prospects, devis, activités |
| Exponent Stock | Suivre mouvements et niveaux de stock | Catalogue produits, ventes, achats, inventaire |
| Exponent Procurement | Demandes d'achat et fournisseurs | Fournisseurs, budgets, commandes, validations |
| Exponent Customer Operations | Demandes et réponses aux clients | Messagerie, tickets, dossiers, règles métier |
| Exponent Knowledge | Rechercher dans les documents internes | Documents, droits d'accès, indexation, recherche |
| Exponent Business Cockpit | Centraliser indicateurs et alertes | Données issues des autres systèmes |
| Exponent Financial Intelligence | Analyser les performances financières, détecter les anomalies | Données financières fiables et historisées |

## 5. Vertical long terme — Exponent Financial Systems

Évoqué dans le temps 2 (l. 1333-1369) en s'appuyant sur un « travail Finance/Bank/Assurance précédent » d'Exhorte (**non documenté dans le vault**) : Reconciliation Intelligence · Finance Operations · Treasury Intelligence · Credit Intelligence · AML/Fraud Intelligence · Insurance Claims · Underwriting Intelligence · Document Intelligence · Regulatory Intelligence. À étudier seulement après validation du produit prioritaire (l. 3597).

## 6. Correspondance avec la V1

| V1 (site en ligne) | V2 |
|---|---|
| Vertical « Inventory & Cash Control » | Exponent Stock + Exponent Cashflow (+ Receivables) — famille Inventory & Procurement / Finance |
| ExponentOS (7 couches) et AgentOS | [[ExponentOS]] en coulisses ; « agent » devient une capacité interne |
| AI Opportunity Scan | [[Exponent-Business-Value-Scan]] |

## 7. Contenu minimal d'une fiche produit

Pour comparer les produits sans se laisser guider par l'intérêt technologique (l. 4008-4021) : problème · client cible · cas d'usage · fonctionnalités essentielles · intégrations · risques · indicateurs · MVP · hypothèses commerciales · dépendances techniques.

Fiches existantes : [[Exponent-Business-Value-Scan]] · [[Exponent-Reconcile]] · [[Exponent-Flow]] · [[Exponent-Docs]] · [[ExponentOS]].
