import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackIcon?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'VX Digital Design Studio',
  fallbackIcon = 'layers',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-primary-container/30 via-surface-container to-secondary-container/30 text-on-surface-variant p-6 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-4xl text-tertiary" aria-hidden="true">
          {fallbackIcon}
        </span>
        <span className="font-label-sm text-tertiary">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
