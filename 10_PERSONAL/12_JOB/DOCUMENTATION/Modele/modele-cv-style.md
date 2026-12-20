---
type: doc
title: "Modèle général de CV — style par défaut (défini le 2026-10-20)"
kind: "modèle de CV"
project: "[[10_PERSONAL/12_JOB/PROJECT|JOB]]"
created: 2026-10-20
updated: 2026-10-27
source: "Projet claude.ai « job applyer » — claude/modele-cv-style.md (copie du 2026-10-27)"
origin: ai
agent: claude
verified: false
---

# Modèle général de CV — style par défaut (défini le 2026-10-20)

Statut : c'est le style par défaut de tous les CV d'Exhorte BABOKA MBOUMBA pour les offres d'emploi, de stage et d'alternance, en français comme en anglais. Il est tiré du CV « Wizall Money » que l'utilisateur a retouché à la main et fourni le 2026-10-20 (Word et PDF). À partir de cette date, chaque nouveau CV s'y conforme, sauf demande contraire explicite. Le modèle ne change que l'habillage : le contenu, les règles d'honnêteté (aucune compétence, expérience ou certification inventée ; aucun des termes exclus listés dans `claude/cv-par-cible.md` et `claude/cv-maitre-fr.md`) et la limite d'une page restent ceux du projet.

Fichiers liés : `claude/modele-cv-generateur.md` (code qui reproduit ce style, icônes incluses, et méthode de contrôle de la mise en page) ; `claude/cv-maitre-fr.md` (contenu de référence) ; `claude/cv-par-cible.md` (CV par cible, faits avant ce modèle) ; `claude/drive-dev-index.md` (arborescence et identifiants Drive).

Fichier de référence : `CV_Exhorte_BABOKA_MBOUMBA_Wizall-Money.docx`, dossier Drive « cv stage », ID 11FyFmWClpVw8izhoHhkpRjV2nLq8OR9W, 56 696 octets, modifié le 2026-10-20 à 18:24 UTC. L'export PDF fait par Word a été joint à la conversation mais n'est pas sur le Drive. L'ancien identifiant 1ZYYhOeQRHGycZSyutzdhOB3RVQZhrDYG (de l'index du 2026-10-20 matin) ne répond plus.

## Résumé express (à appliquer à chaque CV)

- Page A4, une seule page ; marges haut et bas 1,13 cm, gauche et droite 1,40 cm.
- Calibri partout ; corps 9,5 pt, noir, interligne 1,15, aucun espace avant ni après les paragraphes.
- Nom en 20 pt gras centré, intitulé en 12 pt centré, puis deux lignes de coordonnées centrées avec six icônes noires et des liens bleus 0563C1 sans soulignement.
- Titres de section : 10 pt gras, capitales, espacement des caractères +1 pt, noir, alignés à gauche ; trait gris D1D1D1 de 1,5 pt sur toute la largeur juste dessous ; environ 12 pt de blanc avant chaque titre.
- Ligne d'entrée : « Rôle — Organisation » en gras, date ou mention en gris 595959 alignée à droite ; pile technique en italique gris 595959 avec « · » ; puces « • » bleu marine 1F3864 (texte noir, retrait 0,64 cm) ; liens du corps bleus 0563C1 soulignés ; « Code : … | Démo : … ».
- Sept sections dans cet ordre : PROFIL, COMPÉTENCES TECHNIQUES, EXPÉRIENCE PROFESSIONNELLE, PROJETS, FORMATION, FORMATIONS COMPLÉMENTAIRES, LANGUES ET CENTRES D'INTÉRÊT.
- Ni tableau, ni colonne, ni zone de texte : texte courant, tabulation droite et icônes en ligne (compatibilité ATS).

## 1. Page

