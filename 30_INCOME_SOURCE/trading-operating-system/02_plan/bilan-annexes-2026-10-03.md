# Annexes du bilan complet du Trading OS — 3 octobre 2026

Compagnon de `bilan-complet-2026-10-03.md`. Quatre annexes : A. sources, B. calculs, C. vérifications exécutées, D. écarts de documentation constatés.

---

## Annexe A. Sources

Les sources sont classées par fiabilité. **Primaire** : texte officiel ou donnée lue directement. **Secondaire** : reprise ou synthèse. **Faible** : forum, blog, page de comparaison de courtiers, bibliothèque d'indicateurs. Aucune citation longue n'est reprise dans le bilan.

### A.1 Sources primaires

| Sujet | Source | Usage dans le bilan |
|---|---|---|
| Knight Capital, 1er août 2012 | SEC, procédure administrative 34-70694 (texte intégral lu) : https://www.sec.gov/litigation/admin/2013/34-70694.pdf ; communiqué 2013-222 : https://www.sec.gov/news/press-release/2013-222 | faits : 8 serveurs dont 7 mis à jour, un technicien n'a pas copié le code sur le huitième, aucune revue à deux, aucune procédure écrite ; drapeau réutilisé qui réactive du code mort ; 97 courriels automatiques avant l'ouverture, non conçus comme alertes ; 4 millions d'exécutions sur 154 titres, plus de 397 millions d'actions en 45 minutes ; position nette longue d'environ 3,5 Md$ et courte d'environ 3,15 Md$ ; perte de plus de 460 M$ ; absence de contrôle avant soumission et de seuils de capital agrégés reliés à l'entrée des ordres ; supervision humaine seule ; aucune procédure d'incident ; la désinstallation du nouveau code sur les sept serveurs a aggravé la situation |
| Algorithmes de négociation dans l'UE | Règlement délégué (UE) 2017/589 : https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32017R0589 | art. 12 (fonction d'arrêt), art. 15 (contrôles avant négociation) ; essais avant déploiement, surveillance, continuité |
| Bonnes pratiques de contrôle du risque des systèmes automatisés | FIA, juillet 2024 (22 pages, texte extrait et lu) : https://fia.org/sites/default/files/2024-07/FIA_WP_AUTOMATED%20TRADING%20RISK%20CONTROLS_FINAL_0.pdf | sections 1.1 à 1.5 (taille maximale d'ordre, position intrajournalière, tolérance de prix, annulation à la déconnexion, coupe-circuit), 3.2 à 3.4 (exécutions répétées, débit), 4.1 (rapprochement par flux indépendant), 5 (essais) ; principe qu'un instrument sans limite de taille ne doit pas pouvoir recevoir d'ordre |
| Structure d'une requête de trade | MQL5, `MqlTradeRequest` : https://www.mql5.com/en/docs/constants/structures/mqltraderequest | `deviation` absent des champs requis en exécution au marché et en bourse ; `position` obligatoire en hedging |
| Modes de remplissage | MQL5, propriétés d'ordre : https://www.mql5.com/en/docs/constants/tradingconstants/orderproperties | le mode « return » est interdit en exécution au marché |
| Codes retour | MQL5, codes retour du serveur : https://www.mql5.com/en/docs/constants/errorswarnings/enum_trade_return_codes | 10011 erreur de traitement, 10012 annulé par délai, 10031 pas de connexion, 10036, 10038, 10039, 10045 |
| Notifications | MQL5, `SendNotification` : https://www.mql5.com/en/docs/common/sendnotification | 2 appels par seconde et 10 par minute au plus, 255 caractères, identifiant MetaQuotes, inopérant dans le testeur |
| Permissions de trading | MQL5 : https://www.mql5.com/en/docs/runtime/tradepermission | bouton du terminal, case de l'EA, permissions du compte |
| Sockets | MQL5 : https://www.mql5.com/en/docs/network/socketcreate | EA et scripts seulement ; adresse à autoriser dans le terminal ; la page ne mentionne pas le testeur |
| Règles de FTMO | https://ftmo.com/en/forbidden-trading-practices/ | plus de 2 000 requêtes serveur par jour interdites ; logiciels, IA ou outils ultra-rapides donnant un avantage indu interdits ; positions opposées entre comptes interdites ; usage strictement personnel |
| Moteur de risque de NautilusTrader | https://nautilustrader.io/docs/latest/concepts/execution/ | états `ACTIVE` / `REDUCING` / `HALTED`, contrôles avant soumission, ordres en vol |
| Protections de Freqtrade | https://www.freqtrade.io/en/stable/plugins/ | `StoplossGuard`, `MaxDrawdown`, `CooldownPeriod`, `LowProfitPairs` |
| Modèles de risque de Lean | https://www.quantconnect.com/docs/v2/writing-algorithms/algorithm-framework/risk-management/supported-models | liquidation au franchissement d'un seuil de drawdown |
| Coupe-circuit de Hummingbot | https://hummingbot.org/client/global-configs/kill-switch/ | arrêt sur seuil de perte, latente comprise |
| Dépôts | API GitHub, interrogée le 03/10/2026 | étoiles, licence, dernier envoi (tableau § 6.2) ; visibilité du dépôt du projet : publique |
| Ordres stop en change | Osler, *Currency Orders and Exchange Rate Dynamics*, Federal Reserve Bank of New York, Staff Report 125 : https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr125.html | regroupement des ordres stop et de prise de profit autour de niveaux ronds |
| Règles techniques en change | Neely, Weller, Ulrich, *The Adaptive Markets Hypothesis: Evidence from the Foreign Exchange Market*, JFQA 2009 (version de travail) : https://files.stlouisfed.org/files/htdocs/wp/2006/2006-046.pdf | rendements des règles simples disparus au début des années 1990 |
| Statistique de la sélection de stratégies | Bailey et López de Prado, *The Deflated Sharpe Ratio* : https://papers.ssrn.com/abstract=2460551 ; *The Probability of Backtest Overfitting* : https://papers.ssrn.com/abstract=2326253 | cadre de lecture : non applicable tant qu'aucune sélection n'est faite |
| Day trading de détail | Chague, De-Losso, Giovannetti, *Day Trading for a Living?*, SSRN 3423101 | 97 % des participants persistants perdent |
| Trading de détail en France | AMF, *Lettre de l'Observatoire de l'épargne* n° 10, octobre 2014 : https://www.amf-france.org/sites/institutionnel/files/contenu_simple/lettre_ou_cahier/lettre_observatoire/La%20lettre%20de%20l%27Observatoire%20de%20l%27epargne%20de%20l%27AMF%20-%20ndeg%2010%20-%20Octobre%202014.pdf | 89 % de clients perdants sur 2009-2012, perte moyenne de 10 900 € |

