"use client";

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useCart } from '@/context/cart-context';
import CartSheet from '@/components/cart-sheet';

const navItems = [
  { label: 'New Arrivals', href: '#new' },
  { label: 'Collections', href: '#collections' },
  { label: 'Bestsellers', href: '#bestsellers' },
  { label: 'Stories', href: '#stories' }
];

export default function Header() {
  const { itemCount, toggleCart, isOpen } = useCart();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = useMemo(() => pathname === '/', [pathname]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/70 bg-white/80 backdrop-blur-md">
        <div className="max-w-content flex h-16 items-center justify-between">
          <div className="flex items-center gap-10">
            <Link href="/" className="flex items-center gap-2 text-lg font-display font-semibold tracking-tight">
              <span className="rounded-full bg-black px-3 py-1 text-sm uppercase text-white">VogueSphere</span>
            </Link>
            <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
              {navItems.map((item) => (
                <a key={item.href} href={isHome ? item.href : `/${item.href}`} className="hover:text-brand-accent">
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => toggleCart(true)}
              className="relative flex items-center gap-2 rounded-full border border-brand px-4 py-2 text-sm font-semibold transition hover:bg-brand hover:text-white"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Cart</span>
              {itemCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-brand-accent text-xs text-white">
                  {itemCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-brand md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white md:hidden">
            <nav className="max-w-content flex flex-col py-4 text-sm font-medium">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={isHome ? item.href : `/${item.href}`}
                  className="px-2 py-2 hover:bg-brand-soft hover:text-brand"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>
      <CartSheet open={isOpen} onOpenChange={(next) => toggleCart(next)} />
    </>
  );
}
