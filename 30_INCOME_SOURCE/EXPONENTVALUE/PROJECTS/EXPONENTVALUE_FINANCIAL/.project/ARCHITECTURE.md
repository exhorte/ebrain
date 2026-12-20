---
type: architecture
title: Architecture de l'écosystème (préliminaire)
origin: ai
agent: claude-code
verified: false
created: 2026-12-06
updated: 2026-12-06
---

# Architecture de l'écosystème — préliminaire

Statut : **hypothèses à valider**. Aucun choix n'est définitif.

## 1. Principes structurants

1. **Deux systèmes séparés.** Chaque produit a son dépôt de code (aujourd'hui un dossier ; un dépôt git dédié par produit est à décider, voir ADR-0002), sa base, son pipeline et son déploiement.
2. **Monolithe modulaire par produit** comme point de départ : un seul déployable par produit, des modules aux frontières explicites (un module = un domaine fonctionnel). Les micro-services ne sont envisagés que sur besoin mesuré (charge, isolement réglementaire).
3. **Domaine financier au centre** : montants en décimal exact, devise explicite, écritures équilibrées, horodatage et auteur de chaque changement (`shared/architecture/FINANCIAL_DATA_PRINCIPLES.md`).
4. **Données originales immuables** (surtout Audexa) : fichier source conservé, empreinte, lignée de chaque donnée dérivée.
5. **Traitements lourds hors requête** : imports, OCR, analyses passent par une file de tâches.
6. **Portabilité de l'hébergement** : conteneurs, pas de dépendance à un service propriétaire d'un fournisseur cloud sans alternative, pour pouvoir héberger dans le pays exigé par la réglementation sur les données.
7. **Multi-pays / multi-devises / multi-langues / multi-référentiels** : paramétrage par entité (pays, devise de tenue, plan comptable, langue, exercice).

## 2. Architectures de produit

| Produit | Document | Modules étudiés |
|---|---|---|
| Exponance | `exponance/.project/architecture/SYSTEM.md` | Core Financial Data, Accounting Engine, Expense, AP, AR, Treasury, Budgeting, Procurement, Reporting, Financial Intelligence |
| Audexa | `audexa/.project/architecture/SYSTEM.md` | Data Ingestion, Document Intelligence, Data Normalization, GL Analysis, Bank Reconciliation, Audit Engine, Anomaly Detection, Evidence Management, Risk Assessment, AI Audit Copilot, Audit Reporting |

## 3. Choix techniques

Étude comparative commune : `.project/RESEARCH/TECH_STACK_STUDY.md`. Chaque produit fixera sa stack par son propre ADR, après spikes. Une stack identique dans les deux produits peut réduire les coûts de compétences et d'outillage, mais n'est ni imposée ni décidée.

## 4. Questions ouvertes

| # | Question | Qui décide | Préalable |
|---|---|---|---|
| Q1 | Un dépôt git par produit, ou dossiers dans le vault ? | Exhorte | ADR-0002 |
| Q2 | Cadre web et frontend de chaque produit ? | Exhorte, sur recommandation | Spike par produit |
| Q3 | Pays d'hébergement et fournisseur | Exhorte | Consultation CDP |
| Q4 | Paquets communs (plan comptable, montants) : quand ? | Exhorte, sur proposition de `financial-ecosystem-architect` | Besoin constaté dans les deux produits |
