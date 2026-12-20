---
type: decision
date: 2026-09-26
status: accepted
project: "[[20_PROJECTS/ACTIVE/Exhorte-Personal-OS/PROJECT|Exhorte Personal OS]]"
domain: software
origin: mixed
agent: claude-code
verified: false
created: 2026-09-26
---

# ⚖️ Stack du dashboard web

## Contexte
Il faut une vue opérationnelle du Personal OS accessible hors d'Obsidian, sans dupliquer les données (le Markdown reste la source de vérité).

## Options considérées
1. **Next.js + shadcn/ui lisant directement le vault** — pas de base de données, toujours à jour, écriture contrôlée via Server Actions.
2. **Obsidian Publish / plugin** — simple mais lecture seule et peu personnalisable.
3. **Base de données synchronisée (Postgres/Supabase)** — puissant mais crée une seconde source de vérité.

## Décision
Option 1 : **Next.js 16 (App Router) + shadcn/ui (Radix, style Nova) + Recharts**, qui indexe les fichiers Markdown/YAML du vault à chaque requête (cache par date de modification).

## Conséquences
- ✅ Zéro synchronisation, zéro duplication ; Obsidian et le web voient les mêmes fichiers.
- ✅ Écritures limitées et traçables : capture inbox, note du jour/période, cases à cocher, classement, création de projet/trade/transaction.
- ⚠️ Serveur local uniquement (`127.0.0.1`) : exposer le dashboard nécessitera une authentification.
- ⚠️ Performances à surveiller au-delà de ~10 000 notes (index en mémoire).

## Révision
À revoir si le dashboard doit être accessible hors de la machine locale (Phase 8 « access anywhere »).
