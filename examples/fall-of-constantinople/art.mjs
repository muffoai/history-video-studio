// Cast, sets and props for "The Fall of Constantinople" — all drawn in SVG code.
// Style: Ink & Paper. Thick uneven ink outline, flat 2-tone fills, warm paper, light from upper left.
export const PALETTE = `--ink:#1d1a16; --paper:#efe3c8; --c1:#d2b27a; --c2:#8a5a3b; --c3:#4f7480; --c4:#4b3f5e;
  --accent1:#b5302a; --accent2:#e0a526; --cap:#ffd84a; --cap-ink:#120f0c;`;

const K = 'stroke="var(--ink)" stroke-linejoin="round" stroke-linecap="round"';
const sw = n => `stroke-width="${n}"`;
export const SKY = {
  day: ['#c4d3cf', '#efe3c8'], dusk: ['#7a4b5e', '#e9a46a'], night: ['#141a2c', '#34395a'],
  fire: ['#3a1512', '#c4502a'], dawn: ['#5d5675', '#e6b08a'], fog: ['#b9b6aa', '#dcd6c4'],
};
const SEA = { day: '#4f7480', dusk: '#5b4f63', night: '#1e2a3a', fire: '#4a2320', dawn: '#56607a', fog: '#8f9894' };
const STONE = { day: '#d2b27a', dusk: '#b98a62', night: '#4b4a5e', fire: '#8a4a30', dawn: '#b48f78', fog: '#b7ab90' };
const STONE2 = { day: '#a8854f', dusk: '#8e6248', night: '#35354a', fire: '#62301f', dawn: '#8c6a5c', fog: '#968b74' };
export { SEA, STONE, STONE2 };

