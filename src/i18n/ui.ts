// Sprachen, Wege (URLs) und kurze Oberflächentexte.
// Längere Inhalte liegen in src/content/*.json und *.md.

export type Lang = 'de' | 'en';
export const languages: Lang[] = ['de', 'en'];

export const routes = {
  home: { de: '/', en: '/en/' },
  pricing: { de: '/preise/', en: '/en/pricing/' },
  projects: { de: '/beispielprojekte/', en: '/en/projects/' },
  about: { de: '/ueber-uns/', en: '/en/about/' },
  contact: { de: '/kontakt/', en: '/en/contact/' },
  thanks: { de: '/kontakt/danke/', en: '/en/contact/thanks/' },
  imprint: { de: '/impressum/', en: '/impressum/' },
  privacy: { de: '/datenschutz/', en: '/datenschutz/' },
  terms: { de: '/agb/', en: '/agb/' },
} as const;

export const servicePath = (lang: Lang, slug: string) =>
  lang === 'de' ? `/leistungen/${slug}/` : `/en/services/${slug}/`;
export const projectPath = (lang: Lang, slug: string) =>
  lang === 'de' ? `/beispielprojekte/${slug}/` : `/en/projects/${slug}/`;

export const ui = {
  de: {
    htmlLang: 'de-DE',
    ogLocale: 'de_DE',
    skip: 'Zum Inhalt springen',
    nav: { services: 'Leistungen', pricing: 'Preise', projects: 'Projekte', about: 'Über uns', contact: 'Kontakt' },
    menu: 'Menü',
    close: 'Schließen',
    cta: 'Kostenlose Erstberatung',
    ctaShort: 'Erstberatung',
    seeServices: 'Leistungen ansehen',
    more: 'Mehr erfahren',
    call: 'Anrufen',
    whatsapp: 'WhatsApp',
    trustline: ['EU-Hosting', 'ohne Tracking-Cookies', 'Deutsch + Ihre Sprache'],
    scroll: 'Nach unten scrollen',
    langLabel: 'Sprache wählen',
    footer: {
      claim: 'Websites, Google-Profile und Online-Terminbuchung für lokale Unternehmen in der Region Stuttgart.',
      services: 'Leistungen',
      company: 'Blue Hour',
      local: 'Region',
      legal: 'Rechtliches',
      imprint: 'Impressum',
      privacy: 'Datenschutz',
      terms: 'AGB',
      note: 'Kein Tracking, keine Cookies – nur eine cookiefreie Besucherstatistik.',
    },
    perMonth: '/ Monat',
    setup: 'einmalige Einrichtung',
    firstYear: 'Im 1. Jahr gesamt',
    popular: 'Beliebt',
    choose: 'Paket anfragen',
    allPrices: 'Alle Details zu den Preisen',
    concept: 'Konzeptarbeit',
    reference: 'Echtes Kundenprojekt',
    viewProject: 'Projekt ansehen',
    form: {
      name: 'Ihr Name',
      company: 'Unternehmen',
      email: 'E-Mail',
      phone: 'Telefon',
      service: 'Wunschleistung',
      message: 'Nachricht',
      optional: 'freiwillig',
      required: 'Pflichtfeld',
      contactHint: 'Bitte E-Mail oder Telefon angeben – wir melden uns so, wie es Ihnen lieber ist.',
      choose: 'Bitte wählen',
      options: ['Website', 'Google-Unternehmensprofil', 'Online-Terminbuchung', 'Paket Start', 'Paket Standard', 'Paket Plus', 'Ich weiß es noch nicht'],
      submit: 'Anfrage senden',
      privacy: 'Mit dem Absenden werden Ihre Angaben zur Bearbeitung der Anfrage verwendet. Mehr in der',
      privacyLink: 'Datenschutzerklärung',
      response: 'Wir antworten innerhalb von',
    },
  },
  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    skip: 'Skip to content',
    nav: { services: 'Services', pricing: 'Pricing', projects: 'Projects', about: 'About', contact: 'Contact' },
    menu: 'Menu',
    close: 'Close',
    cta: 'Free consultation',
    ctaShort: 'Consultation',
    seeServices: 'View services',
    more: 'Learn more',
    call: 'Call',
    whatsapp: 'WhatsApp',
    trustline: ['EU hosting', 'no tracking cookies', 'German + your language'],
    scroll: 'Scroll down',
    langLabel: 'Choose language',
    footer: {
      claim: 'Websites, Google Business Profiles and online booking for local businesses in the Stuttgart region.',
      services: 'Services',
      company: 'Blue Hour',
      local: 'Region',
      legal: 'Legal (German)',
      imprint: 'Imprint',
      privacy: 'Privacy policy',
      terms: 'Terms',
      note: 'No tracking, no cookies – only cookie-free visitor statistics.',
    },
    perMonth: '/ month',
    setup: 'one-time setup',
    firstYear: 'Total in year 1',
    popular: 'Popular',
    choose: 'Request package',
    allPrices: 'All pricing details',
    concept: 'Concept work',
    reference: 'Real client project',
    viewProject: 'View project',
    form: {
      name: 'Your name',
      company: 'Business',
      email: 'Email',
      phone: 'Phone',
      service: 'Service you are interested in',
      message: 'Message',
      optional: 'optional',
      required: 'required',
      contactHint: 'Please provide email or phone – we will get back to you the way you prefer.',
      choose: 'Please choose',
      options: ['Website', 'Google Business Profile', 'Online booking', 'Start package', 'Standard package', 'Plus package', "I'm not sure yet"],
      submit: 'Send request',
      privacy: 'Your details are only used to handle your request. More in our',
      privacyLink: 'privacy policy (German)',
      response: 'We reply within',
    },
  },
} as const;

export const t = (lang: Lang) => ui[lang];

export const euro = (n: number, lang: Lang) =>
  new Intl.NumberFormat(lang === 'de' ? 'de-DE' : 'en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);
