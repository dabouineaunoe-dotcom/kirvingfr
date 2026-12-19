// Business application development page (British English)
import type fr from '../fr/apps';

const d: typeof fr = {
  crumb: 'Business applications',
  metaTitle: 'Business applications connected to PLM and ERP | Kirving',
  metaDescription: 'Bespoke web applications, portals and dashboards integrated with your information system, Visiativ PLM and your ERP. Agile approach, in Grenoble.',
  schemaName: 'Bespoke business application development',
  schemaType: 'Web development, ERP and PLM integration',
  h1: 'Bespoke business applications, plugged into your PLM and *your ERP*',
  lead: 'When no standard solution meets your needs, we design the application that fits your processes and the way you really work. It brings information together, automates low-value tasks and reduces your technical debt.',
  facts: [
    { k: 'Who for', v: 'IT, business managers, departments without PLM access' },
    { k: 'Integration', v: 'APIs and connectors to Visiativ PLM and ERP systems' },
    { k: 'Approach', v: 'Agile, delivered in increments' },
  ],
  talk: 'Talk about your project',
  seeExample: 'See an example: KAD4ALL',
  types: {
    h2: 'What our *web team builds*',
    p: 'Every solution starts from a specification, which we can write with you. User experience is our priority: a tool nobody opens is worth nothing.',
    items: [
      { t: 'Intranet applications', d: 'Connected to your information system, for departments with no access to the PLM.' },
      { t: 'Bespoke business applications', d: 'Designed around your processes when no standard solution fits.' },
      { t: 'Business portals', d: 'A tailored point of entry for your teams, your customers or your suppliers.' },
      { t: 'Dashboards', d: 'Management views that bring together data scattered across several tools.' },
      { t: 'Websites', d: 'Built from start to finish, from mock-up to launch.' },
    ],
  },
  plm: {
    h2: 'Natively integrated with *Visiativ PLM*',
    lead: 'With fifteen years’ experience in PLM, we design web applications that talk directly to the Visiativ PLM back end.',
    p: 'Our applications also connect to your ERP and your other business software. This interoperability keeps information flowing through the company and removes manual re-entry, and with it the errors and lost time.',
    h3: 'What this makes possible, for example',
    items: ['Viewing product data', 'Setting up custom workflows', 'Simpler access for departments without the PLM', 'Custom dashboards or catalogues', 'Product configuration based on business rules', 'Document checks at project milestones'],
  },
  agile: {
    h2: 'Agility and *co-design*',
    p: 'We work closely with users throughout the project. The result: solutions that genuinely become part of everyday work.',
    items: [
      { t: 'Short, regular workshops', d: 'To gather your requirements and adjust priorities.' },
      { t: 'Quick mock-ups and prototypes', d: 'To test and approve features before building them.' },
      { t: 'Continuous adjustments', d: 'Based on user feedback.' },
      { t: 'Incremental delivery', d: 'Features arrive step by step.' },
    ],
  },
  kad: {
    h2: 'An example to try: *KAD4ALL*',
    lead: 'Our CAD file explorer grew out of this approach: a need from the shop floor, a simple web portal, and improvements decided with users.',
    open: 'Open the demo',
    discover: 'Discover KAD4ALL',
  },
};

export default d;
