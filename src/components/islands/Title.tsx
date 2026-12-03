import BlurText from '../reactbits/BlurText';

type Props = { as?: 'h1' | 'h2'; text: string; accent?: string; id?: string; className?: string };

// Überschrift, die Wort für Wort weich einblendet (React Bits BlurText).
export default function Title({ as = 'h2', text, accent, id, className = '' }: Props) {
  const Tag = as;
  const trigger = as === 'h1' ? 'load' : 'view';
  return (
    <Tag id={id} className={`rb-title rb-anim ${className}`}>
      <BlurText as="span" text={text} trigger={trigger} delay={90} animateBy="words" direction="bottom" className="rb-t1" />
      {accent && ' '}
      {accent && (
        <BlurText as="span" text={accent} trigger={trigger} delay={90} animateBy="words" direction="bottom" className="rb-t2" />
      )}
    </Tag>
  );
}
