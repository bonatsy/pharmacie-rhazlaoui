# Babbel démonté — observé le 12/12/2026

Relevé par requêtes HTTP brutes sur `www.babbel.com`, `my.babbel.com`,
`about.babbel.com`. Tout ce qui n'a pas été vu est marqué comme tel.

> Ce dossier est **parqué** dans le dépôt de la pharmacie faute d'un dépôt dédié.
> Il doit déménager dans son propre dépôt dès que le projet est lancé.

## 1. Le fait qui commande tout le reste

**Le produit est entièrement derrière un compte. La croissance, elle, est en clair.**

`my.babbel.com/en/dashboard` renvoie une redirection vers l'authentification.
Aucune leçon n'est servie à un visiteur anonyme. En revanche, Babbel publie
**environ 7 900 pages indexables** qui ne contiennent aucune leçon :

| moteur | pages | adresse |
|---|---|---|
| Magazine, 8 langues | 7 086 | `/{locale}/magazine/{slug}` |
| Micro-site « cognates » | 655 | `/learn-spanish/cognates/{mot}` |
| Hub Espagnol gratuit | 131 | `/learn-spanish/{niveau}/{slug}` |
| Pages SEO grammaire, vocabulaire, phrases, niveaux | 39 | `/{langue}-grammar`, `/{langue}-vocabulary`… |
| Pages comparatives et marketing | 36 | `/duolingo-alternatives`, `/babbel-review`… |

Le magazine anglais seul compte 2 213 articles, et le fonds remonte à **2008**,
un an après la fondation. **Dix-huit ans d'écriture.** C'est la vraie barrière à
l'entrée, et elle n'est ni technique ni financière : elle est temporelle.

À noter : le `robots.txt` bloque une cinquantaine de robots d'IA, dont ClaudeBot
et GPTBot, par `Disallow: /`. Babbel protège ce fonds.

## 2. L'entonnoir

1. `www.babbel.com` — site vitrine en Next.js, rendu serveur, bien indexé.
2. Tous les appels à l'action pointent vers `start.babbel.com/en/onboarding/default`,
   la langue passée en paramètre (`?learn_lang=SPA`). **Le choix de la langue
   n'est pas une page**, c'est un paramètre : les 14 langues mènent à la même adresse.
3. Questionnaire d'intégration, puis test de niveau, entièrement côté client.
4. Mur de paiement sur une page distincte, `my.babbel.com/en/prices`.

Ordre publié par Babbel : choisir la langue, répondre au questionnaire, voir le
prix. **Le prix arrive après le questionnaire et avant la leçon complète.**

Gratuit annoncé : la première leçon de chaque cours, « jusqu'à 80 leçons
gratuites selon la langue ». Pas de version gratuite permanente.

## 3. Le catalogue

- **14 langues.** Deux pages de Babbel en donnent deux listes différentes.
- **60 000 leçons** au total. Le détail par langue n'est pas publié.
- **5 niveaux**, alignés sur le cadre européen : A1, A2, B1, B2, C1. Pas de C2.
  Certificat délivré en fin de niveau.
- Leçon de 5 à 10 minutes selon une page, 10 à 15 selon la FAQ **de la même page**.
- **17 podcasts**, étiquetés langue et niveau.
- Conversation par IA (« Babbel Speak ») : **4 langues seulement**, en bêta.

## 4. L'anatomie d'une leçon, telle que Babbel la décrit

Vocabulaire, grammaire en contexte, dialogue, reconnaissance vocale avec retour
de prononciation, écriture, écoute avec appariement son-texte, encarts
pédagogiques surgissant en cours de leçon, conversations guidées à deux voix,
récapitulatifs d'unité, correction des erreurs en fin de leçon, et révision par
répétition espacée en quatre modes : cartes, écoute, parole, écriture.

**Le nombre d'items par leçon n'est pas observable** : aucune donnée de leçon
ne transite par une page accessible sans compte.

## 5. La technique

| couche | choix de Babbel |
|---|---|
| Site vitrine | Next.js, routeur pages, rendu serveur |
| Hébergement | Amazon Web Services, passerelle d'API et fonctions, derrière CloudFront |
| Contenu | Contentful, texte riche en JSON directement dans la page |
| Applications produit | trois applications monopages distinctes : intégration, prix, authentification |
| Polices | auto-hébergées, deux familles propriétaires, aucun service externe |
| Consentement | OneTrust |
| Mesure | Google Tag Manager, Segment, traqueur maison, SpeedCurve |
| Essais A/B | Statsig |
| Erreurs | Rollbar |
| Attribution mobile | Adjust |
| Support | Zendesk et un agent conversationnel |
| Avis | Trustpilot |

**Le prestataire de paiement n'a pas pu être identifié** : aucune trace de
Stripe, Adyen, Braintree, PayPal ni Klarna dans ce qui a été lu. Le paquet qui
le contiendrait est sur un hôte inaccessible.

Détail révélateur : les applications produit sont servies depuis des chemins
nommés `lessonnine`, l'ancienne raison sociale de l'entreprise.

## 6. Incohérences relevées sur le site de Babbel lui-même

Ce ne sont pas des erreurs de lecture, ce sont des contradictions entre deux
pages du même site.

- « 25 millions d'abonnements vendus » sur une page, « 16 millions » sur une autre.
- « 150 experts linguistiques » dans les données structurées, « 200 linguistes » ailleurs.
- Durée d'une leçon : 5 à 10 minutes et 10 à 15 minutes sur la même page.
- Les cours en direct sont listés comme fonctionnalité alors qu'une autre page
  dit qu'ils ne sont plus vendus aux particuliers.
- Deux adresses citées par les données structurées de l'accueil sont **mortes** :
  la page des tarifs et la page des langues renvoient une erreur 404.

## 7. Non observé, et pourquoi

- **Tout `start.babbel.com`** : hôte refusé par les permissions de la session.
  Donc : étapes exactes de l'intégration, nombre de questions, mécanique du test
  de niveau, grille tarifaire complète, prestataire de paiement — inconnus.
- **L'API du produit** : hôte non autorisé, et aucune authentification n'a été
  tentée ni aucun contrôle contourné.
- **Le contenu d'une leçon** : rien n'est servi sans compte.
- **Le nombre de cours par langue et de leçons par cours** : non publié.
