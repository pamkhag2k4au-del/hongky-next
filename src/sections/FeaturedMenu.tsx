'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ChevronRight } from 'lucide-react';
import { SectionButton } from '@/components/ui';
import { menuItems } from '@/data/menu';

export default function FeaturedMenu() {
  const featured = menuItems.slice(0, 6);

  return (
    <section className="bg-pattern py-20" id="menu">
      <div className="container-custom">
        <div className="section-head">
          <span className="eyebrow">Thực đơn</span>
          <h2 className="section-title">Tinh hoa trong từng món ăn</h2>
          <p className="section-sub">
            Những món ăn làm nên dấu ấn Hồng Ký Mì Gia — được chế biến thủ công, trình bày chỉn chu.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((item, index) => (
            <MenuCard key={item.slug} item={item} index={index} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <SectionButton href="/thuc-don" label="XEM TOÀN BỘ THỰC ĐƠN" />
        </div>
      </div>
    </section>
  );
}

function MenuCard({ item, index }: { item: (typeof menuItems)[number]; index: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.06, ease: 'easeOut' }}
      className="group relative flex flex-col overflow-hidden rounded-2xl card-warm"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {item.bestseller && (
          <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-xs font-bold text-ink shadow">
            BESTSELLER
          </span>
        )}
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-dark/80 to-transparent px-4 pb-3 pt-8">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold-light">{item.category}</span>
          <span className="text-base font-extrabold text-white">{item.price.toLocaleString('vi-VN')}đ</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-ink">{item.name}</h3>
        <p className="mt-1 line-clamp-2 flex-1 text-sm text-muted">{item.description}</p>
        <div className="mt-4 flex items-center justify-between gap-3">
          <Link
            href={`/thuc-don/${item.slug}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
          >
            Chi tiết <ChevronRight className="h-4 w-4" />
          </Link>
          <Link
            href="/cua-hang"
            className="inline-flex items-center justify-center rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-primary-dark"
          >
            Đặt món
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