| Élément | Valeur |
|---|---|
| Format | A4, 11 906 × 16 838 twips (21,0 × 29,7 cm) |
| Marges haut et bas | 640 twips (32 pt, 1,13 cm) |
| Marges gauche et droite | 794 twips (39,7 pt, 1,40 cm) |
| Largeur utile | 10 318 twips (515,9 pt, 18,2 cm) |
| Pages | 1 ; pas d'en-tête ni de pied de page |
| Police | Calibri partout (le thème Aptos du fichier n'est pas utilisé) |
| Langue | fr-FR ; en-GB pour un CV anglais |

Typographie française : espace insécable avant « : », « ; », « ! », « ? » et dans les guillemets (« Wizall Money » reste sur une ligne) ; apostrophe courbe ’ ; tiret demi-cadratin avec espaces pour les périodes (« févr. 2026 – avr. 2026 ») et cadratin pour « Rôle — Organisation ».

## 2. Texte : tailles, graisses, couleurs, alignements

| Élément | Taille | Style | Couleur | Alignement |
|---|---|---|---|---|
| Nom | 20 pt | gras | noir | centré |
| Intitulé du CV (rôle — spécialités) | 12 pt | normal | noir | centré |
| Espaceur sous l'intitulé | 1 pt | paragraphe vide | — | centré |
| Coordonnées (2 lignes) | 9,5 pt | normal ; liens non soulignés | noir ; liens 0563C1 | centré |
| Titre de section | 10 pt | gras, capitales saisies, +1 pt entre les lettres | noir | gauche |
| Corps de texte (profil, lignes de détail) | 9,5 pt | normal | noir | gauche |
| Libellé (« Backend : », « Langues : ») | 9,5 pt | gras | noir | — |
| Ligne d'entrée « Rôle — Organisation » | 9,5 pt | gras | noir | gauche |
| Date ou mention de la ligne d'entrée | 9,5 pt | normal | gris 595959 | droite (tabulation droite à 10 318 twips) |
| Pile technique, ligne d'accroche | 9,5 pt | italique | gris 595959 | gauche |
| Puces | « • » | — | bleu marine 1F3864 (le texte reste noir) | retrait gauche 360 twips (0,64 cm), suspendu 360 |
| Liens du corps (Code, Démo, dépôts) | 9,5 pt | soulignés | bleu 0563C1 | — |
| Libellés « Code : » et « Démo : » | 9,5 pt | normal | noir | — |

Une seule taille dans tout le corps (9,5 pt) : les dates, piles et sous-lignes ne sont pas réduites, seulement grisées. Le noir est la couleur de tout le texte ; le bleu marine ne sert qu'aux puces et le bleu 0563C1 qu'aux liens.

## 3. En-tête

Deux lignes centrées, dont les éléments sont séparés par quelques espaces et aucun symbole :

- Ligne 1 : [épingle] Dakar, Sénégal ; [téléphone] +221 78 711 79 99 ; [enveloppe] exhortemboumbaba@gmail.com ; [GitHub] github.com/exhorte.
- Ligne 2 : [LinkedIn] linkedin.com/in/exhorte-baboka-boumba ; [globe] exhorte.dev.

Règles : pas de séparateur « · » ni « | » entre les éléments (environ 4 à 8 espaces ordinaires) ; chaque icône est collée à gauche de son texte (écart de 0 à 2,5 pt) ; le texte affiché omet « https:// » et « www. » ; liens bleus 0563C1, non soulignés dans l'en-tête.

| Élément | Icône | Taille (pt) | Cible du lien |
|---|---|---|---|
| Localisation | épingle de carte | 7,75 | — |
| Téléphone | combiné | 8,75 | `tel:+221787117999` |
| E-mail | enveloppe | 7,8 | `mailto:exhortemboumbaba@gmail.com` |
| GitHub | logo GitHub | 10,05 | `https://github.com/exhorte` |
| LinkedIn | « in » | 9,65 | `https://www.linkedin.com/in/exhorte-baboka-boumba/` |
| Site web | globe | 8,27 | `https://exhorte.dev/` |

Les icônes sont noires (#000000 pur), monochromes, sur fond transparent. Dans le modèle, cinq d'entre elles viennent de la bibliothèque d'icônes de Word (images flottantes placées à la main) et le logo GitHub est une image en ligne identique au fichier `github-icon.png` du dossier Drive « resource ». Le générateur utilise les mêmes glyphes, en ligne (voir §8).

## 4. Titres de section et traits de séparation

- Titres en français : PROFIL ; COMPÉTENCES TECHNIQUES ; EXPÉRIENCE PROFESSIONNELLE ; PROJETS ; FORMATION ; FORMATIONS COMPLÉMENTAIRES ; LANGUES ET CENTRES D'INTÉRÊT. En anglais : PROFILE ; TECHNICAL SKILLS ; PROFESSIONAL EXPERIENCE ; PROJECTS ; EDUCATION ; ADDITIONAL TRAINING ; LANGUAGES AND INTERESTS.
- Mise en forme : 10 pt, gras, capitales tapées (pas l'attribut « majuscules »), espacement des caractères +1 pt, noir, alignés à gauche, interligne 1,15.
- Trait de séparation : ligne horizontale de 1,5 pt (19 050 EMU), couleur D1D1D1 (le gris clair « Arrière-plan 2 » E8E8E8 du thème, assombri de 10 %), sur toute la largeur utile (514,95 à 516,75 pt selon le trait), du bord gauche au bord droit des marges, une par section (sept en tout). Elle se trouve environ 10 à 11,5 pt sous le haut du paragraphe du titre, soit à peu près 0,5 pt sous la ligne de base des capitales : le titre et son trait forment un seul bloc.
- Aucun trait ailleurs (ni sous le nom, ni entre les entrées).

## 5. Espacements verticaux

- Pas de l'interligne du corps : 13,3 pt (Calibri 9,5 pt, interligne multiple 1,15). Aucun espace avant ni après les paragraphes, hors titres.
- Avant chaque titre : un blanc d'environ 11,7 pt (un paragraphe vide dans le modèle ; 12 pt « espace avant » dans le générateur). Entre la dernière ligne d'une section et le titre suivant : environ 25 pt de haut de ligne à haut de ligne.
- Titre → première ligne de la section : 13,9 pt de haut de ligne à haut de ligne.
- Haut de page → haut du nom : 36,1 pt.
- Entrées successives (expérience, projet, formation) : aucun blanc entre elles ; c'est la ligne en gras qui les sépare visuellement.
- Réserve en bas de page dans le modèle de l'utilisateur : environ 8 pt seulement (dernière ligne à y = 801,9 pt, limite à 809,9 pt). Le modèle est plein : une ligne de plus fait déborder sur une deuxième page. Pour tout CV : une page, 6 à 7 pt de réserve au minimum (méthode de mesure dans `claude/modele-cv-generateur.md`).
- Hauts des titres dans le PDF de Word (contenu Wizall) : y = 117,0 / 195,5 / 301,2 / 406,9 / 619,5 / 726,2 / 778,6 pt. Ces repères ne valent que pour ce contenu ; ils servent à étalonner le générateur.

## 6. Sections et motifs de lignes

1. **PROFIL** : un paragraphe de 4 à 5 lignes, texte noir, sans puce. Dernière phrase personnalisée : « Je recherche un stage de développeur chez <Entreprise>, à Dakar. » (nom de l'entreprise sans coupure de ligne dans le nom).
2. **COMPÉTENCES TECHNIQUES** : six lignes, libellé en gras suivi de « : » puis les valeurs séparées par des virgules. Libellés et ordre du modèle : Frontend & mobile ; Backend ; Langages ; Données ; DevOps & outils ; IA & LLM. L'ordre peut être adapté à la cible (IA & LLM en tête pour un poste IA) ; les libellés ne changent pas.
3. **EXPÉRIENCE PROFESSIONNELLE** : ligne d'entrée en gras « Rôle — Organisation » avec la période grise à droite (« févr. 2026 – avr. 2026 », « 2026 – aujourd'hui ») ; pour ExponentValue, ligne d'accroche : « Produits IA et automatisation pour les PME d'Afrique de l'Ouest » en italique gris, puis « . Produit phare : Vozel, dictée vocale desktop pour Windows. » en texte normal (« Produit phare » n'est pas en gras) ; ensuite des puces.
4. **PROJETS** : ligne d'entrée « Projet — sous-titre » en gras avec la mention grise à droite (« Projet de fin d'études · 2026 », « Projet personnel », « Projet académique (L3) ») ; ligne de pile en italique gris, éléments séparés par « · » ; ligne « Code : lien  |  Démo : lien » (deux espaces de chaque côté du « | ») ; pour un projet sans démo, la pile et le lien tiennent sur une ligne : « pile | lien », espaces simples ; puis les puces. Particularité reproduite : dans Tontyn, la première ligne (« Architecture 3-tiers exposant 56 endpoints REST : … ») est un paragraphe sans puce, les suivantes ont une puce.
5. **FORMATION** : ligne d'entrée « Diplôme — École » avec la période grise ; deuxième ligne en texte normal sans puce (« Diplôme obtenu · Mémoire sur … ») ; ligne « **Enseignements :** … » ; SUP'INFO : ligne d'entrée avec « 2023 – 2025 · mention Bien » en gris à droite, puis une ligne de matières en italique gris.
6. **FORMATIONS COMPLÉMENTAIRES** : une ligne par organisme, libellé gras (« Udemy : », « FORCE-N : »).
7. **LANGUES ET CENTRES D'INTÉRÊT** : une seule ligne : « **Langues :** français (langue maternelle), **anglais** (intermédiaire)  |  **Centres d'intérêt :** course à pied, échecs » (« anglais » en gras, deux espaces de chaque côté du « | »).

Les lignes de réalisation sont des puces (« • » bleu marine). Les contenus (formulations, chiffres, technologies défendables) viennent de `claude/cv-maitre-fr.md` et `claude/cv-par-cible.md` ; ce document ne les fixe pas.

## 7. Défauts du fichier de référence à ne pas reproduire

- Titre « LANGUES ET CENTRES D'INTÉRÊ » : le T final manque. À corriger dans le fichier Wizall avant tout envoi.
- Le lien du téléphone est `mailto:+221…` : il doit être `tel:+221787117999`.
- Un « · » traîne à la fin de la ligne 1 des coordonnées.
- Les dates sont alignées avec des suites d'espaces, et ExponentValue utilise une section à deux colonnes pour placer la sienne : fragile (une police de remplacement décale tout). Utiliser une tabulation droite.
- Les deux derniers traits de séparation sont légèrement inclinés (retournés verticalement) ; les icônes flottantes et les traits sont posés à la main.
- Paragraphes vides de tailles inégales (9 pt et 9,5 pt) ; langue en-US sur quelques passages ; mot orphelin « DevOps. » seul sur la dernière ligne de « Enseignements ».
- La page est pleine à 8 pt près : tout ajout casse la mise en page.

## 8. Icônes et dossiers Google Drive

Dossiers donnés par l'utilisateur le 2026-10-20 (propriétaire exhortemboumbaba@gmail.com) :

| Dossier | ID | Lien |
|---|---|---|
| resource (icônes) | 1hKXLLZran08NCVQ5ZfiiMFQaCljOW4YN | https://drive.google.com/drive/folders/1hKXLLZran08NCVQ5ZfiiMFQaCljOW4YN |
| dev (CV) | 19Fpd3BwcMFL8_YZxpGtyZXG6iwJUjR_K | https://drive.google.com/drive/folders/19Fpd3BwcMFL8_YZxpGtyZXG6iwJUjR_K |
| hiring | 1ZgSKQ-73jtOg8SvYxmHPACGuu4CQm8O0 | https://drive.google.com/drive/folders/1ZgSKQ-73jtOg8SvYxmHPACGuu4CQm8O0 |

Arborescence : hiring > cv (ID 1WKPNKzUk9MhjCLUoyR9Njfkkl-xX_cfk) > dev > { cv par cible (1VGKlhMUTWDRFe3iAg4uUT98OoI34ZhZ9), cv stage (1F7HdFRq1V-i2j50XEdf7ow19jQt20csl), cv general (1au8jAXjK8715RFlHz9fRiZOAJR5QxLZt), resource (1hKXLLZran08NCVQ5ZfiiMFQaCljOW4YN) }. « hiring » contient aussi un dossier « research » (ID 1apThLSwYe4Du4UDQcJYj7nnS1LF33olR), non ouvert.

Contenu du dossier « resource » (9 PNG, créés le 2026-10-20, lus en lecture seule : aucun fichier téléchargé, l'apparence des images n'a donc pas été vérifiée) :

| Fichier | ID Drive | Taille | Rôle dans le modèle |
|---|---|---|---|
| maps-pin-black-icon.png | 1lfvRBdhenOeiUPNvYXWG0U2vfzN3I5W5 | 11 329 o | localisation |
| phone-call-icon.png | 14fcwmH3-DKMpj-fZZ-b1_o2f53BNzNTH | 10 759 o | téléphone |
| envelope-icon.png | 1QgWIl875idPNnaKeFjh3Afnvv40N9uHc | 5 091 o | e-mail |
| github-icon.png | 1qqk8VY5Yq1ETcMraj6KaYLlyh_jlE8ZH | 16 094 o | GitHub (même taille que l'image du modèle) |
| linkedin-square-icon.png | 1rQQ3korGQxSQFVlIq5YsH5K6plZOPnzV | 9 442 o | LinkedIn |
| world-globe-line-icon.png | 1yjC4ABm_C9ZyZer6J2UA1QUEbmwOQpEZ | 18 822 o | site web |
| external-link-icon.png | 1cNVaE1RZ7xXAPvZBJSUXTAoGKVu5d3QQ | 5 128 o | non utilisé dans le modèle |
| link-hyperlink-icon.png | 1lwfTaK2eBZq96ssaAcAiwDWuCS_-nAlJ | 9 954 o | non utilisé dans le modèle |
| popup-link-icon.png | 1qR36-l45zZ2rOb9QnDLmYooeAdTX6ofQ | 6 089 o | non utilisé dans le modèle |

Les cinq autres icônes du modèle (épingle, téléphone, enveloppe, LinkedIn, globe) ont une taille d'octets différente de ces PNG : elles viennent de la bibliothèque d'icônes de Word, non du dossier. Pour générer les CV, le code de `claude/modele-cv-generateur.md` embarque les six glyphes du modèle en 64 × 64 px (RGBA, noir sur transparent). Télécharger les PNG du dossier « resource » (par exemple pour remplacer ces glyphes) demande l'accord de l'utilisateur à chaque session : annoncer le nom, la source et la taille avant de le faire.

## 9. Appliquer le modèle à un nouveau CV

1. Partir du contenu de `claude/cv-maitre-fr.md` et de l'offre : mots-clés ATS, ordre des sections et des puces, aucune invention, aucun terme exclu.
2. Construire le CV avec le générateur (`claude/modele-cv-generateur.md`) : une variante de contrôle (`WORDLIKE=1`) pour vérifier la page et la réserve, puis le fichier à livrer (`WORDLIKE=0`).
3. Valider le .docx (`validate.py`), vérifier les liens (`tel:`, `mailto:`, `https:`), l'orthographe des titres (« INTÉRÊT » complet), les espaces insécables, l'extraction du texte (ordre de lecture ATS).
4. Convertir en PDF pour un coup d'œil visuel (LibreOffice peut afficher 2 pages là où Word en affiche 1 ; la variante de contrôle tranche).
5. Livrer le .docx (et le PDF si utile), déposer une copie dans le dossier de l'utilisateur (« Ebrain ») et mettre à jour `claude/suivi-candidatures.md` s'il s'agit d'une candidature précise.
6. CV anglais : titres, dates (« Feb. 2026 – Apr. 2026 »), « Dakar, Senegal » et libellés traduits ; le signaler à l'utilisateur.

## 10. Ancien style (CV faits avant le 2026-10-20)

Pour reconnaître les anciens fichiers (les 7 CV par cible, Stars Investment Group, Baamtu, Jàppandal, InTouch, CTIC Dakar et l'ancienne version Wizall) : en-tête aligné à gauche, nom en 20 pt gras bleu marine 1F3864, intitulé en 12,5 pt gras gris foncé 2F2F2F, coordonnées sans icônes séparées par « · » ; titres de section en 10,5 pt gras bleu marine avec un filet de 0,75 pt de même couleur ; gris 555555 ; liens 1F4E9E ; dates et mentions en 9 pt ; interligne simple ; puces bleu marine à retrait 300/200 twips. Ces fichiers ne sont pas refaits d'office : on les régénère dans le nouveau style quand l'utilisateur le demande.

## Journal

- 2026-10-20 : modèle défini à partir du .docx et du .pdf fournis ; valeurs relevées dans le XML et dans le PDF de Word (tailles, couleurs, espacements, trait de 1,5 pt D1D1D1, icônes) ; générateur écrit et testé (une page, réserve de 7 pt contre 8 pt dans le modèle, `validate.py` réussi) ; icônes 64 × 64 embarquées ; trois dossiers Drive inventoriés en lecture seule.
