# Bilan complet du Trading OS — 3 octobre 2026

> **Demande du 2026-10-03** : analyse profonde de l'état actuel et futur du projet, recherche sur les projets similaires, puis bilan de ce qui reste, de ce qui manque, de ce qui fait défaut, et de ce qu'il faut améliorer, supprimer, optimiser, corriger, réduire, repenser, revoir, simplifier et implémenter.
>
> **Statut** : analyse en lecture seule. Aucun fichier suivi du dépôt n'a été modifié (`git status` identique avant et après), rien n'a été démarré (ni conteneur, ni MT5, ni agent). Seuls ce bilan et son annexe (`bilan-annexes-2026-10-03.md`) ont été créés ; les builds de vérification n'ont écrit que des artefacts ignorés par Git (`.next`, `__pycache__`).

**Comment lire ce document.** Le § 0 se lit en cinq minutes. Les § 1 à 6 donnent les constats et leurs preuves. Les § 7 et 8 sont les listes demandées. Les § 9 et 10 proposent une feuille de route et les décisions qui vous reviennent. L'annexe regroupe les sources, les calculs et les commandes exécutées.

**Convention de preuve.**

| Marque | Sens |
|---|---|
| **[mesuré]** | vérifié aujourd'hui, par une commande ou une lecture du code |
| **[docs]** | repris de la documentation du projet, non revérifié aujourd'hui |
| **[web]** | source externe consultée aujourd'hui (liste en annexe A) |
| **[calcul]** | résultat d'un calcul reproductible (annexe B) |
| **[jugement]** | mon avis, pas une déduction |

---

## 0. L'essentiel

### 0.1 Où on en est

Le projet a un **socle de contrôle et de mesure solide**, validé en réel pour ce qu'il observe : chaîne temps réel, verrous de risque, journal sans saisie, tracker de conformité, revue hebdomadaire, serveur MCP en lecture seule. Il a aussi une **architecture d'exécution bien pensée** : commandes idempotentes, état `UNKNOWN` de premier ordre, réconciliation, isolation des comptes, valeurs par défaut qui échouent fermées.

Mais **tout ce qui passe un ordre n'a jamais tourné**. Le seul `OrderSend` du dépôt est inatteignable par construction. Les incréments I0 à I2 sont commités mais pas déployés. Le backend et la base sont arrêtés depuis le 28 septembre. Et la stratégie à automatiser (S01) n'a jamais produit une seule proposition.

Trois incréments sur neuf (I0 à I2) sont écrits ; les six restants sont les plus lourds, et la preuve que la stratégie vaut quelque chose n'a pas commencé **[jugement]**.

### 0.2 Sept constats qui orientent le reste

**1. Ce qui manque le plus n'est pas du code, c'est de la preuve.**
S01 n'a produit aucune proposition **[docs]** : 595 évaluations et zéro `proposed` au 15/09, un entonnoir qui n'a jamais dépassé l'étape 4 sur 9, un pipeline arrêté depuis le 20/09. Sa matière première est un ensemble de contenus de formation (SCALP, Marco Trades, Riz Iqbal), et les chiffres du SCALP ne tiennent pas ensemble : 50 % de réussite en 1:3 à 1 à 4 trades par semaine donnerait +4 à +17 % par mois, pas les 2 à 4 % annoncés **[docs, analyse du 26/09]**. Et même une stratégie qui marche se démontre lentement : à +0,2 R par trade, il faut environ **390 trades** pour un test à 5 % de risque avec 80 % de puissance, soit **7,5 ans à un trade par semaine** **[calcul]**. Ce que l'autonomie peut démontrer vite, c'est la plomberie ; pas la rentabilité.

**2. Le risque dominant d'une autonomie à 0,1 % par trade est opérationnel, pas stratégique.**
Une stratégie sans aucun avantage coûte environ 1,4 % du capital par 100 trades si sa vraie réussite est de 25 %, et 3,1 % si elle est de 20 % **[calcul]**. Un défaut logiciel coûte davantage. À titre d'illustration (votre capital n'est pas connu), la barrière locale actuelle de l'agent autorise 1 lot par ordre et 2 positions : sur EURUSD avec un stop de 7 pips, deux ordres qui tombent au stop perdent environ 140 $, soit 7 % d'un compte de 2 000 $, avant que la limite quotidienne de 5 % n'agisse **[mesuré : `TradingOsAgent.mq5:70-71`]**. Le cas d'école est Knight Capital, le 1er août 2012 : 4 millions d'exécutions en 45 minutes et environ 460 M$ de perte, causés par du code mort réactivé par un drapeau réutilisé, après un déploiement manuel réussi sur 7 serveurs sur 8, sans contrôle automatique avant la soumission, sans plafond de capital agrégé relié à l'entrée des ordres et sans procédure d'incident **[web : texte de l'ordre de la SEC]**.

**3. Huit défauts concrets sont à corriger avant que le premier ordre réel ne parte** (détail § 5.2) :

| # | Défaut | Preuve |
|---|---|---|
| F01 | Le dimensionnement est faux hors XAUUSD et n'est branché nulle part | `lib/risk/sizing.ts:44-47` |
| F02 | Le Risk Engine n'existe que dans l'onglet du navigateur | `lib/realtime/signalr-client.ts:538`, `CockpitHub.cs` |
| F03 | Un retour de courtier ambigu (timeout, erreur, perte de connexion) est enregistré comme échec définitif | `TradingOsAgent.mq5:1055-1068` |
| F04 | Le paramètre `deviation` ne borne rien en exécution au marché, contrairement à son commentaire | `TradingOsAgent.mq5:1047` et documentation MQL5 |
| F05 | La barrière de volume est en lots, pas en risque ; le sens du stop n'est pas vérifié | `TradingOsAgent.mq5:846-853` |
| F06 | N'importe quel porteur du jeton du cockpit peut publier `risk.lockout.cleared` | `CockpitHub.cs:27-33` |
| F07 | Aucune garde de calendrier de marché (week-end, jours fériés, vendredi) | `lib/setup/preconditions.ts:40-43` |
| F08 | La persistance est perdante par conception, y compris pour les faits d'exécution | `PersistenceWriter.cs:42-48` |

**4. Le système ne tient pas seul.**
Les deux conteneurs sont sortis en code 255 le 28/09 à 08:44 UTC, à 15 ms d'écart **[mesuré]**, ce qui signe un arrêt de l'hôte ou de Docker Desktop plutôt qu'un plantage de chaque conteneur **[jugement]**. Leur politique de redémarrage est `no`, aucune tâche planifiée n'existe, MT5 est fermé, et la machine a redémarré ce matin à 11:51. Rien n'a signalé une panne de cinq jours. Tout démarre à la main, dans plusieurs fenêtres. Pour un système censé « fonctionner sans votre intervention », la supervision tient aujourd'hui en une ligne d'I8 : c'est le chantier le plus sous-estimé du plan.

**5. Le besoin prouvé, un mur de discipline, n'est toujours pas un mur.**
Les seules données de conformité disponibles **[docs : revue du 14-16/09]** : 9 trades, conformité de 33 %, 6 trades ouverts pendant un verrou actif. Le verrou alerte mais ne ferme rien, et il n'est calculé que dans un onglet ouvert. Les accords déjà donnés (EA-08, fermeture globale) fournissent précisément le moyen d'en faire un vrai mur. Les EA de garde pour MT5, les garde-fous des services de copie et les modèles de risque de Lean font tous la même chose au franchissement d'un seuil : fermer.

**6. Le plan contient des détours, et le projet pèse plus en documents qu'en code.**
CONFIRM (interface de validation ordre par ordre, jeton à usage unique) disparaît dès qu'AUTO existe. I3 (connexion par mot de passe) est la plus grosse surface de risque du plan pour un gain de commodité, alors que basculer de compte dans MT5 prend quelques secondes ; l'ADR 0013 le dit lui-même : hors du chemin critique. Côté documents : environ **125 000 mots** pour **27 500 lignes** de code, une lecture obligatoire de 230 Ko (environ 60 000 jetons) avant tout code, et quatre endroits qui décrivent l'état en divergeant (`Suivi.md` donne encore l'ADR 0015 comme « proposé »).

**7. Le dépôt GitHub est public.**
`github.com/exhorte/trading-operating-system` est **public**, sans licence **[mesuré : API GitHub]**, alors que la charte dit « usage strictement personnel ». Il contient 24 fichiers avec les numéros de vos deux comptes (démo Exness, FTMO), vos limites de risque, le modèle de menace local et le mot de passe de développement de la base (joignable en boucle locale seulement). Aucun identifiant d'accès n'a été trouvé dans l'historique (sept familles de motifs sur 83 révisions) : c'est un sujet de confidentialité, pas une fuite de secrets.

### 0.3 Les douze premières actions, dans l'ordre

