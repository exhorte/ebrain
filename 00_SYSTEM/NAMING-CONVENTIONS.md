---
type: system
title: Conventions de nommage
status: stable
created: 2026-09-26
updated: 2026-09-26
---

# 🏷️ NAMING CONVENTIONS

L'objectif (inspiré de Johnny.Decimal) : **limiter les choix** et créer une **mémoire spatiale**. Je dois savoir où est une chose sans chercher.

## 1. Dossiers

| Niveau | Format | Exemples |
|---|---|---|
| Zone (area) | `N0_NOM` — dizaine + MAJUSCULES | `10_PERSONAL/11_JOURNAL`, `30_INCOME_SOURCE/TRADING` |
| Catégorie | `NN_NOM` — même dizaine que la zone | `12_JOB`, `54_JOURNAL` |
| Dossier structurel | `MAJUSCULES-KEBAB` | `ACTIVE`, `AI-STAFF`, `BUSINESS-IDEAS` |
| Collection | `Capitalisé` | `Daily`, `Weekly`, `Trades`, `Journal` |

Les zones `00`, `01`, `10`…`60` sont **fixes** (numérotation réelle au 2026-12-20 : `00_SYSTEM`, `01_DASHBOARD`, `10_PERSONAL`, `20_PROJECTS`, `30_INCOME_SOURCE`, `40_RESOURCES`, `50_INBOX`, `60_ARCHIVE`). On n'ajoute pas de zone sans amender la [[SYSTEM-CONSTITUTION]].

> ⚠️ `50_TRADING` (zone racine) a été déplacé par Exhorte sous `30_INCOME_SOURCE/TRADING/` (sa numérotation interne 51-58 est inchangée) ; `60_RESOURCES`, `70_INBOX`, `80_ARCHIVE` sont devenus `40_RESOURCES`, `50_INBOX`, `60_ARCHIVE`. Voir `00_SYSTEM/HANDOFF.md` § « Audit complet du vault » (2026-12-20) pour l'historique de ces renumérotations et les écarts non résolus.

### Statut des projets par dossier (`20_PROJECTS/`)

| Dossier | Contenu |
|---|---|
| `ACTIVE/` | Projets en cours (**5 maximum**) |
| `PERSONAL/`, `TECH/`, `AI/` | Backlog de projets engagés mais pas actifs, par catégorie |
| `EXPERIMENTS/` | POCs et expériences à durée courte |
| `IDEAS/` | Idées de projets non engagées (pas encore d'outcome) |
| `ARCHIVED/` | Terminés ou abandonnés (on ne supprime pas) |

> ⚠️ **Table de référence, pas l'état réel.** Au 2026-12-20, `20_PROJECTS/` ne contient que `ARCHIVED/`, `IDEAS/` et `PROJECTv1/` — aucun dossier `ACTIVE/`, `PERSONAL/`, `TECH/`, `AI/` ni `EXPERIMENTS/` n'existe. `PROJECTv1` ne suit aucun des deux modèles ci-dessus. Non corrigé faute de décision d'Exhorte sur le modèle à adopter (voir question ouverte dans `50_INBOX/To-Process/`).

La propriété `status` reste la vérité ; le dossier doit être cohérent avec elle (le Librarian le vérifie).

## 2. Fichiers

| Type | Format | Exemple |
|---|---|---|
| Fichier d'ancrage (lu par les agents) | `MAJUSCULES.md` | `PROJECT.md`, `HANDOFF.md`, `TASKS.md`, `ROADMAP.md`, `BUSINESS.md` |
| Document système | `MAJUSCULES-KEBAB.md` | `SYSTEM-CONSTITUTION.md` |
| Document personnel structurant | `Titre-Kebab.md` | `About-Me.md`, `Life-Vision.md` |
| Note de connaissance | Titre naturel avec espaces | `Vector Database.md`, `Agentic RAG.md` |
| Note datée | `YYYY-MM-DD Titre.md` | `2026-09-26 Décision - Stack du dashboard.md` |
| Trade | `YYYY-MM-DD SYMBOLE Direction.md` | `2026-09-17 XAUUSD Long.md` |
| Transaction | `YYYY-MM-DD Description.md` | `2026-09-02 Atelier formation IA.md` |
| Session IA | `YYYY-MM-DD Agent - Sujet.md` | `2026-09-26 Claude Code - Construction V1.md` |
| Agent | `Nom-Agent.md` | `Knowledge-Librarian.md` |

Les fichiers d'ancrage portent une propriété `title` (ex. `title: Fluent`) pour être lisibles dans les Bases.

## 3. Notes périodiques (ancienne méthode 6 mois → jour, remplacée le 2026-12-06)

> Remplacée par le système Personal Management de `10_PERSONAL/11_JOURNAL/01_PLANNING/` (année → mois → semaine → jour). Section conservée pour l'historique.

| Horizon | Dossier | Nom | Exemple |
|---|---|---|---|
| 6 mois | `01_PLANNING/6-Month/` | `YYYY-Hn` | `2026-H2` |
| 3 mois | `01_PLANNING/3-Month/` | `YYYY-Qn` | `2026-Q4` |
| Mois | `01_PLANNING/Monthly/` | `YYYY-MM` | `2026-10` |
| 3 semaines | `01_PLANNING/3-Week/` | `YYYY-Www-Www` | `2026-W37-W39` |
| Semaine | `01_PLANNING/Weekly/` | `YYYY-Www` (ISO) | `2026-W39` |
| Jour | `01_PLANNING/Daily/` | `YYYY-MM-DD` | `2026-09-26` |

Les cycles de 3 semaines suivent les semaines ISO : W1-W3, W4-W6, … W37-W39, W40-W42…
Chaque note périodique pointe vers son horizon supérieur via `parent`.

## 4. Identifiants Johnny.Decimal (documents)

Pour `10_PERSONAL/15_PORTFOLIO/` *(sous-dossier Documents prévu mais pas encore créé sous ce chemin, voir note du 2026-12-20 ; le dossier `10_PERSONAL/15_PORTFOLIO/` existe mais son usage réel n'est pas encore documenté)*, chaque document reçoit un ID `15.xx` :

```text
15.01 Passeport
15.02 Carte d'identité
15.10 Diplôme de licence
15.20 Attestation de domicile
```

Un ID n'est jamais réutilisé. L'index vit dans [[Documents-Index]].

## 5. Caractères

- Pas de `/ \ : * ? " < > |` dans les noms (compatibilité Windows / mobile).
- Emojis autorisés **uniquement** dans `01_DASHBOARD/` (repères visuels).
- Dates toujours en ISO `YYYY-MM-DD`.
