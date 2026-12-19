// About page (British English)
import type fr from '../fr/about';

const d: typeof fr = {
  crumb: 'About',
  metaTitle: 'About Kirving: fifteen years of industrial technical data',
  metaDescription: 'Kirving is a team of fourteen near Grenoble. PLM and EDM since 2012, business applications since 2021, artificial intelligence since 2023.',
  h1: 'Before we worked on AI, we spent fifteen years in *your data.*',
  lead: 'Kirving is a team of fourteen near Grenoble. We started with PLM and industrial design offices, then built business applications, then AI agents. That order explains everything we do today.',
  facts: [
    { k: 'Founded', v: '2012' },
    { k: 'Team', v: '14 people in France' },
    { k: 'Head office', v: 'Seyssinet-Pariset, Isère' },
  ],
  trades: {
    h2: 'Three trades, learned one *after the other.*',
    p: 'Our mission: to make digital tools simple, useful and quick for users to adopt.',
    items: [
      { t: 'PLM and technical data', d: 'Kirving began with PLM and document management for manufacturers: organising technical files, managing versions, structuring bills of materials, making sure a design office can find what it has produced. Unglamorous work, but demanding.' },
      { t: 'Business applications', d: 'Off-the-shelf tools never quite matched the way our customers were organised. So we built their applications: portals, tracking tools, approval interfaces. That taught us that a tool nobody opens is worth nothing.' },
      { t: 'AI agents and training', d: 'Then AI arrived, and with it a simple observation: without reliable data, no model delivers on its promises. And data is our home ground. So we build agents and automations, and we train teams to use them.' },
    ],
  },
  photos: {
    rafting: 'The Kirving team rafting at Kirving Day 2023',
    ekiden: 'Six team members at the 2026 Ekiden de Grenoble',
    glacier: 'The Mer de Glace in Chamonix, at Kirving Day 2026',
  },
  history: {
    h2: 'Our *story*',
    quote: '“Because every project is a human adventure, every solution has to live up to it.”',
    news: 'Follow life in the team in our news',
    items: [
      { y: '2012', t: 'The company is founded', d: 'Kirving is set up, with expertise dedicated to integrating and deploying PLM solutions for manufacturers.' },
      { y: '2018', t: 'Syspo’s customers join us', d: 'Taking over the customer base of the company Syspo broadens our portfolio of customers and skills.' },
      { y: '2021', t: 'Application development team', d: 'A team dedicated to bespoke applications opens, to meet the need to digitalise business processes.' },
      { y: '2023', t: 'Artificial intelligence team', d: 'An AI offer to help companies automate and make use of their data.' },
      { y: '2025', t: 'New head office in Seyssinet-Pariset', d: 'We move to CityParc de la Tuilerie to support the growth of the team.' },
      { y: '2026', t: 'Acquisition of Arcos Technologies', d: 'The teams and customers of Arcos Technologies join us, strengthening our position in engineering.' },
    ],
  },
  dna: {
    h2: 'Our DNA, *our commitments*',
    p: 'The people who scope your project are the ones who build it, and the ones you call back six months later.',
    items: [
      { t: 'Expertise', d: 'Nearly fifteen years’ experience in complex industrial and manufacturing environments.' },
      { t: 'Closeness', d: 'A personal approach, with teams on hand before, during and after every project.' },
      { t: 'Honesty', d: 'Lasting relationships, based on what you really need, with no heavyweight project machinery.' },
      { t: 'Made to measure', d: 'Every company has its own constraints and processes. We integrate, we do not replace.' },
    ],
  },
  trust: {
    h2: 'They *trust us*',
    link: 'Read our customers’ case studies.',
  },
  cta: {
    title: 'Let’s build your next *project.*',
    text: 'Looking to modernise your tools, get more from your data or build a business application? Let’s talk.',
  },
};

export default d;
