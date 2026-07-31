'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { primaryNav, siteConfig } from '@/data/siteConfig';
import MobileMenu from '@/components/MobileMenu';
import { cn } from '@/lib/utils';

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed left-0 right-0 top-0 z-40 transition-all duration-300',
        scrolled ? 'border-b border-black/5 bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
      )}
    >
      <div className="container-custom flex h-20 items-center justify-between">
        <div className="flex items-center gap-10">
          <Link href="/" className="group flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-primary shadow-sm transition-transform group-hover:scale-105">
              {/* Logo mark: warm bowl + chopsticks */}
              <svg viewBox="0 0 48 48" className="h-7 w-7" aria-hidden="true">
                <circle cx="24" cy="24" r="22" fill="#9e1b1b" />
                <path d="M13 23 q11 11 22 0 q-1.5 7 -11 7 q-9.5 0 -11 -7 z" fill="#fbf6ec" />
                <path d="M13 23 q11 11 22 0" fill="none" stroke="#e6c573" strokeWidth="2" />
                <rect x="28" y="9" width="2.4" height="16" rx="1.2" fill="#e6c573" transform="rotate(18 29 17)" />
                <rect x="32" y="9" width="2.4" height="16" rx="1.2" fill="#e6c573" transform="rotate(18 33 17)" />
              </svg>
            </span>
            <span
              className={cn(
                'text-lg font-extrabold leading-none tracking-tight transition-colors',
                scrolled ? 'text-primary' : 'text-white'
              )}
            >
              {siteConfig.brand.name}
            </span>
          </Link>
        </div>

        <nav className="hidden lg:flex items-center gap-1">
          {primaryNav.map((item) => (
            <Link
              key={item.href + item.label}
              href={item.href}
              className={cn(
                'rounded-full px-3 py-2 text-sm font-medium transition-colors',
                scrolled
                  ? 'text-ink hover:bg-cream hover:text-primary'
                  : 'text-white/90 hover:bg-white/10 hover:text-white'
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/thuc-don"
            className={cn(
              'rounded-full px-4 py-2 text-sm font-semibold transition-colors',
              scrolled
                ? 'border border-primary text-primary hover:bg-primary hover:text-white'
                : 'border border-white/25 text-white hover:bg-white hover:text-primary'
            )}
          >
            Thực đơn
          </Link>
          <Link
            href="/cua-hang"
            className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
          >
            ĐẶT MÓN NGAY
          </Link>
        </div>

        <MobileMenu />
      </div>
    </header>
  );
}
