import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProductCard from '@/components/product-card';
import { getProductBySlug, getRelatedProducts } from '@/lib/products';
import { formatCurrency } from '@/lib/utils';
import { Metadata } from 'next';

interface ProductPageProps {
  params: { slug: string };
}

export function generateMetadata({ params }: ProductPageProps): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) {
    return {
      title: 'Product Not Found | VogueSphere'
    };
  }

  return {
    title: `${product.name} | VogueSphere`,
    description: product.description,
    openGraph: {
      title: `${product.name} | VogueSphere`,
      description: product.description,
      images: [
        {
          url: product.image
        }
      ]
    }
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(product);

  return (
    <div className="max-w-content space-y-16 py-16">
      <div className="grid gap-12 md:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-brand-soft">
            <Image src={product.image} alt={product.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {product.colors.map((color) => (
              <div key={color} className="rounded-xl border border-slate-200 bg-white p-4 text-center text-xs uppercase text-slate-500">
                {color}
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-8">
          <div className="space-y-3">
            <Link href="/" className="text-xs uppercase tracking-wide text-slate-500">
              {product.category}
            </Link>
            <h1 className="text-4xl font-display font-semibold text-brand">{product.name}</h1>
            <p className="text-lg text-slate-600">{product.description}</p>
            <p className="text-3xl font-semibold text-brand">{formatCurrency(product.price)}</p>
            <div className="flex flex-wrap gap-3">
              {product.tags.map((tag) => (
                <span key={tag} className="badge">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-4 rounded-3xl border border-slate-200 bg-brand-soft/60 p-6">
            <h2 className="text-lg font-semibold text-brand">Details & Fit</h2>
            <ul className="space-y-3 text-sm text-slate-600">
              <li>Crafted in Portugal with certified regenerative fibers.</li>
              <li>Model wears size S. Tailored true to size with adjustable elements.</li>
              <li>Complimentary repairs within 24 months of purchase.</li>
            </ul>
            <Link href="/" className="text-sm font-medium text-brand underline-offset-4 hover:underline">
              Shipping & returns policy
            </Link>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="section-title">You May Also Like</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
