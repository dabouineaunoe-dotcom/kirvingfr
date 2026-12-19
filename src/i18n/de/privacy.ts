// Seite Datenschutzerklärung (Deutsch)
// Blöcke: p = Absatz; lines = durch Umbruch getrennte Zeilen (strong = erste Zeile fett);
// parts = Absatz, um seine Links herum geteilt (a = Linktext); ul = Liste.
import type fr from '../fr/privacy';

const d: typeof fr = {
  metaTitle: 'Datenschutzerklärung | Kirving',
  metaDescription: 'Wie Kirving die personenbezogenen Daten der Nutzer seiner Website gemäß DSGVO erhebt, verwendet und schützt.',
  h1: 'Erklärung zum *Datenschutz*',
  sections: [
    {
      h: 'Schutz personenbezogener Daten',
      blocks: [
        { p: 'Die Gesellschaft KIRVING legt besonderen Wert auf den Schutz personenbezogener Daten und auf die Achtung der Privatsphäre der Nutzer ihrer Website.' },
        { p: 'Diese Datenschutzerklärung informiert die Nutzer der Website darüber, wie ihre personenbezogenen Daten gemäß der Datenschutz-Grundverordnung (DSGVO) und dem französischen Datenschutzgesetz „Informatique et Libertés“ vom 6. Januar 1978 in seiner geänderten Fassung erhoben, verwendet und geschützt werden können.' },
      ],
    },
    {
      h: 'Verantwortlicher',
      blocks: [
        { parts: ['Die auf dieser Website erhobenen personenbezogenen Daten werden verarbeitet von: KIRVING, 38 rue de la Tuilerie, 38170 Seyssinet-Pariset, France. SIREN: 752 478 560. E-Mail: ', { a: 'contact@kirving.fr', href: 'mailto:contact@kirving.fr' }, '.'] },
      ],
    },
    {
      h: 'Erhobene Daten',
      blocks: [
        { p: 'Im Rahmen der Nutzung der Website kann KIRVING folgende Daten erheben:' },
        { ul: ['Vor- und Nachname', 'E-Mail-Adresse', 'Telefonnummer', 'Name des Unternehmens', 'IP-Adresse', 'Navigationsdaten und Zugriffsstatistiken'] },
        { p: 'Diese Daten werden nur erhoben, wenn der Nutzer sie freiwillig übermittelt, insbesondere über die Kontaktformulare.' },
      ],
    },
    {
      h: 'Zwecke der Verarbeitung',
      blocks: [
        { p: 'Die erhobenen Daten werden verwendet, um:' },
        { ul: ['Anfragen zu beantworten, die über das Kontaktformular gesendet werden', 'den geschäftlichen oder technischen Austausch weiterzuverfolgen', 'den Betrieb und die Sicherheit der Website zu verbessern', 'anonymisierte Besuchsstatistiken zu erstellen', 'Betrugs- oder Eindringversuche zu verhindern'] },
        { p: 'Die Daten werden weder weiterverkauft noch an Dritte weitergegeben.' },
      ],
    },
    {
      h: 'Speicherdauer',
      blocks: [
        { p: 'Personenbezogene Daten werden nur so lange gespeichert, wie es für die Zwecke erforderlich ist, für die sie erhoben wurden. Daten aus den Kontaktformularen werden höchstens 3 Jahre nach dem letzten Kontakt gespeichert.' },
      ],
    },
    {
      h: 'Rechte der Nutzer',
      blocks: [
        { p: 'Gemäß der DSGVO und dem Gesetz „Informatique et Libertés“ hat der Nutzer folgende Rechte:' },
        { ul: ['Recht auf Auskunft', 'Recht auf Berichtigung', 'Recht auf Löschung', 'Widerspruchsrecht', 'Recht auf Einschränkung der Verarbeitung', 'Recht auf Datenübertragbarkeit'] },
        { parts: ['Diese Rechte können jederzeit durch eine Anfrage an KIRVING, 38 rue de la Tuilerie, 38170 Seyssinet-Pariset, oder per E-Mail an ', { a: 'contact@kirving.fr', href: 'mailto:contact@kirving.fr' }, ' ausgeübt werden. Der Nutzer kann außerdem Beschwerde bei der französischen Datenschutzbehörde ', { a: 'CNIL', href: 'https://www.cnil.fr/' }, ' einlegen.'] },
      ],
    },
    {
      h: 'Cookies',
      blocks: [
        { p: 'Damit Sie die Website möglichst reibungslos nutzen können, verwendet sie weder Cookies zur Reichweitenmessung noch Werbe-Cookies. Ein Einwilligungsbanner ist daher nicht erforderlich.' },
      ],
    },
    {
      h: 'Sicherheit',
      blocks: [
        { p: 'KIRVING trifft geeignete technische und organisatorische Maßnahmen, um die Sicherheit und Vertraulichkeit personenbezogener Daten zu gewährleisten und deren Verlust, Veränderung oder unbefugten Zugriff zu verhindern.' },
      ],
    },
    {
      h: 'Änderung der Datenschutzerklärung',
      blocks: [
        { p: 'KIRVING behält sich das Recht vor, diese Datenschutzerklärung jederzeit zu ändern, um ihre Übereinstimmung mit den geltenden Rechtsvorschriften sicherzustellen.' },
      ],
    },
  ],
};

export default d;
