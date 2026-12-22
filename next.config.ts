import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // TMDB
      {
        protocol: 'https',
        hostname: 'image.tmdb.org',
      },

      // Google Books
      {
        protocol: 'https',
        hostname: 'books.google.com',
      },

      // IGDB
      {
        protocol: 'https',
        hostname: 'images.igdb.com',
      },

      // Comic Vine
      {
        protocol: 'https',
        hostname: 'comicvine.gamespot.com',
      },
    ],
  },
};

export default nextConfig;
