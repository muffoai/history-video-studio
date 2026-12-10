import { SEA, STONE, STONE2 } from './art.mjs';
import { use, fig, badge, yearPill, mapScene, skyline, wallsSet, campSet, interior, setBg, sky, hills, towerS, T, esc, rnd, label, route, pin } from './scenes.mjs';
const K = 'stroke="var(--ink)" stroke-linejoin="round" stroke-linecap="round"';
const sw = n => `stroke-width="${n}"`;
const R = {};
const paper = () => interior('paper');

R.title = p => ({
  svg: paper() + `<g data-in="draw" data-at=".2" data-len="1.2"><path d="M560 600 L1360 600" stroke="var(--c2)" stroke-width="6" fill="none"/><path d="M960 560 l26 40 l-26 40 l-26 -40z" fill="var(--accent2)" ${K} ${sw(5)}/></g>`
    + T(960, 380, p.n, 56, { fill: 'var(--accent1)', ls: 12, a: { in: 'fade', at: .1 } })
    + T(960, 520, p.t.toUpperCase(), 120, { a: { in: 'rise', at: .3 } })
    + `<path d="M500 760 Q960 700 1420 760" stroke="var(--c2)" stroke-width="3" fill="none" opacity=".5"/>`,
  cam: 'push', camAmt: .5, trans: 'iris', sfx: 'horn bell@.2', boil: 0, fixed: 3.2,
});

R.eyes = p => {
  const tod = p.tod || 'day';
  const bg = tod === 'night' ? '#141a2c' : tod === 'dusk' ? '#7a4b5e' : '#c9b48a';
  const id = p.who === 'mehmed' ? 'mehmedAngry' : p.who;
  return { svg: `<rect width="1920" height="1080" fill="${bg}"/>` + (tod === 'night' ? `<circle cx="1500" cy="200" r="300" fill="url(#glowR)"/>` : '') + use(id, 360, -220, 1200, 2400) + use(id + '-eyes', 360, -220, 1200, 2400, { loop: 'blink', speed: .7 }) + `<rect width="1920" height="1080" fill="none" stroke="#000" stroke-width="160" opacity=".3"/>`, cam: 'push', focus: '50% 30%', sfx: 'drum', camAmt: 1.2 };
};

R.portrait = p => {
  let s = setBg(p.set);
  const who = p.noCrown ? 'constantineBare' : (p.who === 'giustiniani' && p.hurt ? 'giustinianiHurt' : p.who);
  if (p.crowd) for (let i = 0; i < 9; i++) s += fig(p.who, 900 + i * 110 + (i % 2) * 40, 420 + (i % 2) * 40, 520, { q: 1, loop: 'breathe', noblink: 1 });
  if (p.horse) s += use('riderM', 700, 200, 760, 900, { loop: 'gallop', amp: .5, speed: .8 }) + (p.set === 'shore' ? `<path d="M600 1000 Q960 940 1500 1000" stroke="#f4efe2" stroke-width="10" fill="none" data-loop="sway"/>` : '');
  else s += fig(who, p.side ? 780 : 720, 150, 980, { q: p.side ? 1 : 0, in: 'rise', at: .05, loop: 'breathe', flip: p.side && p.who === 'constantine' && !p.noCrown ? 0 : 0 });
  if (p.books) s += use('book', 1340, 560, 260, 156, { in: 'pop', at: .8, loop: 'float' }) + use('book', 260, 420, 220, 132, { in: 'pop', at: 1.1, loop: 'float' });
  if (p.hurt) s += `<rect width="1920" height="1080" fill="#7a0000" opacity=".22" data-in="fade" data-at=".1" data-len=".2"/>`;
  s += badge(p.label, p.sub, 120, 640);
  return { svg: s, cam: p.cam || 'push', focus: '50% 35%', sfx: p.hurt ? 'thud boom@.1' : p.horse ? 'horse' : '' };
};

R.duo = p => {
  let s = setBg(p.set) + fig(p.a, 330, 170, 900, { q: 1, in: 'slide-right', at: 0, loop: 'breathe' }) + fig(p.b, 1080, 170, 900, { q: 1, flip: 1, in: 'slide-left', at: .2, loop: 'breathe' });
  return { svg: s, cam: p.cam || 'hold', sfx: '' };
};

R.throne = p => {
  let s = interior('palace') + `<path d="M720 300 Q960 160 1200 300 L1200 900 L720 900Z" fill="var(--accent2)" ${K} ${sw(9)}/><path d="M780 340 Q960 230 1140 340 L1140 860 L780 860Z" fill="var(--accent1)" ${K} ${sw(6)}/>`;
  s += fig(p.who, 760, 180, 820, { in: p.who === 'mehmed' ? 'rise' : 'fade', at: .1 });
  if (p.who === 'murad') s += `<g data-in="fade" data-at=".2">${fig('janissary', 200, 330, 640, { q: 1 })}${fig('janissary', 1380, 330, 640, { q: 1, flip: 1 })}</g>`;
  return { svg: s + yearPill(p.year), cam: p.cam, sfx: p.who === 'mehmed' ? 'horn' : '' };
};

R.stat = p => {
  const big = p.n >= 10000;
  return { svg: paper() + T(960, 560, String(p.n), big ? 250 : 300, { fill: 'var(--accent1)', stroke: 'var(--ink)', sw: 10, a: { in: 'count', from: p.from ?? 0, to: p.n, at: .2, len: 1.6 } })
      + T(960, 700, p.label, 80, { a: { in: 'rise', at: .9 } }) + T(960, 790, p.sub || '', 34, { serif: 1, italic: 1, fill: 'var(--c2)', a: { in: 'fade', at: 1.3 } })
      + `<path d="M620 250 L1300 250" stroke="var(--c2)" stroke-width="5" data-in="draw" data-at=".1"/>`, cam: 'push', camAmt: .4, boil: 0, sfx: 'tick@.3 tick@.6 tick@.9 thud@1.6', cap: '' };
};

