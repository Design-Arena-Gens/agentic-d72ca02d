import Link from 'next/link';
import Image from 'next/image';
import { categoryShowcase } from '@/lib/products';

export default function CategoryShowcase() {
  return (
    <section className="max-w-content space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="section-title">Shop by Category</h2>
          <p className="mt-2 max-w-xl text-slate-600">Mix and match layers to redefine your capsule wardrobe.</p>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
        {categoryShowcase.map((category) => (
          <Link
            key={category.slug}
            href={`/categories/${category.slug}`}
            className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-brand-soft shadow-sm"
          >
            <div className="relative h-56 w-full overflow-hidden">
              <Image
                src={category.image}
                alt={category.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 20vw"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
            <div className="absolute bottom-0 p-5">
              <h3 className="text-lg font-semibold text-white">{category.title}</h3>
              <p className="mt-1 text-sm text-white/80">{category.subtitle}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
