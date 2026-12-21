// Page d'accueil (français, langue source)
export default {
  metaTitle: 'Kirving | Intégrateur PLM, GED et IA pour l’industrie à Grenoble',
  metaDescription: 'Kirving intègre Visiativ PLM et la GED, développe vos applications métier et accompagne les industriels dans l’IA. À Grenoble, depuis 2012.',
  schema: { priceRange: 'Sur devis', catalog: 'Offre Kirving' },
  hero: {
    label: 'Ingénierie numérique & IA',
    labelMore: ', Grenoble depuis 2012',
    h1: 'Le numérique|au service|de *~vos métiers.~*',
    lead: 'Kirving aide les entreprises à organiser leurs données techniques, à développer leurs applications métier et à automatiser leurs tâches grâce à l’IA.',
    primary: 'Nos expertises',
    secondary: 'Parler de votre projet',
  },
  trust: 'Ils nous font confiance',
  expertise: {
    label: 'Nos expertises',
    h2: 'De la donnée technique à *l’automatisation.*',
    // Suivi de la liste des métiers concernés
    forWhom: 'Pour :',
  },
  layers: {
    label: 'Une offre, trois couches',
    h2: 'Des données rangées, puis *mises au travail.*',
    lead: 'Chaque couche s’appuie sur la précédente. C’est pour cela que nous avons commencé par le PLM : sans données fiables, aucune application ni aucun agent ne tient ses promesses.',
    // {n} est remplacé par le nombre
    more: '+ de {n}',
    stats: { founded: 'Création de Kirving', projects: 'Projets réalisés', clients: 'Clients accompagnés', staff: 'Collaborateurs' },
    caption: 'Vue éclatée de l’offre',
  },
  needs: {
    label: 'Par où commencer',
    h2: 'Partez de votre situation, *pas d’un catalogue.*',
    p: 'Sept situations que nous rencontrons chaque semaine chez les industriels. Chacune a une réponse précise, et nous vous dirons franchement si un simple paramétrage suffit.',
    // q : la situation, citée avec ses guillemets ; r : la réponse. L'ordre des sept éléments est fixe (les liens sont associés par position)
    items: [
      { q: '« Vos équipes cherchent un plan pendant un quart d’heure »', r: 'Un référentiel unique pour les plans, les nomenclatures et les documents, avec versions et droits.' },
      { q: '« La production demande ses plans au bureau d’études »', r: 'Un portail web qui donne accès aux fichiers SolidWorks à toute l’entreprise, sans rien installer.' },
      { q: '« Vos logiciels ne se parlent pas, on ressaisit »', r: 'Des applications et des passerelles sur mesure entre le PLM, l’ERP et vos outils métier.' },
      { q: '« Vous développez sans cesse du sur-mesure pour votre métier »', r: 'Des applications métier pensées pour durer : un socle maintenu, qui évolue avec vos processus au lieu d’empiler les développements.' },
      { q: '« Vos outils ne couvrent qu’une partie de vos besoins »', r: 'Nous complétons vos logiciels en place par des modules et des passerelles sur mesure, sans les remplacer.' },
      { q: '« Votre historique de personnalisations vous paralyse avant chaque migration »', r: 'Nous analysons l’existant, trions ce qui mérite d’être repris et migrons par lots vers vos futurs outils.' },
      { q: '« Vous vous sentez dépendant d’un éditeur »', r: 'Architecture documentée, données qui restent les vôtres et réversibilité prévue : vous gardez la main.' },
    ],
  },
  kad: {
    h2: 'Retrouvez vos|*fichiers CAO.*',
    lead: 'Avec KAD4ALL, la production, les méthodes, les achats et la qualité retrouvent un plan, une pièce ou un assemblage SolidWorks depuis leur navigateur, sans dépendre du bureau d’études.',
    items: ['Recherche par référence, client, matière ou dimensions', 'Aucune installation sur les postes, aucun fichier déplacé', 'Démonstration en ligne, en accès immédiat'],
    discover: 'Découvrir KAD4ALL',
    tryDemo: 'Essayer la démonstration',
    alt: 'Écran de recherche de KAD4ALL avec des vignettes de pièces',
  },
  method: {
    label: 'Méthode',
    h2: 'Un cas d’usage, un prototype, *puis la production.*',
    p: 'Nous ne partons pas d’une technologie à placer. Nous partons d’une tâche qui vous coûte du temps, et nous prouvons le gain sur vos données avant d’aller plus loin.',
    more: 'La méthode en détail et les questions fréquentes',
  },
  testimonials: {
    label: 'Témoignages',
    h2: 'Ce qu’en disent *nos clients.*',
    p: 'Petzl, KUKA, Crouzet, Radiall, Raydiall, Everaxis et TESA nous confient leurs données techniques.',
    link: 'Voir les références.',
  },
  team: {
    alt: 'Six collaborateurs de Kirving à l’arrivée de l’Ekiden de Grenoble 2026',
    caption: 'Ekiden de Grenoble 2026',
    label: 'À propos de Kirving',
    h2: 'Une équipe à *Grenoble.*',
    lead: 'Depuis quinze ans, nous travaillons sur les données techniques des industriels. Les personnes qui cadrent votre projet sont celles qui le construisent, et celles que vous rappelez six mois plus tard.',
    items: [
      'Quinze ans dans les environnements industriels : PLM, nomenclatures, plans, procédures qualité.',
      'Des projets dimensionnés à votre besoin réel, sans usine à projet.',
      'Un support disponible avant, pendant et après chaque déploiement.',
    ],
    link: 'Rencontrer l’équipe',
  },
  news: {
    label: 'Actualités',
    h2: 'Du côté *de Kirving.*',
    p: 'Conseils PLM, nouveautés et vie de l’équipe.',
    link: 'Toutes les actualités.',
  },
};
