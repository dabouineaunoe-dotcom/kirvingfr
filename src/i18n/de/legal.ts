// Seite Impressum (Deutsch)
// Blöcke: p = Absatz; lines = durch Umbruch getrennte Zeilen (strong = erste Zeile fett);
// parts = Absatz, um seine Links herum geteilt (a = Linktext); ul = Liste.
import type fr from '../fr/legal';

const d: typeof fr = {
  metaTitle: 'Impressum | Kirving',
  metaDescription: 'Impressum der Website kirving.fr: Herausgeber, Hosting-Anbieter, geistiges Eigentum und Schutz personenbezogener Daten.',
  h1: 'Rechtliche *Hinweise*',
  sections: [
    {
      h: 'Unternehmen',
      blocks: [
        { p: 'Diese Website ist Eigentum von:' },
        { strong: 'Société KIRVING', lines: ['CityParc de la Tuilerie, 38 C rue de la Tuilerie, 38170 Seyssinet-Pariset', 'Tel.: +33 (0)4 76 31 18 26'] },
        { lines: ['Société à responsabilité limitée (SARL, Gesellschaft mit beschränkter Haftung nach französischem Recht) mit einem Stammkapital von 10.000 €', 'SIREN: 752 478 560', 'SIRET: 752 478 560 00044', 'RCS Grenoble: 752 478 560', 'Umsatzsteuer-Identifikationsnummer: FR88 752 478 560', 'APE-/NAF-Code: 62.02A, Beratung für IT-Systeme und Software'] },
      ],
    },
    {
      h: 'Verantwortlich für die Veröffentlichung',
      blocks: [
        { p: 'Herr Loïc Meyer, KIRVING, CityParc de la Tuilerie, 38 C rue de la Tuilerie, 38170 Seyssinet-Pariset.' },
      ],
    },
    {
      h: 'Hosting',
      blocks: [
        { p: 'Die Website wird gehostet von: Neptune Internet Services, 2 rue de la Paix, 38000 Grenoble, France.' },
      ],
    },
    {
      h: 'Schutz personenbezogener Daten',
      blocks: [
        { p: 'Gemäß der Datenschutz-Grundverordnung (DSGVO) und dem französischen Datenschutzgesetz „Informatique et Libertés“ vom 6. Januar 1978 in seiner geänderten Fassung sind die auf dieser Website erhobenen personenbezogenen Daten ausschließlich für die Gesellschaft KIRVING bestimmt. Der Nutzer hat in Bezug auf die ihn betreffenden personenbezogenen Daten ein Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Widerspruch.' },
        { parts: ['Diese Rechte können ausgeübt werden bei: KIRVING, 38 rue de la Tuilerie, 38170 Seyssinet-Pariset, France, oder per E-Mail an ', { a: 'contact@kirving.fr', href: 'mailto:contact@kirving.fr' }, '. Siehe auch unsere ', { a: 'Datenschutzerklärung', href: '/politique-de-confidentialite/' }, '.'] },
      ],
    },
    {
      h: 'Geistiges Eigentum',
      blocks: [
        { p: 'Der gesamte Inhalt dieser Website (Aufbau, Texte, Logos, Bilder, Grafiken, Dokumente, Videos usw.) ist ausschließliches Eigentum der Gesellschaft KIRVING, sofern nicht anders angegeben. Jede vollständige oder teilweise Vervielfältigung, Darstellung, Änderung, Veröffentlichung oder Bearbeitung der Elemente der Website oder von Teilen davon, gleich mit welchem Mittel oder Verfahren, ist ohne vorherige schriftliche Genehmigung von KIRVING untersagt.' },
        { p: 'Jede nicht genehmigte Nutzung der Website oder eines ihrer Elemente kann als Verletzung von Schutzrechten gewertet und gemäß den Artikeln L.335-2 ff. des französischen Gesetzbuchs über das geistige Eigentum (Code de la propriété intellectuelle) verfolgt werden. Die auf der Website enthaltenen Datenbanken sind durch das Gesetz vom 1. Juli 1998 geschützt, das die europäische Richtlinie vom 11. März 1996 über den rechtlichen Schutz von Datenbanken in den Code de la propriété intellectuelle umsetzt.' },
      ],
    },
  ],
};

export default d;
