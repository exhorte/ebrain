---
name: workspace-maintenance
description: "Maintenance de l'environnement : documentation et liens, agents, skills, règles, permissions settings.json, scripts PowerShell de contrôle. À utiliser pour modifier la configuration Claude Code du workspace ou d'un produit, réécrire un README ou corriger des documents incohérents."
---

# workspace-maintenance

> Chemins `shared/…` et `.project/RESEARCH/` relatifs à la racine du workspace ; depuis un produit, les préfixer par `../`.

**Objectif** : garder un environnement simple, cohérent et vérifié.

## Quand l'utiliser
- Modification d'un fichier de `.claude/`, d'un script de `scripts/` ou de la documentation de structure.

## Étapes
1. Vérifier la fonctionnalité dans la documentation officielle de Claude Code ; ne jamais inventer une option.
2. Chercher d'abord à réutiliser ou réduire : pas de nouvel agent sans accord d'Exhorte (13 au total), une skill seulement pour une compétence réutilisée.
3. Permissions : pas d'autorisation générale, pas de mode de contournement ; tester un cas autorisé, un cas avec confirmation et un cas refusé.
4. Aucun hook sans besoin concret et décision d'Exhorte.
5. Documentation : un seul emplacement par information, liens valides, `CLAUDE.md` court ; ne pas changer le fond d'une décision ou d'un état.
6. Chercher les références aux éléments renommés ou supprimés et les corriger.
7. Lancer `scripts/check-structure.ps1` et, pour les agents et skills, `scripts/check-discovery.ps1`.

## Sources
- `.project/RESEARCH/CLAUDE_CODE_CAPABILITIES.md`
- `shared/standards/DOCUMENTATION_STANDARDS.md`

## Livrables
- Fichiers modifiés, sortie des contrôles

## Critères de validation
- Contrôles sans erreur.
- Configuration « valide » distinguée de « vérifiée en session ».
