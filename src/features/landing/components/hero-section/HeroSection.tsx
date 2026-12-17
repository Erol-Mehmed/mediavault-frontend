import { GradientBtn, OutlineBtn } from '@/shared/components';
import Image from 'next/image';
import RatingStars from '@/shared/components/ui/RatingStars';
import { appReviewsService } from '@/features/app-reviews/appReviewsService';
import HeroStats from '@/features/landing/components/hero-section/HeroStats';

export default async function HeroSection() {
  const ratingData = await appReviewsService.getOverallRating();

  return (
    <div className="hero-section">
      <div className="container hero-container">
        <div className="hero-content">
          <div className="eyebrow-container">
            <div className="horizontal-divider" />

            <p className="text">YOUR ENTERTAINMENT UNIVERSE</p>
          </div>

          <h1>
            Track. Discover. Organize{' '}
            <span className="color-span">Everything</span> You Watch.
          </h1>

          <p className="subtitle">
            Movies, TV shows, anime, games & documentaries. All in one beautiful
            space built for true fans.
          </p>

          <div className="buttons-container">
            <GradientBtn linkText="Start Free Today" href="/signup" />
            <OutlineBtn linkText="Discover" href="/discover" />
          </div>

          <div className="info">
            <p>Free Forever</p>
            <p>Sync Everywhere</p>
            <p>No Credit Card</p>
          </div>

          <div className="ratings">
            <Image
              src="/images/landing/hero-ratings.png"
              alt="Hero ratings image."
              width={124}
              height={40}
            />

            <div className="dynamics-container">
              <RatingStars
                rating={ratingData.average_rating}
                variant="yellow"
              />

              <p className="text">
                {ratingData.average_rating}/5 rating{' '}
                <span>from {ratingData.review_count} lovers</span>
              </p>
            </div>
          </div>
        </div>

        <HeroStats />
      </div>
    </div>
  );
}
