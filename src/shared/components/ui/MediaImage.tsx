'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { MediaType } from '@/shared/types/media-type.type';
import { mediaConfig } from '@/shared/config/media.config';

interface MediaImageProps {
  mediaType: MediaType;
  posterUrl?: string | null;
  backdropUrl?: string | null;
  variant: 'poster' | 'backdrop';
  alt?: string;
}

export default function MediaImage(props: MediaImageProps) {
  // Remount the internal component when its media data changes.
  const componentKey = JSON.stringify([
    props.mediaType,
    props.posterUrl,
    props.backdropUrl,
    props.variant,
  ]);

  return <MediaImageContent key={componentKey} {...props} />;
}

function MediaImageContent({
  mediaType,
  posterUrl,
  backdropUrl,
  variant,
  alt,
}: MediaImageProps) {
  const config = mediaConfig[mediaType];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Determine which image should be tried first.
  const imageSources = [
    ...(variant === 'poster'
      ? [posterUrl, backdropUrl]
      : [backdropUrl, posterUrl]),
  ].filter(
    (source): source is string =>
      typeof source === 'string' && source.trim().length > 0,
  );

  // Remove duplicate URLs.
  const uniqueImageSources = [...new Set(imageSources)];

  const imageSrc = uniqueImageSources[currentImageIndex];
  const hasFallback = !imageSrc;

  const handleImageError = () => {
    setCurrentImageIndex((currentIndex) => currentIndex + 1);
  };

  return (
    <div className={`media-image-container ${variant}`}>
      {hasFallback ? (
        <div className="media-image-fallback">
          <Image
            src={config.image}
            alt=""
            width={60}
            height={67}
            className="media-image-fallback__image"
          />

          <span className="media-image-fallback__label">{config.label}</span>
        </div>
      ) : (
        <Image
          key={imageSrc}
          src={imageSrc}
          alt={alt ?? `${config.label} artwork.`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="media-image"
          onError={handleImageError}
        />
      )}
    </div>
  );
}
