# Analyse approfondie d'un modèle visuel

Objectif : passer d'une image à une description assez précise pour qu'un autre
développeur puisse reproduire le style sans voir l'image. Si ta fiche ne le
permet pas, elle n'est pas finie.

## Sommaire

1. Préparer l'image
2. La grille des 13 dimensions
3. Mesurer à partir d'une image
4. Correspondance modèle → application
5. Exemple complet (dashboard « Whale Loans » → Calculateur ROI)

---

## 1. Préparer l'image

- Lis l'image en entier une première fois pour saisir l'intention globale.
- Récupère ses dimensions (`python -c "from PIL import Image; print(Image.open('x.jpg').size)"`).
- Repère les **vues présentes** : souvent une même planche montre desktop,
  tablette et mobile, voire plusieurs pages (ex. « Stake » et « Bond »). Liste-les.
- Recadre et agrandis chaque zone dense avec `scripts/crop_zoom.py` : en-tête,
  barre latérale, une carte, un tableau, le pied de page, chaque vue mobile.
  Les détails (style d'icône, graisse, petits libellés, bordures) ne sont
  lisibles qu'à ×2 ou ×3.
- Extrais la palette avec `scripts/extract_palette.py`. **Limite-la à un écran**
  avec `--box` : sur une planche de présentation (fond gris autour des cadres
  d'appareils), le fond de la planche ressort comme couleur « dominante » alors
  qu'il n'appartient pas au design. Repasse ensuite sur chaque petite zone
  importante (pastille d'icône, badge, bouton) : une couleur minoritaire peut
  porter toute l'identité.
- Méfie-toi de ta première impression : à l'œil, un noir légèrement bleuté
  passe pour un noir neutre et une pastille menthe très pâle pour du blanc.
  Le script signale ces « neutres teintés » ; reproduis-les dans les tokens.

## 2. La grille des 13 dimensions

Pour chaque dimension : observe, décris avec des valeurs, note l'intention.

### 2.1 Intention et ambiance
Type de produit (dashboard SaaS, fintech, e-commerce, landing, back-office),
ambiance (minimal, premium, ludique, technique), densité d'information (aérée
ou compacte), contraste général (clair dominant, sombre dominant, mixte).
*Pourquoi* : cela guide tous les arbitrages non visibles dans l'image.

### 2.2 Structure (layout global)
- Coque : barre latérale (largeur, fond, bordure), barre supérieure (hauteur,
  contenu à gauche / à droite), zone de contenu (largeur max, centrage),
  pied de page (contenu, alignement).
- Alignements remarquables : la ligne du logo de la barre latérale est-elle
  alignée avec le bas de la barre supérieure ? Le pied de page de la barre
  latérale avec celui du contenu ? Ce genre de détail fait « pro ».
- Composition des pages : nombre de colonnes, proportions (50/50, 60/40,
  2/3-1/3), où se place le titre, ce qui est collant (`sticky`).

### 2.3 Grille et espacements
Unité de base (4 ou 8 px), marges internes des cartes, espacement entre cartes,
entre sections, entre libellé et valeur. Repère la cohérence : les mêmes
valeurs reviennent-elles partout ? Traduis en classes Tailwind (`p-6`, `gap-4`…).

### 2.4 Couleurs
- Couches de fond : page, barre latérale, cartes, surfaces sombres, zones grisées.
- Niveaux de texte : principal, secondaire (gris), désactivé, texte sur sombre.
- Couleur d'action (boutons principaux, éléments actifs) : souvent la couleur
  la plus « forte » ; dans un design monochrome c'est le quasi-noir.
- Bordures et séparateurs (souvent un gris très clair à 1 px).
- Couleurs sémantiques (succès, alerte, erreur) et accents (ex. pièce jaune).
- Proportions approximatives (règle 60/30/10) et **où** chaque couleur apparaît.
Utilise les valeurs du script, arrondies vers une palette cohérente (ex. la
famille zinc/neutral de Tailwind) plutôt que des hex bruts bruités par la
compression JPEG.

### 2.5 Typographie
- Famille : géométrique / grotesque / humaniste / serif / mono. Propose des
  candidates libres proches (Inter, Geist, Manrope, DM Sans, Plus Jakarta Sans,
  IBM Plex Sans…). Pour un style SaaS neutre, Inter est rarement un mauvais choix.
- Échelle : titre de page, titre de section, corps, libellés, micro-texte,
  grands chiffres. Estime les tailles en px (voir §3).
- Graisses, interlettrage (titres souvent `tracking-tight`), casse (libellés
  en capitales espacées ?), chiffres tabulaires pour les montants.

### 2.6 Formes et profondeur
Rayon des angles par famille (boutons, champs, cartes, pastilles, avatars),
épaisseur des bordures, présence et intensité des ombres, niveaux d'élévation.
Beaucoup de designs modernes : bordure 1 px + ombre quasi nulle + rayon 8-12 px.

### 2.7 Iconographie
Style (contour / plein / duotone), épaisseur de trait, taille (16 px dans les
menus, 20-32 px en illustration), contenants (pastille ronde, carré arrondi,
aucun), couleur. Associe chaque icône du modèle à son équivalent Lucide (ou
la bibliothèque du projet) **par sens dans l'application**, pas par dessin.

### 2.8 Inventaire des composants
Liste chaque composant visible avec son anatomie, ses variantes et états :
élément de navigation (normal/actif), bouton principal, bouton icône, pastille
d'information, carte, en-tête de carte, onglets/segments, champ avec suffixe,
liste clé/valeur, tableau (en-tête, ligne, action), badge, encadré d'info,
état vide, pied de page, menu mobile… Pour chacun : à quoi il sert, comment il
est construit, quels détails le rendent reconnaissable.

### 2.9 Présentation des données
Comment les nombres sont mis en scène : grande valeur + unité plus petite,
libellé au-dessus en gris, icône à droite, séparateurs entre métriques,
couleurs des valeurs positives/négatives, format des dates et devises.

### 2.10 États et interactions
Élément actif de la navigation, survol, focus, onglet sélectionné, désactivé,
chargement, état vide (illustration + bouton + phrase d'aide), confirmations.
Ce qui n'est pas visible dans l'image se déduit du style (ex. survol = fond
gris très léger) et reste discret.

### 2.11 Responsive
Pour chaque taille montrée : ce qui disparaît (barre latérale → hamburger),
ce qui se replie (tableau → cartes), l'ordre d'empilement (formulaire puis
panneau, ou indicateurs d'abord), ce qui reste dans l'en-tête mobile.
Si une seule taille est fournie, déduis le mobile de la logique du design.

### 2.12 Accessibilité et lisibilité
Contraste du texte gris, taille du micro-texte, cibles tactiles, couleur seule
porteuse de sens. Note les défauts du modèle pour **ne pas les copier** (on
reproduit l'esthétique, on corrige l'ergonomie).

### 2.13 À ne pas copier
Logo, nom, mascotte, illustrations, textes, données, affirmations de
conformité ou de partenariat, éléments propres au domaine du modèle (crypto,
e-commerce…) sans équivalent dans l'application.

## 3. Mesurer à partir d'une image

- **Échelle** : trouve un élément de taille connue. Un texte courant d'interface
  fait ~14 px, un bouton standard 36-40 px de haut, une barre supérieure 56-64 px.
  Facteur = taille réelle / taille mesurée en pixels d'image ; applique-le au reste.
- **Maquettes dans un cadre d'appareil** : mesure la largeur de l'écran dans le
  cadre (sans le cadre) et rapporte-la à 1440 px (desktop), 1024 (tablette) ou
  375-390 (mobile).
- **Proportions de colonnes** : rapporte les largeurs entre elles plutôt que
  d'en déduire des pixels absolus ; cela se traduit directement en `grid-cols-5`
  avec `col-span-3` / `col-span-2`, etc.
- Arrondis toujours vers l'échelle Tailwind la plus proche : la cohérence
  compte plus que la précision au pixel près.

## 4. Correspondance modèle → application

Raisonne par **rôle**. Rôles qui reviennent dans presque tous les dashboards :

| Rôle | Indices visuels dans le modèle | Équivalent typique dans l'application |
|---|---|---|
| Action principale | Bouton plein, couleur la plus forte, en haut à droite | « Nouveau projet », « Créer », « Exporter » |
| Info contextuelle | Petit texte + icône en haut à gauche | Dernière activité, secteur, période, solde |
| KPI héros | Bandeau sombre, grande valeur, libellé à droite | Total principal (CA, VAN, utilisateurs…) |
| Indicateurs clés | Panneau sombre empilé, valeur + icône ronde | 3-4 métriques majeures de la page |
| Carte de travail | Carte claire avec onglets, champ, bouton plein | Formulaire, filtre, répartition, action guidée |
| Liste principale | Tableau à en-tête sombre, actions grises | Liste d'objets métier (projets, commandes…) |
| Note importante | Encadré bordé avec icône info | Méthodologie, règles, avertissement |
| Réassurance | Coches dans le pied de page | Propriétés vraies du produit (hébergement, sécurité…) |
| État vide | Illustration + bouton secondaire + phrase | Premier usage, aucune donnée |
| Navigation | Liste icône + libellé dans la barre latérale | Sections de l'app, étapes d'un assistant |

Produis le tableau propre au projet : `élément du modèle | rôle | équivalent |
composant à créer | page(s) concernée(s)`. Les écrans de l'application absents
du modèle se composent avec les mêmes composants.

## 5. Exemple complet

Cas réel : planche « Whale Loans » (dashboard DeFi, 3 tailles, pages « Stake »
et « Bond ») → Calculateur ROI ExponentValue (Next.js 16, assistant en 6 étapes).

### Fiche (extrait)

- **Intention** : SaaS financier minimal, monochrome, très aéré, confiance et sobriété.
- **Structure** : barre latérale ~240 px fond gris très clair, logo rond + nom en
  haut (rangée alignée sur la barre supérieure de 64 px), navigation icône +
  libellé gris, icônes sociales dans un pied aligné sur le pied de page du
  contenu. Barre supérieure : info avec horloge à gauche ; bouton noir
  « Connect Wallet » + bouton carré bordé (lune) à droite. Contenu : grille
  2 colonnes ~50/50 ; à gauche titre 28 px + sous-titre avec horloge + carte
  blanche ; à droite bandeau noir (« $0.00 Your Earnings / Day ») aligné avec le
  titre, puis panneau noir de 3 métriques séparées par des filets.
- **Couleurs** (mesurées avec `extract_palette.py --box` sur l'écran desktop) :
  blanc #FFFFFF (contenu), gris #F6F4F5 (barre latérale), quasi-noir **bleuté**
  #14121F = `249 27% 10%` (action, panneaux, en-têtes de tableau), gris ~#69686C
  (texte secondaire), bordures ~#E4E3E3. Accents : pastille d'icône mise en
  avant **vert menthe pâle** #E7F3EE = `155 33% 93%` (et non blanche), pièce jaune.
  Les titres, eux, sont en noir **neutre** (#222224) : seule la teinte des
  aplats est bleutée. Bouton de thème : carré gris plein (#F6F4F7), pas bordé.
  *Retour d'expérience* : la première refonte a utilisé un zinc neutre
  (`240 6% 10%`), une pastille blanche et un bouton de thème bordé ; le
  recadrage ×2 et la mesure zone par zone ont révélé ces écarts, corrigés dans
  un second commit. D'où la règle : zoomer et mesurer avant de choisir.
- **Typographie** : grotesque géométrique type Inter ; titre 28/semibold
  serré ; corps 14 ; libellés 12-13 gris ; grandes valeurs 28-32/semibold avec
  unité plus petite (« 1.99 HUMP »).
- **Formes** : rayons 8-12 px, bordures 1 px, ombres quasi absentes.
- **Icônes** : contour 1,5-2 px, 16 px ; dans le panneau sombre, pastilles
  rondes de 32 px, dont une pleine vert menthe pâle (mise en avant).
- **Composants** : onglets STAKE/UNSTAKE (segment actif blanc, inactif gris),
  champ avec puce « MAX », bouton plein pleine largeur, liste clé/valeur
  (« Your Balance … 0.0 HUMP »), tableau à en-tête noir avec bouton gris
  « Bond », encadré « Important », état vide (portefeuille + étoiles à 4
  branches + bouton bordé + phrase), pied « ✓ KYC Verified ✓ MCN Ventures ».
- **Responsive** : mobile = logo + bouton + hamburger ; cartes empilées ;
  tableau remplacé par des cartes (libellés/valeurs en grille).
- **À ne pas copier** : logo baleine, nom, termes crypto, « KYC Verified ».

### Correspondance retenue

| Modèle | Application |
|---|---|
| Connect Wallet (bouton noir) | « Nouveau projet » (ouvre un dialogue) |
| Info « 1 HUMP = $8.43 » | « Dernière activité · date » / secteur du projet |
| Pastille adresse wallet | Pastille d'état « ÉVALUER · 9,0/20 » |
| Bandeau « Your Earnings / Day » | VAN totale (tableau de bord) / Score ARIA (assistant) |
| Panneau APY / TVL / Index | ROI moyen / Projets GO / Score moyen ; ROI / Bénéfice / Délai dans l'assistant |
| Carte Stake (onglets, MAX, bouton, clé/valeur) | Carte de répartition GO/ÉVALUER/STOP + « Reprendre » + clé/valeur |
| Onglets STAKE/UNSTAKE | Sélecteur segmenté Faible / Moyenne / Élevée |
| Puce « MAX » | Puce d'unité dans les champs (€, h/mois, €/an) |
| Tableau Bond | Tableau des projets (cartes sur mobile) et tableaux de flux |
| Encadré « Important » | Méthodologie / seuils de recommandation |
| Navigation Stake, Bond… | Tableau de bord, Nouveau projet + les 6 étapes du projet ouvert |
| KYC Verified / MCN Ventures | Formules traçables / Données hébergées en UE (vrai) |
| État vide « Connect Wallet » | « Créer un projet » avec dossier + étoiles |
