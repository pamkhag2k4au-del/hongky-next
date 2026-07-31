'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { primaryNav, siteConfig } from '@/data/siteConfig';
import { cn } from '@/lib/utils';

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="lg:hidden">
      <button
        aria-label="Mở menu"
        onClick={() => setOpen(true)}
        className={cn(
          'inline-flex items-center justify-center rounded-xl p-2 transition-colors',
          scrolled ? 'text-primary' : 'text-white'
        )}
      >
        <Menu className="h-6 w-6" />
      </button>

      {open && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <div className="relative flex h-full w-80 max-w-[85vw] flex-col bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-lg font-semibold text-primary">{siteConfig.brand.shortName}</span>
              <button
                aria-label="Đóng menu"
                onClick={() => setOpen(false)}
                className="rounded-lg p-2 text-dark hover:bg-cream"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-8 flex flex-1 flex-col gap-1">
              {primaryNav.map((item) => (
                <Link
                  key={item.href + item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-dark transition-colors hover:bg-cream hover:text-primary"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="mt-auto pt-6">
              <Link
                href="/cua-hang"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center rounded-xl bg-primary px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
              >
                ĐẶT MÓN NGAY
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
