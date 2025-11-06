import CategoryShowcase from '@/components/category-showcase';
import FeaturedCollections from '@/components/featured-collections';
import HeroSection from '@/components/hero-section';
import HighlightStrip from '@/components/highlight-strip';
import NewsletterCta from '@/components/newsletter-cta';
import ProductCarousel from '@/components/product-carousel';
import ProductGrid from '@/components/product-grid';
import TestimonialsSection from '@/components/testimonials-section';
import { featuredCollections, heroProducts, highlightFeatures, homeProducts } from '@/lib/products';

export default function HomePage() {
  return (
    <div className="space-y-20 pb-20">
      <HeroSection products={heroProducts} />
      <HighlightStrip features={highlightFeatures} />
      <ProductGrid title="New Arrivals" description="Limited-run silhouettes crafted for a season of statements." products={homeProducts} />
      <FeaturedCollections collections={featuredCollections} />
      <ProductCarousel title="Bestsellers" description="Loved by our community for their versatility and unmatched tailoring." />
      <CategoryShowcase />
      <TestimonialsSection />
      <NewsletterCta />
    </div>
  );
}