R.dots = p => {
  let s = paper();
  const grid = (n, x0, y0, col, at, cols = 10) => { let g = ''; for (let i = 0; i < n; i++) g += `<circle cx="${x0 + (i % cols) * 52}" cy="${y0 + Math.floor(i / cols) * 52}" r="20" fill="${col === 'ott' ? 'var(--accent1)' : col === 'byz' ? 'var(--c4)' : col}" ${K} ${sw(4)} data-in="pop" data-at="${at + i * .02}" data-len=".25"/>`; return g; };
  if (p.single) { s += grid(p.a[1], 700, 300, p.a[2], .3); s += T(960, 220, p.a[0], 60) + T(960, 880, p.unit, 34, { serif: 1, fill: 'var(--c2)' }); }
  else { s += grid(p.a[1], 300, 520, p.a[2], .3, 4) + T(380, 440, p.a[0], 52, { fill: 'var(--c4)' }); s += grid(p.b[1], 840, 300, p.b[2], 1.0, 16) + T(1230, 230, p.b[0], 52, { fill: 'var(--accent1)' }); s += T(960, 900, p.unit, 32, { serif: 1, fill: 'var(--c2)' }); }
  return { svg: s, cam: 'hold', boil: 0, sfx: 'pop@.3 pop@1 drum@1.2' };
};

R.quote = p => {
  const lines = p.text.split('|');
  let s = `<rect width="1920" height="1080" fill="url(#darkV)"/>`;
  lines.forEach((l, i) => s += T(960, 470 + i * 120 - (lines.length - 1) * 60, l, 96, { serif: 1, italic: 1, fill: '#f4ead2', ls: 1, a: { in: 'type', at: .2 + i * .9, len: .8 } }));
  if (p.by) s += T(960, 760, '— ' + p.by, 40, { fill: 'var(--accent2)', ls: 6, a: { in: 'fade', at: 1.4 } });
  return { svg: s, cam: 'push', camAmt: .5, boil: 0, trans: 'fade', sfx: 'boom' };
};

R.clock = p => {
  let s = `<rect width="1920" height="1080" fill="url(#darkV)"/><circle cx="960" cy="480" r="300" fill="#efe3c8" ${K} ${sw(12)}/>`;
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; s += `<path d="M${960 + Math.sin(a) * 250} ${480 - Math.cos(a) * 250} L${960 + Math.sin(a) * 280} ${480 - Math.cos(a) * 280}" ${K} ${sw(10)}/>`; }
  s += `<g data-move="0,0,1,${p.time ? 45 : -720}" data-origin="50% 100%" style="transform-box:view-box"><path d="M960 480 L960 290" ${K} ${sw(14)}/></g>`;
  s += `<path d="M960 480 L1040 440" ${K} ${sw(18)}/><circle cx="960" cy="480" r="18" fill="var(--accent1)" ${K} ${sw(6)}/>`;
  s += T(960, 900, p.time ? `${p.time} · ${p.year}` : p.year, 70, { fill: '#ffd84a', a: { in: 'type', at: .3 } });
  return { svg: s, cam: 'pull', sfx: 'tick tick@.5 tick@1 tick@1.5 tick@2 bell@2.2', trans: 'fade', fixedOrigin: 1 };
};

R.wallsx = p => {
  // cross-section diagram: moat | outer wall | terrace | inner wall
  let s = paper() + `<rect x="100" y="820" width="1720" height="180" fill="#b89a64" ${K} ${sw(7)}/>`;
  const st = 0, step = p.step;
  s += `<path d="M200 820 L260 900 L560 900 L620 820Z" fill="${WATER2}" ${K} ${sw(7)}/>` + T(410, 790, 'MOAT · ~20 M', 34, { a: { in: 'fade', at: .6 } });
  s += `<path d="M620 820 L620 760 L680 760 L680 820Z" fill="#c9b08a" ${K} ${sw(6)}/>`;
  if (step >= 1) s += `<g data-in="${step === 1 ? 'wipe-up' : ''}" data-at=".3" data-len=".8"><path d="M820 820 L820 560 L900 560 L900 820Z" fill="var(--c1)" ${K} ${sw(8)}/><path d="M800 560 h120" ${K} ${sw(10)}/></g>` + T(860, 520, 'OUTER WALL', 32, { a: { in: 'fade', at: step === 1 ? .8 : 0 } });
  if (step >= 1) s += `<g data-in="${step === 1 ? 'wipe-up' : ''}" data-at="1.2" data-len="1"><path d="M1160 820 L1160 340 L1280 340 L1280 820Z" fill="var(--c1)" ${K} ${sw(9)}/><path d="M1140 340 h160" ${K} ${sw(12)}/></g>` + T(1220, 300, 'INNER WALL · 12 M', 34, { a: { in: 'fade', at: step === 1 ? 1.8 : 0 } }) + `<path d="M1340 820 L1340 340" stroke="var(--accent1)" stroke-width="6" data-in="draw" data-at="2"/>`;
  if (step >= 1) s += T(1030, 790, 'TERRACE', 26, { fill: 'var(--c2)' });
  if (step >= 2) s += `<g data-in="wipe" data-at=".3" data-len="1.6">${Array.from({ length: 8 }, (_, i) => `<g transform="translate(${180 + i * 210} 140) scale(.55)">${towerS(110, 200, 'var(--c1)')}</g>`).join('')}</g>` + T(960, 120, '96 TOWERS · 6.5 KM', 50, { fill: 'var(--accent1)', a: { in: 'pop', at: 1.6 } });
  if (step === 3) { s += use('ball', 120, 520, 80, 80, { move: '600,40', 'move-len': .8, 'move-at': .3 }) + `<g data-in="pop" data-at="1.1">` + use('flash', 700, 480, 200, 200) + `</g>`; }
  s += T(1560, 760, 'CITY →', 40, { fill: 'var(--c4)' }) + T(150, 760, '← ENEMY', 40, { fill: 'var(--accent1)', anchor: 'start' });
  return { svg: s, cam: 'hold', camAmt: .5, boil: 0, sfx: step === 3 ? 'boom@1.1' : 'pop@.4' };
};
const WATER2 = '#7fa3a8';

