# Phase 3 – Sitemap, Wireframes, Conversion-Konzept

Ansprache: **Sie** · Sprache der Agentur-Website: **Deutsch** (Struktur ist mehrsprachig vorbereitet) · Gestaltung: Moodboard

---

## 1. Sitemap

```
/                                   Startseite
├── /leistungen/website             Service 01
├── /leistungen/google-profil       Service 02
├── /leistungen/online-terminbuchung Service 03
├── /preise                         Pakete, Änderungen, Zusatzleistungen, FAQ
├── /beispielprojekte               Übersicht (3 × Konzeptarbeit)
│   ├── /beispielprojekte/barbershop
│   ├── /beispielprojekte/kosmetikstudio
│   └── /beispielprojekte/cafe
├── /ueber-uns
├── /kontakt
│   └── /kontakt/danke              nach dem Absenden (noindex)
├── /webdesign-stuttgart            lokale SEO-Seiten – je eigener Text,
├── /webdesign-ludwigsburg          keine kopierten Seiten
├── /webdesign-kornwestheim
├── /impressum  /datenschutz  /agb
└── /404
```

**Hauptnavigation:** Leistungen (Untermenü mit 3 Seiten) · Preise · Beispielprojekte · Über uns · Kontakt · Button **„Erstberatung →“**
**Footer:** Leistungen · Orte (Stuttgart, Ludwigsburg, Kornwestheim) · Rechtliches · Kontakt · WhatsApp

---

## 2. Conversion-Konzept

**Ein Ziel pro Seite:** die *kostenlose Erstberatung*. Alles andere führt dorthin.

| Baustein | Umsetzung |
|---|---|
| **Haupt-CTA** | „Kostenlose Erstberatung →“ – Creme-Button, auf jeder Seite oben und unten |
| **Drei Kontaktwege** | Formular · Telefon · WhatsApp-Link. Die Zielgruppe ruft lieber an oder schreibt WhatsApp, als ein Formular auszufüllen |
| **Mobile Kontaktleiste** | unten fest auf dem Smartphone: *Anrufen · WhatsApp · Erstberatung* |
| **Vertrauen ohne Erfindungen** | Feste Preise sichtbar · Kosten im 1. Jahr ausgerechnet · Ablauf in 4 Schritten · Demo-Projekte als „Konzeptarbeit“ markiert · persönliche Vorstellung (Über uns) · Hinweise „EU-Hosting · ohne Tracking-Cookies“ |
| **Einwände beantworten** | FAQ zu: Laufzeit, Kosten, „Ich habe keine Ahnung von Technik“, Fotos/Texte, Zweitsprache, Datenschutz, Kündigung |
| **Erstkunden-Angebot** | „50 % auf die Einrichtung – für unsere ersten 3 Kunden, gegen Referenz und Google-Bewertung.“ Ehrlich formuliert, **keine** künstliche Verknappung (kein Countdown, kein „nur noch 1 Platz“) |
| **Formular mit wenig Hürden** | Pflicht nur: Name, E-Mail **oder** Telefon, Wunschleistung. Unternehmen und Nachricht freiwillig. Hinweis darunter: „Antwort innerhalb von 1 Werktag.“ *(Platzhalter – bitte bestätigen)* |
| **Klare Sprache** | Jede Leistung in Alltagsworten: „Ihre Öffnungszeiten stimmen bei Google“ statt „Local-SEO-Optimierung“ |

**Messbar ohne Cookies:** cookiefreie, EU-gehostete Statistik (Vorschlag: Plausible EU oder Simple Analytics) zählt Klicks auf *Anrufen*, *WhatsApp* und *Formular gesendet*.

---

## 3. Seitenaufbau (Wireframes)

Die Startseite gibt es zusätzlich als Bild: `docs/wireframes/startseite-desktop.png` und `startseite-mobil.png`.

