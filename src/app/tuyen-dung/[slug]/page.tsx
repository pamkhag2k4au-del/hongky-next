'use client';

import { useParams } from 'next/navigation';
import { useState } from 'react';


import { jobPostings } from '@/data/jobs';

export default function JobDetail() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug;
  const job = jobPostings.find((item) => item.slug === slug);

  const [form, setForm] = useState({ name: '', email: '', phone: '', cover: '', cv: '' });
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone) return alert('Vui lòng điền họ tên, email và số điện thoại.');
    setSubmitted(true);
  };

  if (!job) return <div className="container-custom py-20">Không tìm thấy vị trí.</div>;

  return (
    <div>
      <section className="relative bg-dark py-16">
        <div className="container-custom">
          <h1 className="text-3xl font-extrabold text-white md:text-4xl">{job.title}</h1>
          <p className="mt-2 text-white/75">{job.department} · {job.location}</p>
        </div>
      </section>

      <section className="bg-cream py-10">
        <div className="container-custom grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-dark">Mô tả công việc</h3>
              <p className="mt-2 text-sm text-dark/75">{job.description}</p>
            </div>
            <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-dark">Yêu cầu</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-dark/75">
                {job.requirements.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-dark">Quyền lợi</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-dark/75">
                {job.benefits.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>

          <div>
            <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
              {!submitted ? (
                <form onSubmit={onSubmit} className="space-y-4">
                  <h3 className="text-lg font-bold text-dark">Ứng tuyển</h3>
                  <div>
                    <label className="block text-sm font-medium text-dark">Họ tên *</label>
                    <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-2 w-full rounded-xl border border-black/10 bg-cream/60 px-4 py-2.5 text-sm outline-none focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark">Email *</label>
                    <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-2 w-full rounded-xl border border-black/10 bg-cream/60 px-4 py-2.5 text-sm outline-none focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark">Số điện thoại *</label>
                    <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-2 w-full rounded-xl border border-black/10 bg-cream/60 px-4 py-2.5 text-sm outline-none focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark">Thư ứng tuyển</label>
                    <textarea value={form.cover} onChange={(e) => setForm({ ...form, cover: e.target.value })} rows={4} className="mt-2 w-full rounded-xl border border-black/10 bg-cream/60 px-4 py-3 text-sm outline-none focus:border-primary" />
                  </div>
                  <button type="submit" className="w-full rounded-full bg-primary py-3 text-sm font-semibold text-white hover:bg-primary-dark">NỘP HỒ SƠ</button>
                </form>
              ) : (
                <div className="rounded-xl bg-green-50 p-6 text-center text-sm font-semibold text-green-700">
                  Ứng tuyển thành công. Chúng tôi sẽ liên hệ sớm nhất.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
