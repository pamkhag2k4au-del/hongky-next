'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ChefHat, Truck } from 'lucide-react';

import { siteConfig } from '@/data/siteConfig';

export default function OrderingSection() {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const platforms = [
    { name: 'GrabFood', href: siteConfig.orderingLinks.grabFood || '#' },
    { name: 'ShopeeFood', href: siteConfig.orderingLinks.shopeeFood || '#' },
    { name: 'beFood', href: siteConfig.orderingLinks.beFood || '#' },
  ];

  return (
    <section ref={ref} className="bg-dark py-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.55 }}
        className="container-custom"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-gold">Đặt món online</p>
            <h2 className="mt-3 text-3xl font-extrabold text-white md:text-5xl">Hồng Ký giao tận nơi</h2>
            <p className="mt-4 text-base leading-relaxed text-white/75">
              Chọn món yêu thích, chọn chi nhánh gần bạn và nhận món nóng hổi tại nhà.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                { title: 'Chọn chi nhánh', desc: 'Gần nhất theo vị trí của bạn.', Icon: MapPinMini },
                { title: 'Chọn món', desc: 'Thực đơn đa dạng, cập nhật theo mùa.', Icon: ChefHat },
                { title: 'Giao tận nơi', desc: 'Đội giao hàng nhanh, bảo quản an toàn.', Icon: Truck },
              ].map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <item.Icon className="mt-1 h-5 w-5 text-gold" />
                  <div>
                    <div className="font-semibold text-white">{item.title}</div>
                    <div className="text-sm text-white/70">{item.desc}</div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/thuc-don" className="rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-dark hover:bg-gold/90">ĐẶT TRỰC TIẾP</Link>
              {platforms.map((item) => (
                <Link key={item.name} href={item.href} className="rounded-full border border-white/20 px-5 py-3.5 text-sm font-semibold text-white hover:bg-white hover:text-dark">
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="relative aspect-square max-h-[560px] overflow-hidden rounded-3xl">
            <Image src="/images/hero_mivittiem.png" alt="Đặt món Hồng Ký" fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function MapPinMini() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
