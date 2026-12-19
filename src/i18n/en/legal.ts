// Legal notice page (British English)
// Blocks: p = paragraph; lines = lines separated by a break (strong = first line in bold);
// parts = paragraph split around its links (a = link label); ul = list.
import type fr from '../fr/legal';

const d: typeof fr = {
  metaTitle: 'Legal notice | Kirving',
  metaDescription: 'Legal notice for the kirving.fr website: publisher, hosting provider, intellectual property and personal data protection.',
  h1: 'Legal *notice*',
  sections: [
    {
      h: 'Company',
      blocks: [
        { p: 'This website is the property of:' },
        { strong: 'Société KIRVING', lines: ['CityParc de la Tuilerie, 38 C rue de la Tuilerie, 38170 Seyssinet-Pariset', 'Tel.: +33 (0)4 76 31 18 26'] },
        { lines: ['Société à responsabilité limitée (SARL, French private limited company) with share capital of €10,000', 'SIREN: 752 478 560', 'SIRET: 752 478 560 00044', 'RCS Grenoble: 752 478 560', 'Intra-Community VAT no.: FR88 752 478 560', 'APE / NAF code: 62.02A, Computer consultancy activities'] },
      ],
    },
    {
      h: 'Publication director',
      blocks: [
        { p: 'Mr Loïc Meyer, KIRVING, CityParc de la Tuilerie, 38 C rue de la Tuilerie, 38170 Seyssinet-Pariset.' },
      ],
    },
    {
      h: 'Hosting',
      blocks: [
        { p: 'The website is hosted by: Neptune Internet Services, 2 rue de la Paix, 38000 Grenoble, France.' },
      ],
    },
    {
      h: 'Personal data protection',
      blocks: [
        { p: 'In accordance with the General Data Protection Regulation (GDPR) and the amended French Data Protection Act of 6 January 1978 (loi Informatique et Libertés), the personal data collected on this website is intended exclusively for KIRVING. Users have the right to access, rectify, erase, restrict and object to the processing of personal data concerning them.' },
        { parts: ['These rights may be exercised by contacting: KIRVING, 38 rue de la Tuilerie, 38170 Seyssinet-Pariset, France, or by email at ', { a: 'contact@kirving.fr', href: 'mailto:contact@kirving.fr' }, '. See also our ', { a: 'privacy policy', href: '/politique-de-confidentialite/' }, '.'] },
      ],
    },
    {
      h: 'Intellectual property',
      blocks: [
        { p: 'All content on this website (structure, text, logos, images, graphics, documents, videos, etc.) is the exclusive property of KIRVING, unless otherwise stated. Any reproduction, representation, modification, publication or adaptation, in whole or in part, of all or any of the elements of the website, by any means or process whatsoever, is prohibited without the prior written consent of KIRVING.' },
        { p: 'Any unauthorised use of the website or of any of the elements it contains may be regarded as an infringement and prosecuted in accordance with Articles L.335-2 et seq. of the French Intellectual Property Code (Code de la propriété intellectuelle). The databases on the website are protected by the provisions of the French Act of 1 July 1998 transposing into the Intellectual Property Code the European Directive of 11 March 1996 on the legal protection of databases.' },
      ],
    },
  ],
};

export default d;
