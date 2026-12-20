---
type: system
title: Schéma des propriétés
status: stable
version: 1.0
created: 2026-09-26
updated: 2026-09-26
---

# 🧬 PROPERTY SCHEMA

Le système ne dépend **pas** uniquement des dossiers : chaque note importante porte des métadonnées YAML.
Les Bases Obsidian (`01_DASHBOARD/BASES/`) et le dashboard web lisent **exactement** ces propriétés.

> Clés en anglais, en minuscules, `snake_case`. Valeurs d'énumération en minuscules `kebab-case`. Dates en `YYYY-MM-DD`. Liens entre guillemets : `"[[Note]]"`.

## 1. Propriétés universelles

| Clé | Type | Valeurs / format | Rôle |
|---|---|---|---|
| `type` | texte (enum) | voir §2 | **Obligatoire.** Nature de la note |
| `title` | texte | libre | Titre affiché (obligatoire pour `PROJECT.md`, `HANDOFF.md`, `BUSINESS.md`…) |
| `status` | texte (enum) | dépend du type (§3) | Cycle de vie |
| `domain` | texte (enum) | `ai` `software` `business` `finance` `trading` `life` `health` `learning` `productivity` | Domaine principal |
| `priority` | texte (enum) | `high` `medium` `low` | Priorité |
| `created` | date | `YYYY-MM-DD` | Création |
| `updated` | date | `YYYY-MM-DD` | Dernière mise à jour significative |
| `review` | date | `YYYY-MM-DD` | Prochaine revue (alimente « Revues dues ») |
| `tags` | liste | voir [[TAGGING-SYSTEM]] | Thèmes transverses |
| `aliases` | liste | | Autres noms de la note |
| `project` | lien | `"[[…/PROJECT\|Nom]]"` | Projet parent |
| `business` | lien | `"[[…/BUSINESS\|Nom]]"` | Entreprise parente |
| `source` | texte / lien / URL | | D'où vient l'information |
| `origin` | texte (enum) | `human` `ai` `mixed` | **Provenance** (Règle 08) |
| `agent` | texte | `claude-code` `codex` `gemini` `research-agent`… | Agent auteur si `origin ≠ human` |
| `verified` | case à cocher | `true` / `false` | Contenu IA validé par moi |
| `example` | case à cocher | `true` | Donnée d'exemple — à supprimer quand le système est adopté |

## 2. Types de notes

