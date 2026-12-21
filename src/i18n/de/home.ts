// Startseite (Deutsch)
import type fr from '../fr/home';

const d: typeof fr = {
  metaTitle: 'Kirving | PLM-, DMS- und KI-Integrator für die Industrie',
  metaDescription: 'Kirving integriert Visiativ PLM und Dokumentenmanagement, entwickelt Fachanwendungen und begleitet Industrieunternehmen bei KI. In Grenoble, seit 2012.',
  schema: { priceRange: 'Auf Anfrage', catalog: 'Angebot von Kirving' },
  hero: {
    label: 'Digital Engineering & KI',
    labelMore: ', Grenoble, seit 2012',
    h1: 'Digitale Lösungen|für Ihr|*~Kerngeschäft.~*',
    lead: 'Kirving hilft Unternehmen, ihre technischen Daten zu ordnen, eigene Fachanwendungen zu entwickeln und Aufgaben mit KI zu automatisieren.',
    primary: 'Unsere Leistungen',
    secondary: 'Über Ihr Projekt sprechen',
  },
  trust: 'Sie vertrauen uns',
  expertise: {
    label: 'Unsere Leistungen',
    h2: 'Von technischen Daten zur *Automatisierung.*',
    // Danach folgt die Liste der betroffenen Bereiche
    forWhom: 'Für:',
  },
  layers: {
    label: 'Ein Angebot, drei Ebenen',
    h2: 'Erst Ordnung in den Daten, *dann Nutzen daraus.*',
    lead: 'Jede Ebene baut auf der vorigen auf. Deshalb haben wir mit dem PLM angefangen: Ohne verlässliche Daten hält keine Anwendung und kein Agent, was er verspricht.',
    // {n} est remplacé par le nombre
    more: 'über {n}',
    stats: { founded: 'Gründung von Kirving', projects: 'Umgesetzte Projekte', clients: 'Betreute Kunden', staff: 'Mitarbeitende' },
    caption: 'Explosionsdarstellung des Angebots',
  },
  needs: {
    label: 'Wo anfangen',
    h2: 'Gehen Sie von Ihrer Lage aus, *nicht vom Katalog.*',
    p: 'Sieben Situationen, die uns in Industrieunternehmen jede Woche begegnen. Für jede gibt es eine klare Antwort. Und wir sagen Ihnen offen, wenn eine einfache Einstellung genügt.',
    // q: die Situation, mit Anführungszeichen zitiert; r: die Antwort. Reihenfolge: PLM, KAD4ALL, Anwendungen
    items: [
      { q: '„Ihre Teams suchen eine Viertelstunde nach einer Zeichnung“', r: 'Eine zentrale Datenbasis für Zeichnungen, Stücklisten und Dokumente, mit Versionen und Rechten.' },
      { q: '„Die Fertigung fragt ihre Zeichnungen im Konstruktionsbüro an“', r: 'Ein Webportal, das dem ganzen Unternehmen Zugriff auf die SolidWorks-Dateien gibt, ohne Installation.' },
      { q: '„Ihre Programme sprechen nicht miteinander, alles wird doppelt erfasst“', r: 'Anwendungen und Schnittstellen nach Maß zwischen PLM, ERP und Ihren Fachsystemen.' },
      { q: '„Sie müssen ständig Sonderfunktionen für Ihr Geschäft entwickeln“', r: 'Fachanwendungen, die auf Dauer angelegt sind: eine gepflegte Basis, die mit Ihren Prozessen wächst, statt Einzelentwicklungen anzuhäufen.' },
      { q: '„Ihre Werkzeuge decken nur einen Teil Ihres Bedarfs ab“', r: 'Wir ergänzen Ihre vorhandene Software um Module und Schnittstellen nach Maß, ohne sie zu ersetzen.' },
      { q: '„Ihre gewachsenen Anpassungen lähmen jede Migration“', r: 'Wir analysieren den Bestand, wählen aus, was übernommen werden soll, und migrieren schrittweise in Ihre künftigen Werkzeuge.' },
      { q: '„Sie fühlen sich von einem Softwarehersteller abhängig“', r: 'Dokumentierte Architektur, Daten, die Ihre bleiben, und eine vorgesehene Rückführbarkeit: Sie behalten die Kontrolle.' },
    ],
  },
  kad: {
    h2: 'Finden Sie Ihre|*CAD-Dateien.*',
    lead: 'Mit KAD4ALL finden Fertigung, Arbeitsvorbereitung, Einkauf und Qualität eine SolidWorks-Zeichnung, ein Teil oder eine Baugruppe direkt im Browser, ohne das Konstruktionsbüro zu bemühen.',
    items: ['Suche nach Artikelnummer, Kunde, Werkstoff oder Abmessungen', 'Keine Installation am Arbeitsplatz, keine verschobenen Dateien', 'Online-Demo, sofort zugänglich'],
    discover: 'KAD4ALL entdecken',
    tryDemo: 'Demo ausprobieren',
    alt: 'Suchansicht von KAD4ALL mit Vorschaubildern von Teilen',
  },
  method: {
    label: 'Vorgehen',
    h2: 'Ein Anwendungsfall, ein Prototyp, *dann der Betrieb.*',
    p: 'Wir suchen keinen Einsatzort für eine Technologie. Wir beginnen bei einer Aufgabe, die Sie Zeit kostet, und belegen den Nutzen an Ihren Daten, bevor es weitergeht.',
    more: 'Das Vorgehen im Detail und häufige Fragen',
  },
  testimonials: {
    label: 'Kundenstimmen',
    h2: 'Das sagen *unsere Kunden.*',
    p: 'Petzl, KUKA, Crouzet, Radiall, Raydiall, Everaxis und TESA vertrauen uns ihre technischen Daten an.',
    link: 'Zu den Referenzen.',
  },
  team: {
    alt: 'Sechs Mitarbeitende von Kirving im Ziel des Ekiden de Grenoble 2026',
    caption: 'Ekiden de Grenoble 2026',
    label: 'Über Kirving',
    h2: 'Ein Team in *Grenoble.*',
    lead: 'Seit fünfzehn Jahren arbeiten wir mit den technischen Daten von Industrieunternehmen. Wer Ihr Projekt mit Ihnen klärt, setzt es auch um. Und ist sechs Monate später noch Ihr Ansprechpartner.',
    items: [
      'Fünfzehn Jahre im industriellen Umfeld: PLM, Stücklisten, Zeichnungen, Qualitätsverfahren.',
      'Projekte, die zu Ihrem tatsächlichen Bedarf passen, ohne aufgeblähte Projektorganisation.',
      'Support vor, während und nach jeder Einführung.',
    ],
    link: 'Das Team kennenlernen',
  },
  news: {
    label: 'Aktuelles',
    h2: 'Neues *von Kirving.*',
    p: 'PLM-Tipps, Neuheiten und Einblicke ins Team.',
    link: 'Alle Neuigkeiten.',
  },
};

export default d;
