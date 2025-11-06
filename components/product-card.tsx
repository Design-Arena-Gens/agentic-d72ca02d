"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';
import { useCart } from '@/context/cart-context';
import type { Product } from '@/types/product';
import { formatCurrency } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={isHovered && product.hoverImage ? product.hoverImage : product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        {product.badge && (
          <div className="absolute left-6 top-6 rounded-full bg-brand-accent px-3 py-1 text-xs font-medium text-white">
            {product.badge}
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col justify-between p-5">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-slate-500">
            <span>{product.category}</span>
            {product.rating && (
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-soft px-2 py-1 text-[11px] text-brand">
                <Star className="h-3 w-3" />
                {product.rating.toFixed(1)}
              </span>
            )}
          </div>
          <Link href={`/products/${product.slug}`} className="text-lg font-semibold text-brand">
            {product.name}
          </Link>
          <p className="text-sm text-slate-600">{product.description}</p>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div>
            <p className="text-lg font-semibold text-brand">{formatCurrency(product.price)}</p>
            <p className="text-xs text-slate-500">Available in {product.colors.length} colorways</p>
          </div>
          <button
            onClick={() => addItem(product)}
            className="btn-primary inline-flex items-center gap-2 whitespace-nowrap px-4 py-2"
          >
            Add to Cart
          </button>
        </div>
      </div>
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute inset-x-0 bottom-0 hidden gap-2 bg-white/95 px-5 py-4 text-xs text-slate-500 backdrop-blur md:flex"
          >
            {product.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-brand-soft px-3 py-1 font-medium text-brand">
                {tag}
              </span>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