R.walls = p => {
  const tod = p.tod || 'day';
  let s = wallsSet(tod, p.state || 'intact', { sea: p.sea });
  if (p.soldiers === 'def' || p.soldiers === 'battle' || p.soldiers === 'attack' || p.soldiers === 'carry') for (let i = 0; i < 9; i++) s += fig('byzsoldier', 70 + i * 210 + rnd() * 30, 440, 150, { q: 1, flip: i % 2, loop: 'breathe', noblink: 1 });
  if (p.torches || tod === 'night') for (let i = 0; i < 6; i++) s += `<circle cx="${290 + i * 380 - 210}" cy="470" r="80" fill="url(#glow)"/>` + use('flame', 270 + i * 380 - 210, 420, 40, 60, { loop: 'flicker', speed: 1 + rnd() });
  if (p.soldiers === 'attack') { for (let i = 0; i < 4; i++) s += use('ladder', 300 + i * 400, 520, 70, 400, { in: 'rise', at: .2 + i * .2, extra: '' }); for (let i = 0; i < 12; i++) s += fig(i % 3 ? 'azap' : 'janissary', 80 + i * 150, 820, 260, { q: 1, loop: 'walk', speed: 1 + rnd() * .5, move: '30,0', noblink: 1 }); }
  if (p.soldiers === 'carry') { s += `<g data-move="-700,0" data-move-len="5">` + fig('byzsoldier', 1100, 640, 300, { q: 1, flip: 1, loop: 'walk', noblink: 1 }) + `<g transform="rotate(-80 1340 760)">${use('giustinianiHurt', 1240, 560, 200, 400)}</g>` + fig('byzsoldier', 1430, 640, 300, { q: 1, flip: 1, loop: 'walk', noblink: 1 }) + `</g>`; }
  if (p.impact) for (let i = 0; i < 3; i++) s += `<g data-in="pop" data-at="${.3 + i * .9}" data-len=".2" data-out="fade" data-out-at="${.6 + i * .9}">` + use('flash', 300 + i * 500, 520 + rnd() * 120, 300, 300) + `</g>` + use('smoke', 200 + i * 500, 420, 460, 230, { in: 'fade', at: .4 + i * .9, loop: 'drift float' });
  if (p.sea) for (let i = 0; i < 3; i++) s += use('galley', 200 + i * 600, 900, 340, 190, { loop: 'bob', in: 'slide-left', at: .3 + i * .3 });
  return { svg: s, cam: p.cam || 'hold', sfx: p.impact ? 'boom@.3 boom@1.2 boom@2.1' : p.soldiers === 'attack' ? 'crowd sword@.8' : tod === 'night' ? 'wind' : 'wind' };
};

R.city = p => {
  const tod = p.tod || 'day';
  let s = skyline(tod, p);
  if (tod === 'fire') s += `<rect width="1920" height="1080" fill="#ff5a1a" opacity=".08" data-loop="flicker"/>`;
  return { svg: s, cam: p.cam || 'pan-right', sfx: tod === 'fire' ? 'fire crowd@.5' : 'wind' };
};

R.church = p => {
  if (p.mode === 'out') {
    let s = sky(p.tod || 'day') + hills(700, '#9aa59a', 40) + use(p.minarets ? 'hagiaM' : 'hagia', 300, 170, 1320, 704, { in: 'rise', at: 0 }) + `<rect y="860" width="1920" height="220" fill="#c9b08a" ${K} ${sw(7)}/>`;
    if (p.minarets) s += use('minaret', 330, 160, 70, 700, { in: 'grow', at: .8, origin: '50% 100%' }) + use('minaret', 1520, 160, 70, 700, { in: 'grow', at: 1.1, origin: '50% 100%' });
    return { svg: s + badge(p.label, p.sub, 120, 640, 1), cam: p.cam || 'tilt-up', sfx: 'bell' };
  }
  let s = interior('church');
  if (p.light) s += `<path d="M860 0 L1060 0 L1300 1080 L620 1080Z" fill="#ffe9a8" opacity=".25" data-in="fade" data-at=".3"/>` + fig('mehmed', 860, 380, 560, { q: 1, in: 'fade', at: .4 });
  else { for (let i = 0; i < 14; i++) s += fig(['civ1', 'civ2', 'civ3', 'byzsoldier'][i % 4], 120 + i * 125, 620 + (i % 2) * 60, 400, { q: 1, flip: i % 2, noblink: 1, loop: 'breathe' }); for (let i = 0; i < 12; i++) s += use('candle', 200 + i * 140, 930, 30, 120, { loop: 'flicker' }); }
  return { svg: s, cam: p.cam || 'push', sfx: p.light ? 'bell' : 'bell@.4' };
};

R.ships = p => {
  let s = sky(p.mode === 'fireship' ? 'night' : 'day') + `<rect y="560" width="1920" height="520" fill="${SEA[p.mode === 'fireship' ? 'night' : 'day']}"/>`;
  for (let i = 0; i < 14; i++) s += `<path d="M${rnd() * 1880} ${620 + rnd() * 440} q18 -10 36 0 t36 0" fill="none" stroke="#f4efe2" stroke-width="4" opacity=".5" data-loop="sway"/>`;
  let sfx = 'wind';
  if (p.mode === 'crusade') { for (let i = 0; i < 5; i++) s += use('carrack', 100 + i * 360, 380 + (i % 2) * 120, 380 - (i % 2) * 60, 263, { loop: 'bob', amp: .6, move: '-120,0' }); s += yearPill('1204'); }
  if (p.mode === 'genoa') { for (let i = 0; i < 2; i++) s += use('carrack', 300 + i * 600, 360 + i * 80, 480, 332, { loop: 'bob', amp: .6, move: '200,0' }); s += yearPill('JANUARY 1453') + badge('700 GENOESE SOLDIERS', '', 120, 220, 1); }
  if (p.mode === 'sink') { s += use('galley', 700, 520, 520, 290, { loop: 'bob', out: 'sink', 'out-at': 1.6, 'out-len': 2 }) + `<g data-in="pop" data-at="1.2" data-len=".2">${use('flash', 860, 480, 240, 240)}</g>` + use('ball', 100, 300, 90, 90, { move: '800,280', 'move-len': 1.2 }) + yearPill('NOV 1452'); sfx = 'boom@.1 thud@1.2 boom@1.25'; }
  if (p.mode === 'four' || p.mode === 'swarm' || p.mode === 'fight') {
    for (let i = 0; i < 4; i++) s += use('carrack', 260 + i * 330, 260 + (i % 2) * 60, 400, 277, { loop: 'bob', amp: .4, move: p.mode === 'four' ? '160,0' : '' });
    if (p.mode !== 'four') for (let i = 0; i < 9; i++) s += use('galley', -100 + i * 230, 700 + (i % 3) * 90, 280, 156, { loop: 'bob', in: 'slide-left', at: i * .12, move: `${(i % 2 ? -1 : 1) * 60},-40` });
    if (p.mode === 'fight') { for (let i = 0; i < 16; i++) s += `<path d="M${400 + rnd() * 1100} ${380 + rnd() * 120} l${-40 + rnd() * 80} ${300 + rnd() * 120}" stroke="var(--ink)" stroke-width="5" data-in="draw" data-at="${rnd() * 2}" data-len=".3"/>`; for (let i = 0; i < 3; i++) s += use('flame', 500 + i * 400, 700, 70, 100, { loop: 'flicker', in: 'pop', at: .5 + i * .5 }); sfx = 'crowd sword@.5 sword@1.3 fire@1'; }
    s += yearPill('20 APRIL 1453');
  }
  if (p.mode === 'fireship') { s += use('galley', 400, 620, 440, 245, { loop: 'bob', move: '300,0' }) + use('flame', 560, 560, 120, 160, { loop: 'flicker' }) + `<g data-in="pop" data-at="1.5">${use('flash', 700, 560, 260, 260)}</g>` + use('galley', 1300, 560, 380, 212, { loop: 'bob', flip: 1 }); sfx = 'fire boom@1.5'; }
  return { svg: s, cam: p.cam || 'pan-right', sfx };
};