### A.2 Sources secondaires

| Sujet | Source | Réserve |
|---|---|---|
| Avertissement standardisé de l'ESMA (74 à 89 % de comptes perdants) | reprise par https://nbs.sk/en/news/esma-agrees-to-prohibit-binary-options-and-restrict-cfds-to-protect-retail-investors/ | reprise d'un texte de 2018 ; les pourcentages réels varient par courtier |
| EA de garde pour prop firms | Prop Firm Risk Guardian : https://www.mql5.com/en/market/product/181963 ; PropGuard MT5 : https://forge.mql5.io/SeekndStroy/PropGuardMT5 ; garde-fous MetaCopier : https://docs.metacopier.io/features/pro-features/trade-guardrails | pages commerciales ou de dépôts très jeunes ; fonctions décrites par leurs éditeurs, non testées |
| MetaApi | https://metaapi.cloud/docs/client/ | présentation de l'éditeur |

### A.3 Sources faibles

| Sujet | Source | Usage et réserve |
|---|---|---|
| Spread EURUSD d'Exness | https://brokerchooser.com/fr/broker-reviews/exness-review/exness-eurusd-spread et blogs de comparaison | ordre de grandeur de 0,8 à 0,9 pip en compte Standard ; recoupe votre mesure de démo ; ne remplace pas la mesure du compte réel |
| Absence de validation d'ICT/SMC | bibliothèque d'indicateurs LuxAlgo (page « Smart Money Concepts ») | seule source trouvée qui énonce explicitement l'absence d'étude rigoureuse ; c'est un avis, pas une revue de littérature |
| Sockets inopérants dans le testeur | forum MQL5 : https://www.mql5.com/en/forum/349124 | retours d'utilisateurs (erreur 4014) ; à confirmer par un essai |

---

## Annexe B. Calculs

Tous les calculs sont reproductibles avec le script de B.6. Hypothèses communes : perte = −1 R ; gain = +2,45 R, valeur de l'analyse du 26/09 pour un stop de 5 pips avec 0,8 pip de coût (R net d'un 1:3) ; réussite d'équilibre = 1 ÷ (1 + 2,45) = **28,99 %**. Le modèle à deux issues est une simplification : le régime hybride de S01 (partiel, break-even, solde) produit des gains variables.

