import { useState, useEffect } from 'react';
import type { IconSize, IconVariation } from '../types/icon';
import { ICON_SIZES } from '../types/icon';
import { getIconSrc } from '../utils/iconUrls';

interface IconRendererProps {
  iconId: string;
  size: IconSize;
  variation: IconVariation;
  solidColor?: string;
  className?: string;
}

export function IconRenderer({ iconId, size, variation, solidColor = '#000000', className = '' }: IconRendererProps) {
  const px = ICON_SIZES[size];
  const src = getIconSrc(iconId);
  const [showPlaceholder, setShowPlaceholder] = useState(false);

  useEffect(() => {
    setShowPlaceholder(false);
  }, [iconId, variation]);

  if (variation === 'gradient') {
    return (
      <img
        src={src}
        alt=""
        width={px}
        height={px}
        className={`icon-renderer icon-renderer--img ${className}`}
        onError={() => setShowPlaceholder(true)}
        loading="lazy"
      />
    );
  }

  // Solid: máscara con el PNG y relleno del color elegido
  if (showPlaceholder) {
    return (
      <div
        className={`icon-renderer icon-renderer--placeholder ${className}`}
        style={{ width: px, height: px }}
        title={`Add ${iconId}.png in public/icons`}
      >
        <span className="icon-renderer__placeholder-text">?</span>
      </div>
    );
  }

  return (
    <span className="icon-renderer__solid-wrap" style={{ width: px, height: px }}>
      <img
        src={src}
        alt=""
        aria-hidden
        className="icon-renderer__mask-src"
        onError={() => setShowPlaceholder(true)}
      />
      <div
        className={`icon-renderer icon-renderer--solid ${className}`}
        style={{
          width: px,
          height: px,
          backgroundColor: solidColor,
          WebkitMaskImage: `url(${src})`,
          maskImage: `url(${src})`,
          WebkitMaskSize: 'contain',
          maskSize: 'contain',
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
          WebkitMaskPosition: 'center',
          maskPosition: 'center',
        }}
        title={solidColor}
      />
    </span>
  );
}