R.fortress = p => {
  let s = sky('day') + `<rect y="700" width="1920" height="380" fill="${SEA.day}"/><path d="M0 760 L0 380 Q600 300 1100 560 Q1300 700 1400 780 L1400 1080 L0 1080Z" fill="#a8a070" ${K} ${sw(8)}/>`;
  const fort = `<g transform="translate(260 180)">${towerS(180, 340, 'var(--c1)')}</g><g transform="translate(620 300)">${towerS(160, 280, 'var(--c1)')}</g><g transform="translate(940 460)">${towerS(150, 240, 'var(--c1)')}</g><path d="M440 480 L620 400 L620 560 L440 600Z M780 440 L940 540 L940 680 L780 560Z" fill="var(--c1)" ${K} ${sw(7)}/>`;
  if (p.phase === 'build') { s += `<g data-in="wipe-up" data-at=".2" data-len="4">${fort}</g>`; for (let i = 0; i < 6; i++) s += fig(i % 2 ? 'civ1' : 'azap', 200 + i * 180, 640 + (i % 2) * 30, 220, { q: 1, loop: 'walk', noblink: 1 }); s += `<path d="M240 160 L240 600 M460 160 L460 600 M240 300 L460 300 M240 440 L460 440" stroke="#8a5a3b" stroke-width="10"/>` + yearPill('1452'); }
  else s += fort + `<g transform="translate(1600 520)">${towerS(120, 200, '#c9b08a')}</g>` + use('galley', 1180, 780, 360, 200, { loop: 'bob', move: '-80,0' }) + use('cannon', 820, 640, 200, 58) + badge(p.label, p.sub, 120, 120, 1);
  return { svg: s, cam: p.cam || 'pull', sfx: p.phase === 'build' ? 'thud thud@.6 thud@1.2 thud@1.8' : 'wind' };
};

R.scroll = p => {
  let s = `<rect width="1920" height="1080" fill="#3a2f28"/><rect y="760" width="1920" height="320" fill="#5a4030"/>` + use('scrollObj', 510, 160, 900, 600, { in: 'grow', at: 0 });
  s += T(960, 470, p.text, p.text.length > 18 ? 62 : 80, { serif: 1, italic: 1, fill: '#2a1d16', ls: 0, a: { in: 'type', at: .5, len: 1.2 } });
  if (p.seal) s += use('seal', 1180, 560, 140, 140, { in: 'drop', at: 1.6 });
  s += use('quill', 1450, 300, 90, 340, { loop: 'sway', in: 'slide-left', at: .2 });
  return { svg: s, cam: 'push', camAmt: .7, boil: 0, sfx: p.seal ? 'thud@1.7' : 'pop@.5' };
};

R.cannon = p => {
  const tod = p.tod || 'day', ph = p.phase;
  let s = '', sfx = '';
  if (ph === 'cast') { s = interior('forge') + `<path d="M200 820 L700 820 L740 880 L160 880Z" fill="#5a4030" ${K} ${sw(7)}/><path d="M260 820 Q440 640 640 820Z" fill="#8a6a44" ${K} ${sw(7)}/><path d="M700 300 Q720 500 520 760" fill="none" stroke="#ff9a3a" stroke-width="40" stroke-linecap="round" data-in="draw" data-at=".3" data-len="1.5"/><path d="M700 300 Q720 500 520 760" fill="none" stroke="#ffe08a" stroke-width="14" stroke-linecap="round" data-in="draw" data-at=".3" data-len="1.5"/>` + fig('orban', 900, 300, 640, { q: 1, flip: 1 }); sfx = 'fire'; }
  if (ph === 'reveal') { s = interior('forge') + use('cannon', 200, 400, 1500, 435, { in: 'fade', at: .2, len: 1.2 }) + fig('orban', 1500, 460, 440, { q: 1, flip: 1 }) + badge(p.label, '', 120, 160, 1); sfx = 'boom@.3'; }
  if (ph === 'haul') { s = sky('day') + hills(640, '#b9a878', 60) + `<rect y="820" width="1920" height="260" fill="#a08a58" ${K} ${sw(6)}/>`; let g = ''; for (let i = 0; i < 6; i++) g += use('ox', 1060 + i * 150, 690 - (i % 2) * 20, 200, 120, { loop: 'walk', speed: .5 }); for (let i = 0; i < 10; i++) g += fig('azap', 80 + i * 90, 640, 220, { q: 1, loop: 'walk', speed: .6, noblink: 1 }); g += use('cannon', 300, 700, 700, 203); s += `<g data-move="-260,0">${g}</g>`; sfx = 'thud thud@1 thud@2'; }
  if (ph === 'load') { s = campSet('day') + use('cannon', 300, 520, 1200, 348) + use('ball', 1500, 640, 200, 200, { in: 'rise', at: .3, move: '-200,0', 'move-at': 1, 'move-len': 2 }) + fig('azap', 1560, 500, 360, { q: 1, flip: 1, loop: 'walk' }) + fig('orban', 120, 480, 440, { q: 1 }); sfx = 'thud@1'; }
  if (ph === 'fire') { s = (tod === 'night' ? campSet('night') : campSet('day')) + use('cannon', 200, 560, 1100, 319, { loop: '', move: '-30,0,1', 'move-at': .35, 'move-len': .15 }); for (let i = 0; i < (p.n || 1); i++) s += `<g data-in="pop" data-at="${.3 + i * 1.2}" data-len=".15" data-out="fade" data-out-at="${.55 + i * 1.2}">${use('flash', 1170, 470, 460, 460)}</g>` + use('smoke', 1100, 420, 700, 350, { in: 'fade', at: .35 + i * 1.2, loop: 'drift float', speed: .5 }); s += use('ball', 1300, 620, 80, 80, { move: '900,-200', 'move-at': .35, 'move-len': .4 }); sfx = Array.from({ length: p.n || 1 }, (_, i) => `boom@${(.3 + i * 1.2).toFixed(1)}`).join(' '); }
  return { svg: s, cam: p.cam || 'push', sfx };
};

