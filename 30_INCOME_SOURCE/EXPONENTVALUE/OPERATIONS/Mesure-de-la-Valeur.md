---
type: doc
title: Mesure de la valeur — indicateurs clients et ExponentValue
status: draft
business: "[[30_INCOME_SOURCE/EXPONENTVALUE/BUSINESS|ExponentValue]]"
domain: business
source: "[[30_INCOME_SOURCE/EXPONENTVALUE/RESEARCH/vision|Discussion de repositionnement (vision.md), §11 l. 3192-3242 et §20 l. 3869-3907]]"
origin: ai
agent: claude-code
verified: false
created: 2026-10-25
updated: 2026-10-25
review: 2026-12-31
tags:
  - topic/business
---

# 📏 Mesure de la valeur

> « Notre promesse ne doit pas être simplement d'utiliser l'IA. Elle doit être de **rendre visible la valeur produite par nos systèmes**. » (vision.md, l. 3240-3242)

## 1. Cinq choses à ne pas confondre (l. 3224-3234)

Le temps économisé n'est **pas** automatiquement un gain financier équivalent.

| # | Notion | Exemple |
|---|---|---|
| 1 | **Temps récupéré** | 40 heures/mois de rapprochement en moins |
| 2 | **Coût effectivement réduit** | Heures supplémentaires supprimées, prestataire non renouvelé |
| 3 | **Capacité supplémentaire** | Le même salarié traite plus de dossiers |
| 4 | **Revenu supplémentaire éventuel** | Plus de devis relancés → plus de ventes |
| 5 | **Risque ou erreur évité** | Doublons de paiement détectés |

Un rapport doit dire laquelle de ces cinq valeurs il revendique, **avec l'hypothèse qui la fonde**.

## 2. Protocole avant/après

1. **Baseline écrite** au début de l'étape *Examine* ([[Methode-EXPONENT]]) : méthode de mesure, période, responsable.
2. **Définition de chaque indicateur** avant le déploiement.
3. **Mesure pendant le pilote** à fréquence fixée.
4. **Comparaison** avec la baseline, en séparant mesures réelles et estimations.
5. **Publication** uniquement avec l'accord du client.

## 3. Indicateurs clients, par système (l. 3236-3238, 3873-3888)

| Système | Indicateurs |
|---|---|
| [[Exponent-Reconcile]] | Temps de rapprochement · % rapproché automatiquement · exceptions restantes · taux de faux appariements · temps de clôture |
| Ventes ([[ExponentValue-Strategy]] cat. B) | Délai de suivi des prospects · taux de relance · conversions |
| [[Exponent-Flow]] | Délais d'exécution · tâches manuelles supprimées · processus bloqués |
| [[Exponent-Docs]] | Temps de traitement par document · taux d'extraction correcte · temps pour retrouver une information |
| Général | Nombre d'opérations traitées · taux d'erreur · délai de réponse aux clients · temps de production des rapports · évolution des coûts opérationnels |

## 4. Indicateurs ExponentValue (l. 3890-3907)

Diagnostics terminés · prospects qualifiés · conversion diagnostic → projet · temps de développement par produit · coût de livraison par client · part de composants réutilisés · clients actifs · taux d'utilisation des produits · coût d'exploitation par client · revenus récurrents · taux de renouvellement · temps pour livrer une nouvelle intégration.

## 5. Tableau de bord proposé

| Bloc | Contenu |
|---|---|
| Acquisition | Entretiens, Scans, demandes de consultation, conversion |
| Livraison | Pilotes actifs, avancement, temps passé, coût de livraison |
| Valeur client | Baseline vs actuel par pilote, avec statut mesure/estimation |
| Plateforme | Composants réutilisés, temps d'une nouvelle intégration |
| Finance | Revenus ponctuels / récurrents, coût d'exploitation par client ([[Modele-Economique]]) |

Les cibles chiffrées sont dans [[Objectifs-OKR]].
