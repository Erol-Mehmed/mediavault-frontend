import Image from 'next/image';
import React from 'react';
import { landingService } from '@/features/landing/landingService';
import { MediaType } from '@/shared/types/media-type.type';

export default async function HeroStats() {
  const statsData = await landingService.getMediaStats();

  const mediaConfig: Record<
    MediaType,
    {
      label: string;
      image: string;
    }
  > = {
    movie: {
      label: 'Movies',
      image: '/images/landing/movies.png',
    },
    tv: {
      label: 'TV Shows',
      image: '/images/landing/tv-shows.png',
    },
    book: {
      label: 'Books',
      image: '/images/landing/books.png',
    },
    comic: {
      label: 'Comics',
      image: '/images/landing/comics.png',
    },
    game: {
      label: 'Games',
      image: '/images/landing/games.png',
    },
  };

  const mediaTypes: MediaType[] = ['movie', 'tv', 'book', 'comic', 'game'];
  const mediaStats = mediaTypes.map((mediaType) => {
    const config = mediaConfig[mediaType];
    const stat = statsData.find((item) => item.media_type === mediaType);

    return {
      media_type: mediaType,
      label: config.label,
      image: config.image,
      count: stat?.count ?? 0,
    };
  });

  // console.log('test>>> ', statsData, mediaStats);

  return (
    <div className="hero-stats">
      <div className="media-container">
        <Image
          src="/images/landing/movies.png"
          alt="Movies image."
          width={60}
          height={67}
        />

        <div className="type-count">
          <p className="type">Movies</p>

          <p className="count">86k+</p>
        </div>
      </div>
    </div>
  );
}
