import RotatingText from '../reactbits/RotatingText';

export default function Rotating({ texts }: { texts: string[] }) {
  return (
    <RotatingText
      texts={texts}
      effect="slide"
      animatePresenceMode="wait"
      rotationInterval={2400}
      staggerDuration={0.018}
      staggerFrom="last"
      splitBy="characters"
      blur={0}
      mainClassName="rotating"
      elementLevelClassName="rotating-char"
    />
  );
}
