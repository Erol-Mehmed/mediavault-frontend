import React from 'react';

interface RatingStarsProps {
  rating: number;
  variant: 'yellow' | 'purple';
  maxRating?: number;
  size?: number;
}

const STAR_PATH =
  'M3.825 19L5.45 11.975L0 7.25L7.2 6.625L10 0L12.8 6.625L20 7.25L14.55 11.975L16.175 19L10 15.275L3.825 19Z';

export default function RatingStars({
  rating,
  variant,
  maxRating = 5,
  size = 20,
}: RatingStarsProps) {
  const safeMaxRating = Math.max(1, Math.floor(maxRating));

  const safeRating = Number.isFinite(rating)
    ? Math.min(Math.max(rating, 0), safeMaxRating)
    : 0;

  return (
    <div
      className={`rating-stars ${variant}`}
      role="img"
      aria-label={`${safeRating} out of ${safeMaxRating} stars`}
      style={{ '--star-size': `${size}px` } as React.CSSProperties}
    >
      {Array.from({ length: safeMaxRating }, (_, index) => {
        const fillPercentage =
          Math.min(Math.max(safeRating - index, 0), 1) * 100;

        return (
          <span className="rating-star" key={index}>
            <svg viewBox="0 0 20 19" aria-hidden="true">
              <path className="rating-star-empty" d={STAR_PATH} />
            </svg>

            <span
              className="rating-star-fill"
              style={{ width: `${fillPercentage}%` }}
            >
              <svg viewBox="0 0 20 19" aria-hidden="true">
                <path d={STAR_PATH} />
              </svg>
            </span>
          </span>
        );
      })}
    </div>
  );
}
