'use client';

import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Section, SectionButton } from '@/components/ui';

export default function BrandStory() {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const timeline = [
    { year: '2018', title: 'Khởi đầu', desc: 'Từ một xe mì nhỏ với niềm đam mê ẩm thực Hoa.' },
    { year: '2020', title: 'Mở quán', desc: 'Chính thức khai trương quán mì Hồng Ký đầu tiên.' },
    { year: '2023', title: 'Hệ thống hóa', desc: 'Phát triển thành hệ thống nhà hàng chuyên nghiệp.' },
    { year: '2025', title: 'Mở rộng', desc: 'Hình thành Công ty Cổ phần Hồng Ký Group và định hướng nhượng quyền.' },
  ];

  return (
    <Section className="bg-white py-20" id="story">
      <div className="container-custom">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative aspect-[4/5] overflow-hidden rounded-3xl ring-1 ring-black/5"
          >
            <Image
              src="/images/space_interior1.png"
              alt="Không gian Hồng Ký"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
            className="max-w-xl"
          >
            <span className="eyebrow">Câu chuyện thương hiệu</span>
            <h2 className="section-title">Hành trình Hồng Ký Mì Gia</h2>
            <p className="mt-4 text-base leading-relaxed text-dark/75">
              Từ một xe mì nhỏ, Hồng Ký đã trở thành thương hiệu ẩm thực Hoa được nhiều thế hệ thực khách tin yêu.
              Chúng tôi không ngừng gìn giữ hương vị truyền thống trong từng tô mì.
            </p>

            <div className="mt-8 space-y-4">
              {timeline.map((item) => (
                <div key={item.year} className="flex gap-4 rounded-2xl border border-black/5 p-4">
                  <div className="mt-1 text-sm font-bold text-primary">{item.year}</div>
                  <div>
                    <div className="font-semibold text-dark">{item.title}</div>
                    <div className="text-sm text-dark/70">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <SectionButton href="/gioi-thieu" label="KHÁM PHÁ CÂU CHUYỆN HỒNG KÝ" />
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
