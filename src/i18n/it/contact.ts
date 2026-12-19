// Pagina Contatti (italiano)
import type fr from '../fr/contact';

const d: typeof fr = {
  crumb: 'Contatti',
  metaTitle: 'Contatti: parlare del vostro progetto PLM, app o IA | Kirving',
  metaDescription: 'Descrivete il vostro progetto in poche righe. Risposta entro 24 ore da un membro del team Kirving. Seyssinet-Pariset, vicino a Grenoble, e a distanza.',
  h1: 'Diteci che cosa vi fa perdere *tempo.*',
  lead: 'Bastano poche righe: la situazione, gli strumenti in uso, che cosa vorreste ottenere. Vi risponde entro 24 ore una persona del team che conosce l’argomento, senza impegno.',
  form: {
    requiredNote: 'Tutti i campi sono obbligatori, salvo diversa indicazione.',
    name: 'Nome e cognome',
    email: 'E-mail aziendale',
    company: 'Azienda',
    optional: '(facoltativo)',
    subject: 'La vostra richiesta riguarda',
    // Le chiavi sono i valori tecnici del campo (parametro ?sujet=): non tradurle
    subjects: {
      plm: 'PLM e GED',
      application: 'Applicazione aziendale',
      kad4all: 'KAD4ALL',
      cadrage: 'Un’analisi iniziale',
      autre: 'Altro argomento',
    },
    message: 'La vostra richiesta in poche righe',
    // Frase di consenso, divisa attorno al link all'informativa sulla privacy
    consent: { before: 'Acconsento al trattamento di questi dati da parte di Kirving per rispondere alla mia richiesta. Vedere l’', link: 'informativa sulla privacy', after: '.' },
    submit: 'Inviare il messaggio',
    sent: 'Messaggio inviato. Vi rispondiamo entro 24 ore.',
    errConsent: 'Spuntate la casella del consenso per inviare il messaggio.',
    errFields: 'Indicate il vostro nome, un’e-mail valida e la vostra richiesta.',
    // {mail} viene sostituito dall'indirizzo di contatto
    errSend: 'L’invio non è andato a buon fine. Riprovate, oppure scriveteci a {mail}.',
    // Oggetto dell'e-mail; {subject} viene sostituito dall'argomento scelto
    mailSubject: 'Richiesta da kirving.fr: {subject}',
  },
  direct: {
    h2: 'Contattarci *direttamente*',
    phone: 'Telefono',
    email: 'E-mail',
    address: 'Indirizzo',
    map: 'Vedere sulla mappa',
    booking: 'Fissare un appuntamento',
    bookingLink: 'Prenotare un colloquio con un esperto',
    client: 'Già clienti?',
    supportLink: 'Accedere all’assistenza',
  },
};

export default d;
