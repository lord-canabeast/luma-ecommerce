import Hero from '@/components/Hero';
import PromoBanner from '@/components/PromoBanner';
import CategoryGrid from '@/components/CategoryGrid';
import FeaturedProducts from '@/components/FeaturedProducts';
import Newsletter from '@/components/Newsletter';

export default function Home() {
  return (
    <>
      <Hero />
      <PromoBanner />
      <CategoryGrid />
      <FeaturedProducts />
      <Newsletter />
    </>
  );
}
