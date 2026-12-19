// Pagina Informativa sulla privacy (italiano)
// Blocchi: p = paragrafo; lines = righe separate da un a capo (strong = prima riga in grassetto);
// parts = paragrafo diviso attorno ai suoi link (a = testo del link); ul = elenco.
import type fr from '../fr/privacy';

const d: typeof fr = {
  metaTitle: 'Informativa sulla privacy | Kirving',
  metaDescription: 'Come Kirving raccoglie, utilizza e protegge i dati personali degli utenti del suo sito, in conformità al GDPR.',
  h1: 'Informativa sulla *privacy*',
  sections: [
    {
      h: 'Protezione dei dati personali',
      blocks: [
        { p: 'La società KIRVING attribuisce particolare importanza alla protezione dei dati personali e al rispetto della vita privata degli utenti del suo sito Internet.' },
        { p: 'La presente informativa sulla privacy ha lo scopo di informare gli utenti del sito sul modo in cui i loro dati personali possono essere raccolti, utilizzati e protetti, in conformità al Regolamento generale sulla protezione dei dati (GDPR) e alla legge francese «Informatique et Libertés» (informatica e libertà) del 6 gennaio 1978 e successive modifiche.' },
      ],
    },
    {
      h: 'Titolare del trattamento',
      blocks: [
        { parts: ['I dati personali raccolti su questo sito sono trattati da: KIRVING, 38 rue de la Tuilerie, 38170 Seyssinet-Pariset, France. SIREN: 752 478 560. E-mail: ', { a: 'contact@kirving.fr', href: 'mailto:contact@kirving.fr' }, '.'] },
      ],
    },
    {
      h: 'Dati raccolti',
      blocks: [
        { p: 'Nell’ambito dell’utilizzo del sito, KIRVING può raccogliere i seguenti dati:' },
        { ul: ['Nome e cognome', 'Indirizzo e-mail', 'Numero di telefono', 'Nome dell’azienda', 'Indirizzo IP', 'Dati di navigazione e statistiche di consultazione'] },
        { p: 'Questi dati sono raccolti solo quando l’utente li trasmette volontariamente, in particolare tramite i moduli di contatto.' },
      ],
    },
    {
      h: 'Finalità del trattamento',
      blocks: [
        { p: 'I dati raccolti sono utilizzati per:' },
        { ul: ['Rispondere alle richieste inviate tramite il modulo di contatto', 'Dare seguito agli scambi commerciali o tecnici', 'Migliorare il funzionamento e la sicurezza del sito', 'Produrre statistiche di frequentazione anonimizzate', 'Prevenire i tentativi di frode o di intrusione'] },
        { p: 'I dati non sono né rivenduti né ceduti a terzi.' },
      ],
    },
    {
      h: 'Periodo di conservazione',
      blocks: [
        { p: 'I dati personali sono conservati solo per il tempo necessario alle finalità per le quali sono stati raccolti. I dati provenienti dai moduli di contatto sono conservati per un massimo di 3 anni dopo l’ultimo scambio.' },
      ],
    },
    {
      h: 'Diritti degli utenti',
      blocks: [
        { p: 'In conformità al GDPR e alla legge «Informatique et Libertés», l’utente dispone dei seguenti diritti:' },
        { ul: ['Diritto di accesso', 'Diritto di rettifica', 'Diritto alla cancellazione', 'Diritto di opposizione', 'Diritto di limitazione del trattamento', 'Diritto alla portabilità dei dati'] },
        { parts: ['Questi diritti possono essere esercitati in qualsiasi momento inviando una richiesta a KIRVING, 38 rue de la Tuilerie, 38170 Seyssinet-Pariset, oppure via e-mail all’indirizzo ', { a: 'contact@kirving.fr', href: 'mailto:contact@kirving.fr' }, '. L’utente può inoltre presentare un reclamo alla ', { a: 'CNIL', href: 'https://www.cnil.fr/' }, ', l’autorità francese per la protezione dei dati.'] },
      ],
    },
    {
      h: 'Cookie',
      blocks: [
        { p: 'Per garantire una navigazione il più possibile scorrevole, questo sito non utilizza cookie di misurazione del pubblico né cookie pubblicitari. Non è quindi necessario alcun banner di consenso.' },
      ],
    },
    {
      h: 'Sicurezza',
      blocks: [
        { p: 'KIRVING adotta le misure tecniche e organizzative adeguate per garantire la sicurezza e la riservatezza dei dati personali e per impedirne la perdita, l’alterazione o l’accesso non autorizzato.' },
      ],
    },
    {
      h: 'Modifica dell’informativa sulla privacy',
      blocks: [
        { p: 'KIRVING si riserva il diritto di modificare la presente informativa sulla privacy in qualsiasi momento, per garantirne la conformità alla legislazione vigente.' },
      ],
    },
  ],
};

export default d;
