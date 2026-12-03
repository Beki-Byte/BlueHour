import { useEffect, useState } from 'react';
import Particles from '../reactbits/Particles';

// Wenige Sterne im Hero-Himmel – nur Desktop, nicht bei "Bewegung reduzieren".
export default function Stars() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const ok = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)').matches;
    setOn(ok);
  }, []);
  if (!on) return null;
  return (
    <Particles
      particleCount={110}
      particleSpread={12}
      speed={0.04}
      particleColors={['#F7EFE8', '#BFC1E3', '#E9D0BD']}
      particleBaseSize={70}
      sizeRandomness={1.2}
      alphaParticles
      disableRotation={false}
      shape="sparkle"
      twinkle={0.6}
      moveParticlesOnHover
      particleHoverFactor={0.4}
      pixelRatio={1}
    />
  );
}
