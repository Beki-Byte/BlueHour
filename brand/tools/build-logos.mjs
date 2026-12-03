// Erzeugt alle Logo-SVGs aus brand/brand.config.json.
// Aufruf: npm run logos
// Schrift wird in Vektorpfade umgewandelt → die SVGs funktionieren überall ohne installierte Schrift.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import opentype from 'opentype.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const brandDir = path.resolve(here, '..');
const outDir = path.join(brandDir, 'logo');
const cfg = JSON.parse(fs.readFileSync(path.join(brandDir, 'brand.config.json'), 'utf8'));
const C = cfg.colors;

const sans = opentype.loadSync(path.join(here, 'source-fonts/bricolage-grotesque-latin-600-normal.woff'));
const serif = opentype.loadSync(path.join(here, 'source-fonts/instrument-serif-latin-400-italic.woff'));

const r = (n) => Math.round(n * 100) / 100;

// ---------- Farbvarianten ----------
// positiv = dunkel auf hell, negativ = hell auf dunkel, mono = einfarbig (Stempel, Gravur, Fax, Rechnung s/w)
const variants = {
  positiv: { ink: C.night900, light: C.amber400, bg: null },
  negativ: { ink: C.cream50, light: C.amber400, bg: null },
  'mono-schwarz': { ink: '#000000', light: null, bg: null },
  'mono-weiss': { ink: '#FFFFFF', light: null, bg: null },
};

// ---------- Wortmarke ----------
function wordmark(size = 100) {
  const sansPath = sans.getPath(cfg.wordmark.sans, 0, 0, size);
  const sb = sansPath.getBoundingBox();
  const gap = size * 0.2;
  const serifSize = size * 1.16; // optischer Ausgleich: Instrument Serif hat kleinere x-Höhe
  const serifPath = serif.getPath(cfg.wordmark.serif, sb.x2 + gap, 0, serifSize);
  const eb = serifPath.getBoundingBox();
  const x1 = Math.min(sb.x1, eb.x1), x2 = Math.max(sb.x2, eb.x2);
  const y1 = Math.min(sb.y1, eb.y1), y2 = Math.max(sb.y2, eb.y2);
  return {
    d: [sansPath.toPathData(2), serifPath.toPathData(2)],
    box: { x: x1, y: y1, w: x2 - x1, h: y2 - y1 },
  };
}

// ---------- Monogramm „bh“ ----------
// Raster 100 × 100, Strichstärke 12. b und h teilen sich den mittleren Stamm.
// Der Bogen des h ist ein erleuchtetes Tor: die Innenfläche leuchtet in Bernstein.
const MONO = {
  ink: [
    'M0 0H12V100H0Z', // Stamm b
    'M28 44A28 28 0 1 1 28 100A28 28 0 1 1 28 44ZM28 56A16 16 0 1 0 28 88A16 16 0 1 0 28 56Z', // Bauch b
    'M44 0H56V100H44Z', // gemeinsamer Stamm
    'M44 72A28 28 0 0 1 100 72V100H88V72A16 16 0 0 0 56 72Z', // Bogen h
  ],
  light: 'M56 100V72A16 16 0 0 1 88 72V100Z', // erleuchtetes Tor
  box: { x: 0, y: 0, w: 100, h: 100 },
};

// ---------- Symbol „Schaufenster“ ----------
// Rundbogenfenster mit Rahmen: oben der Abendhimmel (offen), unten das warme Licht.
// Raster 56 × 100, Rahmenstärke 8. Das Licht füllt nur das untere Drittel – wie ein Fenster, hinter dem noch jemand arbeitet.
const WINDOW = {
  frame: 'M0 28A28 28 0 0 1 56 28V100H0ZM8 28A20 20 0 0 1 48 28V92H8Z',
  light: 'M8 66H48V92H8Z',
  box: { x: 0, y: 0, w: 56, h: 100 },
};

