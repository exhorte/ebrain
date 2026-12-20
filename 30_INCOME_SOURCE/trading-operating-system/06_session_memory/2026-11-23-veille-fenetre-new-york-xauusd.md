---
type: session
date: "2026-11-23"
project: "trading-operating-system"
agent: claude-code
duration:
origin: ai
verified: false
created: "2026-11-23"
---

# 🧑‍💻 Veille du système : première fenêtre New York en AUTONOMOUS sur XAUUSD

Suite de [[2026-11-22-reinstallation-poste-restauration]].

## Objectif de la session
Exhorte : « assure-toi que l'app tourne et suis son comportement ». Observation seule : **aucune règle, aucun réglage, aucun ordre, aucun redémarrage** de mon fait ; rien n'a été écrit dans l'application ni dans MetaTrader.

## État trouvé (lundi 2026-11-23, ≈ 12:19 Paris)
- La pile venait d'être lancée (avant mon arrivée) : MT5 12:16:01, base 12:16:57, cœur 12:17:21, cockpit 12:18:29 (`npm run dev`). `TradingOS.bat Status` : base, cœur, cockpit `HEALTHY`.
- Le pilote est monté seul de `OFF` à **`AUTONOMOUS` à 12:18:42** (journal du cœur : « autopilot: climbed to AUTONOMOUS »). **La remontée attendue après le week-end est donc vérifiée** (point « à toi » du 22/11).
- Disponibilité : prêt, aucun blocage ; 0 incident ouvert ; agent XAUUSDm v1.15 connecté (battement ≈ 2 s) ; risque `ALLOWED` (0 % de perte du jour sur 5 %), 0 trade sur 20.

## Ce qui a été observé
- **S01 / XAUUSD** : évaluation chaque minute. Bloquée par `precondition_session_window` jusqu'à 13:00 Paris, puis **à 13:00 la fenêtre `new_york_am` (07:00–10:00 heure de New York) s'ouvre bien** : S01 passe à l'étape `sweep` (« niveau jamais touché, ou franchi sans reprise »), puis alterne `sweep` ↔ `displacement` (13:26, 13:37–13:39, 14:07–14:08). **Aucune proposition, 0 intention, 0 commande, 0 position, 0 ordre** jusqu'à 14:09, puis jusqu'à la **fin de la fenêtre** : S01 a encore alterné `displacement` (14:41), `sweep` (14:54, 15:41), `liquidity` (« pas de liquidité au repos du côté du déclencheur », 15:27, 15:45), puis est repassée à `precondition_session_window` à **16:01:07** (fenêtre fermée à 16:00 Paris) ; à 16:07 : santé `ok`, 0 incident ouvert, 0 commande, 0 position, pilote toujours `AUTONOMOUS`, « pourquoi pas de trade ? » = « Session filter: outside the trading windows », `realOrdersPossible: false` (hors fenêtre). **Bilan de la fenêtre New York du 23/11 (13:00–16:00) : aucun setup n'a abouti, donc aucun ordre ; ce n'est ni une panne ni une preuve que la stratégie fonctionne.** « Pourquoi pas de trade ? » : « rien ne bloque un trade : on attend un setup » ; `realOrdersPossible: true` (première fois).
- **Incident de 13:22 (12:22 UTC)** : la lecture MT5 du cœur a calé (`mt5_disconnected`, « last read 16s ago » à l'ouverture, donc **≈ 26 s sans lecture** jusqu'à la ré-attache de 12:22:24 UTC) ; le superviseur a ré-attaché le compte (worker MT5 remplacé : 2 lancés, 1 terminé) ; la disponibilité est tombée, le mode est redescendu `AUTONOMOUS` → `CONFIRM` (12:22:23 UTC), puis le pilote est **remonté seul** en `ARMED` puis `AUTONOMOUS` (12:22:37 UTC) ; incident résolu (« the condition cleared ») ; `GET /api/system/status` a expiré à 15 s pendant le calage. **Cause non identifiée** : le journal du terminal MT5 n'a rien consigné après 12:17 (pas de coupure courtier) et le journal du cœur ne dit rien de plus. Aucune position n'était ouverte. Sans reproduction, rien d'autre n'est affirmé.
- **Deuxième calage à 15:50 (14:50 UTC)** : même signature, `mt5_disconnected`, « last read **20 s** ago » à l'ouverture (14:50:00 UTC), donc **≈ 38 s sans lecture** jusqu'à la ré-attache, incident résolu 14:50:20 UTC (« the condition cleared ») ; le superviseur a ré-attaché (15:50:18, essai 1), le pilote a été ré-attaché (15:50:19) et **n'est pas redescendu** : pas de ligne « climbed to » dans le journal, `AUTONOMOUS` en vigueur depuis 12:22:37 UTC sans nouvelle transition ; `mt5Workers` : 3 lancés, 2 terminés, 1 vivant. Ma veille s'est arrêtée à 15:50:14 sur la santé `high`. **Les deux calages sont espacés de 2 h 28** (12:22 puis 14:50 UTC), sans autre signe : le journal du terminal MT5 n'a rien après 12:16:16 (ni coupure courtier, ni message de l'EA), le journal système Windows n'a rien entre 15:40 et 15:55 sauf une télémétrie Wi-Fi à 15:45, mémoire libre 2,1 Go sur 16 Go, 0 tick perdu, 0 audit perdu. Seule la lecture MT5 cale ; ni le cœur, ni la base. **Cause toujours inconnue ; deux occurrences en 3 h, courtes (≈ 26 s et ≈ 38 s sans lecture, d'après l'âge de la dernière lecture à l'ouverture et l'heure de la ré-attache), absorbées seules, sans position ouverte.** (Les durées sont déduites de ces deux instants ; le journal ne donne pas la durée exacte.)
- **Agent compilé en `CONFIRM`** : le statut montre `mode`/`modeCeiling` = `confirm` côté agent alors que le cœur est en `AUTONOMOUS`. C'est le choix de l'ADR 0043 (le lanceur ne déploie que `OBSERVE` ou `CONFIRM`, plafond égal au mode ; les logins autorisés sont réglés dans MetaTrader : `tradable` et `closable` sont `true`). **Non vérifié sur ordre réel** : ce que l'agent fait d'un ordre du cœur en `AUTONOMOUS` n'a pas encore été vu.
- **Règles en vigueur relues** (`/api/accounts/…/rules`) : `maxMode` `AUTONOMOUS`, 20 trades par jour, `configured: true`. Le bloc « comptes » de `/api/system/status` montre encore `maxMode` `OBSERVE` et 15 trades par jour avec `configured: false` : c'est le profil de base du compte, pas les règles résolues ; le plafond effectif est bien `AUTONOMOUS`.
- **Mesures live** (12:22) : spread XAUUSDm **0,24 constant** sur 251 ticks (min = médiane = p95 = max) ; ≈ 55 ticks/min ; retard de réception **négatif ≈ −3 s** (l'horloge des cotes du courtier avance d'environ 3 s sur celle du poste ; le contrat de mesure annonce une résolution de ≈ 2 s) ; ping vers le courtier 235 ms (le journal MT5 suggère un VPS : 2,44 ms). Aucune commande dans la fenêtre : latences d'ordre, rejets, fills, glissement et commissions **non mesurés**.
- Incidents passés lus : deux calages de 1 400 s et 2 430 s le 22/11 (11:07 et 12:38 UTC), pendant la journée de réinstallation ; cause non établie ici.