/* ---------------- people ---------------- */
const SKIN = '#e2b58c', SKIN2 = '#c99066';
const hats = {
  turban: `<path d="M200 22 Q238 30 236 96 L164 96 Q162 30 200 22Z" fill="var(--accent1)" ${K} ${sw(7)}/>
    <path d="M118 112 Q110 52 200 50 Q290 52 282 112 Q276 140 200 138 Q124 140 118 112Z" fill="#f4efe2" ${K} ${sw(8)}/>
    <path d="M130 98 Q200 70 270 98 M126 118 Q200 92 276 118" fill="none" ${K} ${sw(4)} opacity=".55"/>
    <circle cx="200" cy="84" r="9" fill="var(--accent2)" ${K} ${sw(4)}/>`,
  bigturban: `<path d="M98 116 Q86 26 200 24 Q314 26 302 116 Q294 150 200 148 Q106 150 98 116Z" fill="#f4efe2" ${K} ${sw(8)}/>
    <path d="M110 92 Q200 52 290 92 M104 118 Q200 80 296 118" fill="none" ${K} ${sw(4)} opacity=".5"/>
    <path d="M200 10 Q222 14 220 52 L180 52 Q178 14 200 10Z" fill="var(--accent1)" ${K} ${sw(6)}/>`,
  crown: `<path d="M136 120 Q132 44 200 40 Q268 44 264 120 Z" fill="var(--accent2)" ${K} ${sw(8)}/>
    <path d="M132 108 L268 108 L268 128 L132 128Z" fill="#c4861c" ${K} ${sw(6)}/>
    <circle cx="200" cy="78" r="12" fill="var(--accent1)" ${K} ${sw(4)}/><circle cx="162" cy="88" r="7" fill="#f4efe2" ${K} ${sw(3)}/><circle cx="238" cy="88" r="7" fill="#f4efe2" ${K} ${sw(3)}/>
    <path d="M200 40 L200 22 M190 30 L210 30" ${K} ${sw(6)}/>
    <path d="M138 128 L134 200 M262 128 L266 200" ${K} ${sw(4)} stroke-dasharray="2 12"/>
    <circle cx="134" cy="204" r="7" fill="#f4efe2" ${K} ${sw(3)}/><circle cx="266" cy="204" r="7" fill="#f4efe2" ${K} ${sw(3)}/>`,
  laurel: `<path d="M134 120 Q130 70 200 64 Q270 70 266 120" fill="none" stroke="#5d7a3e" stroke-width="16" stroke-linecap="round"/>
    <path d="M140 108 l-14 -10 M150 88 l-12 -14 M168 74 l-6 -16 M260 108 l14 -10 M250 88 l12 -14 M232 74 l6 -16" stroke="#5d7a3e" stroke-width="10" stroke-linecap="round"/>
    <path d="M138 118 Q132 60 200 56 Q268 60 262 118 Q240 96 200 96 Q160 96 138 118Z" fill="#6b4a2e" ${K} ${sw(6)}/>`,
  helmet: `<path d="M126 132 Q120 50 200 46 Q280 50 274 132 L292 140 Q200 150 108 140Z" fill="#9aa3a8" ${K} ${sw(8)}/>
    <path d="M200 48 L200 132" ${K} ${sw(5)}/><path d="M150 70 Q170 60 186 62" stroke="#e8eef0" stroke-width="7" fill="none" stroke-linecap="round"/>`,
  bork: `<path d="M140 126 Q134 40 196 20 Q232 12 252 40 Q290 120 330 300 Q300 320 270 290 Q260 200 256 128Z" fill="#f4efe2" ${K} ${sw(8)}/>
    <path d="M132 112 L262 112 L262 134 L132 134Z" fill="var(--accent2)" ${K} ${sw(6)}/>
    <path d="M196 112 L190 56 Q196 44 206 56 L204 112Z" fill="var(--accent2)" ${K} ${sw(5)}/>`,
  furhat: `<path d="M132 120 Q126 50 200 46 Q274 50 268 120 Q200 134 132 120Z" fill="#6a4a32" ${K} ${sw(8)}/>
    <path d="M150 80 l10 -10 M180 66 l8 -12 M216 66 l8 -12 M246 80 l10 -10" ${K} ${sw(4)} opacity=".5"/>`,
  cap: `<path d="M124 118 Q112 60 200 56 Q300 52 292 100 Q250 96 276 118 Z" fill="var(--accent1)" ${K} ${sw(8)}/>`,
  mitre: `<path d="M136 130 L140 40 L260 40 L264 130 Z" fill="#232020" ${K} ${sw(8)}/><path d="M132 128 L268 128" ${K} ${sw(6)}/>`,
  scarf: `<path d="M118 200 Q104 60 200 54 Q296 60 282 200 Q300 300 300 340 L100 340 Q100 300 118 200Z" fill="var(--c4)" ${K} ${sw(8)}/>`,
  redcap: `<path d="M136 120 Q130 56 200 52 Q270 56 264 120Z" fill="var(--accent1)" ${K} ${sw(8)}/>`,
  none: `<path d="M134 130 Q120 56 200 60 Q280 56 266 130 Q250 94 200 96 Q150 94 134 130Z" fill="#3b2a20" ${K} ${sw(6)}/>`,
};
const beards = {
  none: '',
  short: `<path d="M144 186 Q146 262 200 268 Q254 262 256 186 Q240 222 200 224 Q160 222 144 186Z" fill="#2f241c" ${K} ${sw(6)}/>`,
  pointed: `<path d="M144 186 Q150 270 200 300 Q250 270 256 186 Q240 222 200 224 Q160 222 144 186Z" fill="#2f241c" ${K} ${sw(6)}/>`,
  grey: `<path d="M142 180 Q140 290 200 310 Q260 290 258 180 Q240 220 200 222 Q160 220 142 180Z" fill="#a9a49a" ${K} ${sw(6)}/>`,
  white: `<path d="M140 178 Q130 330 200 370 Q270 330 260 178 Q240 222 200 224 Q160 222 140 178Z" fill="#eeeae0" ${K} ${sw(6)}/>`,
  mustache: `<path d="M160 204 Q180 192 200 202 Q220 192 240 204 Q232 222 200 212 Q168 222 160 204Z" fill="#4a3424" ${K} ${sw(5)}/>`,
  stubble: `<path d="M150 196 Q160 250 200 254 Q240 250 250 196" fill="none" stroke="#6b5444" stroke-width="5" stroke-dasharray="3 7"/>`,
};
// a person, ~400x800. o: {robe, robe2, trim, hat, beard, prop, armor, sash, belt, q (3/4 view), scale}
export function person(id, o) {
  const q = o.q ? 18 : 0, robe = o.robe, robe2 = o.robe2 || robe, trim = o.trim || 'var(--accent2)';
  const brow = o.brow || 'calm';
  const browD = brow === 'angry' ? `M${158 + q} 140 L${190 + q} 150 M${242 + q} 140 L${210 + q} 150` : brow === 'sad' ? `M${160 + q} 148 L${190 + q} 140 M${240 + q} 148 L${210 + q} 140` : `M${160 + q} 142 Q${176 + q} 136 ${190 + q} 142 M${210 + q} 142 Q${224 + q} 136 ${240 + q} 142`;
  let body = '';
  body += `<ellipse cx="200" cy="784" rx="130" ry="14" fill="var(--ink)" opacity=".18"/>`;
  if (o.cape) body += `<path d="M110 270 Q70 520 60 776 L340 776 Q330 520 290 270Z" fill="${o.cape}" ${K} ${sw(8)}/>`;
  body += `<path d="M150 740 L144 784 L196 784 L194 740Z M206 740 L204 784 L256 784 L250 740Z" fill="#2a211b" ${K} ${sw(6)}/>`;
  body += `<path d="M126 262 Q200 236 274 262 L${o.short ? 292 : 318} ${o.short ? 600 : 760} L${o.short ? 108 : 82} ${o.short ? 600 : 760} Z" fill="${robe}" ${K} ${sw(9)}/>`;
  if (o.short) body += `<path d="M140 600 L150 744 L196 744 L198 600Z M202 600 L204 744 L250 744 L260 600Z" fill="${o.legs || '#5a4a3a'}" ${K} ${sw(7)}/>`;
  body += `<path d="M274 262 L${o.short ? 292 : 318} ${o.short ? 600 : 760} L${o.short ? 250 : 262} ${o.short ? 600 : 760} Q262 420 250 262Z" fill="#000" opacity=".14"/>`;
  if (o.armor) body += `<path d="M138 270 Q200 250 262 270 L270 470 Q200 490 130 470Z" fill="#9aa3a8" ${K} ${sw(8)}/><path d="M146 330 Q200 316 254 330 M142 400 Q200 386 258 400" fill="none" ${K} ${sw(5)}/>`;
  if (o.loros) body += `<path d="M168 262 L232 262 L238 ${o.short ? 590 : 750} L162 ${o.short ? 590 : 750}Z" fill="${trim}" ${K} ${sw(6)}/><path d="M172 300 h56 M170 360 h60 M168 420 h64 M166 480 h68 M165 540 h70" ${K} ${sw(4)} opacity=".5"/>`;
  else if (o.stripe !== false) body += `<path d="M194 262 L206 262 L210 ${o.short ? 600 : 760} L190 ${o.short ? 600 : 760}Z" fill="${trim}" ${K} ${sw(4)}/>`;
  if (o.cross) body += `<path d="M180 300 h40 v40 h40 v40 h-40 v80 h-40 v-80 h-40 v-40 h40Z" fill="var(--accent1)" ${K} ${sw(4)}/>`;
  if (o.belt !== false) body += `<path d="M${o.short ? 118 : 112} 430 L${o.short ? 282 : 288} 430 L${o.short ? 284 : 290} 460 L${o.short ? 116 : 110} 460Z" fill="${o.belt || trim}" ${K} ${sw(6)}/>`;
  if (o.apron) body += `<path d="M140 330 L260 330 L276 700 L124 700Z" fill="#7a5034" ${K} ${sw(7)}/>`;
  // arms
  body += `<path d="M132 272 Q88 300 84 420 Q82 480 96 520 L130 516 Q122 440 140 340Z" fill="${robe2}" ${K} ${sw(8)}/>`;
  body += `<path d="M268 272 Q312 300 316 420 Q318 480 304 520 L270 516 Q278 440 260 340Z" fill="${robe2}" ${K} ${sw(8)}/>`;
  body += `<circle cx="112" cy="530" r="22" fill="${SKIN}" ${K} ${sw(6)}/><circle cx="288" cy="530" r="22" fill="${SKIN}" ${K} ${sw(6)}/>`;
  // props
  const P = o.prop;
  if (P === 'sword') body += `<path d="M300 540 L300 760" stroke="#c9ced2" stroke-width="14" stroke-linecap="round"/><path d="M300 540 L300 760" ${K} ${sw(4)} fill="none"/><path d="M272 548 h56" ${K} ${sw(12)}/>`;
  if (P === 'spear') body += `<path d="M300 760 L300 40" stroke="#6b4a2e" stroke-width="12" stroke-linecap="round"/><path d="M300 40 L286 90 L300 76 L314 90Z" fill="#c9ced2" ${K} ${sw(5)}/>`;
  if (P === 'bow') body += `<path d="M330 330 Q390 530 330 730" fill="none" stroke="#6b4a2e" stroke-width="12" stroke-linecap="round"/><path d="M330 330 L330 730" stroke="#ddd" stroke-width="3"/>`;
  if (P === 'shield') body += `<circle cx="104" cy="500" r="86" fill="var(--c4)" ${K} ${sw(9)}/><circle cx="104" cy="500" r="50" fill="none" stroke="var(--accent2)" stroke-width="10"/><circle cx="104" cy="500" r="14" fill="var(--accent2)" ${K} ${sw(4)}/>`;
  if (P === 'book') body += `<path d="M84 500 L200 520 L316 500 L316 580 L200 600 L84 580Z" fill="#f4efe2" ${K} ${sw(7)}/><path d="M200 520 L200 600" ${K} ${sw(5)}/>`;
  if (P === 'hammer') body += `<path d="M290 530 L330 330" stroke="#6b4a2e" stroke-width="14" stroke-linecap="round"/><path d="M300 300 L370 330 L360 360 L290 330Z" fill="#555" ${K} ${sw(6)}/>`;
  if (P === 'icon') body += `<path d="M120 380 L280 380 L280 600 L120 600Z" fill="var(--accent2)" ${K} ${sw(8)}/><path d="M140 400 L260 400 L260 580 L140 580Z" fill="var(--c4)" ${K} ${sw(5)}/><circle cx="200" cy="460" r="34" fill="var(--accent2)" opacity=".7"/>`;
  if (P === 'staff') body += `<path d="M96 780 L96 220" stroke="#6b4a2e" stroke-width="12" stroke-linecap="round"/><path d="M80 220 Q96 190 112 220" fill="none" stroke="var(--accent2)" stroke-width="10"/>`;
  // neck + head
  body += `<path d="M178 220 L222 220 L226 268 L174 268Z" fill="${SKIN2}" ${K} ${sw(6)}/>`;
  if (o.hat === 'scarf') body += hats.scarf;
  body += `<ellipse cx="${132 + q * .4}" cy="168" rx="12" ry="20" fill="${SKIN}" ${K} ${sw(5)}/><ellipse cx="${268 + q * .4}" cy="168" rx="12" ry="20" fill="${SKIN}" ${K} ${sw(5)}/>`;
  body += `<path d="M134 150 Q132 90 200 86 Q268 90 266 150 Q266 230 200 250 Q134 230 134 150Z" fill="${SKIN}" ${K} ${sw(8)}/>`;
  body += `<path d="M240 110 Q266 130 262 170 Q258 218 214 244 Q248 200 240 110Z" fill="${SKIN2}" opacity=".55"/>`;
  body += beards[o.beard || 'none'];
  body += `<path d="${browD}" fill="none" ${K} ${sw(7)}/>`;
  body += `<path d="M${200 + q} 158 Q${206 + q * 1.6} 186 ${196 + q} 194" fill="none" ${K} ${sw(5)}/>`;
  if (o.beard !== 'white' && o.beard !== 'grey') body += `<path d="M${184 + q} 214 Q${200 + q} ${o.smile ? 224 : 218} ${216 + q} 214" fill="none" ${K} ${sw(5)}/>`;
  if (o.scar) body += `<path d="M150 170 L170 200" stroke="#a33" stroke-width="5"/>`;
  if (o.hat !== 'scarf') body += hats[o.hat || 'none'];
  const eyes = `<ellipse cx="${176 + q}" cy="162" rx="7" ry="9" fill="var(--ink)"/><ellipse cx="${224 + q}" cy="162" rx="7" ry="9" fill="var(--ink)"/>`;
  return `<symbol id="${id}" viewBox="0 0 400 800">${body}</symbol><symbol id="${id}-eyes" viewBox="0 0 400 800">${eyes}</symbol>`;
}

