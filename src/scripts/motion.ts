// Seitenweite Bewegung: weiches Scrollen, Parallax, Bild-Vorhänge, Laufband,
// Ablauf-Szene, Buchungs-Karte, Magnet-Buttons.
// Bei „Bewegung reduzieren“ passiert nichts: die Seite zeigt den Endzustand.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;
const desktop = () => innerWidth >= 900;
const root = document.documentElement;

function smoothScroll() {
  if (!fine || innerWidth < 1080) return;
  const lenis = new Lenis({ lerp: 0.11, anchors: { offset: -90 } });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  // Mobiles Menü und Dropdowns scrollen selbst
  document.querySelectorAll('.menu-panel').forEach((el) => el.setAttribute('data-lenis-prevent', ''));
}

function parallax() {
  const amp = desktop() ? 7 : 4;
  document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((img) => {
    const box = img.closest('.page-hero, .cta-band, section, .tile') ?? img.parentElement!;
    gsap.fromTo(img, { yPercent: -amp, scale: 1.16 }, {
      yPercent: amp, scale: 1.16, ease: 'none',
      scrollTrigger: { trigger: box, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
}

function imageReveal() {
  // ScrollTrigger statt IntersectionObserver: das zugeschnittene Bild hätte für IO keine sichtbare Fläche
  document.querySelectorAll<HTMLElement>('[data-img-reveal]').forEach((el) => {
    ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => el.classList.add('in') });
  });
}

function marquee() {
  document.querySelectorAll<HTMLElement>('[data-marquee]').forEach((track) => {
    const loop = gsap.to(track, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 });
    let dir = 1;
    ScrollTrigger.create({
      trigger: track, start: 'top bottom', end: 'bottom top',
      onToggle: (s) => (s.isActive ? loop.play() : loop.pause()),
      onUpdate: (s) => {
        dir = s.direction;
        const boost = 1 + Math.min(Math.abs(s.getVelocity()) / 400, 5);
        gsap.to(loop, { timeScale: boost * dir, duration: 0.2, overwrite: true,
          onComplete: () => { gsap.to(loop, { timeScale: dir, duration: 0.9 }); } });
      },
    });
  });
}

function stepsScene() {
  if (!desktop()) return;
  document.querySelectorAll<HTMLElement>('[data-steps]').forEach((list) => {
    const section = list.closest('section');
    const bar = section?.querySelector<HTMLElement>('.steps-progress');
    if (!section || !bar) return;
    root.classList.add('fx-pin');
    const items = Array.from(list.children) as HTMLElement[];
    const show = (n: number) => items.forEach((li, i) => li.classList.toggle('on', i <= n));
    show(0);
    ScrollTrigger.create({
      trigger: section,
      start: () => (section.offsetHeight > innerHeight - 80 ? 'top top+=80' : 'center center'),
      end: '+=180%', pin: true, scrub: true, anticipatePin: 1, invalidateOnRefresh: true,
      onUpdate: (s) => {
        gsap.set(bar, { scaleX: s.progress });
        show(Math.min(items.length - 1, Math.floor(s.progress * items.length)));
      },
    });
  });
}

function bookingCard() {
  document.querySelectorAll<HTMLElement>('[data-bcard]').forEach((card) => {
    const step = (n: number) => card.querySelectorAll(`[data-b="${n}"]`);
    const q = card.querySelector<HTMLElement>('.bc-q')!;
    const caret = card.querySelector<HTMLElement>('.bc-caret')!;
    const pick = card.querySelector<HTMLElement>('.bc-slot.pick')!;
    const btn = card.querySelector<HTMLElement>('.bc-btn')!;
    const text = q.dataset.q ?? q.textContent ?? '';
    const typed = { n: 0 };
    gsap.set(card, { opacity: 0, y: 40 });
    gsap.set(card.querySelectorAll('[data-b]'), { opacity: 0, y: 14 });
    q.textContent = '';
    const tl = gsap.timeline({ paused: true, defaults: { duration: 0.5, ease: 'power3.out' } });
    tl.to(card, { opacity: 1, y: 0, duration: 0.8 })
      .to(step(1), { opacity: 1, y: 0 }, '-=0.4')
      .to(step(2), { opacity: 1, y: 0 }, '-=0.2')
      .set(caret, { opacity: 1 })
      .to(typed, { n: text.length, duration: text.length * 0.055, ease: 'none',
        onUpdate: () => { q.textContent = text.slice(0, Math.round(typed.n)); } })
      .set(caret, { opacity: 0 }, '+=0.25')
      .to(step(3), { opacity: 1, y: 0 })
      .to(step(4), { opacity: 1, y: 0, stagger: 0.12 }, '+=0.15')
      .fromTo(pick, { scale: 1 }, { scale: 1.08, duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.inOut' }, '+=0.2')
      .to(step(5), { opacity: 1, y: 0 })
      .to(btn, { scale: 0.95, duration: 0.12, yoyo: true, repeat: 1, ease: 'power2.inOut' }, '+=0.25')
      .to(step(6), { opacity: 1, y: 0 }, '+=0.05');
    ScrollTrigger.create({ trigger: card, start: 'top 75%', once: true, onEnter: () => { tl.play(); } });
  });
}

function magnetic() {
  if (!fine) return;
  document.querySelectorAll<HTMLElement>('.btn').forEach((el) => {
    if (el.closest('.menu-panel')) return;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * 0.28);
      yTo((e.clientY - (r.top + r.height / 2)) * 0.38);
    });
    el.addEventListener('pointerleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)', overwrite: true });
    });
  });
}

if (!reduced) {
  root.classList.add('fx');
  smoothScroll();
  stepsScene(); // Pin zuerst, damit spätere Trigger seinen Abstand kennen
  parallax();
  imageReveal();
  marquee();
  bookingCard();
  magnetic();
  // Bilder und Schriften verschieben Höhen nachträglich
  addEventListener('load', () => ScrollTrigger.refresh());
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
