# État de la refonte — Feanor devient Oralec

Date : 1er octobre 2026 · dernière mise à jour : 4 octobre 2026
Code : `04_code` · Plan : `02_project_plan/PLAN_SITE_ORALEC.md`
Historique du lot 1 (sous le nom Feanor) : `ETAT_LOT_1.md`

---

## Statut : refonte livrée et vérifiée — non publiable en l'état

Build de production : **23 pages, toutes prérendues statiquement**.
`tsc --noEmit` et `eslint` passent sans erreur.
Reste à fournir côté Oralec : coordonnées réelles et confirmation des droits de
deux images (voir plus bas).

---

## Ce qui a changé

| Domaine | Détail |
|---|---|
| Nom | Feanor → **Oralec** partout : textes, métadonnées, JSON-LD, messages WhatsApp pré-remplis, mentions légales. Offres renommées « Oralec Business » et « Oralec Care ». |
| Offre | **Plomberie retirée** : page métier, page locale `/plomberie-dakar`, FAQ, secteurs, gestes d'urgence, parcours « J'ai un problème ». Restent climatisation & froid, électricité, maintenance & dépannage. Les anciennes URL de plomberie renvoient une 404. |
| Charte | Quatre couleurs : `#1623c1` bleu (celui du logo, depuis le 4 octobre — `#001969` marine auparavant), `#393f4b` ardoise, `#000000`, `#ffffff` dominant. Teintes dérivées uniquement ; exceptions : vert WhatsApp (logo du canal) et rouge d'erreur de formulaire. |
| Composants | **shadcn/ui** installé (style radix-vega) : cartes, boutons, badge, champs, menu mobile en panneau latéral, avatar. |
| Icônes | **Phosphor duotone**, rendues côté serveur, dans des tuiles en relief ; icône climatiseur dessinée sur mesure. |
| Typographie | Plus Jakarta Sans (titres) + Inter (texte), auto-hébergées ; espaces insécables de la typographie française. |
| Accueil | Recomposé d'après la maquette « Voltéo » : hero à photo fondue + bandeau d'atouts, 4 prestations, bandeau « confort thermique » (inspiré d'arktyk.fr), domaines d'intervention illustrés, bandeau d'appel, à propos, engagements, repères chiffrés, méthode, zones, FAQ, contact avec formulaire WhatsApp. |
| Pages intérieures | En-têtes avec photo (en vignette, ou en couverture pleine largeur façon arktyk pour Climatisation et Particuliers), cartes shadcn partout. |
| Images | 12 photos libres de droits (Unsplash, Pexels) de techniciennes et techniciens noirs ou d'équipements, + 2 images de `05_screenshot`. Photothèque centralisée dans `src/content/images.ts`. |
| Contenu Sénégal | Norme **NS 01-001**, conformité **COSSUEL** avant raccordement **Senelec**, air salin, poussière, coupures, Wave / Orange Money, quartiers de Dakar. |

---

## Mise à jour du 4 octobre 2026 — logo, bleu, largeur

| Domaine | Détail |
|---|---|
| Logo | Fichiers officiels (`06_logos_icons`) intégrés : en-tête, menu mobile, pied de page (version blanche), favicon, icône d'écran d'accueil (Apple et Android, via `manifest.webmanifest`), image de partage 1200 × 630 sur **toutes** les pages, logo dans la fiche JSON-LD. L'ancien monogramme dessiné à la main est supprimé. |
| Couleur | `#1623c1` remplace `#001969` partout, pied de page compris ; fonds doux, bordures et ombres recalculés sur ce bleu. Textes en blanc translucide relevés à 65–75 % (formulaire, carte Business, pied de page) pour rester lisibles sur ce bleu plus clair. |
| Fonds | Trames de grille et de points supprimées (8 emplacements). |
| Largeur | Contenu presque bord à bord : gouttières de 16 à 64 px, plafond 1 920 px, au lieu d'un bloc centré de 1 280 px. Menu centré, entrées plus espacées. Entre 1 024 et 1 280 px, le numéro de téléphone de l'en-tête se réduit à sa pastille pour laisser la place au menu. |

---

## Mise à jour du 15 novembre 2026 — retour de la plomberie

Sur demande du dirigeant, la plomberie réintègre l'offre : **trois métiers**
(électricité, climatisation et froid, plomberie) et la maintenance transversale.

| Domaine | Détail |
|---|---|
| Page métier | `/services/plomberie` — 8 prestations (fuite, sanitaire, canalisations, débouchage, chauffe-eau, pompes, citernes, maintenance de réseau), 8 signaux d'alerte, méthode en 5 étapes, 5 questions. Contenu de la V1 (Feanor) remis à la charte, plus une question « chauffe-eau qui fait disjoncter » à la frontière plomberie / électricité. |
| Page locale | `/plomberie-dakar` (12 quartiers, contexte propre, délai d'urgence). |
| Marque | Descripteur « Électricité, Climatisation & Plomberie », dérivé de `metiersListe` (`site.ts`) : titres, manifeste, logo (trois lignes), texte alternatif de l'image de partage. |
| Accueil | Hero (titre, surtitre, badge à trois pastilles, atouts), grille « Nos services » passée à six cartes dont « Plomberie & sanitaire » et « Fuites & débouchage », à propos, bandeau d'appel. |
| Parcours | « J'ai un problème » : domaine **Plomberie** ; formulaire de contact : « Plomberie / fuite d'eau / chauffe-eau ». |
| Pages | Services (quatrième frontière : le chauffe-eau qui fait disjoncter, grille à quatre colonnes), Particuliers (deux gestes d'urgence : fuite d'eau, évacuation bouchée), Professionnels, À propos (« trois métiers »), FAQ, secteurs, contrats : textes « deux métiers » mis à jour. |
| SEO | JSON-LD `Plumber` ajouté aux types de l'entreprise, `knowsAbout` étendu, mots-clés (plombier, fuite, chauffe-eau, débouchage), sitemap automatique. |

**À valider ou à fournir** : photo d'en-tête plomberie (une photo de banque
générique est utilisée, provisoire — `src/content/services.ts`, clé `photo`) ;
textes de plomberie à faire relire par le dirigeant, en particulier le contexte
local de `/plomberie-dakar` (état des réseaux par quartier) ; la plomberie fait-elle
partie des contrats Essentiel / Business / Premium (texte actuel : oui, via
« multi-technique ») ?

### Vérifications du 15 novembre 2026

- [x] `tsc --noEmit` et `eslint` : aucune erreur (avant et après les changements)
- [x] Build de production : sortie 0, **29 routes générées**, dont `/services/plomberie` et `/plomberie-dakar` (le décompte « 23 pages » du 1er octobre n'est pas rapproché : on ne sait pas s'il comptait les routes de métadonnées)
- [x] Serveur de production local : 18 URL testées — 200 sur toutes les pages, 404 sur `/plomberie` et `/services/plomberie-sanitaire`, sitemap à 18 entrées avec les deux nouvelles, manifeste et titre d'accueil « Électricité, Climatisation & Plomberie »
- [x] JSON-LD : `Service` + `FAQPage` + `BreadcrumbList` sur la page plomberie ; types de l'entreprise `HVACBusiness`, `Electrician`, `Plumber`
- [x] Logo à trois lignes (grand écran) : 40 px dans un en-tête de 80 px ; hero, grille de six cartes (3 × 2, hauteurs égales), page Services à quatre colonnes de hauteur égale
- [x] Parcours « J'ai un problème » : « Plomberie » proposé, message WhatsApp `Domaine : Plomberie` correctement composé ; dernier choix « Autre » sur toute la largeur
- [x] Mobile (375 px) : aucun débordement horizontal sur `/`, `/services`, `/services/plomberie`, `/plomberie-dakar`, `/particuliers`, `/contact`, `/a-propos`
- [ ] Non vérifié : rendu en dessous de 375 px, mode d'impression, lecteur d'écran sur les nouvelles icônes (toutes `aria-hidden`)

### Constats relevés pendant l'analyse (hors plomberie)

| # | Constat | Action |
|---|---|---|
| 1 | **Doublon de suffixe dans les titres** : les six pages locales affichaient « … \| Oralec \| Oralec » (le gabarit du layout ajoute déjà « \| Oralec »). | **Corrigé le 15 novembre** dans `zones.ts` (le suffixe est retiré des six titres ; la nouvelle page est écrite sans). |
| 2 | **Le code n'est versionné nulle part de façon vérifiée** : `04_code/` est ignoré par le dépôt du vault, n'a pas de `.git`, et `github.com/exhorte/oralec` répond « introuvable » (404 via `gh` et `git ls-remote`, le 15 novembre). | À vérifier par Exhorte — voir `HANDOFF.md`. |
| 3 | **12 avertissements CSS au build et compilation de 2,7 minutes** : Tailwind lit des fichiers générés de `.next/` (dossier `.next/dev` de 654 Mo) et en tire des classes illisibles (`bottom-[calc(…safe-area-�…)]`). Sans effet visible, mais bruit et lenteur. | Piste, non appliquée : `@source not "../../.next";` dans `globals.css`, à tester. |
| 4 | Placeholders toujours présents (téléphones `77 000 00 00` / `78 000 00 00`, adresse, NINEA, RC, domaine `oralec.sn` non réservé) alimentent le JSON-LD, le sitemap et les URL canoniques. | Bloquants de mise en ligne, voir plus haut. |

## Vérifications effectuées

- [x] Build de production : 23/23 pages générées
- [x] Types et lint : aucune erreur
- [x] Rendu desktop (1440 px) et mobile (390 px) de toutes les pages : aucun débordement horizontal, aucune image en échec, aucune erreur console
- [x] Parcours « J'ai un problème » : envoi bloqué tant que zone et téléphone sont incomplets, message WhatsApp correctement composé et signé Oralec, validation du numéro sénégalais
- [x] Formulaire de contact de l'accueil : refus à vide, message WhatsApp pré-rempli complet
- [x] Menu mobile : ouverture, navigation, fermeture
- [x] FAQ : accordéon et sommaire par catégorie
- [x] Routes : pages métier et locales en 200, anciennes URL de plomberie en 404, sitemap (16 URL) sans plomberie
- [x] Poids mesuré sur le build (voir README)

---

## En attente côté Oralec — bloquants pour la mise en ligne

| # | Élément | Où | Criticité |
|---|---|---|---|
| 1 | Téléphone principal, WhatsApp Business, ligne d'urgence | `src/content/site.ts` | **Bloquant** |
| 2 | Adresse physique exacte | `src/content/site.ts` | **Bloquant** |
| 3 | NINEA, registre du commerce, raison sociale exacte | `src/content/site.ts` | **Bloquant** |
| 4 | Nom de domaine et adresses e-mail | `src/content/site.ts` | **Bloquant** |
| 5 | Droits d'utilisation des deux images issues de `05_screenshot` (toiture et froid commercial) | `src/content/images.ts` | **Bloquant** si non confirmés — sinon les retirer |
| 6 | Validation des textes par le dirigeant | `src/content/*` | Important |
| 7 | Avis clients réels (3 minimum, sourcés) pour afficher la section témoignages | `src/content/temoignages.ts` | Non bloquant |
| 8 | Photos de vrais chantiers Oralec pour remplacer peu à peu les photos de banque | `src/content/images.ts` | Non bloquant |

**Images non utilisées** : les aperçus Depositphotos et iStock de `05_screenshot`
n'ont pas de licence et sont en basse définition (≈ 600 px). Ils pourront être
intégrés après achat de la licence et récupération de la version HD.

---

## Décisions ouvertes

- **Écriture du nom** : tranchée par le logo — « Oralec », capitale initiale.
- **Froid commercial** (chambres froides, vitrines) : conservé, rattaché à la
  climatisation. À retirer aussi s'il ne fait plus partie de l'offre.

---

## Dépôt Git

Refonte commitée (`8ba1d53`) et poussée sur `main` de
`github.com/exhorte/oralec.git`, dépôt **public**. `origin` pointe désormais
sur cette adresse (`Feanor.git` y redirigeait déjà : le dépôt a été renommé).

**Volontairement absents du dépôt**, car aucune licence ne le permet : les
aperçus Depositphotos et iStock, les images `images (n).jpg` récupérées sur
Google et `imgres.htm`, tous dans `05_screenshot`. Ils restent sur le poste du
dirigeant. Deux de ces images (toiture, froid commercial) sont en revanche dans
`04_code/public/images/`, car le site en dépend : leurs droits restent à
confirmer (point 5 ci-dessus).
