import type { SiteConfig } from '@/types';

export const siteConfig: SiteConfig = {
  brand: {
    name: 'HỒNG KÝ MÌ GIA',
    shortName: 'Hồng Ký',
    tagline: 'Hương vị Mì Gia – Gìn giữ tinh hoa ẩm thực Hoa',
    description:
      'Một hành trình gìn giữ hương vị truyền thống và mang những món ăn Hoa quen thuộc đến gần hơn với nhiều thế hệ thực khách.',
    logo: '/images/logo.svg',
    logoText: 'HỒNG KÝ',
  },
  company: {
    name: 'CÔNG TY CỔ PHẦN HỒNG KÝ GROUP',
    address: 'TODO_REPLACE_ADDRESS',
    hotline: 'TODO_REPLACE_HOTLINE',
    email: 'TODO_REPLACE_EMAIL',
    taxCode: 'TODO_REPLACE_TAX_CODE',
  },
  socials: {
    facebook: undefined,
    tiktok: undefined,
    youtube: undefined,
    zalo: undefined,
  },
  orderingLinks: {
    grabFood: undefined,
    shopeeFood: undefined,
    beFood: undefined,
  },
  seo: {
    defaultTitle: 'Hồng Ký Mì Gia | Tinh hoa ẩm thực Hoa',
    defaultDescription:
      'Khám phá Hồng Ký Mì Gia – thương hiệu mang hương vị mì và các món Hoa truyền thống đến với nhiều thế hệ thực khách. Xem thực đơn và tìm cửa hàng gần bạn.',
    siteUrl: undefined,
  },
};

export const primaryNav = [
  { href: '/', label: 'Trang chủ' },
  { href: '/gioi-thieu', label: 'Về Hồng Ký' },
  { href: '/thuc-don', label: 'Thực đơn' },
  { href: '/cua-hang', label: 'Cửa hàng' },
  { href: '/tin-tuc', label: 'Tin tức' },
  { href: '/nhuong-quyen', label: 'Nhượng quyền' },
  { href: '/tuyen-dung', label: 'Tuyển dụng' },
  { href: '/lien-he', label: 'Liên hệ' },
];

export const ctaOrder = 'tel:';
