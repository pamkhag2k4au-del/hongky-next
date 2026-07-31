import type { JobPosting } from '@/types';

export const jobPostings: JobPosting[] = [
  {
    id: 'job-1',
    slug: 'quan-ly-cua-hang',
    title: 'Quản lý cửa hàng',
    department: 'Vận hành',
    location: 'TP. Hồ Chí Minh',
    description: 'Quản lý hoạt động hàng ngày, giám sát nhân sự và đảm bảo trải nghiệm khách hàng.',
    requirements: ['2+ năm kinh nghiệm quản lý F&B', 'Kỹ năng lãnh đạo', 'Thành thạo Excel/ POS'],
    benefits: ['Đóng BHXH', 'Thưởng KPI', 'Đào tạo nội bộ'],
    postedAt: '2026-07-20',
  },
  {
    id: 'job-2',
    slug: 'nhan-vien-phuc-vu',
    title: 'Nhân viên phục vụ',
    department: 'Nhà hàng',
    location: 'TP. Hồ Chí Minh',
    description: 'Phục vụ món ăn, hướng dẫn thực đơn, hỗ trợ khách trong giờ cao điểm.',
    requirements: ['Ngoại hình ưa nhìn', 'Giao tiếp tốt', 'Có trách nhiệm'],
    benefits: ['Lương thưởng', 'Ca linh hoạt', 'Ưu đãi nội bộ'],
    postedAt: '2026-08-01',
  },
  {
    id: 'job-3',
    slug: 'nhan-vien-bep',
    title: 'Nhân viên bếp',
    department: 'Bếp',
    location: 'TP. Hồ Chí Minh',
    description: 'Thực hiện các công đoạn chế biến món mì và món Hoa theo quy trình.',
    requirements: ['Có kinh nghiệm bếp', 'Chịu được áp lực', 'Cẩn thận'],
    benefits: ['Lương theo năng lực', 'Phụ cấp ca đêm', 'Đồng phục'],
    postedAt: '2026-07-15',
  },
];
