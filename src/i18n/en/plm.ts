// PLM and EDM integration page (British English)
import type fr from '../fr/plm';

const d: typeof fr = {
  crumb: 'PLM and EDM integration',
  metaTitle: 'PLM and EDM integrator, Visiativ PLM (Audros) | Kirving',
  metaDescription: 'Kirving integrates Visiativ PLM (formerly Audros) and EDM: audit, deployment, CAD migration, ERP connectors, training and support. Vendor partner.',
  schemaName: 'PLM and EDM integration (Visiativ PLM)',
  schemaType: 'PLM and EDM integration, CAD migration, ERP connectors',
  h1: 'PLM and EDM integration: a single source of truth for your *technical data*',
  lead: 'PLM and EDM are the two pillars that structure, centralise and secure a company’s technical information. We have been deploying Visiativ PLM, the successor to the Audros suite, in industrial SMEs and mid-sized companies since 2012.',
  facts: [
    { k: 'Solution', v: 'Visiativ PLM (formerly Audros)' },
    { k: 'Who for', v: 'Design offices, production engineering, quality, production' },
    { k: 'Connected to', v: 'CAD, ERP, MRP, quality systems' },
  ],
  talk: 'Talk about your project',
  seeRefs: 'See our customers',
  plm: {
    h2: 'PLM: the whole life cycle *of the product*',
    p: 'PLM (Product Lifecycle Management) manages the entire life cycle of a product, from design through to manufacturing, maintenance and end of life. It becomes the single source of truth and guarantees the integrity of product data.',
    items: [
      'Centralise product data: drawings, 3D models, bills of materials',
      'Keep information consistent and traceable',
      'Make it easier for the design office, production engineering, quality and production to work together',
      'Cut errors, duplicates and search time',
      'Speed up innovation processes',
    ],
  },
  ged: {
    h2: 'EDM: every document in *its place*',
    p: 'EDM (electronic document management) organises, files and secures all of the company’s documents. Combined with PLM, it gives you document management that is consistent, reliable and under control.',
    items: [
      'Centralised, structured storage',
      'Consistent, traceable information',
      'Fast document search',
      'Fewer risks from errors or out-of-date documents',
    ],
  },
  services: {
    h2: 'What we *take care of*',
    p: 'Choosing a PLM also means choosing a partner. We are involved from the needs analysis through to support, with the same people throughout.',
    items: [
      { t: 'Audit and scoping', d: 'A review of your data, your processes and your tools. We define a manageable starting scope rather than trying to handle everything from day one.' },
      { t: 'Deployment and configuration', d: 'Installation of Visiativ PLM, modelling of your data structure, life cycles, approval workflows and user rights management.' },
      { t: 'Migration and data recovery', d: 'Recovery of your CAD and document legacy, server migration, version upgrades. At Everaxis, business carried on without interruption.' },
      { t: 'CAD and ERP connectors', d: 'Gateways to your CAD software and your ERP, so items and bills of materials are not entered twice.' },
      { t: 'User training', d: 'A powerful PLM that is little used delivers no benefit. We train each type of user in their day-to-day tasks.' },
      { t: 'Support and upgrades', d: 'Day-to-day support and changes as your needs evolve, from the people who know your installation.' },
    ],
  },
  chain: {
    h2: 'A *continuous digital thread*',
    lead: 'PLM and EDM fit into the company’s information system by communicating with existing systems. This integration avoids re-entry and improves the overall consistency of the data.',
    // Paragraph with a link: before, link label, after
    pBefore: 'Kirving has built many gateways to its customers’ ERP systems. When no standard connector is enough, our ',
    pLink: 'development team',
    pAfter: ' builds one.',
    svgLabel: 'PLM and EDM at the centre, linked to CAD, ERP, MRP, quality systems and technical databases',
    cad: 'CAD and drafting',
    erp: 'ERP',
    mrp: 'MRP',
    quality: 'Quality systems',
    bases: 'Technical databases',
    core: 'PLM and EDM',
    coreSub: 'Single source of truth',
  },
  visiativ: {
    h2: 'Visiativ PLM, *Audros carried forward*',
    lead: 'Visiativ PLM is the successor to the Audros software suite, which the Lyon-based software vendor Visiativ acquired in 2018 to extend its PLM offering.',
    p: 'This continuity assures existing customers that their solution has a long-term future, while they benefit from the group’s innovations. As an integrator of the suite and a preferred partner of the vendor, Kirving is a major player in the Visiativ PLM ecosystem.',
    items: [
      'A modern, scalable PLM platform',
      'Business modules suited to industry',
      'Better interoperability with other Visiativ solutions',
      'An improved user experience',
    ],
    vendorLink: 'Visiativ PLM on the vendor’s website',
  },
  refs: {
    h2: 'They manage their technical data *with us*',
    p: 'Three case studies published by our customers.',
    // Links to articles, published in French only
    items: [
      { t: 'Raydiall Automotive', p: '“All the objectives were met, on time and in line with the agreed schedule.”', by: 'Yannick Gay, Serial Product Department Manager' },
      { t: 'Everaxis', p: '“We have a CAD, Audros, ERP link that works perfectly and makes our staff’s work easier.”', by: 'Gilles Gautier, IT Manager, and Anais Favrat, R&D Project Manager' },
      { t: 'Radiall', p: 'A look back at a long-standing partnership built around the group’s PLM solution.', by: 'Read the case study' },
    ],
  },
  faq: {
    label: 'Frequently asked questions',
    h2: 'PLM and EDM, *in plain terms*',
    p: 'What manufacturers most often ask us before getting started.',
    items: [
      { q: 'What is the difference between PLM and EDM?', a: 'PLM manages the entire life cycle of a product, from design to end of life: drawings, 3D models, bills of materials, engineering changes. EDM organises, files and secures all of the company’s documents. Together, they give you document management that is consistent, reliable and under control, with a single source of truth for product data.' },
      { q: 'Are Audros and Visiativ PLM the same solution?', a: 'Yes. Visiativ PLM is the successor to the Audros software suite, which the Lyon-based software vendor Visiativ acquired in 2018. Existing customers keep their solution and benefit from the Visiativ group’s innovations. Kirving is an integrator of the suite and a partner of the vendor.' },
      { q: 'Can the PLM connect to our ERP and our CAD?', a: 'Yes. PLM and EDM communicate with ERP, MRP, CAD and drafting tools, quality systems and technical databases. Kirving has built many gateways to its customers’ ERP systems. At Raydiall, for example, printing a works order automatically retrieves the latest revision of the drawings and routings from the EDM system.' },
      { q: 'Where do we start when everything is on a file server?', a: 'With a limited scope: document management, CAD data, bills of materials, approval processes or drawing distribution. This approach delivers concrete results quickly, and the system then grows with your needs.' },
      { q: 'Do we need a PLM just to find our drawings?', a: 'Not necessarily. If all you need is to search for and view SolidWorks files from anywhere in the company, KAD4ALL installs on your existing environment without moving any files or committing you to a major project.' },
    ],
  },
  // Link to an article, published in French only
  target: { t: 'How do you choose the right PLM?', d: 'The criteria for identifying the solution that suits your organisation.' },
};

export default d;
