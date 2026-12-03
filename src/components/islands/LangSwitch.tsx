import GlassSurface from '../reactbits/GlassSurface';

type Props = { current: 'de' | 'en'; deHref: string; enHref: string; label: string };

// Sprachumschalter im "Liquid Glass"-Stil (React Bits GlassSurface).
export default function LangSwitch({ current, deHref, enHref, label }: Props) {
  const item = (code: 'de' | 'en', href: string, name: string) => (
    <a
      href={href}
      hrefLang={code}
      lang={code}
      className={`lang-opt${current === code ? ' is-active' : ''}`}
      aria-current={current === code ? 'true' : undefined}
      aria-label={name}
    >
      {code.toUpperCase()}
    </a>
  );
  return (
    <nav aria-label={label} className="lang-switch">
      <GlassSurface width={96} height={40} borderRadius={20} brightness={60} opacity={0.9} blur={10} backgroundOpacity={0.08} saturation={1.4} distortionScale={-60} displace={0.6} greenOffset={3} blueOffset={6} className="lang-glass">
        <span className="lang-inner">
          {item('de', deHref, 'Deutsch')}
          {item('en', enHref, 'English')}
        </span>
      </GlassSurface>
    </nav>
  );
}