R.measure = p => {
  let s = paper();
  if (p.what === 'cannon') { s += use('cannon', 160, 420, 1500, 435, { in: 'slide-right', at: 0 }) + fig('civ1', 1660, 470, 400, { in: 'rise', at: .6, q: 1, flip: 1 }) + `<path d="M210 880 L1640 880" stroke="var(--accent1)" stroke-width="8" data-in="draw" data-at=".9"/><path d="M210 850 v60 M1640 850 v60" stroke="var(--accent1)" stroke-width="8"/>` + T(925, 330, '≈ 8 METRES', 70, { fill: 'var(--accent1)', a: { in: 'pop', at: 1.6 } }); }
  else { s += use('ball', 560, 320, 520, 520, { in: 'drop', at: .2 }) + fig('civ1', 1200, 360, 480, { in: 'rise', at: .4, q: 1, flip: 1 }) + T(820, 250, '≈ 270 KG', 80, { fill: 'var(--accent1)', a: { in: 'pop', at: 1 } }) + T(1440, 300, '1.8 M MAN', 30, { serif: 1, fill: 'var(--c2)' }); }
  return { svg: s, cam: 'push', camAmt: .5, boil: 0, sfx: p.what === 'ball' ? 'thud@.5' : 'whoosh' };
};

R.camp = p => ({ svg: campSet(p.tod || 'day', p) + (p.tod !== 'night' ? Array.from({ length: 8 }, (_, i) => fig(['janissary', 'azap'][i % 2], 80 + i * 240, 760, 300, { q: 1, loop: 'walk', speed: .6, noblink: 1, move: '60,0' })).join('') : '') + use('cannon', 1300, 900, 400, 116), cam: p.cam || 'pan-right', sfx: p.tod === 'night' ? 'fire drum@1 drum@2' : 'crowd horse@1' });

R.ledger = p => {
  let s = `<rect width="1920" height="1080" fill="#3a2f28"/>` + use('scrollObj', 360, 100, 1200, 800);
  for (let r = 0; r < 6; r++) s += `<path d="M${500} ${260 + r * 90} ${Array.from({ length: 14 }, (_, i) => `M${500 + i * 64} ${260 + r * 90} l8 50`).join(' ')}" stroke="#2a1d16" stroke-width="7" data-in="draw" data-at="${.2 + r * .4}" data-len=".6"/>`;
  s += fig('civ3', 1460, 320, 700, { q: 1, flip: 1 }) + badge('GEORGE SPHRANTZES', 'IMPERIAL SECRETARY', 120, 120, 1);
  return { svg: s, cam: 'push', sfx: 'tick tick@.4 tick@.8 tick@1.2' };
};

R.chain = p => {
  let s = sky('day') + `<rect y="520" width="1920" height="560" fill="${SEA.day}"/>`;
  for (let i = 0; i < 18; i++) s += use('log', i * 110 - 40, 640 + Math.sin(i) * 8, 120, 30, { loop: 'bob', amp: .3 }) + use('chainLink', i * 110 - 20, 616 + Math.sin(i) * 8, 120, 60, { loop: 'bob', amp: .3 });
  s += use('galley', 700, 280, 560, 312, { loop: 'bob', move: '0,40,1', 'move-len': 1.4 }) + `<g data-in="pop" data-at="1.4" data-len=".2" data-out="fade" data-out-at="1.7">${use('flash', 900, 560, 160, 160)}</g>`;
  return { svg: s, cam: p.cam || 'pan-left', sfx: 'thud@1.4' };
};

R.overland = p => {
  let s = sky('day') + `<path d="M0 820 Q500 300 960 260 Q1400 300 1920 820 L1920 1080 L0 1080Z" fill="#b9a878" ${K} ${sw(8)}/>`;
  const logs = Array.from({ length: 16 }, (_, i) => { const t = i / 15, x = 80 + t * 1760, y = 820 - Math.sin(t * Math.PI) * 520 + 40; return `<g transform="rotate(${(t - .5) * -55} ${x} ${y})">${use('log', x - 60, y, 120, 26)}</g>`; }).join('');
  if (p.phase === 'road') { s += `<g data-in="wipe" data-at=".2" data-len="3">${logs}</g>`; for (let i = 0; i < 5; i++) s += fig('azap', 160 + i * 320, 560 + Math.abs(i - 2) * 120, 220, { q: 1, loop: 'walk', noblink: 1 }); s += `<g data-in="fade" data-at="1">` + Array.from({ length: 6 }, (_, i) => `<path d="M${300 + i * 240} ${700 - Math.sin((i + 1) / 7 * Math.PI) * 400} q10 -20 20 0" stroke="#f4efe2" stroke-width="6" fill="none"/>`).join('') + `</g>`; return { svg: s, cam: p.cam, sfx: 'thud thud@.8 thud@1.6' }; }
  s += logs;
  if (p.phase === 'haul') { s += `<g data-move="260,-170,1,-8">${use('galleyNS', 160, 560, 520, 290)}${Array.from({ length: 4 }, (_, i) => use('ox', 680 + i * 120, 590 - i * 50, 160, 96, { loop: 'walk', speed: .6 })).join('')}</g>`; for (let i = 0; i < 6; i++) s += fig('janissary', 120 + i * 90, 780, 200, { q: 1, loop: 'walk', noblink: 1, move: '200,-60' }); return { svg: s, cam: p.cam, sfx: 'drum thud@1 drum@2' }; }
  s += `<g data-move="260,40,1,12">${use('galley', 640, 40, 560, 312, { loop: 'bob' })}</g>` + `<g data-move="300,-120,1,-10">${use('galley', 60, 480, 520, 290, { loop: 'bob' })}</g>` + use('drum', 1600, 760, 150, 136, { loop: 'pulse' }) + use('banner', 1420, 620, 120, 180, { loop: 'sway' });
  return { svg: s, cam: p.cam, sfx: 'drum drum@.6 drum@1.2 drum@1.8 horn@2' };
};

