import React, { useEffect, useState } from 'react';

const DEFAULT_FALLBACK = '/assets/scenes/market-overview.webp';

export function SafeImage({
  src,
  fallbackSrc = DEFAULT_FALLBACK,
  alt,
  className = '',
  ...rest
}) {
  const [currentSrc, setCurrentSrc] = useState(src);

  useEffect(() => {
    setCurrentSrc(src);
  }, [src]);

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      onError={() => {
        if (currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc);
        } else if (currentSrc !== '/images/logo-casa-quesera.jpg') {
          setCurrentSrc('/images/logo-casa-quesera.jpg');
        }
      }}
      {...rest}
    />
  );
}
