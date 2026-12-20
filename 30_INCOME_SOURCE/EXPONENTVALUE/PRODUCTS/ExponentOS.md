---
type: doc
title: ExponentOS — la couche technologique commune
status: idea
business: "[[30_INCOME_SOURCE/EXPONENTVALUE/BUSINESS|ExponentValue]]"
domain: business
source: "[[30_INCOME_SOURCE/EXPONENTVALUE/RESEARCH/vision|Discussion de repositionnement (vision.md), §8 l. 2805-2970, §15 l. 3493-3566, §19 l. 3811-3865]]"
origin: ai
agent: claude-code
verified: false
created: 2026-10-25
updated: 2026-10-25
review: 2027-01-31
tags:
  - topic/business
  - topic/ai
---

# 🧠 ExponentOS

## 1. Définition

> **La couche d'intelligence, d'orchestration et de contrôle qui permet aux produits ExponentValue de fonctionner ensemble et de se connecter aux systèmes existants** (vision.md, l. 2813).

ExponentOS **garde sa place** dans la nouvelle vision mais **change de rôle** : de produit central montré au client (V1) à **technologie propriétaire en coulisses** (« the intelligence layer behind our applications », l. 1417). Il ne prétend pas remplacer les logiciels d'entreprise.

## 2. Position dans l'architecture

```text
            LES PROBLÈMES DU CLIENT
                     │
       LES PRODUITS EXPONENTVALUE
   Reconcile · Flow · Docs · Finance · Sales …
                     │
                 EXPONENTOS
  Business Context · Workflow Engine · Intelligence
  Integrations · Permissions & Control · Audit & Observability
                     │
              SYSTÈMES EXISTANTS
   ERP · CRM · e-mail · documents · API · données
```

Architecture **cible** : toutes les briques ne sont pas à développer tout de suite (l. 2847).

## 3. Composants

| Composant | Rôle | Remarques |
|---|---|---|
| **A. Business Context** | Clients, fournisseurs, factures, commandes, paiements, documents, procédures, règles métier, relations entre objets | Un graphe de connaissances est possible plus tard, **non imposé** : une base relationnelle et une recherche classique suffisent souvent |
| **B. Integrations** | API, import/export de fichiers, webhooks, connecteurs, synchronisations planifiées, logiciels de gestion | Développées selon les clients et produits prioritaires, pas toutes d'emblée |
| **C. Workflow Engine** | Déclencheurs, étapes, conditions, tâches, validations, délais, reprises après erreur, notifications, journaux | Fondamental : réutilisé par tous les produits |
| **D. Intelligence Layer** | Règles métier, calculs déterministes, détection d'anomalies, modèles prédictifs, recherche documentaire, RAG, LLM, agents spécialisés | Le choix dépend du problème : calcul financier = moteur fiable ; document complexe = OCR + extraction ; prévision = statistique/ML |
| **E. Permissions & Control** | Qui voit, qui modifie, quelles actions un composant intelligent peut exécuter, lesquelles exigent validation, limites, traitement des incidents | Isolation des données entre clients, sauvegardes, traçabilité **dès le départ** |
| **F. Audit & Observability** | Ce qui s'est passé, quelle donnée, quelle règle, quelle action, qui a validé, quel résultat, quel coût technique | Particulièrement important pour les produits financiers |

## 4. Périmètre de la première version (l. 2956-2968)

1. Identification et gestion des permissions.
2. Modèle commun pour clients, documents et événements.
3. Mécanisme d'intégration simple.
4. Moteur de workflows.
5. Journalisation et contrôle.

L'IA s'ajoute quand les cas d'usage le justifient. **ExponentOS évolue à partir des besoins des produits ; il ne devient pas un projet d'infrastructure avant d'avoir des utilisateurs.**

## 5. Règle d'extraction *(proposition de l'IA)*

Un composant entre dans ExponentOS quand il sert **un deuxième cas réel**, afin d'éviter de généraliser trop tôt (risque que la discussion signale, l. 4061). Avant cela, il reste dans le produit qui l'a fait naître.

## 6. Architecture technique recommandée (l. 3811-3865)

| Bloc | Contenu |
|---|---|
| Application | Interface web, authentification, organisations et utilisateurs, tableau de bord, interfaces de validation, paramétrage des workflows |
| Backend | API, logique métier, permissions, documents, événements, moteur de rapprochement, moteur de workflows |
| Données | Base relationnelle, stockage de fichiers, historique des opérations, journaux d'exécution, recherche si nécessaire |
| Intelligence | Règles déterministes, OCR, modèles de langage, recherche documentaire, détection d'anomalies, modèles prédictifs si les données le permettent |
| Exploitation | Tests automatisés, surveillance, gestion des erreurs, sauvegardes, contrôle des accès, documentation, déploiement reproductible |

Principe : architecture **modulaire** qui peut évoluer, **pas** d'architecture distribuée complexe au départ. La stack exacte dépend du dépôt actuel, des compétences, des exigences clients et du coût d'exploitation. **Ne pas réécrire le site ni reconstruire ExponentOS avant d'avoir défini le MVP** (l. 3865).

## 7. Autonomie et contrôle

Niveaux 1-4 (observer, analyser, préparer, exécuter sous contrôle) : voir [[Principes-Directeurs]] §D. Les permissions et le journal (composants E et F) sont ce qui rend ces niveaux applicables.

## 8. Maturité visée

Palier 3 de la [[ExponentValue-Vision]] : connecter les systèmes, comprendre les données métier, orchestrer, exécuter certaines tâches, détecter les anomalies, recommander, contrôler les actions, mesurer les résultats. Chaque palier est conditionné par des produits utilisés, pas par une date.

## 9. Lien avec le vocabulaire de la V1 — à établir

Le site actuel décrit ExponentOS en sept couches (AgentOS, ValueGuard, ValueMemory, ValueSpace, OpsGraph, Context Fabric, Model Gateway…) d'après [[ANALYSE-2026-10-25]]. La **correspondance** avec les six composants ci-dessus n'a pas été établie : elle exige de lire le code (`PROJECTS/exponentvalue-web/04_code`). Tâche ouverte.

## 10. Ce que le site peut en dire

Une phrase de vision (« One intelligent layer. Connected business systems. ») et le schéma de l'architecture, **sans laisser croire** que les intégrations et fonctionnalités sont déjà disponibles (l. 3339). Sur la page Technologie, pas en tête d'accueil ([[Site-Web-V2]]).
