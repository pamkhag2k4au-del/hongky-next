'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Handshake, ChefHat, Settings, TrendingUp } from 'lucide-react';
import { Section } from '@/components/ui';

const benefits = [
  { icon: Handshake, title: 'Thương hiệu', desc: 'Nhận diện mạnh và lòng tin khách hàng.' },
  { icon: ChefHat, title: 'Sản phẩm', desc: 'Công thức chuẩn, quy trình vận hành rõ ràng.' },
  { icon: Settings, title: 'Vận hành', desc: 'Hỗ trợ đào tạo, cung ứng và giám sát.' },
  { icon: TrendingUp, title: 'Marketing', desc: 'Chiến dịch truyền thông, ưu đãi và triển khai.' },
];

export default function FranchiseCTA() {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <Section className="relative bg-dark py-24" id="franchise">
      <div className="container-custom">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative aspect-square max-h-[520px] overflow-hidden rounded-3xl"
          >
            <Image src="/images/space_interior1.png" alt="Nhượng quyền Hồng Ký" fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
            className="max-w-xl"
          >
            <p className="text-sm font-semibold uppercase tracking-widest text-gold">Nhượng quyền</p>
            <h2 className="mt-3 text-3xl font-extrabold text-white md:text-5xl">Đồng hành cùng Hồng Ký</h2>
            <p className="mt-4 text-base leading-relaxed text-white/75">
              Mở rộng một thương hiệu F&B có nền tảng vận hành, sản phẩm và bản sắc rõ ràng.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {benefits.map((item) => (
                <div key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <item.icon className="h-6 w-6 text-gold" />
                  <div className="mt-3 font-semibold text-white">{item.title}</div>
                  <p className="mt-1 text-xs text-white/70">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/nhuong-quyen" className="rounded-full bg-gold px-6 py-3 text-sm font-semibold text-dark hover:bg-gold/90">TÌM HIỂU NHƯỢNG QUYỀN</Link>
              <Link href="/nhuong-quyen#register" className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:bg-white hover:text-dark">ĐĂNG KÝ TƯ VẤN</Link>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
