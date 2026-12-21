// Home page (italiano)
import type fr from '../fr/home';

const d: typeof fr = {
  metaTitle: 'Kirving | Integratore PLM, GED e IA per l’industria a Grenoble',
  metaDescription: 'Kirving integra Visiativ PLM e la GED, sviluppa le vostre applicazioni aziendali e affianca le imprese industriali nell’IA. A Grenoble, dal 2012.',
  schema: { priceRange: 'Su preventivo', catalog: 'Offerta Kirving' },
  hero: {
    label: 'Ingegneria digitale & IA',
    labelMore: ', a Grenoble dal 2012',
    h1: 'Il digitale|al servizio dei|*~vostri mestieri.~*',
    lead: 'Kirving aiuta le imprese a organizzare i dati tecnici, a sviluppare le proprie applicazioni aziendali e ad automatizzare le attività con l’IA.',
    primary: 'Le nostre competenze',
    secondary: 'Parlare del vostro progetto',
  },
  trust: 'Si affidano a noi',
  expertise: {
    label: 'Le nostre competenze',
    h2: 'Dal dato tecnico *all’automazione.*',
    // Seguito dall'elenco dei reparti interessati
    forWhom: 'Per:',
  },
  layers: {
    label: 'Un’offerta, tre livelli',
    h2: 'Dati in ordine, poi *messi al lavoro.*',
    lead: 'Ogni livello poggia sul precedente. Per questo abbiamo cominciato dal PLM: senza dati affidabili, nessuna applicazione e nessun agente mantiene le promesse.',
    // {n} est remplacé par le nombre
    more: 'oltre {n}',
    stats: { founded: 'Nascita di Kirving', projects: 'Progetti realizzati', clients: 'Clienti seguiti', staff: 'Collaboratori' },
    caption: 'Vista esplosa dell’offerta',
  },
  needs: {
    label: 'Da dove cominciare',
    h2: 'Partite dalla vostra situazione, *non da un catalogo.*',
    p: 'Sette situazioni che incontriamo ogni settimana nelle imprese industriali. Ciascuna ha una risposta precisa, e vi diremo con franchezza se basta una semplice configurazione.',
    // q: la situazione, citata con le sue virgolette; r: la risposta. Ordine: PLM, KAD4ALL, applicazioni
    items: [
      { q: '«I vostri team cercano un disegno per un quarto d’ora»', r: 'Un archivio unico per disegni, distinte base e documenti, con versioni e diritti di accesso.' },
      { q: '«La produzione chiede i disegni all’ufficio tecnico»', r: 'Un portale web che apre i file SolidWorks a tutta l’azienda, senza installare nulla.' },
      { q: '«I vostri software non si parlano, i dati si reinseriscono a mano»', r: 'Applicazioni e collegamenti su misura tra il PLM, l’ERP e i vostri strumenti di lavoro.' },
      { q: '«Dovete sviluppare di continuo funzioni su misura per il vostro lavoro»', r: 'Applicazioni aziendali pensate per durare: una base mantenuta, che evolve con i vostri processi invece di accumulare sviluppi.' },
      { q: '«I vostri strumenti coprono solo una parte delle esigenze»', r: 'Completiamo i software che avete già con moduli e collegamenti su misura, senza sostituirli.' },
      { q: '«Lo storico di personalizzazioni vi blocca a ogni migrazione»', r: 'Analizziamo l’esistente, scegliamo ciò che merita di essere ripreso e migriamo a lotti verso i vostri futuri strumenti.' },
      { q: '«Vi sentite dipendenti da un produttore di software»', r: 'Architettura documentata, dati che restano vostri e reversibilità prevista: il controllo rimane a voi.' },
    ],
  },
  kad: {
    h2: 'Ritrovate i vostri|*file CAD.*',
    lead: 'Con KAD4ALL produzione, industrializzazione, acquisti e qualità ritrovano un disegno, un pezzo o un assieme SolidWorks dal browser, senza dipendere dall’ufficio tecnico.',
    items: ['Ricerca per codice, cliente, materiale o dimensioni', 'Nessuna installazione sulle postazioni, nessun file spostato', 'Demo online, ad accesso immediato'],
    discover: 'Scoprire KAD4ALL',
    tryDemo: 'Provare la demo',
    alt: 'Schermata di ricerca di KAD4ALL con miniature di pezzi',
  },
  method: {
    label: 'Metodo',
    h2: 'Un caso d’uso, un prototipo, *poi la produzione.*',
    p: 'Non partiamo da una tecnologia da piazzare. Partiamo da un’attività che vi costa tempo e dimostriamo il vantaggio sui vostri dati prima di andare oltre.',
    more: 'Il metodo in dettaglio e le domande frequenti',
  },
  testimonials: {
    label: 'Testimonianze',
    h2: 'Che cosa dicono *i nostri clienti.*',
    p: 'Petzl, KUKA, Crouzet, Radiall, Raydiall, Everaxis e TESA ci affidano i loro dati tecnici.',
    link: 'Vedere le referenze.',
  },
  team: {
    alt: 'Sei collaboratori di Kirving all’arrivo dell’Ekiden de Grenoble 2026',
    caption: 'Ekiden de Grenoble 2026',
    label: 'Chi è Kirving',
    h2: 'Un team a *Grenoble.*',
    lead: 'Da quindici anni lavoriamo sui dati tecnici delle imprese industriali. Chi imposta il vostro progetto è anche chi lo realizza, e chi richiamate sei mesi dopo.',
    items: [
      'Quindici anni negli ambienti industriali: PLM, distinte base, disegni, procedure di qualità.',
      'Progetti dimensionati sulle vostre esigenze reali, senza sovrastrutture.',
      'Un’assistenza disponibile prima, durante e dopo ogni messa in produzione.',
    ],
    link: 'Conoscere il team',
  },
  news: {
    label: 'Notizie',
    h2: 'Novità *da Kirving.*',
    p: 'Consigli sul PLM, novità e vita del team.',
    link: 'Tutte le notizie.',
  },
};

export default d;