## Décisions
- Aucune.

## Problèmes rencontrés
- **Git Bash du poste est inutilisable** (échecs de `fork`, « Resource temporarily unavailable ») : l'outil Bash et le moniteur de l'assistant ne marchent pas ; tout a été fait en PowerShell. Sans lien avec l'application.
- Une sonde de ma part sur un mauvais chemin (`/api/health` au lieu de `/api/system/health`) a laissé un `WARNING … origin_refused` à 12:18:55 dans le journal du cœur : sans conséquence.
- Un premier compteur de ma veille comptait « 1 » pour une liste vide (artefact de `Invoke-RestMethod`) ; corrigé avant tout usage des chiffres ci-dessus.

## Prochaines actions
- [x] Veille jusqu'à la fin de la fenêtre (16:00 Paris) : **aucune proposition** (voir le bilan plus haut). À refaire sur la prochaine fenêtre de S01 : mardi 2026-11-24, `london` 08:00–11:00 Paris puis `new_york_am` 13:00–16:00 Paris. Noter alors, à la **première proposition**, l'intention, le Risk Engine, la commande et la réponse du courtier. **Le chemin d'un vrai ordre sur la démo reste non vérifié.**
- [ ] **Calages de lecture MT5 (13:22 et 15:50) : ils se sont reproduits, donc ne plus les classer comme isolés.** Pistes : tracer dans le worker la durée de chaque appel MT5 et l'appel en cours au moment du calage ; relever la charge du poste à l'instant (mémoire libre 2,1 Go sur 16 Go, Docker/WSL actifs) ; chercher dans le code le seuil d'« âge de lecture » qui ouvre l'incident et le délai d'attente d'un appel au worker ; comparer avec les deux calages de 1 400 s et 2 430 s du 22/11.
- [ ] Vérifier sur un vrai ordre ce que fait l'agent compilé `CONFIRM` d'une commande du cœur en `AUTONOMOUS` (ADR 0043) : à regarder dès la première proposition de S01.
- [ ] Relire le spread de l'or sur une séance entière (0,24 constant sur 4 minutes de ticks, seuils de S01 1,0 $ / 0,3 $ / 0,3 $ toujours posés sur une cote de dimanche) ; vérifier le décalage d'horloge de ≈ 3 s.
- [ ] À Exhorte : `git push origin main` (identifiants GitHub), `pg_dump` régulier (le dernier est celui du 22/11 12:12).
- [ ] Refontes ADR 0044 puis 0045, jeton de l'agent écrit par `mt5 prepare`, vrai `mt5 start`, pytest complet : inchangés (voir `HANDOFF.md`).

## Fichiers modifiés
- `HANDOFF.md` (bloc « État de reprise »), cette note. **Aucun code.**
