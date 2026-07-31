'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';

import { promotions } from '@/data/promotions';

const promoImages: Record<string, string> = {
  'promo-1': '/images/menu_hoanhthanh.png',
  'promo-2': '/images/space_interior2.png',
};

export default function PromotionSlider() {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="bg-white py-20" id="promotion">
      <div className="container-custom">
        <div className="section-head">
          <span className="eyebrow">Khuyến mãi</span>
          <h2 className="section-title">Ưu đãi đang diễn ra</h2>
          <p className="section-sub">Những chương trình hấp dẫn từ Hồng Ký dành cho thực khách thân thiết.</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {promotions.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              className="grid grid-cols-1 gap-4 rounded-2xl card-warm p-5 md:grid-cols-2"
            >
              <div className="relative aspect-video overflow-hidden rounded-xl">
                <Image
                  src={promoImages[item.id] || '/images/space_interior2.png'}
                  alt={item.title}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="space-y-2">
                <div className="text-xs font-semibold uppercase tracking-widest text-primary">Đang diễn ra</div>
                <h3 className="text-xl font-bold text-ink">{item.title}</h3>
                <p className="text-sm text-muted">{item.description}</p>
                <div className="text-xs text-muted">
                  {item.startDate} {item.endDate ? `→ ${item.endDate}` : ''}
                </div>
                <Link
                  href="/tin-tuc"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                >
                  Xem chi tiết <span aria-hidden>→</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
