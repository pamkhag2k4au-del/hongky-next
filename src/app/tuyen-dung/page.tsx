'use client';

import { useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';

import { jobPostings } from '@/data/jobs';

export default function RecruitmentPage() {
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('Tất cả');
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const filtered = jobPostings.filter((job) => {
    const q = query.trim().toLowerCase();
    const matchesQuery = !q || job.title.toLowerCase().includes(q) || job.description.toLowerCase().includes(q);
    const matchesLocation = location === 'Tất cả' || job.location === location;
    return matchesQuery && matchesLocation;
  });

  return (
    <div>
      <section className="relative bg-dark py-16">
        <div className="container-custom">
          <h1 className="text-3xl font-extrabold text-white md:text-4xl">Tuyển dụng</h1>
          <p className="mt-2 text-white/75">Gia nhập đại gia đình Hồng Ký.</p>
        </div>
      </section>

      <section ref={ref} className="bg-cream py-10">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="space-y-4">
              <div className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
                <label className="block text-sm font-medium text-dark">Từ khóa</label>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-black/10 bg-cream/60 px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  placeholder="Tìm vị trí..."
                />
              </div>
              <div className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
                <label className="block text-sm font-medium text-dark">Khu vực</label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-black/10 bg-cream/60 px-4 py-2.5 text-sm outline-none focus:border-primary"
                >
                  <option>Tất cả</option>
                  <option>TP. Hồ Chí Minh</option>
                </select>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-4">
              {filtered.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.55, delay: index * 0.05 }}
                  className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-widest text-primary">{job.department}</div>
                      <h3 className="mt-1 text-lg font-bold text-dark">{job.title}</h3>
                      <p className="mt-1 text-sm text-dark/70">{job.description}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-cream px-3 py-1 text-xs font-medium text-dark">{job.location}</span>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs text-dark/60">Đăng ngày {new Date(job.postedAt).toLocaleDateString('vi-VN')}</span>
                    <Link href={`/tuyen-dung/${job.slug}`} className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">Xem chi tiết →</Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
