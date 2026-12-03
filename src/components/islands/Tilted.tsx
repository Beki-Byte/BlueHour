import TiltedCard from '../reactbits/TiltedCard';

export default function Tilted({ src, alt }: { src: string; alt: string }) {
  return (
    <TiltedCard
      imageSrc={src}
      altText={alt}
      containerHeight="100%"
      containerWidth="100%"
      imageHeight="100%"
      imageWidth="100%"
      scaleOnHover={1.03}
      rotateAmplitude={7}
      showTooltip={false}
      radius={18}
      glare={0.25}
    />
  );
}
