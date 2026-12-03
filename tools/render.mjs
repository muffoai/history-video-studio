#!/usr/bin/env node
// History Video Studio · by mufo.ai
// Render a player.html film to MP4, frame-exact, with its code-made sound bed.
//
//   node render.mjs <film.html> <out.mp4> [--fps 24] [--vo voice.mp3] [--music bed.mp3] [--crf 18] [--from 0 --to 60]
//
// Needs: Node 18+, ffmpeg on PATH, Google Chrome (or Edge) installed, and `npm i` in this folder (puppeteer-core).
// Set CHROME_PATH if Chrome is somewhere unusual.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const flag = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const [inp, out] = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--')));
if (!inp || !out) { console.log('usage: node render.mjs <film.html> <out.mp4> [--fps 24] [--vo voice.mp3] [--music bed.mp3]'); process.exit(1); }
const OUT_FPS = +flag('fps', 24), CRF = flag('crf', '18');
const VO = flag('vo'), MUSIC = flag('music');

let puppeteer;
try { puppeteer = (await import('puppeteer-core')).default; } catch { try { puppeteer = (await import('puppeteer')).default; } catch { console.error('Run `npm i` in the tools folder first (puppeteer-core).'); process.exit(1); } }
const CANDIDATES = [process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].filter(Boolean);
const exe = CANDIDATES.find(p => fs.existsSync(p));

const browser = await puppeteer.launch({ executablePath: exe, headless: true, args: ['--hide-scrollbars', '--mute-audio', '--autoplay-policy=no-user-gesture-required', '--disable-gpu-vsync'] });
const page = await browser.newPage();
page.on('pageerror', e => console.error('  page error:', e.message));
page.on('console', m => { if (m.type() === 'error') console.error('  console:', m.text()); });
await page.setViewport({ width: 1920, height: 1920, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(path.resolve(inp)).href + '?render=1', { waitUntil: 'load' });
await page.waitForFunction('window.studio && window.studio.duration > 0');
const S = await page.evaluate(() => ({ d: studio.duration, w: studio.width, h: studio.height, look: studio.lookFps, n: studio.shots }));
await page.setViewport({ width: S.w, height: S.h, deviceScaleFactor: 1 });
await page.evaluate(() => document.fonts.ready);

const from = +flag('from', 0), to = Math.min(S.d, +flag('to', S.d));
const RF = S.look > 0 ? S.look : OUT_FPS;              // stepped look renders only the frames that change
const frames = Math.max(1, Math.round((to - from) * RF));
console.log(`${path.basename(inp)}: ${S.n} shots, ${(to - from).toFixed(1)} s, ${S.w}x${S.h}, ${frames} frames @ ${RF} fps -> ${OUT_FPS} fps`);

const tmp = fs.mkdtempSync(path.join(process.env.TEMP_RENDER || os.tmpdir(), 'hvs-'));
const sfxWav = path.join(tmp, 'sfx.wav');
const b64 = await page.evaluate(() => studio.renderAudioBase64());
fs.writeFileSync(sfxWav, Buffer.from(b64, 'base64'));

const silent = path.join(tmp, 'video.mp4');
const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(RF), '-i', '-',
  '-vf', `fps=${OUT_FPS},format=yuv420p`, '-c:v', 'libx264', '-preset', 'medium', '-crf', CRF, '-movflags', '+faststart', silent], { stdio: ['pipe', 'inherit', 'inherit'] });
const t0 = Date.now();
for (let i = 0; i < frames; i++) {
  await page.evaluate(t => studio.seek(t), from + (i + 0.5) / RF);
  const buf = await page.screenshot({ type: 'jpeg', quality: 93, optimizeForSpeed: true });
  if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  if (i % (RF * 10) === 0) process.stdout.write(`\r  frame ${i}/${frames}  ${((Date.now() - t0) / 1000).toFixed(0)}s   `);
}
ff.stdin.end();
await new Promise((r, j) => ff.on('close', c => c === 0 ? r() : j(new Error('ffmpeg video failed'))));
await browser.close();
console.log(`\n  video done in ${((Date.now() - t0) / 1000).toFixed(0)}s`);

// mix: sound bed (+ optional voiceover, + optional music ducked under it)
const inputs = ['-i', silent, '-ss', String(from), '-t', String(to - from), '-i', sfxWav];
let fc = `[1:a]volume=${VO ? 0.55 : 1}[sfx]`, mix = ['[sfx]'];
if (VO) { inputs.push('-ss', String(from), '-t', String(to - from), '-i', VO); fc += `;[${inputs.filter(x => x === '-i').length - 1}:a]aresample=48000,volume=1.0[vo]`; mix.push('[vo]'); }
if (MUSIC) { inputs.push('-stream_loop', '-1', '-t', String(to - from), '-i', MUSIC); fc += `;[${inputs.filter(x => x === '-i').length - 1}:a]aresample=48000,volume=${VO ? 0.12 : 0.3}[mu]`; mix.push('[mu]'); }
fc += `;${mix.join('')}amix=inputs=${mix.length}:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=9[a]`;
await new Promise((r, j) => spawn('ffmpeg', ['-v', 'error', '-y', ...inputs, '-filter_complex', fc, '-map', '0:v', '-map', '[a]',
  '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', out], { stdio: 'inherit' })
  .on('close', c => c === 0 ? r() : j(new Error('ffmpeg mix failed'))));
fs.rmSync(tmp, { recursive: true, force: true });
console.log('  saved', out);
