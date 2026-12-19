// Transforme « Texte *accent* » en HTML : chaque mot dans un masque (animation),
// la partie entre astérisques en italique serif. « | » force un retour à la ligne,
// « *~mots~* » ajoute un trait orange sous l'accent.
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const TRAIT = '<svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M1 7 C 18 2, 34 9, 52 5 S 84 2, 99 6"/></svg>';

export function titre(src: string): string {
  const txt = src.replace(/ ([:?!;»])/g, '\u202f$1').replace(/« /g, '«\u202f');
  let i = 0;
  return txt
    .split('|')
    .map((line) =>
      line
        .trim()
        .split(/(\*[^*]+\*)/)
        .filter(Boolean)
        .map((part) => {
          const accent = part.startsWith('*') && part.endsWith('*');
          let inner = accent ? part.slice(1, -1) : part;
          const trait = accent && inner.startsWith('~') && inner.endsWith('~');
          if (trait) inner = inner.slice(1, -1);
          const words = inner.split(/ +/).filter(Boolean);
          const html = words.map((w) => `<span class="w"><span style="--i:${i++}">${esc(w)}</span></span>`).join(' ');
          const lead = !accent && /^ /.test(part) ? ' ' : '';
          const trail = !accent && / $/.test(part) ? ' ' : '';
          if (!accent) return lead + html + trail;
          return trait ? `<em class="trait">${html}${TRAIT}</em>` : `<em>${html}</em>`;
        })
        .join(''),
    )
    .join('<br />');
}

export const plain = (src: string) => src.replace(/[*~|]/g, '');

/** Titre simple (sans animation mot à mot) : « Texte *accent* » → Texte <em>accent</em> */
export function em(src: string): string {
  return src
    .split('|')
    .map((line) => esc(line.trim()).replace(/\*~?([^*]+?)~?\*/g, '<em>$1</em>'))
    .join('<br />');
}