| # | Action | Qui | Effort | Pourquoi maintenant |
|---|---|---|---|---|
| 1 | Passer le dépôt GitHub en privé | vous | 1 min | constat 7 |
| 2 | Committer les 7 fichiers en attente, pousser les 6 commits, rapatrier `01_Recherche`, `02_Plan_Projet`, `03_Suivi_Projet` dans le dépôt, planifier un dump quotidien hors du disque | moi, puis vous pour la planification | ½ j | ces documents n'existent qu'à un endroit ; un seul dump de 29 Mo, sur le même disque |
| 3 | Déployer I0-I2 (`start-live -Build`), réattacher l'agent, faire les étapes 2 à 6 du README (aucune n'envoie d'ordre réel), puis ajouter `restart: unless-stopped` | vous (déploiement), moi (compose) | 30 min | le conflit sur le port 5433 a disparu : `e-commerce-db-1` est passé sur 55432 |
| 4 | Corriger F03 à F05 dans l'agent, ajouter `OrderCheck`, et un harnais qui injecte des commandes par fichier pour tester sous le Strategy Tester | moi | 1 à 2 j | le code mort devient vivant à l'ouverture du mode ; aucun test automatique n'existe pour 1 909 lignes de MQL5 |
| 5 | Message `symbol.spec`, dimensionnement depuis les spécifications du courtier (F01), plafond de risque en monnaie dans l'agent | moi | 1 à 2 j | c'est la limite qui arrête un ordre démesuré avant qu'il parte |
| 6 | Invariants durs côté Gateway (C#), `risk.lockout.*` validé côté serveur (F06), journal d'exécution durable (F08), contrôle de compatibilité de build | moi | 1 à 2 j | « contrôle immédiatement avant la soumission », l'enseignement central de Knight |
| 7 | Garde de calendrier de marché et tests d'heure d'été et d'hiver (F07) | moi | ½ j | l'écart Paris-New York passe à 5 h du 25/10 au 01/11 |
| 8 | Mur de discipline : fermeture globale (EA-08), fermeture automatique sur violation de verrou (nouvel accord nommé), alertes `SendNotification` | moi, après votre accord | 2 à 4 j | la preuve de besoin existe (6 trades sur 9) et c'est le premier usage à faible risque du chemin d'ordre |
| 9 | Banc de rejeu « événements seulement » (ADR 0011) et oracle externe : mesurer la fréquence de déclenchement de S01 sur l'historique | moi | 1 à 2 j | sans cette fréquence, aucune planification de la preuve n'est possible |
| 10 | Capital de référence, mesure du spread du compte réel, plafond de stop, demi-heure de Francfort | vous | 15 min | quatre entrées manquantes qui bloquent le démarrage de l'autonomie |
| 11 | Allégement documentaire : rotation du journal de session, état ≤ 6 Ko, miroir `Suivi.md` généré, collision du nom T13, archives | moi | 1 j | coût de contexte à chaque session |
| 12 | Écrire le protocole de preuve avant d'armer : échelle de risque, arrêt séquentiel (SPRT), portes chiffrées | moi, vous validez | ½ j | les seuils doivent précéder les résultats |

### 0.4 Ce que je ne remets pas en cause

- **Le process avant le signal**, l'IA qui ne décide pas, les bornes des ADR 0002 et 0011.
- **Les accords nommés** pour chaque élargissement du chemin d'exécution. Ils correspondent à ce que l'industrie appelle autorisation avant déploiement et gestion du changement.
- **L'idempotence, l'état `UNKNOWN`, la réconciliation, l'isolation des comptes** et les défauts qui échouent fermés.
- **La séparation de l'observateur en lecture seule et de l'agent.** Elle fournit une source indépendante de réconciliation, l'équivalent d'un « drop copy » en finance de marché.
- **L'habitude de vérifier contre le réel.** C'est elle qui a trouvé le BOM, le bug de cadrage de l'agent, la gate calendrier morte, le relevé de spread du samedi.

---

## 1. Périmètre, méthode et limites

**Lu** : la charte, `state.md`, les ADR 0001 à 0015, le journal de session (les entrées récentes en détail), la feuille de route, le backlog, le catalogue, l'audit du 3 septembre, l'étude du 25/09 en entier, l'analyse des règles du 26/09, les fiches S01, EA-02, EA-05, et le code critique : `sizing.ts`, `policy.ts`, `real.ts`, `evaluate.ts`, `CockpitHub.cs`, `PersistenceWriter.cs`, l'agent MQL5 (`ExecuteOrder`, validation, hello), le worker S01, `docker-compose.yml`, `start-live.ps1`.

**Exécuté** (annexe C) : `vitest`, `tsc`, `eslint`, `next build`, `dotnet test`, `unittest`, `py_compile` ; état de Docker, des processus, de l'hôte ; API GitHub ; recherche de secrets dans l'historique ; recherche web.

**Non vérifié, et pourquoi** :
- **La base est arrêtée** : aucune requête SQL n'a été faite. Les chiffres de S01, de conformité et de volumétrie sont ceux de la documentation. Je ne redémarre pas de conteneur sans votre feu vert (étude du 25/09, § 6).
- **MT5 est fermé** : pas de journal d'experts à lire, pas de mesure de spread du jour.
- **Le compte réel n'a jamais été observé** par le projet. Son type, son capital et ses spreads sont inconnus.
- **MetaEditor n'a pas été lancé** : la compilation écrirait un `.ex5` dans le dossier du terminal, que vous maîtrisez.
- **La recherche web** n'est pas exhaustive. Les sources faibles sont signalées en annexe A.

---

## 2. État actuel, mesuré aujourd'hui

### 2.1 Taille et rythme

| Mesure | Valeur | Origine |
|---|---|---|
| Code source hors tests | **27 473 lignes** : TypeScript 18 538, C# 4 858, MQL5 1 909, Python 1 553, SQL 306, PowerShell 309 | [mesuré] |
| Tests | **6 186 lignes** (22 % du code) : TypeScript 3 988, C# 1 770, Python 428 | [mesuré] |
| Documentation | **≈ 125 000 mots** : `context/` 89 843 (84 fichiers, 652 Ko), `02_Plan_Projet` 22 866, `01_Recherche` 8 872, `03_Suivi_Projet` 3 050 | [mesuré] |
| Historique | 44 commits sur 10 jours actifs (05/09 → 26/09), 83 révisions, ≈ 62 800 lignes ajoutées | [mesuré] |
| Plus gros fichier | `TradingOsAgent.mq5`, 1 458 lignes : le composant le plus critique et le moins testé | [mesuré] |
| Lecture obligatoire d'une session (`CLAUDE.md`) | ≈ 230 Ko, soit 55 000 à 65 000 jetons, avant le code | [mesuré] |

### 2.2 Gates exécutées aujourd'hui

| Gate | Résultat |
|---|---|
| `vitest run` | **332 / 332**, 51 fichiers, 20 s |
| `tsc --noEmit` | sortie 0 |
| `eslint` | aucune sortie |
| `next build` | réussi (14 entrées de routes, dont `/api/cockpit-token` et `_not-found`) |
| `dotnet test` | **116 / 116**, avec une réserve : le seul test d'intégration contre la base **sort sans rien vérifier** quand la base est arrêtée (`AuditRepositoryIntegrationTests.cs:37`), ce qui est le cas aujourd'hui |
| `unittest` (observateur) | 34 / 34 |
| `py_compile` | réussi |
| Compilation MQL5 (MetaEditor) | non exécutée (voir § 1) |
| Tests de bout en bout, tests de composants UI, tests de l'agent MQL5 | **n'existent pas** |

Les gates sont vertes, mais elles ne couvrent pas ce qui est le plus risqué : l'agent qui détient le seul `OrderSend`, les 11 classes C# qui portent du SQL (une seule a un test contre une vraie base), et l'interface.

### 2.3 État d'exécution

| Élément | État | Preuve |
|---|---|---|
| `tradingos-timescaledb`, `tradingos-backend` | **arrêtés** depuis 2026-09-28 08:44:19 UTC, code 255, `restart=no` | [mesuré : `docker inspect`] |
| `docker-compose.yml` | aucune clé `restart` | [mesuré] |
| `e-commerce-db-1` | en marche sur `127.0.0.1:55432` : **le conflit sur 5433 n'existe plus** | [mesuré : `docker ps`] |
| MT5 (`terminal64`) | fermé | [mesuré] |
| Observateur, exportateur, worker S01 | aucun processus | [mesuré] |
| Tâches planifiées liées au projet | aucune | [mesuré] |
| Dernier démarrage de la machine | 2026-10-03 à 11:51 | [mesuré] |
| Heures actives de Windows Update | 08:00 → 17:00 (heure de Paris) | [mesuré] |
| Fuseau de la machine | Paris, UTC+2 | [mesuré] |
| Smart App Control | **désactivé** (valeur 0) ; Defender actif, signatures du jour | [mesuré] |
| `.env` | contient `FRED_API_KEY` (renseignée) ; **aucun des trois jetons d'I0/I1** : `start-live -Build` n'a pas été lancé | [mesuré, noms seulement] |
| Dernier code déployé | celui du 25/09 (Gateway corrigé : BOM, registre d'agents, rapports). **I0** (jetons, Origin), **I1** (agent 1.10) et **I2** ne sont pas déployés | [docs] |

### 2.4 Dépôt, sauvegardes, confidentialité

| Sujet | État |
|---|---|
| Git | `main` en avance de **6 commits** sur `origin/main` ; **7 fichiers modifiés ou non suivis** (ADR 0015, symbols-broker, fiche S01, journal, état, `spread_history.py`) |
| Dossiers de pilotage | `01_Recherche`, `02_Plan_Projet`, `03_Suivi_Projet` sont **hors de tout dépôt** : l'étude du 25/09, l'analyse du 26/09 et ce bilan n'existent qu'en un exemplaire |
| Sauvegarde | un seul dump (28,9 Mo, 2026-09-25) sur le même disque ; volume de la base à 388 Mo au 25/09 [docs] ; aucune sauvegarde planifiée |
| GitHub | dépôt **public**, 0 étoile, sans licence ; dernier envoi le 25/09 à 22:10 UTC |
| Numéros de compte | présents dans 24 fichiers suivis (14 hors tests) |
| Secrets dans l'historique | aucun trouvé (7 familles de motifs, 83 révisions) |

---

## 3. Niveau de preuve par brique

Cette grille répond à la question « qu'est-ce qui existe vraiment ? ». Elle sépare ce qui est **écrit et testé**, ce qui est **vérifié contre le réel**, et ce qui n'a **jamais été exercé**.

| Brique | Écrit et testé | Vérifié en réel | Jamais exercé, ou à faire |
|---|---|---|---|
| Chaîne temps réel en lecture (observateur → Gateway → cockpit) | oui | oui | l'observateur a calé une fois (28/07), cause non traitée |
| Persistance et audit | oui | oui | perte d'un bloc d'événements lors d'une panne de base (24/09) |
| Risk Engine : gates, verrous T02a | oui | kill switch et gate de perte quotidienne déclenchés (15/09) | pause de 30 min après deux pertes (T02b) **jamais déclenchée** ; alerte de violation côté Gateway jamais exercée |
| Journal, conformité, revue hebdomadaire, MCP | oui | oui (18/09) | — |
| Captures de trade (T05) | oui | oui (15/09) | — |
| Détecteur S01 | oui (11 fichiers de tests) | tourne depuis le 18/09 | **étapes 5 à 9 jamais atteintes** ; seuils « posés » jamais exercés ; **aucun recoupement indépendant** (l'oracle recommandé par l'audit du 03/09 n'a jamais été exécuté) |
| Protocole d'exécution, idempotence, `UNKNOWN` | oui | en SIMULATED seulement | jamais avec un ordre réel |
| Agent MQL5 : connexion, battements | oui | étape 1 du README passée (24/09) | étapes 2 à 6 non faites ; I1 non déployé |
| `OrderSend` | écrit, **0 test** | **jamais** | chemin mort par construction (`g_mode` constante) |
| Réconciliation (EA-06) | oui (lecture du code) | scan des positions externes en réel | résolution d'`UNKNOWN` sans trafic |
| Sécurité locale (I0) | oui, instance isolée | non déployée | — |
| Dimensionnement | écrit, testé | — | **faux hors XAUUSD**, non branché à un ordre |
| Armement, fermeture globale, connexion in-app, Risk Engine serveur, sorties de S01, boucle autonome | **non écrits** | — | I3 à I8 |

**Lecture [jugement]** : le projet a construit en profondeur la couche qui observe et la couche qui protège contre soi-même. La couche qui agit n'a pas encore de preuve. C'est exactement l'état qu'on attend à ce stade, à condition de ne pas le confondre avec un état avancé.

---

## 4. L'état futur tel que planifié, et ce qu'il donnerait

### 4.1 Architecture visée si I0 à I8 sont livrés tels quels

```
                 Hôte Windows                                   Docker Desktop
 ┌────────────────────────────────────────┐          ┌──────────────────────────────────┐
 │ MT5 + Agent EA (MQL5)  ──TCP 9765────────────────► │ Gateway .NET  ──► TimescaleDB     │
 │ Observateur Python (WS 8765) ────────────────────► │      ▲  SignalR                  │
 │ Exportateur Python ─► fichiers JSONL               │      │                           │
 │ Worker S01 (Node, sonde toutes les 60 s) ─► DB     └──────┼───────────────────────────┘
 │ Superviseur Python (I3, connexion/démarrage)              │
 │ Risk Engine serveur (I6, lieu à définir)                  ▼
 │ Boucle autonome (I8, lieu à définir)            Cockpit Next.js (onglet navigateur)
 └────────────────────────────────────────┘          └─ Risk Engine TypeScript (aujourd'hui, dans l'onglet)
```

Dix composants, quatre langages (TypeScript, C#, Python, MQL5), aucun superviseur de processus, tout démarré à la main.

### 4.2 Ce que cette trajectoire donnerait

| Dimension | Projection |
|---|---|
| Effort restant | I3 à I8 sont chacun de taille L à XL ; à la cadence observée (I0 à I2 en environ une nuit de sessions assistées), **2 à 4 semaines de sessions**, plus les gestes que vous seul pouvez faire et les attentes réelles (séances de killzone) [jugement] |
| Chemin critique | pas le code : **les observations de S01**. Tant que le pipeline n'a pas tourné sous supervision pendant un nombre suffisant de séances, rien ne dit que l'autonomie enverra un seul ordre |
| Fréquence attendue | la source de S01 parle de 1 à 4 trades par semaine ; S01 est plus filtrant que sa source (biais, sweep, déplacement, porte de coût, ratio ≥ 3 net, un seul symbole) [jugement] |
| Horizon de preuve | 50 trades demandent 3 à 12 mois à cette fréquence ; confirmer un avantage modeste en demande plusieurs années (annexe B) |
| Coût de l'expérience | sans aucun avantage, ≈ 1,4 à 3 % du capital par 100 trades à 0,1 % de risque [calcul] |
| Coût d'exploitation | élevé : dix composants à démarrer, surveiller, mettre à jour ; le journal de session en témoigne (processus survivants et fantômes, conteneurs sortis en 255, quatre workers concurrents le 18/09) |
| KPI du cockpit | le taux de conformité perd son sens quand la machine exécute ; il faut de nouveaux indicateurs (§ 5.9) |

### 4.3 Trois incohérences internes du plan

1. **Redémarrage « toujours désarmé » contre autonomie « sans intervention ».** L'ADR 0014 dit qu'un Gateway redémarré revient désarmé, et que l'agent se désarme après 30 s sans bail. Or les redémarrages sont la norme ici (20/09, 28/09, 03/10). Si rien ne change, l'autonomie s'arrêtera au premier redémarrage et attendra un clic humain. C'est une décision à prendre explicitement : armement quotidien en début de séance, ou reprise automatique sous conditions (§ 10, D4).
2. **La porte de sortie d'EA-02 contre l'ADR 0015.** L'ADR 0011 fait reposer la validation de S01 sur le « taux d'accord machine/humain » en OBSERVE. Mais l'ADR 0015 autorise l'autonomie sans cette porte, et la pratique manuelle documentée (allers-retours de moins d'une minute, souvent sans stop **[docs : étude du 25/09]**) ne ressemble pas à S01. Le taux d'accord n'a donc plus de référent humain : S01 est une pratique visée, pas une pratique observée. Aucune porte chiffrée ne remplace aujourd'hui celle d'EA-02.
3. **Le numéro T13 désigne deux choses.** Le backlog et la feuille de route l'attribuent au « simulateur de règles pré-trade » ; l'ADR 0013 et l'étude en font la fiche « superviseur et formulaire de connexion ».

---

## 5. Analyse par domaine

### 5.1 Produit et stratégie

**Le produit a pris quatre formes en trois mois, donc trois pivots** : recherche d'edge (juillet), process avant signal (pivot du 04/09), exécution jusqu'à CONFIRM (ADR 0010, 11/09), autonomie (ADR 0015, 26/09). Chaque changement est documenté et nommé, ce qui est sain. Mais il en résulte **deux produits dans un seul dépôt** **[jugement]** :

| | Produit A : mur de discipline | Produit B : exécutant autonome de S01 |
|---|---|---|
| Besoin | prouvé : 6 trades sur 9 ouverts sous verrou actif [docs] | affirmé par vous le 25/09 ; aucune donnée |
| Risque de construction | faible (fermer réduit le risque) | élevé (ouvrir engage du capital) |
| État | alerte et accusé, pas de mur | chemin d'ordre mort par construction |
| Preuve de valeur | immédiate (violations évitées) | lente (années, voir ci-dessous) |

L'ordre de construction de la dernière semaine a servi B. La donnée dont on dispose parle de A. Le retrait de T01 et de T04 le 14/09 va dans le même sens : une friction demandée à l'humain ne tient pas, ce qui n'a que deux issues, **forcer** (fermer automatiquement) ou **automatiser** (ADR 0015). Les deux ont besoin du chemin d'ordre ; la première est de loin la moins risquée à ouvrir en premier.

**S01 n'est pas encore une stratégie testée, c'est un plan écrit.**

- Aucune proposition, jamais. Les trois défauts de câblage qui l'expliquaient ont été corrigés le 18/09 ; depuis, l'entonnoir a été observé sur deux killzones (Londres : étape 4 ; NY AM : 356 évaluations bloquées à l'étape 2) puis le pipeline s'est arrêté le 20/09 **[docs]**. L'échantillon est trop petit pour conclure quoi que ce soit, dans un sens ou dans l'autre.
- Les seuils sont « posés, pas dérivés » (`scripts/run-setup-detection.ts:46-54`) : swings sur 2 bougies de chaque côté, tolérance d'égalité de 3 pips, FVG minimal d'1 pip, corps ≥ 1,5 × ATR, tampon de stop d'1 pip, ratio ≥ 3, et le seuil de coût (0,25 du stop) posé ailleurs. Aucun n'a jamais été exercé au-delà de l'étape 4.
- La décision d'un refus à l'étape 2 n'a **jamais été recalculée de façon indépendante** (aveu de `state.md`). L'oracle externe proposé par l'audit du 03/09 n'a jamais été exécuté.
- La source est du contenu de formation. Ce que la littérature consultée permet de dire **[web]** : le mécanisme invoqué par la logique de « sweep » (des ordres stop regroupés autour des niveaux) est documenté par Osler à partir d'ordres réels d'une banque de change ; mais les règles techniques simples en change ont vu leurs rendements disparaître au début des années 1990 (Neely, Weller et Ulrich) ; et je n'ai trouvé **aucune étude évaluée par les pairs** qui valide ICT/SMC comme méthode rentable (la seule source qui le dit explicitement est une bibliothèque d'indicateurs, donc une source faible). L'ADR 0002 est cohérent avec cela : l'a priori est « pas d'avantage tant que non démontré ».
- Le contexte statistique pour un trader particulier est sévère : 74 à 89 % des comptes CFD de détail perdent de l'argent d'après l'avertissement standardisé de l'ESMA ; en France, l'AMF a mesuré 89 % de clients perdants sur 2009-2012 (perte moyenne de 10 900 €) ; au Brésil, 97 % de ceux qui ont persisté plus de 300 jours en day trading de contrats à terme ont perdu **[web]**. Ce n'est pas un argument contre le projet, c'est la raison pour laquelle le cadrage « mesure honnête, aucune promesse de performance » est le bon.

**Ce que l'autonomie peut et ne peut pas démontrer** (tableau complet en annexe B) :

| Vraie réussite (gain 2,45 R, perte 1 R) | Espérance par trade | Trades pour confirmer (5 %, puissance 80 %) | À 1 trade/semaine | Arrêt séquentiel : P(conclure « avantage ») |
|---|---|---|---|---|
| 29 % (équilibre après coûts) | 0 R | — | — | 8 % |
| 35 % | +0,21 R | ≈ 390 | 7,5 ans | 37 % |
| 40 % | +0,38 R | ≈ 120 | 2,4 ans | 71 % |
| 45 % | +0,55 R | ≈ 60 | 1,1 an | 91 % |
| 50 % (valeur annoncée par la source) | +0,73 R | ≈ 35 | 8 mois | 98 % |

Conséquences **[calcul]** :

1. On détectera vite un avantage **fort** (réussite ≥ 45 %), jamais un avantage modeste. Ne pas détecter ne prouve pas l'absence d'avantage.
2. La règle « revue à 50 trades, moins de 20 gagnants = autonomie coupée » arrête à tort une stratégie profitable : à 40 % de réussite (+0,38 R par trade) elle l'arrête 45 % du temps ; à 35 %, 73 %. Comme **revue** (vous décidez après), c'est acceptable ; comme coupure automatique, c'est un tirage à pile ou face pour toute stratégie réellement bonne mais modeste.
3. Un **arrêt séquentiel (SPRT)** donne des garanties d'erreur explicites et décide en 20 à 50 trades en moyenne. Il ne choisit aucun paramètre : il est compatible avec l'ADR 0002 (il arrête, il n'optimise pas).
4. Le **coût de l'expérience** est borné : 1,4 % à 3,1 % du capital par 100 trades sans avantage (réussite réelle de 25 % à 20 %), 4 % à 9 % par 300 trades. C'est ce qui rend votre décision d'aller au réel raisonnable **sur le plan de la stratégie**. Elle ne l'est que si les défauts de la plomberie (§ 5.2) sont corrigés, parce que ce sont eux qui peuvent coûter davantage.

**Recommandation** : traiter l'autonomie comme **deux validations distinctes**, avec leurs portes écrites avant tout résultat : (1) la **plomberie** (zéro doublon, zéro `UNKNOWN` non résolu, stop et cible chez le courtier sur 100 % des ordres, risque réalisé à ±10 % du risque affiché, glissement mesuré), qui peut être démontrée en quelques dizaines d'ordres à lot minimum ; (2) la **stratégie**, qui ne sera jamais démontrée, seulement surveillée par un arrêt séquentiel. Voir § 9.

### 5.2 Exécution et contrôle du risque : les défauts

Gravité : **P0** = avant le premier ordre réel ; **P1** = avant l'autonomie ; **P2** = à planifier.

| ID | Gravité | Constat | Preuve | Correctif | Effort |
|---|---|---|---|---|---|
| **F01** | P0 | **Le dimensionnement est faux et débranché.** Le facteur de l'or est codé en dur (1,00 de mouvement sur 1 lot = 100 $) et un plancher à 0,01 lot peut dépasser le budget. Pour EURUSD, 10 000 $, 1 %, stop de 5 pips : 2 000 lots au lieu de 2. En plus, le `hello` de l'agent ne publie ni valeur du tick, ni taille du tick, ni taille du contrat, et seulement pour le premier symbole autorisé | `lib/risk/sizing.ts:44-47` ; `TradingOsAgent.mq5:657-662` | message `symbol.spec` par symbole ; taille = risque en monnaie ÷ (distance ÷ taille du tick × valeur du tick), arrondie vers le bas au pas, refus sous le minimum ; coûts compris (décision du 26/09) ; tests EURUSD, or, devises de compte autres que l'USD, propriété « volume × stop × valeur du tick ≤ budget » | M |
| **F02** | P0 | **Le Risk Engine n'existe que dans le navigateur.** `evaluateRiskState` n'est appelé que par le client SignalR ; `SubmitCommand` ne contrôle ni approbation de risque, ni verrou ; les verrous (`risk.lockout.enabled`) sont publiés par le client, donc **absents si aucun onglet n'est ouvert** | `signalr-client.ts:538` ; `CockpitHub.cs:27-33, 87-125` | un service de décision serveur qui réutilise `lib/risk`, plus des invariants durs et simples en C# dans le Gateway (symboles, volume, positions, ordres/jour, verrou actif lu en base, échec fermé si la base est indisponible), avec des vecteurs de test communs | L |
| **F03** | P0 | **Les retours ambigus du courtier sont classés en échec définitif.** Tout ce qui n'est pas `DONE` ou `DONE_PARTIAL` est écrit `FAILED` avec le commentaire « résultat définitif, rien n'est ouvert ». Or la documentation MQL5 donne `10011` (erreur de traitement), `10012` (annulé par délai) et `10031` (pas de connexion) : l'ordre peut avoir été exécuté. Conséquence : une position réelle enregistrée comme échec, hors de la réconciliation d'`UNKNOWN` | `TradingOsAgent.mq5:1055-1068` | trois classes : rejet certain, exécution certaine, **ambigu** ; l'ambigu reste `UNKNOWN` et déclenche une réconciliation immédiate ; tests par injection de retours | S |
| **F04** | P0 | **`deviation` ne borne rien ici.** Le commentaire de l'entrée l'appelle « une borne du remplissage ». La documentation MQL5 ne le liste parmi les champs requis que pour les modes Instant et Request ; Exness exécute au marché [docs : mesure du 26/09]. Le glissement à l'entrée comme à la sortie sur stop n'a donc aucune borne | `TradingOsAgent.mq5:74, 1047` ; MQL5 `MqlTradeRequest` | retirer la promesse ; mesurer le glissement de chaque remplissage (prix rempli contre cotation à l'envoi) et l'ajouter au coût ; vérifier après remplissage le risque réalisé contre le risque approuvé, avec alerte au-delà d'une tolérance | S |
| **F05** | P0 | **La barrière de volume est en lots, pas en risque.** L'agent refuse un volume > 1,0 lot et un stop absent, c'est tout : ni le sens du stop (sous le prix pour un achat), ni sa distance, ni l'argent en jeu, ni `OrderCheck`. 1 lot ≈ 0,1 % d'un compte de 40 000 $ à 4 pips | `TradingOsAgent.mq5:846-853, 70-71` | l'agent recalcule volume × distance × valeur du tick et refuse au-delà d'un plafond en % de l'équité (valeur de l'utilisateur) ; contrôle du sens et d'une distance maximale ; `OrderCheck` avant `OrderSend` ; plafond de volume dérivé du capital | S |
| **F06** | P0 | **`risk.lockout.cleared` et `…acknowledged` sont publiables par tout client du hub** qui présente le jeton et l'Origin. I0 a fermé la porte aux pages web et au réseau, pas à une logique : un bug ou un second client peut lever un verrou | `CockpitHub.cs:27-33` | retirer ces types de la liste blanche ; méthode dédiée validée côté serveur (accusé obligatoire, jamais de raccourci d'une pause T02b) | S |
| **F07** | P0 | **Aucune garde de calendrier de marché.** `isInKillzone` n'examine que l'heure de New York : le samedi entre 02:00 et 05:00 compte comme killzone. Rien sur les jours fériés, les clôtures anticipées, le vendredi soir, la fraîcheur du tick. Votre propre relevé du samedi 12/09 (3 684 lignes, une seule cotation) montre le danger. Les tests d'heure ne couvrent que l'été | `lib/setup/preconditions.ts:40-43` ; `preconditions.test.ts:10, 35` | garde de marché ouvert à partir des sessions du courtier (`SymbolInfoSessionTrade`), jour de semaine, fraîcheur du tick, liste de jours fériés ; tests d'hiver et de transition (l'écart Paris-New York passe à 5 h du 25/10 au 01/11) | S |
| **F08** | P0 | **La persistance perd des événements par conception**, y compris des faits d'exécution : file bornée à 10 000, `DropWrite`, compteur. Lors de la panne de base du 24/09, 1 362 événements ont été perdus [docs]. Acceptable pour de la télémétrie, pas pour des ordres | `PersistenceWriter.cs:42-48` | « boîte d'envoi » : commandes, accusés, rapports et réconciliations écrits durablement (base en synchrone, ou fichier append-only) avant de poursuivre ; la télémétrie reste perdante ; alerte si `dropped > 0` | M |
| **F09** | P1 | **Aucune gestion de sortie.** Le régime hybride de S01 (partiel de 50 %, break-even après partiel, solde vers la liquidité externe, tout fermé avant 12:00 New York) exige un contrôle logiciel continu. Si le Gateway ou la machine tombe après une entrée, il ne reste que le stop (et la cible si elle a été envoyée) chez le courtier | fiche S01 ; étude § 1.4 | **plan dans la commande** : l'ordre porte un plan précalculé (stop, cibles, règle de break-even, heure de sortie forcée) que l'agent exécute sans décision et persiste ; variante « S01 allégée » (cible unique + heure de sortie) pour le rodage, à décider car elle modifie S01 | L |
| **F10** | P1 | **Le décalage de versions n'est pas contrôlé.** Une compilation sans recharger l'agent le laisse tourner sur l'ancien code (constaté le 24/09) ; un `.ex5` périmé traînait le 25/09. L'agent publie son identifiant de build, mais le Gateway ne l'impose pas. C'est le mode de défaillance de Knight (code ancien sur un serveur sur huit) | README de l'agent ; étude § 1 | le Gateway refuse d'armer si le build annoncé ≠ le build attendu ; `start-live` supprime les binaires périmés ; liste de contrôle de déploiement | S |
| **F11** | P1 | **Un EA tiers et une DLL tierce cohabitent dans le terminal** (`Ultimate_ICT_Gold_Scalper_v4.0`, qui trade ; `FigaroWidgetProxy64.dll`, imports DLL autorisés). Le bouton Algo Trading arme tous les EA | étude § 1.3 [docs, non revérifié : MT5 fermé] | vous le retirez ; le pré-vol d'I4 bloque l'armement tant qu'un EA étranger est attaché | S |
| **F12** | P1 | **Les tests d'intégration SQL sont creux.** 11 classes portent du SQL ; une seule a un test, et il passe en ne faisant rien quand la base est arrêtée | `AuditRepositoryIntegrationTests.cs:37` | variable d'environnement « base obligatoire » qui fait échouer, profil compose de test, tests des dépôts de risque et de journal contre une vraie base | M |
| **F13** | P1 | **Les valeurs du code ne sont pas vos décisions.** Politique « compte réel » : 1 % de risque, 6 trades, 3 pertes consécutives, spread de 40 points (échelle or). Vos décisions : 0,1 %, 4 trades, 2 positions, pas de plafond de spread, 2 pertes de suite = fin de journée. `EXNESS_REFERENCE_BALANCE` vaut `null` : le plancher de 10 % glisse. Le repli `defaultRiskPolicy` s'applique en silence quand le registre est vide | `lib/accounts/real.ts:20-24, 53` ; `policy.ts` | profil de compte complet avec tests ; l'autonomie refuse de démarrer sans lui (déjà dans l'ADR 0015) | M |

Deux points de lecture sur ce tableau :

- **F01, F02, F05 et F08 sont la même famille**, celle que le texte de l'ordre de la SEC reproche à Knight : pas de contrôle automatique immédiatement avant la soumission, pas de plafond agrégé relié à l'entrée des ordres, une supervision humaine seule, une absence de procédure d'incident **[web]**. Aucun de ces contrôles ne dépend de la stratégie, ce sont eux qui bornent la pire perte.
- **F03 et F04 sont des affirmations du code que la documentation officielle contredit.** Elles sont dans un chemin mort aujourd'hui ; elles deviennent actives à l'ouverture du mode. C'est le bon moment pour les trouver, et la raison de tester ce chemin dans le Strategy Tester avant tout ordre (§ 5.5).

### 5.3 Fiabilité opérationnelle

| Constat | Preuve | Conséquence |
|---|---|---|
| Dix composants démarrés à la main, dans des fenêtres séparées | `start-live.ps1` | une panne d'un seul passe inaperçue |
| Conteneurs arrêtés par un arrêt d'hôte, aucun redémarrage, aucune tâche planifiée | § 2.3 | le système est resté éteint cinq jours sans que rien ne le signale |
| `restart: no` justifié par la collision sur le port 5433 | compose, journal du 23/09 | cette raison n'existe plus : `e-commerce-db-1` est sur 55432 |
| Heures actives de Windows Update 08:00-17:00 (Paris) | § 2.3 | la sortie forcée de S01 (avant 12:00 New York) tombe à 17:55 heure de Paris, après la fin des heures actives |
| Aucune alerte, aucun chien de garde | backlog T14 non priorisé | Knight a reçu 97 courriels d'erreur avant l'ouverture, non conçus comme alertes, donc non lus [web] |
| Cockpit lancé avec `next dev` | `start-live.ps1` | hydratation de 30 s et plus quand la machine est chargée [docs] |
| Observateur : un décrochage non traité (28/07) ; sonde de 60 s du worker ; exportateur et worker sans supervision | state.md | échantillon de séances perdu en silence |
| Sauvegarde : un dump, même disque ; volume à 388 Mo | § 2.4 | un disque défaillant emporte base, journal et plans |

**Recommandations** :

1. Politique `unless-stopped` pour la base et le backend (maintenant que le port est libre) et démarrage automatique de Docker Desktop à l'ouverture de session.
2. Une tâche planifiée à l'ouverture de session qui relance MT5 (le profil enregistré devrait recharger l'agent, **à vérifier** : le comportement de l'option « désactiver le trading automatique au changement de compte » n'est pas documenté ici), l'observateur et le contrôle de santé ; à tester par un redémarrage forcé.
3. **Alertes sur un canal indépendant de la pile** : l'agent peut envoyer des notifications push par `SendNotification` (2 appels par seconde et 10 par minute au plus, 255 caractères, identifiant MetaQuotes requis, inopérant dans le testeur **[web]**) pour : halte, silence du Gateway, `UNKNOWN` non résolu, ordre échoué, perte du jour. Un contrôle côté hôte, chaque minute, poussant vers un second canal (ntfy ou Telegram) pour : `/health` en erreur, `event_at` qui n'avance plus, conteneur arrêté.
4. Élargir les heures actives de Windows Update (07:00-19:00, 18 h au maximum) ou reporter les mises à jour pendant la phase de rodage.
5. Sauvegarde quotidienne `pg_dump` vers un second support, restauration testée une fois.
6. Cockpit en `next build` / `next start` pour l'usage réel.
7. Question d'hébergement (§ 10, D5) : un PC personnel est le point de défaillance unique d'un système censé tourner de 08:00 à 18:00 heure de Paris.

### 5.4 Sécurité et confidentialité

**Solide pour son modèle de menace, mais non déployé.** I0 (jeton et Origin sur chaque requête du hub et chaque écriture, WebSockets seuls, `AllowedHosts` en boucle locale, cockpit lié à `127.0.0.1`, jeton masqué dans les journaux) est vérifié sur une instance isolée et couvert par des tests de refus **[docs]**. Tant que `start-live -Build` n'a pas tourné, `.env` ne contient aucun des trois jetons : tout ce qui est gardé refuse tout (échec fermé, comme voulu).

| Point | Constat | Action |
|---|---|---|
| Dépôt public | numéros de compte dans 24 fichiers, limites de risque, modèle de menace, mot de passe de développement de la base | passer en privé ; remplacer les numéros par des repères dans les fichiers suivis ; l'historique les conserve, ce qui n'a plus d'importance une fois le dépôt privé |
| Mot de passe de la base `tradingos_dev` dans `docker-compose.yml`, `Program.cs`, les tests | joignable en boucle locale seulement, mais lisible par tout processus de l'hôte | générer un secret dans `.env` ; garder la valeur actuelle comme repli de test |
| Smart App Control désactivé depuis le 23/09 | ne peut pas être réactivé sans réinitialiser Windows ; Defender reste actif | garder Docker pour construire et tester ; ne rien exécuter d'inconnu sur cette machine |
| Jeton de l'agent dans `MQL5\Files` | lisible par tout programme MQL5 du terminal (limite déjà documentée) | cohérent avec l'EA tiers du point F11 : le retirer |
| I3 (connexion par mot de passe) | l'étude classe elle-même ses vecteurs de fuite en « critique » ; c'est la plus grande surface ajoutée par le plan, pour une commodité | voir § 8 (Supprimer) |
| Règles de prop firm | FTMO autorise les EA mais interdit plus de 2 000 requêtes serveur par jour, les logiciels ou IA donnant un avantage indu, les positions opposées entre comptes et l'accès par un tiers **[web]** | le compte FTMO est échoué ; le code propre à FTMO représente 964 lignes ; le geler |

### 5.5 Qualité et tests

**Forces** : 332 tests TypeScript sur un domaine pur, un invariant de non-anticipation, des tests de garde et de mappage côté C#, 34 tests de l'observateur, et des gates qui se relancent à chaque changement.

**Lacunes** :

1. **L'agent MQL5 n'a aucun test automatique** (1 909 lignes, dont l'unique `OrderSend`). La seule vérification est la compilation et des essais à la main. `SocketCreate` est signalé comme inopérant dans le Strategy Tester (erreur 4014, d'après des retours du forum MQL5 ; la documentation officielle ne le dit pas, à confirmer). Conséquence de conception : séparer la **source des commandes** (socket ou fichier) du **cœur d'exécution**, pour pouvoir injecter des commandes par fichier et exercer `ExecuteOrder`, la fermeture, les retours ambigus et le mode hedging/netting dans un environnement simulé. Un banc de test de plomberie n'est pas un backtester d'edge : il ne calcule aucun résultat de stratégie.
2. **Les contrats TypeScript et C# sont synchronisés à la main**, sans vecteurs communs (aucun dossier de fixtures dans le dépôt). L'ADR 0004 dit « le TypeScript fait foi, le C# suit ».
3. **Aucun test de bout en bout, aucun test de composant**. Le mode mock vérifie le rendu, pas le câblage (la leçon du 17/09 sur `connectionGate`).
4. **Pas d'oracle externe** pour `lib/analysis` et `lib/setup`, ni de rejeu qui recalcule le refus à l'étape 2.
5. **Pas d'intégration continue** : les gates se lancent à la main. Un script unique `gates` suffit pour commencer.

### 5.6 Données et pipeline de détection

- **Deux chemins de bougies** : le flux de l'observateur (un seul symbole, en M15) et l'exportateur Python qui écrit des fichiers JSONL relus toutes les 60 s par le worker TypeScript (`run-setup-detection.ts:36`). Le journal du 18/09 raconte les conséquences : un dossier mal pointé, un instantané figé, quatre workers concurrents.
- **Latence** : la décision arrive jusqu'à une minute après la clôture de la bougie M1 qui la déclenche, plus l'intervalle d'export.
- **Recommandation** : l'observateur (34 tests, aujourd'hui) diffuse les **clôtures de bougies M1** des symboles configurés vers le Gateway, qui les écrit en base ; le service de décision réagit à la clôture. L'exportateur, les fichiers JSONL et la sonde disparaissent.
- **Rétention** : l'hypertable `ticks` n'a ni compression ni rétention, et `envelopes` croît sans borne (faits immuables, ADR 0009). À régler avant l'autonomie, qui ajoute des battements de cœur de jour en jour.
- **Spread** : 0,8 pip en démo sur 20 jours, identique dans toutes les minutes de killzone (flux de démo à spread fixe). Un test indépendant de mi-2025 relève environ 0,9 pip sur EURUSD en compte Standard Exness **[web, source faible]**, ce qui recoupe votre mesure ; mais seule la mesure sur votre compte réel compte.
- **Banc de rejeu** (ADR 0011) : jamais construit. Il répondrait, sur l'historique du courtier, à « combien de fois et à quelle étape S01 se déclenche-t-il par semaine », sans aucune métrique de performance. C'est la donnée qui manque pour planifier la preuve.

### 5.7 Documentation et gouvernance

**Forces** : des ADR courts, une fiche par outil avec un journal, des accords nommés, et surtout des corrections affichées (la vérification du 12/09 déclarée puis invalidée, le relevé du samedi).

**Coûts** :

| Constat | Mesure |
|---|---|
| Volume | 125 000 mots pour 27 500 lignes de code ; `context/` seul : 652 Ko |
| Lecture imposée par `CLAUDE.md` | ≈ 230 Ko avant de toucher au code (journal de session 105 Ko, ADR 49 Ko, état 25 Ko, une fiche 39 Ko) |
| Quatre « états » qui divergent | `state.md`, `Suivi.md`, la section de suivi de l'étude, l'index de mémoire de Claude. Exemple : `Suivi.md` (25/09) donne encore l'ADR 0015 « proposé » et les accords « I3 à I6 » ; `state.md` cite « vitest 210/210 » dans un paragraphe ancien (332 aujourd'hui) et accumule du récit, contre la règle de l'ADR 0008 (« instantané seulement ») |
| Doublons | `backlog.md` et `catalogue.md` décrivent les mêmes outils ; `01_Recherche/EA_implementation.md` (1 916 lignes) est supplanté par les ADR 0010/0011 et les fiches ; deux prompts de lancement historiques |
| Collision de nom | T13 (simulateur de règles) contre T13 (superviseur de connexion) |
| Hors dépôt | les trois dossiers de pilotage |

**Recommandation** [jugement] : deux niveaux de rigueur. Tout ce qui touche au **chemin d'exécution et au risque** garde le régime actuel (ADR, fiche, accord nommé, journal). Le reste (cockpit, rapports, outils de lecture) se contente d'un court README et de tests.

### 5.8 Cockpit

Treize routes, une refonte shadcn/ui (ADR 0012), un Command Center passé d'environ 104 valeurs à 25, la conformité en première carte. C'est cohérent avec le produit A.

Pour l'autonomie, **il manque l'écran qui la pilote** : état (désarmé, armé, suspendu et pourquoi), budgets de limites restants, journal des décisions avec l'étape de refus, positions ouvertes avec leur plan, anomalies, état de la supervision. L'ADR 0014 prévoit l'armement, pas cet écran.

### 5.9 Indicateurs sous autonomie

Quand la machine exécute, le taux de conformité à vos verrous tend vers 100 % par construction. La tête de cockpit doit changer, sans jamais mettre le P&L en avant (ADR 0015, « mesure honnête »).

| Famille | Indicateurs |
|---|---|
| Plomberie | doublons (cible 0) ; âge du plus ancien `UNKNOWN` ; part d'ordres avec stop et cible chez le courtier (cible 100 %) ; risque réalisé contre risque approuvé (±10 %) ; glissement mesuré contre le modèle de coût ; latence décision → remplissage ; événements perdus (cible 0) ; disponibilité pendant les killzones |
| Surveillance de stratégie | trades comptés, R cumulé, drawdown en R, statistique de l'arrêt séquentiel, réussite avec intervalle de Wilson, coût réalisé `c` |
| Discipline | trades manuels sur le compte autonome ; violations de verrou (cible 0) |

---

## 6. Recherche externe : projets comparables et état de l'art

### 6.1 Méthode et fiabilité

Recherche web du 3 octobre 2026. Sources **primaires** lues : le texte de l'ordre de la SEC sur Knight Capital (administratif 34-70694), le Règlement délégué (UE) 2017/589 (EUR-Lex), le document de la FIA de juillet 2024 (22 pages), les pages de documentation MQL5 (`MqlTradeRequest`, codes retour, filling, notifications, permissions), les pages FTMO, les documents Freqtrade, NautilusTrader, Hummingbot, QuantConnect, et l'API GitHub pour les dépôts. Sources **faibles**, signalées comme telles : pages de comparaison de courtiers, forums, bibliothèques d'indicateurs. Les citations sont évitées ; tout est reformulé.

### 6.2 Projets comparables

| Projet | Catégorie | Données vérifiées le 03/10/2026 | Ce qu'on en retient |
|---|---|---|---|
| **NautilusTrader** | moteur événementiel | ★ 29 571, LGPL-3.0, actif aujourd'hui | Moteur de risque à trois états : `ACTIVE`, `REDUCING` (seuls les ordres qui réduisent une position passent) et `HALTED` (annulations et requêtes seulement). Contrôles avant soumission : précision et positivité du prix, bornes de quantité, notionnel maximal par ordre, ordres « reduce-only », débit de soumission et de modification. Les résultats inconnus restent « en vol » jusqu'à réconciliation : **même doctrine que votre `UNKNOWN`**. Pas d'adaptateur MT5. |
| **Freqtrade** | bot de crypto | ★ 54 988, GPL-3.0 | Quatre « protections » : `StoplossGuard`, `MaxDrawdown`, `CooldownPeriod`, `LowProfitPairs`, avec fenêtre, durée de pause et heure de déverrouillage. Même famille que vos T02b/T02c. Vos verrous, levés par accusé, sont plus stricts. |
| **QuantConnect Lean** | moteur C# | ★ 21 852, Apache-2.0 | Modèles de risque qui **liquident** au franchissement du seuil : drawdown du portefeuille, par titre, stop suiveur. |
| **Hummingbot** | market making | ★ 20 295, Apache-2.0 | Coupe-circuit simple : arrêt si la perte atteint un seuil, y compris latente. |
| **Prop Firm Risk Guardian** | EA gratuit (MQL5 Market) | tableau de bord à feux, perte quotidienne, drawdown maximal | **Ferme tout** au seuil et verrouille jusqu'au lendemain. Annonce honnêtement ne rien garantir en cas de saut de cours ou de coupure. |
| **PropGuard MT5** | EA (forge MQL5) | 2 commits, juin 2026, licence non précisée | Verrou de perte quotidienne et de drawdown global, trades et lots par jour. Immature. |
| **MetaCopier, garde-fous** | service de copie | — | Taille maximale, cumul par symbole, durée d'ouverture maximale ; tous agissent en **fermant**. |
| **MetaApi** | API cloud MT4/MT5 | payant | Supprimerait l'agent, mais confie vos identifiants à un tiers : incompatible avec votre posture. |
| **Ponts ZeroMQ / sockets** | ponts MT4/MT5 | audit du 03/09 : le dépôt Darwinex est archivé | Votre agent TCP/JSON idempotent est au moins aussi soigné. |
| **TradeNote** | journal | ★ 969, GPL-3.0, dernier envoi 04/2025 | Schéma de journal ; peu actif. |
| **Deltalytix** | journal | ★ 156, licence non déclarée | Futures ; pas de MT5. |
| **smart-money-concepts** | bibliothèque SMC | ★ 2 042, MIT, envoi 04/2026 | Candidat d'**oracle de test** pour `lib/analysis` (jamais utilisé). |
| **metatrader-mcp-server** | serveur MCP | ★ 815, MIT, envoi 03/2026 | Référence de protocole ; votre T15 est plus sûr (lecture seule). |
| **MetaTrader5-Docker** | MT5 sous Wine | ★ 399, MIT, envoi 12/2025 | Piste pour l'observateur ; inutile tant que MT5 reste natif. |

### 6.3 Ce que les cadres de l'industrie imposent aux systèmes automatisés

| Source | Ce qu'elle demande | Où en est le projet |
|---|---|---|
| **SEC, règle 15c3-5** et l'ordre sur Knight (2013, 12 M$) | contrôles automatiques **immédiatement avant la soumission** ; plafonds de capital agrégés **reliés** à l'entrée des ordres ; gouvernance du déploiement et du code mort ; procédures d'incident | contrôles locaux de l'agent (en lots) : partiel ; plafond agrégé relié : absent ; déploiement : pas de contrôle de build ; incident : aucun runbook |
| **UE, RTS 6** (Règlement délégué 2017/589) | fonction d'arrêt (annulation immédiate de tous les ordres non exécutés, art. 12) ; contrôles avant négociation : prix, valeur et volume maxima, débit de messages (art. 15) ; essais avant déploiement et autorisation ; surveillance en temps réel ; continuité d'activité | halte locale : oui ; contrôles : partiels ; essais : aucun banc pour l'agent ; surveillance : aucune alerte |
| **FIA, juillet 2024** | taille maximale d'ordre, position intrajournalière maximale, tolérance de prix, annulation à la déconnexion, coupe-circuit qui peut laisser passer les ordres réduisant le risque, limites de débit et d'exécutions répétées, rapprochement par flux indépendant (« drop copy »), essais avant toute nouvelle version ; **aucun ordre ne doit partir pour un instrument sans limite de taille** | refus sans limite : oui (décision « autonomie refuse de démarrer sans limites ») ; rapprochement indépendant : l'observateur en est l'équivalent, sans comparaison automatique |

### 6.4 Enseignements transposables

1. **Le contrôle qui compte est le dernier avant l'envoi, et il ne dépend pas de la stratégie** (Knight, RTS 6, FIA). Le vôtre doit s'exprimer en **argent à risque**, pas en lots (F05).
2. **Distinguer arrêter et aplatir.** Les moteurs sérieux ont un état « réduction seule » (Nautilus) et la FIA décrit le coupe-circuit comme pouvant laisser passer les ordres qui réduisent le risque. Votre halte qui « ne ferme jamais » correspond à `HALTED` ; il manque `REDUCING` pour le verrou, et un geste explicite d'aplatissement.
3. **Les outils comparables ferment.** Lean, Prop Firm Risk Guardian, MetaCopier : au franchissement du seuil, ils liquident. Les verrous qui n'alertent que sont la variante faible, et votre revue du 14-16/09 le montre (33 %).
4. **L'annulation à la déconnexion** n'existe pas chez le courtier. Votre homme mort côté agent la remplace, mais il laisse les positions : il faut donc que les sorties ne dépendent pas du Gateway (F09).
5. **Le rapprochement indépendant** (observateur contre agent contre Gateway) est un atout rare. Il manque la comparaison automatique et son alerte.
6. **Les alertes doivent être conçues comme des alertes** : Knight avait 97 courriels d'erreur non lus. Canal indépendant, peu bruyant, actionnable.
7. **L'absence de revue à deux, de procédure de déploiement et de nettoyage du code mort** a fait la panne de Knight. Votre équivalent : le contrôle de build (F10), la suppression des chemins morts (PAPER), la suppression des binaires périmés, un lot minimum après chaque déploiement.
8. **Les arrêts de stratégie séquentiels** (SPRT) ont des garanties explicites que « 50 trades puis revue » n'a pas (§ 5.1).
9. **Pas de biais de sélection ici** : vous n'optimisez rien et ne retenez aucun candidat après coup (ADR 0002). Les corrections de type « Sharpe dégonflé » ne s'appliquent donc pas ; elles s'appliqueraient le jour où l'on choisirait entre variantes.

### 6.5 Positionnement du projet

**Ce que le Trading OS fait et que peu de projets font** : un KPI de process plutôt que de performance ; un journal sans saisie ; des faits immuables rendus à la demande ; un protocole d'exécution avec états `UNKNOWN` et réconciliation sur MT5 ; une doctrine d'accords nommés avant chaque élargissement.

**Ce qu'il réinvente** : le moteur de risque à états (Nautilus), les protections (Freqtrade), une grande partie de ce que fait un EA de garde de quelques centaines de lignes (verrou de perte quotidienne, drawdown, nombre de trades), et un pont MT5 que des produits commerciaux fournissent.

**Ce qu'il lui manque par rapport à tous** : la partie « ennuyeuse » : supervision, alertes, sauvegardes, banc de test de l'exécution, procédure d'incident.

---

## 7. Ce qui reste, ce qui manque, ce qui fait défaut

Trois mots, trois sens. **Reste** : planifié, pas encore fait. **Manque** : ni planifié, ni existant (ou planifié sans conception). **Fait défaut** : existe, mais insuffisant. Taille : S ≤ ½ jour, M 1 à 2 jours, L 3 à 5 jours, XL plus d'une semaine, en sessions assistées **[jugement]**.

### 7.1 Ce qui reste (planifié, non fait)

| Élément | État | Taille | Remarque |
|---|---|---|---|
| Déploiement d'I0 à I2 et étapes 2 à 6 du README de l'agent | à faire par vous | S | toutes en SIMULATED ou en refus : aucun ordre réel |
| Relecture des ADR 0013 et 0014 | soumis, non relus | S | |
| Fiches T13 (connexion), EA-08, EA-07 | à écrire avant leur code | S chacune | renuméroter T13 |
| **I3** connexion depuis l'application | non commencé | XL | hors chemin critique (ADR 0013) |
| **I4** armement, bail serveur, pré-vol serveur, builds à plafond | non commencé | L | ADR 0014 rédigé |
| **I5** EA-08, fermeture globale (contrats `tickets[]`, wrapper unique, réconciliation des sorties, dialogue) | non commencé | L | premier appel réel au courtier |
| **I6** Risk Engine serveur, dimensionnement, chemin proposition → ordre, CONFIRM | non commencé | XL | voir § 8 : une partie est un détour |
| **I7** configuration d'autonomie par compte (D13), stop et cible à l'ouverture, sorties de S01, seuils relatifs à l'ATR pour XAUUSD | non commencé | XL | |
| **I8** boucle autonome, supervision, homme mort, alertes | non commencé | L | |
| Décisions ouvertes : capital de référence, plafond de stop (7 pips ?), demi-heure de Francfort, spread du compte réel | en attente de vous | S | bloquent le démarrage de l'autonomie |
| Clôture de la Vague 1 | critère (c) non rempli ; **T02b jamais déclenchée en réel** ; alerte de violation côté Gateway jamais exercée | — | devient testable par exercice une fois le mur construit |
| S01 : étapes 5 à 9 ; recoupement indépendant ; XAUUSD | jamais atteintes | M | |
| Banc de rejeu de l'ADR 0011 | jamais construit | M | |
| T10, T11, T13-simulateur, T14, T16, T19, S1 à S3 | à faire | — | à geler, sauf T14 (alertes) à promouvoir |

### 7.2 Ce qui manque (ni planifié, ni existant)

| Manque | Pourquoi il compte | Réf. |
|---|---|---|
| **Supervision et reprise automatique** conçues (redémarrage, relance de MT5, chien de garde) | cinq jours d'arrêt non signalés ; une ligne dans I8 seulement | § 5.3 |
| **Alertes sur canal indépendant** | Knight ; tout le système repose sur quelqu'un qui regarde un écran | § 5.3 |
| **Banc de test de l'agent** (source de commandes abstraite, exécution sous simulateur) | 1 909 lignes de MQL5 sans test, dont l'unique `OrderSend` | § 5.5 |
| **Spécifications de symbole** publiées par l'agent (valeur et taille du tick, taille du contrat) | condition de F01 ; absentes du `hello` | F01 |
| **Plan de sortie dans la commande** | sans lui, la sortie dépend de la survie du PC | F09 |
| **Journal d'exécution durable** | on ne doit pas perdre un fait d'exécution à cause d'une panne de base | F08 |
| **Contrôle de compatibilité de build** | décalage de versions = mode de défaillance de Knight | F10 |
| **Garde de calendrier de marché** | week-end, jours fériés, vendredi, fraîcheur du tick | F07 |
| **Protocole de preuve pré-enregistré** (échelle de risque, arrêt séquentiel, portes chiffrées) | l'ADR 0015 n'a aucune porte chiffrée ; celle de l'étude (I8) est incompatible avec « réel dès I5 » | § 5.1 |
| **Mesure de la fréquence de déclenchement de S01** | sans elle, aucune planification de la preuve | § 5.6 |
| **Sauvegarde automatique et restauration testée** | un dump, même disque | § 2.4 |
| **Runbook d'incident** (ordre fantôme, doublon, Gateway tombé avec positions ouvertes, divergence observateur/agent, redémarrage pendant une séance, bascule d'heure) | Knight : aucune procédure d'incident ; chaque minute coûte | § 6 |
| **Politique des positions manuelles** pendant l'autonomie | l'agent les compte ; le Risk Engine aussi ; rien ne dit si c'est voulu | D8 |
| **Écran d'autonomie** et indicateurs de santé d'exécution | l'ADR 0014 prévoit l'armement, pas le pilotage | § 5.8, 5.9 |
| **Rétention et compression** des données de marché | `ticks` et `envelopes` croissent sans borne | § 5.6 |
| **Intégration continue** (ou script unique de gates) | les gates se lancent à la main | § 5.5 |

### 7.3 Ce qui fait défaut (existe, mais insuffisant)

| Élément | Insuffisance | Réf. |
|---|---|---|
| Dimensionnement | faux hors XAUUSD, débranché | F01 |
| Risk Engine | seulement dans l'onglet du navigateur | F02 |
| Classement des retours du courtier | les cas ambigus deviennent des échecs définitifs | F03 |
| Protection contre le glissement | `deviation` sans effet en exécution au marché | F04 |
| Barrière de volume | en lots, pas en risque ; sens du stop non vérifié ; pas d'`OrderCheck` | F05 |
| Verrous | alertent sans fermer ; levables par tout porteur du jeton ; calculés seulement dans un onglet ouvert | F02, F06, § 3 |
| Persistance | perdante pour les faits d'exécution | F08 |
| Tests SQL | un test creux pour 11 classes | F12 |
| Politique du compte réel | valeurs d'avant vos décisions | F13 |
| Calendrier de killzone | ignore le jour de la semaine | F07 |
| Contrats TypeScript ↔ C# | synchronisés à la main | § 5.5 |
| Pipeline de détection | fichiers, sonde de 60 s, processus manuels | § 5.6 |
| Documentation d'état | quatre sources qui divergent, récit qui s'accumule | § 5.7 |
| Confidentialité | dépôt public avec numéros de compte | § 5.4 |
| Règle « 50 trades puis revue » | arrête une stratégie profitable modeste presque une fois sur deux | § 5.1 |
| Taux d'accord EA-02 | n'a plus de référent humain | § 4.3 |

---

## 8. Catalogue d'actions, par verbe

**Lecture** : Prio **P0** avant tout ordre réel, **P1** avant l'autonomie, **P2** à planifier, **P3** si le temps le permet. Qui : **M** moi, **V** vous. Les actions qui exigent une décision de votre part renvoient au § 10.

### 8.1 Corriger

| ID | Action | Prio | Taille | Qui |
|---|---|---|---|---|
| C1 | Classer les retours du courtier en rejet certain, exécution certaine, **ambigu** ; l'ambigu reste `UNKNOWN` et déclenche la réconciliation (F03) | P0 | S | M |
| C2 | Retirer la promesse portée par `deviation` ; mesurer le glissement ; contrôler le risque réalisé après chaque remplissage (F04) | P0 | S | M |
| C3 | Dimensionner à partir des spécifications du courtier, `symbol.spec` pour chaque symbole, tests de propriété (F01) | P0 | M | M |
| C4 | Plafond de risque monétaire, contrôle du sens et de la distance du stop, `OrderCheck` dans l'agent (F05) | P0 | S | M |
| C5 | Retirer `risk.lockout.cleared/acknowledged` de la liste blanche, méthode validée côté serveur (F06) | P0 | S | M |
| C6 | Garde de marché ouvert, jour de la semaine, fraîcheur du tick, tests d'hiver et de transition (F07) | P0 | S | M |
| C7 | Faire échouer bruyamment les tests d'intégration quand la base manque, et tester les dépôts de risque et de journal contre une vraie base (F12) | P1 | M | M |
| C8 | Mettre le profil de compte réel en accord avec vos décisions : 0,1 %, 4 trades/jour, 2 positions, pas de plafond de spread, 2 pertes de suite = fin de journée ; supprimer le repli silencieux (F13) | P1 | M | M |
| C9 | Réécrire la garde du hub qui rejette tout mode autre qu'`observe` (à faire avec l'armement) | P1 | S | M |
| C10 | `evaluateRiskState` divise par 1 quand le capital initial est nul (`evaluate.ts`, `denom`) : une perte de 1 $ s'afficherait comme 100 % et déclencherait un verrou. Échec fermé, donc sûr, mais bruyant ; à vérifier et à traiter explicitement | P2 | S | M |
| C11 | Corriger ou supprimer `log_spread.py` (`XAUUSD` résolu en `XAUUSD247m`, relevé du samedi trompeur) | P2 | S | M |

