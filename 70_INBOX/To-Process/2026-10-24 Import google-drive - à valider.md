---
type: inbox
status: to-process
captured: "2026-10-24 16:27"
source: agent
created: "2026-10-24"
origin: ai
agent: claude-code
verified: false
---

# Import du dossier google-drive — à valider

Import du dossier `C:\Users\exhorte\Downloads\google-drive` (115 fichiers, 288 Mo) le 2026-10-24. **Copie uniquement** : rien n'a été déplacé ni supprimé dans `Downloads`. Chaque fichier copié a été vérifié par SHA-256 (112 sur 112 identiques à la source). Projet concerné : [[20_PROJECTS/ACTIVE/ebrain_os/PROJECT|ebrain_os]].

## Où est quoi

| Source | Destination | Fichiers |
|---|---|---|
| `library/` (livres) | `60_RESOURCES/BOOKS/{Personal-Development, Trading, Productivity}/` + 1 fiche par livre | 8 |
| `school_documents/.../UML_2_...pdf` | `60_RESOURCES/BOOKS/Software/` | 1 |
| `certifications/udemy/Your_ACQ_...pdf` | `60_RESOURCES/COURSES/Business/` | 1 |
| `hiring/` | `20_PROJECTS/PERSONAL/Recherche-Emploi/` (CV dans `DOCUMENTATION/CV/`, notes dans `RESEARCH/`) | 32 |
| `migration_international/.../cv` | `20_PROJECTS/PERSONAL/Migration-Internationale/DOCUMENTATION/Campus-France/CV-Master-IA/` | 4 |
| `viualization/` + `picture_remember/` | `10_LIFE/11_IDENTITY/Visualization/{See-It, Think, Remember}/` | 14 |
| `school_documents/school/isi/soutenance/` | `80_ARCHIVE/Projects/ISI-Soutenance/` | 7 |
| Pièces d'identité, diplômes, relevés, certificats, banque, paie, contrat, MT5, scans | **`11_LIFE_PRIVATE/`** (dans le vault, exclu de Git, voir plus bas) | 45 |

## Pourquoi un dossier privé séparé : `11_LIFE_PRIVATE`
[[Documents-Index]] dit que les originaux sensibles restent dans un **stockage chiffré** et que le vault ne garde que des fiches index. Je les avais d'abord mis dans `C:\Ebrain_os\ebrain-private\`, hors vault. À ta demande (2026-10-24) ils sont maintenant dans **`11_LIFE_PRIVATE/`**, à la racine du vault (mêmes catégories que `10_LIFE/15_DOCUMENTS/` + `Unsorted/`). Protections : exclu de Git (`.gitignore`), exclu des fichiers indexés d'Obsidian, marqué « ne pas lire » pour les agents dans `AGENTS.md`. **Il n'est pas chiffré**, et si le vault est synchronisé autrement que par Git (Drive, Syncthing, Obsidian Sync), il part avec. Détails dans son `LISEZ-MOI.md`.

Conséquence : le texte de confidentialité de [[Documents-Index]] (« le vault contient des fiches index, pas les documents eux-mêmes ») n'est plus exact. À réécrire par toi.