export const CAST = {
  mehmed: { robe: 'var(--accent1)', robe2: '#9a2722', trim: 'var(--accent2)', hat: 'turban', beard: 'short', prop: 'sword' },
  mehmedYoung: { robe: '#2f6b5e', robe2: '#245349', trim: 'var(--accent2)', hat: 'turban', beard: 'none' },
  constantine: { robe: 'var(--c4)', robe2: '#3b304b', trim: 'var(--accent2)', loros: 1, hat: 'crown', beard: 'grey', prop: 'sword', cape: '#5a1f2e' },
  constantine1: { robe: '#f4efe2', robe2: '#ddd3bd', trim: 'var(--c4)', hat: 'laurel', beard: 'none', cape: 'var(--c4)' },
  orban: { robe: '#5a6a4a', robe2: '#4a5a3c', trim: '#7a5034', hat: 'furhat', beard: 'mustache', apron: 1, prop: 'hammer', short: 1, legs: '#4a3a2c' },
  giustiniani: { robe: '#f0ebe0', robe2: '#9aa3a8', trim: 'var(--accent1)', hat: 'helmet', beard: 'short', armor: 0, cross: 1, prop: 'sword', short: 1, legs: '#9aa3a8', stripe: false },
  janissary: { robe: '#2e4a7a', robe2: '#243b62', trim: 'var(--accent1)', hat: 'bork', beard: 'mustache', prop: 'bow' },
  byzsoldier: { robe: '#6b2f3a', robe2: '#5a2732', trim: 'var(--accent2)', hat: 'helmet', beard: 'short', prop: 'shield', short: 1, legs: '#4a3a2c', armor: 1 },
  azap: { robe: '#7a6a4a', robe2: '#6a5a3c', trim: '#4a3a2c', hat: 'redcap', beard: 'mustache', prop: 'spear', short: 1, legs: '#4a3a2c' },
  murad: { robe: '#1f5f50', robe2: '#184c40', trim: 'var(--accent2)', hat: 'bigturban', beard: 'grey' },
  halil: { robe: '#6b5a8a', robe2: '#584a74', trim: 'var(--accent2)', hat: 'bigturban', beard: 'white' },
  zaganos: { robe: '#2f5a3a', robe2: '#244a2e', trim: 'var(--accent2)', hat: 'turban', beard: 'pointed', prop: 'sword', brow: 'angry' },
  admiral: { robe: '#2b4f6b', robe2: '#213f57', trim: 'var(--accent2)', hat: 'turban', beard: 'short', brow: 'sad' },
  patriarch: { robe: '#232020', robe2: '#1a1818', trim: 'var(--accent2)', hat: 'mitre', beard: 'white', prop: 'staff' },
  envoy: { robe: '#6b2f3a', robe2: '#5a2732', trim: 'var(--accent2)', hat: 'cap', beard: 'none', smile: 1 },
  envoy2: { robe: '#2f4a6b', robe2: '#243b57', trim: '#c9ced2', hat: 'cap', beard: 'short', smile: 1 },
  civ1: { robe: '#8a6a4a', robe2: '#7a5a3c', trim: '#c9a66b', hat: 'none', beard: 'short', short: 0 },
  civ2: { robe: '#5d6b4e', robe2: '#4d5b40', trim: '#c9a66b', hat: 'scarf' },
  civ3: { robe: '#7a3a3a', robe2: '#6a2e2e', trim: '#c9a66b', hat: 'none', beard: 'grey' },
  monk: { robe: '#2a2624', robe2: '#1f1c1a', trim: '#4a4440', hat: 'mitre', beard: 'white', prop: 'icon', stripe: false, belt: false },
};
for (const k in CAST) if (k === 'giustinianiHurt') delete CAST[k];

