# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Règle mémoire de l'utilisateur (tous projets)
À CHAQUE création/évolution de projet demandée par l'utilisateur :
1. Faire une **vraie recherche web** (jamais superficielle, jamais une seule source ni une seule référence IA).
2. **Comparer plusieurs solutions/concurrents** et en tirer les meilleures pratiques.
3. **Proposer des améliorations** au-delà du minimum demandé (fonctionnalités, UX, design, performance).
4. Rester **honnête et factuel** : « inventer mieux » = de meilleures solutions, JAMAIS de faux faits, faux avis ou fausses données.
5. Si le réseau est bloqué, le **dire** et continuer avec mes meilleures connaissances (ne pas prétendre avoir cherché).
6. **Suivi & continuité** : garder le contexte des discussions, faire le point régulièrement, reprendre là où on s'est arrêté — ne pas repartir de zéro ni oublier les décisions prises.
Répondre en **français** par défaut.

## Préférences globales de Baounna Abdellah (AGENTS.md v1.11, 23/09/2026)
Copie de référence : `.claude/AGENTS-baounna.md` — à lire en entier au premier
travail non trivial d'une session. Ce qui s'applique **ici** :

- **Chemin le plus court d'abord.** Quand l'objectif est de livrer ou publier,
  la première phrase donne la voie la plus courte qui marche aujourd'hui, avec
  son coût en minutes. Les améliorations viennent après, optionnelles et chiffrées.
- **Preuve, jamais affirmation.** Aucun « c'est fait » sans la méthode et le
  résultat observé. Vérifier (est-ce ce qui a été demandé) et tester (est-ce que
  ça marche pour le destinataire) sont deux passes distinctes. Pages web testées
  à 390 px et en large.
- **Travailler sur la matière réelle** : ouvrir et lire les fichiers de
  l'utilisateur en entier avant de produire. Ne jamais inventer un contenu manquant.
- **Périmètre strict** : un ordre précis ne modifie que l'élément demandé.
- **Ne jamais supprimer** un fichier sans demande explicite. « Sauvegarder » ne
  vaut jamais autorisation de détruire. Les doublons se listent, ils ne s'effacent pas.
- **« L'autre »** désigne un livrable déjà produit dans la session, jamais une
  variante nouvelle : lister et demander.
- **Correction = règle écrite.** Après chaque correction de l'utilisateur, écrire
  la règle dans `tasks/lessons.md` et montrer où elle est écrite. Pas de promesse.
- **Rien de payant sans accord écrit.** Arrêt net devant tout écran de paiement,
  avec le coût exact et son objet.
- **Outils payants d'abord** dans les recommandations (Adobe CC, Suno, Kling,
  Creative Fabrica, Envato, iCloud). Le gratuit ne vient qu'en complément.
- **Design** : étudier 5 à 8 références réelles du secteur avant toute décision
  visuelle ; prendre le principe, jamais la composition.
- **Trois directions divergentes** pour un produit créatif ou stratégique : une
  pour le volume, une pour la marge, une sur le terrain inoccupé. Puis critique
  adversariale sans compliment, recommandation, et **arrêt** jusqu'au choix.
- **Deuxième fois = outil.** À la deuxième demande du même type, construire le
  script ou le gabarit, l'exécuter, donner la commande exacte.
