// Renders every site image from dog.mjs and screens.mjs: npm run images
import { chromium } from 'playwright-core';
import sharp from 'sharp';
import { mkdir, readFile, readdir } from 'node:fs/promises';
import { dog, icon } from './dog.mjs';
import { page, scenes, screens } from './screens.mjs';

const pub = new URL('../public/', import.meta.url);
const file = p => decodeURIComponent(new URL(p, pub).pathname.replace(/^\/(\w:)/, '$1'));
for (const d of ['scout', 'screens', 'landing']) await mkdir(file(`images/${d}`), { recursive: true });

const media = await readdir(file('assets/media'));
const face = async (name, prefix) => `@font-face{font-family:"${name}";font-weight:100 900;src:url(data:font/woff2;base64,${(await readFile(file('assets/media/' + media.find(f => f.startsWith(prefix))))).toString('base64')})}`;
const fonts = await face('Outfit', '1b99372b') + await face('Geist Mono', '797e433a');

const save = async (buf, path, widths, full) => Promise.all([
  sharp(buf).resize(full).webp({ quality: 88 }).toFile(file(`images/${path}.webp`)),
  ...widths.map(w => sharp(buf).resize(w).webp({ quality: 86 }).toFile(file(`images/${path}-${w}.webp`))),
]);
const svg = (s, w) => sharp(Buffer.from(s), { density: 200 }).resize(w).png().toBuffer();

const browser = await chromium.launch({ channel: 'chrome' });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
const jobs = Object.entries(screens);
await Promise.all(Array.from({ length: 4 }, async () => {
  const p = await ctx.newPage();
  for (let j; (j = jobs.pop());) {
    await p.setContent(page(j[1], fonts)); await p.evaluate(() => document.fonts.ready);
    await save(await p.screenshot(), `screens/${j[0]}`, [320, 480, 640], 780);
  }
}));
const og = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await og.setContent(`<style>${fonts}body{margin:0;background:#D4FF3A;font-family:Outfit;color:#111113;height:630px;position:relative}h1{position:absolute;left:80px;top:130px;font-size:138px;line-height:1;letter-spacing:-.05em;margin:0}span{display:inline-block;background:#111113;color:#D4FF3A;border-radius:28px;padding:0 26px 12px;transform:rotate(-2deg);margin-top:14px}p{position:absolute;left:84px;top:470px;font-size:34px;margin:0}</style><h1>Good dog.<br><span>On cue.</span></h1><p>OffLeash AI, the pocket dog trainer</p><div style="position:absolute;right:40px;top:80px">${dog('idle', 'width="500" height="500"')}</div>`);
await og.evaluate(() => document.fonts.ready);
await og.screenshot({ path: file('og.png') });
await browser.close();

for (const [name, [w, , bg, [pose, size, left, top]]] of Object.entries(scenes))
  await save(await sharp(Buffer.from(bg)).composite([{ input: await svg(dog(pose), size), left, top }]).png().toBuffer(), `landing/${name}`, [320, 480], w);
for (const pose of ['idle', 'ruff', 'good', 'nailed', 'peek']) await save(await svg(dog(pose), 800), `scout/scout-${pose}`, [160, 320, 480, 640], 800);
await sharp(await svg(icon(), 96)).webp({ quality: 92 }).toFile(file('images/scout/icon-96.webp'));
await sharp(await svg(icon(), 512)).png().toFile(file('images/scout/icon-512.png'));