### B.1 Taille d'échantillon pour confirmer un avantage

Test unilatéral au seuil de 5 %, puissance de 80 % : n = ((z₀,₉₅ + z₀,₈₀) · σ ÷ μ)², avec z₀,₉₅ = 1,645 et z₀,₈₀ = 0,842.

| Vraie réussite | Espérance μ (R par trade) | Écart-type σ (R) | Trades n | Années à 1 trade/semaine | Années à 4 trades/semaine |
|---|---|---|---|---|---|
| 33 % | +0,139 | 1,62 | 848 | 16,3 | 4,1 |
| 35 % | +0,208 | 1,65 | 389 | 7,5 | 1,9 |
| 40 % | +0,380 | 1,69 | 122 | 2,4 | 0,6 |
| 45 % | +0,552 | 1,72 | 60 | 1,1 | 0,3 |
| 50 % | +0,725 | 1,73 | 35 | 0,7 | 0,2 |

Après 50 trades à 40 % de réussite : erreur-type de l'espérance 0,24 R pour une espérance de 0,38 R, soit t ≈ 1,6, non significatif.

### B.2 Règle « moins de 20 gagnants sur 50 = autonomie coupée »

Probabilité d'arrêt = P(Binomiale(50 ; p) ≤ 19).

| Vraie réussite | Espérance | P(arrêt) |
|---|---|---|
| 29 % | 0 | 93,7 % |
| 33 % | +0,14 R | 81,7 % |
| 35 % | +0,21 R | 72,6 % |
| 40 % | +0,38 R | 44,6 % |
| 45 % | +0,55 R | 19,7 % |
| 50 % | +0,73 R | 5,9 % |

La règle sépare bien 50 % de 29 % (environ 6 % d'erreur de chaque côté, comme l'analyse du 26/09 l'écrit) ; elle ne dit rien d'utile entre les deux.

### B.3 Arrêt séquentiel (SPRT)

Hypothèse nulle H0 : réussite p₀ = 0,29 (espérance nulle après coûts). Alternative H1 : p₁ = 0,45. Erreurs α = β = 0,10. À chaque trade, on ajoute ln(p₁/p₀) = +0,439 après un gain et ln((1−p₁)/(1−p₀)) = −0,255 après une perte. Bornes : +2,20 (conclure à un avantage) et −2,20 (conclure à l'absence d'avantage). Taille moyenne attendue (approximation de Wald) : 33 trades sous H0, 31 sous H1.

Simulation de 20 000 parcours par ligne, arrêt forcé à 300 trades :

| Vraie réussite | Espérance | P(conclut H1) | P(conclut H0) | Indécis à 300 | Trades moyens |
|---|---|---|---|---|---|
| 20 % | −0,31 R | 0,4 % | 99,6 % | 0 % | 20 |
| 25 % | −0,14 R | 2,3 % | 97,7 % | 0 % | 27 |
| 29 % | 0 | 8,4 % | 91,6 % | 0 % | 36 |
| 32 % | +0,10 R | 19,0 % | 81,0 % | 0 % | 43 |
| 35 % | +0,21 R | 36,5 % | 63,4 % | 0 % | 49 |
| 40 % | +0,38 R | 71,1 % | 28,9 % | 0 % | 46 |
| 45 % | +0,55 R | 91,1 % | 8,9 % | 0 % | 34 |
| 50 % | +0,73 R | 97,5 % | 2,5 % | 0 % | 25 |

Lecture : à 35 % de réussite (rentable, +0,21 R), le test conclut « absence d'avantage » 63 % du temps. Il détecte vite les avantages forts et classe à tort les avantages modestes. C'est la raison pour laquelle franchir la borne basse doit déclencher une **revue**, et franchir la borne haute ne doit pas, seul, faire augmenter le risque.

### B.4 Coût de l'expérience sans avantage

Perte attendue = espérance × nombre de trades × 0,1 % de risque par trade.

| Vraie réussite | Espérance | Sur 100 trades | Sur 300 trades |
|---|---|---|---|
| 20 % | −0,310 R | −3,1 % | −9,3 % |
| 25 % | −0,137 R | −1,4 % | −4,1 % |
| 29 % | 0 | 0 % | 0 % |

### B.5 Autres calculs

| Calcul | Détail |
|---|---|
| Barrière locale de l'agent | 1 lot EURUSD, stop de 7 pips : 7 × 10 $ = 70 $ par lot ; 2 positions : 140 $ ; sur 2 000 $ : 7 % (illustration, le capital n'est pas connu) |
| Dimensionnement actuel | risque 100 $ (10 000 $ × 1 %), stop 0,0005 : 100 ÷ (0,0005 × 100) = 2 000 lots ; correct pour EURUSD : 100 $ ÷ (5 pips × 10 $) = 2 lots |
| Capital minimum à 0,1 % | EURUSD, stop de 3,2 pips + 0,8 de spread : 4 pips × 0,10 $ = 0,40 $ par 0,01 lot, soit 400 $ (analyse du 26/09) |
| Coût en R | stop de 5 pips, coût de 0,8 pip : c = 0,16 ; R net d'un 1:3 : (3 − 0,16) ÷ (1 + 0,16) = 2,45 |
| Décalage d'heure | l'Europe repasse à l'heure d'hiver le 25/10/2026, les États-Unis le 01/11/2026 : l'écart Paris-New York est de 5 h au lieu de 6 h pendant cette semaine ; la killzone de Londres (02:00-05:00 New York) tombe alors à 07:00-10:00 heure de Paris |
| Heures de Paris (semaines normales) | killzone de Londres 08:00-11:00 ; killzone NY AM 13:00-16:00 ; sortie forcée de S01 (11:55 New York) 17:55 |

