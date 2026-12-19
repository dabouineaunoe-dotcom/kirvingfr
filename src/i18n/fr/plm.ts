// Page Intégration PLM et GED (français, langue source)
export default {
  crumb: 'Intégration PLM et GED',
  metaTitle: 'Intégrateur PLM et GED, Visiativ PLM (Audros) | Kirving',
  metaDescription: 'Kirving intègre Visiativ PLM (ex-Audros) et la GED : audit, déploiement, migration CAO, connecteurs ERP, formation et support. Partenaire de l’éditeur.',
  schemaName: 'Intégration PLM et GED (Visiativ PLM)',
  schemaType: 'Intégration PLM, GED, migration CAO, connecteurs ERP',
  h1: 'Intégration PLM et GED : un référentiel unique pour vos *données techniques*',
  lead: 'Le PLM et la GED sont les deux piliers qui structurent, centralisent et sécurisent l’information technique de l’entreprise. Nous déployons Visiativ PLM, l’évolution de la suite Audros, chez les PME et ETI industrielles depuis 2012.',
  facts: [
    { k: 'Solution', v: 'Visiativ PLM (ex-Audros)' },
    { k: 'Pour qui', v: 'Bureaux d’études, méthodes, qualité, production' },
    { k: 'Connecté à', v: 'CAO, ERP, GPAO, systèmes qualité' },
  ],
  talk: 'Parler de votre projet',
  seeRefs: 'Voir les références',
  plm: {
    h2: 'Le PLM : tout le cycle de vie *du produit*',
    p: 'Le PLM (Product Lifecycle Management) gère l’ensemble du cycle de vie d’un produit, depuis la conception jusqu’à la fabrication, la maintenance et la fin de vie. Il devient le référentiel unique, garant de l’intégrité des données produit.',
    items: [
      'Centraliser les données produits : plans, modèles 3D, nomenclatures',
      'Assurer la cohérence et la traçabilité des informations',
      'Faciliter la collaboration entre bureau d’études, méthodes, qualité et production',
      'Réduire les erreurs, les doublons et les temps de recherche',
      'Accélérer les processus d’innovation',
    ],
  },
  ged: {
    h2: 'La GED : chaque document à *sa place*',
    p: 'La GED (Gestion Électronique des Documents) organise, classe et sécurise tous les documents de l’entreprise. Associée au PLM, elle donne une gestion documentaire homogène, fiable et maîtrisée.',
    items: [
      'Un stockage centralisé et structuré',
      'La cohérence et la traçabilité des informations',
      'La recherche rapide de documents',
      'Moins de risques liés aux erreurs ou aux documents obsolètes',
    ],
  },
  services: {
    h2: 'Ce que nous prenons *en charge*',
    p: 'Choisir un PLM, c’est aussi choisir un partenaire. Nous intervenons de l’analyse du besoin jusqu’au support, avec les mêmes interlocuteurs.',
    items: [
      { t: 'Audit et cadrage', d: 'État des lieux de vos données, de vos processus et de vos outils. Nous définissons un périmètre de départ maîtrisé plutôt que de vouloir tout gérer dès le premier jour.' },
      { t: 'Déploiement et paramétrage', d: 'Installation de Visiativ PLM, modélisation de votre référentiel, cycles de vie, workflows de validation et gestion des droits utilisateurs.' },
      { t: 'Migration et reprise de données', d: 'Reprise du patrimoine CAO et documentaire, migration de serveurs, changement de version. Chez Everaxis, l’activité s’est poursuivie sans interruption.' },
      { t: 'Connecteurs CAO et ERP', d: 'Passerelles avec vos logiciels de CAO et votre ERP pour éviter les doubles saisies d’articles et de nomenclatures.' },
      { t: 'Formation des utilisateurs', d: 'Un PLM performant mais peu utilisé ne produit aucun bénéfice. Nous formons chaque profil à ses usages quotidiens.' },
      { t: 'Support et évolutions', d: 'Un support disponible au quotidien et des évolutions au fil de vos besoins, par les personnes qui connaissent votre installation.' },
    ],
  },
  chain: {
    h2: 'Une chaîne *numérique continue*',
    lead: 'PLM et GED s’intègrent au système d’information de l’entreprise en communiquant avec les systèmes existants. Cette intégration évite les ressaisies et améliore la cohérence globale des données.',
    // Paragraphe avec lien : avant, libellé du lien, après
    pBefore: 'Kirving a mis en œuvre de nombreuses passerelles de communication avec les ERP de ses clients. Quand aucun connecteur standard ne suffit, notre ',
    pLink: 'pôle de développement',
    pAfter: ' le construit.',
    svgLabel: 'Le PLM et la GED au centre, reliés à la CAO, l’ERP, la GPAO, les systèmes qualité et les bases techniques',
    cad: 'CAO et DAO',
    erp: 'ERP',
    mrp: 'GPAO',
    quality: 'Systèmes qualité',
    bases: 'Bases techniques',
    core: 'PLM et GED',
    coreSub: 'Référentiel unique',
  },
  visiativ: {
    h2: 'Visiativ PLM, la *continuité d’Audros*',
    lead: 'Visiativ PLM est l’évolution de la suite logicielle Audros, dont l’éditeur lyonnais Visiativ a fait l’acquisition en 2018 pour enrichir son offre dans le domaine du PLM.',
    p: 'Cette continuité garantit aux clients existants la pérennité de leur solution, tout en bénéficiant des innovations du groupe. En tant qu’intégrateur de la suite et partenaire privilégié de l’éditeur, Kirving est un acteur majeur de l’écosystème Visiativ PLM.',
    items: [
      'Une plateforme PLM moderne et évolutive',
      'Des modules métier adaptés à l’industrie',
      'Une meilleure interopérabilité avec les autres solutions Visiativ',
      'Une expérience utilisateur améliorée',
    ],
    vendorLink: 'Visiativ PLM sur le site de l’éditeur',
  },
  refs: {
    h2: 'Ils gèrent leurs données techniques *avec nous*',
    p: 'Trois retours d’expérience publiés par nos clients.',
    // Liens vers des articles, publiés en français uniquement
    items: [
      { t: 'Raydiall Automotive', p: '« L’ensemble des objectifs a été atteint dans le respect des délais et du planning défini. »', by: 'Yannick Gay, Serial Product Department Manager' },
      { t: 'Everaxis', p: '« Nous avons un lien CAO, Audros, ERP qui fonctionne parfaitement, et qui facilite le travail de nos collaborateurs. »', by: 'Gilles Gautier, responsable IT, et Anais Favrat, chef de projet R&D' },
      { t: 'Radiall', p: 'Retour sur un partenariat de longue durée autour de la solution PLM du groupe.', by: 'Lire le retour d’expérience' },
    ],
  },
  faq: {
    label: 'Questions fréquentes',
    h2: 'Le PLM et la GED, *en clair*',
    p: 'Ce que les industriels nous demandent le plus souvent avant de se lancer.',
    items: [
      { q: 'Quelle différence entre un PLM et une GED ?', a: 'Le PLM gère l’ensemble du cycle de vie d’un produit, de la conception à la fin de vie : plans, modèles 3D, nomenclatures, modifications. La GED organise, classe et sécurise tous les documents de l’entreprise. Associées, elles donnent une gestion documentaire homogène, fiable et maîtrisée, avec un référentiel unique pour la donnée produit.' },
      { q: 'Audros et Visiativ PLM, est-ce la même solution ?', a: 'Oui. Visiativ PLM est l’évolution de la suite logicielle Audros, dont l’éditeur lyonnais Visiativ a fait l’acquisition en 2018. Les clients existants conservent leur solution et bénéficient des innovations du groupe Visiativ. Kirving en est intégrateur et partenaire de l’éditeur.' },
      { q: 'Le PLM peut-il se connecter à notre ERP et à notre CAO ?', a: 'Oui. PLM et GED communiquent avec l’ERP, la GPAO, les outils de CAO et de DAO, les systèmes qualité et les bases techniques. Kirving a mis en œuvre de nombreuses passerelles avec les ERP de ses clients. Chez Raydiall par exemple, l’édition des ordres de fabrication récupère automatiquement les plans et gammes au dernier indice depuis la GED.' },
      { q: 'Par quoi commencer quand tout est sur un serveur de fichiers ?', a: 'Par un périmètre réduit : gestion documentaire, données CAO, nomenclatures, processus de validation ou diffusion des plans. Cette approche donne des résultats concrets rapidement et le système évolue ensuite selon vos besoins.' },
      { q: 'Faut-il un PLM pour simplement retrouver ses plans ?', a: 'Pas forcément. Si votre besoin se limite à rechercher et consulter des fichiers SolidWorks depuis toute l’entreprise, KAD4ALL s’installe sur votre environnement existant sans déplacer de fichiers ni engager un projet structurant.' },
    ],
  },
  // Lien vers un article, publié en français uniquement
  target: { t: 'Comment cibler son PLM ?', d: 'Les critères pour identifier la solution adaptée à votre organisation.' },
};
