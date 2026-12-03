import type { ReactNode } from 'react';
import AnimatedContent from '../reactbits/AnimatedContent';

type Props = { children?: ReactNode; delay?: number; stagger?: number; distance?: number; scale?: number; className?: string };

// Inhalte gleiten beim Scrollen weich herein (React Bits AnimatedContent).
export default function Reveal({ children, delay = 0, stagger = 0, distance = 50, scale = 1, className = '' }: Props) {
  return (
    <AnimatedContent
      distance={distance}
      duration={0.95}
      ease="power3.out"
      initialOpacity={0}
      blur={8}
      scale={scale}
      delay={delay}
      stagger={stagger}
      threshold={0.12}
      className={`rb-anim ${className}`}
    >
      {children}
    </AnimatedContent>
  );
}
