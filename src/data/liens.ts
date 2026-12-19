import { dict, lp, type Lang } from '../i18n';

const slugs = { ia: '/intelligence-artificielle/', methode: '/methode/', plm: '/integration-plm-ged/', apps: '/developpement-dapplications/', kad: '/kad4all/', refs: '/references/' } as const;

/** Liens « Pour aller plus loin », dans la langue de la page */
export function liens(lang: Lang) {
  const t = dict(lang, 'common').liens;
  return Object.fromEntries(Object.entries(slugs).map(([k, h]) => [k, { ...t[k], h: lp(lang, h) }])) as Record<keyof typeof slugs, { t: string; d: string; h: string }>;
}
