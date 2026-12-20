---
type: reference
title: Financial Categories
status: active
origin: ai
agent: claude-code
verified: false
created: 2026-12-06
updated: 2026-12-06
tags:
  - planning/finance
---

# FINANCIAL CATEGORIES

↑ [[10_PERSONAL/11_JOURNAL/01_PLANNING/SYSTEM_GUIDELINES|System Guidelines]] · [[10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/CONFIG/SYSTEM_CONFIG|System Config]]

> [!info] Rôle
> Liste officielle des catégories et règles de saisie du **Daily Financial Log**.
> Le bloc JSON ci-dessous est utilisé par le moteur pour **valider** chaque ligne et **consolider**
> les totaux. Une catégorie absente de cette liste rend la ligne invalide.

## Principe : une seule source de vérité

```text
Daily Financial Logs (pages quotidiennes)  ← seul endroit où l'on saisit une transaction
        │
        ▼
Weekly Financial Reviews   (consolidation automatique, par date réelle)
        │
        ▼
Monthly Financial Reviews  (consolidation automatique, par date réelle)
        │
        ▼
Yearly Financial Reviews   (consolidation automatique, par date réelle)
```

Trois indicateurs : **Total Income**, **Total Expenses**, **Net Cash Flow = Total Income − Total Expenses**.
Ce n'est pas un logiciel comptable : pas de comptes, pas de soldes bancaires.

## Catégories de revenus (`### Income`)

| Catégorie | Exemples |
|---|---|
| Salary | salaire, prime |
| Freelance & Services | mission, prestation |
| Business Revenue | ventes ExponentValue, revenus d'entreprise |
| Trading Profits | gains de trading **réalisés et retirés** |
| Other Income | cadeau reçu en argent, autre revenu réel |

## Catégories de dépenses (`### Expenses`)

| Catégorie | Exemples |
|---|---|
| Food | courses, repas |
| Transport | taxi, carburant |
| Housing | loyer, électricité, eau |
| Communication | crédit, internet, forfait |
| Health | pharmacie, consultation |
| Gifts | cadeaux offerts, dons |
| Education & Learning | frais universitaires, formation, livres |
| Personal Care | coiffure, hygiène |
| Entertainment | sorties, abonnements de loisir |
| Business Expenses | dépenses professionnelles |
| Debt | **remboursement de dette** (distingué des dépenses ordinaires) |
| Other Expenses | autres dépenses |

## Entrées non comptées (`### Non-Income Inflows`)

Argent reçu qui **n'est pas un revenu réel** : il est noté pour mémoire mais **exclu** de Total Income et du Net Cash Flow.

| Catégorie | Exemples |
|---|---|
| Loan Received | emprunt reçu |
| Internal Transfer | virement entre ses propres comptes, retrait |
| Other Non-Income | remboursement d'une avance, caution restituée |

## Règles de saisie

1. Une ligne = une transaction : `| Description | Category | Amount (XOF) | Notes |`.
2. **Montants positifs**, en chiffres. Séparateur de milliers : espace autorisé (`15 000`). Décimales : point (`1500.50`). Pas de virgule, pas de signe, pas de devise dans la cellule.
3. Revenus et dépenses dans **deux tableaux séparés**.
4. Devise : **XOF**. Une transaction en autre devise est convertie en XOF ; le montant d'origine va dans *Notes*.
5. Un **emprunt reçu** va dans *Non-Income Inflows* (`Loan Received`), jamais dans *Income*.
6. Un **remboursement de dette** va dans *Expenses* avec la catégorie `Debt`.
7. Pas de caractère `|` dans une cellule.
8. Une transaction n'est **jamais** recopiée dans une page hebdomadaire, mensuelle ou annuelle.
9. Si une seule ligne d'une période est mal formatée, la revue de cette période **n'affiche aucun total** et liste les lignes à corriger.

## Définitions (lisibles par la machine)

```json
{
  "currency": "XOF",
  "income": ["Salary", "Freelance & Services", "Business Revenue", "Trading Profits", "Other Income"],
  "expenses": ["Food", "Transport", "Housing", "Communication", "Health", "Gifts", "Education & Learning", "Personal Care", "Entertainment", "Business Expenses", "Debt", "Other Expenses"],
  "non_income": ["Loan Received", "Internal Transfer", "Other Non-Income"]
}
```
