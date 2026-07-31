'use client';

import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { MessageSquare, Mail } from 'lucide-react';
import { Section } from '@/components/ui';
import { siteConfig } from '@/data/siteConfig';

export default function ContactSection() {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <Section className="bg-cream py-20" id="contact">
      <div className="container-custom">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Liên hệ</p>
            <h2 className="mt-3 text-3xl font-extrabold text-dark md:text-4xl">Liên hệ với Hồng Ký</h2>
            <p className="mt-4 text-base leading-relaxed text-dark/75">Gửi phản hồi, hợp tác hoặc thông tin cần hỗ trợ.</p>

            <div className="mt-8 space-y-4">
              <ContactItem icon={Mail} label="Email" value={siteConfig.company.email} />
              <ContactItem icon={MessageSquare} label="Hotline" value={siteConfig.company.hotline} />
            </div>

            <div className="mt-10 rounded-2xl overflow-hidden">
              <div className="relative aspect-video w-full rounded-2xl bg-cream">
                <Image src="/images/space_interior1.png" alt="Bản đồ" fill className="object-cover" />
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.1 }}>
            <form
              className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm"
              onSubmit={(e) => {
                e.preventDefault();
                alert('Gửi liên hệ thành công.');
              }}
            >
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Field label="Họ tên" placeholder="Nhập họ tên" />
                <Field label="Số điện thoại" placeholder="Nhập số điện thoại" />
              </div>
              <Field label="Email" placeholder="Nhập email" type="email" />
              <Field label="Chủ đề" placeholder="Nhập chủ đề" />
              <div className="mt-4">
                <label className="block text-sm font-medium text-dark">Nội dung</label>
                <textarea rows={5} className="mt-2 w-full rounded-xl border border-black/10 bg-cream/60 px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" placeholder="Nhập nội dung..." />
              </div>
              <button type="submit" className="mt-6 w-full rounded-full bg-primary py-3 text-sm font-semibold text-white hover:bg-primary-dark">GỬI LIÊN HỆ</button>
            </form>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}

function ContactItem({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-black/5 bg-white p-4 shadow-sm">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="text-xs text-dark/60">{label}</div>
        <div className="text-sm font-semibold text-dark">{value}</div>
      </div>
    </div>
  );
}

function Field({ label, onChange, placeholder, type = 'text' }: { label: string; onChange?: (v: string) => void; placeholder: string; type?: string }) {
  return (
    <div>
      <label className="block text-sm font-medium text-dark">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        onChange={(e) => onChange?.(e.target.value)}
        className="mt-2 w-full rounded-xl border border-black/10 bg-cream/60 px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
}
