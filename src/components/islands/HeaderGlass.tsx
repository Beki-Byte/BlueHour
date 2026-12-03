import GlassSurface from '../reactbits/GlassSurface';

// Liquid-Glass-Hintergrund für den Header (React Bits GlassSurface).
export default function HeaderGlass() {
  return (
    <GlassSurface
      width="100%"
      height="100%"
      borderRadius={32}
      brightness={58}
      opacity={0.92}
      blur={12}
      backgroundOpacity={0.18}
      saturation={1.5}
      distortionScale={-45}
      displace={0.6}
      redOffset={0}
      greenOffset={3}
      blueOffset={6}
      className="header-glass"
    />
  );
}