### 8.2 Supprimer

| ID | Action | Prio | Taille | Qui |
|---|---|---|---|---|
| S1 | **Mode PAPER** (D14 de l'étude) et tout chemin mort de l'agent | P2 | S | M |
| S2 | **L'étape CONFIRM ordre par ordre** (panneau de validation, jeton à usage unique, ticket manuel) du plan I6, remplacée par l'échelle de risque (Si2) | décision | économise L | V |
| S3 | **La variante « mot de passe » d'I3** (ADR 0013) : différer ; au plus un sélecteur de compte sans mot de passe plus tard | décision | économise XL | V |
| S4 | L'exportateur Python, les fichiers JSONL et la sonde de 60 s, **après** leur remplacement par le flux de clôtures (Si5) | P1 | S | M |
| S5 | Les binaires `.ex5` périmés à chaque `start-live` | P1 | S | M |
| S6 | Les numéros de compte des fichiers suivis (une fois le dépôt privé, par propreté) | P1 | S | M |
| S7 | Documents périmés : archiver `EA_implementation.md` et les deux prompts de lancement, laisser une pierre tombale pour T01/T04, fusionner `backlog.md` et `catalogue.md` | P2 | S | M |
| S8 | Sortir du plan actif T10, T11, T13-simulateur, T16, T19, S1 à S3 ; geler le code propre à FTMO (964 lignes) | décision | — | V |

### 8.3 Réduire

| ID | Action | Prio | Taille | Qui |
|---|---|---|---|---|
| R1 | La lecture obligatoire d'une session, de 230 Ko à moins de 60 Ko : `state.md` ≤ 6 Ko, journal de session en rotation (30 jours en ligne, le reste archivé), ADR indexés avec une ligne chacun | P2 | M | M |
| R2 | Le nombre de composants à démarrer, de dix à six (Si1, Si5) | P1 | L | M |
| R3 | Le périmètre actif au chemin critique : mur de discipline, plomberie, autonomie ; le reste est gelé jusqu'à la preuve | décision | — | V |
| R4 | La surface de sécurité ajoutée par le plan : pas de mot de passe dans l'application (S3) | décision | — | V |

### 8.4 Simplifier

| ID | Action | Prio | Taille | Qui |
|---|---|---|---|---|
| Si1 | **Un service de décision unique et supervisé** (S01 + Risk Engine + journal de décisions), au lieu de worker, exportateur, Risk Engine serveur et boucle autonome séparés ; les invariants simples sont **doublés** dans le Gateway en C#, avec des vecteurs de test communs | P1 | L | M |
| Si2 | **Une échelle de risque** (0,01 lot, puis 0,025 %, 0,05 %, 0,1 %) à la place de l'échelle de modes OBSERVE → PAPER → CONFIRM → AUTO ; plafond compilé limité à OBSERVE et AUTO | décision | économise L | V |
| Si3 | Sorties : le plan voyage dans la commande ; évaluer une « S01 allégée » (cible unique et heure de sortie) pour le rodage, **modification de S01, donc votre décision** | décision | M | V |
| Si4 | Un seul état documentaire (`state.md`), `Suivi.md` généré ou supprimé | P2 | S | M |
| Si5 | L'observateur diffuse les clôtures M1 des symboles configurés ; le service de décision réagit à la clôture | P1 | M | M |
| Si6 | Démarrage : tâche planifiée à l'ouverture de session et `docker compose up -d` avec redémarrage automatique, à la place des fenêtres lancées à la main | P1 | M | M puis V |

### 8.5 Optimiser

| ID | Action | Prio | Taille | Qui |
|---|---|---|---|---|
| O1 | Latence de décision : événementielle plutôt qu'une sonde de 60 s (Si5) | P1 | — | M |
| O2 | Cockpit en build de production pour l'usage réel | P2 | S | M |
| O3 | Base : compression et rétention pour `ticks` et `envelopes`, index sur les requêtes du risque | P2 | S | M |
| O4 | Coût de contexte des sessions (R1) | P2 | — | M |
| O5 | **Mesurer le coût total** (spread + commission) du compte réel retenu pendant deux semaines avant de fixer le seuil `c ≤ 0,25`. Si ce coût rend `c` trop élevé pour les stops de S01 (à 5 pips, `c` = 0,16 avec 0,8 pip de coût), envisager un autre type de compte plutôt que d'assouplir le seuil | P1 | S | V |

### 8.6 Revoir

| ID | Sujet | Pourquoi | Qui |
|---|---|---|---|
| Re1 | ADR 0014, « un Gateway redémarré revient désarmé » | contredit une autonomie « sans intervention » (§ 4.3) | V (D4) |
| Re2 | ADR 0011, « le taux d'accord fait foi » | n'a plus de référent humain ; remplacer par le protocole de preuve | V (D9) |
| Re3 | Règle « moins de 20 gagnants sur 50 » | la garder comme revue, pas comme coupure ; ajouter l'arrêt séquentiel | V (D9) |
| Re4 | Politique des positions manuelles pendant l'autonomie | rien n'est dit | V (D8) |
| Re5 | Plafond de stop et demi-heure de Francfort | restent ouverts depuis le 26/09 | V (D10) |
| Re6 | Critère de clôture de la Vague 1 | devient testable par exercice une fois le mur construit | V |
| Re7 | Numérotation T13 | collision | M |
| Re8 | Convention de « liquidité interne » (premier swing opposé par fractale) | convention du dépôt, jamais observée | V |

### 8.7 Repenser

| ID | Sujet | Proposition |
|---|---|---|
| Rp1 | **L'ordre de construction** | trois couches : mur de discipline (réduit le risque), plomberie (se prouve en quelques dizaines d'ordres), autonomie (se surveille) ; aujourd'hui le plan commence par la plus risquée |
| Rp2 | **Où s'appliquent les verrous** | au plus près du compte : l'agent reçoit du serveur une **fenêtre de verrou persistante** (jusqu'à tel instant, ou jusqu'à accusé) qui survit à l'arrêt du Gateway, avec un état « réduction seule » |
| Rp3 | **Les sorties** | indépendantes de la survie du PC (plan dans la commande) |
| Rp4 | **Les indicateurs de tête de cockpit** | santé d'exécution et écart modèle/réel plutôt que conformité (§ 5.9) |
| Rp5 | **L'hébergement** | PC supervisé pour le rodage ; hôte distant seulement si la disponibilité devient le facteur limitant (D5) |
| Rp6 | **La validation de S01** | deux validations distinctes, plomberie et stratégie (§ 5.1) |

