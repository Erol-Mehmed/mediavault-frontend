import { MediaType } from '@/shared/types/media-type.type';
import { useEffect, useState } from 'react';
import { mediaConfig } from '@/shared/config/media.config';

interface MediaImageProps {
  mediaType: MediaType;
  posterUrl?: string | null;
  backdropUrl?: string | null;
  variant: 'poster' | 'backdrop';
  alt?: string;
}

export default function MediaImage({
  mediaType,
  posterUrl,
  backdropUrl,
  variant,
  alt,
}: MediaImageProps) {
  const imageSources = (
    variant === 'poster' ? [posterUrl, backdropUrl] : [backdropUrl, posterUrl]
  ).filter((source): source is string => Boolean(source));

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const imageSrc = imageSources[currentImageIndex];
  const hasFallback = !imageSrc;

  useEffect(() => {
    setCurrentImageIndex(0);
  }, [mediaType, posterUrl, backdropUrl, variant]);

  const handleImageError = () => {
    setCurrentImageIndex(((currentIndex) => currentIndex + 1));
  };

  const config = mediaConfig[mediaType];


}