R.crowd = p => {
  const tod = p.tod || (p.mode === 'cheer' || p.mode === 'procession' || p.mode === 'drop' ? 'day' : 'night');
  let s = skyline(tod === 'dawn' ? 'dawn' : tod, {}).replace(/<rect y="830"[\s\S]*$/, '') + `<rect y="760" width="1920" height="320" fill="#8a7a5a" ${K} ${sw(7)}/>`;
  const who = ['civ1', 'civ2', 'civ3', 'byzsoldier', 'monk'];
  let sfx = 'crowd';
  if (p.mode === 'cheer') for (let i = 0; i < 16; i++) s += fig(who[i % 4], 40 + i * 118, 520 + (i % 3) * 50, 420, { q: 1, flip: i % 2, loop: 'bob', speed: 1.4 + rnd(), amp: 1.5, noblink: 1 });
  if (p.mode === 'look') { s += `<g data-move="0,0,1"></g>`; for (let i = 0; i < 12; i++) s += fig(who[i % 4], 80 + i * 150, 560 + (i % 2) * 40, 380, { q: 1, loop: 'breathe', noblink: 1 }); sfx = 'wind'; }
  if (p.mode === 'procession' || p.mode === 'drop') {
    for (let i = 0; i < 10; i++) s += fig(i === 4 ? 'monk' : who[i % 4], 60 + i * 180, 520, 420, { q: 1, loop: p.mode === 'procession' ? 'walk' : 'breathe', speed: .5, noblink: 1, move: p.mode === 'procession' ? '160,0' : '' });
    s += `<g ${p.mode === 'drop' ? 'data-move="60,330,1,80" data-move-at=".6" data-move-len=".5"' : 'data-move="160,0"'}>${'<path d="M800 260 L1000 260 L1000 520 L800 520Z" fill="var(--accent2)" ' + K + ' ' + sw(9) + '/><path d="M825 285 L975 285 L975 495 L825 495Z" fill="var(--c4)" ' + K + ' ' + sw(6) + '/><circle cx="900" cy="360" r="42" fill="var(--accent2)" opacity=".7"/>'}</g>`;
    for (let i = 0; i < 8; i++) s += use('candle', 120 + i * 230, 700, 30, 120, { loop: 'flicker' });
    sfx = p.mode === 'drop' ? 'thud@1 crowd@1.1' : 'bell crowd@1';
  }
  if (p.mode === 'panic' || p.mode === 'flee') { for (let i = 0; i < 14; i++) s += fig(who[i % 4], 60 + i * 130, 520 + (i % 3) * 50, 400, { q: 1, flip: p.mode === 'flee' ? 1 : i % 2, loop: 'walk', speed: 2, noblink: 1, move: p.mode === 'flee' ? `-${300 + rnd() * 300},0` : `${(i % 2 ? -1 : 1) * 80},0` }); for (let i = 0; i < 4; i++) s += use('smoke', i * 500, 200, 500, 250, { loop: 'drift float' }); sfx = 'crowd sword@.5 crowd@1.5'; }
  return { svg: s, cam: p.cam || 'hold', sfx };
};

R.mine = p => {
  let s = sky('day') + `<rect y="300" width="1920" height="780" fill="#7a5a3c" ${K} ${sw(8)}/>`;
  for (let i = 0; i < 4; i++) s += `<path d="M0 ${420 + i * 160} Q960 ${380 + i * 170} 1920 ${430 + i * 150}" stroke="#5a4030" stroke-width="6" fill="none"/>`;
  s += `<g transform="translate(1120 0)">${towerS(260, 300, 'var(--c1)')}</g><rect x="1060" y="180" width="380" height="120" fill="var(--c1)" ${K} ${sw(7)}/>`;
  s += `<path d="M120 300 L180 300 L240 700 L1300 720" fill="none" stroke="#2a1d16" stroke-width="80" stroke-linecap="round" data-in="draw" data-at=".2" data-len="2"/>`;
  s += fig('azap', 900, 600, 170, { q: 1, loop: 'walk', noblink: 1, move: '160,0' }) + use('pick', 1060, 600, 110, 110, { loop: 'wave', speed: 2 });
  if (p.phase === 'counter' || p.phase === 'collapse') s += `<path d="M1500 300 L1460 560 L1360 700" fill="none" stroke="#2a1d16" stroke-width="70" stroke-linecap="round" data-in="draw" data-at=".3" data-len="1.6"/>` + fig('byzsoldier', 1420, 520, 170, { q: 1, flip: 1, in: 'fade', at: 1.4 }) + use('flame', 1320, 600, 70, 100, { loop: 'flicker', in: 'pop', at: 1.6 }) + use('smoke', 1100, 560, 300, 150, { in: 'fade', at: 1.8, loop: 'drift' });
  if (p.phase === 'collapse') s += `<g data-in="pop" data-at="1.2" data-len=".3">${use('flash', 1000, 580, 300, 300)}</g>` + Array.from({ length: 12 }, () => `<circle cx="${900 + rnd() * 400}" cy="${560 + rnd() * 200}" r="${10 + rnd() * 20}" fill="#5a4030" ${K} ${sw(4)} data-in="drop" data-at="${1.2 + rnd() * .5}"/>`).join('');
  s += yearPill(p.phase === 'dig' ? 'MAY 1453' : '');
  return { svg: s, cam: p.cam || 'pan-right', sfx: p.phase === 'collapse' ? 'boom@1.2 thud@1.4' : 'thud thud@.7 thud@1.4' };
};