### 8.8 Améliorer

| ID | Action | Prio | Taille | Qui |
|---|---|---|---|---|
| Am1 | Alertes : `SendNotification` depuis l'agent ; contrôle de santé côté hôte vers un second canal | P0 | M | M |
| Am2 | Runbook d'incident (liste en § 7.2) | P1 | M | M |
| Am3 | Écran d'autonomie (état, budgets, décisions avec étape de refus, positions et plans, anomalies) | P1 | L | M |
| Am4 | Rapprochement automatique observateur / agent / Gateway avec alerte | P1 | M | M |
| Am5 | Journal de décisions complet : chaque évaluation de S01 avec l'empreinte de ses entrées et l'étape de refus | P1 | M | M |
| Am6 | Sauvegarde quotidienne vers un second support et restauration testée | P0 | S | M puis V |
| Am7 | Tests : vecteurs communs TypeScript/C#, oracle SMC, rejeu, test de fumée de bout en bout | P1 | M | M |
| Am8 | Mesure du glissement de chaque remplissage, réinjectée dans le modèle de coût | P1 | S | M |

### 8.9 Implémenter

| ID | Élément nouveau | Prio | Taille |
|---|---|---|---|
| Im1 | `symbol.spec` (valeur et taille du tick, taille du contrat, chiffres, pas, minimum) | P0 | S |
| Im2 | Harnais de l'agent : source de commandes abstraite (socket ou fichier), le fichier étant **compilé uniquement dans un build de test** pour ne pas créer de canal d'injection en production ; comptage d'`OrderSend` vérifié à chaque build | P0 | M |
| Im3 | Invariants durs en C# dans le Gateway, `risk.lockout.*` validés, vecteurs communs | P0 | M |
| Im4 | Journal d'exécution durable | P0 | M |
| Im5 | Garde de calendrier de marché | P0 | S |
| Im6 | **Mur** : fermeture globale (EA-08), fermeture automatique d'une position ouverte sous verrou (nouvel accord), fenêtre de verrou persistante, état « réduction seule » | P1 | L |
| Im7 | Banc de rejeu « événements seulement » et oracle SMC | P1 | M |
| Im8 | Service de décision (S01, Risk Engine, journal de décisions, arrêt séquentiel) | P1 | L |
| Im9 | Plan de sortie dans la commande et exécution déterministe | P1 | L |
| Im10 | Supervision : tâches planifiées, redémarrage, chien de garde | P1 | M |
| Im11 | Contrôle de build : le Gateway refuse d'armer un build inattendu | P1 | S |
| Im12 | Échelle de risque dans le profil d'autonomie | P1 | S |

