import type { ReactNode } from 'react';
import AnimatedContent from '../reactbits/AnimatedContent';

export default function Reveal({ children, delay = 0, className = '' }: { children?: ReactNode; delay?: number; className?: string }) {
  return (
    <AnimatedContent distance={40} duration={0.9} ease="power3.out" initialOpacity={0} blur={6} delay={delay} threshold={0.15} className={`rb-anim ${className}`}>
      {children}
    </AnimatedContent>
  );
}
