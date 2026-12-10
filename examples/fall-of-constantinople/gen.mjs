// Build chapter HTML files from script.mjs + recipes, timed to the narration clips.
//   node gen.mjs [durations.json]  -> film/NN-*.html, timing.json
import fs from 'node:fs';
import { chapters, TITLE } from './script.mjs';
import { PALETTE, castSymbols, gradients } from './art.mjs';
import R from './recipes.mjs';
import { reseed } from './scenes.mjs';

const TPL = fs.readFileSync(process.env.TPL || new URL('../../templates/player.html', import.meta.url), 'utf8');
const durFile = process.argv[2];
const DUR = durFile && fs.existsSync(durFile) ? JSON.parse(fs.readFileSync(durFile, 'utf8')).durations : null;
const LEAD = 0.15, TAIL = 0.4;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const est = t => t.split(/\s+/).length / 2.55 + 0.2;

const cast = gradients() + castSymbols();
fs.mkdirSync('film', { recursive: true });
const timing = [];
let n = 0;
for (const ch of chapters) {
  let shots = '', t = 0;
  ch.shots.forEach(([rec, p, say], i) => {
    n++; reseed(n);
    if (!R[rec]) throw new Error('no recipe ' + rec);
    const r = R[rec](p);
    r.svg = r.svg.replace(/<(rect|circle|ellipse|path)\b([^>]*?)\/>/g, (m, tag, at) => {
      if (!/\sopacity="/.test(at) || !/data-(in|loop|move|out)=/.test(at)) return m;
      const data = (at.match(/\sdata-[a-z-]+="[^"]*"/g) || []).join('');
      return `<g${data}><${tag}${at.replace(/\sdata-[a-z-]+="[^"]*"/g, '')}/></g>`;
    });
    const id = ch.id + '_' + String(i).padStart(2, '0');
    const vo = say ? (DUR ? DUR[id] : est(say)) : 0;
    const dur = say ? +(vo + LEAD + TAIL).toFixed(3) : (r.fixed || 3);
    const cap = p.cap !== undefined ? p.cap : (r.cap !== undefined ? r.cap : say);
    timing.push({ ch: ch.id, id, start: t, dur, vo: say ? vo : 0, say });
    t += dur;
    const at = { dur, cam: r.cam || p.cam || 'hold', 'cam-amt': r.camAmt, focus: r.focus || p.focus, cap: cap || undefined, 'cap-lead': cap ? LEAD : undefined, say: say || undefined, sfx: r.sfx || undefined, trans: (i === 0 && ch.id !== '00-cold-open') ? 'iris' : (r.trans || p.trans || 'cut'), boil: r.boil === 0 ? '0' : undefined };
    if (i === 0 && ch.id === '00-cold-open') at.trans = 'fade';
    const attrs = Object.entries(at).filter(([, v]) => v !== undefined && v !== '').map(([k, v]) => `data-${k}="${esc(v)}"`).join(' ');
    shots += `\n<section class="shot" ${attrs}><!-- ${n}: ${rec} -->\n<svg viewBox="0 0 1920 1080">${r.svg}</svg></section>`;
  });
  let html = TPL.replace(/--ink:#1d1a16;[\s\S]*?--cap-ink:#120f0c;/, PALETTE)
    .replace(/<body data-format[^>]*>/, '<body data-format="wide" data-look-fps="12" data-cap-words="7" data-boil="1" data-voice-lang="en-GB" data-mood="dark">')
    .replace(/<!-- example symbol[\s\S]*?<\/symbol>/, cast)
    .replace(/(<div id="shots">)\s*<!-- ONE[\s\S]*?(<\/div>\s*<div id="veil">)/, `$1${shots}\n  $2`)
    .replace('</head>', `<style>@font-face{font-family:Impact;src:local('Impact'),url(anton.woff) format('woff')}</style>\n</head>`)
    .replace(/\{\{TITLE\}\}/g, `${TITLE} · ${ch.name}`);
  fs.writeFileSync(`film/${ch.id}.html`, html);
  console.log(ch.id, ch.shots.length, 'shots', t.toFixed(1) + 's');
}
fs.writeFileSync('timing.json', JSON.stringify(timing, null, 1));
const tot = timing.reduce((a, b) => a + b.dur, 0);
console.log('TOTAL', n, 'shots', (tot / 60).toFixed(2), 'min');