---

## 9. Feuille de route proposée

**Principe** : le risque monte avec le niveau de preuve. On commence par ce qui réduit le risque (fermer), on prouve la plomberie à très faible enjeu, puis seulement on laisse la stratégie ouvrir. Les durées sont des estimations en sessions assistées **[jugement]** ; les gestes qui vous reviennent et les attentes de marché sont comptés à part.

| Phase | Objectif | Contenu | Durée | Porte de sortie (vérifiable) |
|---|---|---|---|---|
| **0** Remise en ordre | un socle qui se relève seul | dépôt privé ; commit et push ; rapatrier les dossiers de pilotage ; déploiement d'I0-I2 ; étapes 2 à 6 du README ; `restart: unless-stopped` ; tâche planifiée ; sauvegarde quotidienne ; entrées manquantes (capital, type de compte, spread réel) | ½ à 1 j + 30 min de votre part | après un redémarrage forcé, `/health` est vert sans intervention hors connexion MT5 ; une restauration de sauvegarde a été testée ; `git status` propre et poussé |
| **1** Plomberie testable | l'agent est vérifiable sans courtier | C1 à C6, Im1, Im2, Im3, Im4, Im5, Im11 | 3 à 5 j | au moins 30 scénarios sous simulateur : remplissage, remplissage partiel, requote, délai → `UNKNOWN` → réconcilié, tous les rejets, hedging et netting, fermeture ; un seul `OrderSend` par grep ; tests de propriété du dimensionnement ; en retirant un invariant un test échoue |
| **2** Mur de discipline | le besoin prouvé devient un mur | EA-08, Im6, Am1 ; **nouvel accord nommé** pour la fermeture automatique ; exercices faits par vous | 2 à 4 j | exercices : une position ouverte sous verrou est fermée en moins de N secondes **backend éteint** ; halte ; alerte reçue sur le téléphone en moins de 60 s ; le premier appel réel au courtier est une **fermeture** |
| **3** Preuve de S01 | savoir si S01 produit quelque chose | Im7 ; pipeline supervisé ; séances en observation ; protocole de preuve écrit (Am7, D9) | 1 à 2 j de code + semaines de calendrier | fréquence de déclenchement par semaine et par étape de refus, sur au moins 12 mois d'historique ; écarts avec l'oracle documentés ; au moins N séances de killzone supervisées avec disponibilité ≥ 95 % |
| **4** Chemin d'ordre autonome | décider, dimensionner, passer, sortir | Im8, Im9, Im10, Im12, Si1, Si5, Am3, Am4, Am5, C8, C9 ; armement et bail serveur (I4) | 5 à 8 j | mode **ombre** sur au moins 10 killzones : chaque décision journalisée, déterminisme prouvé (mêmes entrées, même décision, par rejeu), invariants du Gateway couverts par des vecteurs communs |
| **5** Rodage à risque croissant | prouver la plomberie en réel, surveiller la stratégie | échelon 0 : lot minimum ; puis 0,025 %, 0,05 %, 0,1 % | 4 à 12 semaines | par échelon : au moins 20 ordres, 0 doublon, 0 `UNKNOWN` non résolu, stop et cible chez le courtier sur 100 % des ordres, risque réalisé à ±10 % du risque affiché, glissement mesuré ; arrêt séquentiel actif dès le premier ordre |
| **6** Commodités (optionnel) | confort | sélecteur de compte sans mot de passe, T10, T14 étendu | — | — |

