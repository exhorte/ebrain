---
type: system
title: Système de tags
status: stable
created: 2026-09-26
updated: 2026-09-26
---

# #️⃣ TAGGING SYSTEM

## Règle d'or

> **Une propriété décrit ce qu'est une note. Un tag décrit de quoi elle parle.**

- `type`, `status`, `domain`, `priority`, `project`… sont des **propriétés** (voir [[PROPERTY-SCHEMA]]).
- Les tags servent uniquement aux **thèmes transverses** et aux **drapeaux temporaires**.
- ❌ Interdit : `#project`, `#active`, `#todo`, `#idea` → ce sont des propriétés.

## Familles de tags (hiérarchiques)

| Famille | Usage | Exemples |
|---|---|---|
| `topic/` | Thème transverse | `topic/ai`, `topic/ai/rag`, `topic/trading/smc`, `topic/productivity` |
| `flag/` | Drapeau temporaire à traiter | `flag/to-verify`, `flag/to-expand`, `flag/to-split`, `flag/pinned` |
| `people/` | Personne concernée (si pas de lien possible) | `people/famille` |

## Conventions

- Minuscules, mots séparés par des tirets : `topic/software-engineering`.
- Hiérarchie avec `/` — `#topic/ai` inclut automatiquement `#topic/ai/rag` dans les recherches et les Bases (`file.hasTag("topic/ai")`).
- Maximum **3 tags** par note. Au-delà, il manque probablement un lien vers une MOC.
- Les drapeaux `flag/*` doivent disparaître : le Librarian les liste chaque semaine.

## Vocabulaire `topic/` de départ

```text
topic/ai            topic/ai/llm        topic/ai/rag        topic/ai/agents
topic/software-engineering               topic/productivity
topic/business      topic/finance       topic/trading       topic/trading/smc
topic/trading/ict   topic/learning      topic/health
```

Nouveau tag `topic/` ? Ajoute-le ici d'abord (sinon le Librarian le signale comme incohérent).
