import ScrollReveal from '../reactbits/ScrollReveal';

// Text erscheint Wort für Wort beim Scrollen (nur reiner Text).
export default function Scroll({ text, className = '' }: { text: string; className?: string }) {
  return (
    <ScrollReveal mode="enter" effect="rise" splitBy="words" enableBlur blurStrength={4} containerClassName={`scroll-reveal rb-anim ${className}`} textClassName="scroll-reveal-text">
      {text}
    </ScrollReveal>
  );
}