// ---------- SVG-Helfer ----------
function svg({ w, h, body, title, bg }) {
  const bgRect = bg ? `<rect width="${r(w)}" height="${r(h)}" fill="${bg}"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r(w)} ${r(h)}" width="${r(w)}" height="${r(h)}" role="img" aria-label="${title}"><title>${title}</title>${bgRect}${body}</svg>\n`;
}
const g = (tx, ty, s, inner) => `<g transform="translate(${r(tx)} ${r(ty)}) scale(${r(s)})">${inner}</g>`;
const p = (d, fill) => `<path d="${d}" fill="${fill}"/>`;

function monogramBody(v) {
  const inner = MONO.ink.map((d) => p(d, v.ink)).join('') + (v.light ? p(MONO.light, v.light) : '');
  return inner;
}
function windowBody(v) {
  return `<path d="${WINDOW.frame}" fill="${v.ink}" fill-rule="evenodd"/>` + p(WINDOW.light, v.light || v.ink);
}
function wordBody(wm, v) {
  return wm.d.map((d) => p(d, v.ink)).join('');
}

const files = {};
const pad = 0; // Schutzraum wird im Styleguide definiert, nicht in die Datei gebacken
const wm = wordmark(100);
const name = cfg.name;

for (const [vn, v] of Object.entries(variants)) {
  // 1 Wortmarke
  files[`wortmarke-${vn}.svg`] = svg({
    w: wm.box.w + pad * 2, h: wm.box.h + pad * 2, title: name,
    body: g(pad - wm.box.x, pad - wm.box.y, 1, wordBody(wm, v)),
  });

  // 2 Monogramm
  files[`monogramm-${vn}.svg`] = svg({ w: 100, h: 100, title: name, body: monogramBody(v) });

  // 3 Symbol Schaufenster
  files[`symbol-${vn}.svg`] = svg({ w: 56, h: 100, title: name, body: windowBody(v) });

  // Lockup: Monogramm + Wortmarke (horizontal)
  {
    const mh = wm.box.h * 1.05; // Monogramm etwas höher als die Wortmarke
    const s = mh / 100;
    const gap = mh * 0.42;
    const w = mh + gap + wm.box.w, h = Math.max(mh, wm.box.h);
    const body = g(0, (h - mh) / 2, s, monogramBody(v)) +
      g(mh + gap - wm.box.x, (h - wm.box.h) / 2 - wm.box.y, 1, wordBody(wm, v));
    files[`lockup-monogramm-${vn}.svg`] = svg({ w, h, title: name, body });
  }
  // Lockup: Symbol + Wortmarke
  {
    const sh = wm.box.h * 1.25;
    const s = sh / 100, sw = 56 * s;
    const gap = sh * 0.32;
    const w = sw + gap + wm.box.w, h = Math.max(sh, wm.box.h);
    const body = g(0, (h - sh) / 2, s, windowBody(v)) +
      g(sw + gap - wm.box.x, (h - wm.box.h) / 2 - wm.box.y, 1, wordBody(wm, v));
    files[`lockup-symbol-${vn}.svg`] = svg({ w, h, title: name, body });
  }
}

// App-Icon / Social-Profilbild (quadratisch, mit Fläche)
files['icon-monogramm-app.svg'] = svg({
  w: 512, h: 512, title: name, bg: C.night900,
  body: g(136, 136, 2.4, monogramBody(variants.negativ)),
});
files['icon-symbol-app.svg'] = svg({
  w: 512, h: 512, title: name, bg: C.night900,
  body: g(256 - 28 * 3, 256 - 50 * 3, 3, windowBody(variants.negativ)),
});
// Favicon: Symbol funktioniert auch bei 16 px
files['favicon.svg'] = svg({
  w: 32, h: 32, title: name, bg: C.night900,
  body: g(16 - 28 * 0.26, 16 - 50 * 0.26, 0.26, windowBody(variants.negativ)),
});

fs.mkdirSync(outDir, { recursive: true });
for (const f of fs.readdirSync(outDir)) if (f.endsWith('.svg')) fs.unlinkSync(path.join(outDir, f));
for (const [f, content] of Object.entries(files)) fs.writeFileSync(path.join(outDir, f), content);
console.log(`${Object.keys(files).length} Logo-Dateien für „${name}“ erzeugt → brand/logo/`);