La phase 3 est la seule qui dépend du calendrier : elle démarre dès que la phase 0 a remis le pipeline en marche et se poursuit pendant les phases 1, 2 et 4.

**Correspondance avec I0 à I8.**

| Plan actuel | Dans cette feuille de route |
|---|---|
| I0, I1, I2 | faits ; à déployer (phase 0) |
| I3 | phase 6, variante sans mot de passe, ou supprimé |
| I4 armement | phase 4 |
| I5 fermeture globale | phase 2 (remonte) |
| I6 Risk Engine, dimensionnement, CONFIRM | phases 1 et 4 ; CONFIRM remplacé par l'échelle de risque |
| I7 configuration, sorties | phases 4 et 5 |
| I8 autonomie | phase 5 |

**Protocole de preuve proposé** (à valider, D9) :

- **Plomberie** : les portes de la phase 5. Elles reprennent la porte chiffrée que l'étude du 25/09 avait écrite pour CONFIRM (au moins 20 ordres, zéro doublon, zéro `UNKNOWN` non résolu, risque à ±10 %), sans exiger la démo.
- **Arrêt séquentiel** sur les gains et pertes en R : hypothèse nulle « réussite de 29 % » (espérance nulle après coûts), hypothèse alternative « 45 % », erreurs de 10 % de chaque côté, bornes −2,20 et +2,20 en logarithme du rapport de vraisemblance. Décision moyenne en 20 à 50 trades. Franchir la borne basse **suspend et demande une revue** ; franchir la borne haute ne justifie **pas** d'augmenter le risque à elle seule.
- **Plafonds indépendants** (valeurs à fixer par vous, ordre de grandeur) : volume par ordre ≤ capital ÷ 40 000 lot, risque ouvert cumulé ≤ 0,2 %, 8 ordres par jour au plus, perte du jour et perte totale selon vos limites.

