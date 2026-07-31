'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

import { SectionButton } from '@/components/ui';
import { siteConfig } from '@/data/siteConfig';

export default function AboutPage() {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <div>
      <section className="relative bg-dark-pattern py-20">
        <div className="container-custom">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-extrabold text-white md:text-5xl"
          >
            Về Hồng Ký
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mt-3 max-w-2xl text-gold-light"
          >
            {siteConfig.brand.tagline}
          </motion.p>
        </div>
      </section>

      <section ref={ref} className="bg-pattern py-20">
        <div className="container-custom space-y-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="grid grid-cols-1 gap-10 lg:grid-cols-2"
          >
            <div className="relative aspect-square overflow-hidden rounded-2xl ring-1 ring-black/5">
              <Image
                src="/images/space_interior1.png"
                alt="Câu chuyện Hồng Ký"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
            <div className="max-w-xl">
              <span className="eyebrow">Câu chuyện thương hiệu</span>
              <h2 className="section-title">Gìn giữ hương vị truyền thống</h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Hồng Ký Mì Gia được xây dựng từ mong muốn mang những món ăn Hoa quen thuộc đến gần hơn với
                thực khách Việt.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="grid grid-cols-1 gap-6 md:grid-cols-3"
          >
            <ValueCard title="Chất lượng" desc="Nguyên liệu chọn lọc, công thức chuẩn." />
            <ValueCard title="Bản sắc" desc="Giữ vững hương vị ẩm thực Hoa truyền thống." />
            <ValueCard title="Hiện đại" desc="Trải nghiệm phục vụ chuyên nghiệp, không gian đẹp." />
          </motion.div>

          <div className="flex justify-center">
            <SectionButton href="/cua-hang" label="GHÉ THĂM CỬA HÀNG" />
          </div>
        </div>
      </section>
    </div>
  );
}

function ValueCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-2xl card-warm p-6">
      <div className="text-lg font-extrabold text-primary">{title}</div>
      <p className="mt-2 text-sm text-muted">{desc}</p>
    </div>
  );
}