### B.6 Script de reproduction

```python
import math, random
from math import comb, log, sqrt
from statistics import NormalDist

W = 2.45                      # gain en R ; perte = -1 R
N = NormalDist()
zA, zB = N.inv_cdf(0.95), N.inv_cdf(0.80)

def stats(p):
    mu = p * W - (1 - p)
    sd = sqrt(p * (W - mu) ** 2 + (1 - p) * (-1 - mu) ** 2)
    return mu, sd

def n_required(p):
    mu, sd = stats(p)
    return ((zA + zB) * sd / mu) ** 2

def stop_probability(p, n=50, k=19):
    return sum(comb(n, i) * p ** i * (1 - p) ** (n - i) for i in range(k + 1))

def sprt(p, p0=0.29, p1=0.45, a=0.10, b=0.10, nmax=300, sims=20000, seed=7):
    random.seed(seed)
    A, B = log((1 - b) / a), log(b / (1 - a))
    lw, ll = log(p1 / p0), log((1 - p1) / (1 - p0))
    h1 = h0 = 0
    total = 0
    for _ in range(sims):
        s, n = 0.0, 0
        while n < nmax:
            n += 1
            s += lw if random.random() < p else ll
            if s >= A:
                h1 += 1
                break
            if s <= B:
                h0 += 1
                break
        total += n
    return h1 / sims, h0 / sims, total / sims
```

---

## Annexe C. Vérifications exécutées le 03/10/2026

