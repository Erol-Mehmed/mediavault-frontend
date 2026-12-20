import type { MediaType } from '@/shared/types/media-type.type';

interface MediaConfig {
  label: string;
  image: string;
}

export const mediaConfig: Record<MediaType, MediaConfig> = {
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
