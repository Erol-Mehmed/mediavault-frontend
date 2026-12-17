import {
  CategoriesSection,
  DiscoverySection,
  FeaturedSection,
  HeroSection,
} from '@/features/landing/components';

export default function Home() {
  return (
    <div className="landing-page">
      <HeroSection />
      <FeaturedSection />
      {/*<CategoriesSection />*/}
      {/*<DiscoverySection />*/}
    </div>
  );
}