**Ce que cette feuille de route ne contient volontairement pas** : un backtester, une optimisation de seuils, de l'IA qui décide, le multi-compte, un VPS, le copy-trading.

---

## 10. Décisions qui vous reviennent

| # | Décision | Ma recommandation | Si on ne tranche pas |
|---|---|---|---|
| **D1** | Passer le dépôt en privé | **Oui, aujourd'hui.** Une minute, réversible | les numéros de compte et vos limites restent publics |
| **D2** | Ordre de construction : mur d'abord ou plan actuel (I3 → I8) | **Mur d'abord.** Besoin prouvé, risque faible, premier usage réel du chemin d'ordre en réduction de risque | le premier appel réel au courtier sera une entrée |
| **D3** | I3, connexion par mot de passe | **Différer ou supprimer.** Basculer de compte dans MT5 prend quelques secondes ; l'autonomie n'en a pas besoin | la plus grande surface de sécurité du plan est construite pour une commodité |
| **D4** | Armement : quotidien, ou reprise automatique après redémarrage | **Armement quotidien** en début de séance pendant le rodage, avec rappel ; reprise automatique conditionnelle ensuite | l'autonomie s'arrêtera en silence au premier redémarrage |
| **D5** | Hébergement : ce PC ou un hôte distant | **Ce PC, supervisé**, pour le rodage. Hôte distant si la disponibilité devient le facteur limitant | — |
| **D6** | CONFIRM ordre par ordre | **Le remplacer** par l'échelle de risque (lot minimum d'abord). Si vous voulez voir passer les premiers ordres, la phase 5 échelon 0 le permet sans interface dédiée | une interface complète construite puis jetée |
| **D7** | Sorties de S01 : plan dans la commande, et variante allégée pour le rodage | **Plan dans la commande : oui.** Variante allégée : à vous, car elle modifie S01 (le régime hybride avait été choisi pour sa résistance au coût) | les sorties dépendent de la survie du PC |
| **D8** | Positions manuelles pendant l'autonomie | **Les compter dans les limites et alerter, ne jamais les ignorer** | comportement implicite et surprenant |
| **D9** | Protocole de preuve : arrêt séquentiel, échelle de risque, portes chiffrées (§ 9) | **Valider avant d'armer.** Les seuils précèdent les résultats | l'ADR 0015 n'a aucune porte chiffrée |
| **D10** | Entrées manquantes : capital de référence, type du compte réel, plafond de stop, demi-heure de Francfort, mesure du spread réel | **À fournir.** Le programme `spread_history.py` est prêt ; il faut ouvrir MT5 sur le compte réel | l'autonomie refuse de démarrer |
| **D11** | Gel du backlog hors chemin critique et réduction documentaire | **Oui** | coût de contexte et de dispersion |
| **D12** | Banc de rejeu : l'ADR 0011 le veut dans un dépôt séparé | **Le construire**, soit dans un dépôt séparé, soit en amendant l'ADR pour un script en lecture seule sous `scripts/` qui ne sort que des événements datés | la fréquence de S01 reste inconnue |
| **D13** | Fermeture **automatique** d'une position ouverte sous verrou | **Accord nommé séparé**, car c'est un nouveau comportement d'exécution (EA-08 ne couvre que la fermeture à votre demande) | le verrou reste une alerte |

