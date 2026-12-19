// Pagina Note legali (italiano)
// Blocchi: p = paragrafo; lines = righe separate da un a capo (strong = prima riga in grassetto);
// parts = paragrafo diviso attorno ai suoi link (a = testo del link); ul = elenco.
import type fr from '../fr/legal';

const d: typeof fr = {
  metaTitle: 'Note legali | Kirving',
  metaDescription: 'Note legali del sito kirving.fr: editore, hosting, proprietà intellettuale e protezione dei dati personali.',
  h1: 'Note *legali*',
  sections: [
    {
      h: 'Società',
      blocks: [
        { p: 'Il presente sito è di proprietà di:' },
        { strong: 'Società KIRVING', lines: ['CityParc de la Tuilerie, 38 C rue de la Tuilerie, 38170 Seyssinet-Pariset', 'Tel.: +33 (0)4 76 31 18 26'] },
        { lines: ['Società a responsabilità limitata (SARL) con capitale di 10.000 €', 'SIREN: 752 478 560', 'SIRET: 752 478 560 00044', 'RCS Grenoble: 752 478 560', 'Partita IVA intracomunitaria: FR88 752 478 560', 'Codice APE / NAF: 62.02A, Consulenza in sistemi e software informatici'] },
      ],
    },
    {
      h: 'Responsabile della pubblicazione',
      blocks: [
        { p: 'Sig. Loïc Meyer, società KIRVING, CityParc de la Tuilerie, 38 C rue de la Tuilerie, 38170 Seyssinet-Pariset.' },
      ],
    },
    {
      h: 'Hosting',
      blocks: [
        { p: 'Il sito è ospitato da: Neptune Internet Services, 2 rue de la Paix, 38000 Grenoble, France.' },
      ],
    },
    {
      h: 'Protezione dei dati personali',
      blocks: [
        { p: 'In conformità alle disposizioni del Regolamento generale sulla protezione dei dati (GDPR) e della legge francese «Informatique et Libertés» (informatica e libertà) del 6 gennaio 1978 e successive modifiche, i dati personali raccolti su questo sito sono destinati esclusivamente alla società KIRVING. L’utente dispone di un diritto di accesso, rettifica, cancellazione, limitazione e opposizione riguardo ai dati personali che lo riguardano.' },
        { parts: ['Questi diritti possono essere esercitati contattando: KIRVING, 38 rue de la Tuilerie, 38170 Seyssinet-Pariset, France, oppure via e-mail all’indirizzo ', { a: 'contact@kirving.fr', href: 'mailto:contact@kirving.fr' }, '. Si veda anche la nostra ', { a: 'informativa sulla privacy', href: '/politique-de-confidentialite/' }, '.'] },
      ],
    },
    {
      h: 'Proprietà intellettuale',
      blocks: [
        { p: 'L’intero contenuto del presente sito (struttura, testi, loghi, immagini, grafica, documenti, video, ecc.) è di proprietà esclusiva della società KIRVING, salvo diversa indicazione. Qualsiasi riproduzione, rappresentazione, modifica, pubblicazione o adattamento, totale o parziale, di tutti o di parte degli elementi del sito, con qualunque mezzo o procedimento, è vietata senza la previa autorizzazione scritta di KIRVING.' },
        { p: 'Qualsiasi utilizzo non autorizzato del sito o di uno qualunque degli elementi in esso contenuti potrà essere considerato contraffazione e perseguito in conformità alle disposizioni degli articoli L.335-2 e seguenti del Code de la propriété intellectuelle (codice francese della proprietà intellettuale). Le banche dati presenti sul sito sono protette dalle disposizioni della legge francese del 1º luglio 1998, che recepisce nel Code de la propriété intellectuelle la direttiva europea dell’11 marzo 1996 relativa alla tutela giuridica delle banche di dati.' },
      ],
    },
  ],
};

export default d;
