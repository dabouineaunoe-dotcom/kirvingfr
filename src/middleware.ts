import { defineMiddleware } from 'astro:middleware';

// Typographie française : espace fine insécable avant « : ; ? ! » et à l'intérieur des guillemets,
// pour qu'aucune ponctuation ne se retrouve seule en début de ligne.
// Ne touche qu'au texte visible, jamais aux balises, scripts, styles ni attributs.
const NNBSP = '\u202f';
const fix = (t: string) =>
  t
    .replace(/[ \u00a0]([:;?!»])/g, `${NNBSP}$1`)
    .replace(/«[ \u00a0]/g, `«${NNBSP}`)
    .replace(/(\d) (%|€|h\b|ans\b|jours?\b|semaines?\b|pages?\b|minutes?\b)/g, `$1\u00a0$2`);

export const onRequest = defineMiddleware(async (_ctx, next) => {
  const res = await next();
  if (!res.headers.get('content-type')?.includes('text/html')) return res;
  const html = await res.text();
  if (!/<html[^>]*\blang="fr"/.test(html)) return new Response(html, { status: res.status, headers: res.headers });
  const parts = html.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>)/);
  const out = parts.map((p, i) => (i % 2 === 1 || !p ? p : fix(p))).join('');
  return new Response(out, { status: res.status, headers: res.headers });
});