| Couche | `type` | Où | Template |
|---|---|---|---|
| Vie | `monthly-plan` `weekly-plan` `daily` | `10_PERSONAL/11_JOURNAL/01_PLANNING/<année>/<mois>/...` | moteur Personal Management, voir `10_PERSONAL/11_JOURNAL/01_PLANNING/README.md` |
| Vie | `identity` | `10_PERSONAL/IDENTITY.md`, `10_PERSONAL/LIFE_VISION.md` | — |
| Vie | `idea` | `10_PERSONAL/11_JOURNAL/04_RESOURCES/IDEAS/`, `20_PROJECTS/IDEAS/`, `30_INCOME_SOURCE/BUSINESS-IDEAS/` | `Idea.md` |
| Vie | `personal-note` | `10_PERSONAL/11_JOURNAL/04_RESOURCES/NOTES/` | — |
| Vie | `quote` | `10_PERSONAL/11_JOURNAL/04_RESOURCES/QUOTES/` | — |
| Vie | `personal-decision` | *(dossier supprimé le 2026-12-20, voir note du même jour — type sans dossier dédié pour l'instant)* | — |
| Vie | `document` | `15_DOCUMENTS/` | `Document.md` |
| Vie | `routine` | `16_ROUTINES/` | — |
| Vie | `area` | libre | — |
| Travail | `project` | `20_PROJECTS/*/<Projet>/PROJECT.md` | `Project.md` |
| Travail | `handoff` | `<Projet>/HANDOFF.md` | `Handoff.md` |
| Travail | `doc` | `<Projet>/VISION.md`, `ROADMAP.md`, `TASKS.md`… | — |
| Travail | `session` | `<Projet>/SESSIONS/` | `Session.md` |
| Travail | `meeting` | `<Projet>/MEETINGS/` | `Meeting.md` |
| Travail | `review` | libre | `Review.md` |
| Travail | `business` | `30_INCOME_SOURCE/<ENTREPRISE>/BUSINESS.md` | `Business.md` |
| Travail | `person` | `30_INCOME_SOURCE/CLIENTS/`, libre | `Person.md` |
| Travail | `transaction` | `30_INCOME_SOURCE/REVENUE/YYYY/` | `Transaction.md` |
| Connaissance | `moc` | `41_MOC/` | `MOC.md` |
| Connaissance | `evergreen` | `42_EVERGREEN/` | `Evergreen.md` |
| Connaissance | `concept` | `43_CONCEPTS/` | `Concept.md` |
| Connaissance | `model` | `44_MODELS/` | `Concept.md` |
| Connaissance | `research` | `46_RESEARCH/`, `55_RESEARCH/` | `Research.md` |
| Connaissance | `literature` | `47_LITERATURE/` | `Literature.md` |
| Connaissance | `resource` | `40_RESOURCES/<FORMAT>/` | `Resource.md`, `Book.md`, `Video.md` |
| Marchés | `market` | `51_MARKETS/<SYMBOLE>/` | `Market.md` |
| Marchés | `strategy` | `53_STRATEGIES/` | `Strategy.md` |
| Marchés | `trade` | `54_JOURNAL/Trades/YYYY/` | `Trade.md` |
| Marchés | `trading-journal` | `54_JOURNAL/Daily/` | `Trading-Journal.md` |
| IA | `agent` | `00_SYSTEM/AI/AGENTS/`, `AI-STAFF/` | `Agent.md` |
| IA | `skill` `prompt` `workflow` | `00_SYSTEM/AI/…` | — |
| IA | `context` | `00_SYSTEM/CONTEXT/` (`ME.md`, `NOW.md`) | — |
| Système | `system` `dashboard` | `00_SYSTEM/`, `01_DASHBOARD/` | — |
| Système | `inbox` | `50_INBOX/` | `Inbox.md` |

## 3. Cycles de vie (`status`)

| Type | Valeurs |
|---|---|
| `project` | `idea` → `planned` → `active` ⇄ `paused` → `done` → `archived` |
| `business` | `idea` → `active` ⇄ `paused` → `closed` |
| `idea` | `raw` → `exploring` → `promoted` / `dropped` |
| `personal-decision` | `proposed` → `accepted` → `superseded` / `rejected` |
| `concept` `evergreen` `model` `moc` | `seed` → `growing` → `evergreen` |
| `research` | `open` → `in-progress` → `done` |
| `literature` | `in-progress` → `done` |
| `resource` | `to-consume` → `consuming` → `consumed` → `processed` |
| `market` | `watching` / `active` / `inactive` |
| `strategy` | `idea` → `testing` → `active` → `retired` |
| `trade` | `open` → `closed` |
| `transaction` | `pending` → `paid` |
| `agent` | `idea` → `draft` → `active` ⇄ `paused` |
| `inbox` | `to-process` → `processed` |
| `document` | `valid` / `to-renew` / `expired` |
| `skill` `prompt` `workflow` `system` | `draft` → `active` / `stable` |

## 4. Propriétés spécifiques

### Projet — `type: project`
| Clé | Type | Valeurs |
|---|---|---|
| `health` | enum | `on-track` 🟢 · `at-risk` 🟡 · `off-track` 🔴 |
| `outcome` | texte | Résultat vérifiable (Règle 03) |
| `start` / `due` | date | |
| `progress` | nombre | 0 → 100 |
| `repo` | URL | Repository GitHub |

### Entreprise — `type: business`
| Clé | Type | Valeurs |
|---|---|---|
| `stage` | enum | `idea` `validation` `building` `launched` `scaling` |
| `website` | URL | |

### Planning (année/mois/semaine/jour)
Système Personal Management (`10_PERSONAL/11_JOURNAL/01_PLANNING/`) : propriétés propres à chaque type de page (`monthly-plan`, `weekly-plan`, `daily`…), documentées dans `10_PERSONAL/11_JOURNAL/01_PLANNING/SYSTEM_GUIDELINES.md` et `00_SYSTEM/CONFIG/NAMING_CONVENTIONS.md` de ce même dossier. Ne pas dupliquer ici.

### Objectif — anciennement `type: goal`
Les objectifs de vie (1/3/5 ans) sont fondus dans `10_PERSONAL/LIFE_VISION.md` (§ Long-Term Aspirations) depuis le 2026-12-12. Les objectifs opérationnels datés restent dans `10_PERSONAL/11_JOURNAL/01_PLANNING/`.

### Idée personnelle — `type: idea`
`status` (`raw` → `exploring` → `promoted`/`dropped`).

### Décision personnelle — `type: personal-decision`
`date` (`YYYY-MM-DD`), `status` (`proposed` → `accepted` → `superseded`/`rejected`).

### Ressource — `type: resource`
`format` (`book` `course` `video` `article` `paper` `website` `tool` `repo` `prompt` `mcp` `model` `software`), `url`, `author`, `rating` (1-5).

### Marché — `type: market`
`symbol`, `asset_class` (`metal` `crypto` `forex` `index` `stock` `commodity`), `bias` (`bullish` `bearish` `neutral`).

### Stratégie — `type: strategy`
`markets` (liste de liens), `timeframe`, `style` (`scalping` `intraday` `swing`).

### Trade — `type: trade`
| Clé | Type | Valeurs |
|---|---|---|
| `date` | date | |
| `market` | lien | `"[[XAUUSD]]"` |
| `direction` | enum | `long` `short` |
| `strategy` | lien | `"[[Liquidity-Sweep]]"` |
| `setup` | texte | Description courte |
| `timeframe` | texte | `M15`, `H1`… |
| `session` | enum | `asia` `london` `new-york` |
| `entry` `sl` `tp` `exit` | nombre | Prix |
| `risk` | nombre | % du capital risqué |
| `rr_planned` | nombre | R:R prévu |
| `r` | nombre | Résultat en multiples de R (`+2`, `-1`, `0`) |
| `pnl` | nombre | Résultat en devise du compte |
| `result` | enum | `win` `loss` `breakeven` |
| `emotion` | enum | `calm` `confident` `fomo` `fear` `revenge` `greed` `bored` `tired` |
| `mistake` / `lesson` | texte | |
| `screenshot` | lien | `"[[capture.png]]"` |

### Transaction — `type: transaction`
`date`, `flow` (`income` `expense`), `amount` (nombre, positif), `currency` (`EUR`, `USD`, `XAF`…), `category`, `counterparty`, `business`, `project`.

### Agent — `type: agent`
| Clé | Type | Valeurs |
|---|---|---|
| `role` | texte | Mission en une phrase |
| `runtime` | enum | `claude-code` `codex` `gemini` `n8n` `custom` |
| `model` | texte | Modèle préféré |
| `scope` | liste | Dossiers que l'agent peut lire |
| `writes` | liste | Dossiers où il peut écrire |
| `schedule` | texte | `manual`, `daily 07:00`, `weekly sunday 18:00`… |

### Handoff — `type: handoff`
`project` (lien), `updated` (date), `last_agent` (texte).

### Session — `type: session`
`date`, `project` (lien), `agent`, `duration` (minutes).

### Document — `type: document`
`jd_id` (`15.01`), `category`, `expires` (date), `location` (où se trouve l'original). **Jamais** de numéro de pièce, IBAN ou mot de passe dans le vault.

### Inbox — `type: inbox`
`status` (`to-process`), `captured` (date-heure), `source` (`web` `mobile` `email` `agent`…).
