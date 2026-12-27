import React, { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'NS Labz.in',
  loading = 'lazy',
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-[#0C1F3A] text-[#D4AF62]/80 border border-[#163055] ${className}`}
      >
        <div className="px-6 py-8 text-center">
          <div className="mx-auto mb-3 h-px w-10 bg-[#D4AF62]/50" />
          <p className="font-display text-sm font-semibold tracking-tight text-[#F3F5F8]">
            {fallbackTitle}
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
