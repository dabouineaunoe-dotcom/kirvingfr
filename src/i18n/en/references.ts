// Customers page (British English)
import type fr from '../fr/references';

const d: typeof fr = {
  crumb: 'Customers',
  metaTitle: 'Customers and PLM case studies | Kirving',
  metaDescription: 'Petzl, KUKA, Crouzet, Radiall, Raydiall, Everaxis, TESA: the manufacturers who trust Kirving with their technical data, and their case studies.',
  h1: 'Manufacturers who trust us with their *technical data*',
  lead: 'Around a hundred customers supported since 2012, several of them for more than ten years. Here are those who agreed to tell the story of their project.',
  cases: {
    project: 'The project',
    result: 'The result',
    more: 'Read the full case study',
    // h: address of the article, published in French only
    items: [
      { c: 'Raydiall Automotive', s: 'Interconnect systems for the automotive industry', since: 'Customer since 2016', p: 'Installation of Audros Standard Edition and the EDM connector to the new ERP, roll-out of FlowScan for scanned documents, and user training in data structure modelling.', r: 'Printing a works order automatically retrieves the latest revision of the drawings and routings from the EDM system.', q: '“It was a real pleasure to work with competent, professional and available people. All the objectives were met, on time and in line with the agreed schedule.”', a: 'Yannick Gay, Serial Product Department Manager', h: '/temoignage-client-raydiall/' },
      { c: 'Everaxis', s: 'Formerly Cobham Slip Rings', since: 'Customer since 2019', p: 'Support and upgrades for the Audros solution: design data from Creo, consistency of project documentation, approval workflow for design requests, interface with the Sylob ERP.', r: 'Server migration combined with a version upgrade, with no interruption to business.', q: '“We now have a CAD, Audros, ERP link that works perfectly and makes our staff’s work easier.”', a: 'Gilles Gautier, IT Manager, and Anais Favrat, R&D Project Manager', h: '/le-plm-chez-cobham-slip-rings-la-polyvalence-de-la-solution-audros/' },
      { c: 'Radiall', s: 'Interconnect components: aerospace, defence, industry, medical, telecommunications', since: 'Long-standing customer', p: 'Provision of PLM consultants with the right profiles to maintain and extend the Audros solution across the group.', r: 'A partnership whose origins go back to 1999, before Kirving even existed.', q: '“When Kirving was founded in 2012, Radiall naturally turned to the young company for qualified resources to support its PLM activity.”', a: 'Radiall, PLM team', h: '/notre-partenariat-avec-radiall/' },
    ],
  },
  reviews: {
    h2: 'What customers *and partners say*',
    p: 'Three reviews left by people who have worked with the team.',
  },
};

export default d;
