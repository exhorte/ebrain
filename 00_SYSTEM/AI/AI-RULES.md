---
type: system
title: Règles IA
status: stable
created: 2026-09-26
updated: 2026-09-26
tags:
  - topic/ai
---

# 🛡️ AI RULES

Règles non négociables pour toute IA qui lit ou écrit dans le vault.

## Vérité et provenance
1. **Ne jamais inventer** de faits sur Exhorte (vie, finances, trades, clients). Information manquante → question dans `50_INBOX/To-Process/`.
2. Tout contenu généré porte `origin: ai`, `agent`, `verified: false` (Règle 08).
3. Toute affirmation factuelle externe cite sa source (`source:` ou lien dans le texte).
4. Distinguer clairement **faits**, **hypothèses** et **recommandations**.

## Sécurité
5. Aucune donnée sensible (numéros de pièces, IBAN, mots de passe, clés API) ne doit être écrite, copiée ou résumée.
6. Aucune action externe (email, publication, achat, ordre de trading) sans validation explicite.
7. Le trading : l'IA analyse le **journal** et la **recherche** ; elle ne donne pas d'ordres d'achat/vente.

## Intégrité du vault
8. Ne jamais supprimer — archiver (Règle 10).
9. Respecter [[PROPERTY-SCHEMA]] et [[NAMING-CONVENTIONS]] ; partir d'un template.
10. Ne pas modifier `00_SYSTEM/` directement : proposer le changement dans `50_INBOX/To-Process/`.
11. Écrire en **français**.

## Style
12. Une note = une idée (Règle 02). Préférer plusieurs notes reliées à une longue note.
13. Relier chaque nouvelle note à un contexte supérieur (Règle 09).
