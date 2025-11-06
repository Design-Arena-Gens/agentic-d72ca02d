import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { categoryShowcase, homeProducts } from '@/lib/products';

interface CategoryPageProps {
  params: { slug: string };
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = categoryShowcase.find((item) => item.slug === params.slug);

  if (!category) {
    notFound();
  }

  return (
    <div className="max-w-content space-y-12 py-16">
      <div className="relative overflow-hidden rounded-3xl border border-slate-200">
        <div className="relative h-72 w-full">
          <Image src={category.image} alt={category.title} fill className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
        </div>
        <div className="absolute inset-0 flex flex-col justify-end p-10 text-white">
          <span className="badge bg-white/20 text-white">Curated Selection</span>
          <h1 className="mt-4 text-4xl font-display font-semibold">{category.title}</h1>
          <p className="mt-3 max-w-2xl text-sm text-white/80">{category.subtitle}</p>
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="section-title">Discover the Edit</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {homeProducts.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white"
            >
              <div className="relative h-72 w-full">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="space-y-3 p-6">
                <p className="text-xs uppercase tracking-wide text-slate-500">{product.category}</p>
                <h3 className="text-lg font-semibold text-brand">{product.name}</h3>
                <p className="text-sm text-slate-600 line-clamp-2">{product.description}</p>
                <span className="text-sm font-semibold text-brand">${product.price.toFixed(2)}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
