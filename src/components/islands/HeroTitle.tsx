import BlurText from '../reactbits/BlurText';
import ShinyText from '../reactbits/ShinyText';

// H1 der Startseite: BlurText (Zeile 1) + ShinyText auf dem Akzentwort.
export default function HeroTitle({ line1, accent }: { line1: string; accent: string }) {
  return (
    <h1 className="hero-title rb-anim">
      <BlurText as="span" text={line1} trigger="load" delay={110} animateBy="words" direction="top" className="hero-l1" />
      <span className="hero-l2">
        <ShinyText text={accent} color="#BFC1E3" shineColor="#F7EFE8" speed={3.2} delay={1.2} shineWidth={34} />
      </span>
    </h1>
  );
}
