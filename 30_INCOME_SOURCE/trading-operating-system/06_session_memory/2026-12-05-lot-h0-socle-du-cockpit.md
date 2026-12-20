---
type: session
date: "2026-12-05"
project: "trading-operating-system"
agent: claude-code
duration:
origin: ai
verified: false
created: "2026-12-05"
---

# 🧱 Lot H0 — le socle du cockpit

Suite de [[2026-12-04-lot-e1-data-center]]. Branche `feat/strategy-platform`, worktree `trading-operating-system-platform`.

## Objectif de la session
Pousser E1, puis faire H0 (18 §9) : `npm ci`, navigation en quatre espaces, graphiques, badges, tableau paginé, suivi des travaux,
dialogue de geste, correction de `components.json`.

## Ce qui a été fait
- Push : `674cdfc..45cc02f` (E1 en ligne).
- `npm ci` (le worktree n'avait pas de `node_modules`) ; ajoutés, épinglés : lightweight-charts 5.3.0, echarts 6.1.0 ; en test : jsdom 31,
  @testing-library/react 16.
- Navigation : un centre (Command Center) puis Opérer (Risque, Stratégie, Journal), Rechercher, Construire, Administrer (Compte, Système ;
  Réglages épinglé). Les espaces sans écran ne s'affichent pas ; les routes ne bougent pas avant H5/H6.
- `components/charts/` (bougies avec la mention « Charts by TradingView » toujours visible, équité et drawdown en ECharts modulaire,
  couleurs lues dans les jetons), `components/badges/`, `components/ui/data-table.tsx` + `lib/pagination/`, `lib/jobs/`.
- Geste renforcé : `lib/gestures/gesture.ts` (acte = gabarit de route, chemin réel, SHA-256 des octets exacts envoyés), en-tête
  `X-TradingOS-Gesture` dans le client, `components/governance/gesture-dialog.tsx`. **Branché sur le formulaire des règles du compte**,
  que le cœur refusait depuis C6.
- `components.json` : `lib/utils.ts` réexporte `cn`, `hooks` → `@/lib/hooks`.
- Trouvé en route : D1 avait créé un second `VersionStatus` ; les types générés renommaient celui des comptes et `tsc` cassait (jamais
  vu faute de `node_modules`). Renommé `StrategyVersionStatus` côté Python ; un test du générateur refuse un nom de type tiré du module.

## Décisions
- Pas d'événement `job.*` ni de `GET /jobs/{id}` dans le cœur : `useJob` lit la route du type de travail toutes les 2 s.
- Seuls les graphiques et composants nécessaires au socle ; les autres viennent avec leurs écrans (H1–H6).

## Vérifié
- `tsc`, `eslint`, vitest (30 fichiers, 264 tests), `next build` verts ; tests Python touchés verts. Commit local `9db0f71`, non poussé.
- **Non vérifié** : le formulaire des règles dans un navigateur contre le vrai cœur ; un `npx shadcn add` réel.

## Suite
K1 (un seul mode) et D4 (S01 et S02 portées), puis H1 et H2 ; E1-MT5 quand MetaTrader est ouvert.
