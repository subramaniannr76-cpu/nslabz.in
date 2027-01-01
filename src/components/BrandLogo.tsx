import { OFFICIAL_ASSETS } from '../config/site';

interface BrandLogoProps {
  size?: 'header' | 'footer';
  className?: string;
}

/**
 * Renders the newly uploaded golden 3D "NS labz.in" logo tightly cropped to
 * its central horizontal wordmark band (excluding the bottom-right sparkle mark)
 * and blended seamlessly into the deep navy surface.
 */
export function BrandLogo({ size = 'header', className = '' }: BrandLogoProps) {
  const dimensions =
    size === 'header'
      ? 'h-9 w-[124px] sm:h-10 sm:w-[138px]'
      : 'h-12 w-[166px]';

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden ${dimensions} ${className}`}
      style={{
        maskImage:
          'radial-gradient(ellipse 92% 86% at 50% 50%, #000 62%, transparent 100%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 92% 86% at 50% 50%, #000 62%, transparent 100%)',
      }}
    >
      <img
        src={OFFICIAL_ASSETS.logo}
        alt="NS labz.in"
        className="h-full w-full scale-[1.08] object-cover object-[50%_49%] mix-blend-lighten select-none"
        referrerPolicy="no-referrer"
        decoding="async"
      />
    </span>
  );
}
