// Home page (British English)
import type fr from '../fr/home';

const d: typeof fr = {
  metaTitle: 'Kirving | PLM, EDM and AI integrator for industry in Grenoble',
  metaDescription: 'Kirving integrates Visiativ PLM and EDM, builds your business applications and helps manufacturers adopt AI. In Grenoble since 2012.',
  schema: { priceRange: 'Price on request', catalog: 'Kirving services' },
  hero: {
    label: 'Digital engineering & AI',
    labelMore: ', Grenoble since 2012',
    h1: 'Digital tools|built for|*~your business.~*',
    lead: 'Kirving helps companies organise their technical data, build their business applications and automate tasks with AI.',
    primary: 'What we do',
    secondary: 'Talk about your project',
  },
  trust: 'They trust us',
  expertise: {
    label: 'What we do',
    h2: 'From technical data to *automation.*',
    // Followed by the list of departments concerned
    forWhom: 'For:',
  },
  layers: {
    label: 'One offer, three layers',
    h2: 'Data put in order, then *put to work.*',
    lead: 'Each layer builds on the one below. That is why we started with PLM: without reliable data, no application and no agent delivers on its promises.',
    // {n} est remplacé par le nombre
    more: '{n}+',
    stats: { founded: 'Kirving founded', projects: 'Projects delivered', clients: 'Customers supported', staff: 'Staff' },
    caption: 'Exploded view of our offer',
  },
  needs: {
    label: 'Where to start',
    h2: 'Start from your situation, *not from a catalogue.*',
    p: 'Seven situations we come across every week in manufacturing companies. Each has a precise answer, and we will tell you frankly if a simple configuration change is enough.',
    // q: the situation, quoted with its quotation marks; r: the answer. Order: PLM, KAD4ALL, applications
    items: [
      { q: '“Your teams spend fifteen minutes looking for a drawing”', r: 'A single source of truth for drawings, bills of materials and documents, with versions and access rights.' },
      { q: '“Production has to ask the design office for its drawings”', r: 'A web portal that gives the whole company access to SolidWorks files, with nothing to install.' },
      { q: '“Your systems don’t talk to each other, so data gets retyped”', r: 'Bespoke applications and gateways between your PLM, your ERP and your business tools.' },
      { q: '“You keep having to build bespoke features for your business”', r: 'Business applications built to last: a maintained core that evolves with your processes instead of piling up one-off developments.' },
      { q: '“Your tools only cover part of what you need”', r: 'We extend the software you already have with bespoke modules and gateways, without replacing it.' },
      { q: '“Years of customisations hold you back before every migration”', r: 'We review what exists, sort out what is worth carrying over and migrate in batches to your future tools.' },
      { q: '“You feel tied to a software vendor”', r: 'Documented architecture, data that stays yours and reversibility planned from the start: you stay in control.' },
    ],
  },
  kad: {
    h2: 'Find your|*CAD files.*',
    lead: 'With KAD4ALL, production, production engineering, purchasing and quality can find a SolidWorks drawing, part or assembly from their browser, without relying on the design office.',
    items: ['Search by reference, customer, material or dimensions', 'Nothing installed on workstations, no files moved', 'Online demo, available straight away'],
    discover: 'Discover KAD4ALL',
    tryDemo: 'Try the demo',
    alt: 'KAD4ALL search screen showing part thumbnails',
  },
  method: {
    label: 'Method',
    h2: 'A use case, a prototype, *then production.*',
    p: 'We do not start from a technology looking for a home. We start from a task that costs you time, and we prove the gain on your own data before going any further.',
    more: 'The method in detail and frequently asked questions',
  },
  testimonials: {
    label: 'Testimonials',
    h2: 'What *our customers say.*',
    p: 'Petzl, KUKA, Crouzet, Radiall, Raydiall, Everaxis and TESA trust us with their technical data.',
    link: 'See our customers.',
  },
  team: {
    alt: 'Six Kirving team members at the finish of the 2026 Ekiden de Grenoble',
    caption: 'Ekiden de Grenoble 2026',
    label: 'About Kirving',
    h2: 'A team in *Grenoble.*',
    lead: 'For fifteen years we have worked on manufacturers’ technical data. The people who scope your project are the ones who build it, and the ones you call back six months later.',
    items: [
      'Fifteen years in industrial environments: PLM, bills of materials, drawings, quality procedures.',
      'Projects sized to what you actually need, with no heavyweight project machinery.',
      'Support on hand before, during and after every deployment.',
    ],
    link: 'Meet the team',
  },
  news: {
    label: 'News',
    h2: 'News *from Kirving.*',
    p: 'PLM advice, what’s new and life in the team.',
    link: 'All the news.',
  },
};

export default d;
