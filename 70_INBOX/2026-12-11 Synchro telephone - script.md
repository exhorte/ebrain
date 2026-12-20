---
type: note
status: inbox
origin: ai
agent: claude-code
verified: false
created: 2026-12-11
---

# Synchro du vault vers le téléphone (A06)

Script : `00_SYSTEM/SCRIPTS/sync-telephone.ps1`. Pour le lancer, double-clique sur `00_SYSTEM/SCRIPTS/Sync-Telephone.cmd` (PowerShell 7 requis).

- Sens unique, du PC vers `Internal storage\ebrain`. Le téléphone doit être branché en USB, mode « Transfert de fichiers ».
- Le script n'envoie que les fichiers nouveaux ou modifiés. Avant d'être remplacée, l'ancienne version du téléphone est déplacée dans `%USERPROFILE%\ebrain_telephone_sauvegardes\<date>`.
- Exclus : `20_PROJECTS/ACTIVE`, `30_BUSINESS/EXPONENTVALUE/PROJECTS`, `11_LIFE_PRIVATE`, `.obsidian`, les dossiers `.git`, `node_modules` et `.venv`, et tout dossier de plus de 250 Mo (aujourd'hui `60_RESOURCES/BOOKS`).
- `-Simulation` affiche ce qui serait copié, sans rien toucher sur le téléphone.
- Limite connue : les modifications faites sur le téléphone ne reviennent pas sur le PC.

Rattachement : [[00_SYSTEM]]. À classer dans la documentation système si Exhorte valide.
