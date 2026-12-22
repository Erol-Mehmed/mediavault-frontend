import Link from 'next/link';
import React from 'react';
import MediaImage from '@/shared/components/ui/MediaImage';
import type { MediaType } from '@/shared/types/media-type.type';

interface FeaturedMediaItem {
  title: string;
  poster_url?: string | null;
  backdrop_url?: string | null;
}

interface FeaturedSectionProps {
  featuredMedia: Record<MediaType, FeaturedMediaItem>;
}

export default function FeaturedSection({
  featuredMedia,
}: FeaturedSectionProps) {
  return (
    <section className="featured-section">
      <div className="container">
        <div className="row featured-section__header">
          <div className="left-side">
            <label>FEATURED CONTENT</label>
            <h2>Featured This Week</h2>
          </div>

          <Link href="/discover?category=featured" className="right-side">
            <span>VIEW ALL</span>

            <svg
              width="14"
              height="11"
              viewBox="0 0 14 11"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M8.00008 0.666626L12.6667 5.33329M12.6667 5.33329L8.00008 9.99996M12.6667 5.33329H0.666748"
                strokeWidth="1.33333"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="url(#paint0_linear_29_583)"
              />
              <defs>
                <linearGradient
                  id="paint0_linear_29_583"
                  x1="0.666748"
                  y1="5.33329"
                  x2="12.6667"
                  y2="5.33329"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#6F1DF5" />
                  <stop offset="1" stopColor="#9967FF" />
                </linearGradient>
              </defs>
            </svg>
          </Link>
        </div>

        {/*<div className="featured-section__content">*/}
        {/*  <article className="featured-card featured-card--movie">*/}
        {/*    <MediaImage*/}
        {/*      mediaType="movie"*/}
        {/*      posterUrl={featuredMedia.movie.poster_url}*/}
        {/*      backdropUrl={featuredMedia.movie.backdrop_url}*/}
        {/*      variant="poster"*/}
        {/*      alt={featuredMedia.movie.title}*/}
        {/*    />*/}
        {/*  </article>*/}

        {/*  <article className="featured-card featured-card--tv">*/}
        {/*    <MediaImage*/}
        {/*      mediaType="tv"*/}
        {/*      posterUrl={featuredMedia.tv.poster_url}*/}
        {/*      backdropUrl={featuredMedia.tv.backdrop_url}*/}
        {/*      variant="backdrop"*/}
        {/*      alt={featuredMedia.tv.title}*/}
        {/*    />*/}
        {/*  </article>*/}

        {/*  <article className="featured-card featured-card--book">*/}
        {/*    <MediaImage*/}
        {/*      mediaType="book"*/}
        {/*      posterUrl={featuredMedia.book.poster_url}*/}
        {/*      backdropUrl={featuredMedia.book.backdrop_url}*/}
        {/*      variant="backdrop"*/}
        {/*      alt={featuredMedia.book.title}*/}
        {/*    />*/}
        {/*  </article>*/}

        {/*  <article className="featured-card featured-card--comic">*/}
        {/*    <MediaImage*/}
        {/*      mediaType="comic"*/}
        {/*      posterUrl={featuredMedia.comic.poster_url}*/}
        {/*      backdropUrl={featuredMedia.comic.backdrop_url}*/}
        {/*      variant="backdrop"*/}
        {/*      alt={featuredMedia.comic.title}*/}
        {/*    />*/}
        {/*  </article>*/}

        {/*  <article className="featured-card featured-card--game">*/}
        {/*    <MediaImage*/}
        {/*      mediaType="game"*/}
        {/*      posterUrl={featuredMedia.game.poster_url}*/}
        {/*      backdropUrl={featuredMedia.game.backdrop_url}*/}
        {/*      variant="backdrop"*/}
        {/*      alt={featuredMedia.game.title}*/}
        {/*    />*/}
        {/*  </article>*/}
        {/*</div>*/}
      </div>
    </section>
  );
}
