// Privacy policy page (British English)
// Blocks: p = paragraph; lines = lines separated by a break (strong = first line in bold);
// parts = paragraph split around its links (a = link label); ul = list.
import type fr from '../fr/privacy';

const d: typeof fr = {
  metaTitle: 'Privacy policy | Kirving',
  metaDescription: 'How Kirving collects, uses and protects the personal data of visitors to its website, in accordance with the GDPR.',
  h1: 'Privacy *policy*',
  sections: [
    {
      h: 'Personal data protection',
      blocks: [
        { p: 'KIRVING attaches particular importance to the protection of personal data and to respecting the privacy of the users of its website.' },
        { p: 'The purpose of this privacy policy is to inform users of the website about how their personal data may be collected, used and protected in accordance with the General Data Protection Regulation (GDPR) and the amended French Data Protection Act of 6 January 1978 (loi Informatique et Libertés).' },
      ],
    },
    {
      h: 'Data controller',
      blocks: [
        { parts: ['The personal data collected on this website is processed by: KIRVING, 38 rue de la Tuilerie, 38170 Seyssinet-Pariset, France. SIREN: 752 478 560. Email: ', { a: 'contact@kirving.fr', href: 'mailto:contact@kirving.fr' }, '.'] },
      ],
    },
    {
      h: 'Data collected',
      blocks: [
        { p: 'In connection with the use of the website, KIRVING may collect the following data:' },
        { ul: ['Surname and first name', 'Email address', 'Telephone number', 'Company name', 'IP address', 'Browsing data and visit statistics'] },
        { p: 'This data is collected only when the user provides it voluntarily, in particular through the contact forms.' },
      ],
    },
    {
      h: 'Purposes of processing',
      blocks: [
        { p: 'The data collected is used to:' },
        { ul: ['Reply to enquiries sent through the contact form', 'Follow up commercial or technical exchanges', 'Improve the operation and security of the website', 'Produce anonymised traffic statistics', 'Prevent attempted fraud or intrusion'] },
        { p: 'The data is neither resold nor transferred to third parties.' },
      ],
    },
    {
      h: 'Retention period',
      blocks: [
        { p: 'Personal data is kept only for as long as is necessary for the purposes for which it was collected. Data from the contact forms is kept for a maximum of 3 years after the last exchange.' },
      ],
    },
    {
      h: 'Users’ rights',
      blocks: [
        { p: 'In accordance with the GDPR and the French Data Protection Act (loi Informatique et Libertés), users have the following rights:' },
        { ul: ['Right of access', 'Right to rectification', 'Right to erasure', 'Right to object', 'Right to restriction of processing', 'Right to data portability'] },
        { parts: ['These rights may be exercised at any time by sending a request to KIRVING, 38 rue de la Tuilerie, 38170 Seyssinet-Pariset, or by email at ', { a: 'contact@kirving.fr', href: 'mailto:contact@kirving.fr' }, '. Users may also lodge a complaint with the ', { a: 'CNIL', href: 'https://www.cnil.fr/' }, '.'] },
      ],
    },
    {
      h: 'Cookies',
      blocks: [
        { p: 'To keep browsing as smooth as possible, this website uses neither audience measurement cookies nor advertising cookies. No consent banner is therefore required.' },
      ],
    },
    {
      h: 'Security',
      blocks: [
        { p: 'KIRVING implements appropriate technical and organisational measures to ensure the security and confidentiality of personal data and to prevent its loss, alteration or unauthorised access.' },
      ],
    },
    {
      h: 'Changes to the privacy policy',
      blocks: [
        { p: 'KIRVING reserves the right to amend this privacy policy at any time in order to ensure that it complies with the legislation in force.' },
      ],
    },
  ],
};

export default d;
