// Screenshots der Konzept-Mockups → brand/images/konzepte/<id>/{desktop,mobil}.png
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
const ids = ['klinge-kamm', 'cafe-morgenrot'];
const b = await chromium.launch();
for (const id of ids) {
  const out = resolve(`brand/images/konzepte/${id}`); mkdirSync(out, { recursive: true });
  const url = 'file://' + resolve(`brand/tools/konzepte/${id}.html`);
  let p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(url); await p.waitForTimeout(300); await p.screenshot({ path: `${out}/desktop.png` }); await p.close();
  p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await p.goto(url); await p.waitForTimeout(300); await p.screenshot({ path: `${out}/mobil.png` }); await p.close();
}
await b.close();
