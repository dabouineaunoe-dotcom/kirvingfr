import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function GET(context: APIContext) {
  const site = context.site!.href.replace(/\/$/, '');
  const posts = (await getCollection('actualites')).sort((a, b) => +b.data.date - +a.data.date);
  const items = posts
    .map((p) => `<item><title>${esc(p.data.title)}</title><link>${site}/${p.id}/</link><guid>${site}/${p.id}/</guid><pubDate>${p.data.date.toUTCString()}</pubDate><description>${esc(p.data.description ?? '')}</description></item>`)
    .join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Actualités Kirving</title><link>${site}/actualites/</link><description>PLM, GED, IA et vie de l’équipe Kirving</description><language>fr-FR</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
