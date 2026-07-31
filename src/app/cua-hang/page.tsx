'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';

import { branches, branchDistricts } from '@/data/branches';

export default function StoresPage() {
  const [query, setQuery] = useState('');
  const [district, setDistrict] = useState('Tất cả');
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return branches.filter((b) => {
      const matchesQuery = !q || b.address.toLowerCase().includes(q) || b.district.toLowerCase().includes(q);
      const matchesDistrict = district === 'Tất cả' || b.district === district;
      return matchesQuery && matchesDistrict;
    });
  }, [query, district]);

  return (
    <div>
      <section className="bg-dark py-16">
        <div className="container-custom">
          <h1 className="text-3xl font-extrabold text-white md:text-4xl">Hệ thống cửa hàng</h1>
          <p className="mt-2 text-white/75">Tìm chi nhánh Hồng Ký gần bạn.</p>
        </div>
      </section>

      <section ref={ref} className="bg-cream py-10">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="space-y-4">
              <div className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
                <label className="block text-sm font-medium text-dark">Nhập quận/khu vực</label>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-black/10 bg-cream/60 px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  placeholder="Tìm theo địa chỉ..."
                />
              </div>
              <div className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
                <label className="block text-sm font-medium text-dark">Quận</label>
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-black/10 bg-cream/60 px-4 py-2.5 text-sm outline-none focus:border-primary"
                >
                  {['Tất cả', ...branchDistricts].map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-4">
              {filtered.map((branch, index) => (
                <motion.div
                  key={branch.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.55, delay: index * 0.05 }}
                  className="grid grid-cols-1 gap-4 rounded-2xl border border-black/5 bg-white p-5 shadow-sm md:grid-cols-2"
                >
                  <div className="relative aspect-video overflow-hidden rounded-xl">
                    <Image src={branch.image || '/images/space_interior1.png'} alt={branch.name} fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
                  </div>
                  <div className="space-y-2">
                    <div className="font-semibold text-dark">{branch.name}</div>
                    <div className="flex items-start gap-2 text-sm text-dark/75"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{branch.address}</div>
                    <div className="flex items-center gap-2 text-sm text-dark/75"><Phone className="h-4 w-4 text-primary" />{branch.phone}</div>
                    <div className="flex items-center gap-2 text-sm text-dark/75"><Clock className="h-4 w-4 text-primary" />{branch.openingHours}</div>
                    <div className="flex flex-wrap gap-2 pt-2">
                      <Link href={branch.mapsUrl || '#'} target="_blank" className="inline-flex items-center gap-1 rounded-full border border-primary px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary hover:text-white"><Navigation className="h-4 w-4" /> Chỉ đường</Link>
                      <Link href="/cua-hang" className="inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-white hover:bg-primary-dark">Đặt món</Link>
                    </div>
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