| Vérification | Commande ou méthode | Résultat |
|---|---|---|
| Tests TypeScript | `npx vitest run` | 51 fichiers, 332 tests réussis |
| Typage | `npx tsc --noEmit` | sortie 0 |
| Lint | `npm run lint` | aucune sortie |
| Build du cockpit | `npm run build` | réussi |
| Tests C# | `dotnet test TradingOs.slnx` | 116 réussis ; 1 test d'intégration sort sans vérifier quand la base est arrêtée |
| Tests Python | `python -m unittest` (observateur) | 34 réussis |
| Compilation Python | `python -m py_compile tools/mt5-observer/*.py` | réussie |
| État Docker | `docker ps -a`, `docker inspect` | conteneurs du projet sortis en 255 le 2026-09-28 à 08:44:19 UTC (15 ms d'écart), `restart=no` ; `e-commerce-db-1` en marche sur `127.0.0.1:55432` |
| État de l'hôte | PowerShell | dernier démarrage 2026-10-03 11:51:53 ; fuseau Paris ; aucun `terminal64`, python ni dotnet en marche ; aucune tâche planifiée liée au projet ; heures actives de Windows Update 08:00-17:00 ; Smart App Control à 0 ; Defender actif |
| Fichiers d'environnement | noms de clés seulement, valeurs jamais lues | `.env` : `FRED_API_KEY` (renseignée) ; pas de jetons ; `.env.local` : trois variables publiques |
| Dépôt Git | `git status`, `git log origin/main..HEAD`, `git ls-remote --tags` | 6 commits en avance ; 7 fichiers en attente ; tags d'archive présents sur l'origine |
| Visibilité du dépôt | API GitHub, sans authentification | `private: false`, `visibility: public`, sans licence, dernier envoi le 2026-09-25 à 22:10 UTC |
| Secrets dans l'historique | `git grep` sur 83 révisions, 7 familles de motifs (clé FRED, mots de passe littéraux, jetons du projet, `Bearer`, clés privées PEM, jetons GitHub, clés de type `sk-`) | aucune correspondance |
| Numéros de compte | `git grep -l` des deux numéros connus | 24 fichiers suivis, dont 14 hors tests |
| Code critique | lecture de `sizing.ts`, `policy.ts`, `real.ts`, `evaluate.ts`, `CockpitHub.cs`, `PersistenceWriter.cs`, `preconditions.ts`, `run-setup-detection.ts`, `docker-compose.yml`, `start-live.ps1`, et dans l'agent MQL5 `ExecuteOrder`, `ValidateOrderCommand`, `SendHello`, la liste des entrées | constats F01 à F13 |
| Appels d'exécution dans l'agent | `grep` | un seul `OrderSend` (ligne 1052), aucun `OrderSendAsync`, `CTrade` ni `OrderCheck` ; `g_mode` et `g_mode_ceiling` constantes `MODE_OBSERVE` (lignes 92 et 98) |
| Tests SQL | lecture de `backend/tests` | 1 test d'intégration sur 11 classes avec SQL |
| Moteurs de risque | recherche des appels d'`evaluateRiskState` et `evaluateSignalRisk` | seul `signalr-client.ts:538` appelle le premier ; le second n'est branché nulle part |
| Statistiques | script de l'annexe B.6 | tableaux B.1 à B.4 |
| Non exécuté | MetaEditor ; SQL ; lecture du journal de MT5 | voir § 11.2 du bilan |

---

## Annexe D. Écarts de documentation constatés

| Fichier | Écart | Pistes |
|---|---|---|
| `03_Suivi_Projet/Suivi.md` (mis à jour le 25/09) | donne l'ADR 0015 « proposé » alors qu'il est accepté et amendé depuis le 26/09 ; parle d'accords « I3 à I6 » ; écrit que l'ADR 0009 « reste à écrire formellement » alors que le fichier existe | générer le fichier depuis `state.md` ou le supprimer |
| `context/project/state.md` | paragraphe T02c cite « vitest 210/210 » (332 aujourd'hui) ; « Au 2026-09-25 au soir, la base et le backend tournent » (arrêtés depuis le 28/09) ; accumule du récit contre la règle de l'ADR 0008 (instantané seulement) | ramener à 6 Ko, déplacer l'historique vers le journal |
| `context/adr/0011-banc-de-replay.md` | écrit que les tags d'archive ne sont pas poussés sur GitHub (constat du 11/09) ; ils le sont | mettre à jour la ligne |
| `ADR 0011`, paragraphe final | « le taux d'accord machine/humain fait foi » ; l'ADR 0015 autorise l'autonomie sans cette porte | remplacer par le protocole de preuve (D9) |
| `ADR 0013` et `etude-connexion-pilotage-agent` contre `backlog.md` et `roadmap.md` | T13 désigne la fiche « superviseur et formulaire » d'un côté, le « simulateur de règles pré-trade » de l'autre | renuméroter l'un des deux |
| `context/product/backlog.md` et `catalogue.md` | décrivent les mêmes outils ; le backlog signale lui-même que « la fiche fait foi » | fusionner |
| `01_Recherche/EA_implementation.md` (1 916 lignes) et deux fichiers `prompt-claude-code-*` | supplantés par les ADR 0010 et 0011 et les fiches | archiver |
| `tools/mt5-execution-agent/TradingOsAgent.mq5:74` et README | présentent `deviation` comme une borne du remplissage | corriger avec F04 |
| `TradingOsAgent.mq5:1058-1059` | commentaire « un refus est un résultat définitif » faux pour les retours 10011, 10012, 10031 | corriger avec F03 |

---

## Annexe E. Pour compléter ce bilan avec des chiffres vivants

À votre feu vert, trois lectures seulement enrichiraient ce document sans rien modifier :

1. **Démarrer la base** (`docker start tradingos-timescaledb`, puis attendre l'état sain) pour interroger en SQL, en lecture seule : évaluations et propositions de S01 depuis le 18/09, trades et violations depuis le 16/09, volumétrie des tables, événements perdus.
2. **Ouvrir MT5** (compte de démo ou compte réel) pour lire le journal des experts, vérifier la présence de l'EA tiers et de la DLL, et lancer `spread_history.py` sur le compte réel.
3. **Compiler l'agent** avec MetaEditor pour confirmer `0 errors, 0 warnings` sur le code d'I1.
