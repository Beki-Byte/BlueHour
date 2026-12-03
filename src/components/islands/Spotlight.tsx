import type { ReactNode } from 'react';
import SpotlightCard from '../reactbits/SpotlightCard';

export default function Spotlight({ children, className = '' }: { children?: ReactNode; className?: string }) {
  return (
    <SpotlightCard className={`spot ${className}`} spotlightColor="rgba(191, 193, 227, 0.22)" theme="dark" borderGlow={0.6} style={{ ['--spotlight-card-surface' as string]: '#0A1430', ['--spotlight-card-border' as string]: 'rgba(191,193,227,.22)' }}>
      {children}
    </SpotlightCard>
  );
}
