// Strukturierte Daten (JSON-LD) – schema.org
import { site, abs, faqFor } from './data';
import type { Lang } from '../i18n/ui';

export const orgId = () => abs('/#organization');

export const orgSchema = (lang: Lang) => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': orgId(),
  name: site.name,
  slogan: site.slogan,
  url: abs(lang === 'de' ? '/' : '/en/'),
  logo: abs('/logo.svg'),
  image: abs('/logo.svg'),
  email: site.email,
  telephone: site.telefonLink,
  priceRange: '€€',
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.strasse,
    postalCode: site.plz,
    addressLocality: site.ort,
    addressCountry: 'DE',
  },
  areaServed: site.region.map((name) => ({ '@type': 'City', name })),
  knowsLanguage: ['de', 'en'],
  foundingDate: site.gruendung,
});

export const faqSchema = (lang: Lang, seite: string) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqFor(seite, lang).map((q) => ({
    '@type': 'Question',
    name: q.f,
    acceptedAnswer: { '@type': 'Answer', text: q.a },
  })),
});

export const serviceSchema = (name: string, description: string, url: string, lang: Lang) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  url: abs(url),
  inLanguage: lang,
  provider: { '@id': orgId() },
  areaServed: site.region.map((n) => ({ '@type': 'City', name: n })),
});

export const breadcrumbSchema = (items: { href: string; label: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.label, item: abs(it.href) })),
});
