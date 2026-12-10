// Scene recipes: each returns { svg, cam, sfx, trans, focus, camAmt, boil } for one 1920x1080 shot.
import { SEA, STONE, STONE2, CAST } from './art.mjs';
const K = 'stroke="var(--ink)" stroke-linejoin="round" stroke-linecap="round"';
const sw = n => `stroke-width="${n}"`;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
let SEED = 1;
const rnd = () => { SEED = (SEED * 16807) % 2147483647; return SEED / 2147483647; };
export const reseed = n => { SEED = n * 7919 + 13; };
const A = o => Object.entries(o || {}).filter(([, v]) => v !== undefined && v !== null && v !== '').map(([k, v]) => `data-${k}="${v}"`).join(' ');
export const use = (id, x, y, w, h, a = {}, extra = '') => `<use href="#${id}" x="${x}" y="${y}" width="${w}" height="${h}" ${A(a)} ${extra}/>`;

/* ---------- characters ---------- */
// figure: who, x (left), y (top), h, {q, flip, in, at, loop, move, eyes}
export function fig(who, x, y, h, o = {}) {
  const w = h / 2, id = who + (o.q ? '-q' : '');
  const inner = use(id, x, y, w, h) + use(id + '-eyes', x, y, w, h, { loop: o.noblink ? '' : 'blink', speed: o.bs || (0.8 + rnd() * .5) });
  const tr = o.flip ? `transform="matrix(-1 0 0 1 ${2 * x + w} 0)"` : '';
  return `<g ${tr} ${A({ in: o.in, at: o.at, len: o.len, loop: o.loop ?? 'breathe', move: o.move, 'move-at': o.moveAt, 'move-len': o.moveLen, origin: o.origin || '50% 100%', amp: o.amp, speed: o.speed, out: o.out, 'out-at': o.outAt })}>${inner}</g>`;
}
export function badge(label, sub, x = 130, y = 640, at = .5) {
  if (!label) return '';
  if (x < 170) x = 170;
  const w = Math.max(label.length * 29 + 80, (sub || '').length * 19 + 80);
  return `<g data-in="slide-right" data-at="${at}" data-len=".5">
    <rect x="${x}" y="${y}" width="${w}" height="${sub ? 118 : 80}" rx="6" fill="#1d1a16" opacity=".88"/>
    <rect x="${x}" y="${y}" width="10" height="${sub ? 118 : 80}" fill="var(--accent2)"/>
    <text x="${x + 34}" y="${y + 56}" font-family="Impact,'Arial Black',sans-serif" font-size="48" fill="#f4efe2" letter-spacing="2">${esc(label)}</text>
    ${sub ? `<text x="${x + 36}" y="${y + 96}" font-family="Georgia,serif" font-size="28" fill="var(--accent2)" letter-spacing="3">${esc(sub)}</text>` : ''}</g>`;
}
export function yearPill(y, at = .2) {
  if (!y) return '';
  const w = String(y).length * 30 + 80;
  return `<g data-in="pop" data-at="${at}"><rect x="150" y="96" width="${w}" height="76" rx="38" fill="#1d1a16" opacity=".9" stroke="var(--accent2)" stroke-width="4"/>
  <text x="${150 + w / 2}" y="150" text-anchor="middle" font-family="Impact,'Arial Black',sans-serif" font-size="46" fill="#ffd84a" letter-spacing="2">${esc(y)}</text></g>`;
}
const T = (x, y, s, size = 40, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.anchor || 'middle'}" font-family="${o.serif ? 'Georgia,serif' : "Impact,'Arial Black',sans-serif"}" font-size="${size}" fill="${o.fill || 'var(--ink)'}" ${o.italic ? 'font-style="italic"' : ''} letter-spacing="${o.ls ?? 2}" ${o.rot ? `transform="rotate(${o.rot} ${x} ${y})"` : ''} ${o.stroke ? `stroke="${o.stroke}" stroke-width="${o.sw || 8}" paint-order="stroke"` : ''} ${A(o.a)}>${esc(s)}</text>`;

/* ---------- skies, ground, sets ---------- */
const sky = tod => `<rect width="1920" height="1080" fill="url(#sky-${tod})"/>` +
  (tod === 'night' ? Array.from({ length: 40 }, () => `<circle cx="${rnd() * 1920}" cy="${rnd() * 500}" r="${1.5 + rnd() * 2.5}" fill="#f4efe2" opacity="${.4 + rnd() * .5}"/>`).join('') + `<use href="#moon" x="1500" y="90" width="150" height="150"/>` : '') +
  (tod === 'day' ? `<circle cx="1560" cy="190" r="80" fill="#f6e2a2" opacity=".85"/>` + clouds() : '') +
  (tod === 'dusk' || tod === 'dawn' ? `<circle cx="${tod === 'dawn' ? 1500 : 420}" cy="520" r="130" fill="#f3c27a" opacity=".8"/>` : '');
