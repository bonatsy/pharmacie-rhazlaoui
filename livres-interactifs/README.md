# Livres interactifs pour enfants (projet ouvert le 13/12/2026)

Idée de Baounna : des livres où l'enfant touche les objets du dessin ; ils s'ouvrent et le texte apparaît
à l'endroit qui s'ouvre ; l'histoire avance de page en page par les clics.

## Démonstration : « Minou et la balle rouge »
Fichier `livre-minou.html`, en ligne https://claude.ai/artifact/DCZznp45iHaEGeudZ6bgRw . 5 pages, 10 surprises à toucher, sons fabriqués par le navigateur,
page qui se tourne quand tout est découvert, bouton « Relire » à la fin. Testé à 390 et 1280 px, 0 erreur.
Décors en SVG simple (pas d'images) ; étoiles éventuelles à 5 branches, jamais 6.

## Pour en faire un produit (à décider par Baounna)
- Langue : français pour la démo ; l'arabe est possible (Zaki), avec diacritiques complets si voix.
- Illustrations : plus riches avec des images générées (Flow, crédits gratuits) au lieu des formes SVG.
- Vente : voir l'analyse du marché dans la conversation du 13/12/2026 (applis à abonnement 3,99 à 6,99 $/mois).

## Voix d'enfants (ajoutées le 13/12/2026)
Ordre de Baounna : pas de vrais enfants, des voix fabriquées. Solution gratuite retenue : la synthèse vocale
de l'appareil (Web Speech API), rendue aiguë et rapide ; une hauteur par personnage (Minou 1,9 ; oiseau 2 ;
écureuil 1,8 ; grenouille 1,3 ; narrateur 1,6). Bouton « Voix : oui / non ».
Limites : la voix dépend de l'appareil (iPhone, Mac, Android sonnent différemment) ; rendu « enfant »
approximatif. Pour une vraie voix d'enfant de synthèse, il faudrait un service payant (ElevenLabs, en défaut
de paiement) : pas de dépense tant que la contrainte budgétaire tient.
