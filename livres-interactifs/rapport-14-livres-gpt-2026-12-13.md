# Rapport : les 14 livres interactifs de GPT (13/12/2026)

**Ce que j'ai analysé :** `Christmas_v4.html` (les 7 livres de Noël), `Strategy Club` (les 7 livres de stratégie),
et `Book_1` à `Book_5`. Les fichiers m'ont été collés ou envoyés dans la conversation. Je n'ai reçu ni `Book_6` ni `Book_7`, mais leur
contenu se trouve dans `Christmas_v4`. **Je n'ai modifié aucun original** : tous mes tests ont été faits sur des copies.

**Méthode :**
- **Lecture complète** dans Chromium, sur trois largeurs d'écran : 390 px (téléphone), 768 px (tablette) et 1280 px (ordinateur).
  - Noël : j'ai lu les 7 livres de la première à la dernière page. Sur chaque énigme, j'ai d'abord cliqué la mauvaise réponse, puis la bonne.
  - Stratégie : j'ai joué les 7 livres jusqu'à la victoire, puis rejoué chacun avec des choix perdants.
- **Contrôle des énigmes :**
  - Noël : j'ai recalculé à la main les 67 énigmes et leurs solutions.
  - Stratégie : un programme a essayé toutes les combinaisons de choix possibles, soit 592 parcours.
- **Contrôle du texte :** j'ai cherché par programme les orthographes britanniques et les ressources téléchargées depuis Internet,
  puis j'ai regardé les captures d'écran.

**Ce que je n'ai pas pu tester :**
- Je n'entends pas les voix. Elles dépendent de l'appareil.
- Je n'ai pas eu de vieil iPad pour essayer le défaut n°1 ci-dessous.
- Les notes sont **mon appréciation**. Elles ne viennent pas d'une mesure.

## Résultats communs aux 14 livres

| Point | Constat |
|---|---|
| Fonctionnement | **14 livres sur 14 vont jusqu'au bout**, sur les trois écrans, sans aucune erreur ni débordement de la page |
| Énigmes de Noël | **67 sur 67 justes** : la bonne réponse est celle que le livre accepte |
| Stratégie | les 7 livres ont au moins une solution, et le livre détecte bien un échec (« Time to rethink ») |
| Anglais américain | aucune orthographe britannique ; formes américaines bien présentes (favorite, penciled, Mom, harbor) |
| Hors connexion | aucune police ni image téléchargée depuis Internet : le livre marche hors ligne |
| Étoile à six branches | aucune |
| Impression | bouton « Print book » / « Print activity book » intégré : on peut aussi vendre un PDF à imprimer |

## Les défauts, du plus grave au moins grave

1. **Le livre peut ne pas s'ouvrir du tout sur un iPad ou iPhone ancien.** Le code de la lecture à voix haute utilise une
   expression régulière « lookbehind », `(?<=[.!?])`. Safari ne la comprend que depuis la version 16.4 (2023).
   Sur un appareil plus ancien, tout le programme s'arrête et la page reste vide. Ce défaut est dans les deux collections.
   Pour le corriger, il suffit de modifier une ligne. *Je ne l'ai pas testé sur un vrai appareil ancien.*
2. **La narration ne sert pas aux enfants qui ne lisent pas.** La lecture ne démarre que si l'on appuie sur « Read aloud ».
   Elle lit le titre et le texte, mais **jamais les réponses à choisir**. Pour les 6-7 ans, dont les réponses sont parfois des émojis,
   l'enfant ne peut pas jouer seul.
3. **Aucun son, aucune fête.** Il n'y a ni bruitage, ni musique, ni signe de réussite. Une bonne réponse fait passer à la page suivante
   sans un mot. Une mauvaise réponse affiche l'indice, sans « essaie encore ».
4. **Aucune illustration à l'intérieur.** Les couvertures sont belles, mais toutes les pages sont du texte seul. Sur Etsy, les acheteurs
   comparent avec des pages illustrées.
5. **Les livres de Noël vendus seuls (`Book_1` à `Book_5`)** affichent dans l'onglet « The Seven Christmas Adventures ». Le bouton
   « Bookshelf » ouvre aussi une étagère titrée « Seven Christmas Adventures » qui ne contient qu'une seule couverture. Un acheteur
   qui a payé un seul livre peut se croire volé.
6. **Stratégie : pluriels fautifs.** On lit 52 étiquettes de coût comme « 1 crew shifts », « 1 power cells » ou « 1 sticks ».
7. **Aucune progression gardée.** Si l'on ferme la page, l'enfant repart du début.

## Collection Noël : livre par livre

