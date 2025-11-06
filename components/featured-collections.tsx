import Image from 'next/image';
import Link from 'next/link';
import type { FeaturedCollection } from '@/lib/products';

interface FeaturedCollectionsProps {
  collections: FeaturedCollection[];
}

export default function FeaturedCollections({ collections }: FeaturedCollectionsProps) {
  return (
    <section id="collections" className="max-w-content space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="section-title">Signature Collections</h2>
          <p className="mt-2 max-w-xl text-slate-600">
            Limited capsules built around elevated color stories and distinct textures.
          </p>
        </div>
        <Link href="/" className="text-sm font-medium text-brand underline-offset-4 hover:underline">
          Editorial Lookbook
        </Link>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {collections.map((collection) => (
          <Link
            key={collection.id}
            href={`/collections/${collection.id}`}
            className="group relative flex h-80 overflow-hidden rounded-3xl border border-slate-200 bg-black/90 text-white"
          >
            <Image
              src={collection.image}
              alt={collection.title}
              fill
              className="object-cover opacity-70 transition duration-500 group-hover:scale-105 group-hover:opacity-90"
            />
            <div className="relative z-10 flex flex-1 flex-col justify-end bg-gradient-to-t from-black/80 via-black/10 to-transparent p-6">
              <span className="badge bg-white/10 text-white">Drop {collection.dropNumber}</span>
              <h3 className="mt-3 text-2xl font-semibold">{collection.title}</h3>
              <p className="mt-2 text-sm text-white/80">{collection.description}</p>
              <span className="mt-4 inline-flex items-center text-sm font-medium">
                Shop now
                <span aria-hidden className="ml-2 transition-transform group-hover:translate-x-1">
                  →
                </span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
