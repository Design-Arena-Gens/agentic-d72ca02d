"use client";

import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { getBestsellerProducts } from '@/lib/products';
import { formatCurrency } from '@/lib/utils';

interface ProductCarouselProps {
  title: string;
  description?: string;
}

export default function ProductCarousel({ title, description }: ProductCarouselProps) {
  const products = useMemo(() => getBestsellerProducts(), []);
  const [index, setIndex] = useState(0);

  const current = products[index];

  const handlePrev = () => {
    setIndex((prev) => (prev === 0 ? products.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIndex((prev) => (prev === products.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="bestsellers" className="max-w-content overflow-hidden rounded-3xl bg-brand-soft px-6 py-10 sm:px-10">
      <div className="flex flex-col gap-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-lg space-y-4">
          <span className="badge bg-brand text-white">Community Picks</span>
          <h2 className="section-title">{title}</h2>
          {description && <p className="text-slate-600">{description}</p>}
          <div className="flex gap-2">
            <button
              onClick={handlePrev}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-brand text-brand transition hover:bg-brand hover:text-white"
              aria-label="Previous product"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={handleNext}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-brand text-brand transition hover:bg-brand hover:text-white"
              aria-label="Next product"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
        <div className="relative flex-1">
          <div className="relative h-[28rem] overflow-hidden rounded-3xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <Image src={current.image} alt={current.name} fill className="object-cover" sizes="(max-width: 768px) 80vw, 40vw" />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="relative mt-6 rounded-3xl bg-white p-6 shadow-lg shadow-brand/10">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="text-sm uppercase tracking-wide text-slate-500">{current.category}</p>
                <h3 className="mt-1 text-xl font-semibold text-brand">{current.name}</h3>
                <p className="mt-2 text-sm text-slate-600">{current.description}</p>
              </div>
              <p className="text-lg font-semibold text-brand">{formatCurrency(current.price)}</p>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              {current.colors.slice(0, 4).map((color) => (
                <span key={color} className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600">
                  {color}
                </span>
              ))}
            </div>
            <Link
              href={`/products/${current.slug}`}
              className="btn-primary mt-5 inline-flex items-center gap-2 px-5 py-3"
            >
              View Product
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
