// KAD4ALL page (British English)
import type fr from '../fr/kad4all';

const d: typeof fr = {
  crumb: 'KAD4ALL',
  metaTitle: 'KAD4ALL: SolidWorks CAD file explorer | Kirving',
  metaDescription: 'KAD4ALL is a web portal for finding a SolidWorks drawing, part or assembly without relying on the design office. Nothing to install, online demo.',
  schemaDescription: 'Web portal for searching and viewing SolidWorks CAD files, for every technical team.',
  h1: 'KAD4ALL: your CAD files available to *the whole company*',
  lead: 'KAD4ALL is a web portal designed for a practical need in industrial SMEs: finding a drawing, part or assembly quickly, without constantly relying on the design office.',
  facts: [
    { k: 'Who for', v: 'Production, production engineering, purchasing, quality' },
    { k: 'Environment', v: 'Add-on to SolidWorks' },
    { k: 'Set-up', v: 'Nothing installed on workstations' },
  ],
  tryDemo: 'Try the demo',
  flyer: 'Download the flyer (PDF)',
  search: {
    alt: 'KAD4ALL search screen: grid of SolidWorks part thumbnails with filters',
    h2: 'A search engine for your *file library*',
    p: 'Designed to complement your SolidWorks environment, KAD4ALL makes full use of the SolidWorks properties specific to your organisation, while leaving your working habits untouched.',
    items: ['Search by reference, name or file type', 'Filter by customer, project or job', 'Search by material, dimensions or technical characteristics', 'Sort and combine business criteria'],
  },
  results: {
    alt: 'A part record in KAD4ALL: 3D preview, SolidWorks properties and download button',
    h2: 'All the useful information, right in *the results*',
    items: ['Visual browsing through a grid of thumbnails', 'Detailed SolidWorks properties', 'One-click download, as PDF for drawings'],
  },
  light: {
    h2: 'For companies that do not want a *heavy project*',
    p: 'KAD4ALL is quick to set up on your existing environment. It is developed in direct contact with real-world use, by a responsive team.',
    blocs: [
      { t: 'Simple integration, no constraints', items: ['Nothing installed on client workstations', 'No files moved', 'No change to your infrastructure', 'Secure access from a browser or smartphone'] },
      { t: 'A solution built around use', items: ['Very short set-up time', 'Usable straight away, without training', 'Guaranteed maintainability', 'Controlled cost'] },
      { t: 'Configurable and scalable', items: ['Continuous performance improvements', 'Ever better ease of use', 'New features added quickly', 'Customers’ specific needs taken into account'] },
    ],
  },
  next: {
    h2: 'Coming *next*',
    items: ['Built-in 3D viewer', 'Basket and multiple downloads', 'PDF drawing packs'],
  },
  free: {
    h2: 'Try it *for free*',
    p: 'Discover the solution with immediate access to our demo environment.',
    open: 'Open the demo',
    ask: 'Ask a question',
  },
  // Link to an article, published in French only
  announce: { t: 'The launch announcement', d: 'KAD4ALL has been available since April 2026: the features in detail.' },
};

export default d;