## À décider
- [ ] **Chiffrer** `11_LIFE_PRIVATE` (Cryptomator, VeraCrypt) ou l'exclure de toute synchronisation hors Git.
- [ ] Réécrire le texte de confidentialité de [[Documents-Index]].
- [ ] **Trier les 7 scans du 2024-11-02** (`11_LIFE_PRIVATE/Unsorted/Scans-2024-11-02/`) : je ne les ai pas ouverts, je ne sais pas ce que c'est.
- [ ] Définir l'**outcome** des projets `Recherche-Emploi` et `Migration-Internationale` (Règle 03). Je n'en ai pas inventé.
- [ ] Confirmer que `compus_france` = **Campus France** et que `04.10.2026` / `10.10.2026` se lisent jour.mois.année (cohérent avec la note `cv-par-cible` qui cite le 2026-10-04).
- [ ] `ACTIVE/` contient 13 projets pour une limite de 5 ([[NAMING-CONVENTIONS]]). Les deux nouveaux projets sont dans `PERSONAL/`.
- [ ] Les deux zips de soutenance (153 Mo + 44 Mo) contiennent probablement du **code** : Règle 06, il devrait vivre sur GitHub. Ils sont dans `80_ARCHIVE/Projects/ISI-Soutenance/` et exclus de Git (> 100 Mo pour l'un).
- [ ] Supprimer `Downloads\google-drive` une fois tout vérifié (c'est à toi de le faire).

## Fiches index Johnny.Decimal (18 créées le 2026-10-24)
Créées dans `10_LIFE/15_DOCUMENTS/<catégorie>/15.xx Nom.md` avec le template Document, `origin: ai`, `verified: false` et `expires` vide. Aucun numéro de pièce, de compte ou de confirmation n'y figure. **Les identifiants sont à valider** : un identifiant `15.xx` ne se réutilise jamais, donc renomme ou supprime une fiche avant de t'y fier. Renseigne `expires` et l'emplacement physique pour chacune.

| ID proposé | Document | Dossier |
|---|---|---|
| 15.01 | Passeport | Identity |
| 15.02 | Acte de naissance | Identity |
| 15.03 | Signature (PDF + PNG) | Identity |
| 15.10 | BEPC | Education |
| 15.11 | Baccalauréat (attestation + relevé) | Education |
| 15.12 | Licence 1 (attestation, inscription, relevés S1-S2) | Education |
| 15.13 | Licence 2 (relevés S3-S4) | Education |
| 15.14 | Licence 3 (attestation, relevés S5-S6) | Education |
| 15.20 | Certificat « Intelligence artificielle pour tous » | Certificates |
| 15.21 | Attestation FORCE-N, Traitement des données niveau 1 (juillet 2024) | Certificates |
| 15.22 | Certificats Udemy (7) | Certificates |
| 15.23 | Certificat Majorel | Certificates |
| 15.30 | Banque SG | Administrative |
| 15.31 | Banque UBA (comptes courant et épargne, relevés) | Administrative |
| 15.32 | Compte de trading MT5 | Administrative |
| 15.33 | Bulletins de paie FSS | Administrative |
| 15.34 | Démarche DV-Lottery | Administrative |
| 15.50 | Contrat Troov | Important |

## Nettoyage fait pendant le classement
- Dossiers corrigés : `viualization` → `Visualization`, `compus_france` → `Campus-France`, `dv_lotery` → `DV-Lottery`, `personal developement` → `Personal-Development`.
- `library/visualization/` contenait deux livres sur les habitudes (Tiny Habits, Un rien peut tout changer) : reclassés dans `BOOKS/Productivity/`.
- Fichiers renommés : livres sans identifiants de site ni hash (noms trop longs pour Windows), certificats Udemy nommés d'après le titre du cours et la date lus sur le certificat, suffixes `(1)` et `(2) (1) (1)...` retirés, `stavk` → `stack`.
- **3 doublons exacts non copiés** (restent dans `Downloads`) : `Certificat.pdf` (= Traitement des données niveau 1), `305010033643.PDF` (= UBA COMPTE COURANT...), `BABOKA MBOUMBA EXHORTE JEAICK AMEN.PDF` (= UBA comte EPARGNE...).
- Dossiers sources vides non recréés : `bourse_etudes`, `sup_info`.
- `.gitignore` du vault complété : livres PDF, PDF de cours, zips d'archive et dossiers de CV exclus de Git.

## À savoir
- Les 5 notes importées dans `Recherche-Emploi` n'ont pas de propriétés YAML (elles ne s'affichent pas dans les Bases) et citent d'anciens chemins `C:\Ebrain\...`. Je ne les ai pas modifiées.
- Les 10 fiches de ressources créées sont `origin: ai`, `verified: false` : elles ne contiennent que ce qui est lisible dans le nom du fichier.
