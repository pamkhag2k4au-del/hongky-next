'use client';

import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase } from 'lucide-react';
import { Section, SectionButton } from '@/components/ui';
import { jobPostings } from '@/data/jobs';

export default function RecruitmentCTA() {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <Section className="bg-pattern py-20" id="recruitment">
      <div className="container-custom">
        <div className="section-head">
          <span className="eyebrow">Tuyển dụng</span>
          <h2 className="section-title">Gia nhập đại gia đình Hồng Ký</h2>
          <p className="section-sub">Chúng tôi luôn tìm kiếm những người đồng hành đam mê ẩm thực và dịch vụ.</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {jobPostings.map((job, index) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: index * 0.06 }}
              className="rounded-2xl card-warm p-5"
            >
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
                <Briefcase className="h-4 w-4" />
                {job.department}
              </div>
              <h3 className="mt-2 text-lg font-bold text-dark">{job.title}</h3>
              <p className="mt-1 text-sm text-dark/70 line-clamp-2">{job.description}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {job.requirements.slice(0, 2).map((item) => (
                  <span key={item} className="rounded-full bg-cream px-3 py-1 text-xs font-medium text-dark/80">{item}</span>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-dark/60">{job.location}</span>
                <Link href={`/tuyen-dung/${job.slug}`} className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                  Xem chi tiết <span aria-hidden>→</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <SectionButton href="/tuyen-dung" label="XEM VỊ TRÍ ĐANG TUYỂN" />
        </div>
      </div>
    </Section>
  );
}
