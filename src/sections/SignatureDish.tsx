'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function SignatureDish() {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="bg-dark-pattern py-24 text-white" id="signature">
      <div className="container-custom">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative aspect-square max-h-[560px] overflow-hidden rounded-3xl ring-1 ring-gold/20"
          >
            <Image
              src="/images/hero_mivittiem.png"
              alt="Mì Vịt Tiềm"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              priority
            />
            <div className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-xs font-bold text-ink">
              MÓN CHỦ ĐẠO
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
            className="max-w-xl"
          >
            <span className="eyebrow !text-gold-light">Tinh hoa thương hiệu</span>
            <h2 className="section-title !text-white md:text-5xl">MÌ VỊT TIỀM</h2>
            <p className="mt-4 text-base leading-relaxed text-white/80">
              Vịt tiềm tẩm ướp theo công thức gia truyền, thủ công từng sợi mì dai trắng, nước dùng thanh ngọt
              vừa phải. Món ăn đại diện cho triết lý sản phẩm của Hồng Ký.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                Công thức gia truyền, nguyên liệu chọn lọc.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                Chế biến thủ công, không dùng gia vị hóa học.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                Trải nghiệm đậm vị theo chuẩn mì Hoa truyền thống.
              </li>
            </ul>
            <div className="mt-8">
              <Link href="/thuc-don/mi-vit-tiem" className="btn-gold">
                ĐẶT MÓN NGAY
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