const clouds = () => [[220, 170, 1], [900, 120, .8], [1250, 240, .7]].map(([x, y, s]) => `<g data-loop="drift" data-speed="${.6 + rnd()}"><path d="M${x} ${y} q30 -50 80 -30 q30 -40 80 0 q50 -10 50 30 q20 30 -20 34 h-170 q-40 -4 -20 -34z" fill="#f4efe2" opacity=".85" ${K} ${sw(5)} transform="scale(${s})" transform-origin="${x} ${y}"/></g>`).join('');
const hills = (y, col, amp = 60, seed = 0) => { let d = `M0 ${y}`; for (let x = 0; x <= 1920; x += 160) d += ` Q${x + 80} ${y - amp * (.4 + ((x * 7 + seed) % 11) / 11)} ${x + 160} ${y}`; return `<path d="${d} L1920 1080 L0 1080Z" fill="${col}" ${K} ${sw(7)}/>`; };

function skyline(tod, o = {}) {
  let s = sky(tod);
  s += hills(560, tod === 'night' ? '#2a2f45' : tod === 'fire' ? '#4a2a22' : '#9aa59a', 50, 3);
  const st = STONE[tod], st2 = STONE2[tod];
  // houses
  for (let i = 0; i < 26; i++) { const x = i * 76 + rnd() * 20 - 20, h = 90 + rnd() * 120, y = 760 - h; s += `<path d="M${x} 760 L${x} ${y} L${x + 36} ${y - 34} L${x + 72} ${y} L${x + 72} 760Z" fill="${i % 3 ? st : st2}" ${K} ${sw(5)}/>`; if (tod === 'night' && rnd() > .4) s += `<rect x="${x + 28}" y="${y + 30}" width="14" height="18" fill="#ffd77a" data-loop="flicker"/>`; }
  s += `<use href="#${o.ottoman ? 'hagiaM' : 'hagia'}" x="560" y="${o.hagia ? 240 : 330}" width="${o.hagia ? 820 : 640}" height="${o.hagia ? 437 : 341}"/>`;
  for (const [x, r] of [[200, 60], [1500, 70], [1720, 50]]) s += `<path d="M${x - r} 700 Q${x - r} ${700 - r * 1.2} ${x} ${700 - r * 1.25} Q${x + r} ${700 - r * 1.2} ${x + r} 700Z" fill="#7c8a8e" ${K} ${sw(6)}/><rect x="${x - r}" y="700" width="${r * 2}" height="60" fill="${st}" ${K} ${sw(6)}/>`;
  if (o.ottoman) for (const x of [180, 1440, 1780]) s += use('minaret', x, 300, 50, 440);
  // sea walls
  s += `<path d="M0 760 L1920 760 L1920 830 L0 830Z" fill="${st2}" ${K} ${sw(7)}/>`;
  for (let x = 40; x < 1920; x += 240) s += `<g transform="translate(${x} 700)">${towerS(70, 130, st)}</g>`;
  s += `<rect y="830" width="1920" height="250" fill="${SEA[tod]}"/>`;
  for (let i = 0; i < 9; i++) s += `<path d="M${rnd() * 1800} ${880 + rnd() * 180} q20 -10 40 0 t40 0" fill="none" stroke="#f4efe2" stroke-width="4" opacity=".4" data-loop="sway"/>`;
  if (tod === 'fire') { for (let i = 0; i < 9; i++) s += use('flame', 80 + i * 210 + rnd() * 60, 520 + rnd() * 140, 100 + rnd() * 60, 150 + rnd() * 80, { loop: 'flicker', speed: 1 + rnd() }); for (let i = 0; i < 6; i++) s += use('smoke', i * 330, 180 + rnd() * 160, 420, 210, { loop: 'drift float', speed: .6 + rnd() }); }
  if (o.empty) for (let i = 0; i < 6; i++) s += `<path d="M${100 + i * 300} 760 l30 -40 l20 20 l30 -50 l20 70Z" fill="#7a6a4a" ${K} ${sw(5)}/>`;
  return s;
}
function towerS(w, h, col) {
  let s = `<path d="M0 ${h} L0 20 L${w} 20 L${w} ${h}Z" fill="${col}" ${K} ${sw(6)}/>`;
  const n = 3; for (let i = 0; i < n; i++) s += `<rect x="${i * (w / n) + 2}" y="2" width="${w / n * .55}" height="20" fill="${col}" ${K} ${sw(5)}/>`;
  s += `<rect x="${w / 2 - 6}" y="${h * .4}" width="12" height="22" rx="6" fill="var(--ink)"/><path d="M${w * .68} 20 L${w} 20 L${w} ${h} L${w * .68} ${h}Z" fill="#000" opacity=".14"/>`;
  return s;
}
// the land walls, front view. state: intact|damaged|repair ; returns svg string
function wallsSet(tod, state = 'intact', o = {}) {
  let s = sky(tod);
  const st = STONE[tod], st2 = STONE2[tod];
  s += hills(470, tod === 'night' ? '#262b40' : '#a6ab98', 40, 5);
  // inner wall
  s += `<rect x="0" y="330" width="1920" height="300" fill="${st2}" ${K} ${sw(8)}/>`;
  for (let x = 60; x < 1920; x += 380) s += `<g transform="translate(${x} 200)">${towerS(150, 430, st2)}</g>`;
  // outer wall
  s += `<rect x="0" y="560" width="1920" height="250" fill="${st}" ${K} ${sw(8)}/>`;
  for (let x = 0; x < 1920; x += 48) s += `<rect x="${x + 4}" y="540" width="28" height="24" fill="${st}" ${K} ${sw(5)}/>`;
  for (let x = 250; x < 1920; x += 380) s += `<g transform="translate(${x} 470)">${towerS(110, 340, st)}</g>`;
  for (let i = 0; i < 40; i++) s += `<path d="M${rnd() * 1900} ${600 + rnd() * 190} h${30 + rnd() * 40}" stroke="var(--ink)" stroke-width="3" opacity=".25"/>`;
  if (state === 'damaged' || state === 'repair' || state === 'breach') {
    for (const gx of [520, 1300]) s += `<path d="M${gx - 150} 540 L${gx - 110} 640 L${gx - 60} 600 L${gx} 700 L${gx + 60} 610 L${gx + 120} 660 L${gx + 160} 540Z" fill="url(#sky-${tod})"/><path d="M${gx - 150} 540 L${gx - 110} 640 L${gx - 60} 600 L${gx} 700 L${gx + 60} 610 L${gx + 120} 660 L${gx + 160} 540" fill="none" ${K} ${sw(7)}/><path d="M${gx - 220} 810 Q${gx} 640 ${gx + 230} 810Z" fill="${st2}" ${K} ${sw(7)}/>` + Array.from({ length: 8 }, () => `<circle cx="${gx - 160 + rnd() * 320}" cy="${760 + rnd() * 40}" r="${10 + rnd() * 16}" fill="${st}" ${K} ${sw(4)}/>`).join('');
  }
  if (state === 'repair') for (const gx of [520, 1300]) { for (let i = 0; i < 5; i++) s += use('barrel', gx - 130 + i * 56, 640 - (i % 2) * 30, 60, 76, { in: 'drop', at: .3 + i * .25 }); s += `<path d="M${gx - 160} 650 ${Array.from({ length: 10 }, (_, i) => `L${gx - 160 + i * 34} ${600 + (i % 2) * 14}`).join(' ')}" fill="none" stroke="#6b4a2e" stroke-width="14" data-in="draw" data-at="1"/>`; }
  // moat + ground
  s += `<rect x="0" y="810" width="1920" height="40" fill="${st2}" ${K} ${sw(6)}/>`;
  s += `<rect x="0" y="850" width="1920" height="80" fill="${o.sea ? SEA[tod] : (tod === 'night' ? '#1e2a3a' : '#5a7474')}" ${K} ${sw(6)}/>`;
  if (o.sea) s += `<rect x="0" y="930" width="1920" height="150" fill="${SEA[tod]}"/>`;
  else s += `<rect x="0" y="930" width="1920" height="150" fill="${tod === 'night' ? '#2a2a30' : '#8a7a54'}" ${K} ${sw(6)}/>`;
  return s;
}
function campSet(tod = 'day', o = {}) {
  let s = sky(tod) + hills(600, tod === 'night' ? '#2a2f45' : '#b9a878', 70, 2);
  for (let row = 0; row < 3; row++) for (let i = 0; i < 11; i++) { const x = i * 190 - 60 + row * 70 + rnd() * 40, y = 470 + row * 90; s += use(rnd() > .4 ? 'tent' : 'tentW', x, y, 170 - row * 0 + 20 * row, 170 + 20 * row); }
  s += hills(820, tod === 'night' ? '#20222e' : '#a08a58', 30, 9);
  for (let i = 0; i < 5; i++) s += use('banner', 150 + i * 400, 420, 90, 140, { loop: 'sway', speed: .7 + rnd() });
  if (o.fires || tod === 'night') for (let i = 0; i < 7; i++) s += `<circle cx="${120 + i * 280}" cy="880" r="90" fill="url(#glowR)"/>` + use('flame', 90 + i * 280, 800, 60, 90, { loop: 'flicker', speed: 1 + rnd() });
  return s;
}
function interior(kind) {
  if (kind === 'palace') {
    let s = `<rect width="1920" height="1080" fill="#2f5a5a"/>`;
    for (let x = 0; x < 1920; x += 80) for (let y = 0; y < 760; y += 80) s += `<path d="M${x + 40} ${y + 8} L${x + 72} ${y + 40} L${x + 40} ${y + 72} L${x + 8} ${y + 40}Z" fill="#3f7272" opacity=".7"/>`;
    s += use('arch', 160, 140, 380, 640) + use('arch', 1380, 140, 380, 640);
    s += `<path d="M700 0 Q760 400 680 760 L820 760 Q780 380 800 0Z M1220 0 Q1160 400 1240 760 L1100 760 Q1140 380 1120 0Z" fill="var(--accent1)" ${K} ${sw(7)}/>`;
    s += `<rect y="760" width="1920" height="320" fill="#8a5a3b" ${K} ${sw(8)}/><path d="M300 860 L1620 860 L1720 1080 L200 1080Z" fill="var(--accent1)" ${K} ${sw(7)}/><path d="M360 900 L1560 900 L1630 1060 L290 1060Z" fill="none" stroke="var(--accent2)" stroke-width="8"/>`;
    return s;
  }
  if (kind === 'palaceByz') {
    let s = `<rect width="1920" height="1080" fill="#3b304b"/>`;
    for (let i = 0; i < 200; i++) s += `<rect x="${rnd() * 1920}" y="${rnd() * 760}" width="10" height="10" fill="var(--accent2)" opacity="${.15 + rnd() * .3}"/>`;
    for (const x of [140, 760, 1380]) s += `<path d="M${x} 760 L${x} 300 Q${x + 200} 80 ${x + 400} 300 L${x + 400} 760" fill="none" stroke="var(--accent2)" stroke-width="22"/><path d="M${x} 760 L${x} 300 Q${x + 200} 80 ${x + 400} 300 L${x + 400} 760" fill="none" ${K} ${sw(6)}/>`;
    s += `<rect y="760" width="1920" height="320" fill="#6b5a4a" ${K} ${sw(8)}/>` + Array.from({ length: 12 }, (_, i) => `<path d="M${i * 170} 760 L${i * 170 - 200} 1080" stroke="var(--ink)" stroke-width="4" opacity=".3"/>`).join('');
    return s;
  }
  if (kind === 'forge') {
    let s = `<rect width="1920" height="1080" fill="url(#darkV)"/><circle cx="1400" cy="640" r="520" fill="url(#glowR)"/>`;
    s += `<path d="M1150 900 L1250 420 L1550 420 L1650 900Z" fill="#4a3a32" ${K} ${sw(8)}/><path d="M1300 700 Q1400 560 1500 700Z" fill="#ff8a3a"/>` + use('flame', 1330, 560, 140, 160, { loop: 'flicker' });
    s += `<rect y="900" width="1920" height="180" fill="#2a211b" ${K} ${sw(7)}/>`;
    for (let i = 0; i < 10; i++) s += `<circle cx="${1300 + rnd() * 250}" cy="${400 + rnd() * 200}" r="4" fill="#ffd77a" data-loop="float flicker" data-speed="${1 + rnd() * 2}"/>`;
    return s;
  }
  if (kind === 'church') {
    let s = `<rect width="1920" height="1080" fill="#3a2f28"/><path d="M260 1080 L260 420 Q960 -140 1660 420 L1660 1080Z" fill="#6b5236" ${K} ${sw(9)}/><path d="M400 1080 L400 470 Q960 40 1520 470 L1520 1080Z" fill="#8a6a44" ${K} ${sw(8)}/>`;
    for (let i = 0; i < 40; i++) s += `<rect x="${500 + rnd() * 920}" y="${160 + rnd() * 300}" width="9" height="9" fill="var(--accent2)" opacity="${.3 + rnd() * .5}"/>`;
    for (let i = 0; i < 16; i++) s += `<rect x="${560 + i * 50}" y="250" width="16" height="40" rx="8" fill="#ffe9a8" opacity=".8"/>`;
    s += `<rect y="900" width="1920" height="180" fill="#4a3a2c" ${K} ${sw(7)}/>`;
    for (let i = 0; i < 7; i++) s += use('lamp', 340 + i * 200, 0, 60, 200 + (i % 3) * 60, { loop: 'sway', amp: .4, speed: .4 + rnd() * .3 });
    return s;
  }
  if (kind === 'paper') return `<rect width="1920" height="1080" fill="url(#paperV)"/><rect x="60" y="60" width="1800" height="960" fill="none" stroke="var(--c2)" stroke-width="5" opacity=".5"/><rect x="80" y="80" width="1760" height="920" fill="none" stroke="var(--c2)" stroke-width="2" opacity=".5"/>`;
  if (kind === 'shore') return sky('day') + `<rect y="560" width="1920" height="520" fill="${SEA.day}"/>` + use('carrack', 700, 380, 300, 210, { loop: 'bob', amp: .5 }) + use('galley', 1200, 470, 260, 145, { loop: 'bob' }) + `<path d="M0 820 Q600 760 1920 860 L1920 1080 L0 1080Z" fill="#c9a66b" ${K} ${sw(8)}/>`;
}
function setBg(set) {
  switch (set) {
    case 'wallsDay': return wallsSet('day');
    case 'wallsNight': return wallsSet('night');
    case 'wallsDawn': return wallsSet('dawn', 'damaged');
    case 'camp': return campSet('day');
    case 'campNight': return campSet('night');
    case 'city': return skyline('day', { ottoman: 0 });
    default: return interior(set);
  }
}