/* ---------------- props ---------------- */
const dome = (x, y, r, col = 'var(--c3)') => `<path d="M${x - r} ${y} Q${x - r} ${y - r * 1.1} ${x} ${y - r * 1.12} Q${x + r} ${y - r * 1.1} ${x + r} ${y}Z" fill="${col}" ${K} ${sw(7)}/>`;
export function hagia(minarets = false, col = '#c98f6a') {
  let s = '';
  if (minarets) for (const x of [60, 840]) s += `<path d="M${x - 16} 470 L${x - 12} 120 L${x} 60 L${x + 12} 120 L${x + 16} 470Z" fill="#e8dcc0" ${K} ${sw(6)}/><path d="M${x - 22} 200 h44 M${x - 22} 320 h44" ${K} ${sw(8)}/>`;
  s += `<path d="M120 470 L120 300 L780 300 L780 470Z" fill="${col}" ${K} ${sw(8)}/>`;
  s += `<path d="M200 300 L200 220 L700 220 L700 300Z" fill="${col}" ${K} ${sw(8)}/>`;
  s += dome(300, 222, 90, '#7c8a8e') + dome(600, 222, 90, '#7c8a8e');
  s += `<path d="M330 220 L330 150 L570 150 L570 220Z" fill="${col}" ${K} ${sw(8)}/>`;
  s += dome(450, 152, 160, '#8e9ca0');
  s += `<path d="M330 120 Q450 40 570 120" fill="none" stroke="#fff" stroke-width="8" opacity=".35"/>`;
  for (let i = 0; i < 12; i++) s += `<rect x="${336 + i * 19}" y="132" width="8" height="14" fill="var(--ink)"/>`;
  for (let i = 0; i < 9; i++) s += `<path d="M${160 + i * 70} 440 L${160 + i * 70} 380 Q${178 + i * 70} 356 ${196 + i * 70} 380 L${196 + i * 70} 440Z" fill="#3a2a22"/>`;
  s += `<path d="M120 300 L140 280 M780 300 L760 280" ${K} ${sw(6)}/>`;
  return `<svg viewBox="0 0 900 480" overflow="visible">${s}</svg>`;
}
export function tower(w = 90, h = 200, col = 'var(--c1)', crenel = true) {
  let s = `<path d="M0 ${h} L0 20 L${w} 20 L${w} ${h}Z" fill="${col}" ${K} ${sw(7)}/>`;
  if (crenel) { const n = Math.max(3, Math.round(w / 26)); for (let i = 0; i < n; i++) s += `<rect x="${i * (w / n) + 2}" y="0" width="${w / n * .56}" height="22" fill="${col}" ${K} ${sw(5)}/>`; }
  s += `<rect x="${w / 2 - 7}" y="${h * .35}" width="14" height="26" rx="7" fill="var(--ink)"/>`;
  s += `<path d="M${w * .7} 20 L${w} 20 L${w} ${h} L${w * .7} ${h}Z" fill="#000" opacity=".13"/>`;
  return s;
}
export function galley(flag = 'var(--accent1)', sail = true, w = 520) {
  let s = `<path d="M10 150 Q260 210 510 140 L480 190 Q260 240 40 190Z" fill="#6b4a2e" ${K} ${sw(8)}/>`;
  for (let i = 0; i < 12; i++) s += `<path d="M${70 + i * 34} 192 L${50 + i * 34} 250" ${K} ${sw(5)}/>`;
  s += `<path d="M260 160 L260 20" ${K} ${sw(9)}/>`;
  if (sail) s += `<path d="M150 150 Q300 40 380 8 Q320 110 330 150Z" fill="#efe6d0" ${K} ${sw(7)}/>`;
  s += `<path d="M260 20 L260 -20 L310 -8 L260 4" fill="${flag}" ${K} ${sw(5)}/>`;
  return `<svg viewBox="0 -30 520 290" overflow="visible">${s}</svg>`;
}
export function carrack(flagCol = '#fff', cross = true) {
  let s = `<path d="M20 200 L40 120 L120 130 L120 150 L400 150 L400 110 L480 100 L500 200 Q260 290 20 200Z" fill="#7a5034" ${K} ${sw(8)}/>`;
  s += `<path d="M40 200 Q260 260 490 200" fill="none" ${K} ${sw(5)} opacity=".6"/>`;
  s += `<path d="M260 150 L260 -60 M380 110 L380 -10 M120 130 L120 20" ${K} ${sw(9)}/>`;
  s += `<path d="M180 -40 Q260 -60 340 -40 L330 100 Q260 90 190 100Z" fill="#efe6d0" ${K} ${sw(7)}/>`;
  s += `<path d="M330 0 Q380 -10 430 0 L425 80 L335 80Z" fill="#efe6d0" ${K} ${sw(6)}/>`;
  s += `<path d="M260 -60 L260 -100 L320 -88 L260 -76" fill="${flagCol}" ${K} ${sw(5)}/>`;
  if (cross) s += `<path d="M286 -96 L286 -80 M276 -88 L300 -88" stroke="var(--accent1)" stroke-width="6"/>`;
  return `<svg viewBox="0 -110 520 360" overflow="visible">${s}</svg>`;
}
export function tent(col = 'var(--accent1)', stripe = '#f4efe2', big = false) {
  const w = big ? 360 : 200, h = big ? 260 : 160;
  let s = `<path d="M0 ${h} L${w / 2} 0 L${w} ${h}Z" fill="${col}" ${K} ${sw(7)}/>`;
  for (let i = 1; i < 4; i++) s += `<path d="M${w / 2} 0 L${w * i / 4} ${h}" stroke="${stripe}" stroke-width="${big ? 14 : 9}" opacity=".8"/>`;
  s += `<path d="M0 ${h} L${w / 2} 0 L${w} ${h}Z" fill="none" ${K} ${sw(7)}/>`;
  s += `<path d="M${w / 2 - 22} ${h} L${w / 2} ${h - 60} L${w / 2 + 22} ${h}Z" fill="var(--ink)"/>`;
  s += `<path d="M${w / 2} 0 L${w / 2} -40 L${w / 2 + 40} -28 L${w / 2} -18" fill="${big ? 'var(--accent2)' : 'var(--accent1)'}" ${K} ${sw(4)}/>`;
  return `<svg viewBox="0 -45 ${w} ${h + 50}" overflow="visible">${s}</svg>`;
}
export function cannonSvg() {
  let s = `<path d="M60 240 L640 240 L620 290 L80 290Z" fill="#6b4a2e" ${K} ${sw(8)}/>`;
  s += `<path d="M90 140 Q70 200 100 240 L600 222 Q640 200 640 180 Q640 160 600 140Z" fill="#b8863b" ${K} ${sw(9)}/>`;
  s += `<path d="M110 150 L590 152" stroke="#e6c07a" stroke-width="10" opacity=".7" stroke-linecap="round"/>`;
  s += `<path d="M300 140 L300 226 M440 142 L440 222" ${K} ${sw(6)}/>`;
  s += `<ellipse cx="636" cy="180" rx="14" ry="42" fill="#3a2a1a" ${K} ${sw(6)}/>`;
  s += `<path d="M60 160 L90 150 L100 232 L64 226Z" fill="#8a6430" ${K} ${sw(7)}/>`;
  return `<svg viewBox="40 120 620 180" overflow="visible">${s}</svg>`;
}
export function ox() {
  let s = `<path d="M40 120 Q40 60 120 60 L260 60 Q300 60 310 90 L340 80 Q370 90 360 130 L320 140 Q300 150 290 140 L280 170 L270 240 L250 240 L250 170 L120 170 L110 240 L90 240 L80 170 Q40 160 40 120Z" fill="#8a6a4a" ${K} ${sw(7)}/>`;
  s += `<path d="M320 80 Q330 50 350 52 M330 84 Q350 66 372 72" fill="none" ${K} ${sw(6)}/><circle cx="340" cy="104" r="5" fill="var(--ink)"/>`;
  return `<svg viewBox="30 40 350 210" overflow="visible">${s}</svg>`;
}
export function horseRider(c) {
  let s = `<ellipse cx="300" cy="470" rx="200" ry="14" fill="var(--ink)" opacity=".18"/>`;
  s += `<path d="M150 260 Q140 200 220 190 L400 190 Q440 180 460 130 L500 90 Q540 80 560 110 L540 140 Q520 150 500 150 L470 220 Q460 280 420 290 L430 460 L405 460 L395 300 L230 300 L210 460 L185 460 L190 300 Q150 300 150 260Z" fill="#6a4a32" ${K} ${sw(8)}/>`;
  s += `<path d="M150 230 Q100 260 110 330 Q130 290 160 270Z" fill="#2a1d16" ${K} ${sw(6)}/>`;
  s += `<path d="M470 120 Q440 150 430 190" fill="none" stroke="#2a1d16" stroke-width="14"/>`;
  s += `<circle cx="520" cy="112" r="5" fill="var(--ink)"/>`;
  s += `<path d="M230 200 L380 200 L370 250 L240 250Z" fill="${c.trim}" ${K} ${sw(6)}/>`;
  // rider
  s += `<path d="M260 210 L250 40 Q300 20 350 40 L340 210Z" fill="${c.robe}" ${K} ${sw(8)}/>`;
  s += `<path d="M300 210 L320 300 L290 300Z" fill="${c.robe2}" ${K} ${sw(6)}/>`;
  s += `<path d="M340 60 Q400 80 430 130" fill="none" stroke="${c.robe2}" stroke-width="26" stroke-linecap="round"/><path d="M340 60 Q400 80 430 130" fill="none" ${K} ${sw(4)}/>`;
  s += `<ellipse cx="300" cy="0" rx="40" ry="46" fill="${SKIN}" ${K} ${sw(7)}/>`;
  s += `<circle cx="314" cy="-4" r="5" fill="var(--ink)"/>`;
  if (c.beard === 'short') s += `<path d="M266 10 Q270 50 300 50 Q330 50 336 14 Q320 30 300 30 Q280 30 266 10Z" fill="#2f241c" ${K} ${sw(5)}/>`;
  s += `<path d="M252 -22 Q248 -70 300 -72 Q352 -70 348 -22 Q300 -10 252 -22Z" fill="#f4efe2" ${K} ${sw(7)}/><path d="M290 -72 L300 -100 L310 -72Z" fill="var(--accent1)" ${K} ${sw(5)}/>`;
  return `<svg viewBox="80 -110 500 590" overflow="visible">${s}</svg>`;
}
export function flame(h = 1) {
  return `<path d="M50 200 Q0 150 20 90 Q30 120 45 110 Q30 60 60 0 Q70 60 90 70 Q100 40 96 20 Q140 90 110 160 Q100 200 50 200Z" fill="#e0662a" ${K} ${sw(6)}/><path d="M55 196 Q30 160 44 130 Q56 150 62 140 Q60 110 72 90 Q96 140 84 170 Q76 196 55 196Z" fill="var(--accent2)"/>`;
}
export const smoke = `<g fill="#6b6460" opacity=".55"><circle cx="60" cy="60" r="50"/><circle cx="120" cy="40" r="60"/><circle cx="180" cy="70" r="46"/></g>`;

