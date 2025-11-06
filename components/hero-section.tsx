import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/types/product';

interface HeroSectionProps {
  products: Product[];
}

export default function HeroSection({ products }: HeroSectionProps) {
  const [primary, secondary, tertiary] = products;

  return (
    <section className="relative overflow-hidden bg-brand-soft">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(249,115,22,0.15),transparent_50%)]" />
      <div className="max-w-content flex flex-col gap-12 py-16 lg:flex-row lg:items-center">
        <div className="max-w-xl space-y-6">
          <span className="badge">Seasonal Capsule · S/S 24</span>
          <h1 className="text-4xl font-display font-semibold tracking-tight text-brand sm:text-5xl">
            Redefine your signature style with modular layering essentials.
          </h1>
          <p className="text-lg text-slate-600">
            Discover a curated edit of premium fabrics, architectural tailoring, and striking palettes designed to
            elevate every occasion.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="#new" className="btn-primary">
              Shop New Arrivals
            </Link>
            <Link href="#collections" className="btn-secondary">
              Explore Collections
            </Link>
          </div>
          <div className="flex flex-wrap gap-6 pt-4 text-sm text-slate-600">
            <div>
              <p className="font-semibold text-brand">100% Climate Neutral</p>
              <p>Certified supply chain and recycled packaging.</p>
            </div>
            <div>
              <p className="font-semibold text-brand">Premium Craftsmanship</p>
              <p>Tailored by 4th generation ateliers in Lisbon.</p>
            </div>
          </div>
        </div>

        <div className="grid w-full max-w-xl grid-cols-2 gap-4">
          <HeroProductCard product={primary} featured />
          <div className="flex flex-col gap-4">
            <HeroProductCard product={secondary} />
            <HeroProductCard product={tertiary} />
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroProductCard({ product, featured = false }: { product: Product; featured?: boolean }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className={`relative block overflow-hidden rounded-3xl bg-white shadow-lg shadow-brand/10 transition hover:-translate-y-1 ${
        featured ? 'row-span-2' : ''
      }`}
    >
      <div className="relative h-80 w-full">
        <Image src={product.image} alt={product.name} fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent" />
      </div>
      <div className="absolute bottom-0 w-full p-5 text-white">
        <div className="flex items-center gap-2 text-xs uppercase tracking-wide">
          <span className="rounded-full bg-white/20 px-2 py-1">{product.category}</span>
          {product.badge && <span className="rounded-full bg-brand-accent px-2 py-1 text-white">{product.badge}</span>}
        </div>
        <h3 className="mt-3 text-lg font-semibold">{product.name}</h3>
        <p className="text-sm text-white/80">${product.price.toFixed(2)}</p>
      </div>
    </Link>
  );
}