/* ---------- maps ---------- */
const LAND = '#e2cd9c', LAND2 = '#d2b27a', WATER = '#7fa3a8';
const label = (x, y, s, size = 34, o = {}) => T(x, y, s, size, { fill: 'var(--ink)', stroke: '#efe3c8', sw: 7, ls: 4, ...o });
const water = d => `<path d="${d}" fill="${WATER}" ${K} ${sw(6)}/>`;
const waves = (n, box) => Array.from({ length: n }, () => `<path d="M${box[0] + rnd() * box[2]} ${box[1] + rnd() * box[3]} q14 -8 28 0 t28 0" fill="none" stroke="#e8f0ee" stroke-width="3" opacity=".6"/>`).join('');
const route = (d, col = 'var(--accent1)', at = .4, len = 1.6, dash = true, w = 12) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" ${dash ? 'stroke-dasharray="26 16"' : ''} stroke-linecap="round" data-in="draw" data-at="${at}" data-len="${len}"/>`;
const pin = (x, y, col = 'var(--accent1)', at = .3, txt = '', size = 34, dy = -40) => `<g data-in="pop" data-at="${at}"><circle cx="${x}" cy="${y}" r="16" fill="${col}" ${K} ${sw(6)} data-loop="pulse"/>${txt ? label(x, y + dy, txt, size) : ''}</g>`;
function mapCity(layers, tod = 'day') {
  let s = `<rect width="1920" height="1080" fill="${LAND}"/>`;
  for (let i = 0; i < 60; i++) s += `<circle cx="${rnd() * 1920}" cy="${rnd() * 1080}" r="${2 + rnd() * 4}" fill="#b89a64" opacity=".35"/>`;
  s += water('M0 900 Q500 850 900 860 Q1300 870 1570 770 L1920 700 L1920 1080 L0 1080Z');
  s += water('M1560 0 L1770 0 Q1700 300 1730 500 Q1750 640 1920 700 L1570 770 Q1650 600 1610 420 Q1570 250 1560 0Z');
  s += water('M1610 250 Q1300 210 1000 180 Q720 130 430 10 L410 50 Q700 190 990 255 Q1300 320 1620 380Z');
  s += waves(30, [0, 900, 1900, 170]) + waves(10, [1580, 50, 140, 600]);
  // city body
  s += `<path d="M470 62 Q700 190 990 255 Q1300 320 1610 380 Q1640 560 1570 770 Q1300 870 900 860 Q640 852 470 872Z" fill="#ead7a8" ${K} ${sw(6)}/>`;
  for (let i = 0; i < 90; i++) { const x = 520 + rnd() * 1040, y = 320 + rnd() * 500; if (y > 250 + (x - 470) * .25) s += `<rect x="${x}" y="${y}" width="${10 + rnd() * 14}" height="${8 + rnd() * 10}" fill="#c4a57a" opacity=".7"/>`; }
  s += `<g transform="translate(1330 470)"><path d="M-40 30 Q-40 -26 0 -30 Q40 -26 40 30Z" fill="#8e9ca0" ${K} ${sw(5)}/><rect x="-50" y="28" width="100" height="22" fill="#c98f6a" ${K} ${sw(5)}/></g>`;
  // land walls (triple line)
  const wall = 'M470 62 Q500 300 492 480 Q486 700 470 872';
  s += `<path d="${wall}" fill="none" stroke="#6b5236" stroke-width="22"/><path d="${wall}" fill="none" stroke="var(--ink)" stroke-width="6" stroke-dasharray="4 18" transform="translate(-26 0)"/><path d="${wall}" fill="none" ${K} ${sw(4)} transform="translate(-50 0)" opacity=".6"/>`;
  s += `<path d="M490 80 Q990 280 1600 395 Q1630 560 1560 760 Q1300 855 900 850 Q640 845 480 862" fill="none" stroke="#6b5236" stroke-width="8" stroke-dasharray="14 8"/>`;
  const has = k => layers.includes(k);
  if (has('labels') || has('walls') || has('chain')) s += label(1050, 600, 'CONSTANTINOPLE', 52) + label(760, 925, 'SEA OF MARMARA', 34, { fill: '#1f3a40' }) + label(1000, 232, 'GOLDEN HORN', 28, { rot: 14, fill: '#1f3a40' }) + label(1668, 200, 'BOSPHORUS', 30, { rot: 80, fill: '#1f3a40' });
  if (has('labels')) s += label(1850, 560, 'ASIA', 34, { rot: 90 }) + label(220, 480, 'THRACE', 34);
  if (has('landwall')) s += `<path d="${wall}" fill="none" stroke="var(--accent1)" stroke-width="16" data-in="draw" data-at=".4" data-len="1.6"/>` + label(330, 640, 'LAND WALLS', 34, { a: { in: 'fade', at: 1.6 } });
  if (has('walls')) s += `<path d="${wall}" fill="none" stroke="var(--accent2)" stroke-width="10" data-loop="pulse"/>`;
  if (has('army')) { let g = ''; for (let i = 0; i < 70; i++) { const y = 90 + rnd() * 760, x = 120 + rnd() * 250; g += `<rect x="${x}" y="${y}" width="16" height="16" fill="var(--accent1)" ${K} ${sw(3)}/>`; } s += `<g data-in="wipe" data-at=".3" data-len="1.2">${g}</g>` + label(250, 890, 'OTTOMAN ARMY', 32, { fill: 'var(--accent1)', a: { in: 'fade', at: 1.2 } }); }
  if (has('tent')) s += use('tentBig', 260, 400, 130, 130, { in: 'drop', at: 1 }) + pin(492, 520, 'var(--accent2)', 1.4, 'ST ROMANUS GATE', 28, 80);
  if (has('defense')) for (let i = 0; i < 8; i++) s += `<circle cx="${500 + Math.sin(i) * 6}" cy="${130 + i * 95}" r="14" fill="var(--c4)" ${K} ${sw(4)} data-in="pop" data-at="${.5 + i * .12}"/>`;
  if (has('chain')) s += `<path d="M1500 300 L1560 205" fill="none" stroke="#2a2622" stroke-width="12" stroke-dasharray="10 8" data-in="draw" data-at=".6" data-len="1"/>` + label(1650, 140, 'THE CHAIN', 30, { a: { in: 'fade', at: 1.2 } });
  if (has('galata')) s += `<path d="M1180 40 Q1350 10 1520 60 Q1500 170 1420 200 Q1300 190 1180 160Z" fill="#d8c08a" ${K} ${sw(5)} data-in="fade" data-at=".3"/>` + label(1350, 120, 'GALATA', 34, { a: { in: 'pop', at: .6 } }) + `<path d="M900 120 Q1000 20 1180 60" fill="none" stroke="#8a6a44" stroke-width="10" data-in="draw" data-at=".9"/>` + label(980, 70, 'HILLS', 26, { a: { in: 'fade', at: 1.2 } });
  if (has('fourships')) { s += route('M1200 1000 Q1500 900 1600 600 Q1620 420 1500 330 Q1400 290 1300 290', '#f4efe2', .2, 2.4); s += use('carrackV', 1380, 230, 120, 84, { in: 'pop', at: 2.6 }); }
  if (has('overland')) { s += route('M1700 140 Q1550 10 1300 20 Q1050 30 930 170', 'var(--accent1)', .3, 2.2, true, 16); for (let i = 0; i < 4; i++) s += use('galleyNS', 1560 - i * 170, 40 - (i % 2) * 20, 140, 78, { in: 'pop', at: .6 + i * .4 }); s += use('galley', 820, 160, 150, 84, { in: 'pop', at: 2.5 }); }
  if (has('crusade')) { for (let i = 0; i < 4; i++) s += use('carrack', 900 + i * 150, 130 - i * 10, 120, 84, { in: 'slide-left', at: .3 + i * .2, loop: 'bob' }); s += route('M1100 230 Q1000 300 900 300', 'var(--accent1)', 1.2, 1, false, 14); }
  if (has('waves')) for (let i = 0; i < 3; i++) s += `<path d="M120 ${360 + i * 110} Q300 ${420 + i * 60} 470 520" fill="none" stroke="var(--accent1)" stroke-width="${22 - i * 4}" stroke-linecap="round" data-in="draw" data-at="${.3 + i * .6}" data-len=".9"/>` + label(110, 350 + i * 110, ['WAVE 1', 'WAVE 2', 'WAVE 3'][i], 26, { anchor: 'start', a: { in: 'fade', at: .3 + i * .6 } });
  return s;
}
function mapRegion(layers) {
  let s = `<rect width="1920" height="1080" fill="${LAND}"/>`;
  s += water('M1010 470 Q1050 200 1350 140 Q1700 100 1880 200 Q1940 380 1800 470 Q1500 540 1300 470 Q1150 430 1080 500Z');
  s += water('M920 545 Q960 515 1020 520 Q1070 530 1060 565 Q1000 590 930 580Z');
  s += water('M930 590 Q860 640 800 640 Q700 600 640 700 Q600 820 560 900 L520 1080 L1300 1080 Q1200 960 1100 900 Q980 860 960 760 Q960 680 930 590Z');
  s += water('M0 900 Q200 860 420 960 Q500 1000 520 1080 L0 1080Z');
  s += water('M1300 1080 Q1500 960 1920 980 L1920 1080Z');
  s += waves(40, [560, 620, 700, 420]) + waves(20, [1100, 160, 700, 280]);
  const has = k => layers.includes(k);
  const BALKANS = 'M180 140 Q500 100 900 180 Q1000 300 1000 460 Q960 520 920 545 Q880 600 800 630 Q700 600 640 680 Q560 760 520 860 Q420 820 300 700 Q200 500 180 140Z';
  const ANATOLIA = 'M1070 540 Q1150 470 1300 500 Q1600 560 1780 520 Q1820 700 1700 860 Q1500 930 1300 950 Q1150 900 1080 820 Q1000 740 980 640 Q1000 570 1070 540Z';
  const OSMAN = 'M1060 560 Q1120 530 1220 560 Q1260 640 1200 700 Q1100 700 1060 640Z';
  if (has('ottoman1350')) s += `<path d="${OSMAN}" fill="var(--accent1)" opacity=".75" ${K} ${sw(6)} data-in="pop" data-at=".5"/>` + label(1240, 760, 'OTTOMANS', 34, { fill: 'var(--accent1)' });
  if (has('ottoman1450') || has('ottoman1453')) s += `<g data-in="wipe" data-at=".2" data-len="1.6"><path d="${BALKANS}" fill="var(--accent1)" opacity=".7" ${K} ${sw(6)}/><path d="${ANATOLIA}" fill="var(--accent1)" opacity=".7" ${K} ${sw(6)}/></g>` + label(470, 300, 'OTTOMAN EMPIRE', 46, { fill: '#7a1f1a' }) + label(1400, 720, 'ANATOLIA', 36);
  s += label(1450, 320, 'BLACK SEA', 40, { fill: '#1f3a40' }) + label(820, 860, 'AEGEAN', 32, { fill: '#1f3a40' });
  if (has('byzRemnant')) s += `<circle cx="965" cy="530" r="70" fill="none" stroke="var(--accent2)" stroke-width="8" data-in="draw" data-at="1" data-loop="pulse"/><circle cx="965" cy="530" r="18" fill="var(--c4)" ${K} ${sw(5)}/>` + label(965, 440, 'CONSTANTINOPLE', 34, { a: { in: 'fade', at: 1.2 } });
  else s += `<circle cx="965" cy="530" r="16" fill="${has('ottoman1453') ? 'var(--accent1)' : 'var(--c4)'}" ${K} ${sw(5)}/>` + label(965, 480, 'CONSTANTINOPLE', 30);
  if (has('march')) for (let i = 0; i < 4; i++) s += `<path d="M${[400, 600, 700, 1300][i]} ${[300, 520, 200, 700][i]} Q${(965 + [400, 600, 700, 1300][i]) / 2} ${[400, 560, 380, 600][i]} ${935 + (i > 2 ? 60 : 0)} ${530}" fill="none" stroke="#1d1a16" stroke-width="12" stroke-dasharray="20 12" data-in="draw" data-at="${.4 + i * .3}" data-len="1.2"/>`;
  if (has('capital')) s += `<g data-in="pop" data-at="1"><path d="M965 470 l14 30 l32 4 l-24 22 l7 32 l-29 -16 l-29 16 l7 -32 l-24 -22 l32 -4z" fill="var(--accent2)" ${K} ${sw(5)} data-loop="pulse"/></g>` + label(965, 640, 'NEW OTTOMAN CAPITAL', 32, { a: { in: 'fade', at: 1.4 } });
  return s;
}
function mapEurope(layers) {
  let s = `<rect width="1920" height="1080" fill="${WATER}"/>` + waves(50, [0, 0, 1900, 1060]);
  s += `<path d="M0 0 L1920 0 L1920 380 Q1700 420 1560 520 Q1500 560 1440 540 Q1350 600 1300 700 Q1240 800 1160 820 Q1100 700 1120 600 Q1080 500 980 420 Q900 360 860 340 Q900 420 960 480 Q1050 560 1060 640 Q1000 700 980 660 Q900 560 820 480 Q760 420 700 400 Q600 380 520 440 Q400 480 300 470 Q200 560 120 520 Q60 470 0 480Z" fill="${LAND}" ${K} ${sw(7)}/>`;
  s += `<path d="M1500 560 Q1600 520 1920 560 L1920 1080 L1400 1080 Q1460 900 1560 820 Q1480 700 1500 560Z" fill="${LAND}" ${K} ${sw(7)}/>`;
  s += `<path d="M0 860 Q500 820 900 900 Q1100 940 1300 1080 L0 1080Z" fill="${LAND}" ${K} ${sw(7)}/>`;
  const C = [1480, 540], cities = { ROME: [860, 560], VENICE: [900, 330], GENOA: [660, 400], HUNGARY: [1150, 220], FLORENCE: [820, 450] };
  s += pin(...C, 'var(--c4)', .2, 'CONSTANTINOPLE', 30);
  const has = k => layers.includes(k);
  const list = has('letters') ? ['ROME', 'VENICE', 'GENOA', 'HUNGARY'] : ['ROME', 'VENICE', 'FLORENCE'];
  list.forEach((n, i) => { const [x, y] = cities[n]; s += pin(x, y, 'var(--accent1)', .4 + i * .3, n, 28); s += route(`M${C[0]} ${C[1]} Q${(C[0] + x) / 2} ${Math.min(C[1], y) - 160} ${x + 20} ${y}`, has('letters') ? '#1d1a16' : 'var(--accent2)', .6 + i * .35, 1.2, true, 9); });
  if (has('scholars')) for (let i = 0; i < 3; i++) s += use('book', 1200 - i * 120, 380 + i * 30, 90, 54, { in: 'pop', at: 1 + i * .3, move: `-${200 + i * 60},-40`, 'move-at': 1.4 });
  if (has('letters')) s += use('scrollObj', 1300, 650, 150, 100, { in: 'pop', at: .2, loop: 'float' });
  return s;
}
function mapWorld(layers) {
  let s = `<rect width="1920" height="1080" fill="${WATER}"/>` + waves(60, [0, 0, 1900, 1060]);
  s += `<path d="M260 120 Q600 60 1100 100 Q1500 60 1920 120 L1920 520 Q1700 520 1560 600 Q1500 680 1420 620 Q1300 520 1200 500 Q1120 480 1060 420 Q980 400 900 420 Q820 400 700 430 Q560 420 480 400 Q380 420 300 380 Q230 300 260 120Z" fill="${LAND}" ${K} ${sw(7)}/>`;
  s += `<path d="M330 470 Q520 440 760 470 Q900 470 1000 470 Q1060 520 1120 620 Q1060 700 1040 760 Q980 900 880 1000 Q780 1060 720 1000 Q640 860 600 760 Q460 700 380 640 Q300 560 330 470Z" fill="${LAND2}" ${K} ${sw(7)}/>`;
  s += `<path d="M1140 520 Q1240 520 1300 600 Q1260 680 1200 700 Q1150 620 1140 520Z" fill="${LAND}" ${K} ${sw(6)}/>`;
  s += `<path d="M1500 560 Q1600 560 1660 600 Q1620 760 1560 820 Q1500 700 1500 560Z" fill="${LAND}" ${K} ${sw(6)}/>`;
  s += label(600, 260, 'EUROPE', 40) + label(720, 700, 'AFRICA', 40) + label(1500, 330, 'ASIA', 40);
  const has = k => layers.includes(k);
  if (has('straits')) s += pin(1000, 400, 'var(--accent2)', .5, 'BYZANTIUM', 34) + `<circle cx="1000" cy="400" r="70" fill="none" stroke="var(--accent2)" stroke-width="6" data-in="draw" data-at="1"/>`;
  if (has('searoutes')) { s += pin(1000, 400, 'var(--accent1)', .2, 'CONSTANTINOPLE', 26) + pin(300, 420, 'var(--c4)', .5, 'PORTUGAL', 28, 60) + pin(1580, 640, 'var(--c4)', .5, 'INDIA', 28, 60); s += route('M300 420 Q200 600 520 760 Q700 1060 900 1040 Q1100 980 1300 760 Q1420 680 1570 640', 'var(--accent1)', .8, 3, true, 12); s += label(500, 1020, '1498', 44, { fill: 'var(--accent1)', a: { in: 'pop', at: 3 } }); }
  return s;
}
function mapStrait(layers) {
  let s = `<rect width="1920" height="1080" fill="${LAND}"/>`;
  s += water('M780 0 L1160 0 Q1060 250 1010 480 Q990 520 1000 560 Q1060 800 1200 1080 L720 1080 Q860 800 900 560 Q910 520 900 480 Q880 250 780 0Z');
  s += waves(25, [760, 20, 400, 1040]);
  s += label(960, 70, 'TO THE BLACK SEA', 34, { fill: '#1f3a40' }) + label(960, 1040, 'TO CONSTANTINOPLE', 34, { fill: '#1f3a40' }) + label(400, 300, 'EUROPE', 44) + label(1520, 300, 'ASIA', 44);
  const has = k => layers.includes(k);
  s += `<g transform="translate(1100 470)">${towerS(70, 100, '#c9b08a')}</g>` + label(1300, 620, 'ANADOLU HISARI', 26);
  if (has('fortress') || has('grain') || layers.length === 1) s += `<g data-in="pop" data-at=".4"><g transform="translate(740 440)">${towerS(110, 150, 'var(--c1)')}</g></g>` + label(560, 640, 'RUMELI HISARI', 30, { fill: 'var(--accent1)', a: { in: 'fade', at: .8 } });
  if (has('fortress') || has('grain')) s += `<path d="M850 520 L1000 520" stroke="var(--accent1)" stroke-width="8" stroke-dasharray="10 10" data-in="draw" data-at="1"/><path d="M1090 520 L1000 520" stroke="var(--accent1)" stroke-width="8" stroke-dasharray="10 10" data-in="draw" data-at="1"/>`;
  if (has('grain')) s += use('galley', 860, 150, 200, 112, { in: 'fade', at: .2, move: '0,180', 'move-len': 1.6 }) + `<g data-in="pop" data-at="2"><path d="M920 420 l80 80 M1000 420 l-80 80" stroke="var(--accent1)" stroke-width="20" stroke-linecap="round"/></g>` + label(960, 400, 'STOP AND PAY', 34, { fill: 'var(--accent1)', a: { in: 'pop', at: 2.2 } });
  return s;
}
function mapThrace(layers) {
  let s = `<rect width="1920" height="1080" fill="${LAND}"/>` + hills(1000, '#cbb27e', 40, 1);
  s += water('M1500 760 Q1700 700 1920 720 L1920 1080 L1400 1080Z') + water('M1700 0 L1920 0 L1920 500 Q1800 400 1700 0Z');
  s += pin(320, 380, 'var(--accent1)', .2, 'EDIRNE', 36) + pin(1620, 640, 'var(--c4)', .4, 'CONSTANTINOPLE', 34);
  s += route('M320 380 Q700 300 1000 480 Q1300 650 1600 640', '#1d1a16', .6, 2.6, true, 12);
  s += use('cannon', 300, 420, 200, 58, { in: 'fade', at: .6, move: '1150,200', 'move-at': .8, 'move-len': 3.5 });
  s += label(960, 330, '200+ KM', 40, { a: { in: 'fade', at: 1.2 } });
  return s;
}
export function mapScene(p) {
  const v = p.view, L = p.layers || [];
  let s = v === 'city' ? mapCity(L) : v === 'region' ? mapRegion(L) : v === 'europe' ? mapEurope(L) : v === 'world' ? mapWorld(L) : v === 'strait' ? mapStrait(L) : mapThrace(L);
  s += `<rect x="20" y="20" width="1880" height="1040" fill="none" stroke="#6b5236" stroke-width="10"/>`;
  s += compass(1740, 900);
  return s + yearPill(p.year);
}
const compass = (x, y) => `<g opacity=".8"><circle cx="${x}" cy="${y}" r="56" fill="#efe3c8" ${K} ${sw(5)}/><path d="M${x} ${y - 50} L${x + 12} ${y} L${x} ${y + 50} L${x - 12} ${y}Z" fill="var(--accent1)" ${K} ${sw(4)}/>${T(x, y - 64, 'N', 28)}</g>`;

export { skyline, wallsSet, campSet, interior, setBg, sky, hills, towerS, T, esc, rnd, label, route, pin };
