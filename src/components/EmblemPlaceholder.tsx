import React, { useEffect, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { useStore } from '../context/StoreContext';
import { OFFICIAL_EMBLEM_IMAGE_PATH } from '../data/seedData';

interface EmblemPlaceholderProps {
  size?: 'header' | 'footer' | 'admin';
  className?: string;
}

/**
 * Displays the official NS Labz.in golden 3D logo directly on its original
 * dark navy blue background without redrawing, re-matting, stretching, or
 * cropping its proportions across header, footer, and admin views.
 */
export const EmblemPlaceholder: React.FC<EmblemPlaceholderProps> = ({
  size = 'header',
  className = '',
}) => {
  const { t } = useLanguage();
  const { emblemPreviewUrl } = useStore();
  const activeImageSrc = emblemPreviewUrl || OFFICIAL_EMBLEM_IMAGE_PATH;
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [activeImageSrc]);

  const frameStyles =
    size === 'header'
      ? 'h-10 rounded-md px-1 py-0.5 sm:px-1.5'
      : size === 'footer'
        ? 'rounded-lg px-2 py-1.5'
        : 'rounded-lg px-2.5 py-2';

  const imgStyles =
    size === 'header'
      ? 'h-8 w-auto max-w-[104px] sm:h-9 sm:max-w-[126px]'
      : size === 'footer'
        ? 'h-12 w-auto max-w-[200px] sm:h-14 sm:max-w-[230px]'
        : 'h-16 w-auto max-w-[260px] sm:h-20 sm:max-w-[300px]';

  if (activeImageSrc && !imageFailed) {
    return (
      <div
        className={`inline-flex shrink-0 items-center justify-center overflow-hidden border border-[#D4AF62]/55 bg-[#071426] ${frameStyles} ${className}`}
        title={t.emblem.reservedTitle}
      >
        <img
          src={activeImageSrc}
          alt={t.emblem.reservedTitle}
          onError={() => setImageFailed(true)}
          className={`block object-contain select-none ${imgStyles}`}
        />
      </div>
    );
  }

  const placeholderDimensions =
    size === 'header'
      ? 'h-10 w-10 rounded-md'
      : size === 'footer'
        ? 'h-14 w-14 rounded-lg'
        : 'h-20 w-20 rounded-lg';

  const markSize =
    size === 'header' ? 'h-5 w-5' : size === 'footer' ? 'h-7 w-7' : 'h-9 w-9';

  return (
    <div
      role="img"
      aria-label={t.emblem.reservedHint}
      title={t.emblem.reservedHint}
      className={`relative flex shrink-0 items-center justify-center border border-dashed border-[#D4AF62]/65 bg-[#071426] text-[#D4AF62] select-none ${placeholderDimensions} ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[3px] rounded-[4px] border border-[#D4AF62]/20"
      />
      <svg
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className={`${markSize} text-[#D4AF62]/75`}
      >
        <circle
          cx="16"
          cy="16"
          r="11.5"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeDasharray="2.5 2.5"
        />
        <rect
          x="12"
          y="12"
          width="8"
          height="8"
          transform="rotate(45 16 16)"
          stroke="currentColor"
          strokeWidth="1.25"
        />
      </svg>
    </div>
  );
};
