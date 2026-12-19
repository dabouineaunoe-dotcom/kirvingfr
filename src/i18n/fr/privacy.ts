// Page Politique de confidentialité (français, langue source)
// Blocs : p = paragraphe ; lines = lignes séparées par un retour (strong = première ligne en gras) ;
// parts = paragraphe coupé autour de ses liens (a = libellé du lien) ; ul = liste.
export default {
  metaTitle: 'Politique de confidentialité | Kirving',
  metaDescription: 'Comment Kirving collecte, utilise et protège les données personnelles des utilisateurs de son site, conformément au RGPD.',
  h1: 'Politique de *confidentialité*',
  sections: [
    {
      h: 'Protection des données personnelles',
      blocks: [
        { p: 'La société KIRVING attache une importance particulière à la protection des données personnelles et au respect de la vie privée des utilisateurs de son site Internet.' },
        { p: 'La présente politique de confidentialité a pour objectif d’informer les utilisateurs du site sur la manière dont leurs données personnelles peuvent être collectées, utilisées et protégées conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi Informatique et Libertés du 6 janvier 1978 modifiée.' },
      ],
    },
    {
      h: 'Responsable du traitement',
      blocks: [
        { parts: ['Les données personnelles collectées sur ce site sont traitées par : KIRVING, 38 rue de la Tuilerie, 38170 Seyssinet-Pariset, France. SIREN : 752 478 560. Email : ', { a: 'contact@kirving.fr', href: 'mailto:contact@kirving.fr' }, '.'] },
      ],
    },
    {
      h: 'Données collectées',
      blocks: [
        { p: 'Dans le cadre de l’utilisation du site, KIRVING peut être amenée à collecter les données suivantes :' },
        { ul: ['Nom et prénom', 'Adresse email', 'Numéro de téléphone', 'Nom de société', 'Adresse IP', 'Données de navigation et statistiques de consultation'] },
        { p: 'Ces données sont collectées uniquement lorsque l’utilisateur les transmet volontairement, notamment via les formulaires de contact.' },
      ],
    },
    {
      h: 'Finalités du traitement',
      blocks: [
        { p: 'Les données collectées sont utilisées pour :' },
        { ul: ['Répondre aux demandes envoyées via le formulaire de contact', 'Assurer le suivi des échanges commerciaux ou techniques', 'Améliorer le fonctionnement et la sécurité du site', 'Produire des statistiques de fréquentation anonymisées', 'Prévenir les tentatives de fraude ou d’intrusion'] },
        { p: 'Les données ne sont ni revendues, ni cédées à des tiers.' },
      ],
    },
    {
      h: 'Durée de conservation',
      blocks: [
        { p: 'Les données personnelles sont conservées uniquement pendant la durée nécessaire aux finalités pour lesquelles elles ont été collectées. Les données issues des formulaires de contact sont conservées au maximum 3 ans après le dernier échange.' },
      ],
    },
    {
      h: 'Droits des utilisateurs',
      blocks: [
        { p: 'Conformément au RGPD et à la loi Informatique et Libertés, l’utilisateur dispose des droits suivants :' },
        { ul: ['Droit d’accès', 'Droit de rectification', 'Droit d’effacement', 'Droit d’opposition', 'Droit à la limitation du traitement', 'Droit à la portabilité des données'] },
        { parts: ['Ces droits peuvent être exercés à tout moment en adressant une demande à KIRVING, 38 rue de la Tuilerie, 38170 Seyssinet-Pariset, ou par email à ', { a: 'contact@kirving.fr', href: 'mailto:contact@kirving.fr' }, '. L’utilisateur peut également introduire une réclamation auprès de la ', { a: 'CNIL', href: 'https://www.cnil.fr/' }, '.'] },
      ],
    },
    {
      h: 'Cookies',
      blocks: [
        { p: 'Pour garantir une navigation aussi fluide que possible, ce site n’utilise pas de cookies de mesure d’audience ni de cookies publicitaires. Aucun bandeau de consentement n’est donc nécessaire.' },
      ],
    },
    {
      h: 'Sécurité',
      blocks: [
        { p: 'KIRVING met en œuvre les mesures techniques et organisationnelles appropriées afin de garantir la sécurité et la confidentialité des données personnelles et d’empêcher leur perte, altération ou accès non autorisé.' },
      ],
    },
    {
      h: 'Modification de la politique de confidentialité',
      blocks: [
        { p: 'KIRVING se réserve le droit de modifier la présente politique de confidentialité à tout moment afin de garantir sa conformité avec la législation en vigueur.' },
      ],
    },
  ],
};
