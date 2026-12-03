import ScrollReveal from '../reactbits/ScrollReveal';

// Großer Satz, der beim Scrollen Wort für Wort aufleuchtet (React Bits ScrollReveal).
export default function Statement({ text }: { text: string }) {
  return (
    <ScrollReveal mode="scrub" effect="fade" splitBy="words" enableBlur blurStrength={6} baseOpacity={0.12} baseRotation={2} containerClassName="statement rb-anim" textClassName="statement-text">
      {text}
    </ScrollReveal>
  );
}
