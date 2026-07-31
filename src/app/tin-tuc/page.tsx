'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ChevronRight } from 'lucide-react';
import { newsArticles, newsCategories } from '@/data/news';

export default function NewsPage() {
  const [active, setActive] = useState('Tất cả');
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const filtered = active === 'Tất cả' ? newsArticles : newsArticles.filter((item) => item.category === active);

  return (
    <div>
      <section className="bg-dark py-16">
        <div className="container-custom">
          <h1 className="text-3xl font-extrabold text-white md:text-4xl">Tin tức &amp; Khuyến mãi</h1>
          <p className="mt-2 text-white/75">Cập nhật chương trình, khai trương và hoạt động Hồng Ký.</p>
        </div>
      </section>

      <section ref={ref} className="bg-cream py-10">
        <div className="container-custom">
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {newsCategories.map((category) => (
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

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((article, index) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 18 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: index * 0.05 }}
                className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5"
              >
                <div className="relative aspect-video overflow-hidden">
                  <Image src={article.image} alt={article.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs text-dark/60">
                    <span className="font-semibold text-primary">{article.category}</span>
                    <span aria-hidden>·</span>
                    <time dateTime={article.date}>{new Date(article.date).toLocaleDateString('vi-VN')}</time>
                  </div>
                  <h3 className="mt-2 line-clamp-2 text-base font-bold text-dark">{article.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-dark/70">{article.excerpt}</p>
                  <Link href={`/tin-tuc/${article.slug}`} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">Đọc thêm <ChevronRight className="h-4 w-4" /></Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function cn(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(' ');
}
