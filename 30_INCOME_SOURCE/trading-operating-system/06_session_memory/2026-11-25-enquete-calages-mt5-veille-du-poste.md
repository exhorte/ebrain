---
type: session
date: "2026-11-25"
project: "trading-operating-system"
agent: claude-code
duration:
origin: ai
verified: false
created: "2026-11-25"
---

# 🧑‍💻 Enquête sur les « calages de lecture MT5 » : la veille du poste en explique la plupart

Suite de [[2026-11-23-veille-fenetre-new-york-xauusd]]. Consigne d'Exhorte (24/11) : « relance la plateforme, assure-toi que tout tourne, puis enquête sur les calages de lecture MT5 ».

## Ce qui a été fait
- **24/11 09:58 → 10:01** : `pg_dump` (`exports/backups/tradingos-20261124-095759.dump`, 31,7 Mo), arrêt puis relance par `TradingOS.bat` ; `Doctor` : aucun problème ; pilote remonté seul en `AUTONOMOUS` à 10:01:08 ; 0 incident, 0 position.
- **25/11 12:06 → 12:10** : Windows avait redémarré (mise à jour, `TrustedInstaller`, 11:14) ; Docker et la pile étaient arrêtés. Relance : MetaTrader 5 lancé tel quel (profil et EA `TradingOsAgent` restaurés, autorisé chez Exness à 12:06:39), puis `TradingOS.bat` (Docker Desktop démarré par le lanceur) : base, cœur, cockpit sains, **`AUTONOMOUS` à 12:10:35**, 0 incident, 0 position. Je n'ai **pas** utilisé `launcher mt5 start` (preset à listes de logins vides : l'agent ne serait plus `tradable`, or ces listes sont réglées à la main dans MetaTrader).

## Résultat de l'enquête
Six incidents `mt5_disconnected` relevés depuis le 22/11 ; **quatre sont des reprises de veille du portable**, prouvées par l'heure :
- 22/11 11:07 UTC (1403 s) et 12:38 UTC (2427 s) : veille de 23 min 16 s (`System Idle`) et de 40 min 26 s (`Button or Lid`) ; les durées collent à la seconde.
- 24/11 08:53 UTC (≈ 09:53 Paris) : veille de 7 h 49 (couvercle fermé à 02:04), réveil à 09:53:11. Au réveil : Wi-Fi déconnecté puis reconnecté, le terminal MT5 perd son serveur (« connection to Exness-MT5Trial10 lost » 09:53:13, repris 09:53:21), la base locale ne répond plus ≈ 20 s (« couldn't get a connection after 5.00 sec »), le superviseur ré-attache (essais 2 et 3), pilote remonté à `AUTONOMOUS` à 09:54:21. Le portable est aussi passé sur batterie à ce moment.
- 24/11 11:50 : veille de 40 min (couvercle, 11:09 → 11:49:55) ; au réveil `psycopg: query cancellation failed`, ré-attache, pilote de nouveau `AUTONOMOUS` à 11:50:22.

**Deux restent inexpliqués : 23/11 13:22 et 15:50** (dernière lecture vieille de 16 s puis 20 s à l'ouverture ; ≈ 26 s et ≈ 38 s sans lecture jusqu'à la ré-attache). Ni veille, ni changement de source (le portable était sur secteur, 100 %), ni coupure courtier dans le journal du terminal, ni événement Windows pertinent ; seule la lecture MT5 a calé, pas la boucle du cœur.

**Sonde indépendante** (`mt5_probe.py`, hors dépôt, dans le scratchpad de la session, lecture seule, même rattachement que le worker) : 24/11 10:11 → 18:11, **52 436 appels** `terminal_info`/`positions_get`, **durée maximale 0,255 s, 0 appel ≥ 2 s, 0 erreur**, terminal jamais « ne répond pas » ; seul trou : la veille de 11:08:50 → 11:50:03. Donc **le terminal MetaTrader répond toujours vite quand le poste est éveillé** ; une lenteur de l'IPC du terminal n'est pas la cause générale. Compteurs système sur la même période : CPU moyen 37 % (≥ 95 % pendant 4,6 % du temps), mémoire libre 0,4 à 2,5 Go sur 16 Go (pic de pagination à 109 000 pages/s relevé, heure non recoupée).

## Ce qui n'est pas établi
- La cause des deux calages du 23/11 : aucune preuve ; **hypothèses non testées** : un appel natif bloqué dans le worker, la file d'appels (verrou unique, un appel à la fois, délai 10 s hors `initialize`/`login`), saturation CPU/mémoire du poste (applications de bureau très gourmandes). Le cœur ne journalise **ni les appels MT5 lents ni les délais dépassés** (`transport.py` lève `Unavailable` sans rien écrire) : on ne peut pas dire quel appel a bloqué.
- Si une ré-attache après réveil se passe toujours bien : vérifié deux fois (24/11 09:54 et 11:50), pas sur ordre ouvert.

## Constats d'exploitation (hors MT5)
- **Le portable dort quand on ferme le couvercle** (6 veilles sur 8 depuis le 22/11 : `Button or Lid` ; les deux autres : `System Idle` et `Application API`) : la plateforme s'arrête à chaque fois. Le 24/11 la fenêtre `london` (08:00–11:00 Paris) a été en grande partie manquée (poste endormi de 02:04 à 09:53), et la pile est restée arrêtée après le redémarrage de Windows du 25/11 11:14 jusqu'à 12:06.
- Le 24/11 à 10:10, le portable était **sur batterie** à ≈ 3 %/min (CPU saturé) ; rebranché à ≈ 10:40.
- Windows Update a redémarré le poste le 25/11 à 11:14 (`TrustedInstaller`).
- Réglages possibles (**non appliqués**, à valider par Exhorte) : action du couvercle « ne rien faire » et pas de veille sur secteur ; heures d'activité de Windows Update.

## Décisions
- Aucune. Rien n'a été modifié dans le code, les règles du compte ni les réglages Windows.

## Prochaines actions
- [ ] Exhorte : décider des réglages d'alimentation (couvercle, veille sur secteur) et des heures d'activité de Windows Update.
- [ ] Journaliser dans `transport.py` les appels MT5 de plus de ~3 s et les délais dépassés (nom de la fonction, durée, attente du verrou) ; puis redémarrer le cœur. Petit changement de journal, tests à ajouter.
- [ ] Faire écrire au superviseur la cause probable d'une reprise de veille (écart d'horloge murale/monotone) pour que l'incident porte « reprise de veille » et non « mt5_disconnected » seul.
- [ ] Laisser la sonde tourner (relancée le 25/11 à 12:12 pour 8 h ; l'ancien journal est `sonde-mt5-2026-11-24.log`, dans le scratchpad de la session) et relire `sonde-mt5.log` si un nouvel incident survient hors veille.
- [ ] Toujours : le chemin d'un vrai ordre sur la démo n'a pas été vu (aucune proposition de S01 le 23/11 ; fenêtres 24/11 et 25/11 non couvertes).

## Fichiers modifiés
- Cette note, `HANDOFF.md`, mémoire de travail. **Aucun code.** Sauvegarde `exports/backups/tradingos-20261124-095759.dump`.
