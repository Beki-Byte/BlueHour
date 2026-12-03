// Zentrale Zugriffe auf Inhalte und Bilder.
import type { ImageMetadata } from 'astro';
import site from '../content/site.json';
import leistungenData from '../content/leistungen.json';
import projekteData from '../content/projekte.json';
import paketeData from '../content/pakete.json';
import faqData from '../content/faq.json';
import type { Lang } from '../i18n/ui';
import { servicePath, projectPath } from '../i18n/ui';

export { site };
export const leistungen = leistungenData.leistungen;
export const ablauf = leistungenData.ablauf;
export const projekte = projekteData.projekte;
export const pakete = paketeData;

const imgs = import.meta.glob<{ default: ImageMetadata }>('../../brand/images/**/*.{webp,png,jpg}', { eager: true });
export const img = (rel: string): ImageMetadata => {
  const key = `../../brand/images/${rel}`;
  const hit = imgs[key] ?? imgs[`${key}.webp`] ?? imgs[`${key}.png`];
  if (!hit) throw new Error(`Bild fehlt: ${rel}`);
  return hit.default;
};

export const faqFor = (seite: string, lang: Lang) =>
  faqData.fragen.filter((q) => q.seiten.includes(seite)).map((q) => q[lang]);

export const serviceHref = (lang: Lang, id: string) => {
  const s = leistungen.find((l) => l.id === id)!;
  return servicePath(lang, s[lang].slug);
};
export const projectHref = (lang: Lang, id: string) => {
  const p = projekte.find((x) => x.id === id)!;
  return projectPath(lang, p[lang].slug);
};

export const whatsappHref = (lang: Lang) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappText[lang])}`;

export const abs = (path: string) => new URL(path, site.domain).toString();
