// Erzeugt alle Logo-SVGs aus brand/brand.config.json – Logo exakt nach Moodboard:
// Stern mit vier Spitzen + feinen Diagonalstrahlen, auslaufender Bogen, Wortmarke in Playfair Display.
// Aufruf: npm run logos
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import opentype from 'opentype.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const brandDir = path.resolve(here, '..');
const outDir = path.join(brandDir, 'logo');
const cfg = JSON.parse(fs.readFileSync(path.join(brandDir, 'brand.config.json'), 'utf8'));
const C = cfg.colors;
const serif = opentype.loadSync(path.join(here, 'source-fonts/playfair-display-latin-400-normal.woff'));
const r = (n) => Math.round(n * 100) / 100;

// ---------- Geometrie (Mittelpunkt des Sterns = 0,0) ----------
// Hauptstern: oben 155, unten 150, links 110, rechts 80 – leicht asymmetrisch wie im Moodboard
function spike(top, right, bottom, left, k) {
  // schlanke, nach innen geschwungene Spitzen (kubische Kurven nahe der Achsen)
  const a = k * 0.35, b = k * 3.2;
  return `M0 ${-top}C${a} ${-b} ${b} ${-a} ${right} 0C${b} ${a} ${a} ${b} 0 ${bottom}C${-a} ${b} ${-b} ${a} ${-left} 0C${-b} ${-a} ${-a} ${-b} 0 ${-top}Z`;
}
const STAR = spike(155, 80, 150, 110, 6);
// feine Diagonalstrahlen (um 45° gedreht)
const RAYS = `<g transform="rotate(45)">${'<path d="' + spike(92, 40, 52, 46, 1) + '"/>'}</g>`;
// Bogen: dünne Sichel, in der Mitte am kräftigsten, zu den Enden auslaufend
const ARC = 'M-285 135Q10 -144 285 125Q10 -128 -285 135Z';
// Schweif (Header-Logo): nur der linke Teil des Bogens, von links unten zum Stern
const TAIL = 'M-250 128Q-150 10 0 -3Q-146 24 -250 128Z';

const variants = {
  negativ: { text: C.ivory, starA: "#A9A7D6", starB: C.cream, arc: C.lavenderLight, rays: C.lavenderLight, fade: true },
  positiv: { text: C.midnight, starA: C.midnight, starB: C.midnight, arc: C.indigo, rays: C.indigo, fade: true },
  'mono-schwarz': { text: '#000000', starA: '#000000', starB: '#000000', arc: '#000000', rays: '#000000', fade: false },
  'mono-weiss': { text: '#FFFFFF', starA: '#FFFFFF', starB: '#FFFFFF', arc: '#FFFFFF', rays: '#FFFFFF', fade: false },
};

function defs(v, id) {
  const arcStops = v.fade
    ? `<stop offset="0" stop-color="${v.arc}" stop-opacity=".1"/><stop offset=".12" stop-color="${v.arc}" stop-opacity=".55"/><stop offset=".42" stop-color="${v.arc}"/><stop offset=".58" stop-color="${v.starB}"/><stop offset=".85" stop-color="${v.arc}" stop-opacity=".75"/><stop offset="1" stop-color="${v.arc}" stop-opacity=".3"/>`
    : `<stop offset="0" stop-color="${v.arc}"/><stop offset="1" stop-color="${v.arc}"/>`;
  return `<defs><linearGradient id="${id}s" x1="-110" y1="0" x2="80" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${v.starA}"/><stop offset=".38" stop-color="${v.starA}"/><stop offset=".58" stop-color="${v.starB}"/><stop offset="1" stop-color="${v.starB}"/></linearGradient><linearGradient id="${id}a" x1="-285" y1="0" x2="285" y2="0" gradientUnits="userSpaceOnUse">${arcStops}</linearGradient></defs>`;
}
const starGroup = (v, id) =>
  `<g fill="${v.rays}" opacity="${v.fade ? 0.75 : 1}">${RAYS}</g><path d="${STAR}" fill="url(#${id}s)"/>`;