| # | Livre | Âge | Pages | Énigmes | Défauts propres au livre | Note |
|---|---|---|---|---|---|---|
| 1 | The Lost Little Reindeer | 6-7 | 32 | 8, toutes justes | Noah apparaît au chapitre 2 sans avoir été présenté. Au chapitre 7, le troupeau semble retrouvé (« A brown ear peeked out. Then another »), mais la recherche continue au chapitre 8. Le « sled » de Noah n'a jamais été mentionné avant. Les réponses en émojis ne sont pas lues à voix haute. | 6/10 |
| 2 | Santa's Secret Workshop | 6-8 | 32 | 8, toutes justes | Chapitre 3 : le nombre de manteaux n'est pas donné, alors que la réponse « Two » suppose 4 manteaux. Chapitre 5 : « Which car carries the tools? », mais rien dans le texte ne dit que les outils sont dans le wagon suivant. Chapitre 7 : on parle de « three little ramps », puis de blocs, ce qui embrouille. | 6/10 |
| 3 | The Magical Christmas Train | 7-9 | 36 | 9, toutes justes | Bonne logique temporelle. La question de l'heure, au chapitre 1, est un peu détachée de l'histoire. | 7.5/10 |
| 4 | The Missing Christmas Presents | 8-10 | 36 | 9, toutes justes | Enquête cohérente et chute sympathique. Calculs bien dosés : monnaie, horaires, code alphabétique. | 8/10 |
| 5 | Escape from the Ice Castle | 9-11 | 40 | 10, toutes justes | La serrure à « three circles » arrive deux fois (chapitres 9 et 10). Très bonne énigme de logique au chapitre 8. | 7.5/10 |
| 6 | The Midnight Christmas Mystery | 10-12 | 44 | 11, toutes justes | Chapitre 4 : « twelve beds, one for each dog. A quarter were empty » se contredit. Chapitre 5 : « Null means silence » est inexact, car null veut dire « rien ». L'enquête finale est solide. | 7.5/10 |
| 7 | The Guardians of Christmas | 11-13 | 48 | 12, toutes justes | Le meilleur : un problème d'énergie réaliste qui tient sur 12 chapitres. Le chapitre 10 est trop facile. | 8.5/10 |

## Collection Stratégie : livre par livre

| # | Livre | Âge | Choix | Parcours gagnants | Défauts propres au livre | Note |
|---|---|---|---|---|---|---|
| 1 | The Berry Ferry | 6-7 | 4 | 12 sur 16 | Facile, ce qui convient à l'âge. Bonne idée : les 7 tasses de la fin comptent les passagers. Les coûts sont trop abstraits pour un enfant de 6 ans qui ne lit pas. | 6.5/10 |
| 2 | Kites over Coral Hill | 7-8 | 5 | 17 sur 32 | La question finale n'a pas de réponse prévue. | 7/10 |
| 3 | The Mooncake Market | 8-9 | 5 | 21 sur 32 | Bien : on peut rapporter au maximum 4 pièces. Aucun corrigé pour le parent. | 7/10 |
| 4 | The Cloud Pass | 9-10 | 6 | 20 sur 64 | Bon dosage temps contre batterie. | 7.5/10 |
| 5 | The Island of Ink | 10-11 | 6 | 18 sur 64 | Excellent : garder 2 gouttes pour la signature n'est possible que par un seul plan très précis. | 8/10 |
| 6 | Case of the Echo Room | 11-12 | 7 | 56 sur 128 | Question finale : trois services du labo sont à égalité (1,5 minute gagnée par crédit). Il n'y a donc pas de réponse unique. Très bon message : on vérifie avant d'accuser. | 7/10 |
| 7 | The Last Light Grid | 12-13 | 8 | 93 sur 256 | Beau thème. Trop permissif : plus d'un parcours sur trois gagne, ce qui fait peu de stratégie à 12-13 ans. | 7/10 |

## Potentiel commercial

**Les points forts :**
- 14 livres de 6 à 13 ans, en anglais américain propre.
- Ils fonctionnent hors ligne, sur téléphone, tablette et ordinateur.
- Ils s'impriment directement.
- Les couvertures forment une vraie collection, avec deux marques : « Winter Reading Club » et « Strategy Club ».

**Les points faibles face à Etsy :**
- Pas d'illustration à l'intérieur.
- Pas de son.
- Une narration qui ne sert pas aux plus jeunes.

**Ma recommandation :** vendre **deux lots**, « 7 Christmas Adventures » et « Strategy Club », plutôt que 14 fiches séparées.
Avant la mise en vente, il faut corriger les défauts 1, 5 et 6 et les incohérences des livres 1, 2 et 6. Ce sont de petites
retouches de texte et de code, que je chiffrerais à 1 à 2 h. **Je ne les ai pas faites : j'attends ton accord.**
Je ne donne pas de prix : je n'ai pas relevé les prix de lots comparables.
Le seul repère réel est celui des escape games pour enfants à imprimer : 7,95 à 19,99 $, relevés le 13/12/2026.
