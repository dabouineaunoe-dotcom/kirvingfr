// Socle multilingue. Le français est servi à la racine, les autres langues sous /en/, /es/, etc.
export const LANGS = ['fr', 'en', 'es', 'pt', 'it', 'de'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'fr';

export const LANG_NAMES: Record<Lang, string> = { fr: 'Français', en: 'English', es: 'Español', pt: 'Português', it: 'Italiano', de: 'Deutsch' };
export const OG_LOCALES: Record<Lang, string> = { fr: 'fr_FR', en: 'en_GB', es: 'es_ES', pt: 'pt_PT', it: 'it_IT', de: 'de_DE' };
export const DATE_LOCALES: Record<Lang, string> = { fr: 'fr-FR', en: 'en-GB', es: 'es-ES', pt: 'pt-PT', it: 'it-IT', de: 'de-DE' };

/** Langue d'une adresse : /en/kad4all/ → en ; /kad4all/ → fr */
export function langOf(pathname: string): Lang {
  const seg = pathname.split('/')[1];
  return (LANGS as readonly string[]).includes(seg) && seg !== DEFAULT_LANG ? (seg as Lang) : DEFAULT_LANG;
}

/** Adresse sans préfixe de langue : /en/kad4all/ → /kad4all/ */
export function stripLang(pathname: string): string {
  const lang = langOf(pathname);
  if (lang === DEFAULT_LANG) return pathname;
  const rest = pathname.slice(lang.length + 1);
  return rest.startsWith('/') ? rest : `/${rest}`;
}

/** Adresse d'une page traduite dans une langue donnée. Les liens externes, ancres et courriels ne changent pas. */
export function lp(lang: Lang, path: string): string {
  if (!path.startsWith('/') || lang === DEFAULT_LANG) return path;
  return `/${lang}${path}`;
}

const modules = import.meta.glob<{ default: unknown }>('./*/*.ts', { eager: true });

/** Textes d'un espace de noms (une page ou « common ») dans une langue, avec repli sur le français. */
export function dict<T = any>(lang: Lang, ns: string): T {
  const m = modules[`./${lang}/${ns}.ts`] ?? modules[`./${DEFAULT_LANG}/${ns}.ts`];
  if (!m) throw new Error(`Textes introuvables : ${ns}`);
  return m.default as T;
}

/** Une page par langue : sans préfixe pour le français. */
export function getStaticPaths() {
  return LANGS.map((l) => ({ params: { lang: l === DEFAULT_LANG ? undefined : l } }));
}