### Startseite
| # | Abschnitt | Inhalt | Effekt (React Bits) |
|---|---|---|---|
| 1 | **Header** | Header-Logo · Navigation · Button „Erstberatung →“ | – |
| 2 | **Hero** | Bild *Gebäude mit Mond* · H1 „Make Your Business / *Shine.*“ · Unterzeile (Deutsch) · CTAs „Kostenlose Erstberatung“ + „Leistungen ansehen“ · Zeile „EU-Hosting · ohne Tracking-Cookies · Deutsch + Ihre Sprache“ · „Nach unten scrollen“ | **BlurText** (Überschrift erscheint weich) · **ShinyText** auf „Shine.“ · wenige **Particles** als Sterne im Himmel (nur Desktop) |
| 3 | **Für wen** | „Für Ihren *Barbershop / Kosmetikstudio / Praxis / Café …*“ | **RotatingText** |
| 4 | **Leistungen** | 3 Karten: Website · Google-Profil · Online-Buchung – je Icon, 3 Punkte, Link | **SpotlightCard** (Licht folgt der Maus) |
| 5 | **Vorteile** | Bento-Raster wie Moodboard: Zweisprachig · Alles aus einer Hand · Feste Monatspauschale · Änderungen in 3 Werktagen · Datenschutzfreundlich · Persönlich vor Ort – dazwischen Bildkacheln | **AnimatedContent** (Kacheln gleiten ein) |
| 6 | **Ablauf in 4 Schritten** | 1 Erstgespräch · 2 Konzept & Inhalte · 3 Umsetzung & Freigabe · 4 Live & Betreuung | **ScrollReveal** |
| 7 | **Beispielprojekte** | 3 Karten mit Badge „Konzeptarbeit“ | **TiltedCard** |
| 8 | **Pakete** | Start · Standard (Beliebt) · Plus – Monatspreis groß, Einrichtung darunter, „1. Jahr gesamt: …“ · Erstkunden-Angebot · Link „Alle Details zu den Preisen“ | **StarBorder** um das Standard-Paket |
| 9 | **FAQ** | 6 Fragen, aufklappbar | – (natives `<details>`, funktioniert ohne JavaScript) |
| 10 | **Kontakt** | Kurzformular + Telefon + WhatsApp · Hintergrund *Seidenwellen* | – |
| 11 | **Footer** | Logo · Orte · Leistungen · Rechtliches | – |

### Leistungsseiten (gleiche Vorlage für alle 3)
1. Hero: H1 („Ihre Website. Modern, schnell, *zweisprachig.*“) · Unterzeile · CTA
2. „Kennen Sie das?“ – 3 typische Probleme der Zielgruppe
3. Was Sie bekommen – Liste in Alltagssprache
4. Ihre Vorteile – 3–4 Kacheln
5. So läuft es ab – 4 Schritte
6. In welchen Paketen enthalten – Mini-Paketvergleich
7. FAQ zur Leistung
8. CTA-Abschnitt

*Online-Terminbuchung:* Hinweis „Wir richten bewährte Tools ein (z. B. Zeeg, meetergo – Server in Deutschland, AV-Vertrag). Für Arzt- und Zahnarztpraxen empfehlen wir spezialisierte Praxis-Software.“

### Preise
1. Hero „Transparente Preise. *Keine Überraschungen.*“
2. 3 Pakete + Vergleichstabelle (Mobil: Karten statt Tabelle)
3. **„Was ist eine Änderung?“** – 3 Karten: Klein (zählt 1×, ca. 15 Min.) · Mittel (zählt 3×, ca. 1 Std.) · Großes Update (eigenes Angebot) – jeweils mit Beispielen; darunter die Regeln (eigene Fehler kostenlos, Verfall am Monatsende, Umsetzung in 3 Werktagen)
4. Zusatz-Änderungen: Klein 10 € · Mittel 30 € · 5er-Paket 40 € (ohne Ablauf) · Express +50 %
5. Erstkunden-Angebot
6. Laufzeit: 12 Monate, danach monatlich kündbar · Hinweis MwSt. *(Platzhalter)*
7. FAQ · CTA