---

## 11. Pré-mortem, risques résiduels et limites du bilan

### 11.1 Pré-mortem : « dans trois mois, ça a échoué. Pourquoi ? »

| Cause | Probabilité | Impact | Parade |
|---|---|---|---|
| Un redémarrage ou une mise à jour laisse le système éteint ou des positions sans gestion | **élevée** | moyen | supervision, alertes, plan de sortie dans la commande, heures actives |
| S01 se déclenche si rarement qu'aucun apprentissage n'est possible | **élevée** | moyen | mesurer la fréquence avant de planifier (phase 3) ; ne pas assouplir les seuils pour « faire trader » |
| Le projet n'est jamais terminé : neuf incréments, une vingtaine d'outils au catalogue, trois pivots en trois mois | **élevée** | élevé | réduire le périmètre au chemin critique, geler le reste |
| Un défaut de plomberie coûte plus que la stratégie ne pourra jamais rapporter | faible | **très élevé** | F01 à F08 avant tout ordre, plafonds indépendants, lot minimum |
| Les conditions du compte réel diffèrent de la démo (spread flottant, glissement) | moyenne | moyen | mesure préalable, porte de coût relative, glissement journalisé |
| Un trade manuel sur le compte autonome fausse les limites ou croise la logique | moyenne | moyen | D8 |
| Décalage de version entre l'agent et le Gateway | moyenne | élevé | contrôle de build, lot minimum après déploiement |
| Perte des données ou des plans (disque, dépôt) | faible | élevé | sauvegarde, dossiers de pilotage dans le dépôt |
| Fuite d'information via le dépôt public | moyenne | faible à moyen | D1 |

### 11.2 Ce que ce bilan n'a pas pu vérifier

- **Les chiffres de la base** (propositions de S01 depuis le 18/09, trades depuis le 16/09, volumétrie) : la base est arrêtée. Une commande de démarrage permettrait de les relire en SQL (lecture seule).
- **Le journal des experts de MT5** et l'état de l'EA tiers : MT5 est fermé.
- **Le compte réel** : type, capital, spreads.
- **La compilation MQL5** : non lancée.
- **L'ensemble de la littérature** : recherche ciblée, pas une revue systématique.

### 11.3 Ce qui changerait mes conclusions

- Un capital réel **très faible** : le lot minimum fait alors office d'échelon 0, et 0,1 % de risque peut être impossible à respecter (0,01 lot sur EURUSD avec 3,2 pips plus 0,8 de spread perd déjà 0,40 $, soit 0,1 % d'un compte de 400 $).
- Un rejeu qui montre que S01 se déclenche **souvent** : l'horizon de preuve raccourcit, mais l'exigence de plomberie reste.
- Votre intention de **continuer à trader à la main** sur le même compte : D8 devient central.
- Une exigence de **vitesse** : le plan « mur d'abord » retarde la première entrée autonome de quelques jours à deux semaines.

### 11.4 Prochaine étape proposée

Trancher **D1** (une minute) et **D2** (le sens de la suite), puis me dire « vas-y phase 0 ». Je ne déclenche jamais d'ordre, d'armement ni d'autonomie ; je ne démarre ni conteneur ni MT5 sans votre feu vert.
