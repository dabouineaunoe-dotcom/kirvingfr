// Page Mentions légales (français, langue source)
// Blocs : p = paragraphe ; lines = lignes séparées par un retour (strong = première ligne en gras) ;
// parts = paragraphe coupé autour de ses liens (a = libellé du lien) ; ul = liste.
export default {
  metaTitle: 'Mentions légales | Kirving',
  metaDescription: 'Mentions légales du site kirving.fr : éditeur, hébergeur, propriété intellectuelle et protection des données personnelles.',
  h1: 'Mentions *légales*',
  sections: [
    {
      h: 'Société',
      blocks: [
        { p: 'Le présent site est la propriété de :' },
        { strong: 'Société KIRVING', lines: ['CityParc de la Tuilerie, 38 C rue de la Tuilerie, 38170 Seyssinet-Pariset', 'Tél. : +33 (0)4 76 31 18 26'] },
        { lines: ['Société à responsabilité limitée (SARL) au capital de 10 000 €', 'SIREN : 752 478 560', 'SIRET : 752 478 560 00044', 'RCS Grenoble : 752 478 560', 'N° TVA intracommunautaire : FR88 752 478 560', 'Code APE / NAF : 62.02A, Conseil en systèmes et logiciels informatiques'] },
      ],
    },
    {
      h: 'Responsable de la publication',
      blocks: [
        { p: 'M. Loïc Meyer, société KIRVING, CityParc de la Tuilerie, 38 C rue de la Tuilerie, 38170 Seyssinet-Pariset.' },
      ],
    },
    {
      h: 'Hébergement',
      blocks: [
        { p: 'Le site est hébergé par : Neptune Internet Services, 2 rue de la Paix, 38000 Grenoble, France.' },
      ],
    },
    {
      h: 'Protection des données personnelles',
      blocks: [
        { p: 'Conformément aux dispositions du Règlement Général sur la Protection des Données (RGPD) et de la loi Informatique et Libertés du 6 janvier 1978 modifiée, les données personnelles collectées sur ce site sont destinées exclusivement à la société KIRVING. L’utilisateur dispose d’un droit d’accès, de rectification, de suppression, de limitation et d’opposition concernant les données personnelles le concernant.' },
        { parts: ['Ces droits peuvent être exercés en contactant : KIRVING, 38 rue de la Tuilerie, 38170 Seyssinet-Pariset, France, ou par email à ', { a: 'contact@kirving.fr', href: 'mailto:contact@kirving.fr' }, '. Voir aussi notre ', { a: 'politique de confidentialité', href: '/politique-de-confidentialite/' }, '.'] },
      ],
    },
    {
      h: 'Propriété intellectuelle',
      blocks: [
        { p: 'L’ensemble du contenu du présent site (structure, textes, logos, images, graphismes, documents, vidéos, etc.) est la propriété exclusive de la société KIRVING, sauf mentions contraires. Toute reproduction, représentation, modification, publication ou adaptation, totale ou partielle, de tout ou partie des éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite sans l’autorisation écrite préalable de KIRVING.' },
        { p: 'Toute exploitation non autorisée du site ou de l’un quelconque des éléments qu’il contient pourra être considérée comme constitutive d’une contrefaçon et poursuivie conformément aux dispositions des articles L.335-2 et suivants du Code de la propriété intellectuelle. Les bases de données figurant sur le site sont protégées par les dispositions de la loi du 1er juillet 1998 transposant dans le Code de la propriété intellectuelle la directive européenne du 11 mars 1996 relative à la protection juridique des bases de données.' },
      ],
    },
  ],
};
