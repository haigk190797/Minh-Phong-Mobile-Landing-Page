// Lớp dữ liệu chung: chế độ Demo (localStorage) hoặc Supabase, cùng một giao diện.
import { CONFIG } from './config.js';
export const demo = !(CONFIG.supabaseUrl && CONFIG.supabaseAnonKey);
export const STEPS = ['Mới', 'Sàng lọc', 'Phỏng vấn', 'Đề nghị', 'Nhận việc'];
export const REJECT = 'Từ chối';
export const ALL_ST = [...STEPS, REJECT];
export const uid = () => (globalThis.crypto?.randomUUID?.() || 'id-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10));
export const now = () => new Date().toISOString();
const KEY = 'mp_demo_v1', SES = 'mp_demo_session';
let sb = null;
if (!demo) { const { createClient } = await import('https://esm.sh/@supabase/supabase-js@2'); sb = createClient(CONFIG.supabaseUrl, CONFIG.supabaseAnonKey); }

/* ---------- Dữ liệu mẫu (Demo) ---------- */
const MAU = [
  ['Xác nhận nhận hồ sơ', 'Minh Phong Mobile đã nhận hồ sơ của {ho_ten}', 'Chào {ho_ten},\n\nCảm ơn bạn đã ứng tuyển vị trí {vi_tri} tại {ten_cong_ty}. Mã hồ sơ của bạn là {ma_ho_so}. Chúng tôi sẽ xem hồ sơ và phản hồi trong vòng 3 ngày làm việc.\n\nTrân trọng,\n{ten_cong_ty} - {hotline}'],
  ['Mời phỏng vấn', 'Thư mời phỏng vấn vị trí {vi_tri}', 'Chào {ho_ten},\n\n{ten_cong_ty} mời bạn phỏng vấn vị trí {vi_tri}.\nThời gian: {ngay_gio}\nĐịa điểm / link Meet: {link_meet}\n\nBạn vui lòng phản hồi email này để xác nhận nhé.\n\nTrân trọng,\n{ten_cong_ty} - {hotline}'],
  ['Đề nghị nhận việc', 'Đề nghị nhận việc vị trí {vi_tri}', 'Chào {ho_ten},\n\nChúc mừng bạn! Sau buổi phỏng vấn, {ten_cong_ty} rất vui được đề nghị bạn làm việc ở vị trí {vi_tri}. Chúng tôi sẽ liên hệ qua số điện thoại để trao đổi chi tiết về quyền lợi và ngày bắt đầu.\n\nTrân trọng,\n{ten_cong_ty} - {hotline}'],
  ['Từ chối lịch sự', 'Phản hồi hồ sơ ứng tuyển {vi_tri}', 'Chào {ho_ten},\n\nCảm ơn bạn đã dành thời gian ứng tuyển vị trí {vi_tri} tại {ten_cong_ty}. Rất tiếc lần này hồ sơ của bạn chưa phù hợp với nhu cầu hiện tại. Chúng tôi sẽ lưu thông tin và liên hệ khi có vị trí phù hợp hơn.\n\nChúc bạn nhiều thành công,\n{ten_cong_ty}']
];
const TIN = [
  ['Nhân viên bán hàng', 'Tư vấn và bán iPhone chính hãng, iPhone 99% cho khách tại cửa hàng; chăm sóc khách sau bán.', '- Giao tiếp tốt, trung thực\n- Ưu tiên người biết về điện thoại\n- Làm theo ca, có thể xoay ca cuối tuần', '- Lương cứng + hoa hồng\n- Thưởng doanh số, đào tạo sản phẩm\n- Thưởng lễ Tết', 'Nha Trang', 'Toàn thời gian'],
  ['Kỹ thuật sửa chữa điện thoại', 'Kiểm tra, sửa chữa, thay màn hình/pin/linh kiện iPhone; tư vấn phương án sửa cho khách.', '- Có kinh nghiệm sửa iPhone từ 6 tháng\n- Cẩn thận, tỉ mỉ\n- Biết đọc sơ đồ mạch là lợi thế', '- Lương theo tay nghề\n- Có dụng cụ đầy đủ\n- Được đào tạo thêm', 'Nha Trang', 'Toàn thời gian'],
  ['Nhân viên Marketing (Content & Video)', 'Quay dựng video ngắn, viết bài đăng fanpage và nhóm Facebook, hỗ trợ chiến dịch quảng bá.', '- Biết dựng video cơ bản (CapCut...)\n- Viết nội dung tốt, hiểu xu hướng TikTok/Reels\n- Chủ động, sáng tạo', '- Lương + thưởng hiệu quả\n- Được thử nghiệm ý tưởng\n- Thiết bị quay hỗ trợ', 'Nha Trang', 'Bán thời gian'],
  ['Nhân viên thu ngân', 'Thu tiền, xuất hóa đơn, đối soát cuối ngày, hỗ trợ giao nhận máy cho khách.', '- Cẩn thận với số liệu\n- Trung thực, có trách nhiệm\n- Biết dùng máy tính cơ bản', '- Lương cứng ổn định\n- Thưởng chuyên cần\n- Môi trường thân thiện', 'Ninh Hòa', 'Toàn thời gian'],
  ['Nhân viên giao hàng (tạm đóng)', 'Giao máy và phụ kiện cho khách trong khu vực.', '- Có xe máy, bằng lái\n- Thuộc đường', '- Phụ cấp xăng xe', 'Nha Trang', 'Bán thời gian']
];
const FAQ = [
  ['Hồ sơ cần chuẩn bị gì?', 'Bạn chỉ cần điền form ứng tuyển và đính kèm CV (PDF, DOC hoặc DOCX, tối đa 5 MB). Chưa có CV thì ghi vài dòng giới thiệu bản thân ở ô giới thiệu.'],
  ['Tôi không có kinh nghiệm bán hàng có được không?', 'Được. Với vị trí bán hàng, shop ưu tiên thái độ tốt và ham học, sẽ có đào tạo sản phẩm khi vào làm.'],
  ['Bao lâu thì nhận được phản hồi?', 'Thường trong 3 ngày làm việc. Bạn theo dõi tiến trình tại mục "Hồ sơ của tôi" hoặc qua email.'],
  ['Phỏng vấn diễn ra thế nào?', 'Phỏng vấn trực tiếp tại cửa hàng hoặc qua Google Meet, khoảng 30 đến 45 phút. Link/địa điểm sẽ gửi qua email và hiện trong hồ sơ của bạn.'],
  ['Tôi có cần tạo tài khoản mới nộp đơn được không?', 'Không bắt buộc. Tuy nhiên có tài khoản bạn sẽ theo dõi tiến trình và nhắn tin trực tiếp với nhà tuyển dụng dễ hơn.'],
  ['Thông tin của tôi có được bảo mật không?', 'Có. Thông tin chỉ dùng cho việc tuyển dụng và chỉ nhà tuyển dụng xem được. CV được lưu ở nơi riêng tư.'],
  ['Mức lương cụ thể là bao nhiêu?', 'Mức lương tùy vị trí và năng lực, sẽ trao đổi rõ khi phỏng vấn. Phần quyền lợi chung có ghi ở từng tin tuyển.']
];
const TEN = ['Nguyễn Văn An', 'Trần Thị Bích', 'Lê Hoàng Cường', 'Phạm Thu Dung', 'Võ Minh Em', 'Đặng Quốc Phúc', 'Bùi Ngọc Giang', 'Hoàng Thanh Hà', 'Phan Gia Huy', 'Ngô Mỹ Linh', 'Đỗ Tuấn Kiệt', 'Lý Bảo Ngọc', 'Dương Khánh Vy', 'Mai Đức Tài'];
const DAY = 864e5;
function seed() {
  const t0 = Date.now(), id = (i) => 'seed-' + i;
  const d = { ho_so_nguoi_dung: [], tin_tuyen: [], ho_so_ung_tuyen: [], lich_su_trang_thai: [], ghi_chu: [], lich_phong_van: [], phieu_cham_diem: [], mau_email: [], lich_su_email: [], hoi_dap: [], tin_nhan: [] };
  d.users = [
    { id: 'u-admin', email: 'admin@minhphong.demo', mat_khau: 'Admin@123', ho_ten: 'Quản trị Demo', vai_tro: 'quan_tri' },
    { id: 'u-ungvien', email: 'ungvien@example.com', mat_khau: 'UngVien@123', ho_ten: 'Nguyễn Văn An', vai_tro: 'ung_vien' }];
  TIN.forEach((t, i) => d.tin_tuyen.push({ id: id('tin' + i), tieu_de: t[0], mo_ta: t[1], yeu_cau: t[2], quyen_loi: t[3], noi_lam: t[4], hinh_thuc: t[5], han_nop: new Date(t0 + 30 * DAY).toISOString().slice(0, 10), trang_thai: i === 4 ? 'dong' : 'mo', tao_luc: new Date(t0 - (20 - i) * DAY).toISOString() }));
  MAU.forEach((m, i) => d.mau_email.push({ id: id('mau' + i), ten: m[0], tieu_de: m[1], noi_dung: m[2] }));
  FAQ.forEach((f, i) => d.hoi_dap.push({ id: id('faq' + i), ten: 'Nhà tuyển dụng', email: '', cau_hoi: f[0], tra_loi: f[1], cong_khai: true, nguoi_dung_id: null, tao_luc: new Date(t0 - 30 * DAY).toISOString() }));
  d.hoi_dap.push({ id: id('q1'), ten: 'Trần Thị Bích', email: 'bich@example.com', cau_hoi: 'Shop có tuyển sinh viên làm ca tối không ạ?', tra_loi: null, cong_khai: false, nguoi_dung_id: null, tao_luc: new Date(t0 - DAY).toISOString() });
  TEN.forEach((ten, i) => {
    const st = i < 14 ? ALL_ST[i % 6] : 'Mới', tao = new Date(t0 - (i * 1.5 + 0.5) * DAY).toISOString();
    d.ho_so_ung_tuyen.push({ id: id('hs' + i), ma_ho_so: 'MP-' + String(100200 + i * 37), tin_id: id('tin' + (i % 4)), nguoi_dung_id: i === 0 ? 'u-ungvien' : null, ho_ten: ten, sdt: '0900000' + String(100 + i), email: i === 0 ? 'ungvien@example.com' : 'ungvien' + i + '@example.com', gioi_thieu: 'Em muốn tìm việc ổn định, ham học hỏi và sẵn sàng làm theo ca.', cv_duong_dan: 'mau/cv-mau.pdf', trang_thai: st, tao_luc: tao });
    const k = ALL_ST.indexOf(st);
    for (let j = 1; j <= Math.min(k, 4); j++) d.lich_su_trang_thai.push({ id: uid(), ho_so_id: id('hs' + i), tu: STEPS[j - 1], den: STEPS[j], nguoi_doi_id: 'u-admin', luc: new Date(Date.parse(tao) + j * 3600e3 * 5).toISOString() });
    if (st === REJECT) d.lich_su_trang_thai.push({ id: uid(), ho_so_id: id('hs' + i), tu: 'Sàng lọc', den: REJECT, nguoi_doi_id: 'u-admin', luc: tao });
  });
  // lịch phỏng vấn cho các hồ sơ đang ở bước Phỏng vấn (index 2, 8) và Đề nghị (3)
  [[2, 2, 'Google Meet', 'https://meet.google.com/abc-defg-hij'], [8, 3, 'Tại cửa hàng', '104 Quang Trung, Nha Trang'], [3, -3, 'Google Meet', 'https://meet.google.com/xyz-uvwx-yza']].forEach(([i, dd, ht, lk], n) => {
    d.lich_phong_van.push({ id: id('lich' + n), ho_so_id: id('hs' + i), thoi_gian: new Date(t0 + dd * DAY).toISOString(), hinh_thuc: ht, link_hoac_dia_chi: lk, tao_luc: now() });
  });
  d.phieu_cham_diem.push({ id: id('pc0'), lich_id: id('lich2'), diem_chuyen_mon: 4, diem_giao_tiep: 5, diem_thai_do: 4, diem_van_hoa: 4, diem_kinh_nghiem: 3, nhan_xet: 'Giao tiếp tốt, cần thêm kinh nghiệm thực tế.' });
  d.ghi_chu.push({ id: uid(), ho_so_id: id('hs1'), noi_dung: 'Gọi lần 1, bạn hẹn phản hồi chiều mai.', tac_gia_id: 'u-admin', tao_luc: now() });
  d.tin_nhan.push({ id: uid(), ho_so_id: id('hs0'), nguoi_gui_id: 'u-ungvien', la_quan_tri: false, noi_dung: 'Chào shop, em muốn hỏi lịch phỏng vấn ạ.', tao_luc: new Date(t0 - 3600e3).toISOString() });
  return d;
}
const load = () => { try { const s = localStorage.getItem(KEY); if (s) return JSON.parse(s); } catch (e) {} const d = seed(); localStorage.setItem(KEY, JSON.stringify(d)); return d; };
const listeners = new Set();
const save = (d) => { localStorage.setItem(KEY, JSON.stringify(d)); listeners.forEach(f => f()); };
if (demo && typeof window !== 'undefined') window.addEventListener('storage', e => { if (e.key === KEY || e.key === null) listeners.forEach(f => f()); });
export const resetDemo = () => { Object.keys(localStorage).filter(k => k.startsWith('mp_file:')).forEach(k => localStorage.removeItem(k)); save(seed()); };

/* ---------- Đăng nhập ---------- */
const VN_ERR = 'Sai email hoặc mật khẩu';
export const auth = {
  async me() {
    if (demo) { const id = localStorage.getItem(SES); const u = id && load().users.find(x => x.id === id); return u ? { id: u.id, email: u.email, ho_ten: u.ho_ten, vai_tro: u.vai_tro } : null; }
    const { data } = await sb.auth.getSession(); const u = data.session?.user; if (!u) return null;
    const { data: p } = await sb.from('ho_so_nguoi_dung').select('*').eq('id', u.id).maybeSingle();
    return { id: u.id, email: u.email, ho_ten: p?.ho_ten || '', vai_tro: p?.vai_tro || 'ung_vien' };
  },
  async signUp(email, mk, ten) {
    if (demo) { const d = load(); if (d.users.some(u => u.email.toLowerCase() === email.toLowerCase())) throw new Error('Email này đã được đăng ký'); const u = { id: uid(), email, mat_khau: mk, ho_ten: ten, vai_tro: 'ung_vien' }; d.users.push(u); save(d); localStorage.setItem(SES, u.id); return; }
    const { data, error } = await sb.auth.signUp({ email, password: mk, options: { data: { ho_ten: ten } } });
    if (error) throw new Error(/registered/i.test(error.message) ? 'Email này đã được đăng ký' : 'Không đăng ký được: ' + error.message);
    if (!data.session) throw new Error('Đăng ký xong. Hãy mở email để xác nhận rồi đăng nhập (hoặc tắt "Confirm email" trong Supabase).');
  },
  async signIn(email, mk) {
    if (demo) { const u = load().users.find(x => x.email.toLowerCase() === email.toLowerCase() && x.mat_khau === mk); if (!u) throw new Error(VN_ERR); localStorage.setItem(SES, u.id); return; }
    const { error } = await sb.auth.signInWithPassword({ email, password: mk }); if (error) throw new Error(VN_ERR);
  },
  async signOut() { if (demo) localStorage.removeItem(SES); else await sb.auth.signOut(); }
};

/* ---------- CRUD chung ---------- */
async function demoCanRead(d, t, rows, me) {
  if (me?.vai_tro === 'quan_tri') return rows;
  const mine = d.ho_so_ung_tuyen.filter(h => me && h.nguoi_dung_id === me.id).map(h => h.id);
  switch (t) {
    case 'ho_so_ung_tuyen': return rows.filter(r => me && r.nguoi_dung_id === me.id);
    case 'lich_phong_van': case 'tin_nhan': return rows.filter(r => mine.includes(r.ho_so_id));
    case 'hoi_dap': return rows.filter(r => r.cong_khai || (me && r.nguoi_dung_id === me.id));
    case 'tin_tuyen': return rows;
    case 'ho_so_nguoi_dung': return rows.filter(r => me && r.id === me.id);
    default: return [];
  }
}
export const db = {
  async list(t, { eq = {}, order, desc = false } = {}) {
    if (demo) {
      const d = load(); let rows = (d[t] || []).filter(r => Object.keys(eq).every(k => r[k] === eq[k]));
      rows = await demoCanRead(d, t, rows, await auth.me());
      if (order) rows = [...rows].sort((a, b) => (a[order] > b[order] ? 1 : a[order] < b[order] ? -1 : 0) * (desc ? -1 : 1));
      return rows;
    }
    let q = sb.from(t).select('*'); for (const k in eq) q = q.eq(k, eq[k]); if (order) q = q.order(order, { ascending: !desc });
    const { data, error } = await q; if (error) throw new Error(error.message); return data;
  },
  async get(t, id) { return (await db.list(t, { eq: { id } }))[0] || null; },
  async insert(t, row) {
    row = { id: uid(), tao_luc: now(), ...row };
    if (demo) { const d = load(); (d[t] ||= []).push(row); save(d); return row; }
    const { error } = await sb.from(t).insert(row); if (error) throw new Error(error.message); return row;
  },
  async update(t, id, patch) {
    if (demo) { const d = load(); const r = d[t].find(x => x.id === id); if (r) Object.assign(r, patch); save(d); return; }
    const { error } = await sb.from(t).update(patch).eq('id', id); if (error) throw new Error(error.message);
  },
  async remove(t, id) {
    if (demo) {
      const d = load(); d[t] = d[t].filter(x => x.id !== id);
      if (t === 'ho_so_ung_tuyen') { const lichs = d.lich_phong_van.filter(l => l.ho_so_id === id).map(l => l.id); d.phieu_cham_diem = d.phieu_cham_diem.filter(p => !lichs.includes(p.lich_id)); ['lich_phong_van', 'lich_su_trang_thai', 'ghi_chu', 'lich_su_email', 'tin_nhan'].forEach(k => d[k] = d[k].filter(x => x.ho_so_id !== id)); }
      save(d); return;
    }
    if (t === 'ho_so_ung_tuyen') {
      const { data: hs } = await sb.from(t).select('cv_duong_dan').eq('id', id).maybeSingle();
      if (hs?.cv_duong_dan) { const { error: e0 } = await sb.storage.from('cv').remove([hs.cv_duong_dan]); if (e0) throw new Error('Không xóa được tệp CV: ' + e0.message); }
    }
    const { error } = await sb.from(t).delete().eq('id', id); if (error) throw new Error(error.message);
  },
  async faq() {
    if (demo) return (await db.list('hoi_dap', { order: 'tao_luc' })).filter(q => q.cong_khai && q.tra_loi).map(q => ({ id: q.id, cau_hoi: q.cau_hoi, tra_loi: q.tra_loi }));
    const { data, error } = await sb.from('faq_cong_khai').select('id,cau_hoi,tra_loi'); if (error) throw new Error(error.message); return data;
  },
  subscribe(tables, cb) {
    if (demo) { listeners.add(cb); return; }
    const ch = sb.channel('rt-' + uid()); tables.forEach(t => ch.on('postgres_changes', { event: '*', schema: 'public', table: t }, () => cb())); ch.subscribe();
  }
};

/* ---------- Tệp CV ---------- */
export async function uploadCv(path, file) {
  if (!demo) { const { error } = await sb.storage.from('cv').upload(path, file, { contentType: file.type || undefined }); if (error) throw new Error('Không tải được CV: ' + error.message); return; }
  const url = await new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(file); });
  try { localStorage.setItem('mp_file:' + path, url); } catch (e) { /* đầy bộ nhớ: chỉ lưu tên tệp */ }
}
export async function cvUrl(path) {
  if (!path) return null;
  if (!demo) { const { data } = await sb.storage.from('cv').createSignedUrl(path, 300); return data?.signedUrl || null; }
  const u = localStorage.getItem('mp_file:' + path); if (!u) return null;
  return URL.createObjectURL(await (await fetch(u)).blob());
}

