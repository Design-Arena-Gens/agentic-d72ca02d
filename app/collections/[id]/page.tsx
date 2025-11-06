import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { featuredCollections, homeProducts } from '@/lib/products';
import { formatCurrency } from '@/lib/utils';

interface CollectionPageProps {
  params: { id: string };
}

export default function CollectionPage({ params }: CollectionPageProps) {
  const collection = featuredCollections.find((item) => item.id === params.id);

  if (!collection) {
    notFound();
  }

  return (
    <div className="max-w-content space-y-12 py-16">
      <div className="relative overflow-hidden rounded-3xl border border-slate-200">
        <div className="relative h-80 w-full">
          <Image src={collection.image} alt={collection.title} fill className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        </div>
        <div className="absolute inset-0 flex flex-col justify-end p-10 text-white">
          <span className="badge bg-white/20 text-white">Drop {collection.dropNumber}</span>
          <h1 className="mt-4 text-4xl font-display font-semibold">{collection.title}</h1>
          <p className="mt-3 max-w-2xl text-sm text-white/80">{collection.description}</p>
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="section-title">Highlighted Looks</h2>
          <Link href="/" className="text-sm font-medium text-brand underline-offset-4 hover:underline">
            Back to home
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {homeProducts.slice(0, 3).map((product) => (
            <div key={product.id} className="rounded-3xl border border-slate-200 bg-white">
              <div className="relative h-72 overflow-hidden rounded-t-3xl">
                <Image src={product.image} alt={product.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
              </div>
              <div className="space-y-3 p-6">
                <p className="text-xs uppercase tracking-wide text-slate-500">{product.category}</p>
                <h3 className="text-lg font-semibold text-brand">{product.name}</h3>
                <p className="text-sm text-slate-600">{product.description}</p>
                <p className="text-sm font-semibold text-brand">{formatCurrency(product.price)}</p>
                <Link href={`/products/${product.slug}`} className="text-sm font-medium text-brand underline-offset-4 hover:underline">
                  View product
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
