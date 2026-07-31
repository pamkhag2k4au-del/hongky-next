'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { siteConfig } from '@/data/siteConfig';

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-dark">
      <div className="absolute inset-0">
        <Image
          src="/images/hero_mivittiem.png"
          alt="Mì Vịt Tiềm Hồng Ký"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark/85 via-dark/65 to-dark/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-transparent to-transparent" />
      </div>

      <div className="relative container-custom pt-28 pb-20">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold backdrop-blur-sm"
          >
            <span className="h-2 w-2 rounded-full bg-gold" />
            Tinh hoa ẩm thực Hoa từ 2018
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
            className="mt-6 text-4xl font-extrabold leading-tight text-white md:text-6xl"
          >
            {siteConfig.brand.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: 'easeOut' }}
            className="mt-5 text-lg font-medium text-gold-light"
          >
            {siteConfig.brand.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34, ease: 'easeOut' }}
            className="mt-4 max-w-xl text-base text-white/80"
          >
            {siteConfig.brand.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.46, ease: 'easeOut' }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link href="/thuc-don" className="btn-primary">
              XEM THỰC ĐƠN
            </Link>
            <Link href="/cua-hang" className="btn-gold">
              ĐẶT MÓN NGAY
            </Link>
            <Link
              href="/cua-hang"
              className="inline-flex items-center justify-center rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-primary"
            >
              TÌM CỬA HÀNG
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Floating signature dish badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.6, ease: 'easeOut' }}
        className="absolute bottom-8 right-8 hidden items-center gap-3 rounded-2xl border border-gold/30 bg-white/95 px-4 py-3 shadow-lg backdrop-blur-sm md:flex"
      >
        <div className="relative h-14 w-14 overflow-hidden rounded-xl">
          <Image src="/images/hero_mivittiem.png" alt="Mì Vịt Tiềm" fill className="object-cover" sizes="56px" />
        </div>
        <div>
          <div className="text-xs font-semibold uppercase tracking-widest text-primary">Món chủ đạo</div>
          <div className="text-sm font-bold text-ink">Mì Vịt Tiềm</div>
          <div className="text-xs text-muted">Từ 99.000₫</div>
        </div>
      </motion.div>
    </section>
  );
}
