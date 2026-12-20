# Décisions transverses (ADR)

Ce dossier ne contient que les décisions qui concernent **l'écosystème** (les deux produits ou l'environnement). Les décisions d'un produit vont dans `<produit>/.project/architecture/decisions/`.

| ADR | Titre | Statut |
|---|---|---|
| [ADR-0001](ADR-0001-two-independent-products.md) | Deux produits indépendants dans un workspace commun | proposed |
| [ADR-0002](ADR-0002-agentic-environment.md) | Organisation de l'environnement agentique Claude Code | proposed |
| [ADR-0003](ADR-0003-tech-stack-as-hypotheses.md) | Stack technique : hypothèses à valider par produit | proposed |

## Modèle

```markdown
# ADR-NNNN — Titre
- Statut : proposed | accepted | superseded par ADR-XXXX | rejected
- Date : YYYY-MM-DD
- Décideur : Exhorte
- Portée : écosystème | exponance | audexa

## Contexte
## Options étudiées (avec avantages, inconvénients, sources)
## Décision
## Conséquences (positives, négatives, à surveiller)
## Validation (qui, quand, comment)
```

Règle : un agent rédige en `proposed` ; seul Exhorte passe un ADR en `accepted`. Un ADR accepté n'est jamais modifié sur le fond : on le remplace par un nouvel ADR.
