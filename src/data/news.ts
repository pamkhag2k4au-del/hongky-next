import type { NewsArticle } from '@/types';

export const newsArticles: NewsArticle[] = [
  {
    id: 'news-1',
    slug: 'hong-ky-mo-chi-nhanh-thu-4',
    title: 'Hồng Ký khai trương chi nhánh thứ 4 tại Quận 7',
    excerpt:
      'Chi nhánh mới mang trải nghiệm ẩm thực Hoa ấm cúng và không gian hiện đại đến gần hơn với thực khách Quận 7.',
    content:
      'Sau thành công của ba nhà hàng tại Quận 1, Quận 3 và Quận 5, Hồng Ký Mì Gia chính thức khai trương chi nhánh thứ 4 tọa lạc tại trung tâm Quận 7.\n\nKhông gian mới được thiết kế theo phong cách Hoa hiện đại, kết hợp nét ấm cúng của một quán mì gia truyền. Thực khách sẽ tiếp tục được thưởng thức những tô Mì Vịt Tiềm, Mì Hoành Thánh và các món Hoa quen thuộc được chế biến thủ công.\n\nNhân dịp khai trương, Hồng Ký dành tặng ưu đãi giảm 15% tổng hóa đơn trong 3 ngày đầu mở cửa. Đội ngũ Hồng Ký hân hạnh được phục vụ và mong tiếp tục đồng hành cùng nhiều thế hệ thực khách tại Quận 7.',
    category: 'Khai trương',
    date: '2026-08-02',
    image: '/images/space_interior2.png',
    author: 'Hồng Ký Media',
  },
  {
    id: 'news-2',
    slug: 'uu-dai-thang-8',
    title: 'Ưu đãi đặc biệt tháng 8: Combo gia đình',
    excerpt:
      'Combo gia đình Mì Vịt Tiềm kèm trà đá và nhiều quà tặng hấp dẫn dành cho thực khách trong tháng 8.',
    content:
      'Tháng 8 này, Hồng Ký Mì Gia mang đến chương trình ưu đãi đặc biệt dành cho gia đình và nhóm bạn.\n\nKhi đặt Combo Mì Vịt Tiềm, thực khách được tặng kèm trà đá và một món khai vị tùy chọn. Chương trình áp dụng tại toàn bộ hệ thống cửa hàng và qua các nền tảng giao hàng.\n\nBên cạnh đó, Hồng Ký dành tặng quà lưu niệm cho những đơn hàng đầu tiên trong tuần. Đây là lời cảm ơn chân thành từ Hồng Ký đến các thực khách đã đồng hành cùng thương hiệu suốt thời gian qua.',
    category: 'Khuyến mãi',
    date: '2026-08-05',
    image: '/images/menu_hoanhthanh.png',
    author: 'Hồng Ký Media',
  },
  {
    id: 'news-3',
    slug: 'goc-am-thuc-mon-moi',
    title: 'Góc ẩm thực: món mì theo mùa',
    excerpt:
      'Gợi ý những món mì Hoa phù hợp với khẩu vị mùa hè và cách Hồng Ký giữ trọn hương vị tươi ngon.',
    content:
      'Mỗi mùa trong năm, Hồng Ký Mì Gia lại mang đến những biến tấu nhẹ nhàng trong thực đơn để phù hợp với khẩu vị thực khách.\n\nMùa hè, nước dùng được điều chỉnh thanh mát hơn, kết hợp cùng rau thơm tươi và topping vịt tiềm vừa phải. Mì Xá Xíu và Sủi Cảo Hấp cũng là những lựa chọn được nhiều thực khách yêu thích trong tiết trời này.\n\nHồng Ký luôn giữ nguyên tắc chọn lọc nguyên liệu tươi và chế biến thủ công, để dù là mùa nào, từng tô mì vẫn trọn vẹn tinh hoa ẩm thực Hoa.',
    category: 'Góc ẩm thực',
    date: '2026-07-28',
    image: '/images/hero_mivittiem.png',
    author: 'Hồng Ký Media',
  },
];

export const newsCategories = ['Tất cả', 'Khuyến mãi', 'Khai trương', 'Hoạt động', 'Góc ẩm thực'];
