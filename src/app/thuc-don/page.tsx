'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { menuItems, menuCategories } from '@/data/menu';

export default function MenuPage() {
  const [active, setActive] = useState('Tất cả');
  const ref = useRef<HTMLElement | null>(null);

  const filtered = active === 'Tất cả' ? menuItems : menuItems.filter((item) => item.category === active);

  return (
    <div>
      <PageHeader />
      <section ref={ref} className="bg-cream py-10">
        <div className="container-custom">
          <CategoryNav active={active} setActive={setActive} />
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, index) => (
              <MenuCard key={item.slug} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function PageHeader() {
  return (
    <section className="relative bg-dark py-16">
      <div className="container-custom">
        <h1 className="text-3xl font-extrabold text-white md:text-4xl">Thực đơn Hồng Ký</h1>
        <p className="mt-2 text-white/75">Khám phá các món ăn Hoa truyền thống, từ mì đến dimsum.</p>
      </div>
    </section>
  );
}

function CategoryNav({ active, setActive }: { active: string; setActive: (v: string) => void }) {
  const ref = useRef<HTMLDivElement | null>(null);
  useInView(ref, { once: true });

  return (
    <div ref={ref} className="sticky top-20 z-30 bg-cream/90 py-3 backdrop-blur">
      <div className="flex flex-wrap items-center gap-2">
        {menuCategories.map((category) => (
          <button
            key={category}
            onClick={() => setActive(category)}
            className={cn(
              'rounded-full px-4 py-2 text-sm font-medium transition-colors',
              active === category ? 'bg-primary text-white' : 'bg-white text-dark hover:bg-primary hover:text-white'
            )}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}

function MenuCard({ item, index }: { item: (typeof menuItems)[number]; index: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const cardInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      animate={cardInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.05 }}
      className="rounded-2xl bg-white shadow-sm ring-1 ring-black/5"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-t-2xl">
        <Image src={item.image} alt={item.name} fill className="object-cover" sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" />
        {item.bestseller && <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-xs font-bold text-dark">BESTSELLER</span>}
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-dark">{item.name}</h3>
            <p className="mt-1 line-clamp-2 text-sm text-dark/70">{item.description}</p>
          </div>
          <div className="text-right text-sm font-extrabold text-primary">{item.price.toLocaleString('vi-VN')}đ</div>
        </div>
        <div className="mt-3 flex items-center justify-between gap-3">
          <Link href={`/thuc-don/${item.slug}`} className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">Chi tiết <ChevronRight className="h-4 w-4" /></Link>
          <Link href="/cua-hang" className="inline-flex rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-primary-dark">Đặt món</Link>
        </div>
      </div>
    </motion.div>
  );
}

function cn(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(' ');
}
