"use client";

import Image from 'next/image';
import { useMemo } from 'react';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import { useCart } from '@/context/cart-context';

interface CartSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CartSheet({ open, onOpenChange }: CartSheetProps) {
  const { lines, subtotal, updateQuantity, removeItem, clearCart } = useCart();

  const hasItems = useMemo(() => lines.length > 0, [lines]);

  return (
    <div
      className={`fixed inset-y-0 right-0 z-50 w-full max-w-md transform border-l border-slate-200 bg-white shadow-2xl transition-transform duration-300 ${
        open ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-slate-200 p-6">
          <div>
            <h2 className="text-lg font-semibold">Your Cart</h2>
            <p className="text-sm text-slate-500">{hasItems ? `${lines.length} styles selected` : 'Curate your look'}</p>
          </div>
          <button
            onClick={() => onOpenChange(false)}
            aria-label="Close cart"
            className="rounded-full border border-slate-300 p-1 hover:bg-brand-soft"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {hasItems ? (
            <div className="space-y-6">
              {lines.map(({ product, quantity, selectedColor, selectedSize }) => (
                <div key={product.id} className="flex gap-4">
                  <div className="relative h-24 w-24 overflow-hidden rounded-lg bg-brand-soft">
                    <Image src={product.image} alt={product.name} fill className="object-cover" sizes="96px" />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-sm font-medium">{product.name}</p>
                          <p className="text-xs text-slate-500">{product.category}</p>
                        </div>
                        <button onClick={() => removeItem(product.id)} className="text-slate-400 hover:text-brand">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="mt-2 text-xs text-slate-500">
                        {selectedColor} · {selectedSize}
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-sm font-medium">
                      <div className="flex items-center gap-3">
                        <button
                          aria-label="Decrease quantity"
                          onClick={() => updateQuantity(product.id, Math.max(1, quantity - 1))}
                          className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-300"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span>{quantity}</span>
                        <button
                          aria-label="Increase quantity"
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-300"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      <span>${(product.price * quantity).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="rounded-full border border-dashed border-slate-300 p-6">
                <ShoppingBagIcon />
              </div>
              <h3 className="mt-4 text-lg font-semibold">Your wardrobe is empty</h3>
              <p className="mt-2 max-w-xs text-sm text-slate-500">
                Discover new signatures from our latest collection to build a look as unique as you are.
              </p>
            </div>
          )}
        </div>

        <div className="border-t border-slate-200 bg-white p-6 shadow-lg shadow-black/5">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">Subtotal</span>
            <span className="text-lg font-semibold">${subtotal.toFixed(2)}</span>
          </div>
          <p className="mt-2 text-xs text-slate-400">Taxes and shipping calculated at checkout.</p>
          <button
            className="btn-primary mt-4 w-full justify-center"
            disabled={!hasItems}
            onClick={() => hasItems && alert('Checkout flow coming soon.')}
          >
            Proceed to Checkout
          </button>
          {hasItems && (
            <button onClick={() => clearCart()} className="mt-3 w-full text-xs text-slate-500 underline">
              Clear cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function ShoppingBagIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" className="text-slate-400">
      <path
        d="M6 8L5 19C5 20.1 5.9 21 7 21H17C18.1 21 19 20.1 19 19L18 8H6Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 8C8 5.79086 9.79086 4 12 4C14.2091 4 16 5.79086 16 8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
