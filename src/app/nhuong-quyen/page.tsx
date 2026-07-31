'use client';

import { useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

import Link from 'next/link';
const faqs = [
  { q: 'Tôi cần bao nhiêu vốn để nhượng quyền Hồng Ký?', a: 'Thông tin về vốn đầu tư sẽ được chia sẻ trong buổi tư vấn riêng theo từng đối tác.' },
  { q: 'Thời gian setup cửa hàng là bao lâu?', a: 'Thời gian setup sẽ được ước tính sau khảo sát thực địa và quy mô cửa hàng.' },
  { q: 'Có hỗ trợ đào tạo không?', a: 'Có, Hồng Ký cung cấp đào tạo vận hành, pha chế và quản lý cho đội ngũ đối tác.' },
  { q: 'Tôi có thể nhượng quyền ở tỉnh thành khác không?', a: 'Có, Hồng Ký đang mở rộng các tỉnh thành trên cả nước.' },
];

export default function FranchisePage() {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  return (
    <div>
      <section className="relative bg-dark py-20">
        <div className="container-custom">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-extrabold text-white md:text-5xl">Nhượng quyền Hồng Ký</motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.1 } }} className="mt-3 max-w-2xl text-white/75">
            Mở rộng cùng thương hiệu F&B có nền tảng vận hành, sản phẩm và bản sắc rõ ràng.
          </motion.p>
        </div>
      </section>

      <section className="bg-cream py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {[
              { title: 'Mô hình hợp tác', desc: 'Linh hoạt theo nhu cầu đầu tư và quy mô.' },
              { title: 'Quy trình', desc: 'Đăng ký → Tư vấn → Khảo sát → Setup → Khai trương.' },
              { title: 'Hỗ trợ đối tác', desc: 'Đào tạo, vận hành, marketing và cung ứng.' },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm"
              >
                <div className="text-lg font-bold text-primary">{item.title}</div>
                <p className="mt-2 text-sm text-dark/75">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-16">
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">Câu hỏi thường gặp</p>
              <h2 className="mt-3 text-3xl font-extrabold text-dark md:text-4xl">FAQ</h2>
            </div>
            <div className="mt-10 space-y-4">
              {faqs.map((faq) => (
                <div key={faq.q} className="rounded-2xl border border-black/5 bg-white p-5">
                  <button
                    onClick={() => setOpenFaq(openFaq === faq.q ? null : faq.q)}
                    className="flex w-full items-center justify-between text-left font-semibold text-dark"
                  >
                    {faq.q}
                    <span aria-hidden className="text-primary">{openFaq === faq.q ? '−' : '+'}</span>
                  </button>
                  {openFaq === faq.q && <p className="mt-3 text-sm text-dark/75">{faq.a}</p>}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16">
            <Link href="/nhuong-quyen#register" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark">
              ĐĂNG KÝ TƯ VẤN
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
