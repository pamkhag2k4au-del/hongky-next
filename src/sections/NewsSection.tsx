'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { SectionButton } from '@/components/ui';
import { newsArticles, newsCategories } from '@/data/news';
import { ChevronRight } from 'lucide-react';

function cn(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(' ');
}

export default function NewsSection() {
  const [active, setActive] = useState('Tất cả');
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const filtered = active === 'Tất cả' ? newsArticles : newsArticles.filter((item) => item.category === active);

  return (
    <section ref={ref} className="bg-pattern py-20" id="news">
      <div className="container-custom">
        <div className="section-head">
          <span className="eyebrow">Tin tức</span>
          <h2 className="section-title">Chuyện Hồng Ký</h2>
          <p className="section-sub">Khuyến mãi, khai trương và những câu chuyện ẩm thực từ gian bếp Hồng Ký.</p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-2">
          {newsCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActive(category)}
              className={cn(
                'rounded-full px-4 py-2 text-sm font-medium transition-colors',
                active === category ? 'bg-primary text-white' : 'bg-white text-ink hover:bg-primary hover:text-white'
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {filtered.map((article, index) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="group flex flex-col overflow-hidden rounded-2xl card-warm"
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
                <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
                  {article.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="text-xs text-muted">
                  <time dateTime={article.date}>{new Date(article.date).toLocaleDateString('vi-VN')}</time>
                </div>
                <h3 className="mt-2 line-clamp-2 text-base font-bold text-ink">{article.title}</h3>
                <p className="mt-2 line-clamp-2 flex-1 text-sm text-muted">{article.excerpt}</p>
                <Link
                  href={`/tin-tuc/${article.slug}`}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                >
                  Đọc thêm <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <SectionButton href="/tin-tuc" label="XEM TẤT CẢ TIN TỨC" />
        </div>
      </div>
    </section>
  );
}
