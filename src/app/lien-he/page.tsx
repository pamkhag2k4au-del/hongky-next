'use client';

import Image from 'next/image';

import { siteConfig } from '@/data/siteConfig';

export default function ContactPage() {
  return (
    <div>
      <section className="relative bg-dark py-16">
        <div className="container-custom">
          <h1 className="text-3xl font-extrabold text-white md:text-4xl">Liên hệ</h1>
          <p className="mt-2 text-white/75">Gửi phản hồi, hợp tác hoặc thông tin cần hỗ trợ.</p>
        </div>
      </section>

      <section className="bg-cream py-10">
        <div className="container-custom grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="space-y-4">
            <div className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
              <div className="font-semibold text-dark">CÔNG TY CỔ PHẦN HỒNG KÝ GROUP</div>
              <p className="mt-2 text-sm text-dark/75">Địa chỉ: {siteConfig.company.address}</p>
              <p className="text-sm text-dark/75">Hotline: {siteConfig.company.hotline}</p>
              <p className="text-sm text-dark/75">Email: {siteConfig.company.email}</p>
            </div>
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl">
              <Image src="/images/space_interior1.png" alt="Bản đồ" fill className="object-cover" />
            </div>
          </div>

          <form
            className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm"
            onSubmit={(e) => {
              e.preventDefault();
              alert('Gửi liên hệ thành công.');
            }}
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-dark">Họ tên</label>
                <input required className="mt-2 w-full rounded-xl border border-black/10 bg-cream/60 px-4 py-2.5 text-sm outline-none focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark">Số điện thoại</label>
                <input required className="mt-2 w-full rounded-xl border border-black/10 bg-cream/60 px-4 py-2.5 text-sm outline-none focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark">Email</label>
                <input type="email" className="mt-2 w-full rounded-xl border border-black/10 bg-cream/60 px-4 py-2.5 text-sm outline-none focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark">Chủ đề</label>
                <input className="mt-2 w-full rounded-xl border border-black/10 bg-cream/60 px-4 py-2.5 text-sm outline-none focus:border-primary" />
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-sm font-medium text-dark">Nội dung</label>
              <textarea rows={5} required className="mt-2 w-full rounded-xl border border-black/10 bg-cream/60 px-4 py-3 text-sm outline-none focus:border-primary" />
            </div>
            <button type="submit" className="mt-6 w-full rounded-full bg-primary py-3 text-sm font-semibold text-white hover:bg-primary-dark">GỬI LIÊN HỆ</button>
          </form>
        </div>
      </section>
    </div>
  );
}
