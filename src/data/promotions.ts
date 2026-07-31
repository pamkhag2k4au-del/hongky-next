import type { Promotion } from '@/types';

export const promotions: Promotion[] = [
  {
    id: 'promo-1',
    title: 'Combo Mì Vịt Tiềm + Trà',
    description: 'Tặng kèm trà đá khi đặt combo Mì Vịt Tiềm trong tuần này.',
    startDate: '2026-08-01',
    endDate: '2026-08-31',
    isDemo: true,
  },
  {
    id: 'promo-2',
    title: 'Khai trương chi nhánh mới',
    description: 'Giảm 15% tổng hóa đơn trong 3 ngày khai trương.',
    startDate: '2026-08-10',
    endDate: '2026-08-12',
    isDemo: true,
  },
];
