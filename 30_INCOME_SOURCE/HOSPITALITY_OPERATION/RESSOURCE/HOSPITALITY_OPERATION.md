**You:**

PROBLEME: 
Tout est parti d'une scène qu'on a tous vécue :
Tu t'assois en terrasse.
Tu attends le menu.
Tu lèves la main.
Personne ne te voit.
Au bout de 15 minutes, tu commandes enfin… et le serveur a mal noté.
Ce n'est pas la faute du serveur.
Il a 20 tables, un carnet, et tout le monde l'appelle en même temps.

SOLUTION PROPOSE: j'aimerais cree une applicaion  pour les restautant, hotel, ... qui permet
→ Un QR code sur chaque table
→ Le client voit le menu avec les photos, en français, en wolof ou en anglais
→ Il commande et paie depuis son téléphone (Wave, orange money, carte bancaire, ... ou espèces)
→ La commande arrive directement en cuisine, avec le numéro de la table
Analyse profondement cet idee fais une recherche approfondit des solution existant, projet github et autre puis aide moi a explorer en profondeur cet idee, l'exploiter, le developer, l'amelliorer, ...

* * *

**ChatGPT:**

# Analyse stratégique : plateforme intelligente de commande et de gestion pour restaurants et hôtels

(Potentiel commercial réel) (Marché sénégalais et Afrique de l'Ouest)

Ton idée mérite d'être explorée sérieusement. Mais je voudrais aller plus loin que la simple application de menu QR Code.

**Tu ne devrais pas construire uniquement une application qui permet aux clients de commander depuis leur téléphone. Tu devrais envisager une plateforme qui connecte le client, la salle, les serveurs, la cuisine, la caisse et la direction d'un établissement.**

C'est une différence importante : le QR Code devient simplement la porte d'entrée d'un système de gestion des opérations.

Je vais analyser le marché, les concurrents, les projets open source, les possibilités techniques, le modèle économique et les opportunités de différenciation, avant de proposer une direction produit et un plan de développement.

---

## 1\. Le problème : une mauvaise coordination des opérations

La scène que tu décris révèle plusieurs problèmes qui se produisent simultanément.

image_group{"query":["restaurant customer waiting at table looking for waiter menu"],"aspect_ratio":"1:1","layout":"carousel","num_per_query":1}

**1\. Expérience client dégradée**

Attente pour obtenir le menu, passer commande, demander quelque chose ou régler l'addition.

---

image_group{"query":["busy restaurant waiter carrying food trays crowded restaurant"],"aspect_ratio":"1:1","layout":"carousel","num_per_query":1}

**2\. Surcharge du personnel**

Les serveurs doivent gérer les commandes, les demandes, les paiements et les déplacements.

---

image_group{"query":["restaurant kitchen chef paper order tickets busy service"],"aspect_ratio":"1:1","layout":"carousel","num_per_query":1}

**3\. Mauvaise transmission des commandes**

Erreurs de saisie, oublis, incompréhensions et décalages entre la salle et la cuisine.

---

image_group{"query":["restaurant owner checking sales report laptop counter"],"aspect_ratio":"1:1","layout":"carousel","num_per_query":1}

**4\. Manque de visibilité pour le gérant**

Difficulté à connaître les ventes, les plats populaires, les commandes en attente et les performances du service.

### La véritable opportunité commerciale

Il ne faut pas vendre simplement un QR Code.

Il faut vendre des résultats \:

- Réduire le temps entre l'installation du client et sa commande.
- Réduire les erreurs de transmission.
- Augmenter le nombre de commandes traitées.
- Permettre aux serveurs de se concentrer sur l'accueil et le service.
- Accélérer l'encaissement.
- Donner au responsable une vision claire de son établissement.

**La promesse commerciale pourrait être \:**

« Chaque commande, chaque table et chaque paiement, parfaitement connectés. »

---

## 2\. Étude de la concurrence : le marché existe déjà

J'ai identifié plusieurs solutions internationales et des acteurs qui ciblent directement le marché sénégalais.

C'est une information importante : le besoin est déjà reconnu. En revanche, cela signifie aussi qu'un simple clone de menu QR ne constituerait pas une différenciation suffisante.

### A. Concurrents présents ou ciblant le Sénégal

image_group{"query":["ScaniFood restaurant QR digital menu software interface"],"aspect_ratio":"5:4","layout":"carousel","num_per_query":1}

**ScaniFood**

Menu numérique, photos, multilingue, commandes, suivi, paiement et intégration POS.

Positionnement : digitalisation complète du parcours client.

urlSite officielturn808807search10

---

image_group{"query":["Teral restaurant hotel QR guest screen software interface"],"aspect_ratio":"5:4","layout":"carousel","num_per_query":1}

**Teral**

Écrans clients, QR Codes, demandes, pourboires et paiements Wave, Orange Money et carte. Le site affiche une offre à 15 000 FCFA/mois, avec une option supplémentaire.

Positionnement : expérience client et digitalisation de l'accueil.

urlSite officielturn808807search13

---

image_group{"query":["RestoFlow restaurant QR ordering kitchen dashboard interface"],"aspect_ratio":"5:4","layout":"carousel","num_per_query":1}

**RestoFlow**

QR par table, commandes, cuisine KDS, suivi en temps réel, paiements et analytics.

Positionnement : orchestration du service restaurant.

urlSite officielturn808807search14

---

image_group{"query":["FEY restaurant QR code ordering application Senegal"],"aspect_ratio":"5:4","layout":"carousel","num_per_query":1}

**FEY**

Commande à table par QR Code et paiement Wave, avec transmission en cuisine.

Positionnement : simplifier le parcours commande-paiement.

urlPrésentationturn808807search15

---

image_group{"query":["Lou Ame Tay Senegal restaurant digital menu application"],"aspect_ratio":"5:4","layout":"carousel","num_per_query":1}

**Lou Ame Tay ?**

Menu numérique, commandes, écran cuisine et tableau de bord.

Positionnement : transition digitale de la restauration et de l'hôtellerie.

urlSite officielturn808807search17

---

image_group{"query":["Resto Smart restaurant management QR kitchen dashboard"],"aspect_ratio":"5:4","layout":"carousel","num_per_query":1}

**Resto Smart**

QR, KDS, caisse, Wave, Orange Money, stocks et connexion à une solution hôtelière.

Positionnement : gestion opérationnelle complète.

urlSite officielturn808807search16

---

image_group{"query":["JokkoBiz QR menu restaurant software"],"aspect_ratio":"5:4","layout":"carousel","num_per_query":1}

**JokkoBiz**

Menu QR, commandes, paiement Wave, Orange Money et espèces, avec assistance IA pour structurer le catalogue.

urlSite officielturn808807search18

### B. Concurrents internationaux à étudier

image_group{"query":["Toast POS restaurant management dashboard interface"],"aspect_ratio":"16:9","layout":"carousel","num_per_query":1}

**Toast POS**

POS, gestion des commandes, paiement, cuisine et reporting.

urlSite officielhttps://pos.toasttab.com/

image_group{"query":["Sunday QR code restaurant payment interface"],"aspect_ratio":"16:9","layout":"carousel","num_per_query":1}

**Sunday**

Paiement à table par QR Code, partage d'addition et pourboires.

urlSite officielhttps://sundayapp.com/

image_group{"query":["GloriaFood restaurant online ordering dashboard"],"aspect_ratio":"16:9","layout":"carousel","num_per_query":1}

**GloriaFood**

Commande en ligne, gestion de menu et commandes.

urlSite officielhttps://www.gloriafood.com/

image_group{"query":["Deliverect restaurant order management dashboard"],"aspect_ratio":"16:9","layout":"carousel","num_per_query":1}

**Deliverect**

Centralisation des commandes et intégration avec les systèmes de caisse et plateformes de livraison.

urlSite officielhttps://www.deliverect.com/

### C. Ce que cette concurrence nous apprend

| Fonctionnalité | Déjà présente sur le marché |
|--------|--------|
| Menu QR | Oui |
| Commande à table | Oui |
| Écran cuisine | Oui |
| Paiement mobile | Oui |
| Suivi de commande | Oui |
| Gestion des tables | Oui |
| Analytics | Oui |
| Intégration POS | Oui |
| Gestion hôtelière | Sur certaines solutions |

**Mon constat \:** la différenciation ne doit pas être le QR Code, mais la qualité de l'exécution, l'adaptation aux réalités locales, la simplicité d'utilisation et la profondeur de gestion.

Il faudra notamment tester les offres commerciales et les fonctionnalités réellement disponibles de ces concurrents. Les présentations marketing ne prouvent pas à elles seules leur niveau de fonctionnement en production.

## 3\. Analyse des prix : combien les restaurateurs sont-ils prêts à payer ?

Les tarifs affichés par les concurrents permettent d'obtenir un premier repère du marché.

Voici quelques exemples observés au Sénégal \:

| Solution | Tarif mensuel affiché |
|--------|--------|
| TerangaResto | Dès 4 000 FCFA |
| RestoFlow Basic | 9 900 FCFA |
| One Food – Menu QR | 10 000 FCFA |
| ScaniFood | 14 900 FCFA |
| Teral | 15 000 FCFA |
| YoriinApp Restaurant complet | 25 000 FCFA |
| Orkestro Essentiel | 35 000 FCFA |
| Orkestro Pro | 65 000 FCFA |

Sources : urlTerangaRestoturn443459search10, urlRestoFlowturn443459search2, urlOne Foodturn443459search4, urlScaniFoodturn443459search0, urlTeralturn808807search13, urlYoriinAppturn443459search7 et urlOrkestroturn443459search8\.

genui{"charts_widget_v2":{"content":{"chartType":"bar","meta":{"title":"Positionnement tarifaire observ\u00e9","description":"Prix mensuels annonc\u00e9s par plusieurs solutions s\u00e9n\u00e9galaises, en FCFA."},"xKey":"solution","series":[{"dataKey":"prix","label":"Prix mensuel","valueSuffix":" FCFA","valueFormat":"compact"}],"data":[{"solution":"TerangaResto","prix":4000},{"solution":"RestoFlow","prix":9900},{"solution":"One Food","prix":10000},{"solution":"ScaniFood","prix":14900},{"solution":"Teral","prix":15000},{"solution":"YoriinApp","prix":25000},{"solution":"Orkestro","prix":35000}]}}}

Ce sont des prix publics annoncés, pas des prix de transactions réellement observées.

### Ce que je recommande

Ne cherche pas nécessairement à être le moins cher.

Il faut distinguer trois catégories de clients \:

1. Petits restaurants, fast-foods, dibiteries, cafés : besoin de simplicité et d'un coût accessible.
2. Restaurants structurés, hôtels-restaurants : besoin d'organisation, de gestion de salle et de cuisine.
3. Groupes hôteliers, franchises et chaînes : besoin de gestion centralisée, multi-sites, contrôle et reporting.

Tu peux commencer avec une offre accessible et augmenter la valeur grâce aux modules.

---

## 4\. Les projets open source GitHub à étudier

Cette partie est particulièrement intéressante pour le développement.

Il existe déjà des projets qui implémentent une bonne partie de ce que tu souhaites construire. Nous pouvons les étudier pour comprendre les modèles de données, les workflows, les interfaces et les architectures.

Attention : réutiliser un projet ne signifie pas nécessairement pouvoir copier son code dans un produit commercial sans conditions. Il faut vérifier la licence et les dépendances.

### Sélection de projets pertinents

**1\. FloCafe** (À étudier en priorité)

image_group{"query":["FloCafe open source restaurant POS interface kitchen display inventory"],"aspect_ratio":"16:9","layout":"carousel","num_per_query":1}

GitHub · MIT · 245 stars observées

POS open source pour cafés et restaurants.

- Gestion des ventes et commandes.
- Stocks et inventaires.
- Écran cuisine.
- Impression de tickets.
- Fonctionnement offline-first.
- Fonctionnalités QR en option.

**Pourquoi l'étudier \:** comprendre la caisse, les ventes, les stocks et la continuité de service en cas de coupure Internet.

urlExplorer le repositoryturn808807search11 · urlLire les détails de la licence et du projetturn837768view2

---

**2\. TavoloFlow** (Très pertinent)

image_group{"query":["TavoloFlow QR restaurant guest ordering kitchen pass screen"],"aspect_ratio":"16:9","layout":"carousel","num_per_query":1}

GitHub · AGPL-3.0 · 40 stars observées

Application de commande à table par QR Code.

- QR Code individuel par table.
- Menu avec photos et allergènes.
- Commandes successives pendant un repas.
- Écran cuisine et écran de sortie.
- Gestion des tables.
- Interface multilingue.

Limitation : le projet ne traite pas les paiements en ligne et ne remplace pas une caisse fiscale.

**Pourquoi l'étudier \:** son modèle de session de table et son workflow de commande sont particulièrement intéressants.

urlExplorer le repositoryturn808807search2 · urlConsulter la licenceturn837768view1

---

**3\. open-qr**

image_group{"query":["open qr restaurant menu ordering mobile interface"],"aspect_ratio":"16:9","layout":"carousel","num_per_query":1}

GitHub · Flask · PostgreSQL

Projet spécialisé dans la commande QR reliée à un POS existant.

- Menu récupéré depuis le POS.
- Identification de la table.
- Transmission des commandes.
- Architecture légère et découplée.

**Pourquoi l'étudier \:** comprendre comment séparer le frontend client du système de gestion du restaurant.

urlExplorer le repositoryturn808807search1\.

---

**4\. ElitaleRestro**

image_group{"query":["ElitaleRestro restaurant POS dashboard kitchen inventory"],"aspect_ratio":"16:9","layout":"carousel","num_per_query":1}

GitHub · Next.js · React · PostgreSQL · AGPL-3.0

Plateforme de gestion de restaurant comprenant \:

- POS.
- QR Ordering.
- KDS.
- Stocks avec recettes.
- Facturation.
- Gestion du personnel.
- Analytics.

**Pourquoi l'étudier \:** sa stack technique est proche d'une architecture envisageable pour ton produit.

urlExplorer le repositoryturn808807search4\.

---

**5\. Restaurant-OS**

image_group{"query":["Restaurant OS QR ordering admin dashboard kitchen display Next.js"],"aspect_ratio":"16:9","layout":"carousel","num_per_query":1}

GitHub · Next.js · Stripe · Multi-tenant

- QR Code.
- Paiement Stripe.
- Gestion des menus.
- KDS en temps réel.
- Suivi de commande.
- Abonnements SaaS.

**Pourquoi l'étudier \:** modèle SaaS multi-tenant et organisation des interfaces.

urlExplorer le repositoryturn808807search9\.

---

**6\. Satisfecho POS**

image_group{"query":["Satisfecho POS restaurant order management dashboard"],"aspect_ratio":"16:9","layout":"carousel","num_per_query":1}

GitHub · FastAPI · Angular · PostgreSQL · AGPL-3.0

- Gestion multi-établissements.
- QR Ordering.
- Réservations.
- POS.
- Temps réel.
- Architecture modulaire.

**Pourquoi l'étudier \:** séparation des établissements et gestion des utilisateurs.

urlExplorer le repositoryturn808807search6\.

### Mon classement pour ton projet

| Projet | Ce qu'il faut étudier |
|--------|--------|
| FloCafe | POS, stocks, offline |
| TavoloFlow | Parcours client, tables |
| open-qr | Intégration POS |
| ElitaleRestro | Architecture complète |
| Restaurant-OS | SaaS et paiements |
| Satisfecho | Multi-tenant |

Je déconseille de cloner aveuglément l'un de ces projets. Il vaut mieux effectuer un audit technique approfondi, puis construire notre propre domaine métier et notre propre architecture.

En particulier, AGPL-3.0 impose des obligations spécifiques en cas de modification et de mise à disposition du logiciel sur un réseau. MIT est généralement plus permissive, mais les licences des dépendances doivent également être examinées.

---

## 5\. Les moyens de paiement : un élément stratégique

C'est l'un des points qui peut véritablement différencier une solution adaptée au Sénégal.

Le client doit pouvoir choisir \:

image_group{"query":["Wave Senegal mobile money logo"],"aspect_ratio":"5:3","layout":"carousel","num_per_query":1}

**Wave**

Paiement mobile

image_group{"query":["Orange Money Senegal logo"],"aspect_ratio":"5:3","layout":"carousel","num_per_query":1}

**Orange Money**

Paiement mobile

image_group{"query":["Visa Mastercard logos"],"aspect_ratio":"5:3","layout":"carousel","num_per_query":1}

**Carte bancaire**

Paiement électronique

image_group{"query":["West African CFA franc banknotes"],"aspect_ratio":"5:3","layout":"carousel","num_per_query":1}

**Espèces**

Paiement auprès du personnel

### A. Wave

Wave Business

Wave dispose d'une véritable API Checkout.

La documentation officielle présente notamment \:

- Création d'une session de paiement.
- Récupération du statut.
- Recherche de transactions.
- Remboursement.
- Expiration de session.
- Notifications et mécanismes de sécurité.

La devise XOF est prise en charge dans l'exemple de création de paiement.

urlDocumentation Wave Checkoutturn683888search0 · urlWave Business APIsturn683888search2

### B. Orange Money et autres moyens de paiement

PayDunya

PayDunya propose une intégration qui permet notamment de prendre en charge \:

- Orange Money Sénégal.
- Wave Sénégal.
- Free Money.
- Les cartes bancaires.
- Plusieurs autres opérateurs dans différents pays.

Sa documentation présente deux approches intéressantes \:

**WebPay / paiement avec redirection \:** le client est redirigé vers une interface de paiement.

**SoftPay / paiement sans redirection \:** intégration plus poussée dans le parcours de paiement de l'application.

PayDunya dispose également de notifications IPN permettant de confirmer les paiements depuis ses serveurs.

Sources : urlDocumentation PayDunyaturn683888search3 · urlSoftPayturn683888search5 · urlAPI HTTPturn683888search9\.

### C. Architecture de paiement que je recommande

Ne développe pas une intégration Wave et une intégration Orange Money directement dans toutes les parties de l'application.

Construis un module indépendant \:

**Payment Service**

**Payment Orchestrator**

Création · Statut · Confirmation · Remboursement

**Wave Adapter**

**PayDunya Adapter**

**Cash Adapter**

**Card Adapter**

**Payment Ledger**

Transactions · Références · Statuts · Rapprochement

**Règle essentielle \:** le retour du navigateur vers une page de succès ne suffit jamais à confirmer un paiement.

Le backend doit vérifier la transaction auprès du prestataire ou traiter une notification authentifiée. Il faut aussi gérer les notifications répétées, les délais, les paiements en attente et les remboursements.

Je recommande que chaque restaurant connecte son propre compte marchand et reçoive directement ses fonds. Ton SaaS facture son abonnement séparément. Tu évites ainsi de devenir inutilement intermédiaire dans la circulation de l'argent des restaurants.

La gestion de comptes marchands multiples, les frais, les remboursements et les éventuelles obligations réglementaires doivent être validés avec les prestataires avant la production.

---

## 6\. Explorer le produit : ne pas se limiter au QR Code

Voici comment je structurerais les fonctionnalités.

# Vision produit : Restaurant &amp; Hospitality Operating Platform
image_group{"query":["modern restaurant QR code digital menu customer smartphone food ordering","restaurant kitchen display system order management touchscreen","restaurant manager analytics dashboard POS tablet","modern restaurant floor plan table management software screen"],"aspect_ratio":"5:4","layout":"bento"}

Je vois quatre grandes interfaces connectées.

### A. Interface client : Customer Experience

C'est la partie accessible après le scan du QR Code.

image_group{"query":["premium restaurant mobile digital menu QR food ordering smartphone UI photos categories"],"aspect_ratio":"16:9","layout":"carousel","num_per_query":1}

Fonctionnalités \:

1. Accès sans téléchargement d'application.
2. Identification de l'établissement et de la table.
3. Menu avec photos, descriptions et prix.
4. Français, anglais et wolof.
5. Catégories : entrées, plats, boissons, desserts.
6. Personnalisation des plats.
7. Choix des suppléments.
8. Gestion des quantités.
9. Panier.
10. Commande.
11. Paiement.
12. Suivi de la commande.
13. Demande d'assistance.
14. Demande d'addition.

**Amélioration importante : les menus doivent être réellement multilingues.**

Il ne suffit pas de traduire les boutons. Les descriptions, ingrédients, allergènes et instructions doivent également être traduits et validés par l'établissement.

Le wolof peut devenir un véritable élément de différenciation, particulièrement dans les établissements qui servent une clientèle locale.

### B. Interface serveur : Waiter App
image_group{"query":["restaurant waiter order taking tablet application table management interface"],"aspect_ratio":"16:9","layout":"carousel","num_per_query":1}

Le QR Code ne doit pas supprimer le travail des serveurs.

Il doit leur permettre de mieux travailler.

Fonctionnalités \:

- Visualisation des tables occupées.
- Réception des commandes.
- Attribution des commandes aux serveurs.
- Ajout manuel de commandes.
- Modification des commandes selon les règles autorisées.
- Appels clients.
- Demandes d'addition.
- Suivi des plats.
- Gestion des tables et déplacements.
- Paiement et confirmation des règlements en espèces.

Une commande peut donc être prise directement par le client ou par un serveur.

### C. Interface cuisine : Kitchen Display System (KDS)
image_group{"query":["professional restaurant kitchen display system KDS touchscreen order tickets cooking status"],"aspect_ratio":"16:9","layout":"carousel","num_per_query":1}

C'est une partie extrêmement importante.

La cuisine doit recevoir les commandes automatiquement.

Exemple \:

**Cuisine principale** (En direct)

# 02

**Nouvelles**

# 03

**En cours**

# 04

**Prêtes**

**Commande \#1042** (Nouvelle)

TABLE 08 · 12:42 · 3 articles

- 2 × Poulet braisé
- 1 × Frites
- 2 × Jus de bissap

[Exemple : Accepter la commande]

**Commande \#1041** (En préparation)

TABLE 03 · 12:39

- 1 × Thiéboudiène
- 1 × Eau minérale

Illustration conceptuelle du fonctionnement, non connectée à un restaurant.

Il faut prévoir plusieurs stations \:

- Cuisine chaude.
- Cuisine froide.
- Bar.
- Pâtisserie.
- Espace de préparation spécifique.

Par exemple, lorsqu'un client commande un burger et un jus, le burger est transmis à la cuisine et le jus au bar.

Chaque station dispose de sa propre file de production.

### D. Interface administrateur : Restaurant Management Dashboard
image_group{"query":["restaurant management SaaS dashboard analytics revenue orders restaurant tables clean interface"],"aspect_ratio":"16:9","layout":"carousel","num_per_query":1}

C'est ici que se trouve une grande partie de la valeur commerciale à long terme.

**Gestion des produits et menus**

- Création et modification des plats.
- Photos.
- Catégories.
- Prix.
- Variantes et suppléments.
- Disponibilité.
- Allergènes.
- Traductions.

**Gestion des tables**

- Création des salles.
- Numérotation des tables.
- QR Codes individuels.
- État des tables.
- Déplacement et fusion des tables.
- Historique des sessions.

**Gestion des commandes**

- Commandes QR.
- Commandes prises par les serveurs.
- Commandes à emporter.
- Commandes en livraison.
- Annulations.
- Historique.

**Gestion financière**

- Paiements.
- Encaissements.
- Remboursements.
- Clôture de caisse.
- Historique des transactions.
- Réconciliation.

**Gestion du personnel**

- Comptes employés.
- Rôles.
- Permissions.
- Attribution des commandes.
- Historique des actions.

**Analytics**

- Chiffre d'affaires.
- Nombre de commandes.
- Panier moyen.
- Plats les plus vendus.
- Heures de forte activité.
- Délai moyen de préparation.
- Tables les plus actives.
- Modes de paiement.
- Performance des différentes périodes.

---

## 7\. Les améliorations qui peuvent rendre le produit beaucoup plus intéressant

C'est ici que je voudrais pousser la réflexion.

Tu peux développer progressivement une plateforme qui ne se contente pas de recevoir des commandes, mais qui aide réellement le restaurateur à piloter son activité.

image_group{"query":["restaurant customer calling waiter from smartphone digital interface"],"aspect_ratio":"1:1","layout":"carousel","num_per_query":1}

**1\. Smart Waiter – Assistant de service**

Le client peut demander de l'eau, appeler un serveur, demander l'addition, signaler un problème ou recommander un plat.

Chaque demande arrive dans une file d'attente attribuable à un employé.

---

image_group{"query":["restaurant table ordering multiple guests smartphones shared table dining"],"aspect_ratio":"1:1","layout":"carousel","num_per_query":1}

**2\. Shared Table Session**

Plusieurs personnes à une même table peuvent commander depuis leurs téléphones.

Elles peuvent partager une addition ou payer séparément leurs propres commandes.

---

image_group{"query":["restaurant menu food photography digital marketing menu interface"],"aspect_ratio":"1:1","layout":"carousel","num_per_query":1}

**3\. Smart Menu**

Recommandations de plats, formules, promotions, suggestions de desserts et boissons.

L'objectif est d'augmenter intelligemment le panier moyen, sans rendre le menu envahissant.

---

image_group{"query":["restaurant inventory ingredients management kitchen storage shelves"],"aspect_ratio":"1:1","layout":"carousel","num_per_query":1}

**4\. Inventory &amp; Recipe Management**

Chaque plat possède une fiche technique avec ses ingrédients et quantités.

Une vente peut entraîner une diminution automatique du stock théorique.

---

image_group{"query":["restaurant owner analytics business intelligence charts tablet"],"aspect_ratio":"1:1","layout":"carousel","num_per_query":1}

**5\. Business Intelligence**

Identifier les plats les plus rentables, les périodes creuses, les produits peu vendus et les pertes.

Le restaurateur prend ses décisions à partir de données réelles.

---

image_group{"query":["hotel room service breakfast food tray hotel guest room"],"aspect_ratio":"1:1","layout":"carousel","num_per_query":1}

**6\. Hotel Room Service**

QR Code dans les chambres pour commander des repas, boissons, services et prestations.

Les commandes peuvent être associées à une chambre et, si le système hôtelier le permet, à la facture du client.

### Autres opportunités à explorer

| Fonctionnalité | Valeur apportée |
|--------|--------|
| Réservation de tables | Réduire les appels et organiser la salle |
| Programme de fidélité | Fidéliser la clientèle |
| Commande à emporter | Augmenter les canaux de vente |
| Livraison | Étendre les ventes |
| Site web restaurant | Présence digitale |
| Gestion des promotions | Stimuler les ventes |
| Gestion multi-établissements | Contrôler plusieurs restaurants |
| Gestion des fournisseurs | Mieux contrôler les achats |
| Gestion des coûts alimentaires | Améliorer les marges |
| Gestion des événements | Banquets, séminaires, cérémonies |

**Attention \:** toutes ces fonctionnalités ne doivent pas être développées simultanément. Elles constituent une vision d'évolution, pas le périmètre du premier produit.

## 8\. Extension vers les hôtels : une opportunité supplémentaire

Je pense qu'il faut distinguer deux produits complémentaires \:

- Restaurant Management : gestion des restaurants, cafés, fast-foods et espaces de restauration.
- Hospitality Management : gestion des services de restauration et des demandes dans les hôtels.

image_group{"query":["hotel room service QR code ordering smartphone hotel room","hotel restaurant breakfast QR menu table","hotel guest services digital concierge smartphone interface"],"aspect_ratio":"5:4"}

Un hôtel pourrait utiliser le système dans plusieurs endroits \:

| Emplacement | Fonctionnalité |
|--------|--------|
| Restaurant | Commande à table |
| Chambre | Room service |
| Bar | Commande de boissons |
| Piscine | Commande depuis un transat |
| Terrasse | Commande à table |
| Réception | Demande de services |
| Salle de conférence | Commande de restauration |

### Une fonctionnalité particulièrement intéressante : Room Charge

Un client peut commander depuis sa chambre et choisir \:

- Payer immédiatement par Wave.
- Payer par carte.
- Régler en espèces.
- Ajouter la commande à sa facture de chambre, sous réserve de vérification de son identité et de ses droits de consommation.

Pour cela, il faudra intégrer ultérieurement les logiciels de gestion hôtelière (PMS).

Je ne recommande pas de développer un PMS complet au départ. C'est un métier supplémentaire : réservations, chambres, check-in, check-out, housekeeping, facturation et gestion des séjours.

Notre plateforme doit d'abord devenir excellente dans la gestion des commandes et des services.

---

## 9\. Architecture technique recommandée

Je partirais sur une architecture SaaS multi-tenant, capable de gérer plusieurs établissements indépendants.

Tu dois pouvoir héberger 100, 500 ou 1 000 restaurants sans créer une application distincte pour chacun.

### Vue d'ensemble

**Customer Web App**

QR · Menu · Panier · Paiement · Suivi

**Staff App**

Serveurs · Caisse

**Kitchen App**

KDS · Production

**Admin Dashboard**

Gestion · Analytics

**Platform Admin**

SaaS · Tenants

**Application Backend / API**

Authentification · Autorisations · Business Logic · REST API

**PostgreSQL**

Données métier

**Redis**

Cache · Files · Événements

**Object Storage**

Photos · Documents

**Realtime**

WebSockets · Notifications

**External Integrations**

Wave · PayDunya · Orange Money · PMS · WhatsApp · Email

### Stack technique

Je recommande \:

| Couche | Technologie |
|--------|--------|
| Frontend | Next.js + React + TypeScript |
| UI | Tailwind CSS + shadcn/ui |
| Backend | NestJS ou backend TypeScript structuré |
| API | REST + OpenAPI |
| Database | PostgreSQL |
| ORM | Prisma ou Drizzle |
| Cache | Redis |
| Temps réel | WebSockets |
| Background jobs | BullMQ |
| Images | S3 compatible / Cloudflare R2 |
| Authentification | Sessions sécurisées / RBAC |
| Déploiement | Docker |
| Tests | Vitest + Playwright |

Je privilégierais un **monolithe modulaire** plutôt que des microservices dès le début.

Cela simplifie le développement, les transactions de commandes, la maintenance et le travail avec Claude Code et Codex.

### Architecture multi-tenant

Il faut concevoir dès le départ cette hiérarchie \:

```text
Platform
  └── Organization
        └── Brand
              └── Establishment
                    ├── Restaurant
                    ├── Hotel
                    └── Branch
                          ├── Dining Areas
                          ├── Tables
                          ├── Menus
                          ├── Employees
                          ├── Orders
                          └── Payments
```

Chaque établissement doit avoir ses paramètres \:

- Devise.
- Fuseau horaire.
- Langues.
- Moyens de paiement.
- Taxes et frais de service.
- Horaires.
- Zones de service.
- Utilisateurs et permissions.

La séparation des données entre clients doit être rigoureusement garantie. Le `tenant_id` doit être contrôlé dans chaque opération sensible, avec des tests d'isolation.

### Quelques décisions techniques importantes

**1\. QR Code sécurisé**

Un QR Code ne doit pas contenir simplement `/table/08`\.

Il doit utiliser un identifiant opaque et difficile à deviner, lié à un établissement et à une table. Il faut empêcher qu'un QR falsifié permette de commander sur une autre table.

**2\. Gestion des sessions**

Une table peut avoir plusieurs clients, plusieurs commandes et plusieurs paiements. Il faut donc distinguer \:

- La table physique.
- La session de repas.
- Les commandes successives.
- L'addition.
- Les paiements.

**3\. Temps réel**

Une commande acceptée doit apparaître à la cuisine et aux interfaces concernées sans actualisation manuelle.

**4\. Historique**

Les commandes, modifications, annulations, paiements et actions du personnel doivent être historisés.

**5\. Résilience**

Le système doit rester utilisable sur les téléphones et tablettes courants, même avec une connexion instable. Le menu peut être mis en cache, mais les commandes et paiements ne doivent jamais être présentés comme confirmés sans validation du serveur.

---

## 10\. Les règles métier à définir avant de coder

Cette partie est souvent sous-estimée, alors qu'elle est essentielle.

Voici les décisions que le produit doit prendre en charge.

| Sujet | Règle recommandée |
|--------|--------|
| Accès client | Sans inscription obligatoire |
| QR Code | Un QR par table ou emplacement |
| Commandes | Plusieurs commandes par session |
| Paiement | Avant ou après le service |
| Paiement espèces | Confirmation par le personnel |
| Modification | Avant acceptation en cuisine, ou intervention autorisée |
| Annulation | Selon le statut et les permissions |
| Rupture | Produit immédiatement indisponible |
| Cuisine | Routage selon la station |
| Addition | Commune ou individuelle |
| Service | Commande et assistance accessibles au client |
| Serveur | Peut saisir une commande manuellement |

### Exemple du cycle de vie d'une commande

1. **Création**
   
   Le client ou le serveur crée la commande.
2. **Validation**
   
   Contrôle des articles, des prix, de la disponibilité et des règles de paiement.
3. **Acceptation**
   
   La commande est acceptée et transmise aux stations de préparation.
4. **Préparation**
   
   La cuisine prépare les articles.
5. **Prête**
   
   Les articles sont disponibles.
6. **Service**
   
   Les plats sont remis au client.
7. **Clôture**
   
   L'addition est réglée et la session de table peut être clôturée.

Attention à ne pas confondre le statut d'une commande et celui d'un paiement. Une commande peut être acceptée et non payée, ou payée alors que la cuisine ne l'a pas encore préparée.

Il faut deux workflows distincts, reliés entre eux.

---

## 11\. Modèle économique : comment gagner de l'argent ?

Je recommande un modèle SaaS par abonnement, complété par des prestations d'installation et des modules additionnels.

### Première proposition de tarification

**Starter**

# 9 900 FCFA / mois

Pour les petits restaurants.

- Menu numérique.
- QR Codes.
- Gestion des commandes.
- Interface de gestion.
- Statistiques de base.

---

(Offre principale envisagée)

**Business**

# 19 900 FCFA / mois

Pour les restaurants structurés.

- Tout Starter.
- Cuisine KDS.
- Gestion des tables.
- Application serveur.
- Paiements intégrés.
- Analytics avancés.
- Gestion du personnel.

---

**Premium**

# 39 900 FCFA / mois

Pour les établissements plus exigeants.

- Tout Business.
- Gestion avancée des stations.
- Stocks et recettes.
- Fidélité.
- Réservations.
- Reporting avancé.
- Personnalisation.

---

**Enterprise**

# Sur devis

Pour les hôtels, chaînes et groupes.

- Multi-établissements.
- Administration centralisée.
- Intégrations PMS/POS.
- API.
- Permissions avancées.
- Support prioritaire.

Tarification hypothétique proposée pour notre produit, à tester commercialement. Ce ne sont pas des tarifs validés par des clients.

### Revenus supplémentaires

- Installation et configuration.
- Formation du personnel.
- Impression et fourniture des supports QR.
- Photographie professionnelle des menus.
- Personnalisation de l'interface.
- Intégrations avec des logiciels tiers.
- Modules avancés.
- Contrats multi-sites.

Je déconseille de commencer par une commission sur chaque commande. Elle complique la facturation et peut rendre l'offre moins attractive.

### Simulation de revenus
genui{"charts_widget_v2":{"content":{"chartType":"bar","meta":{"title":"Revenu mensuel r\u00e9current simul\u00e9","description":"Hypoth\u00e8se illustrative avec un abonnement moyen de 20 000 FCFA par \u00e9tablissement."},"xKey":"clients","series":[{"dataKey":"mrr","label":"MRR","valueSuffix":" FCFA","valueFormat":"compact"}],"data":[{"clients":"10 clients","mrr":200000},{"clients":"25 clients","mrr":500000},{"clients":"50 clients","mrr":1000000},{"clients":"100 clients","mrr":2000000},{"clients":"250 clients","mrr":5000000},{"clients":"500 clients","mrr":10000000}]}}}

Ces montants sont du chiffre d'affaires récurrent brut théorique, pas du bénéfice. Ils excluent les frais de paiement, hébergement, support, commercialisation, fiscalité et autres charges.

---

## 12\. La véritable différenciation à construire

Après cette analyse, je ne pense pas que tu devrais chercher à devenir une autre plateforme de menu numérique.

Je vois cinq axes stratégiques.

| Axe | Opportunité |
|--------|--------|
| Local-first | Sénégal, XOF, Wave, Orange Money, wolof |
| Operational-first | Cuisine, salle, caisse, personnel |
| Flexible | QR, commande serveur, comptoir, emporter |
| Hospitality | Restaurant, hôtel, room service |
| Data-driven | Rentabilité, performances, recommandations |

### Une opportunité particulièrement intéressante : AI Restaurant Assistant

L'IA ne doit pas être ajoutée simplement pour pouvoir annoncer qu'il s'agit d'un produit IA.

Elle doit résoudre des problèmes précis.

Voici des fonctionnalités envisageables à terme \:

**AI Menu Builder**

Le gérant importe un menu PDF, une photo ou un document. L'assistant extrait \:

- Les noms des plats.
- Les descriptions.
- Les catégories.
- Les prix.
- Les suppléments.

Le gérant vérifie et valide avant publication.

**AI Business Analyst**

Le restaurateur demande \:

- Quels sont mes cinq plats les plus rentables ?
- Pourquoi mon chiffre d'affaires a-t-il diminué cette semaine ?
- Quels sont les produits les moins vendus ?
- À quelle heure mon restaurant est-il le plus fréquenté ?
- Quels plats devrais-je mettre en avant ?

L'assistant répond à partir des données réelles, avec les périodes et les indicateurs utilisés.

**AI Inventory Assistant**

L'assistant analyse les historiques de vente et les stocks pour anticiper les besoins d'approvisionnement.

**AI Customer Assistant**

Un assistant conversationnel peut aider un client à comprendre le menu, identifier les ingrédients et choisir un plat selon ses préférences.

Mais il ne doit pas inventer des informations sur les allergènes ou la composition des plats.

---

## 13\. Stratégie de développement : ne pas construire toute la vision immédiatement

Je recommande une progression par étapes.

## Roadmap produit proposée

1. (Phase 1 · MVP)
   
   **QR Ordering &amp; Restaurant Operations**
   
   - Multi-tenant.
   - Création du restaurant.
   - Gestion des menus.
   - Photos et traductions.
   - Tables et QR Codes.
   - Panier et commandes.
   - Interface serveur.
   - KDS.
   - Paiement Wave / PayDunya.
   - Paiement espèces.
   - Tableau de bord basique.
   
   Objectif : faire fonctionner un restaurant réel de bout en bout.
2. **Phase 2 · Restaurant Management**
   
   - POS et caisse.
   - Gestion avancée des tables.
   - Partage des additions.
   - Réservations.
   - Stocks.
   - Fiches techniques.
   - Gestion des employés.
   - Rapports avancés.
3. **Phase 3 · Growth &amp; Customer Experience**
   
   - Fidélité.
   - Promotions.
   - Site web du restaurant.
   - Commandes à emporter.
   - Livraison.
   - CRM.
   - Marketing et notifications.
4. **Phase 4 · Hospitality**
   
   - Room service.
   - Gestion des demandes hôtelières.
   - Facturation chambre.
   - Intégrations PMS.
   - Multi-sites et groupes hôteliers.
5. **Phase 5 · Intelligence &amp; Automation**
   
   - AI Menu Builder.
   - AI Business Analyst.
   - Prévisions de ventes.
   - Prévisions de stocks.
   - Assistant conversationnel.
   - Automatisation des opérations.

### Ce que le MVP doit impérativement réussir

Je définirais le scénario de validation suivant \:

1. Un restaurateur crée son établissement.
2. Il ajoute ses plats et leurs photos.
3. Il crée dix tables et génère dix QR Codes.
4. Un client scanne le QR Code de la table 4.
5. Il consulte le menu en français ou en wolof.
6. Il sélectionne ses plats et passe commande.
7. La commande apparaît sur l'écran cuisine avec la table 4.
8. Le cuisinier accepte et prépare la commande.
9. Le serveur voit que la commande est prête.
10. Le client règle par Wave ou en espèces.
11. Le paiement est correctement enregistré.
12. La commande et la session sont clôturées.
13. Le gérant retrouve la vente dans son tableau de bord.

Si ce scénario fonctionne parfaitement dans un restaurant réel, tu as une première base commerciale solide.

## 14\. Validation commerciale : avant d'investir dans le développement

Je voudrais insister sur un point : la présence de nombreux concurrents signifie que nous ne devons pas supposer que les restaurateurs vont adopter notre solution simplement parce qu'elle fonctionne.

Il faut comprendre ce qui les empêche actuellement d'utiliser les solutions existantes.

### Les questions à poser aux restaurateurs

Je recommande de rencontrer au moins 15 à 20 établissements à Dakar, en privilégiant des profils différents.

Voici les questions les plus importantes \:

1. Comment prenez-vous actuellement les commandes ?
2. Comment les commandes arrivent-elles en cuisine ?
3. Quelles erreurs se produisent le plus souvent ?
4. Combien de temps un client attend-il habituellement avant de commander ?
5. Comment gérez-vous les commandes et les paiements ?
6. Utilisez-vous déjà un logiciel de caisse ?
7. Avez-vous déjà essayé un menu QR ?
8. Pourquoi avez-vous adopté ou abandonné cette solution ?
9. Quelles fonctionnalités vous manquent actuellement ?
10. Combien seriez-vous prêt à payer mensuellement pour résoudre ces problèmes ?

**Ne leur demande pas seulement s'ils aiment ton idée.** Demande-leur de te montrer comment ils travaillent actuellement.

C'est beaucoup plus révélateur.

### Expérimentation avec trois établissements

Je recommande de sélectionner \:

image_group{"query":["small Dakar Senegal local restaurant casual dining"],"aspect_ratio":"5:4","layout":"carousel","num_per_query":1}

**Restaurant classique**

Tables et service

image_group{"query":["African fast food restaurant counter Senegal"],"aspect_ratio":"5:4","layout":"carousel","num_per_query":1}

**Fast-food**

Commandes rapides

image_group{"query":["modern hotel restaurant dining room Senegal"],"aspect_ratio":"5:4","layout":"carousel","num_per_query":1}

**Hôtel-restaurant**

Service hybride

Pendant le pilote, mesure \:

| Indicateur | Ce que nous voulons vérifier |
|--------|--------|
| Temps avant commande | Diminue-t-il ? |
| Erreurs de commande | Sont-elles moins fréquentes ? |
| Temps de transmission | La cuisine reçoit-elle plus vite ? |
| Temps de préparation | Est-il mieux maîtrisé ? |
| Utilisation du QR | Les clients l'utilisent-ils réellement ? |
| Adoption du personnel | Les serveurs acceptent-ils le système ? |
| Paiements | Fonctionnent-ils correctement ? |
| Satisfaction | Clients et gérants sont-ils satisfaits ? |

Il faut aussi observer les clients qui préfèrent toujours commander auprès d'un serveur. Le système doit fonctionner pour eux également.

---

## 15\. Les principaux risques à anticiper

| Risque | Réponse à prévoir |
|--------|--------|
| Coupures Internet | Cache, PWA et procédures de secours |
| Clients sans smartphone | Commande assistée par serveur |
| QR Codes falsifiés | Tokens sécurisés et contrôle des sessions |
| Faux paiements | Confirmation serveur-à-serveur |
| Commandes abusives | Limitation et contrôle des commandes |
| Erreurs de cuisine | Validation et historique |
| Résistance du personnel | Formation et interface simple |
| Coût des équipements | Fonctionnement sur tablettes et téléphones existants |
| Concurrence | Différenciation opérationnelle |
| Complexité hôtelière | Intégration PMS progressive |

Il faudra également étudier les obligations applicables au traitement des données personnelles au Sénégal, notamment auprès de la Commission de Protection des Données Personnelles, ainsi que les conditions réglementaires des prestataires de paiement.

---

# 16\. Ma recommandation finale : construire un produit ExponentValue

Je vois ce projet comme un nouveau produit logiciel commercial d'ExponentValue.

Il s'inscrit bien dans ton orientation : construire des plateformes métier qui améliorent concrètement les opérations des entreprises, plutôt que multiplier les applications isolées.

### Positionnement recommandé

EXPONENTVALUE · PRODUCT CONCEPT

# Hospitality Operations Platform

## The operating system for modern hospitality businesses.

image_group{"query":["premium modern restaurant digital ordering technology tablet kitchen restaurant interior warm atmosphere"],"aspect_ratio":"16:9","layout":"carousel","num_per_query":1}

**Une plateforme unique pour connecter les clients, les équipes et les opérations des restaurants et établissements hôteliers.**

---

**Restaurant**

Commandes, tables, cuisine et caisse.

**Hospitality**

Room service et services hôteliers.

**Payments**

Mobile Money, cartes et espèces.

**Intelligence**

Analytics, prévisions et IA.

Je ne figerais pas encore le nom commercial. Il faudra d'abord vérifier sa disponibilité et construire une identité cohérente.

### La stratégie que je retiendrais

1. Commencer par le Sénégal, particulièrement Dakar.
2. Cibler d'abord les restaurants indépendants et les établissements de restauration structurés.
3. Construire une excellente expérience QR et une excellente gestion des commandes.
4. Ajouter progressivement les fonctions POS, stocks et gestion opérationnelle.
5. Étendre ensuite vers les hôtels et les chaînes.
6. Développer les fonctionnalités IA à partir des données et des besoins réellement observés.

### Les décisions structurantes à prendre

Avant de rédiger le cahier des charges définitif, voici les six décisions qui vont déterminer la conception du produit.

**1\. Quelle ambition pour le premier produit ?**

QR Ordering : menu, commande et paiement uniquement.

Restaurant Operations : QR, commandes, cuisine, serveurs et caisse.

Plateforme complète évolutive : restaurant, hôtel, gestion et intelligence.

---

**2\. Qui contrôle la prise de commande ?**

Le client principalement depuis son téléphone.

Le personnel principalement.

Les deux : client et personnel, selon la situation.

---

**3\. Quelle politique de paiement ?**

Paiement en ligne obligatoire avant transmission en cuisine.

Paiement flexible : en ligne, espèces ou règlement après service.

Paiement géré uniquement par le personnel.

---

**4\. Quel marché cibler initialement ?**

Restaurants, fast-foods, cafés et bars.

Hôtels et établissements d'hébergement.

Les deux, avec une base commune et des modules spécialisés.

---

**5\. Quel modèle commercial ?**

Abonnement SaaS mensuel ou annuel.

Commission sur les commandes.

Abonnement + services ou modules payants.

---

**6\. Quelle stratégie face aux coupures Internet ?**

Cloud uniquement.

Cloud avec PWA, cache et procédures de secours.

Serveur local dans chaque établissement avec synchronisation cloud.

[Valider mes décisions]

**Mon avis \:** cette idée a suffisamment de potentiel pour devenir un véritable produit SaaS d'ExponentValue. Mais le marché sénégalais compte déjà plusieurs solutions comparables. Notre réussite dépendra donc moins du nombre de fonctionnalités que de notre capacité à offrir un système fiable, agréable à utiliser, adapté aux habitudes locales et réellement adopté par les équipes des établissements.

La prochaine étape logique est de transformer ces décisions en un véritable dossier produit : vision, étude concurrentielle, spécifications fonctionnelles, règles métier, architecture, backlog et roadmap de réalisation.

* * *

**You:**

Voici mes décisions pour la plateforme Hospitality Operations : ambition = platform ; contrôle des commandes = hybrid ; paiement = online ; marché = restaurants ; modèle commercial = subscription ; stratégie hors ligne = resilient. À partir de ces choix, construisons le cahier des charges fonctionnel complet, les règles métier, l'architecture technique et le plan de réalisation du MVP.

* * *

**ChatGPT:**

# Cahier des charges fonctionnel et technique

## Hospitality Operations Platform — ExponentValue

(Cadrage produit validé) (MVP : Restaurants)

Nous allons maintenant passer de l'idée à la conception d'un véritable produit logiciel.

Je retiens tes six décisions comme fondations du projet \:

| Décision | Orientation retenue |
|--------|--------|
| Ambition | Plateforme complète et évolutive |
| Contrôle des commandes | Hybride : client + personnel |
| Paiement | En ligne obligatoire |
| Marché initial | Restaurants |
| Modèle commercial | Abonnement SaaS |
| Disponibilité | Cloud résilient avec PWA, cache et procédures de secours |

Il y a une distinction stratégique importante à conserver \:

**La vision est une Hospitality Operations Platform, mais le premier produit commercial sera une Restaurant Operations Platform.**

Nous ne devons pas développer un logiciel hôtelier complet dès le départ. Nous devons construire une base technologique suffisamment solide pour accueillir ultérieurement les hôtels, les chaînes et les autres métiers de l'hospitalité, sans alourdir le MVP.

### 1\. Définition officielle du produit

EXPONENTVALUE · PRODUCT SPECIFICATION

# Hospitality Operations Platform

## One platform. Every operation. Better hospitality.

image_group{"query":["modern restaurant technology integrated ordering management tablet kitchen digital restaurant interior"],"aspect_ratio":"16:9","layout":"carousel","num_per_query":1}

**Définition**

Plateforme SaaS multi-établissements permettant aux entreprises de restauration de digitaliser, centraliser et optimiser leurs opérations : prise de commande, gestion des tables, préparation en cuisine, paiement, personnel et pilotage de l'activité.

---

**Produit initial**

Restaurant Operations Management.

**Marché initial**

Restaurants indépendants, restaurants structurés, cafés et établissements de restauration au Sénégal.

**Proposition de valeur**

Connecter le client, le personnel, la cuisine et la direction dans un système opérationnel unique.

### 2\. Objectifs stratégiques et résultats attendus

Le produit doit répondre à cinq objectifs.

1. **Digitaliser la commande** \: permettre au client de consulter le menu et commander sans attendre un serveur.
2. **Fluidifier les opérations** \: transmettre automatiquement les commandes aux bonnes stations de préparation.
3. **Centraliser le service** \: réunir les commandes QR et celles prises par les employés.
4. **Sécuriser les transactions** \: gérer les paiements électroniques et leur rapprochement.
5. **Améliorer la gestion** \: fournir au responsable les données nécessaires pour piloter son restaurant.

Les indicateurs de succès du MVP seront notamment \:

- Temps entre commande et réception en cuisine.
- Taux d'erreur et de commandes annulées.
- Taux de réussite des paiements.
- Temps moyen de préparation.
- Nombre de commandes par période.
- Taux d'utilisation du canal QR.
- Adoption par les employés.
- Disponibilité du service.

---

## 3\. Périmètre fonctionnel

La plateforme sera organisée en six espaces fonctionnels et un espace d'administration SaaS.

## Organisation fonctionnelle

**Customer Experience**

Menu, panier, commande, paiement, suivi.

**Staff Operations**

Serveurs, tables, commandes, assistance.

**Kitchen Operations**

Stations, tickets, préparation, service.

**Payment Operations**

Checkout, transactions, remboursements.

**Management**

Menus, personnel, tables, reporting.

**Business Intelligence**

Ventes, performances et indicateurs.

**SaaS Platform Administration**

Tenants, abonnements, plans, support, configuration et supervision globale.

### 3.1. Customer Experience — interface client
image_group{"query":["restaurant mobile QR code menu ordering app modern smartphone food product interface"],"aspect_ratio":"16:9","layout":"carousel","num_per_query":1}

| ID | Fonctionnalité | Description | Priorité |
|--------|--------|--------|--------|
| CUS-001 | QR Access | Accès au restaurant et à la table via QR | P0 |
| CUS-002 | Digital Menu | Consultation du menu | P0 |
| CUS-003 | Multilingual | Français, anglais, wolof | P0 |
| CUS-004 | Product Details | Photos, descriptions, prix, ingrédients | P0 |
| CUS-005 | Customization | Options, suppléments et variantes | P0 |
| CUS-006 | Shopping Cart | Gestion du panier | P0 |
| CUS-007 | Order Placement | Création de commande | P0 |
| CUS-008 | Online Checkout | Paiement électronique | P0 |
| CUS-009 | Order Tracking | Suivi des statuts | P0 |
| CUS-010 | Order History | Historique de session | P1 |
| CUS-011 | Service Requests | Appel serveur et demandes | P1 |
| CUS-012 | Split Payment | Partage de l'addition | P2 |
| CUS-013 | Customer Feedback | Évaluation de l'expérience | P2 |

**Expérience attendue \:**

- Aucune installation d'application obligatoire.
- Aucun compte client obligatoire pour commander.
- Navigation mobile-first.
- Affichage rapide des photos et des produits.
- Commande possible en plusieurs fois sur une même table.
- Confirmation explicite du paiement et de la commande.
- Possibilité de recommencer un paiement en cas d'échec.

### 3.2. Staff Operations — interface du personnel
image_group{"query":["restaurant staff waiter tablet table management restaurant floor plan POS interface"],"aspect_ratio":"16:9","layout":"carousel","num_per_query":1}

| ID | Fonctionnalité | Description | Priorité |
|--------|--------|--------|--------|
| STF-001 | Staff Authentication | Connexion des employés | P0 |
| STF-002 | Table Overview | Visualisation des tables | P0 |
| STF-003 | Manual Ordering | Commande saisie par serveur | P0 |
| STF-004 | Order Monitoring | Suivi des commandes | P0 |
| STF-005 | Table Assignment | Attribution des tables | P0 |
| STF-006 | Customer Assistance | Gestion des demandes | P1 |
| STF-007 | Table Transfer | Déplacement de session | P1 |
| STF-008 | Order Modification | Modification autorisée | P1 |
| STF-009 | Order Cancellation | Annulation contrôlée | P0 |
| STF-010 | Service Completion | Confirmation de livraison | P0 |

L'interface serveur doit permettre de gérer à la fois les commandes QR et les commandes saisies manuellement.

Une commande manuelle devra suivre le même circuit métier qu'une commande client. Il ne faut surtout pas développer deux systèmes de commande indépendants.

### 3.3. Kitchen Operations — Kitchen Display System
image_group{"query":["restaurant KDS kitchen display touchscreen order ticket management system professional"],"aspect_ratio":"16:9","layout":"carousel","num_per_query":1}

| ID | Fonctionnalité | Description | Priorité |
|--------|--------|--------|--------|
| KIT-001 | Kitchen Dashboard | Écran principal cuisine | P0 |
| KIT-002 | Real-time Orders | Réception temps réel | P0 |
| KIT-003 | Table Identification | Identification table | P0 |
| KIT-004 | Order Acceptance | Acceptation des commandes | P0 |
| KIT-005 | Preparation Status | Mise en préparation | P0 |
| KIT-006 | Ready Status | Commande prête | P0 |
| KIT-007 | Station Routing | Distribution par station | P1 |
| KIT-008 | Preparation Timer | Chronomètre de préparation | P1 |
| KIT-009 | Delayed Orders | Identification des retards | P1 |
| KIT-010 | Kitchen History | Historique des tickets | P1 |

Le KDS doit pouvoir fonctionner sur une tablette ou un écran tactile classique.

### 3.4. Menu &amp; Catalog Management

C'est le module central de configuration des produits.

**Gestion des catégories \:**

- Création, modification et suppression.
- Ordre d'affichage.
- Activation et désactivation.
- Traductions.

**Gestion des produits \:**

- Nom et description.
- Photos.
- Prix.
- Catégorie.
- Temps de préparation estimé.
- Disponibilité.
- Allergènes et ingrédients.
- Options et suppléments.
- Langues disponibles.

**Gestion des menus \:**

- Menus par établissement.
- Menus par zone ou période.
- Menus permanents et temporaires.
- Menus du jour.
- Promotions et formules, à développer progressivement.

Un produit peut appartenir à plusieurs menus, mais son identité et sa fiche de base doivent rester centralisées.

### 3.5. Table &amp; Floor Management
image_group{"query":["restaurant digital floor plan table management software interface top view"],"aspect_ratio":"16:9","layout":"carousel","num_per_query":1}

Fonctionnalités \:

- Création de salles.
- Création de zones.
- Création et numérotation des tables.
- Génération de QR Codes.
- Téléchargement et impression des QR Codes.
- Attribution des serveurs.
- Visualisation des tables occupées.
- Ouverture et clôture des sessions.
- Transfert des sessions entre tables.

États possibles d'une table \:

`AVAILABLE → OCCUPIED → BILL_REQUESTED → CLEANING → AVAILABLE`

Une table et une session de commande ne doivent pas être confondues : une table peut avoir plusieurs sessions successives.

### 3.6. Payment Operations

Ce module est particulièrement sensible.

Les moyens de paiement envisagés \:

- Wave.
- Orange Money.
- Carte bancaire.
- Autres méthodes électroniques disponibles par prestataire.

Pour le MVP, je recommande de privilégier une passerelle agrégeant plusieurs moyens de paiement, tout en gardant une architecture permettant d'ajouter une intégration directe ultérieurement.

**Fonctionnalités \:**

- Création d'une intention de paiement.
- Calcul du montant.
- Redirection ou affichage du checkout.
- Réception de notifications.
- Vérification de transaction.
- Confirmation.
- Gestion des échecs.
- Réessai.
- Remboursement total ou partiel selon le prestataire.
- Historique des transactions.
- Rapprochement avec les commandes.

**Règle liée à ta décision \:** aucune commande client ne sera envoyée en préparation avant confirmation du paiement en ligne.

Les commandes saisies par un serveur suivront également cette règle.

Une commande pourra rester en attente de paiement, mais ne devra jamais apparaître comme une commande payée.

### 3.7. Management Dashboard
image_group{"query":["modern restaurant SaaS business management dashboard sales orders statistics user interface"],"aspect_ratio":"16:9","layout":"carousel","num_per_query":1}

L'administrateur du restaurant doit pouvoir accéder à \:

- Résumé des ventes.
- Nombre de commandes.
- Chiffre d'affaires encaissé.
- Montants en attente.
- Paiements réussis et échoués.
- Panier moyen.
- Plats populaires.
- Activité des tables.
- Temps de préparation.
- Historique des commandes.
- Performance des stations.

Pour le MVP, les statistiques doivent être calculées à partir des commandes et paiements réellement enregistrés, sans introduire de prévisions artificielles.

---

## 4\. Règles métier détaillées

Les règles métier constituent le contrat de fonctionnement du système. Elles doivent être documentées avant le développement des modules.

### 4.1. Gestion des établissements

| ID | Règle |
|--------|--------|
| BR-001 | Chaque établissement appartient à une organisation. |
| BR-002 | Chaque organisation dispose de ses utilisateurs et permissions. |
| BR-003 | Les données d'un établissement sont isolées des autres tenants. |
| BR-004 | Un utilisateur peut avoir plusieurs rôles selon son affectation. |
| BR-005 | Les menus, tables et commandes sont rattachés à un établissement. |
| BR-006 | Chaque établissement définit sa devise, ses horaires et ses paramètres. |

### 4.2. Gestion des commandes

| ID | Règle |
|--------|--------|
| BR-010 | Une commande appartient à une session de table ou à un canal autorisé. |
| BR-011 | Une session peut contenir plusieurs commandes. |
| BR-012 | Une commande possède un numéro unique dans son établissement. |
| BR-013 | Les prix sont enregistrés comme instantanés au moment de la commande. |
| BR-014 | Une commande ne peut contenir un produit indisponible. |
| BR-015 | Les modifications après paiement sont historisées. |
| BR-016 | Une commande ne peut être transmise en cuisine sans paiement confirmé. |
| BR-017 | Une commande ne peut être préparée deux fois à cause d'une notification répétée. |
| BR-018 | Toute annulation suit une permission et une politique définies. |
| BR-019 | Les commandes ne sont jamais supprimées physiquement de l'historique opérationnel. |

### 4.3. Gestion des paiements

| ID | Règle |
|--------|--------|
| BR-020 | Chaque tentative de paiement possède une référence unique. |
| BR-021 | Une confirmation doit provenir d'une source authentifiée. |
| BR-022 | Le retour navigateur ne constitue pas une preuve de paiement. |
| BR-023 | Une transaction confirmée ne peut être enregistrée deux fois. |
| BR-024 | Le montant payé doit correspondre au montant attendu. |
| BR-025 | Un paiement échoué ne déclenche pas la préparation. |
| BR-026 | Les remboursements sont des opérations distinctes et traçables. |
| BR-027 | Une commande déjà payée ne peut être payée une seconde fois sans nouvelle dette explicite. |
| BR-028 | Une commande peut avoir plusieurs paiements partiels si cette fonction est activée. |

### 4.4. Gestion des tables

| ID | Règle |
|--------|--------|
| BR-030 | Chaque table appartient à une zone et un établissement. |
| BR-031 | Chaque QR Code identifie une table de manière sécurisée. |
| BR-032 | Une table peut recevoir plusieurs clients dans une même session. |
| BR-033 | Plusieurs téléphones peuvent commander sur la même session. |
| BR-034 | Une session clôturée ne peut plus recevoir de nouvelles commandes. |
| BR-035 | Un transfert de table conserve l'historique des commandes. |

### 4.5. Gestion des prix et des produits

| ID | Règle |
|--------|--------|
| BR-040 | Les prix sont gérés en unités monétaires entières pour le XOF. |
| BR-041 | Les prix historiques d'une commande ne changent pas après modification du menu. |
| BR-042 | Les options obligatoires doivent être sélectionnées avant validation. |
| BR-043 | Les quantités et suppléments sont contrôlés côté serveur. |
| BR-044 | La disponibilité est vérifiée au moment de la validation. |
| BR-045 | Les traductions manquantes utilisent une langue de repli définie. |

### 4.6. Gestion des abonnements

| ID | Règle |
|--------|--------|
| BR-050 | Chaque organisation possède un abonnement ou une période d'essai autorisée. |
| BR-051 | Les fonctionnalités disponibles dépendent du plan. |
| BR-052 | Les renouvellements sont historisés. |
| BR-053 | Un abonnement expiré déclenche les restrictions prévues au contrat. |
| BR-054 | Les données du restaurant ne sont pas immédiatement supprimées après expiration. |
| BR-055 | Les abonnements SaaS sont distincts des paiements des clients du restaurant. |

---

## 5\. Architecture des workflows

Il faut éviter une architecture dans laquelle chaque interface possède ses propres règles de gestion.

Le backend doit être la source de vérité.

### Workflow A : commande client QR

```mermaid

flowchart TD
    A["Client scanne le QR Code"] --> B["Identification établissement / table"]
    B --> C["Chargement du menu"]
    C --> D["Sélection des produits"]
    D --> E["Validation du panier"]
    E --> F["Vérification prix et disponibilité"]
    F --> G["Création de la commande en attente"]
    G --> H["Création du paiement"]
    H --> I["Checkout du prestataire"]
    I --> J{"Paiement confirmé ?"}
    J -->|Non| K["En attente / échec / réessai"]
    K --> H
    J -->|Oui| L["Vérification serveur"]
    L --> M["Commande payée"]
    M --> N["Transmission au KDS"]
    N --> O["Préparation"]
    O --> P["Commande prête"]
    P --> Q["Service au client"]
    Q --> R["Clôture"]
```

### Workflow B : commande prise par un serveur

```mermaid

flowchart TD
    A["Serveur connecté"] --> B["Sélection de la table"]
    B --> C["Création de la commande"]
    C --> D["Validation du panier"]
    D --> E["Paiement en ligne"]
    E --> F{"Confirmation"}
    F -->|Échec| G["Commande en attente"]
    F -->|Réussi| H["Commande payée"]
    H --> I["Transmission en cuisine"]
    I --> J["Préparation"]
    J --> K["Service"]
```

### Workflow C : commande cuisine

```mermaid

flowchart TD
    A["Commande payée"] --> B["Distribution aux stations"]
    B --> C["Nouvelle commande"]
    C --> D["Acceptation"]
    D --> E["En préparation"]
    E --> F["Prête"]
    F --> G["Notification serveur"]
    G --> H["Service"]
    H --> I["Terminée"]
```

---

## 6\. États métier à implémenter

Il faut utiliser des états explicites plutôt que des booléens dispersés.

**Commande \:**

```text
PENDING_PAYMENT
PAID
ACCEPTED
PREPARING
READY
SERVED
COMPLETED
CANCELLED
REFUND_PENDING
REFUNDED
```

Attention : `REFUND_PENDING` et `REFUNDED` ne doivent pas être confondus avec les états de préparation. Dans l'implémentation, le remboursement sera un état du paiement ou une opération financière, et non un remplacement automatique du statut opérationnel de la commande.

**Paiement \:**

```text
CREATED
PENDING
PROCESSING
SUCCEEDED
FAILED
EXPIRED
CANCELLED
PARTIALLY_REFUNDED
REFUNDED
```

**Session de table \:**

```text
OPEN
BILL_REQUESTED
CLOSING
CLOSED
```

**Ticket cuisine \:**

```text
NEW
ACCEPTED
PREPARING
READY
SERVED
CANCELLED
```

Chaque transition devra être validée par une machine à états métier avec contrôle des permissions.

---

## 7\. Architecture technique cible

### 7.1. Choix architectural

Je recommande un **Modular Monolith SaaS**, organisé par domaines métier.

Pourquoi ?

- Le produit comporte plusieurs domaines qui doivent communiquer étroitement.
- Les commandes et les paiements nécessitent une cohérence transactionnelle.
- Une architecture microservices serait prématurée.
- Le monolithe modulaire permet de travailler efficacement avec plusieurs agents de développement.
- Les modules pourront être extraits en services indépendants lorsque leur charge le justifiera.

### 7.2. Stack technologique proposée

**Frontend** (Retenu)

image_group{"query":["Next.js logo"],"aspect_ratio":"1:1","layout":"carousel","num_per_query":1}

**Next.js + React + TypeScript**

Interfaces client, personnel et administration.

image_group{"query":["Tailwind CSS logo"],"aspect_ratio":"1:1","layout":"carousel","num_per_query":1}

**Tailwind CSS + shadcn/ui**

Design system et composants.

---

**Backend**

image_group{"query":["NestJS logo"],"aspect_ratio":"1:1","layout":"carousel","num_per_query":1}

**NestJS + TypeScript**

API REST, règles métier et orchestration.

---

**Données et infrastructure**

image_group{"query":["PostgreSQL logo"],"aspect_ratio":"1:1","layout":"carousel","num_per_query":1}

**PostgreSQL**

Base principale.

image_group{"query":["Redis logo"],"aspect_ratio":"1:1","layout":"carousel","num_per_query":1}

**Redis**

Cache et jobs.

image_group{"query":["Prisma ORM logo"],"aspect_ratio":"1:1","layout":"carousel","num_per_query":1}

**Prisma**

Accès aux données.

image_group{"query":["Docker logo"],"aspect_ratio":"1:1","layout":"carousel","num_per_query":1}

**Docker**

Conteneurisation.

---

**Temps réel et résilience**

- WebSockets / Socket.IO.
- PWA et Service Workers.
- IndexedDB pour les données locales non sensibles.
- BullMQ pour les tâches asynchrones.
- S3 compatible pour les images.
- Monitoring, logs et alertes.

Ces choix constituent la baseline technique proposée. Ils devront être confirmés par un ADR avant le démarrage du développement.

### 7.3. Organisation des applications

Je recommande un monorepo.

```text
hospitality-operations/
│
├── apps/
│   ├── customer-web/
│   ├── staff-dashboard/
│   ├── kitchen-display/
│   ├── restaurant-admin/
│   ├── platform-admin/
│   └── api/
│
├── packages/
│   ├── ui/
│   ├── design-system/
│   ├── shared-types/
│   ├── validation/
│   ├── api-client/
│   ├── auth/
│   ├── i18n/
│   └── config/
│
├── database/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   ├── migrations/
│   │   └── seeds/
│   └── scripts/
│
├── infrastructure/
│   ├── docker/
│   ├── deployment/
│   ├── monitoring/
│   └── backups/
│
├── docs/
│   ├── product/
│   ├── functional/
│   ├── architecture/
│   ├── business-rules/
│   ├── api/
│   ├── security/
│   ├── adr/
│   └── operations/
│
├── tests/
│   ├── integration/
│   ├── e2e/
│   ├── performance/
│   └── security/
│
├── scripts/
├── .github/
├── docker-compose.yml
├── pnpm-workspace.yaml
├── turbo.json
├── CLAUDE.md
├── README.md
└── package.json
```

Cette organisation permet de développer les différentes interfaces séparément tout en partageant les composants et les contrats API.

### 7.4. Domaines backend

```text
src/
├── modules/
│   ├── identity/
│   ├── tenancy/
│   ├── organizations/
│   ├── establishments/
│   ├── users/
│   ├── roles-permissions/
│   ├── catalog/
│   ├── menus/
│   ├── tables/
│   ├── sessions/
│   ├── orders/
│   ├── kitchen/
│   ├── payments/
│   ├── subscriptions/
│   ├── notifications/
│   ├── analytics/
│   └── audit-logs/
│
├── common/
├── infrastructure/
├── integrations/
│   ├── payment-providers/
│   ├── storage/
│   └── messaging/
│
└── main.ts
```

Chaque module doit posséder \:

- Son domaine métier.
- Ses services.
- Ses règles de validation.
- Ses DTO.
- Ses interfaces publiques.
- Ses tests.
- Ses événements métier.

Les modules ne doivent pas accéder librement aux tables et services internes des autres modules.

### 7.5. Modèle de données principal

Voici les principales entités à prévoir \:

| Domaine | Entités |
|--------|--------|
| SaaS | Organization, Subscription, Plan, Feature |
| Établissement | Establishment, Branch, BusinessSettings |
| Utilisateurs | User, StaffProfile, Role, Permission |
| Catalogue | Category, Product, ProductTranslation, ModifierGroup, ModifierOption |
| Menu | Menu, MenuItem, MenuSchedule |
| Tables | DiningArea, RestaurantTable, QRToken |
| Sessions | TableSession, SessionParticipant |
| Commandes | Order, OrderItem, OrderItemModifier, OrderStatusHistory |
| Cuisine | KitchenStation, KitchenTicket, KitchenTicketItem |
| Paiements | Payment, PaymentAttempt, PaymentWebhook, Refund |
| Finance | PaymentLedgerEntry, ReconciliationRecord |
| Traçabilité | AuditLog, Notification, OutboxEvent |

**Trois décisions de conception essentielles \:**

1. Les montants doivent être stockés sous forme entière dans la plus petite unité monétaire pertinente, avec devise explicite.
2. Les commandes doivent conserver un instantané du produit, de son prix et de ses options au moment de l'achat.
3. Les paiements doivent disposer d'un historique indépendant des statuts de commande.

### 7.6. Architecture des paiements

```text
Payment Module
│
├── Payment Orchestrator
│   ├── Create Payment
│   ├── Verify Payment
│   ├── Handle Webhook
│   └── Refund Payment
│
├── Provider Interface
│   ├── PayDunya Adapter
│   ├── Wave Adapter
│   └── Future Providers
│
├── Payment Records
│   ├── Payment
│   ├── PaymentAttempt
│   ├── WebhookEvent
│   └── Refund
│
└── Reconciliation
```

L'intégration doit être basée sur une interface commune aux prestataires, sans coupler le domaine métier à Wave ou PayDunya.

Un mécanisme d'outbox transactionnelle permettra de garantir la publication des événements après validation des transactions en base.

### 7.7. Sécurité et isolation SaaS

Les exigences suivantes sont obligatoires \:

- Authentification sécurisée.
- RBAC et permissions par établissement.
- Isolation multi-tenant.
- Validation systématique côté backend.
- Protection contre les accès inter-établissements.
- Protection contre les commandes répétées.
- Signature et vérification des webhooks.
- Gestion des secrets hors du code.
- Journalisation des actions sensibles.
- Sauvegardes automatiques.
- Politique de rétention des données.
- Protection contre les attaques courantes OWASP.
- Tests d'autorisation et d'isolation.

Il faut également prévoir une gestion stricte des sessions publiques ouvertes par QR Code : un token de table ne doit pas donner accès à des données privées ou financières d'autres clients.

---

## 8\. Stratégie Offline Resilient

C'est une exigence importante compte tenu des conditions de connectivité que peuvent rencontrer certains restaurants.

Mais il faut distinguer trois situations.

**Niveau 1 — Connexion normale** (Complet)

- Menu et photos disponibles.
- Commandes.
- Paiement.
- Synchronisation en temps réel.
- KDS et suivi.
  
  ---
  
  **Niveau 2 — Connexion instable** (Dégradé)
- Menu disponible depuis le cache.
- Interfaces déjà ouvertes conservées.
- Indication claire de l'état de connexion.
- Reconnexion automatique.
- Réconciliation des événements reçus.
  
  ---
  
  **Niveau 3 — Déconnexion totale** (Limité)
- Consultation des données précédemment mises en cache.
- Aucune confirmation fictive de paiement.
- Aucune commande considérée comme payée.
- Information visible invitant le client à réessayer.
- Procédure manuelle de continuité du restaurant.

### Ce que je recommande techniquement

**PWA \:** installation possible sur téléphone, tablette et ordinateur.

**Service Worker \:** mise en cache des ressources essentielles.

**IndexedDB \:** conservation locale des informations non sensibles nécessaires à l'interface.

**Background Sync \:** reprise de certaines opérations non financières après reconnexion, avec contrôles d'idempotence.

**Realtime Recovery \:** reconnexion WebSocket et récupération des événements manquants à partir du backend.

Il faut être très prudent avec la commande offline : comme le paiement en ligne est obligatoire, il ne faut jamais mettre en file d'attente une commande et prétendre qu'elle a été validée.

Pour le MVP, la résilience sera donc principalement une résilience de consultation et de continuité d'interface, pas une promesse de paiement ou de commande totalement offline.

---

## 9\. Expérience utilisateur et design system

Le produit aura plusieurs interfaces, mais elles doivent partager une identité visuelle et des composants communs.

### Direction UX

| Interface | Priorité UX |
|--------|--------|
| Client | Rapidité, simplicité, photos |
| Serveur | Navigation rapide, peu d'étapes |
| Cuisine | Lisibilité, grandes commandes |
| Administration | Contrôle, clarté, efficacité |
| Plateforme SaaS | Gestion et supervision |

### Principes à respecter

- Mobile-first pour les clients.
- Tablettes-first pour la cuisine.
- Desktop et tablette pour les administrateurs.
- Support des écrans tactiles.
- Contraste et lisibilité élevés.
- États de chargement et erreurs explicites.
- Navigation simple.
- Accessibilité raisonnable WCAG 2.2 AA.
- Localisation FR / EN / WO.

Le design system doit prévoir les composants partagés : boutons, champs, modales, tableaux, cartes de commande, badges de statut, notifications, menus, sélecteurs et composants de paiement.

---

## 10\. Exigences non fonctionnelles

Ces exigences doivent être intégrées aux critères de validation technique.

| Catégorie | Objectif initial |
|--------|--------|
| Disponibilité | 99,5 % mensuel en phase de production initiale |
| API | P95 inférieur à 500 ms sur opérations ordinaires, hors prestataires externes |
| Temps réel | Affichage cible inférieur à 2 secondes sur réseau fonctionnel |
| Sécurité | Contrôle d'accès systématique |
| Isolation | Aucune fuite inter-tenant |
| Sauvegarde | Sauvegarde quotidienne minimum, avec objectif de restauration défini |
| Monitoring | Logs, métriques et alertes |
| Compatibilité | Navigateurs mobiles et desktop modernes |
| Langues | FR, EN, WO |
| Évolutivité | Architecture multi-établissements |
| Paiement | Idempotence et rapprochement |
| Tests | Unitaires, intégration et E2E |

Ces valeurs sont des objectifs de conception, pas des performances déjà démontrées. Elles devront être mesurées en préproduction et ajustées en fonction du matériel, de l'hébergement et des conditions réseau.

---

# 11\. Délimitation précise du MVP

Nous devons maintenant distinguer ce qui est indispensable à la première version de ce qui appartient aux versions suivantes.

Je propose trois niveaux.

**P0 — Indispensable** (MVP)

Sans ces fonctionnalités, le produit ne peut pas être commercialisé pour son usage principal.

- Multi-tenant et création d'établissement.
- Authentification et permissions.
- Gestion des menus et produits.
- Photos et traductions.
- Gestion des tables.
- Génération des QR Codes.
- Sessions de table.
- Panier.
- Commandes client et serveur.
- Paiement en ligne.
- Webhooks et confirmation de paiement.
- KDS.
- Gestion des statuts.
- Tableau de bord simple.
- Gestion des abonnements.
- PWA et cache.
- Journalisation et sécurité.
  
  ---
  
  **P1 — Extension proche**
- Plusieurs stations de cuisine.
- Notifications avancées.
- Gestion avancée du personnel.
- Historique et reporting avancés.
- Gestion des promotions.
- Remboursements depuis l'administration.
- Export CSV.
- Gestion avancée des tables.
- Gestion des horaires de menus.
  
  ---
  
  **P2 — Évolution produit**
- Stocks et recettes.
- POS complet.
- Réservations.
- Fidélité.
- CRM.
- Livraison.
- Commandes à emporter.
- Multi-sites avancé.
- AI Business Analyst.
- AI Menu Builder.
- Intégrations PMS hôtelières.

**Point important \:** le MVP doit intégrer une véritable base SaaS, mais ne doit pas intégrer toutes les fonctionnalités d'un ERP de restauration.

Le catalogue, les commandes, les paiements et le KDS constituent le cœur du produit.

---

# 12\. Critères d'acceptation du MVP

Le produit ne sera pas considéré comme terminé simplement parce que les interfaces existent.

Chaque parcours doit être fonctionnel de bout en bout.

### Scénario 1 — Création et configuration du restaurant

- Le propriétaire crée son compte.
- Il crée son établissement.
- Il configure les informations principales.
- Il ajoute ses catégories et produits.
- Il ajoute les photos et traductions.
- Il crée les salles et tables.
- Il génère les QR Codes.
- Il peut prévisualiser le menu public.

(Critère de réussite) Un restaurant peut être configuré sans intervention technique de l'équipe ExponentValue.

### Scénario 2 — Commande client

- Un client scanne le QR Code.
- Le système identifie correctement l'établissement et la table.
- Le client consulte les produits.
- Il choisit ses options.
- Il ajoute les produits au panier.
- Le serveur valide la disponibilité et les prix.
- Une commande en attente de paiement est créée.

(Critère de réussite) Le montant de la commande est correctement calculé et aucune donnée de prix fournie par le navigateur n'est considérée comme fiable.

### Scénario 3 — Paiement

- Le client sélectionne un moyen de paiement.
- Une transaction est créée.
- Le client effectue le paiement.
- Le backend reçoit la notification.
- Le backend vérifie le paiement.
- La commande passe à l'état payé.
- L'événement de transmission est publié une seule fois.

(Critère de réussite) Une notification répétée ne crée jamais une deuxième commande cuisine ni un deuxième encaissement.

### Scénario 4 — Cuisine

- La commande apparaît sur le KDS.
- La cuisine accepte la commande.
- Elle passe en préparation.
- Elle est marquée comme prête.
- Le serveur reçoit l'information.
- La commande est remise au client.

(Critère de réussite) Les statuts sont synchronisés entre les interfaces.

### Scénario 5 — Résilience

- Le menu précédemment consulté reste accessible lorsque cela est possible.
- La perte de connexion est clairement signalée.
- Le paiement n'est jamais confirmé hors ligne.
- Le système récupère correctement son état après reconnexion.
- Aucun événement n'est traité deux fois.

(Critère de réussite) La reconnexion ne provoque ni doublons ni incohérences de commande.

### Scénario 6 — Abonnement SaaS

- Le propriétaire peut consulter son plan.
- Le système connaît son statut d'abonnement.
- Les limites et fonctionnalités du plan sont appliquées.
- Les renouvellements sont historisés.
- Les restrictions après expiration sont contrôlées.

(Critère de réussite) Un établissement ne peut pas utiliser les fonctionnalités auxquelles son abonnement ne lui donne pas accès.

---

# 13\. Plan de réalisation du MVP

Je recommande une réalisation en 8 phases, avec des jalons de validation.

## Planning indicatif

Estimation de conception et développement sur environ 12 à 16 semaines, sous réserve de disponibilité de l'équipe et des intégrations externes.

1. **Phase 0 — Product &amp; Technical Foundation**
   
   (Semaine 1–2)
   
   - Validation du cahier des charges.
   - Architecture et ADR.
   - Modèle de données.
   - Design system.
   - Monorepo.
   - Environnement de développement.
   - CI/CD.
   - Stratégie de tests.
   
   Livrable : fondation technique validée.
2. **Phase 1 — SaaS Core &amp; Identity**
   
   (Semaine 3–4)
   
   - Authentification.
   - Organisations.
   - Établissements.
   - Utilisateurs.
   - Rôles et permissions.
   - Paramètres.
   - Gestion des abonnements de base.
   
   Livrable : un restaurateur peut créer et administrer son espace.
3. **Phase 2 — Catalog &amp; Tables**
   
   (Semaine 5–6)
   
   - Catégories.
   - Produits.
   - Images.
   - Traductions.
   - Menus.
   - Zones et tables.
   - QR Codes.
   - Sessions.
   
   Livrable : restaurant entièrement configuré.
4. **Phase 3 — Ordering Engine**
   
   (Semaine 7–8)
   
   - Menu public.
   - Panier.
   - Options.
   - Commandes QR.
   - Commandes serveur.
   - Validation métier.
   - Statuts.
   - Historique.
   
   Livrable : moteur de commandes opérationnel.
5. **Phase 4 — Payment Integration**
   
   (Semaine 9–10)
   
   - Payment Orchestrator.
   - Intégration du prestataire choisi.
   - Checkout.
   - Webhooks.
   - Vérification.
   - Idempotence.
   - Gestion des échecs.
   - Rapprochement initial.
   
   Livrable : paiement réel en environnement de test puis production contrôlée.
6. **Phase 5 — Kitchen &amp; Staff Operations**
   
   (Semaine 11–12)
   
   - KDS.
   - Transmission temps réel.
   - Gestion des tickets.
   - Interface serveur.
   - Suivi de préparation.
   - Notifications.
   - Service.
   
   Livrable : parcours opérationnel complet.
7. **Phase 6 — Management &amp; Resilience**
   
   (Semaine 13–14)
   
   - Dashboard.
   - Statistiques.
   - PWA.
   - Cache.
   - Reconnexion.
   - Sauvegardes.
   - Monitoring.
   - Sécurité.
   
   Livrable : version candidate au pilote.
8. **Phase 7 — QA &amp; Pilot**
   
   (Semaine 15–16)
   
   - Tests E2E.
   - Tests de paiement.
   - Tests de charge.
   - Tests d'isolation.
   - Tests réseau dégradé.
   - Formation.
   - Installation pilote.
   - Corrections.
   
   Livrable : MVP exploitable dans un établissement réel.

Les phases peuvent se chevaucher partiellement, mais le paiement et le moteur de commandes doivent être suffisamment stabilisés avant l'intégration finale du KDS.

## 14\. Organisation du travail avec une Dev Agent Team

Pour le développement avec Claude Code et Codex, je recommande une organisation par responsabilités, pas une multiplication excessive d'agents.

| Agent | Responsabilité |
|--------|--------|
| Product Architect | Cohérence produit et spécifications |
| System Architect | Architecture, ADR et intégrations |
| Backend Engineer | API et logique métier |
| Frontend Engineer | Interfaces et design system |
| Payment Engineer | Paiements et sécurité transactionnelle |
| Operations Engineer | KDS, temps réel et PWA |
| QA Engineer | Tests et validation |
| Security Reviewer | Isolation, permissions et sécurité |

L'agent Product Architect et le System Architect doivent être responsables de la cohérence transversale.

Les agents de développement ne doivent pas modifier librement les règles métier ou les contrats des autres domaines sans validation.

### Règles de travail

1. Chaque tâche possède un identifiant.
2. Chaque tâche référence les spécifications concernées.
3. Chaque module possède des tests.
4. Les contrats API sont documentés.
5. Les changements structurels nécessitent un ADR.
6. Les changements de base de données nécessitent des migrations.
7. Chaque fonctionnalité doit être testée avant intégration.
8. Aucun paiement réel ne doit être utilisé dans les tests automatisés.
9. Les intégrations sont d'abord développées en sandbox.
10. Les fonctionnalités ne sont validées qu'après vérification des critères d'acceptation.

---

## 15\. Risques techniques et décisions à verrouiller

Voici les points qui méritent une validation avant le développement.

| Sujet | Risque | Décision recommandée |
|--------|--------|--------|
| Paiement | Dépendance aux prestataires | Interface provider indépendante |
| Webhooks | Doublons | Idempotence obligatoire |
| Internet | Commandes perdues | Cache et récupération d'état |
| Multi-tenant | Fuite de données | Isolation systématique |
| QR | Accès non autorisé | Tokens sécurisés |
| Prix | Modification concurrente | Snapshot des prix |
| Cuisine | Doublons de tickets | Outbox + consommateurs idempotents |
| Temps réel | Événements manquants | Resynchronisation depuis le backend |
| Abonnement | Coupure abusive | Période de grâce et politique de restriction |
| Images | Coûts de stockage | Compression et stockage objet |

### Cinq points qui ne doivent pas être négligés

**A. Le paiement en ligne est une dépendance externe.** Avant de promettre Wave et Orange Money, il faut confirmer l'éligibilité des comptes marchands, les API accessibles, les mécanismes de remboursement et les modalités de production.

**B. L'abonnement SaaS est indépendant du paiement restaurant.** Un client qui paie un repas ne paie pas l'abonnement du restaurant. Les deux flux financiers doivent rester totalement séparés.

**C. Le produit doit avoir un mécanisme de secours opérationnel.** En cas de coupure totale, les équipes doivent pouvoir continuer temporairement avec leur procédure habituelle, sans que le logiciel invente des paiements ou des commandes confirmées.

**D. Les données analytiques doivent être fiables.** Le chiffre d'affaires, les paiements encaissés, les remboursements et les commandes ne doivent pas être additionnés indistinctement.

**E. La gestion des taxes doit être configurable.** Les taux, exonérations et frais de service doivent être définis par établissement selon les règles applicables, sans supposer qu'un seul régime convient à tous.

---

# 16\. Livrables documentaires du projet

Pour éviter que le cahier des charges reste un simple document de référence, je recommande de le transformer en documentation de développement structurée.

Voici les documents qui devront constituer la source de vérité du projet \:

| Document | Contenu |
|--------|--------|
| `PRODUCT_VISION.md` | Vision, positionnement et objectifs |
| `PRD.md` | Cahier des charges produit |
| `FUNCTIONAL_SPEC.md` | Spécifications fonctionnelles |
| `BUSINESS_RULES.md` | Règles métier détaillées |
| `USER_FLOWS.md` | Parcours utilisateurs |
| `SYSTEM_ARCHITECTURE.md` | Architecture technique |
| `DATABASE_DESIGN.md` | Modèle de données |
| `API_SPECIFICATION.md` | Contrats API |
| `PAYMENT_ARCHITECTURE.md` | Architecture des paiements |
| `SECURITY_SPEC.md` | Sécurité et permissions |
| `OFFLINE_STRATEGY.md` | Résilience et fonctionnement dégradé |
| `UI_UX_SPEC.md` | Interfaces et design system |
| `MVP_SCOPE.md` | Périmètre et exclusions |
| `ROADMAP.md` | Phases et jalons |
| `TASKS.md` | Backlog de développement |
| `ACCEPTANCE_CRITERIA.md` | Critères de validation |

Je recommande également un `DECISIONS.md` ou des ADR pour conserver les décisions architecturales importantes.

## 17\. Décisions finales à valider avant de lancer le développement

Il reste quelques arbitrages techniques qui peuvent modifier sensiblement l'architecture.

## Architecture Decision Review

**1\. Architecture des paiements**

Passerelle agrégatrice (PayDunya ou équivalent), puis intégrations directes si nécessaire.

Intégrations directes Wave, Orange Money et cartes.

Architecture hybride avec agrégateur et connecteurs directs.

---

**2\. Identification des clients**

Commande sans compte, avec session de table anonyme.

Compte client obligatoire.

Sans compte par défaut, compte facultatif pour fidélité et historique.

---

**3\. Gestion des devises**

XOF uniquement au lancement.

Architecture multi-devises dès le départ, XOF par défaut.

---

**4\. Organisation de la cuisine**

Une seule station de préparation par établissement.

Plusieurs stations dès le MVP : cuisine, bar, etc.

Une station simple au départ, architecture multi-stations prête.

---

**5\. Positionnement du POS**

POS intégré au produit dès le MVP.

Fonctions de caisse minimales au MVP, POS complet ultérieurement.

Intégration avec les POS existants, sans développer notre propre caisse.

---

**6\. Hébergement**

SaaS entièrement cloud.

Cloud avec possibilité de déploiement dédié pour les grands clients.

Cloud et serveur local synchronisé dans les établissements.

[Valider les décisions techniques]

## Mon avis sur la direction à prendre

Je considère que les fondations les plus importantes de ce produit sont \:

1. Un moteur de commandes robuste.
2. Un système de paiement fiable.
3. Une gestion cohérente des tables et sessions.
4. Une synchronisation parfaite entre serveur et cuisine.
5. Une architecture SaaS multi-tenant.
6. Une expérience client extrêmement simple.

Il faut réussir ces six éléments avant de chercher à développer une multitude de modules.

**L'objectif n'est pas de construire le logiciel de restauration qui possède le plus de fonctionnalités. C'est de construire celui qui permet à un restaurant de fonctionner plus efficacement, avec moins d'erreurs et une meilleure expérience client.**

La prochaine étape sera de figer les décisions techniques restantes, puis de produire le dossier de conception final et un backlog de développement découpé en Epics, Features et Tasks, directement exploitable par ta Dev Agent Team Claude Code / Codex.

* * *

**You:**

Validons les décisions techniques complémentaires de Hospitality Operations Platform : paiements = direct ; identification client = guest ; devises = multi ; stations cuisine = single ; POS = integrated ; hébergement = cloud. Intègre ces décisions dans le cahier des charges, identifie les conséquences architecturales et prépare le backlog de développement détaillé.

* * *

**ChatGPT:**

# Hospitality Operations Platform — Cahier des charges consolidé et backlog MVP

Les six décisions complémentaires sont validées et intégrées. Elles modifient plusieurs éléments importants du produit, notamment l'architecture des paiements, la gestion des devises et le périmètre du MVP avec l'intégration d'un véritable module POS.

La vision reste celle d'une **Hospitality Operations Platform** évolutive, mais le premier produit commercial sera une **Restaurant Operations Platform**, destinée initialement aux restaurants au Sénégal.

## 1\. Décisions techniques désormais validées

**Paiements** (Direct)

Intégrations directes avec les prestataires de paiement, sans dépendance obligatoire à un agrégateur.

---

**Identification client** (Guest)

Commande sans création de compte. Identification par session de table sécurisée.

---

**Devises** (Multi-devises)

XOF comme devise initiale, avec une architecture permettant d'autres devises.

---

**Stations cuisine** (Single)

Une station de cuisine dans le MVP, avec une architecture extensible vers plusieurs stations.

---

**POS** (Intégré)

Un point de vente intégré à la plateforme dès le MVP.

---

**Hébergement** (Cloud)

Plateforme SaaS hébergée dans le cloud, sans serveur local obligatoire.

Ces décisions s'ajoutent aux précédentes \:

- Plateforme complète et évolutive.
- Contrôle des commandes hybride : client et personnel.
- Paiement en ligne obligatoire.
- Restaurants comme marché initial.
- Abonnement SaaS.
- Fonctionnement résilient en cas de connexion instable.

---

## 2\. Conséquences architecturales

### 2.1 Paiements directs

L'application doit intégrer directement les API des prestataires retenus.

**Architecture recommandée : Payment Integration Layer**

```text
                  Order Management
                         |
                  Payment Service
                         |
                 Payment Orchestrator
                         |
             Provider Integration Layer
                 /       |       \
              Wave   Orange Money  Card
                 \       |       /
                 Payment Webhooks
                         |
                 Payment Verification
                         |
                 Order Confirmation
```

Les intégrations devront être indépendantes les unes des autres.

**Composants nécessaires \:**

- `PaymentService` \: gestion du cycle de paiement.
- `PaymentOrchestrator` \: coordination des transactions.
- `PaymentProviderInterface` \: contrat commun.
- `WaveAdapter` \: intégration Wave.
- `OrangeMoneyAdapter` \: intégration Orange Money.
- `CardPaymentAdapter` \: intégration cartes.
- `WebhookHandler` \: réception et validation des notifications.
- `PaymentReconciliationService` \: rapprochement des transactions.

**Règles importantes \:**

1. Une commande ne passe en cuisine qu'après confirmation backend du paiement.
2. Le retour du navigateur ne constitue jamais une preuve de paiement.
3. Les webhooks doivent être authentifiés et idempotents.
4. Chaque tentative de paiement possède un identifiant unique.
5. Les secrets et identifiants API sont stockés de manière sécurisée.
6. Chaque prestataire doit pouvoir être désactivé sans affecter les autres.

**Point de vigilance \:** l'accès aux API directes, aux environnements sandbox et aux autorisations commerciales doit être vérifié auprès de chaque prestataire. Pour les cartes, privilégier une page de paiement hébergée ou une solution tokenisée afin de ne pas manipuler directement les données de carte.

### 2.2 Identification client Guest

Aucun compte client ne sera nécessaire pour commander.

Le parcours devient \:

```text
Scan QR Code
    ↓
Identification restaurant + table
    ↓
Création / récupération session
    ↓
Menu numérique
    ↓
Panier
    ↓
Commande
    ↓
Paiement
    ↓
Suivi commande
```

**Conséquences \:**

- Pas de module d'inscription client dans le MVP.
- Pas de mot de passe ou de profil client obligatoire.
- Gestion des sessions anonymes.
- Plusieurs appareils peuvent participer à une session de table.
- Historique de commande accessible pendant la session.
- Jetons QR opaques, non prédictibles et révocables.
- Protection contre les commandes abusives et le détournement de session.

Un compte client pourra être ajouté plus tard pour la fidélité, les préférences et l'historique inter-établissements.

### 2.3 Architecture multi-devises

Il faut intégrer la gestion des devises dès la conception de la base de données.

**Configuration initiale \:**

- XOF : devise principale du lancement au Sénégal.
- Autres devises : supportées techniquement.
- Devise définie au niveau de l'établissement.
- Devise conservée sur chaque commande et transaction.

Entités à prévoir \:

- `Currency`
- `EstablishmentCurrency`
- `ExchangeRate`
- `MoneyAmount` \(objet métier, pas nécessairement une table)
- `PaymentSettlement`

**Règles métier \:**

- Chaque montant possède une devise explicite.
- Les montants sont enregistrés en unités entières adaptées à la devise et à sa précision.
- La devise d'une commande ne change plus après sa création.
- Le paiement doit correspondre exactement à la devise et au montant attendus.
- Les conversions utilisées pour les rapports conservent le taux et la date de conversion.
- Les frais de transaction et montants réellement réglés sont distingués du montant facturé au client.

Il faut éviter de mélanger le montant facturé, le montant encaissé et le montant converti pour les rapports.

### 2.4 Cuisine : une station au MVP

Une seule station de cuisine sera opérationnelle au lancement.

Cependant, le modèle de données doit prévoir \:

- `KitchenStation`
- `KitchenTicket`
- `KitchenTicketItem`
- `KitchenTicketStatusHistory`

La relation entre commande, ticket et station doit permettre de répartir ultérieurement les produits entre plusieurs stations sans réécrire le moteur de commandes.

Pour le MVP, chaque ticket sera affecté automatiquement à la station principale.

### 2.5 POS intégré

C'est la décision qui augmente le plus le périmètre fonctionnel du MVP.

Le POS ne doit pas être une application isolée : il doit utiliser le même catalogue, le même moteur de commandes, le même service de paiement et les mêmes données que les commandes QR.

image_group{"query":["modern restaurant point of sale touchscreen cashier interface","restaurant POS tablet table management interface","restaurant point of sale order taking screen"],"aspect_ratio":"5:4","layout":"carousel"}

**Fonctionnalités POS du MVP \:**

- Interface de caisse pour le personnel.
- Ouverture d'une vente.
- Commande sur place sans QR.
- Sélection des produits et options.
- Modification du panier avant validation.
- Affectation à une table ou vente sans table.
- Application des prix et taxes configurés.
- Paiement via les intégrations disponibles.
- Génération d'un reçu.
- Historique des ventes.
- Annulation contrôlée.
- Consultation des commandes en cours.
- Synchronisation avec la cuisine.

**Règle de cohérence \:** le POS et les commandes QR doivent alimenter le même moteur de commandes. Il ne faut surtout pas développer deux systèmes parallèles.

Attention à une décision déjà prise : le paiement en ligne est obligatoire. Par conséquent, le POS devra lui aussi déclencher un paiement électronique avant confirmation et transmission en cuisine. Les encaissements en espèces ne sont pas inclus dans les règles actuelles ; les ajouter nécessiterait de modifier explicitement cette politique.

### 2.6 Hébergement Cloud

Architecture SaaS centralisée \:

- API et applications hébergées dans le cloud.
- Base PostgreSQL managée ou administrée.
- Stockage objet pour les images.
- Redis pour les tâches et données temporaires.
- CDN pour les ressources statiques.
- Monitoring et alertes.
- Backups automatisés.
- Environnements développement, staging et production.

La résilience reste assurée par la PWA, le cache et la reconnexion. Il ne faut pas confondre cette résilience avec un fonctionnement transactionnel complet hors ligne.

---

## 3\. Architecture fonctionnelle consolidée

**HOSPITALITY OPERATIONS PLATFORM**

SaaS multi-tenant · Cloud · Multi-devises

**Customer Web**

QR · Menu · Panier · Checkout

**Staff Dashboard**

Tables · Commandes · Service

**Integrated POS**

Caisse · Ventes · Reçus

**Kitchen Display**

Tickets · Préparation · Service

**Backend API — Modular Monolith**

Identité · Catalogue · Commandes · Tables · POS · Paiements · Cuisine · Abonnements · Analytics

**PostgreSQL**

Données métier

**Redis + BullMQ**

Cache · Jobs

**Object Storage**

Images · Fichiers

**Realtime**

WebSocket · Notifications

**External Integrations**

Wave · Orange Money · Cartes · Email/SMS · Cloud Services

### Stack technique proposée

| Couche | Technologie |
|--------|--------|
| Frontend | Next.js, React, TypeScript |
| UI | Tailwind CSS, shadcn/ui |
| Backend | NestJS, TypeScript |
| API | REST, OpenAPI |
| Base de données | PostgreSQL |
| ORM | Prisma |
| Cache / jobs | Redis, BullMQ |
| Temps réel | WebSocket / Socket.IO |
| Stockage | S3 compatible |
| PWA | Service Worker, IndexedDB |
| Tests | Vitest, Playwright |
| Infrastructure | Docker, CI/CD, cloud |

Cette stack reste une proposition technique à valider par ADR avant le développement.

---

## 4\. Cahier des charges fonctionnel actualisé

Le périmètre du MVP est maintenant organisé autour de huit grands modules.

| Module | Fonction principale | MVP |
|--------|--------|--------|
| SaaS Core | Organisations, établissements, utilisateurs, abonnements | Oui |
| Menu &amp; Catalog | Produits, catégories, prix, options, langues | Oui |
| Table &amp; Session | Tables, QR codes, sessions anonymes | Oui |
| Order Management | Commandes QR et commandes personnel | Oui |
| Payment Management | Wave, Orange Money, cartes | Oui |
| Kitchen Display | Réception et suivi des tickets | Oui |
| Integrated POS | Caisse, ventes, reçus, commandes | Oui |
| Management Dashboard | Ventes, paiements, activité, indicateurs | Oui |

### 4.1 Rôles et permissions

Prévoir les rôles suivants \:

- `PLATFORM_SUPER_ADMIN` \: administration globale ExponentValue.
- `ORGANIZATION_OWNER` \: propriétaire de l'organisation cliente.
- `RESTAURANT_MANAGER` \: responsable d'établissement.
- `CASHIER` \: utilisation du POS.
- `WAITER` \: commandes et gestion des tables.
- `KITCHEN_STAFF` \: préparation des commandes.
- `CUSTOMER_GUEST` \: accès temporaire limité à une session de table.

Les permissions doivent être configurables et vérifiées côté serveur.

### 4.2 Parcours de commande unifié

Le système doit accepter trois origines \:

1. Commande client via QR.
2. Commande saisie par un serveur.
3. Vente créée depuis le POS.

Ces trois parcours utilisent le même moteur.

```text
QR Customer ──────┐
Staff Dashboard ──┼──> Order Engine
Integrated POS ───┘        |
                            ↓
                     Price Validation
                            |
                            ↓
                      Payment Engine
                            |
                            ↓
                    Payment Confirmation
                            |
                            ↓
                       Kitchen Ticket
                            |
                            ↓
                      Kitchen Display
                            |
                            ↓
                     Service / Completion
```

### 4.3 États métier

Il faut distinguer trois cycles de vie indépendants.

**Commande \:**

`DRAFT → PENDING_PAYMENT → PAID → ACCEPTED → PREPARING → READY → SERVED → COMPLETED`

Autres états possibles : `CANCELLED`\.

**Paiement \:**

`CREATED → PENDING → PROCESSING → SUCCEEDED`

États alternatifs : `FAILED`, `EXPIRED`, `CANCELLED`, `PARTIALLY_REFUNDED`, `REFUNDED`\.

**Ticket cuisine \:**

`NEW → ACCEPTED → PREPARING → READY → SERVED`

Les remboursements ne doivent pas être représentés comme des statuts de préparation. Ils appartiennent au cycle financier.

---

## 5\. Backlog détaillé du développement

Je recommande de gérer le backlog sous forme d'Epics, Features et Tasks, avec des identifiants stables. Chaque tâche devra posséder une description, ses dépendances, ses critères d'acceptation et ses tests.

**Organisation du backlog**

Fondations et SaaS **E00–E02**

Catalogue et commandes **E03–E05**

Paiements et POS **E06–E07**

Cuisine et pilotage **E08–E09**

Résilience, sécurité et lancement **E10–E12**

### E00 — Product &amp; Technical Foundation

**Objectif \:** établir les spécifications et les fondations avant toute implémentation métier.

| ID | Tâche | Priorité |
|--------|--------|--------|
| T-001 | Finaliser le Product Vision et le positionnement | P0 |
| T-002 | Finaliser le PRD et les spécifications fonctionnelles | P0 |
| T-003 | Établir les règles métier et les workflows | P0 |
| T-004 | Valider la stack technique et les ADR | P0 |
| T-005 | Définir l'architecture du monorepo | P0 |
| T-006 | Définir les conventions de code, tests et commits | P0 |
| T-007 | Mettre en place le CI/CD initial | P0 |
| T-008 | Configurer les environnements local, staging et production | P0 |

### E01 — SaaS Core &amp; Multi-Tenancy

**Objectif \:** construire la fondation SaaS permettant à plusieurs restaurants d'utiliser la même plateforme sans mélange de données.

| ID | Tâche | Priorité |
|--------|--------|--------|
| T-101 | Implémenter le module Organizations | P0 |
| T-102 | Implémenter Establishments et Branches | P0 |
| T-103 | Implémenter l'authentification du personnel | P0 |
| T-104 | Implémenter les rôles et permissions RBAC | P0 |
| T-105 | Mettre en place l'isolation des tenants | P0 |
| T-106 | Implémenter les paramètres établissement | P0 |
| T-107 | Implémenter Plans, Features et Subscriptions | P0 |
| T-108 | Mettre en place les limites et feature gating | P0 |
| T-109 | Implémenter l'audit des actions sensibles | P0 |

**Critères d'acceptation \:**

- Un restaurant ne peut jamais accéder aux données d'un autre.
- Le propriétaire peut configurer son établissement.
- Les employés ne peuvent accéder qu'aux fonctionnalités autorisées.
- Les limites d'abonnement sont appliquées côté serveur.

### E02 — Currency &amp; Localization

**Objectif \:** rendre le produit multilingue et multi-devises.

| ID | Tâche | Priorité |
|--------|--------|--------|
| T-201 | Créer le référentiel Currency | P0 |
| T-202 | Définir la devise par établissement | P0 |
| T-203 | Implémenter le stockage des montants et devises | P0 |
| T-204 | Gérer les règles de précision et d'arrondi | P0 |
| T-205 | Implémenter le référentiel des taux de change | P1 |
| T-206 | Enregistrer les taux utilisés dans les rapports | P1 |
| T-207 | Implémenter les traductions FR/EN/WO | P0 |
| T-208 | Gérer les langues de secours | P0 |

Le MVP peut lancer ses paiements en XOF tout en ayant le modèle multi-devises opérationnel. L'activation effective d'une autre devise dépendra de la disponibilité des moyens de paiement et des règles commerciales associées.

### E03 — Menu &amp; Catalog Management

**Objectif \:** permettre à chaque restaurant de créer et gérer son catalogue.

| ID | Tâche | Priorité |
|--------|--------|--------|
| T-301 | Créer les catégories | P0 |
| T-302 | Créer et modifier les produits | P0 |
| T-303 | Gérer les images et fichiers | P0 |
| T-304 | Gérer descriptions et traductions | P0 |
| T-305 | Implémenter les options et suppléments | P0 |
| T-306 | Gérer la disponibilité des produits | P0 |
| T-307 | Gérer les prix et devises | P0 |
| T-308 | Créer et organiser les menus | P0 |
| T-309 | Gérer les horaires de disponibilité | P1 |
| T-310 | Gérer les allergènes et informations produits | P1 |

**Critères d'acceptation \:**

- Un restaurant peut créer son menu sans intervention d'ExponentValue.
- Le client ne voit que les produits disponibles.
- Les options obligatoires sont validées.
- Les prix sont toujours recalculés côté serveur.

### E04 — Table &amp; Session Management

**Objectif \:** gérer les tables physiques, les QR codes et les sessions clients anonymes.

| ID | Tâche | Priorité |
|--------|--------|--------|
| T-401 | Créer les salles et zones | P0 |
| T-402 | Créer et gérer les tables | P0 |
| T-403 | Générer des QR codes sécurisés | P0 |
| T-404 | Créer les sessions anonymes | P0 |
| T-405 | Permettre plusieurs participants par session | P0 |
| T-406 | Gérer les états des tables | P0 |
| T-407 | Gérer la fermeture des sessions | P0 |
| T-408 | Gérer le transfert de table | P1 |
| T-409 | Révoquer et régénérer les QR codes | P0 |

**Critères d'acceptation \:**

- Un QR code identifie correctement l'établissement et la table.
- Un client n'a pas besoin de compte.
- Une session fermée ne peut plus accepter de commandes.
- Un QR révoqué ne donne plus accès à la session.

### E05 — Order Management Engine

**Objectif \:** construire le moteur central de toutes les commandes.

| ID | Tâche | Priorité |
|--------|--------|--------|
| T-501 | Définir le modèle Order | P0 |
| T-502 | Définir OrderItem et OrderItemModifier | P0 |
| T-503 | Implémenter la création de commande | P0 |
| T-504 | Implémenter le calcul des prix côté serveur | P0 |
| T-505 | Enregistrer les snapshots produits et prix | P0 |
| T-506 | Implémenter les origines QR, staff et POS | P0 |
| T-507 | Implémenter les transitions de statuts | P0 |
| T-508 | Implémenter les annulations contrôlées | P0 |
| T-509 | Implémenter l'historique des changements | P0 |
| T-510 | Mettre en place l'idempotence des commandes | P0 |
| T-511 | Implémenter les événements métier | P0 |
| T-512 | Implémenter les notifications de suivi client | P1 |

**Critères d'acceptation \:**

- Les trois canaux créent des commandes dans le même système.
- Une commande possède un identifiant unique.
- Les prix historiques ne changent pas si le menu est modifié.
- Une commande ne peut être transmise en cuisine sans confirmation de paiement.

### E06 — Payment Management &amp; Direct Integrations

**Objectif \:** mettre en place une infrastructure de paiement fiable et extensible.

| ID | Tâche | Priorité |
|--------|--------|--------|
| T-601 | Définir l'interface PaymentProvider | P0 |
| T-602 | Implémenter PaymentService | P0 |
| T-603 | Implémenter PaymentOrchestrator | P0 |
| T-604 | Implémenter Payment et PaymentAttempt | P0 |
| T-605 | Intégrer Wave | P0 |
| T-606 | Intégrer Orange Money | P0 |
| T-607 | Intégrer les paiements par carte | P0 |
| T-608 | Implémenter les webhooks authentifiés | P0 |
| T-609 | Implémenter l'idempotence des paiements | P0 |
| T-610 | Implémenter les expirations et échecs | P0 |
| T-611 | Implémenter les remboursements | P1 |
| T-612 | Implémenter le rapprochement des transactions | P1 |
| T-613 | Implémenter les frais et montants réglés | P1 |
| T-614 | Mettre en place les tests sandbox | P0 |

**Critères d'acceptation \:**

- Aucun paiement n'est considéré comme réussi sans validation backend.
- Un webhook reçu plusieurs fois ne produit pas plusieurs confirmations.
- Les montants et devises sont vérifiés.
- Une commande payée est transmise une seule fois à la cuisine.
- Les échecs et transactions en attente sont traçables.

### E07 — Integrated POS

**Objectif \:** offrir au personnel une véritable interface de caisse intégrée.

| ID | Tâche | Priorité |
|--------|--------|--------|
| T-701 | Concevoir l'interface POS | P0 |
| T-702 | Implémenter l'ouverture d'une vente | P0 |
| T-703 | Sélectionner produits et options | P0 |
| T-704 | Modifier le panier avant validation | P0 |
| T-705 | Affecter une table ou une vente sans table | P0 |
| T-706 | Connecter le POS au Order Engine | P0 |
| T-707 | Connecter le POS au Payment Service | P0 |
| T-708 | Gérer les reçus de paiement et de vente | P0 |
| T-709 | Consulter l'historique des ventes | P0 |
| T-710 | Gérer les annulations autorisées | P0 |
| T-711 | Gérer les sessions de caisse | P1 |
| T-712 | Ajouter les rapports de caisse | P1 |

**Critères d'acceptation \:**

- Un employé peut créer une vente sans passer par le QR.
- La vente utilise les mêmes prix et règles que les commandes QR.
- Une vente payée apparaît dans les commandes et les statistiques.
- Les reçus sont associés à la vente et à son paiement.

### E08 — Kitchen Display System

**Objectif \:** assurer la transmission et le suivi des commandes en cuisine.

| ID | Tâche | Priorité |
|--------|--------|--------|
| T-801 | Créer la station cuisine principale | P0 |
| T-802 | Créer les tickets cuisine | P0 |
| T-803 | Transmettre automatiquement les commandes payées | P0 |
| T-804 | Développer le dashboard KDS | P0 |
| T-805 | Gérer les états des tickets | P0 |
| T-806 | Afficher les informations de table et commande | P0 |
| T-807 | Implémenter les notifications temps réel | P0 |
| T-808 | Gérer les reconnexions et resynchronisations | P0 |
| T-809 | Afficher les durées et retards | P1 |
| T-810 | Préparer l'extension multi-stations | P1 |

**Critères d'acceptation \:**

- Toute commande confirmée et payée est visible en cuisine.
- Aucun ticket n'est créé en double.
- Le personnel peut modifier l'état du ticket.
- Les changements sont synchronisés avec les autres interfaces.

### E09 — Management Dashboard &amp; Analytics

**Objectif \:** fournir aux responsables une vue claire des activités.

| ID | Tâche | Priorité |
|--------|--------|--------|
| T-901 | Développer le dashboard principal | P0 |
| T-902 | Afficher les commandes en cours | P0 |
| T-903 | Afficher les ventes et paiements | P0 |
| T-904 | Afficher les montants encaissés par devise | P0 |
| T-905 | Afficher les commandes par origine | P0 |
| T-906 | Afficher les produits populaires | P1 |
| T-907 | Calculer le panier moyen | P1 |
| T-908 | Afficher les temps de préparation | P1 |
| T-909 | Générer les rapports de période | P1 |
| T-910 | Exporter les données | P1 |

### E10 — PWA &amp; Resilience

| ID | Tâche | Priorité |
|--------|--------|--------|
| T-1001 | Configurer les applications PWA | P0 |
| T-1002 | Mettre en place le cache du menu | P0 |
| T-1003 | Gérer les états de connexion | P0 |
| T-1004 | Implémenter la reconnexion automatique | P0 |
| T-1005 | Implémenter la resynchronisation | P0 |
| T-1006 | Éviter les doublons après reconnexion | P0 |
| T-1007 | Prévoir un mode de secours manuel | P0 |
| T-1008 | Tester les scénarios de déconnexion | P0 |

### E11 — Security, Observability &amp; Infrastructure

| ID | Tâche | Priorité |
|--------|--------|--------|
| T-1101 | Implémenter les contrôles d'accès serveur | P0 |
| T-1102 | Sécuriser les API et sessions | P0 |
| T-1103 | Sécuriser les webhooks | P0 |
| T-1104 | Gérer les secrets et credentials | P0 |
| T-1105 | Mettre en place les logs structurés | P0 |
| T-1106 | Mettre en place le monitoring | P0 |
| T-1107 | Configurer les backups | P0 |
| T-1108 | Tester la restauration des backups | P0 |
| T-1109 | Mettre en place la gestion des erreurs | P0 |
| T-1110 | Effectuer les tests de sécurité | P0 |
| T-1111 | Effectuer les tests de performance | P1 |

### E12 — QA, Pilot &amp; Production Launch

| ID | Tâche | Priorité |
|--------|--------|--------|
| T-1201 | Tests unitaires des modules métier | P0 |
| T-1202 | Tests d'intégration des modules | P0 |
| T-1203 | Tests de bout en bout du parcours QR | P0 |
| T-1204 | Tests de bout en bout du POS | P0 |
| T-1205 | Tests des paiements sandbox | P0 |
| T-1206 | Tests de charge et concurrence | P1 |
| T-1207 | Tests d'isolation multi-tenant | P0 |
| T-1208 | Tests de résilience réseau | P0 |
| T-1209 | Préparer l'environnement pilote | P0 |
| T-1210 | Effectuer le pilote avec un restaurant | P0 |
| T-1211 | Corriger les anomalies bloquantes | P0 |
| T-1212 | Valider la mise en production | P0 |

---

## 6\. Ordre de réalisation et dépendances

Il serait risqué de développer toutes les interfaces en parallèle avant de stabiliser les contrats métier.

Voici l'ordre recommandé \:

```mermaid

flowchart TD
    A["E00 — Fondations"] --> B["E01 — SaaS Core"]
    B --> C["E02 — Currency & Localization"]
    B --> D["E03 — Catalog"]
    C --> D
    D --> E["E04 — Tables & Sessions"]
    D --> F["E05 — Order Engine"]
    E --> F
    F --> G["E06 — Payment Integrations"]
    F --> H["E07 — Integrated POS"]
    G --> H
    G --> I["E08 — Kitchen Display"]
    H --> I
    I --> J["E09 — Dashboard"]
    J --> K["E10 — Resilience"]
    K --> L["E11 — Security & Infrastructure"]
    L --> M["E12 — QA & Pilot"]
```

**Attention à une dépendance importante \:** le POS dépend du moteur de commandes et du service de paiement. Il ne faut pas commencer par construire une caisse indépendante, puis essayer de la raccorder à la plateforme.

Le travail UX des différentes interfaces, les ADR et la mise en place des environnements peuvent toutefois avancer en parallèle.

## 7\. Roadmap de développement révisée

Avec le POS intégré et les trois intégrations de paiement directes, l'estimation initiale de 12 à 16 semaines devient plus difficile à tenir.

Je recommande une estimation de planification de **18 à 24 semaines**, à réévaluer selon la taille de l'équipe, l'accès aux API et la disponibilité des prestataires.

| Phase | Durée indicative | Livrable |
|--------|--------|--------|
| 0\. Fondations | 2 semaines | Architecture, environnement, documentation |
| 1\. SaaS Core | 2 semaines | Organisations, utilisateurs, permissions |
| 2\. Catalogue et tables | 3 semaines | Menu, QR, sessions |
| 3\. Order Engine | 3 semaines | Commandes unifiées |
| 4\. Paiements directs | 3–4 semaines | Intégrations et validation financière |
| 5\. POS intégré | 2–3 semaines | Interface de caisse opérationnelle |
| 6\. Cuisine et dashboard | 2 semaines | KDS et pilotage |
| 7\. Résilience et sécurité | 1–2 semaines | PWA, monitoring, sécurité |
| 8\. QA et pilote | 2–3 semaines | Validation terrain et lancement |

Ces phases peuvent se chevaucher partiellement. Les délais d'obtention des accès de paiement constituent un risque externe à intégrer au planning.

## 8\. Structure documentaire à créer dans le repository

Je recommande de conserver une documentation centrale, sans multiplier les dossiers inutilement.

```text
hospitality-operations/
│
├── apps/
│   ├── customer-web/
│   ├── staff-dashboard/
│   ├── kitchen-display/
│   ├── restaurant-pos/
│   ├── restaurant-admin/
│   └── api/
│
├── packages/
│   ├── ui/
│   ├── design-system/
│   ├── shared-types/
│   ├── validation/
│   ├── api-client/
│   ├── auth/
│   ├── i18n/
│   └── config/
│
├── database/
│   └── prisma/
│
├── infrastructure/
│   ├── docker/
│   ├── deployment/
│   ├── monitoring/
│   └── backups/
│
├── docs/
│   ├── PRODUCT_VISION.md
│   ├── PRD.md
│   ├── FUNCTIONAL_SPEC.md
│   ├── BUSINESS_RULES.md
│   ├── USER_FLOWS.md
│   ├── SYSTEM_ARCHITECTURE.md
│   ├── DATABASE_DESIGN.md
│   ├── API_SPECIFICATION.md
│   ├── PAYMENT_ARCHITECTURE.md
│   ├── POS_SPECIFICATION.md
│   ├── SECURITY_SPEC.md
│   ├── OFFLINE_STRATEGY.md
│   ├── MVP_SCOPE.md
│   ├── ROADMAP.md
│   ├── ACCEPTANCE_CRITERIA.md
│   └── adr/
│
├── planning/
│   ├── EPICS.md
│   ├── FEATURES.md
│   ├── TASKS.md
│   ├── DEPENDENCIES.md
│   └── RELEASE_PLAN.md
│
├── tests/
│   ├── unit/
│   ├── integration/
│   ├── e2e/
│   ├── performance/
│   └── security/
│
├── scripts/
├── .github/
├── CLAUDE.md
├── README.md
├── package.json
├── pnpm-workspace.yaml
└── turbo.json
```

## 9\. ADR à formaliser avant développement

Je recommande de créer les décisions d'architecture suivantes \:

| ADR | Décision à documenter |
|--------|--------|
| ADR-001 | Modular Monolith et architecture modulaire |
| ADR-002 | Architecture SaaS multi-tenant |
| ADR-003 | Modèle monétaire et multi-devises |
| ADR-004 | Direct Payment Provider Architecture |
| ADR-005 | Order Engine unifié QR / Staff / POS |
| ADR-006 | Guest Sessions et sécurité des QR codes |
| ADR-007 | Kitchen Display et événements temps réel |
| ADR-008 | PWA et stratégie de résilience |
| ADR-009 | Cloud Infrastructure et déploiement |
| ADR-010 | POS intégré et cycle de caisse |

Ces ADR devront expliquer les choix, les alternatives rejetées, les conséquences et les contraintes.

## 10\. Organisation de l'équipe d'agents de développement

Je conserve une organisation légère de huit responsabilités \:

| Agent | Responsabilité |
|--------|--------|
| Product Architect | Vision, PRD, backlog, cohérence fonctionnelle |
| System Architect | Architecture, contrats, ADR |
| Backend Engineer | API, données, modules métier |
| Frontend Engineer | Customer, staff et admin |
| POS Engineer | Caisse et parcours de vente |
| Payment Engineer | Wave, Orange Money, cartes |
| Operations Engineer | Infrastructure, cloud, monitoring |
| QA &amp; Security Engineer | Tests, sécurité, validation |

Le POS Engineer peut être une spécialisation du Frontend Engineer si l'équipe est réduite. De même, le QA et la sécurité doivent rester des responsabilités explicites, même si elles sont assurées par une seule personne.

**Règles de travail \:**

- Chaque tâche possède un identifiant.
- Chaque implémentation référence sa spécification.
- Les changements de contrats passent par l'architecte.
- Les migrations de base de données sont versionnées.
- Chaque fonctionnalité possède des tests.
- Les paiements sont testés en sandbox.
- Aucun agent ne doit développer une fonctionnalité en dehors du scope validé sans décision explicite.

---

## 11\. Points de vigilance avant le lancement

Il reste quatre sujets importants à encadrer dans les spécifications \:

1. **Paiement direct \:** vérifier les conditions d'accès aux API, les capacités de remboursement, les webhooks et les environnements de test des prestataires.
2. **POS \:** décider ultérieurement si la caisse doit accepter les espèces et les paiements mixtes. Pour l'instant, la règle validée reste le paiement en ligne obligatoire.
3. **Multi-devises \:** distinguer la devise d'affichage, celle de facturation et celle de règlement. Une devise techniquement supportée n'est pas nécessairement acceptée par tous les prestataires.
4. **Sessions Guest \:** définir les règles de protection contre les commandes frauduleuses, les sessions abandonnées et les accès QR partagés.

## 12\. Décision de cadrage finale

## MVP Restaurant Operations Platform

Premier produit commercial de la vision Hospitality Operations Platform

**Le produit devra permettre à un restaurant de \:**

- Configurer son établissement et son menu.
- Générer ses QR codes.
- Recevoir des commandes clients sans compte.
- Saisir des commandes depuis le personnel.
- Gérer les ventes depuis un POS intégré.
- Encaisser les paiements électroniques.
- Transmettre automatiquement les commandes payées en cuisine.
- Suivre les ventes, commandes et paiements.
- Administrer son établissement depuis une interface SaaS.
  
  ---
  
  **Hors périmètre du premier MVP \:**

Gestion complète des stocks, réservations, livraison, fidélité, CRM avancé, gestion hôtelière, IA métier et multi-stations cuisine.

**Mon avis \:** ce cadrage est cohérent et constitue une base sérieuse pour passer à la réalisation. Le principal défi sera de préserver l'unicité des systèmes : un seul moteur de commande, une seule source de vérité financière et un seul catalogue partagé par le QR, le personnel et le POS.

La prochaine étape utile est de transformer ce cahier des charges en un dossier de spécifications complet, avec les schémas de données, les contrats API, les critères d'acceptation détaillés et un backlog exploitable directement par Claude Code et Codex.