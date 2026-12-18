// Transforme « Texte *accent* » en HTML : chaque mot dans un masque (animation),
// la partie entre astérisques en italique serif.
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function titre(src: string): string {
  const txt = src.replace(/ ([:?!;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
  let i = 0;
  return txt
    .split(/(\*[^*]+\*)/)
    .filter(Boolean)
    .map((part) => {
      const accent = part.startsWith('*') && part.endsWith('*');
      const words = (accent ? part.slice(1, -1) : part).split(/ +/).filter(Boolean);
      const html = words.map((w) => `<span class="w"><span style="--i:${i++}">${esc(w)}</span></span>`).join(' ');
      const lead = !accent && /^ /.test(part) ? ' ' : '';
      const trail = !accent && / $/.test(part) ? ' ' : '';
      return lead + (accent ? `<em>${html}</em>` : html) + trail;
    })
    .join('');
}

export const plain = (src: string) => src.replace(/\*/g, '');
