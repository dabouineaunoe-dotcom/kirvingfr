# kirving.fr

Site de Kirving : intégration PLM et GED, applications métier, intelligence artificielle.
Site statique généré avec [Astro](https://astro.build), sans base de données ni cookies.

## Lancer le site

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # génère le dossier dist/
npm run preview  # sert dist/ en local
```

## Organisation

| Dossier | Contenu |
| --- | --- |
| `src/pages/[...lang]/` | Les pages traduites. Chaque fichier produit la page française (à la racine) et ses versions `/en/`, `/es/`, `/pt/`, `/it/`, `/de/`. |
| `src/pages/[slug].astro` | Gabarit des articles, publiés en français uniquement |
| `src/i18n/` | Les textes, un dossier par langue et un fichier par page (`fr/` est la source) |
| `src/content/actualites/` | Les articles, en Markdown. Ajouter un fichier `.md` publie un article. |
| `src/data/site.ts` | Coordonnées, clients, adresses des offres |
| `src/components/` | En-tête, pied de page, schéma de l'accueil, carrousel |
| `src/styles/global.css` | Couleurs, typographie, grilles, animations, impression |
| `src/lib/titre.ts` | Titres : `*mots*` en italique, `*~mots~*` avec trait orange, `\|` pour un retour à la ligne |

## Langues

Six langues : français (langue source, à la racine), anglais, espagnol, portugais, italien, allemand.

- Modifier un texte : l'éditer dans `src/i18n/fr/<page>.ts`, puis reporter le changement dans le même fichier des autres langues.
- Les clés, l'ordre des listes et les marqueurs (`*`, `~`, `|`, `{mail}`) doivent rester identiques d'une langue à l'autre.
- Si un fichier manque dans une langue, la page s'affiche en français.
- Chaque page déclare ses versions dans les autres langues (`hreflang`) et le plan du site les liste.
- Les articles restent en français ; les pages traduites le signalent.

## Qualité

- HTML valide, accessibilité vérifiée avec axe (WCAG 2.2 AA) et Lighthouse
- Navigation au clavier, lien d'évitement, contrastes conformes, cibles tactiles de 24 px minimum
- Animations coupées si le système le demande, et interrupteur « Animations » en pied de page
- Feuille de style d'impression
- En-têtes de sécurité et de cache dans `public/_headers` (Cloudflare Pages)

## Formulaire de contact

Le formulaire envoie ses données à l'adresse définie par la variable `PUBLIC_FORM_ENDPOINT`
(fichier `.env` ou variable d'environnement de l'hébergeur). Tant qu'elle n'est pas définie,
le bouton ouvre la messagerie du visiteur avec le message prérempli.

## Déploiement sur Cloudflare Pages

1. Cloudflare > Workers & Pages > Créer > Pages > Connecter à Git, choisir ce dépôt.
2. Préréglage : Astro. Commande de build : `npm run build`. Dossier de sortie : `dist`.
3. Ajouter `PUBLIC_FORM_ENDPOINT` dans les variables d'environnement si besoin.
4. Rattacher le domaine `www.kirving.fr` une fois le site validé.

Les redirections sont dans `public/_redirects` (Cloudflare, Netlify) et `public/.htaccess` (Apache).

## Référencement

- Balises title, description, canonical et Open Graph sur chaque page
- Données structurées : Organization, ProfessionalService, Service, FAQPage, Article, BreadcrumbList, SoftwareApplication, Course
- `sitemap-index.xml`, `robots.txt` et flux `rss.xml` générés au build
- Images converties en WebP et servies à la bonne taille, police auto-hébergée

### Intelligence artificielle

L'offre IA vit sur kirvingia.fr. La page `/intelligence-artificielle/` y renvoie (bouton et redirection automatique après 6 secondes), et les anciennes sous-pages IA sont redirigées en 301 vers leurs équivalents sur kirvingia.fr (`public/_redirects`).
