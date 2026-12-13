# Livres GPT corrigés (13/12/2026)
Copies corrigées des 14 livres de GPT. Les originaux du SSD n'ont jamais été modifiés.
Outil : `node corrige.cjs <Christmas_v4.html> <Strategy.html>` refait les 16 fichiers à partir des originaux.

**Corrections faites :**
- La lecture à voix haute est compatible avec les vieux iPad (Safari plus ancien que 16.4).
- La voix lit les réponses à choisir, et les émojis sont dits en mots.
- Un son et le message « Correct! Well done. » saluent une bonne réponse. Une mauvaise réponse affiche « Not quite. Try again! », avec l'indice.
- Les livres vendus seuls ont leur propre titre et n'affichent plus une étagère trompeuse.
- Les 52 pluriels fautifs du livre Stratégie sont corrigés.
- 9 corrections de texte : livres de Noël 1, 2, 5 et 6.
- La question finale de l'Echo Room admet maintenant l'égalité entre trois services.

**Ce qui n'est pas fait :** il n'y a toujours pas d'illustration à l'intérieur des livres, et la progression n'est pas gardée.

**Vérification :**
- Lecture complète des 14 livres sur 390, 768 et 1280 px : 0 erreur, 0 débordement.
- Noël : les 67 énigmes acceptent la bonne réponse et affichent « Correct! » ; les 67 mauvaises réponses affichent « Try again ».
- Stratégie : 7 victoires sur 7, et aucun pluriel fautif à l'écran.
- La voix lit bien les choix proposés.
- Les ZIP v2 ont été décompressés, et les 16 pages ouvertes une à une, sans erreur.

**Pour Etsy :** les fiches sont dans `etsy/fiches-etsy-2-lots.md`, les fichiers à téléverser sont `etsy/*_v2.zip`. Rien n'est publié.