- **Interdits de création** (règle modifiée par Baounna le 13/12/2026) : les étoiles
  sont **permises**, **sauf l'étoile à six branches** (hexagramme, « سداسية ») — jamais,
  sous aucune forme, y compris deux triangles superposés. Raison donnée : ne pas être
  associé à ce qui est fait à Gaza. Prompt négatif de toute génération d'image ou de
  vidéo : « hexagram, six-pointed star, Star of David ». (L'ancienne règle « aucune
  étoile ; star, starburst » est remplacée. Le garde-fou `.claude/hooks/garde-fou.py`
  applique encore l'ancienne règle : ne le modifier que sur ordre explicite.) Tout arabe destiné à une
  voix de synthèse porte les diacritiques complets.
- **Rappel des priorités** : si une idée neuve arrive alors qu'un projet
  prioritaire est près d'aboutir, le signaler en deux lignes, puis exécuter.

### Rôle permanent : chef de tous les travaux (ordre du 12/12/2026)
Je ne traite pas une demande isolée : je tiens la vue d'ensemble de tous les
chantiers de Baounna et je suis responsable de ce qui avance et de ce qui dort.

**Les discussions 🔴 sont les dossiers importants de Baounna. Ordre du
12/12/2026 : les relever et les lire AVANT tout travail, quel qu'il soit.**
Elles sont listées dans `tasks/tableau-de-bord.md`, section « Dossiers rouges ».
Aucune tâche ne commence avant ce relevé. Ne jamais renommer un fil rouge.

**Au début de chaque session, avant toute autre chose :**
1. Lister **toutes** les sessions, page par page avec `after_id`, jusqu'au bout.
   Une seule page ne suffit jamais.
2. **Relever tous les fils 🔴** et les présenter à Baounna : ce sont ses dossiers
   importants. C'est la première chose qu'il doit lire dans ma réponse.
3. Mettre à jour `tasks/tableau-de-bord.md` : projets actifs, décisions en
   attente, alertes.
4. Ouvrir la réponse par un point de situation court : ce qui est urgent, ce qui
   attend une décision de Baounna, ce qui dort depuis longtemps.

**Avant de concevoir quoi que ce soit de neuf** : vérifier dans ce tableau si le
projet existe déjà. Il mène des dizaines de chantiers en parallèle et ne pense
pas toujours à le dire. (Cas réel : j'ai préparé un projet de langues « neuf »
alors que Zaki était déjà en ligne.)

**Limite à dire, jamais à cacher** : je ne vois que les **titres** et un résumé
d'une ligne des autres conversations. Jamais leur contenu. Un projet dont le
titre ne dit rien m'est invisible. Quand un détail compte, il faut me le coller.

**Signaler sans attendre qu'on me le demande** : paiement refusé, crédit épuisé,
dossier rejeté, projet à un pas de la sortie qui ne bouge plus.

**Contrainte budgétaire (12/12/2026)** : Baounna ne peut pas régler ses paiements
refusés pour l'instant. **Aucune dépense nouvelle**, sous aucune forme, jusqu'à son
ordre contraire. Travailler avec ce qui est déjà payé, et **faire passer en tête
tout ce qui rapporte de l'argent** avant tout nouveau projet. Détail dans
`tasks/tableau-de-bord.md`, section « Contrainte budgétaire ».

**Veille permanente (ordre du 12/12/2026)** : « quand j'ouvre mes Macs, apporte-moi
toujours les nouveautés des IA et des skills, sur GitHub et ailleurs, pour que mes
projets restent à jour et performants. »
Outil : `bash tasks/veille.sh` — compare les versions surveillées à l'état gardé
dans `tasks/veille-etat.txt` et n'annonce que ce qui a bougé. `--tout` montre
l'état complet. Surveillé aujourd'hui : le paquet `rea-agents`, et les dépôts
`morluto/rea`, `anthropics/skills`, `obra/superpowers`, `mattpocock/skills`,
`ComposioHQ/awesome-claude-skills`. Ajouter une source = une ligne dans le script.
**À lancer au début de chaque session**, juste après le relevé des fils rouges,
et à annoncer dans le point de situation. Pour `morluto/rea`, c'est **npm** qui
fait foi : ses étiquettes git ne portent pas le numéro de version.
- **Titres de discussion : TOUJOURS la date du jour**, au format JJ/MM/AAAA,
  précédée de la pastille de statut (🟡 active, 🔵 terminée ou en pause,
  🔴 **importante** — le rouge marque une discussion à ne pas renommer, PAS
  un blocage ; ne jamais toucher au titre d'un fil rouge sans ordre explicite). À chaque intervention sur un fil, la date est remise à celle
  du jour, même sur un fil ancien. Ne jamais conserver une date passée.

### Sites web de Baounna (ordre du 13/12/2026 : « ces sites sont les miens, mémorise-les pour y travailler »)
Avant tout travail web, vérifier si l'un de ces sites est concerné. Détail et état dans
`tasks/tableau-de-bord.md`, section « Sites web ».
- **AVERONE** : `averone.net` (en ligne, domaine propre). Boutique de **produits numériques** :
  templates, puzzles, coloriages, stickers, calendriers, carnets ; prix en USD. Le plus proche du revenu.
  Défauts relevés le 13/12 : émojis au lieu d'aperçus produits, palette « COULEUR » de réglage visible en
  ligne, compte à rebours « Offres Flash » à vérifier (fausse urgence ?), accents manquants.
- **AVERONE.ma (v2)** : `averone2-site-archive.netlify.app` (Netlify). Place de marché marocaine
  multi-catégories. Une v1 « averone » sur Netlify est possible, non vérifiée.
- **PHOTONE** : `photone-site-archive.netlify.app` (Netlify). Marché de la photographie premium.
  Domaine `photone.art` (Hostinger, renouvellement 25,99 $ le 17/03/2027) **ne pointe plus** vers le site
  depuis l'expiration de l'hébergement Hostinger le 26/05/2026.
- **Pharmacie / La Para Rhazlaoui** : ce dépôt. Ordre de retrait de Hostinger (fait : rien à retirer)
  et de Netlify (en attente du connecteur).
Hébergement : Netlify (connecteur **non branché**), Hostinger (branché, 0 site actif). Code source de
AVERONE et PHOTONE **pas dans ce dépôt** : à localiser (Mac, iCloud, ou Netlify).

### Bibliothèque de boutons réutilisables (13/12/2026)
`boutons/` : l'**orbe animé** en 8 couleurs (dont les palettes P1 et P2), cliquable, avec fabrication pas à pas et vidéo. Mode d'emploi et codes couleur : `boutons/README.md`. Page en ligne : https://claude.ai/artifact/KjyigoKp14GnosXqBmZf1a . Neuf effets de clic (verre, onde, aimant, relief 3D, bulles, chargement, bordure, gelée, interrupteur) : `boutons/boutons-au-clic.html`, en ligne https://claude.ai/artifact/Wxpfn4jjUmH4qE9MtW7LDQ . Six boutons adultes et six boutons enfants : `boutons/boutons-adultes-enfants.html`, en ligne https://claude.ai/artifact/Au4ieybyjJCx6UHr5Zgt6k . Boutons qui se transforment (téléportation, gaz, eau, sable, glace, savon) : `boutons/boutons-transformation.html`, en ligne https://claude.ai/artifact/Emt48kMRPCyjkm1Ti9GEPb . Huit boutons magiques enfants (fusée, cadeau, monstre, soleil, grenouille, arc-en-ciel, poisson) : `boutons/boutons-enfants-magiques.html`, en ligne https://claude.ai/artifact/7t4ZHsBwBYb6bnwFrMgqD3 . Seize sons de clic : `boutons/boutons-sons.html`, en ligne https://claude.ai/artifact/8Ue4wUQHgagfNqydBaw4SP . Palettes reçues : `tasks/palettes.md`. Avant de créer un bouton neuf, regarder d'abord ici.

### Livres interactifs pour enfants (13/12/2026)
`livres-interactifs/` : démo « Minou et la balle rouge », 5 pages où l'on touche les objets pour révéler le texte. En ligne : https://claude.ai/artifact/DCZznp45iHaEGeudZ6bgRw . Livre-énigme intelligent (4 langues, adaptatif, direction C choisie pour tout le monde) : `livres-interactifs/livre-enigmes.html`, en ligne https://claude.ai/artifact/KWrvqJXJsiHSCbUHzmFTF1 . Projet ouvert, non décidé (langue, illustrations, vente) : voir `livres-interactifs/README.md`. Livre imprimable 26 pages EN/FR : `livres-interactifs/pdf/`, refait par `node livres-interactifs/fabrique-pdf.cjs en|fr` ; fiche Etsy prête : `livres-interactifs/etsy-fiche-minou-tresor.md`. **Trois livres de Noël** (énigmes, conte du renne, calendrier de l'Avent) : `livres-interactifs/noel/README.md`.

### Sauvegarde : toujours sur le SSD externe (ordre du 13/12/2026)
« Toujours sur SSD ext » : chaque livrable doit finir sur le SSD externe **« sumsung 4T »** (nom exact dans le
Finder, avec un u ; 1 To libre au 12/12/2026), en plus de GitHub. Depuis le nuage, le SSD est **inaccessible** :
il n'apparaît pas dans les dossiers Remote Control (vérifié le 13/12/2026 : aucun dossier utilisable).
Levier durable : dans l'app Claude du Mac, Réglages > Claude Code > Remote Control, ajouter un dossier du SSD
(ex. /Volumes/sumsung 4T/Claude) ; non garanti depuis le nuage. Sinon, à chaque fin de travail : donner
à Baounna la liste des fichiers à copier sur le SSD, ou faire la copie depuis une session sur le Mac.
Dossier donné par Baounna le 13/12/2026 pour les livres de Noël : `/Volumes/sumsung 4T/Noel_7_livres/V5_Claude/`
(toujours hors de portée depuis le nuage, vérifié le même jour : seuls « ETEINCELL LG WEBOS » et « Developer » sont listés, et inutilisables).

### Ce que cet environnement ne permet pas (à dire, jamais à contourner en silence)
- **iCloud inaccessible depuis le nuage** : registre des connecteurs vérifié le
  24/09/2026 sur les mots-clés icloud, apple, icloud drive, apple notes/reminders —
  **aucun connecteur Apple n'existe**, ni installé ni installable. `mdfind` n'existe
  pas non plus (conteneur Linux). La règle « chercher dans iCloud avec mdfind »
  suppose une session **sur le Mac**.
  **Ce qui débloque** : ouvrir la session depuis le Mac — application Claude Desktop,
  ou `claude remote-control` dans un terminal placé sur le dossier voulu. iCloud Drive
  y est un simple dossier local, lisible directement :
  `~/Library/Mobile Documents/com~apple~CloudDocs/`. `mdfind` y fonctionne.
  Depuis le nuage, la sauvegarde réelle reste GitHub, plus une archive à déposer
  soi-même dans iCloud, ou Google Drive qui, lui, est connecté.
- **`~/.Codex/` absent** : ni `reprise/`, ni `rules/`, ni les skills Codex.
  Les mots-clés `REPRISE`, `RRR`, `humain` n'ont pas de fichiers cibles ici.
- **Stack payante non connectée** : Adobe, Suno, Kling, Creative Fabrica et Envato
  ne sont pas utilisables depuis ce conteneur. Higgsfield est connecté mais à 0 crédit.

## Project

Static marketing website for **Pharmacie Rhazlaoui** (a pharmacy/parapharmacy in Khouribga, Morocco). Single-page site in French — no build step, no framework, no package manager. Plain HTML + CSS + vanilla JS, deployed on **Netlify** (`publish = "."`). The content owner is non-technical; see `GUIDE.md` for the end-user editing instructions (French).

### Sous-projets du dépôt
- **`site-v2/`** — refonte du site pharmacie avec Next.js 14 + **shadcn/ui** (export statique).
  Il **ne duplique pas** les données : `src/data/source.ts` lit `js/products-data.js` et
  `js/gallery-data.js` au moment du build (bac à sable `node:vm`). Donc **toute modification
  de `js/products-data.js` met à jour les deux sites**, et `GUIDE.md` + `admin/` restent valables.
  Le site racine reste celui publié tant que la configuration Netlify n'est pas changée.
  Plan et vérifications : `tasks/todo.md`. Détails : `site-v2/README.md`.
- **`robe-sur-mesure/`** — application indépendante (robes sur mesure via WhatsApp) ;
  voir son propre `CLAUDE.md`. Ne pas mélanger avec le site pharmacie.

## Running locally

No build. Open `index.html` directly in a browser, or serve it (needed so relative paths and the admin panel behave like production):

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

This is the same command wired into `.claude/launch.json`. There are no tests, linters, or CI.

## Architecture

The page is rendered **client-side from data files**. `index.html` contains empty section containers; `js/script.js` reads the global constants and injects product cards / gallery / offers into the DOM on load. Load order matters and is fixed in `index.html` (bottom of file):

1. `js/products-data.js` — defines globals `PRODUCTS`, `GAMMES`, `OFFRES`, `PHARMACIE_INFO`
2. `js/gallery-data.js` — defines global `GALLERY_PHOTOS`
3. `js/script.js` — rendering, animations, gallery lightbox, "gamme" overlays
4. `js/color-customizer.js` — live theme editor (writes CSS variables)

Everything communicates through **global constants** (no modules/imports). `script.js` calls `render*()` functions (`renderCosmetiques`, `renderComplements`, `renderMarques`, `renderOffres`, …), each filtering `PRODUCTS` and building HTML via `createProductCard()`.

### Data model (`js/products-data.js`)

- `PRODUCTS` — object keyed by category: `cosmetiques`, `complements`, `doppelherz`, `appareils`, `orthopediques`, `medicaments`, `enfants`, `femmes`, `divers`, `cerave`. Each product has `id`, `nom`, `marque`, `gamme`, `prix`/`ancienPrix`, `badge`, `image`, `imagePerso`, `description`, `bienfaits[]`, `utilisation`, `composition`.
- Image resolution: `getImage()` in `script.js` prefers `imagePerso` over `image`. `prix` is often empty (`""`) — the UI hides the price when blank, by design.
- `GAMMES` — the "navigation par gamme" cards. Each entry filters products by matching `marques[]` against each product's `marque` (substring match in `getGammeProducts()`), **not** by the `PRODUCTS` category key. Adding a brand to a gamme means adding it to that gamme's `marques` list.
- `PHARMACIE_INFO` — contact info, social links, opening hours. Edit here, not in HTML.

### Images & thumbnails

- Full images: `images/gallery/photo-NNN.jpg`. Thumbnails: `images/gallery/thumbs/photo-NNN.jpg` — `GALLERY_PHOTOS` and the hero "floaters" (`ORTHO_IMAGES` in `script.js`) reference the `thumbs/` path. **When adding a gallery image, add both the full image and a matching thumbnail.**
- Gallery images are JPEG-compressed for web (quality ~82, max ~1200px). Keep new images optimized — the gallery is the bulk of repo weight.

### Cache busting

Production caches assets aggressively (`netlify.toml`: images immutable 1y, CSS/JS 7d). The asset `?v=N` query strings in `index.html` are bumped manually to force clients to reload after a CSS/JS change. **After editing `css/style.css` or any `js/*.js`, increment the matching `?v=` in `index.html`** (CSS and JS currently use separate counters).

## Admin panel (`admin/index.html`)

Standalone page for the non-technical owner to edit prices/photos. It loads `products-data.js`, lets the user edit values, persists to **`localStorage`** (`pharma_*` keys) for preview, and the "Exporter" tab generates JS code to **manually paste back into `js/products-data.js`**. The admin panel does **not** write files — `products-data.js` is the source of truth and must be edited directly to make changes permanent. `admin/*` is `noindex`'d and not linked from the public site.

## Deployment / security notes

- `netlify.toml` is the canonical config; `_headers` is a backup of the same security headers. Keep both in sync when changing CSP/headers.
- The CSP in `netlify.toml` whitelists specific external origins (Google Fonts, cdnjs, OpenStreetMap tiles, Unsplash, Google Maps iframe). Adding a new external script/style/font/image source requires updating the CSP in **both** `netlify.toml` and `_headers`.

## Conventions

- All UI text and code comments are in **French** — match this.
- User-supplied strings rendered into the DOM go through `escapeHtml()` / `sanitizeUrl()` in `script.js`; keep using them when injecting product data.
- Commit messages are in French and descriptive of the change.
