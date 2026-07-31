'use client';

import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowLeft } from 'lucide-react';
import { menuItems } from '@/data/menu';

export default function MenuDetail() {
  const params = useParams<{ slug: string }>();
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const slug = params?.slug;
  const item = menuItems.find((m) => m.slug === slug);

  if (!item) return notFound();

  return (
    <div>
      <section className="bg-dark py-16">
        <div className="container-custom">
          <Link href="/thuc-don" className="inline-flex items-center gap-1 text-sm text-white/80 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Thực đơn
          </Link>
          <h1 className="mt-4 text-3xl font-extrabold text-white md:text-4xl">{item.name}</h1>
          <p className="mt-2 text-white/75">{item.description}</p>
        </div>
      </section>
      <section ref={ref} className="bg-cream py-12">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="relative aspect-square overflow-hidden rounded-2xl">
              <Image src={item.image} alt={item.name} fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
            </div>
            <div className="max-w-xl space-y-4">
              <div className="text-2xl font-extrabold text-primary">{item.price.toLocaleString('vi-VN')}đ</div>
              <p className="text-base leading-relaxed text-dark/75">{item.description}</p>
              <div className="flex flex-wrap gap-3">
                <Link href="/cua-hang" className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-dark">ĐẶT MÓN NGAY</Link>
                <Link href="/thuc-don" className="rounded-full border border-primary px-6 py-3 text-sm font-semibold text-primary hover:bg-primary hover:text-white">Quay lại thực đơn</Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
