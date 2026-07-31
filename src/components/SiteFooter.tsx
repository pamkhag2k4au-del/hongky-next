'use client';

import Link from 'next/link';
import { siteConfig } from '@/data/siteConfig';

function SocialIcon({ label, href, children }: { label: string; href?: string; children: React.ReactNode }) {
  return (
    <Link href={href || '#'} aria-label={label} className="text-white/70 hover:text-gold">
      {children}
    </Link>
  );
}

export default function SiteFooter() {
  return (
    <footer className="bg-dark text-white">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="text-2xl font-extrabold text-gold">{siteConfig.brand.name}</div>
            <p className="text-sm text-white/70">{siteConfig.brand.description}</p>
            <div className="flex items-center gap-4 pt-2">
              <SocialIcon label="Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </SocialIcon>
              <SocialIcon label="TikTok">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.66 20.1a6.34 6.34 0 0 0 10.86-4.43V8.87a8.28 8.28 0 0 0 4.77 1.52V7a4.85 4.85 0 0 1-1.7-.31z" />
                </svg>
              </SocialIcon>
              <SocialIcon label="YouTube">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </SocialIcon>
              <SocialIcon label="Zalo">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 5.58 2 10c0 2.17 1.08 4.14 2.83 5.54-.21.86-.78 2.02-1.32 2.66.57-.18 1.93-.74 2.73-1.12.35.08.71.15 1.09.18A7.97 7.97 0 0 0 12 18c4.52 0 8.2-3.34 8.2-7.46S16.52 2 12 2z" />
                </svg>
              </SocialIcon>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-white/50">Liên kết nhanh</h4>
            <ul className="mt-4 space-y-2 text-sm text-white/80">
              {['Trang chủ', 'Giới thiệu', 'Thực đơn', 'Cửa hàng', 'Khuyến mãi', 'Nhượng quyền', 'Tuyển dụng', 'Tin tức', 'Liên hệ'].map(
                (item) => (
                  <li key={item}>
                    <Link href={item === 'Trang chủ' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`} className="hover:text-gold">
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-white/50">Hỗ trợ khách hàng</h4>
            <ul className="mt-4 space-y-2 text-sm text-white/80">
              {['Đặt món', 'Phản hồi dịch vụ', 'Chính sách bảo mật', 'Điều khoản sử dụng'].map((item) => (
                <li key={item}>
                  <Link href="/lien-he" className="hover:text-gold">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-white/50">Thông tin liên hệ</h4>
            <ul className="mt-4 space-y-2 text-sm text-white/80">
              <li>{siteConfig.company.name}</li>
              <li>Địa chỉ: {siteConfig.company.address}</li>
              <li>Hotline: {siteConfig.company.hotline}</li>
              <li>Email: {siteConfig.company.email}</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-custom flex flex-col items-center justify-between gap-4 py-6 text-xs text-white/60 md:flex-row">
          <p>© 2026 Hồng Ký Group. All Rights Reserved.</p>
          <p>Thương hiệu ẩm thực Hoa truyền thống.</p>
        </div>
      </div>
    </footer>
  );
}
