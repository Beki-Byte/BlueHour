import RotatingText from '../reactbits/RotatingText';

export default function Rotating({ texts }: { texts: string[] }) {
  return (
    <RotatingText
      texts={texts}
      effect="blur"
      rotationInterval={2600}
      staggerDuration={0.02}
      splitBy="characters"
      mainClassName="rotating rb-anim"
      elementLevelClassName="rotating-char"
    />
  );
}
