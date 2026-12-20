---
type: skill
title: Inbox Triage
status: draft
created: 2026-09-26
updated: 2026-09-26
tags:
  - topic/ai/agents
---

# 🧹 Skill — Inbox Triage

Procédure réutilisable par n'importe quel agent pour **proposer** un classement des éléments de `50_INBOX/`.

## Étapes
1. Lister les notes de `50_INBOX/` avec `status: to-process` (hors `To-Process/` qui attend une décision humaine).
2. Pour chaque note, appliquer l'arbre de décision de [[WORKFLOW]] §2.
3. Proposer : destination, `type`, `status`, liens vers un contexte supérieur (projet, entreprise, MOC).
4. Écrire la proposition dans `50_INBOX/To-Process/YYYY-MM-DD Triage inbox.md` sous forme de tableau :

| Note | Destination proposée | type | Lien parent | Confiance |
|---|---|---|---|---|

5. Ne rien déplacer : le classement effectif se fait par moi (dashboard web → Inbox → Classer).
