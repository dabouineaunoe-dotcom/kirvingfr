// Seite Kontakt (Deutsch)
import type fr from '../fr/contact';

const d: typeof fr = {
  crumb: 'Kontakt',
  metaTitle: 'Kontakt: Ihr PLM-, Anwendungs- oder KI-Projekt | Kirving',
  metaDescription: 'Beschreiben Sie Ihr Projekt in ein paar Zeilen. Antwort innerhalb von 24 Stunden aus dem Kirving-Team. Seyssinet-Pariset bei Grenoble und remote.',
  h1: 'Sagen Sie uns, was Sie *Zeit kostet.*',
  lead: 'Ein paar Zeilen genügen: die Situation, die vorhandenen Werkzeuge, das gewünschte Ergebnis. Innerhalb von 24 Stunden antwortet Ihnen jemand aus dem Team, der das Thema kennt. Unverbindlich.',
  form: {
    requiredNote: 'Alle Felder sind Pflichtfelder, sofern nicht anders angegeben.',
    name: 'Vollständiger Name',
    email: 'Geschäftliche E-Mail-Adresse',
    company: 'Unternehmen',
    optional: '(optional)',
    subject: 'Ihre Anfrage betrifft',
    // Die Schlüssel sind die technischen Werte des Feldes (Parameter ?sujet=): nicht übersetzen
    subjects: {
      plm: 'PLM und DMS',
      application: 'Fachanwendung',
      kad4all: 'KAD4ALL',
      cadrage: 'Scoping-Workshop',
      autre: 'Anderes Thema',
    },
    message: 'Ihre Anfrage in ein paar Zeilen',
    // Einwilligungssatz, um den Link zur Datenschutzerklärung herum geteilt
    consent: { before: 'Ich bin damit einverstanden, dass Kirving diese Angaben verarbeitet, um meine Anfrage zu beantworten. Siehe ', link: 'Datenschutzerklärung', after: '.' },
    submit: 'Nachricht senden',
    sent: 'Nachricht gesendet. Wir melden uns innerhalb von 24 Stunden.',
    errConsent: 'Bitte setzen Sie das Häkchen bei der Einwilligung, um Ihre Nachricht zu senden.',
    errFields: 'Bitte geben Sie Ihren Namen, eine gültige E-Mail-Adresse und Ihre Anfrage an.',
    // {mail} wird durch die Kontaktadresse ersetzt
    errSend: 'Die Nachricht konnte nicht gesendet werden. Versuchen Sie es erneut oder schreiben Sie uns an {mail}.',
    // Betreff der E-Mail; {subject} wird durch das gewählte Thema ersetzt
    mailSubject: 'Anfrage über kirving.fr: {subject}',
  },
  direct: {
    h2: 'Uns *direkt erreichen*',
    phone: 'Telefon',
    email: 'E-Mail',
    address: 'Adresse',
    map: 'Auf der Karte ansehen',
    booking: 'Termin vereinbaren',
    bookingLink: 'Gespräch mit einem Experten buchen',
    client: 'Bereits Kunde?',
    supportLink: 'Zum Support',
  },
};

export default d;
