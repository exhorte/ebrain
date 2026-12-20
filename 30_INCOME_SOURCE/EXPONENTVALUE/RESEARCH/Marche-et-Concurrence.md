---
type: research
title: Marché et concurrence — ExponentValue
status: in-progress
question: "Qui sont les clients d'ExponentValue, quels problèmes paient-ils pour résoudre, et face à quelles alternatives ?"
business: "[[30_INCOME_SOURCE/EXPONENTVALUE/BUSINESS|ExponentValue]]"
domain: business
source: "[[30_INCOME_SOURCE/EXPONENTVALUE/RESEARCH/vision|Discussion de repositionnement (vision.md)]]"
origin: ai
agent: claude-code
verified: false
created: 2026-10-25
updated: 2026-10-25
review: 2026-12-06
tags:
  - topic/business
---

# 🌍 Marché et concurrence — ExponentValue

> **Statut des informations** : tout ce qui suit provient de la discussion ou de l'analyse du site du 25/10/2026. **Aucune taille de marché n'est établie** et **aucune source externe n'a été consultée** pour cette note. Les éléments externes sont étiquetés « à vérifier ».

## 1. Clients visés

| Élément | État |
|---|---|
| Cibles déclarées | TPME, PME, entreprises individuelles (formulation d'Exhorte, vision.md l. 683) |
| Marché géographique | **Non tranché.** Indices : montants en FCFA dans la discussion (l. 2582-2593), mention de « marchés africains » (l. 2309) et de benchmarks à Dakar et au Kenya (l. 1726-1730) ; site V1 : « PME francophones », « Afrique de l'Ouest ». Le cadrage « francophonie au sens large » reste une option |
| Langue | Cible francophone, mobile d'abord (d'après l'analyse du site) ; texte de la discussion en anglais |
| Acheteur / utilisateur | Dirigeant (acheteur) · responsable financier ou comptable, responsable commercial, responsable des opérations (utilisateurs) — *hypothèse* |

## 2. Segments et douleurs

Segments cités pour le premier produit (Reconcile, l. 2429-2437) puis extension :

| Segment | Pourquoi il est cité | Douleur principale | Statut |
|---|---|---|---|
| PME (commerce, distribution) | Beaucoup de flux, outils dispersés (Excel, WhatsApp, e-mail) | Suivi de l'argent, relances, stock | Cible initiale probable |
| Cabinets comptables | Rapprochements fréquents pour plusieurs clients | Temps de rapprochement, contrôle | Cible initiale probable |
| Équipes financières d'entreprises | Volume de transactions | Rapprochement, reporting, clôture | À explorer |
| Fintechs | Beaucoup de paiements | Rapprochement, anomalies | Extension |
| Établissements financiers, assureurs | La discussion évoque un « travail Finance/Bank/Assurance précédent » d'Exhorte (l. 1333) — **non documenté dans le vault** | Conformité, fraude, sinistres, souscription | Extension **après** validation (l. 3597) |
| Entreprises individuelles | Citées par Exhorte | Gestion simple, suivi de clients et d'argent | À explorer ; probablement pas la cible du premier produit |

Cartographie complète des douleurs : [[ExponentValue-Strategy]] (catégories A à G).

Le dirigeant ne formule pas ses besoins en technologie mais en phrases du quotidien — c'est ce langage qui doit structurer les entretiens ([[Guide-Entretiens-Clients]]).

## 3. Alternatives et concurrents

| Famille | Exemples cités | Ce que la discussion en dit | Implication pour ExponentValue | Vérifié ? |
|---|---|---|---|---|
| **ERP et logiciels de gestion** | Odoo, Sage, SAP, ERPNext (l. 1162-1166, 2309) | Couvrent déjà une partie importante des besoins des PME ; vouloir les remplacer est « extrêmement difficile » | Complément plutôt que remplacement ([[Principes-Directeurs]] A1-A2) | Non |
| **Outils d'automatisation et IA grand public** | n8n, ChatGPT, Copilot (cités par le site V1) | Le site V1 se dit « vendable même si vous utilisez déjà » ces outils | [[Exponent-Flow]] ne doit pas devenir un clone ; commencer par les workflows de nos propres produits | Non |
| **Agences d'automatisation et d'IA** | Exponential Automations (Kenya) — site web, agents IA, automatisation, CRM, « self-running growth engine » (l. 1726) · Senyone (Dakar) — automatisation de processus métier, résultats mesurables, cas d'usage par fonction (l. 1730) | Logique proche de la V1 ; ExponentValue peut viser plus loin : construire l'application métier qui transforme le processus, pas seulement l'automatiser (l. 1732-1734) | Se différencier par le produit réutilisable et la mesure de valeur | **Non** — à consulter |
| **Plateformes orientées valeur mesurée** | ValueAxis — coûts évités, impact sur le revenu, travailleurs numériques connectés aux ERP (l. 1728) | Parle de valeur réalisée plutôt que d'« IA » — le même registre que la V2 | Preuve que le discours « valeur mesurable » existe déjà ailleurs | **Non** |
| **Plateformes de finance automatisée** | Ramp : automatisation financière, agents dotés d'identités, permissions et traçabilité (l. 3562, 4087) | Signal de direction du marché, pas un concurrent direct | Valide l'architecture permissions + audit d'[[ExponentOS]] ; ne pas copier la plateforme | **Non** |

Sources citées dans la discussion (à rouvrir) : exponentialautomations.com/services · value-axis.com · senyone.sn · agents.ramp.com · communiqué PR Newswire de Ramp (« Applied AI Solutions »).

## 4. Contexte d'adoption de l'IA par les PME

La discussion cite le rapport 2026 de l'OCDE *Empowering SMEs in the Age of AI* pour appuyer que les PME sont freinées par les **coûts des logiciels, de la maintenance et de la formation** (l. 3469).
Lien donné : https://www.oecd.org/content/dam/oecd/en/publications/reports/2026/04/empowering-smes-in-the-age-of-ai_7f58652c/bf5a9816-en.pdf — **non consulté, à vérifier avant toute citation publique**.

## 5. Hypothèses de différenciation

1. Parcours **problème → système → valeur** plutôt que catalogue de services.
2. **Couche complémentaire** aux outils déjà payés.
3. **Mesure avant/après** systématique ([[Mesure-de-la-Valeur]]).
4. **Composants réutilisés** qui font baisser les coûts de livraison.
5. **Expertise finance, banque, assurance** comme vertical futur — évoquée par la discussion, mais le vault ne la documente pas : Exhorte doit la confirmer et la décrire dans [[Company-Profile]].

Aucune n'est prouvée : voir [[Hypotheses-a-Valider]].

## 6. Taille et dynamique du marché — non établies

Questions à traiter par l'agent [[EV-Research]] :
1. Nombre de TPME et PME dans le marché choisi, par secteur et par taille.
2. Part qui utilise déjà un logiciel de gestion, lequel, et pour quoi faire.
3. Budget informatique typique d'une PME ; prix des solutions concurrentes.
4. Pratiques de paiement (banque, paiement mobile, espèces) : elles conditionnent [[Exponent-Reconcile]].
5. Cadre juridique de protection des données applicable.
6. Concurrents locaux réels : fiches, prix, clients, preuves.

Chaque fait collecté est consigné avec sa **source** (règle AI-RULES n°3).