### Beispielprojekte / Referenzen
**Echte Referenz (Vorschlag als Nr. 1):** *Derya Kılıç – Psychologische Beratung, Hypnose & Deep EFT, Kornwestheim* (deryasenkilic.de). Gebaut von Betül Kılıç. Zeigt genau die Blue-Hour-Leistungen: dreisprachig (TR/DE/EN), Online-Terminbuchung, WhatsApp- und Instagram-Kontakt, Preisliste, FAQ, Kundenportal, Google-Bewertungen. Screenshots: `brand/images/referenzen/derya-kilic/`. **Vor Veröffentlichung: schriftliches OK der Kundin.** Keine Aussagen zu Therapie-Erfolgen, nur zur Website.

Übersicht mit 3 Karten → Detailseite je Projekt: Ausgangslage (fiktiv, klar gekennzeichnet) · Ziel · Lösung · Bildschirm-Ansichten Desktop/Mobil · „Diese Seite ist eine Konzeptarbeit – kein echter Kunde.“
Vorschlag fiktive Namen (prüfe ich vor Phase 4 auf Verwechslung mit echten Betrieben): **Klinge & Kamm** (Barbershop, Ludwigsburg) · **Studio Lumi** (Kosmetik, Stuttgart) · **Café Morgenrot** (Kornwestheim).

### Über uns
Philosophie · Qualität · Persönliche Betreuung · Platz für Foto und kurze Vorstellung · Werte-Pillen (wie Moodboard) · CTA. *(Platzhaltertext)*

### Kontakt
Formular (Name, Unternehmen, E-Mail, Telefon, Wunschleistung, Nachricht) → `[FORM_ENDPOINT]` · E-Mail · Telefon · WhatsApp-Link · Datenschutz-Hinweis unter dem Button · Spam-Schutz per unsichtbarem Feld (kein Captcha-Dienst nötig)

### Lokale Seiten (Stuttgart / Ludwigsburg / Kornwestheim)

> **Gestrichen (Dez. 2026):** Keine Städteseiten. Versteckte Seiten nur für Google gelten als Doorway Pages (Spam-Richtlinie) – deshalb ganz weggelassen.
Eigener Einleitungstext je Ort · typische Branchen dort · „Termin bei Ihnen vor Ort“ · Leistungen kurz · Pakete-Link · CTA. Strukturierte Daten (LocalBusiness / ProfessionalService) mit `areaServed`.

---

## 4. React Bits – Regeln für Tempo und Barrierefreiheit

- Nur als **React-Inseln** in Astro, geladen erst wenn sichtbar (`client:visible`) → die Seite bleibt statisch und schnell.
- **Höchstens 2–3 Effekte pro Seite.** Kein Effekt darf Inhalt verstecken: Ohne JavaScript ist alles lesbar.
- Bei „Bewegung reduzieren“ (Systemeinstellung) sind alle Animationen aus.
- WebGL-Hintergründe (Particles) **nur auf Desktop**. Schwere 3D-Effekte (z. B. Silk mit three.js) nutze ich nicht – stattdessen das Seidenwellen-Bild aus dem Moodboard.
- Komponenten werden als Quellcode ins Projekt kopiert (so ist React Bits gedacht) – keine fremden Server zur Laufzeit.

---

## 5. Inhalte ohne Programmieren ändern

```
src/content/
├── site.json            Name, Slogan, Kontakt, WhatsApp, Platzhalter
├── pakete.json          Preise, Leistungen je Paket, „Beliebt“
├── aenderungen.json     Definition klein/mittel/groß, Zusatzpreise
├── faq.json             Fragen & Antworten
├── leistungen/*.md      Texte der 3 Leistungsseiten
├── projekte/*.md        Beispielprojekte
├── orte/*.md            Stuttgart, Ludwigsburg, Kornwestheim
└── seiten/*.md          Über uns, Impressum, Datenschutz, AGB
```
Preis ändern = eine Zahl in `pakete.json` ändern. Der Name kommt zentral aus `site.json` + `brand/brand.config.json`.

---

## 6. Offene Punkte für dich

1. **Antwortzeit** im Formular: „innerhalb von 1 Werktag“ – passt das?
2. **Fiktive Projektnamen** okay (Klinge & Kamm, Studio Lumi, Café Morgenrot)?
3. **Agentur-Website nur Deutsch** zum Start – okay? (Zweite Sprache später jederzeit möglich.)