R.eclipse = p => ({ svg: sky('night') + skyline('night', {}).replace(/^[\s\S]*?(<path d="M0 560)/, '$1').replace(/<rect y="830"[\s\S]*$/, '') + `<rect y="830" width="1920" height="250" fill="${SEA.night}"/>`
  + use('moon', 760, 120, 400, 400, { in: 'fade', at: 0 }) + `<circle cx="1360" cy="320" r="180" fill="#2a1d16" opacity=".85" data-move="-330,0" data-move-at=".8" data-move-len="2.6"/>` + yearPill(p.year), cam: p.cam || 'push', focus: '50% 30%', sfx: 'wind bell@1.5' });

R.fog = p => {
  let s = skyline('fog', {});
  for (let i = 0; i < 10; i++) s += `<ellipse cx="${rnd() * 1920}" cy="${300 + rnd() * 600}" rx="${400 + rnd() * 300}" ry="${90 + rnd() * 60}" fill="#ece6d4" opacity=".55" data-loop="drift" data-speed="${.6 + rnd()}"/>`;
  return { svg: s + yearPill('26 MAY 1453'), cam: p.cam || 'pull', sfx: 'wind' };
};

R.council = p => {
  let s = `<rect width="1920" height="1080" fill="#7a2a24"/>` + Array.from({ length: 9 }, (_, i) => `<path d="M960 -100 L${i * 240} 1080" stroke="#f4efe2" stroke-width="30" opacity=".18"/>`).join('') + `<rect y="860" width="1920" height="220" fill="#5a3a2a" ${K} ${sw(7)}/>`;
  s += fig('mehmed', 760, 220, 760, { q: 0 }) + fig('halil', 160, 330, 640, { q: 1, loop: 'breathe' }) + fig('zaganos', 1380, 330, 640, { q: 1, flip: 1 });
  s += badge('HALIL PASHA', 'GRAND VIZIER', 120, 120, 1);
  return { svg: s, cam: p.cam || 'push', sfx: '' };
};

R.drums = p => {
  let s = campSet('night', { fires: 1 });
  for (let i = 0; i < 5; i++) s += fig('janissary', 160 + i * 360, 420, 520, { q: 1, noblink: 1, loop: 'bob', speed: 2 }) + use('drum', 140 + i * 360, 800, 240, 218, { loop: 'pulse', speed: 2 });
  return { svg: s, cam: 'crash', sfx: 'drum drum@.4 drum@.8 horn@1 drum@1.2 drum@1.6 crowd@2' };
};

R.battle = p => {
  const tod = p.tod || 'night';
  let s = wallsSet(tod, 'damaged', {});
  for (let i = 0; i < 7; i++) s += fig('byzsoldier', 100 + i * 260, 420, 170, { q: 1, flip: i % 2, loop: 'shake', amp: .5, noblink: 1 });
  for (let i = 0; i < 4; i++) s += use('ladder', 260 + i * 420, 520, 70, 400, { loop: 'sway', amp: .3 });
  const att = p.wave === 3 ? 'janissary' : p.wave === 2 ? 'zaganos' : 'azap';
  for (let i = 0; i < 14; i++) s += fig(i % 3 && p.wave !== 2 ? att : (p.wave === 3 ? 'janissary' : 'azap'), 40 + i * 135, 760 + (i % 2) * 30, 300, { q: 1, loop: 'walk', speed: 1.5, noblink: 1, move: `${rnd() * 40},-20` });
  for (let i = 0; i < 4; i++) s += `<g data-in="pop" data-at="${.3 + i * .7}" data-len=".15" data-out="fade" data-out-at="${.5 + i * .7}">${use('flash', 200 + rnd() * 1500, 380 + rnd() * 300, 200, 200)}</g>`;
  for (let i = 0; i < 5; i++) s += use('flame', 200 + i * 380, 520, 60, 90, { loop: 'flicker' });
  for (let i = 0; i < 20; i++) s += `<path d="M${rnd() * 1900} ${380 + rnd() * 100} l${-60 + rnd() * 120} 300" stroke="var(--ink)" stroke-width="4" data-in="draw" data-at="${rnd() * 2}" data-len=".25"/>`;
  if (p.wave) s += badge(['', 'WAVE 1', 'WAVE 2', 'WAVE 3'][p.wave], ['', 'IRREGULARS', 'ANATOLIAN TROOPS', 'JANISSARIES'][p.wave], 120, 120, .4);
  return { svg: s, cam: p.cam || 'shake', sfx: 'crowd sword@.3 boom@.6 sword@1.1 crowd@1.4 sword@1.9' };
};

R.army = p => {
  let s = wallsSet('dawn', 'damaged', {}).replace(/<rect x="0" y="930"[^>]*\/>/, '') + `<rect y="930" width="1920" height="150" fill="#8a7a54"/>`;
  for (let r = 0; r < 3; r++) for (let i = 0; i < 12; i++) s += fig('janissary', -400 + i * 170 + r * 60, 640 + r * 70, 300 + r * 40, { q: 1, loop: 'walk', speed: 1, noblink: 1, move: '360,0' });
  s += use('banner', 300, 540, 140, 210, { loop: 'sway', move: '360,0' }) + use('banner', 900, 520, 140, 210, { loop: 'sway', move: '360,0' });
  return { svg: s, cam: p.cam || 'pan-right', sfx: 'drum drum@.5 drum@1 drum@1.5 horn@1.6 drum@2' };
};

R.gate = p => {
  let s = wallsSet('dawn', 'intact', {}) + `<path d="M860 810 L860 680 Q920 620 980 680 L980 810Z" fill="#1d1a16" ${K} ${sw(7)}/><path d="M860 810 L860 680 Q920 620 980 680 L980 810Z" fill="#8a5a3b" ${K} ${sw(7)} data-move="-110,0" data-move-at=".6" data-move-len="1.6"/>`;
  s += `<circle cx="920" cy="740" r="60" fill="url(#glow)" data-in="fade" data-at="1.2"/>` + badge('KERKOPORTA', 'A STORY TOLD BY DOUKAS', 120, 120, .4);
  return { svg: s, cam: p.cam || 'push', focus: '48% 70%', sfx: 'thud@.6 wind@1' };
};

R.flag = p => {
  let s = sky('dawn') + `<g transform="translate(660 260)">${towerS(600, 900, STONE.dawn)}</g>`;
  s += `<g data-move="0,-380" data-move-at=".3" data-move-len="1.8">${use('banner', 900, 520, 280, 420, { loop: 'sway' })}</g>`;
  for (let i = 0; i < 3; i++) s += fig('janissary', 700 + i * 160, 140, 260, { q: 1, in: 'rise', at: .2 + i * .3, noblink: 1 });
  return { svg: s, cam: p.cam || 'tilt-up', sfx: 'horn crowd@.8' };
};

R.crown = p => {
  let s = `<rect width="1920" height="1080" fill="#5d5675"/>` + Array.from({ length: 30 }, () => `<circle cx="${rnd() * 1920}" cy="${700 + rnd() * 380}" r="${30 + rnd() * 50}" fill="${STONE2.dawn}" ${K} ${sw(5)}/>`).join('');
  s += use('crownObj', 760, 480, 400, 266, { in: 'drop', at: .2 }) + use('smoke', 500, 300, 900, 450, { in: 'fade', at: .5, loop: 'drift float', speed: .4 });
  s += `<path d="M300 900 Q900 820 1600 920" stroke="#5a1f2e" stroke-width="60" fill="none" opacity=".9"/>`;
  return { svg: s, cam: p.cam || 'push', sfx: 'thud@.4 wind@.6' };
};

R.timeline = p => {
  const n = p.items.length, x0 = 260, x1 = 1660;
  let s = paper() + `<path d="M${x0 - 60} 560 L${x1 + 60} 560" stroke="var(--ink)" stroke-width="10" data-in="draw" data-at=".1" data-len="1"/>`;
  p.items.forEach(([y, l], i) => { const x = n === 1 ? 960 : x0 + (x1 - x0) * i / (n - 1), at = .5 + i * .45, hi = p.hi === i; s += `<g data-in="pop" data-at="${at}"><circle cx="${x}" cy="560" r="${hi ? 34 : 24}" fill="${hi ? 'var(--accent1)' : 'var(--accent2)'}" ${K} ${sw(7)}/></g>` + T(x, 480, y, hi ? 84 : 66, { fill: hi ? 'var(--accent1)' : 'var(--ink)', a: { in: 'rise', at } }) + T(x, 650, l, 34, { serif: 1, fill: 'var(--c2)', a: { in: 'fade', at: at + .2 } }); });
  return { svg: s, cam: 'hold', camAmt: .4, boil: 0, sfx: p.items.map((_, i) => `pop@${(.5 + i * .45).toFixed(2)}`).join(' ') };
};

R.modern = p => {
  let s = sky('dusk') + hills(600, '#6b5a6e', 40);
  for (let i = 0; i < 40; i++) { const x = rnd() * 1920, h = 60 + rnd() * 200; s += `<rect x="${x}" y="${720 - h}" width="${30 + rnd() * 50}" height="${h}" fill="#8a7a8a" ${K} ${sw(4)}/>`; }
  s += use('hagiaM', 260, 330, 760, 405) + use('minaret', 1200, 250, 50, 470) + use('minaret', 1500, 300, 44, 420) + `<path d="M1300 720 Q1300 560 1400 552 Q1500 560 1500 720Z" fill="#7c8a8e" ${K} ${sw(6)}/>`;
  s += `<rect y="720" width="1920" height="360" fill="#7a6a5a" ${K} ${sw(7)}/>` + `<path d="M0 840 L1920 840 L1920 1080 L0 1080Z" fill="${STONE.dusk}" ${K} ${sw(7)}/>` + Array.from({ length: 6 }, (_, i) => `<g transform="translate(${80 + i * 330} 740)">${towerS(140, 340, STONE.dusk)}</g>`).join('');
  s += `<path d="M400 840 L430 900 L470 870 L510 940 L560 840Z" fill="url(#sky-dusk)" ${K} ${sw(5)}/>` + badge('ISTANBUL TODAY', '15+ MILLION PEOPLE', 120, 120, .6);
  return { svg: s, cam: p.cam || 'pull', sfx: 'wind bell@.6' };
};

R.split = p => {
  let s = paper() + `<path d="M960 120 L960 960" stroke="var(--c2)" stroke-width="6" data-in="draw" data-at=".1"/>`;
  s += fig('constantine1', 300, 160, 720, { in: 'rise', at: .2 }) + T(480, 130, '330 · FOUNDED', 54, { fill: 'var(--c4)', a: { in: 'fade', at: .6 } });
  s += `<g data-in="fade" data-at="1"><g opacity=".5">${use('constantine', 1260, 160, 360, 720)}</g></g>` + T(1440, 130, '1453 · LOST', 54, { fill: 'var(--accent1)', a: { in: 'fade', at: 1.2 } });
  return { svg: s, cam: 'hold', boil: 0, sfx: 'bell' };
};

R.end = p => {
  let s = skyline('dusk', {}) + `<rect width="1920" height="1080" fill="#1d1a16" opacity=".35"/>`;
  s += T(960, 420, '1453', 260, { fill: '#ffd84a', stroke: 'var(--ink)', sw: 14, a: { in: 'pop', at: .2 } }) + T(960, 560, 'THE FALL OF CONSTANTINOPLE', 74, { fill: '#f4efe2', stroke: 'var(--ink)', sw: 10, a: { in: 'rise', at: .6 } });
  s += T(960, 900, 'SUBSCRIBE FOR THE NEXT EMPIRE', 44, { fill: 'var(--accent2)', stroke: 'var(--ink)', sw: 8, a: { in: 'fade', at: 1.4 } });
  return { svg: s, cam: 'push', camAmt: .5, boil: 0, trans: 'fade', sfx: 'horn bell@.4' };
};

export default R;
R.map = p => ({ svg: mapScene(p), cam: p.cam || 'hold', camAmt: .5, focus: p.focus, boil: 0, sfx: (p.layers || []).some(l => /march|army|waves|overland|fourships|haul|searoutes|letters|scholars/.test(l)) ? 'whoosh drum@.4' : 'pop@.4' });
