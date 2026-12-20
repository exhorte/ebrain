---
type: doc
title: Registre des risques — ExponentValue
status: draft
business: "[[30_INCOME_SOURCE/EXPONENTVALUE/BUSINESS|ExponentValue]]"
domain: business
source: "[[30_INCOME_SOURCE/EXPONENTVALUE/RESEARCH/vision|Discussion de repositionnement (vision.md), §22 l. 3970-3983]]"
origin: ai
agent: claude-code
verified: false
created: 2026-10-25
updated: 2026-11-14
review: 2026-12-31
tags:
  - topic/business
---

# ⚠️ Registre des risques — ExponentValue

> R1-R9 viennent de la discussion (l. 3972-3982). R10-R16 sont ajoutés par l'IA à partir du vault et de l'analyse du site. Le niveau (Élevé / Moyen) est un **jugement qualitatif a priori**, pas une mesure.

| # | Risque | Conséquence | Mesure préventive | Niveau |
|---|---|---|---|:-:|
| R1 | Construire trop de produits | Dispersion, retards | Un produit prioritaire à la fois ([[Principes-Directeurs]] P4) | Élevé |
| R2 | Construire ExponentOS trop tôt | Infrastructure coûteuse sans utilisateurs | Composants développés à partir des besoins réels (A4) | Élevé |
| R3 | Promettre des gains non vérifiés | Perte de crédibilité | Mesures avant/après, hypothèses explicites ([[Mesure-de-la-Valeur]]) | Élevé |
| R4 | Dépendre entièrement de l'IA générative | Erreurs, résultats imprévisibles | Règles déterministes, tests, validations (A3) | Moyen |
| R5 | Remplacer inutilement les outils existants | Déploiement difficile | Intégrer avant de reconstruire (A1) | Moyen |
| R6 | Sous-estimer la sécurité | Fuite de données, actions non autorisées | Permissions, isolation, journalisation, contrôles (A5) | Élevé |
| R7 | Solutions trop personnalisées | Coûts de maintenance élevés | Standardiser les composants réutilisables | Moyen |
| R8 | Choisir un produit sans valider la demande | Faible adoption | Entretiens, pilotes, volonté de payer ([[Hypotheses-a-Valider]]) | Élevé |
| R9 | Présenter une vision comme un produit disponible | Attentes déçues | États Disponible / Pilote / En développement / Feuille de route (C4) | Moyen |
| R10 | **Capacité du fondateur** : plan ambitieux alors que Fluent, l'université et le trading sont aussi des priorités ([[NOW]]) | Retards, abandon d'une phase | Chiffrer les heures disponibles ; allonger les phases plutôt que multiplier les fronts | Élevé |
| R11 | **Cible et marché non tranchés** (Afrique francophone ? francophonie ?) | Textes, canaux et prix mal calibrés | Décider avant la phase 2 ([[2026-10-25 EV - Questions ouvertes]]) | Élevé |
| R12 | **Bascule V1 → V2 incohérente** : le site en ligne promouvait AgentOS, les agents et le pack Inventory & Cash Control. *Mise à jour 2026-11-14 : la V2 est en ligne depuis le 2026-11-13 et la V1 n'y est plus ; reste le risque que son contenu, publié avant la validation de D1-D3, du slogan et des statuts ExponentOS par Exhorte, contredise la stratégie finale. Niveau non réévalué.* | Message contradictoire pour les prospects | Plan de transition dans [[Site-Web-V2]] ; relire et valider la V2 en ligne ([[30_INCOME_SOURCE/EXPONENTVALUE/PROJECTS/exponentvalue-web/HANDOFF\|HANDOFF]]) ; corriger les P0 | Moyen |
| R13 | **Forme juridique, pays, conformité des données** non renseignés | Impossible de signer ou de traiter des données clients de manière conforme | Renseigner [[Company-Profile]] ; vérifier les obligations avant le premier pilote | Élevé |
| R14 | **Références externes non vérifiées** (concurrents, rapport OCDE, Ramp) | Décisions fondées sur des faits inexacts | Vérification par l'agent EV-Research ([[Marche-et-Concurrence]]) | Moyen |
| R15 | **Données de pilote** : manipulation de données financières réelles | Fuite, erreur de rapprochement aux conséquences financières | Données synthétiques d'abord ; accord écrit ; validation humaine des cas incertains | Élevé |
| R16 | **Coûts de l'IA** et d'exploitation par client sous-estimés | Marge négative sur les offres récurrentes | Suivre le coût d'exploitation par client dès les pilotes ([[Modele-Economique]]) | Moyen |

Revue : à chaque fin de phase de [[Plan-12-Mois]]. Tout risque devenu réel est transformé en décision dans `DECISIONS/`.