/* ---------------- symbols block ---------------- */
export function castSymbols() {
  let s = '';
  for (const [k, o] of Object.entries(CAST)) {
    s += person(k, o);
    s += person(k + '-q', { ...o, q: 1 });
  }
  s += person('giustinianiHurt', { ...CAST.giustiniani, brow: 'sad' });
  s += person('constantineBare', { ...CAST.constantine, hat: 'none', cape: null, loros: 0, robe: '#7a6a5a', robe2: '#6a5a4a', armor: 1, brow: 'angry' });
  s += person('constantineBare-q', { ...CAST.constantine, hat: 'none', cape: null, loros: 0, robe: '#7a6a5a', robe2: '#6a5a4a', armor: 1, brow: 'angry', q: 1 });
  s += person('mehmedAngry', { ...CAST.mehmed, brow: 'angry' });
  s += person('mehmedAngry-q', { ...CAST.mehmed, brow: 'angry', q: 1 });
  const sym = (id, vb, inner) => `<symbol id="${id}" viewBox="${vb}" overflow="visible">${inner}</symbol>`;
  s += sym('flame', '0 0 140 200', flame());
  s += sym('smoke', '0 0 240 120', smoke);
  s += sym('hagia', '0 0 900 480', hagia(false).replace(/^<svg[^>]*>|<\/svg>$/g, ''));
  s += sym('hagiaM', '0 0 900 480', hagia(true).replace(/^<svg[^>]*>|<\/svg>$/g, ''));
  s += sym('galley', '0 -30 520 290', galley().replace(/^<svg[^>]*>|<\/svg>$/g, ''));
  s += sym('galleyNS', '0 -30 520 290', galley('var(--accent1)', false).replace(/^<svg[^>]*>|<\/svg>$/g, ''));
  s += sym('carrack', '0 -110 520 360', carrack().replace(/^<svg[^>]*>|<\/svg>$/g, ''));
  s += sym('carrackV', '0 -110 520 360', carrack('var(--accent1)', false).replace(/^<svg[^>]*>|<\/svg>$/g, ''));
  s += sym('tent', '0 -45 200 210', tent().replace(/^<svg[^>]*>|<\/svg>$/g, ''));
  s += sym('tentW', '0 -45 200 210', tent('#f4efe2', 'var(--accent1)').replace(/^<svg[^>]*>|<\/svg>$/g, ''));
  s += sym('tentBig', '0 -45 360 310', tent('var(--accent1)', 'var(--accent2)', true).replace(/^<svg[^>]*>|<\/svg>$/g, ''));
  s += sym('cannon', '40 120 620 180', cannonSvg().replace(/^<svg[^>]*>|<\/svg>$/g, ''));
  s += sym('ox', '30 40 350 210', ox().replace(/^<svg[^>]*>|<\/svg>$/g, ''));
  s += sym('riderM', '80 -110 500 590', horseRider(CAST.mehmed).replace(/^<svg[^>]*>|<\/svg>$/g, ''));
  s += sym('ball', '-50 -50 100 100', `<circle r="44" fill="#9a948a" ${K} ${sw(7)}/><path d="M-20 -24 Q-6 -34 10 -30" stroke="#fff" stroke-width="7" opacity=".4" fill="none" stroke-linecap="round"/>`);
  s += sym('flash', '-100 -100 200 200', `<path d="M0 -95 L22 -30 L90 -40 L38 8 L80 70 L10 40 L-20 95 L-30 30 L-95 40 L-40 -5 L-80 -60 L-15 -35Z" fill="#ffe08a" ${K} ${sw(6)}/><circle r="34" fill="#fff6d0"/>`);
  s += sym('arrowR', '0 0 200 60', `<path d="M0 22 L140 22 L140 0 L200 30 L140 60 L140 38 L0 38Z" fill="#f4efe2" ${K} ${sw(6)}/>`);
  s += sym('barrel', '0 0 80 100', `<path d="M8 10 Q0 50 8 90 L72 90 Q80 50 72 10Z" fill="#8a5a3b" ${K} ${sw(6)}/><path d="M4 32 h72 M4 68 h72" ${K} ${sw(5)}/>`);
  s += sym('ladder', '0 0 80 400', `<path d="M10 0 L10 400 M70 0 L70 400" ${K} ${sw(9)}/>` + Array.from({ length: 9 }, (_, i) => `<path d="M10 ${20 + i * 44} L70 ${20 + i * 44}" ${K} ${sw(7)}/>`).join(''));
  s += sym('banner', '0 0 200 300', `<path d="M10 300 L10 0" ${K} ${sw(9)}/><path d="M10 10 Q100 -10 190 20 Q150 60 190 100 Q100 80 10 100Z" fill="var(--accent1)" ${K} ${sw(6)}/><path d="M90 40 a22 22 0 1 0 14 40 a17 17 0 1 1 -14 -40Z" fill="#f4efe2"/>`);
  s += sym('bannerB', '0 0 200 300', `<path d="M10 300 L10 0" ${K} ${sw(9)}/><path d="M10 10 L190 10 L190 110 L10 110Z" fill="var(--c4)" ${K} ${sw(6)}/><path d="M100 22 v76 M60 60 h80" stroke="var(--accent2)" stroke-width="12"/>`);
  s += sym('crownObj', '0 0 300 200', `<path d="M40 170 Q30 60 150 50 Q270 60 260 170Z" fill="var(--accent2)" ${K} ${sw(9)}/><path d="M36 150 L264 150 L264 180 L36 180Z" fill="#c4861c" ${K} ${sw(7)}/><circle cx="150" cy="100" r="18" fill="var(--accent1)" ${K} ${sw(5)}/><circle cx="90" cy="120" r="10" fill="#f4efe2" ${K} ${sw(4)}/><circle cx="210" cy="120" r="10" fill="#f4efe2" ${K} ${sw(4)}/><path d="M150 50 L150 20 M136 34 h28" ${K} ${sw(8)}/>`);
  s += sym('scrollObj', '0 0 900 600', `<path d="M80 40 L820 40 L820 560 L80 560Z" fill="#f4ead2" ${K} ${sw(9)}/><rect x="40" y="10" width="820" height="50" rx="25" fill="#d9c08f" ${K} ${sw(9)}/><rect x="40" y="540" width="820" height="50" rx="25" fill="#d9c08f" ${K} ${sw(9)}/>`);
  s += sym('seal', '-60 -60 120 120', `<path d="M0 -54 Q30 -58 44 -32 Q62 -8 48 22 Q40 56 0 54 Q-40 58 -50 24 Q-62 -10 -40 -36 Q-26 -56 0 -54Z" fill="var(--accent1)" ${K} ${sw(6)}/><circle r="26" fill="none" stroke="#7a1f1a" stroke-width="6"/><path d="M-10 -10 L10 10 M10 -10 L-10 10" stroke="#7a1f1a" stroke-width="6"/>`);
  s += sym('drum', '0 0 220 200', `<path d="M10 60 Q10 190 110 196 Q210 190 210 60Z" fill="#8a5a3b" ${K} ${sw(8)}/><ellipse cx="110" cy="60" rx="100" ry="34" fill="#efe3c8" ${K} ${sw(8)}/><path d="M30 90 L80 190 M190 90 L140 190" ${K} ${sw(5)}/>`);
  s += sym('stick', '0 0 40 160', `<path d="M20 160 L20 20" stroke="#6b4a2e" stroke-width="12" stroke-linecap="round"/><circle cx="20" cy="18" r="16" fill="#efe3c8" ${K} ${sw(5)}/>`);
  s += sym('log', '0 0 300 40', `<rect x="0" y="4" width="300" height="32" rx="16" fill="#8a5a3b" ${K} ${sw(6)}/><ellipse cx="284" cy="20" rx="10" ry="14" fill="#c9a66b" ${K} ${sw(4)}/>`);
  s += sym('chainLink', '0 0 120 60', `<rect x="6" y="8" width="108" height="44" rx="22" fill="none" stroke="#3a3632" stroke-width="16"/><rect x="6" y="8" width="108" height="44" rx="22" fill="none" stroke="#7a756e" stroke-width="7"/>`);
  s += sym('lamp', '0 0 60 200', `<path d="M30 0 L30 120" stroke="var(--ink)" stroke-width="3"/><path d="M8 120 L52 120 L40 160 L20 160Z" fill="var(--accent2)" ${K} ${sw(4)}/><circle cx="30" cy="172" r="10" fill="#ffe08a"/>`);
  s += sym('candle', '0 0 30 120', `<rect x="8" y="40" width="14" height="80" fill="#f4efe2" ${K} ${sw(4)}/><path d="M15 6 Q24 24 15 36 Q6 24 15 6Z" fill="#ffcf5a"/><circle cx="15" cy="26" r="22" fill="#ffd77a" opacity=".25"/>`);
  s += sym('moon', '-100 -100 200 200', `<circle r="90" fill="#efe6c8" ${K} ${sw(7)}/><circle cx="-26" cy="-20" r="16" fill="#d8ccaa"/><circle cx="30" cy="24" r="22" fill="#d8ccaa"/><circle cx="20" cy="-40" r="10" fill="#d8ccaa"/>`);
  s += sym('minaret', '0 0 60 500', `<path d="M14 500 L18 120 L30 40 L42 120 L46 500Z" fill="#e8dcc0" ${K} ${sw(6)}/><path d="M8 200 h44 M8 330 h44" ${K} ${sw(8)}/>`);
  s += sym('arch', '0 0 300 500', `<path d="M0 500 L0 150 Q150 -20 300 150 L300 500 L250 500 L250 170 Q150 40 50 170 L50 500Z" fill="var(--c1)" ${K} ${sw(8)}/>`);
  s += sym('quill', '0 0 80 300', `<path d="M40 300 L44 100 Q80 40 60 0 Q20 40 30 100Z" fill="#f4efe2" ${K} ${sw(6)}/>`);
  s += sym('pick', '0 0 200 200', `<path d="M100 200 L100 40" stroke="#6b4a2e" stroke-width="14" stroke-linecap="round"/><path d="M10 60 Q100 0 190 60 Q100 30 10 60Z" fill="#777" ${K} ${sw(6)}/>`);
  s += sym('book', '0 0 200 120', `<path d="M0 20 L100 34 L200 20 L200 110 L100 120 L0 110Z" fill="#f4efe2" ${K} ${sw(7)}/><path d="M100 34 L100 120" ${K} ${sw(5)}/><path d="M20 50 L80 58 M20 70 L80 78 M120 58 L180 50 M120 78 L180 70" ${K} ${sw(3)} opacity=".5"/>`);
  return s;
}

export function gradients() {
  let s = '';
  for (const [k, [a, b]] of Object.entries(SKY)) s += `<linearGradient id="sky-${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  s += `<radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd77a" stop-opacity=".7"/><stop offset="1" stop-color="#ffd77a" stop-opacity="0"/></radialGradient>`;
  s += `<radialGradient id="glowR" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff7a3a" stop-opacity=".6"/><stop offset="1" stop-color="#ff7a3a" stop-opacity="0"/></radialGradient>`;
  s += `<radialGradient id="paperV" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#f3e8cf"/><stop offset="1" stop-color="#d9c49a"/></radialGradient>`;
  s += `<radialGradient id="darkV" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#3a2f28"/><stop offset="1" stop-color="#15110e"/></radialGradient>`;
  return s;
}