function textPath(size, x, baseline, align = 'left') {
  const w = serif.getAdvanceWidth(cfg.wordmark, size);
  const p = serif.getPath(cfg.wordmark, align === 'center' ? x - w / 2 : x, baseline, size);
  return { d: p.toPathData(2), box: p.getBoundingBox() };
}

function svg(box, body, title, bg) {
  const { x, y, w, h } = box;
  const bgRect = bg ? `<rect x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}" fill="${bg}"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${r(x)} ${r(y)} ${r(w)} ${r(h)}" width="${r(w)}" height="${r(h)}" role="img" aria-label="${title}"><title>${title}</title>${body.replace('<!--BG-->', bgRect)}</svg>\n`;
}

const files = {};
const name = cfg.name;
// Playfair: Versalhöhe ≈ 0,708 em
const CAP = 0.708;

for (const [vn, v] of Object.entries(variants)) {
  const id = 'bh' + vn.replace(/[^a-z]/g, '');

  // 1) Hauptlogo (gestapelt): Stern auf dem Bogen, darunter die Wortmarke
  {
    const size = 155 / CAP;
    const t = textPath(size, 5, 150 + 155, 'center');
    const x1 = Math.min(t.box.x1, -285), x2 = Math.max(t.box.x2, 285);
    const pad = 4;
    const box = { x: x1 - pad, y: -155 - pad, w: x2 - x1 + pad * 2, h: t.box.y2 + 155 + pad * 2 };
    const body = defs(v, id) + `<path d="${ARC}" fill="url(#${id}a)"/>` + starGroup(v, id) + `<path d="${t.d}" fill="${v.text}"/>`;
    files[`logo-${vn}.svg`] = svg(box, body, name);
  }

  // 2) Header-Logo (horizontal): Stern mit Schweif links, Wortmarke rechts
  {
    const size = 98 / CAP;
    const t = textPath(size, 172, 89);
    const pad = 4;
    const box = { x: -250 - pad, y: -155 - pad, w: t.box.x2 + 250 + pad * 2, h: 305 + pad * 2 };
    const body = defs(v, id).replace(`x1="-285" y1="0" x2="285"`, `x1="-250" y1="0" x2="20"`) +
      `<path d="${TAIL}" fill="url(#${id}a)"/>` + starGroup(v, id) + `<path d="${t.d}" fill="${v.text}"/>`;
    files[`logo-horizontal-${vn}.svg`] = svg(box, body, name);
  }

  // 3) Stern allein (wie Kachel im Moodboard)
  {
    const box = { x: -115, y: -160, w: 230, h: 315 };
    files[`stern-${vn}.svg`] = svg(box, defs(v, id) + starGroup(v, id), name);
  }

  // 4) Wortmarke allein
  {
    const t = textPath(100, 0, 0);
    const pad = 2;
    const box = { x: t.box.x1 - pad, y: t.box.y1 - pad, w: t.box.x2 - t.box.x1 + pad * 2, h: t.box.y2 - t.box.y1 + pad * 2 };
    files[`wortmarke-${vn}.svg`] = svg(box, `<path d="${t.d}" fill="${v.text}"/>`, name);
  }
}

// App-Icon / Profilbild und Favicon: Stern auf Mitternachtsblau
{
  const v = variants.negativ, id = 'bhicon';
  const body = '<!--BG-->' + defs(v, id) + `<g transform="translate(0 -2) scale(1.18)">${starGroup(v, id)}</g>`;
  files['icon-app.svg'] = svg({ x: -256, y: -256, w: 512, h: 512 }, body, name, C.midnight);
  const fav = '<!--BG-->' + defs(v, 'bhfav') + `<g transform="scale(1.32)"><path d="${STAR}" fill="url(#bhfavs)"/></g>`;
  files['favicon.svg'] = svg({ x: -256, y: -256, w: 512, h: 512 }, fav, name, C.midnight);
}

fs.mkdirSync(outDir, { recursive: true });
for (const f of fs.readdirSync(outDir)) if (f.endsWith('.svg')) fs.unlinkSync(path.join(outDir, f));
for (const [f, content] of Object.entries(files)) fs.writeFileSync(path.join(outDir, f), content);
console.log(`${Object.keys(files).length} Logo-Dateien für „${name}“ erzeugt → brand/logo/`);
