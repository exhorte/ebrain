---
type: architecture
title: Écosystème — frontières entre les produits et le commun
origin: ai
agent: claude-code
verified: false
created: 2026-12-06
updated: 2026-12-06
---

# Écosystème

Le dossier `EXPONENTVALUE_FINANCIAL/` contient et organise deux produits. Il n'est pas un troisième produit : ni code, ni base de données, ni utilisateurs.

## 1. Carte

```
                    ExponentValue Financial (workspace)
         ┌───────────────────────┼────────────────────────┐
   exponance/               shared/ (standards,       audexa/
   Financial Management    glossaire, textes          AI Financial Audit
   - son code              officiels, principes)      - son code
   - sa base de données    aucun code à ce jour       - sa base de données
   - son déploiement                                  - son déploiement
   - ses agents                                       - ses agents
```

## 2. Ce qui est commun aujourd'hui (et pourquoi)

| Élément commun | Emplacement | Justification |
|---|---|---|
| Standards de code, de documentation, de sécurité | `shared/standards/` | Mêmes exigences de qualité pour deux produits financiers |
| Protocole agentique (délégation, transfert) | `shared/standards/AGENTIC_WORKFLOW.md` | Même outil (Claude Code), même méthode |
| Guide d'analyse des dépôts externes | `shared/standards/REPOSITORY_ANALYSIS_GUIDE.md` | Même procédure juridique et technique |
| Principes d'architecture financière (multi-pays, montants, traçabilité) | `shared/architecture/` | Exigences métier identiques |
| Glossaire OHADA / UEMOA / audit | `shared/documentation/GLOSSARY.md` | Même vocabulaire |
| Index des textes officiels communs | `shared/resources/OFFICIAL_SOURCES.md` | SYSCOHADA, OHADA, BCEAO, CDP concernent les deux produits |
| 3 agents transversaux | `.claude/agents/` | Cohérence de l'écosystème, recherche technique, revue sécurité et qualité |
| 11 skills communes | `.claude/skills/` | Mêmes méthodes dans les deux produits |

## 3. Ce qui n'est pas commun (volontairement)

- **Code applicatif, base de données, déploiement, authentification** : propres à chaque produit.
- **Spécifications, roadmap, tâches, décisions de produit** : dans `<produit>/.project/`.
- **Dépôts externes** : chaque produit a son `resources/repositories/` ; un dépôt utile aux deux est indexé dans chacun, avec un seul clone physique possible (voir l'index).

## 4. Interfaces possibles entre produits (non décidées)

À étudier seulement si un besoin apparaît, et par ADR :
- Exponance exporte des données comptables (grand livre, balance, FEC-like) qu'Audexa importe **par fichier**, comme celles de n'importe quel logiciel comptable. Aucun couplage direct.
- Paquets communs versionnés (ex. : modèle de plan comptable SYSCOHADA, normalisation des montants) dans `shared/packages/`, publiés et consommés par version figée.

## 5. Règle de vérification

Le script `scripts/check-structure.ps1` cherche les chemins relatifs vers l'autre produit dans `src/`, `tests/`, `infrastructure/` et `scripts/`, hors README. Il ne détecte pas une dépendance d'une autre forme (paquet, API, base) : la revue d'architecture s'en charge.
