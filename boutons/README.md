# Boutons réutilisables de Baounna

Bibliothèque de boutons à reprendre sur n'importe quel site (averone.net, photone, Zaki, pharmacie…).
Chaque bouton est en HTML + CSS pur, sans bibliothèque externe.

## Orbe animé (créé le 12-13/12/2026)
Disque métallique qui tourne sous un reflet fixe ; au toucher il accélère et libère des anneaux de lumière.
Inspiré du principe de l'orbe des publicités ElevenLabs (principe repris, pas le visuel).

| Fichier | À quoi il sert |
|---|---|
| `orbes-a-cliquer.html` | **Version de référence** : les 8 couleurs, cliquables. Page en ligne : https://claude.ai/artifact/KjyigoKp14GnosXqBmZf1a |
| `orbe-couleurs.html` | Même chose, version autonome (page HTML complète), avec copie des codes au clic |
| `orbe-etapes.html` / `.png` | Fabrication en 6 étapes, avec la ligne de code de chaque étape |
| `orbe-construction.html` / `.mp4` | Vidéo de 40 s : l'orbe se construit puis change de couleur |
| `orbe-couleurs.png` | Capture des 8 couleurs |

### Les 8 couleurs (c1 clair, c2 principale, c3 foncée, c4 éclat)
| Nom | c1 | c2 | c3 | c4 |
|---|---|---|---|---|
| Bleu | #E9F2FF | #7FA6FF | #2F5EF5 | #F2F7FF |
| Nuit et cuivre (palette P1) | #F4D6B0 | #D97706 | #3A506B | #5BC0DE |
| Violet profond (palette P2) | #C9C2E3 | #8B7CC7 | #5A3B8C | #F1EDFB |
| Or | #FFF4D6 | #E3B54A | #9A6B12 | #FFFBEF |
| Émeraude | #D8FFF0 | #2FC59A | #0B6B52 | #F0FFF9 |
| Rose | #FFE3F0 | #F06AA8 | #9C1F5E | #FFF3F9 |
| Rouge | #FFE1DE | #EF4A3C | #8E1610 | #FFF2F0 |
| Argent | #FFFFFF | #B9C2CF | #5D6878 | #EEF2F7 |

### Pour le poser sur un site
1. Copier le bloc `<style>` et un `<button class="orbe">…</button>` de `orbes-a-cliquer.html`.
2. Mettre les 4 couleurs choisies sur le bouton : `style="--c1:…;--c2:…;--c3:…;--c4:…;--lueur:…"`.
3. Garder le petit script qui ajoute la classe `actif` au clic, ou le remplacer par l'action voulue
   (ouvrir WhatsApp, un lien, un assistant vocal).

## Neuf effets de clic (créés le 13/12/2026)
Fichier : `boutons-au-clic.html`. Page en ligne : https://claude.ai/artifact/Wxpfn4jjUmH4qE9MtW7LDQ
1. Verre liquide (transparent, flou, rebond)
2. Onde (cercle qui part du point touché)
3. Magnétique (suit la souris ou le doigt)
4. Relief 3D (touche d'arcade qui s'enfonce)
5. Éclat de bulles rondes (pour « J'aime », « Ajouter au panier »)
6. Chargement puis validation (cercle qui tourne puis coche verte)
7. Bordure lumineuse qui tourne (accélère à l'appui)
8. Gelée (s'écrase et tremble, pour Zaki)
9. Interrupteur oui / non
Aucune forme d'étoile : les éclats sont des bulles rondes.

## Adultes et enfants (créés le 13/12/2026)
Fichier : `boutons-adultes-enfants.html`. En ligne : https://claude.ai/artifact/Au4ieybyjJCx6UHr5Zgt6k
- **Adultes** (fond nuit, or, Fraunces + Inter) : reflet doré, remplissage d'encre, maintenir pour confirmer,
  flèche qui file, lumière qui suit le doigt, tube néon.
- **Enfants** (fond crème, couleurs bonbon, Baloo 2) : ballon qui éclate en confettis ronds avec un son,
  bonbon avec un visage qui rit, xylophone à 5 notes (Web Audio), nuage qui pleut, éclaboussure de peinture,
  chat qui miaule (bon point de départ pour une mascotte comme le fennec de Zaki).

## Boutons qui se transforment (créés le 13/12/2026)
Fichier : `boutons-transformation.html`. En ligne : https://claude.ai/artifact/Emt48kMRPCyjkm1Ti9GEPb Chacun revient seul après environ 2 secondes.
1. Disparaît et revient (trait de lumière, réapparaît ailleurs)
2. Devient gaz (fumée qui monte)
3. Devient eau : vrai liquide (filtre « goo » qui fait fusionner corps, gouttes et flaque), gouttes qui s'étirent, ronds dans la flaque, remontée avec rebond. Étapes : `eau-etapes.png`
4. Devient sable (s'effrite grain par grain)
5. Gèle puis se brise (deux touchers ; éclats triangulaires)
6. Bulle de savon (éclate puis renaît)

## Boutons magiques pour enfants (créés le 13/12/2026)
Fichier : `boutons-enfants-magiques.html`. En ligne : https://claude.ai/artifact/7t4ZHsBwBYb6bnwFrMgqD3. Principes tirés de la recherche (Google « Designing engaging apps »,
Toptal, Smashing Magazine) : gros boutons, couleurs vives, son amusant, animation qui s'écrase et rebondit,
image + mot. Huit boutons avec son (Web Audio, sans fichier) :
gros bouton « Jouer ! » avec étincelles à 5 branches, fusée qui décolle, cadeau qui s'ouvre en confettis,
monstre gourmand qui croque un biscuit, soleil qui fait un clin d'œil, grenouille qui saute,
arc-en-ciel qui se dessine en musique, poisson dans un bocal qui souffle des bulles.

## Boutons qui sonnent (créés le 13/12/2026)
Fichier : `boutons-sons.html`. En ligne : https://claude.ai/artifact/8Ue4wUQHgagfNqydBaw4SP
Seize sons de clic fabriqués par le navigateur (Web Audio, aucun fichier) avec réglage du volume :
clic doux, touche de clavier, bulle, goutte ; pièce, laser, ressort, victoire ; bois, verre, bouchon, photo ;
carillon, sonnette, machine à écrire, erreur. Chaque son est une petite fonction dans l'objet `jouer`,
à copier telle quelle sur un autre site.
