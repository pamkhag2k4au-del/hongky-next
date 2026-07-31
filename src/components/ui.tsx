'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';

export function fadeUp(offset = 20) {
  return {
    hidden: { opacity: 0, y: offset },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
  };
}

export function Section({ children, className, id }: { children: React.ReactNode; className?: string; id?: string }) {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} id={id} className={className}>
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 18 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
        }}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        {children}
      </motion.div>
    </section>
  );
}

export function Heading({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {eyebrow && (
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">{eyebrow}</p>
      )}
      <h2 className="mt-3 text-3xl font-extrabold text-dark md:text-4xl">{title}</h2>
      {subtitle && <p className="mt-4 text-base leading-relaxed text-dark/70">{subtitle}</p>}
    </div>
  );
}

export function SectionButton({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
    >
      {label}
      <ChevronRight className="h-4 w-4" />
    </Link>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <span className={className || 'text-xl font-extrabold text-primary'}>{siteConfig.brand.logoText || siteConfig.brand.shortName}</span>
  );
}
