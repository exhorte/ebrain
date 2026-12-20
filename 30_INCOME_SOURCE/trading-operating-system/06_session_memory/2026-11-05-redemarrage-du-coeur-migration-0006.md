---
type: session
date: "2026-11-05"
project: "trading-operating-system"
agent: claude-code
duration:
origin: ai
verified: false
created: "2026-11-05"
---

# 🧑‍💻 Redémarrage du cœur et migration 0006 sur la vraie base

## Objectif de la session
Reprendre après un `/clear` : redémarrer le cœur avec le code de l'ADR 0036, appliquer la migration 0006 à la vraie base (jamais appliquée jusque-là), puis relire l'identification de la démo Exness sur le vrai terminal.

## Ce qui a été fait
- **Avant le `/clear`** (même mission, contexte perdu — connu par le récapitulatif d'Exhorte et par l'état constaté) : sauvegarde logique `tradingos-20261105-105328.dump` (31 Mo), migration 0006, cœur et cockpit relancés, démo rattachée sans mot de passe.
- **Après** : constaté que **rien n'était à redémarrer** — le cœur (pid 25028, démarré 09:55 UTC) et le cockpit (pid 44904) tournaient déjà, chacun dans sa fenêtre PowerShell (parents orphelins, indépendants de la session Claude). Aucun processus relancé, aucun conteneur touché.
- **Contrôles en lecture seule** : `GET /api/system/health` (`ok`, base `up`, 14 tâches sans échec, 0 agent, aucun `findings`) ; `db status` (0001 à 0006 `applied`) ; `git status -sb` (`main` = `origin/main`) et `git ls-files -d` (vide, le piège du 2026-11-02 ne s'est pas reproduit) ; trois `GET` `profile`, `effective-policy`, `provider-loss` sur `exness-486046157`, faits depuis la page du cockpit pour que le jeton ne sorte pas du navigateur ; page Compte relue (carte « Environnement et règles du fournisseur »).
- **Correction demandée par Exhorte (« Oui, corriger »)** : l'écran Compte affiche la commission du compte au lieu de celle du registre. `commissionRow` (fonction pure, `lib/accounts/provider-view.ts`) + paramètre `commission` de `RulesCard` + lecture `accounts_profile` dans `app/(cockpit)/account/page.tsx`. Vérifié : vitest 270 passés (265 + 5), `tsc`, `eslint` ; ligne lue dans un Chrome headless en temps réel (le volet du cockpit étant caché, il ne se peignait pas) : « aucune · documentaire : le contrat du produit… · règle stockée : $5.00 par lot, non utilisée ». `next build` non lancé (le `next dev` tourne dans le même dossier).
- **Résultat sur le vrai terminal de la démo** : `EXNESS` confirmé (serveur et société observés), produit `EXNESS_STANDARD` déduit du suffixe `m` (le `productConfidence: CONFIRMED` vient du contrat FTMO déclaré, `identity.py:280`), exécutable, règles FTMO 2-Step en répétition ; planchers 9 500 $ (jour, référence 00:00 `Europe/Prague` = 23:00 UTC) et 9 000 $ (maximal) ; commission documentaire 0 $/lot ; mode d'exécution `observe`.
- **Tests de contrat MT5 sur le vrai terminal** (`MT5_LIVE_TESTS=1`, `-m live_mt5`) : **14 passés, 1 ignoré exprès** (changer de compte, jamais demandé à un vrai terminal), 15 simulés déselectionnés, 15,8 s. Lecture seule vérifiée dans le code avant de lancer : attache sans mot de passe (`connect()` n'appelle `login` que si le login diffère), liste blanche sans fonction d'ordre, un test prouve que `order_send`/`order_check`/`positions_close` sont refusés. Nuance : `symbol_select` est dans la liste blanche, donc le test peut ajouter un symbole à la Market Watch (ni ordre ni changement de compte).
- **Incidents du superviseur** relevés après coup (UTC, tous résolus seuls) : `tick_writer` bloqué 17 s à 10:10:34 ; `mt5_disconnected` à 10:54:36 (16 s ; erreur de base à 10:54:32 ; 8 ticks perdus sur 13 802) ; `mt5_disconnected` à 12:36:33 (55 s) et 12:37:48 (5 min 36 s). Le dernier précède mes tests (≈ 12:55) : ils n'en sont pas la cause. Analysés ensuite (voir `HANDOFF.md`, « Incidents du superviseur ») : chaque série est un `RECONNECT` du superviseur ; **défaut reproduit** (timeout de 30 s du job `supervisor` < `initialize` de 60 s ⇒ annulation ⇒ worker MT5 jamais tué : 8 paires de processus restées vivantes) ; déclencheur non prouvé (coïncide avec le lancement d'applications lourdes : application Claude à 10:53, VS Code à 12:32).

## Décisions
- Ne pas redémarrer un cœur sain : un redémarrage retombe à `OFF` et n'apporte rien.
- Seul l'affichage de la commission a été changé, sur ta demande. Ni la règle stockée de la démo (5 $/lot), ni un garde-fou, ni l'agent, ni un bouton du cockpit n'ont été touchés : aucun ordre, aucun armement, aucun clic sur « DÉMARRER LE SYSTÈME ».

## Problèmes rencontrés
- **Écart d'affichage (corrigé)** : l'écran Compte montrait « Commission $5.00 par lot » (registre, `accounts_rules`) et « 0 per lot, documentary » (profil du fournisseur). Le calcul lisait déjà la valeur du compte : `risk.py` appelle `refresh_commission()` avant `effective()` ([risk.py:487-490](../04_code/python/trading_os/services/risk.py)), qui remplace la valeur configurée ([accounts.py:236-252](../04_code/python/trading_os/services/accounts.py)). Lu dans le code, **non confirmé par un appel de revue de risque réel**.
- Le mode `next dev` tourne dans le dossier : `next build` y est déconseillé (le runbook signale `.next/dev/types` corrompu par deux régénérations concurrentes).
- `floatingPl`, `realizedPl`, `commissions`, `swaps` sont `null` dans `provider-loss` : à distinguer entre « non lus » et « rien à lire » dès qu'une position ou une transaction existe.
- Le déroulé exact d'avant le `/clear` n'est pas relu ici (contexte perdu) : seul l'état final est vérifié.

## Prochaines actions
- [ ] Exhorte : décider si la règle stockée de la démo (5 $/lot, « non utilisée ») est remise à 0 dans Settings — réglage de compte, je n'y ai pas touché.
- [x] Changement du cockpit commité et poussé dans `04_code` (`068e82b`, avec l'ADR 0037 en `9dbc774`) ; reste : relancer `next build` quand le `next dev` est arrêté.
- [ ] Exhorte : attacher l'agent 1.13 à UN graphique MT5 s'il le décide (geste à lui) — sans cela, 2 contrôles d'autonomie restent rouges.
- [ ] Les décisions (1) à (5) du `HANDOFF.md` restent ouvertes.
- [x] Analyse des `scheduler_stalled` / `mt5_disconnected` faite (événements, table `ticks`, journaux Windows, MT5 et base ; `live-report` non nécessaire) : voir `HANDOFF.md`.
- [x] ADR 0037 et correctif faits, validés en simulation (validation 1 sur 3 : pytest 2 920 passés, 15 ignorés ; voir `HANDOFF.md`) — prévu : ADR puis correctif de la fuite de workers : `SubprocessTransport.call()` tue le worker (et son arbre) sur annulation, `AccountService.connect()` nettoie sur annulation (`_connecting`, `client.disconnect()`), timeout du `supervisor` ≥ `initialize` ou reconnexion hors du `wait_for` de 30 s, test d'annulation.
- [x] **Validation 2 faite le 2026-11-05** (voir `HANDOFF.md`). Consigne d'origine : redémarrage contrôlé du cœur réel, rattachement de la démo sans mot de passe, `mt5Workers.alive` = 1 (2 processus) et stable après plusieurs rattachements ; aucun ordre, aucun mode relevé. **Pas d'`armed` ni d'`autonomous` avant elle.**
- [ ] **Validation 3** : cause des coupures, seulement après collecte de métriques (compteur `mt5Workers`, incidents, trous de cotes, charge du poste) ; le délai du job `supervisor` (30 s) contre `initialize` (60 s) se décide là.
- [ ] Nettoyer les 16 processus worker orphelins (parents = le cœur) : sur ton accord, ce sont des enfants du cœur en marche.
- [ ] Décider si l'identification du produit Exness doit reposer sur un second signal que le suffixe `m` (aujourd'hui seul indice du produit porteur).
- [ ] Non commité : `HANDOFF.md` et cette note (dépôt du vault, jamais poussé).
