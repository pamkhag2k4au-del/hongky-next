'use client';

import { useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Check } from 'lucide-react';


export default function FranchiseForm() {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [form, setForm] = useState({ name: '', phone: '', email: '', city: '', budget: '', area: '', note: '', consent: false });

  const validate = () => {
    if (!form.name || !form.phone || !form.city || !form.consent) return 'Vui lòng điền các trường bắt buộc và đồng ý liên hệ.';
    return null;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const error = validate();
    if (error) {
      alert(error);
      return;
    }
    alert('Đăng ký tư vấn thành công. Chúng tôi sẽ liên hệ sau.');
    setForm({ name: '', phone: '', email: '', city: '', budget: '', area: '', note: '', consent: false });
  };

  return (
    <section ref={ref} className="bg-white py-20" id="franchise-form">
      <div className="container-custom">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Nhượng quyền</p>
            <h2 className="mt-3 text-3xl font-extrabold text-dark md:text-4xl">Đăng ký tư vấn</h2>
            <p className="mt-4 text-base leading-relaxed text-dark/75">Để lại thông tin, đội ngũ Hồng Ký sẽ liên hệ tư vấn mô hình phù hợp với bạn.</p>

            <ul className="mt-6 space-y-3">
              {['Được hỗ trợ đào tạo vận hành.', 'Được cung cấp công thức và quy trình chuẩn.', 'Được đồng hành trong marketing khai trương.'].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-dark/80">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary text-white"><Check className="h-3 w-3" /></span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            onSubmit={onSubmit}
            className="rounded-2xl border border-black/5 bg-cream p-6 shadow-sm"
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Field label="Họ tên *" value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="Nhập họ tên" />
              <Field label="Số điện thoại *" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} placeholder="Nhập số điện thoại" />
              <Field label="Email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} placeholder="Nhập email" type="email" />
              <Field label="Tỉnh/Thành phố *" value={form.city} onChange={(v) => setForm({ ...form, city: v })} placeholder="Nhập tỉnh/thành phố" />
              <Field label="Ngân sách dự kiến" value={form.budget} onChange={(v) => setForm({ ...form, budget: v })} placeholder="Nhập ngân sách" />
              <Field label="Khu vực mong muốn" value={form.area} onChange={(v) => setForm({ ...form, area: v })} placeholder="Nhập khu vực" />
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-dark">Ghi chú</label>
              <textarea
                value={form.note}
                onChange={(e) => setForm({ ...form, note: e.target.value })}
                rows={4}
                className="mt-2 w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                placeholder="Nhập ghi chú..."
              />
            </div>

            <label className="mt-4 flex items-center gap-2 text-sm text-dark/80">
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                className="h-4 w-4 rounded border-black/20 text-primary focus:ring-primary"
              />
              Tôi đồng ý để Hồng Ký liên hệ tư vấn.
            </label>

            <div className="mt-6">
              <button type="submit" className="w-full rounded-full bg-primary py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark">ĐĂNG KÝ TƯ VẤN</button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, value, onChange, placeholder, type = 'text' }: { label: string; value: string; onChange: (v: string) => void; placeholder: string; type?: string }) {
  return (
    <div>
      <label className="block text-sm font-medium text-dark">{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        type={type}
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
}
