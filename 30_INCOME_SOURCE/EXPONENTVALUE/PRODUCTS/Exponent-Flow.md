---
type: doc
title: Exponent Flow
status: idea
business: "[[30_INCOME_SOURCE/EXPONENTVALUE/BUSINESS|ExponentValue]]"
domain: business
source: "[[30_INCOME_SOURCE/EXPONENTVALUE/RESEARCH/vision|Discussion de repositionnement (vision.md), §5.2 l. 2459-2517]]"
origin: ai
agent: claude-code
verified: false
created: 2026-10-25
updated: 2026-10-25
review: 2027-01-31
tags:
  - topic/business
---

# 🔀 Exponent Flow

> **Maturité** : Idée. Deuxième produit prioritaire de la discussion, mais **à ne lancer qu'après** le premier produit (principe P3 de [[Principes-Directeurs]]).

## 1. Problème

Dans beaucoup d'entreprises, les processus reposent sur une succession de messages, de fichiers et de validations manuelles. Exemple : demande de devis → préparation par un commercial → validation → envoi → réponse du client des jours plus tard → relance à penser → création de la facture. Chaque étape est simple ; l'ensemble est lent et difficile à suivre (l. 2463-2475).

## 2. Solution

Un système de **gestion et d'automatisation des processus métier** : modéliser des workflows, connecter des applications, déclencher des actions, suivre l'exécution.

## 3. Fonctionnalités possibles (l. 2483-2494)

Déclenchement par événement · formulaires de collecte · assignation de tâches · notifications et rappels · validations · connexions aux applications externes · journal des actions · gestion des erreurs · intervention humaine en cas de blocage · mesure des délais et des résultats.

## 4. Exemple : demande de devis (l. 2498-2509)

Enregistrer la demande → vérifier les informations → créer une tâche pour le commercial → préparer un brouillon de devis → demander validation → envoyer après autorisation → programmer une relance → enregistrer le résultat commercial.

> L'intérêt n'est pas l'envoi automatique d'un message : c'est **la gestion complète du processus, du début à la fin**.

## 5. Garde-fou de périmètre (l. 2513-2517)

Exponent Flow **ne doit pas devenir un clone complet des outils d'automatisation existants**. Au départ : une couche de workflows spécialisée pour **nos propres produits**, ouverte ensuite aux cas d'usage externes les plus demandés. Le moteur sous-jacent est le *Workflow Engine* d'[[ExponentOS]] — principale raison de sa forte réutilisabilité.

## 6. Indicateurs

Délais d'exécution · tâches manuelles supprimées · processus bloqués · taux de validations dans les délais (voir [[Mesure-de-la-Valeur]]).

## 7. Risques

Périmètre qui déborde · concurrence d'outils grand public déjà adoptés · automatisation d'actions risquées sans validation. Mesures : niveaux d'autonomie 1 à 3 par défaut ([[Principes-Directeurs]] §D), intégration des outils existants avant tout remplacement.

## 8. Dépendances

Workflow Engine · notifications · permissions · journal · connecteurs. Candidats naturels : relances commerciales, circuit de validation de devis, circuit de factures ([[Exponent-Docs]]).
