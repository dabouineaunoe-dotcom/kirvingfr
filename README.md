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
| `src/pages/` | Une page par fichier. Les adresses du site WordPress sont conservées. |
| `src/pages/intelligence-artificielle/` | L'offre IA reprise de kirvingia.fr |
| `src/content/actualites/` | Les articles, en Markdown. Ajouter un fichier `.md` publie un article. |
| `src/data/site.ts` | Coordonnées, menu, clients, témoignages, nomenclature de l'offre |
| `src/data/cas.ts` | Les six cas d'usage IA |
| `src/data/simulation-*.json` | Questions des trois diagnostics |
| `src/components/` | En-tête, pied de page, schéma de l'accueil, démo d'agent, diagnostic |
| `src/styles/global.css` | Couleurs, typographie (Inter Tight, Instrument Serif, JetBrains Mono), grilles, animations |
| `src/components/Carrousel.astro` | Carrousel du hero, avec les photos reprises de kirving.fr |
| `src/lib/titre.ts` | Titres animés : `*mots*` en italique, `*~mots~*` avec trait orange, `\|` pour un retour à la ligne |
| `src/components/Bandeau.astro` | Bande de mots-clés en défilement |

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

### Redirections à poser sur kirvingia.fr

Pour éviter le contenu dupliqué entre les deux domaines, rediriger en 301 :

| kirvingia.fr | kirving.fr |
| --- | --- |
| `/` et `/solutions-ia/` | `/intelligence-artificielle/` |
| `/agents-ia/` | `/intelligence-artificielle/agents-ia/` |
| `/ia-souveraine/` | `/intelligence-artificielle/ia-souveraine/` |
| `/solutions-claude/` | `/intelligence-artificielle/claude/` |
| `/formation-ia-claude/` | `/intelligence-artificielle/formation/` |
| `/cas-d-usage/` et ses six pages | `/intelligence-artificielle/cas-d-usage/` (mêmes noms de pages) |
| `/methode/` | `/methode/` |
| `/a-propos/` | `/a-propos/` |
| `/contact/` | `/contact/` |
