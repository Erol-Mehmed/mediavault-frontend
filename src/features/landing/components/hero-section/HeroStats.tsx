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

  const mediaTypes: MediaType[] = ['movie', 'tv', 'game', 'book', 'comic'];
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

  return (
    <div className="hero-stats">
      {mediaStats.map((stat) => (
        <div className="media-container" key={stat.media_type}>
          <Image
            src={stat.image}
            alt={`${stat.label} image.`}
            width={60}
            height={67}
          />

          <div className="type-count">
            <p className="type">{stat.label}</p>
            <p className="count">{stat.count}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
