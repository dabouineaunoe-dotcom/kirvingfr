export const site = {
  name: 'Kirving',
  url: 'https://www.kirving.fr',
  email: 'contact@kirving.fr',
  phone: '+33 4 76 31 18 26',
  phoneHref: 'tel:+33476311826',
  address: {
    line1: 'CityParc de la Tuilerie',
    line2: '38 C rue de la Tuilerie',
    zip: '38170',
    city: 'Seyssinet-Pariset',
  },
  maps: 'https://maps.app.goo.gl/NEY8JY4XRD2BEvVm9',
  linkedin: 'https://fr.linkedin.com/company/kirving',
  support: 'https://support.kirving.fr/support/home',
  booking: 'https://api.leadconnectorhq.com/widget/bookings/robin-moineau-personal-calendar-myophhlzw',
  kad4allDemo: 'https://kad4all.apps.kirving.fr/?email=site-web-Kirving',
  founded: 2012,
};

export const nav = [
  { label: 'PLM et GED', href: '/integration-plm-ged/' },
  { label: 'Applications métier', href: '/developpement-dapplications/' },
  {
    label: 'Intelligence artificielle',
    href: '/intelligence-artificielle/',
    children: [
      { label: 'Agents IA et automatisation', href: '/intelligence-artificielle/agents-ia/', note: 'Des tâches complètes, sous votre contrôle' },
      { label: 'IA souveraine et Genesis', href: '/intelligence-artificielle/ia-souveraine/', note: 'Hébergée en France ou sur vos serveurs' },
      { label: 'Intégration de Claude', href: '/intelligence-artificielle/claude/', note: 'Agents et connecteurs à vos outils' },
      { label: 'Formation IA', href: '/intelligence-artificielle/formation/', note: 'Construite pour chaque équipe' },
      { label: "Cas d'usage par métier", href: '/intelligence-artificielle/cas-d-usage/', note: 'Six métiers, six situations concrètes' },
    ],
  },
  {
    label: 'Produits',
    href: '/kad4all/',
    children: [
      { label: 'KAD4ALL', href: '/kad4all/', note: 'Explorateur de fichiers CAO SolidWorks' },
      { label: 'Genesis', href: '/intelligence-artificielle/ia-souveraine/#genesis', note: 'Plateforme IA souveraine' },
    ],
  },
  { label: 'Références', href: '/references/' },
  { label: 'À propos', href: '/a-propos/' },
];

export const clients = [
  { name: 'Petzl', file: 'petzl' },
  { name: 'KUKA', file: 'kuka' },
  { name: 'Crouzet', file: 'crouzet' },
  { name: 'Radiall', file: 'radiall' },
  { name: 'Raydiall Automotive', file: 'raydiall' },
  { name: 'Everaxis', file: 'everaxis' },
  { name: 'TESA Technology', file: 'tesa' },
];

export const temoignages = [
  {
    nom: 'Anais Favrat Lavy',
    role: 'Cliente, gestion documentaire',
    texte:
      'Nous travaillons avec Kirving depuis plusieurs années pour la gestion de notre GED, et nous en sommes pleinement satisfaits. L’équipe est toujours disponible, réactive et efficace, que ce soit pour le suivi au quotidien ou pour des projets plus conséquents. C’est un partenaire de confiance que nous recommandons sans hésiter !',
  },
  {
    nom: 'Valérie Berthet',
    role: 'Consultante en stratégie, mission IA',
    texte:
      'Je suis intervenue auprès de Kirving dans le cadre d’une mission de stratégie, notamment autour de leurs activités PLM, du développement de nouvelles applications IA et de la gestion de la dette technique. J’ai particulièrement apprécié leur expertise, leur réactivité et leur capacité à s’adapter aux enjeux opérationnels. Les échanges ont été fluides et orientés solutions.',
  },
  {
    nom: 'Pascal Bonnard',
    role: 'Partenaire, projets d’intégration',
    texte:
      'Je travaille en partenariat avec Kirving sur quelques projets chez des clients communs, où ils interviennent majoritairement sur des sujets PLM. L’équipe est vraiment compétente sur ses domaines d’intervention, et Kirving a toujours fait en sorte de se rendre disponible pour répondre aux demandes et gérer les priorités.',
  },
];

export const offres = [
  {
    rep: 1,
    slug: '/integration-plm-ged/',
    titre: 'Intégration PLM et GED',
    resume: 'Nous relions vos plans, nomenclatures et documents pour que le bureau d’études et l’atelier travaillent sur la même version. Visiativ PLM (ex-Audros).',
    pour: 'Bureaux d’études, méthodes, qualité',
  },
  {
    rep: 2,
    slug: '/developpement-dapplications/',
    titre: 'Applications métier',
    resume: 'Nous concevons des applications web et mobiles et les connectons à votre PLM et votre ERP pour éviter les doubles saisies.',
    pour: 'Services non équipés du PLM, DSI',
  },
  {
    rep: 3,
    slug: '/intelligence-artificielle/',
    titre: 'Agents IA et automatisation',
    resume: 'Nous créons des agents qui consultent vos documents et préparent des livrables à valider, en IA souveraine ou avec Claude. Et nous formons vos équipes.',
    pour: 'Achats, qualité, avant-vente, RH, juridique',
  },
  {
    rep: 4,
    slug: '/kad4all/',
    titre: 'KAD4ALL et Genesis',
    resume: 'KAD4ALL pour retrouver vos fichiers CAO, Genesis pour interroger toute votre documentation en IA souveraine.',
    pour: 'PME industrielles sous SolidWorks',
  },
];
