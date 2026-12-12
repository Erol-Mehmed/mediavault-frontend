import Image from 'next/image';
import React from 'react';

export default async function HeroStats() {
  // const heroStatsData =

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

      <div className="media-container">
        <Image
          src="/images/landing/tv-shows.png"
          alt="TV Shows image."
          width={60}
          height={67}
        />

        <div className="type-count">
          <p className="type">TV Shows</p>

          <p className="count">86k+</p>
        </div>
      </div>

      <div className="media-container">
        <Image
          src="/images/landing/documentaries.png"
          alt="Books image."
          width={60}
          height={67}
        />

        <div className="type-count">
          <p className="type">Books</p>

          <p className="count">86k+</p>
        </div>
      </div>

      <div className="media-container">
        <Image
          src="/images/landing/games.png"
          alt="Games image."
          width={60}
          height={67}
        />

        <div className="type-count">
          <p className="type">Games</p>

          <p className="count">86k+</p>
        </div>
      </div>

      <div className="media-container">
        <Image
          src="/images/landing/anime.png"
          alt="Comics image."
          width={60}
          height={67}
        />

        <div className="type-count">
          <p className="type">Comics</p>

          <p className="count">86k+</p>
        </div>
      </div>
    </div>
  );
}
