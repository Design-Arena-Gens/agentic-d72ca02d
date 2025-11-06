import ProductCard from '@/components/product-card';
import type { Product } from '@/types/product';

interface ProductGridProps {
  title: string;
  description?: string;
  products: Product[];
}

export default function ProductGrid({ title, description, products }: ProductGridProps) {
  return (
    <section id="new" className="max-w-content space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="section-title">{title}</h2>
          {description && <p className="mt-2 max-w-xl text-slate-600">{description}</p>}
        </div>
        <a href="#collections" className="text-sm font-medium text-brand underline-offset-4 hover:underline">
          View all collections
        </a>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