/* ---------- Nghiệp vụ dùng chung ---------- */
export async function nopDon(f, file) {
  const me = await auth.me(), id = uid(), A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const ma = 'MP-' + Array.from({ length: 6 }, () => A[Math.floor(Math.random() * A.length)]).join('');
  let path = null;
  if (file) { path = id + '/' + file.name.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\w.\-]+/g, '_'); await uploadCv(path, file); }
  await db.insert('ho_so_ung_tuyen', { id, ma_ho_so: ma, tin_id: f.tin_id, nguoi_dung_id: me?.id || null, ho_ten: f.ho_ten, sdt: f.sdt, email: f.email, gioi_thieu: f.gioi_thieu || '', cv_duong_dan: path, trang_thai: 'Mới' });
  return ma;
}
export async function nhanHoSo(ma, email) {
  ma = ma.trim().toUpperCase();
  if (!demo) { const { data, error } = await sb.rpc('nhan_ho_so', { p_ma: ma, p_email: email.trim() }); if (error) throw new Error(error.message); return !!data; }
  const me = await auth.me(), d = load(); const h = d.ho_so_ung_tuyen.find(x => x.ma_ho_so === ma && x.email.toLowerCase() === email.trim().toLowerCase() && !x.nguoi_dung_id);
  if (!h || !me) return false; h.nguoi_dung_id = me.id; save(d); return true;
}
export async function doiTrangThai(hs, den) {
  const cur = hs.trang_thai, me = await auth.me();
  if (cur === REJECT) throw new Error('Hồ sơ đã bị từ chối, không đổi tiếp được.');
  if (den === cur) return;
  if (den !== REJECT && STEPS.indexOf(den) !== STEPS.indexOf(cur) + 1) throw new Error('Không nhảy cóc được. Bước tiếp theo của "' + cur + '" là "' + (STEPS[STEPS.indexOf(cur) + 1] || '(đã hết)') + '".');
  if (cur === 'Nhận việc') throw new Error('Hồ sơ đã nhận việc.');
  await db.update('ho_so_ung_tuyen', hs.id, { trang_thai: den });
  await db.insert('lich_su_trang_thai', { ho_so_id: hs.id, tu: cur, den, nguoi_doi_id: me?.id || null, luc: now() });
  hs.trang_thai = den;
}
export async function taoLich(hs, f) {
  if (!f.thoi_gian || new Date(f.thoi_gian) <= new Date()) throw new Error('Hãy chọn thời gian trong tương lai.');
  if (!f.link_hoac_dia_chi.trim()) throw new Error(f.hinh_thuc === 'Google Meet' ? 'Hãy dán link Google Meet.' : 'Hãy nhập địa chỉ.');
  await db.insert('lich_phong_van', { ho_so_id: hs.id, thoi_gian: new Date(f.thoi_gian).toISOString(), hinh_thuc: f.hinh_thuc, link_hoac_dia_chi: f.link_hoac_dia_chi.trim() });
  if (hs.trang_thai === 'Sàng lọc') await doiTrangThai(hs, 'Phỏng vấn');
}
