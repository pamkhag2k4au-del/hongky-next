'use client';

import Link from 'next/link';
import { Phone, ShoppingBag, MapPin, MessageCircle } from 'lucide-react';

const actions = [
  { href: 'tel:', label: 'Gọi điện', Icon: Phone },
  { href: '/cua-hang', label: 'Đặt món', Icon: ShoppingBag },
  { href: '/cua-hang', label: 'Cửa hàng', Icon: MapPin },
  { href: '/lien-he', label: 'Chat', Icon: MessageCircle },
];

export default function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-40 hidden flex-col gap-3 md:flex">
      {actions.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          aria-label={item.label}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-colors hover:bg-primary-dark"
        >
          <item.Icon className="h-5 w-5" />
          <span className="sr-only">{item.label}</span>
        </Link>
      ))}
    </div>
  );
}
