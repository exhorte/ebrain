---
type: session
date: "2026-11-01"
project: "trading-operating-system"
agent: claude-code
duration:
origin: ai
verified: false
created: "2026-11-01"
---

# 🧑‍💻 Un seul compte connecté, échelle de l'interface, diagnostic de la prise de position (ADR 0021)

## Objectif de la session
Suite de la journée : rendre l'interface plus lisible, comprendre pourquoi rien ne s'affichait et où était le formulaire de connexion, n'autoriser qu'un compte connecté à la fois, puis expliquer pourquoi la prise de position n'est pas opérationnelle et quelles limites écrire.

## Ce qui a été fait
- **Échelle** : texte et icônes ≈ 6 % plus grands par un seul réglage de racine (`font-size: 106.25 %`) ; les tailles en pixels fixes converties en `rem` ; vérifié sans débordement à 375 px. Commit `d433f7b`.
- **Cause de « rien ne s'affiche »** : aucun compte enregistré (0 ligne), des squelettes qui ne se remplissent jamais, et le formulaire tout en bas de Settings.
- **ADR 0021** : le cœur refuse un second compte connecté (`another_account_connected`) ; le compte connecté est l'actif ; le formulaire (choix Exness / FTMO en deux cartes) est sur Account et remplace tout écran qui lit un compte quand aucun n'est connecté ; « Rendre actif » supprimé. Commit `3542caf`, PR n°2 mise à jour.
- **Démo Exness enregistrée et connectée** depuis le formulaire (capital 10 000 $ confirmé comme annoncé, profil FTMO 2-Step, sans mot de passe) : équité, solde, portes de risque, liaison MT5 s'affichent.
- **Diagnostic de la prise de position** (lu sur le cœur) : 5 contrôles d'autonomie sur 16 échouent — pas d'agent connecté (kill switch, battement), S01 sans évaluation ni sortie (TD-09), limites non écrites par l'utilisateur. Le `.ex5` de l'agent date du 2026-09-26 ; le protocole ne porte que `OPEN` au marché.
- **Limites expliquées** une à une avec les valeurs en vigueur ; deux écarts trouvés de mon côté et un oubli de l'ADR 0015.
- Mesuré : pytest 2 238 passés, 15 ignorés (passage complet de fin de journée) ; vitest 223 ; tsc, eslint, ruff, mypy propres ; les 11 écrans répondent 200.

## Décisions
- Un seul compte connecté à la fois, imposé par le cœur (décision de l'utilisateur).
- Le formulaire vit sur Account ; aucun écran de lecture ne reste muet sans compte.
- Pas de contournement du refus de la couche de permissions pour arrêter les conteneurs d'autres projets.

## Problèmes rencontrés
- L'arrêt de `jobart-*` et `dossier-db-1` refusé : ports alternatifs 3001 / 8001 / 5434.
- « Positions par symbole : 1 » n'est appliquée nulle part ; la limite hebdomadaire n'est pas modifiable dans Settings ; les arrêts 20 R et 50 trades (ADR 0015) ne sont pas construits.
- Le chemin de connexion avec mot de passe reste à éprouver par l'utilisateur.

## Prochaines actions
- [ ] Exhorte : relire et enregistrer les limites dans Settings, trancher risque ouvert 2 % / corrélée 1,5 % / 200 $ / grille.
- [ ] Exhorte : compiler l'agent 1.11 et l'attacher ; tester une fois la connexion avec mot de passe.
- [ ] Exhorte : relire et fusionner la PR n°2.
- [ ] Phase 3 après son ADR (protocole d'ordres et Position Manager) ; corriger les deux écarts de limites.

## Fichiers modifiés
- `04_code/` : `components/{accounts,shell}/…`, `lib/accounts/{connect,connected}.ts`, `app/globals.css`, `python/trading_os/services/accounts.py`, tests, ADR 0021, `context/project/{state,session-log,roadmap}.md`
- Vault : `HANDOFF.md` (réécrit), `03_project_monitoring/Suivi.md`, cette note
