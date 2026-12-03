import type { ReactNode } from 'react';
import StarBorder from '../reactbits/StarBorder';

// Leuchtender Rand um das beliebte Paket.
export default function StarBox({ children }: { children?: ReactNode }) {
  return (
    <StarBorder
      as="div"
      className="star-box"
      color="#E2AF7D"
      trailColor="#BFC1E3"
      duration={6}
      radius={18}
      thickness={1.2}
      hover="brighten"
      clickPulse={false}
      backgroundColor="transparent"
      textColor="inherit"
      borderColor="rgba(191,193,227,.35)"
    >
      {children}
    </StarBorder>
  );
}
