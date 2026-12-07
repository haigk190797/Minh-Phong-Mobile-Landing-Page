// Cấu hình thương hiệu + kết nối. Để trống supabaseUrl/supabaseAnonKey = chạy chế độ Demo.
export const CONFIG = {
  tenCongTy: 'Minh Phong Mobile',
  khauHieu: 'Cùng xây đội ngũ bán iPhone chính hãng tận tâm',
  logo: '',                 // đường dẫn ảnh logo (vd 'img/logo.png'); trống = hiện chữ viết tắt
  chuVietTat: 'MP',
  mauChinh: '#FF7A00',      // cam thương hiệu
  mauPhu: '#2A2723',        // than
  hotline: '0941 319 292',
  diaChi: ['104 Quang Trung, Nha Trang', '503 Đường 2/4, Nha Trang', '197 Trần Quý Cáp, Ninh Hòa'],
  webShop: '../index.html', // link "← Về trang shop" ở menu ứng viên; để '' thì ẩn
  nhanGap: 'Cần tuyển gấp', // nhãn xanh lá IN HOA sau tiêu đề mỗi tin đang mở; để '' thì ẩn
  cheDoGon: true,           // true = gọn (ứng viên chỉ xem tin + nộp đơn, shop liên hệ qua điện thoại/Zalo; ẩn đăng ký, hồ sơ, chat, hỏi đáp). false = đầy đủ như cũ
  supabaseUrl: 'https://qoaypiioolejkuqgkbbd.supabase.co',          // https://xxxx.supabase.co
  supabaseAnonKey: 'sb_publishable_GlSoeBaEZ8Lv4ziM8rZQlQ_Kb-IUVhv'       // khóa anon (public). Chỉ dán khóa public (anon), không dán khóa bí mật.
};
