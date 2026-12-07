// Giao diện dùng chung: header/footer, bảo vệ trang, tiện ích, khung chat.
import { CONFIG } from './config.js';
import { demo, auth, db, STEPS } from './data.js';
export { CONFIG, demo, auth, db };
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const fmt = (iso) => iso ? new Date(iso).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' }) : '';
export const fmtD = (iso) => iso ? new Date(iso).toLocaleDateString('vi-VN') : '';
export const okPhone = (s) => /^0\d{9}$/.test(s);
export const okEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);
export const badge = (st) => `<span class="badge b-${esc(st.split(' ')[0])}">${esc(st)}</span>`;
export const param = (k) => new URLSearchParams(location.search).get(k);
export const safeNext = (n) => (n && !/^[\/\\]|\/\/|\\|:/.test(n) && /^[\w\-\/.]+\.html(\?[\w=&\-%.]*)?$/.test(n) ? n : null);
const inAdmin = location.pathname.includes('/admin/');
export const base = inAdmin ? '../' : '';
export const gon = !!CONFIG.cheDoGon; // chế độ gọn: bật/tắt ở config.js

export function toast(msg, bad) {
  const t = document.createElement('div'); t.className = 'toast' + (bad ? ' bad' : ''); t.textContent = msg; t.setAttribute('role', 'status');
  document.body.append(t); setTimeout(() => t.remove(), 3500);
}
export function steps(st) {
  const k = STEPS.indexOf(st);
  const s = STEPS.map((x, i) => `<span class="${st === 'Từ chối' ? '' : i < k ? 'done' : i === k ? 'now' : ''}">${x}</span>`).join('');
  return `<div class="steps" aria-label="Tiến trình hồ sơ">${s}<span class="${st === 'Từ chối' ? 'bad' : ''}">Từ chối</span></div>`;
}
export const gapTag = (j) => (CONFIG.nhanGap && j?.trang_thai !== 'dong' ? ` <span class="gap">${esc(CONFIG.nhanGap)}</span>` : '');
export const jobCard = (j) => `<a class="card" style="display:block;text-decoration:none;color:inherit" href="${base}vi-tri.html?id=${esc(j.id)}"><h3 style="margin-top:0">${esc(j.tieu_de)}${gapTag(j)}</h3><p class="muted" style="margin:0 0 6px">${esc(j.noi_lam)} · ${esc(j.hinh_thuc)}${j.han_nop ? ' · Hạn nộp ' + fmtD(j.han_nop) : ''}</p><p style="margin:0" class="pre">${esc((j.mo_ta || '').slice(0, 110))}${(j.mo_ta || '').length > 110 ? '…' : ''}</p></a>`;

const NAV_C = [['index.html', 'Trang chủ'], ['vi-tri.html', 'Vị trí tuyển'], ['hoi-dap.html', 'Hỏi đáp'], ['ho-so-cua-toi.html', 'Hồ sơ của tôi']];
const NAV_A = [['index.html', 'Tổng quan'], ['tin-tuyen.html', 'Tin tuyển'], ['ung-vien.html', 'Ứng viên'], ['phong-van.html', 'Phỏng vấn'], ['email.html', 'Email'], ['hoi-dap.html', 'Hỏi đáp & chat']];

export async function init({ need } = {}) {
  { const p = location.pathname.split('/').pop(); if (gon && (inAdmin ? p === 'hoi-dap.html' : (p === 'ho-so-cua-toi.html' || p === 'hoi-dap.html'))) { location.replace(base + 'index.html'); await new Promise(() => {}); } }
  const r = document.documentElement.style;
  r.setProperty('--c', CONFIG.mauChinh); r.setProperty('--p', CONFIG.mauPhu);
  const me = await auth.me();
  const here = location.pathname.split('/').pop() || 'index.html';
  if (need && !me) { location.replace(base + 'dang-nhap.html?next=' + encodeURIComponent((inAdmin ? 'admin/' : '') + here + location.search)); await new Promise(() => {}); }
  const denied = need === 'admin' && me && me.vai_tro !== 'quan_tri';
  const navL = (inAdmin ? NAV_A : NAV_C).filter(([h]) => !(gon && (h === 'hoi-dap.html' || (!inAdmin && h === 'ho-so-cua-toi.html'))));
  const nav = (!inAdmin && CONFIG.webShop ? `<a href="${esc(CONFIG.webShop)}">← Về trang shop</a>` : '') + navL.map(([h, t]) => `<a href="${h}" class="${h === here ? 'on' : ''}">${t}</a>`).join('')
    + (inAdmin ? `<a href="../index.html">Xem web ứng viên</a>` : (me?.vai_tro === 'quan_tri' ? `<a href="admin/index.html">Quản trị</a>` : ''))
    + (me ? `<a href="#" id="out">Đăng xuất (${esc(me.ho_ten || me.email)})</a>` : (gon ? '' : `<a href="${base}dang-nhap.html">Đăng nhập</a>`));
  const logo = CONFIG.logo ? `<img src="${base}${esc(CONFIG.logo)}" alt="">` : esc(CONFIG.chuVietTat);
  const h = document.createElement('header'); h.className = 'top';
  h.innerHTML = `<div class="bar"><a class="brand" href="${base}index.html"><span class="logo">${logo}</span>${esc(CONFIG.tenCongTy)} <small style="font-weight:400;opacity:.8">${inAdmin ? 'Quản trị' : 'Tuyển dụng'}</small></a><button class="menu-btn" aria-label="Mở menu" aria-expanded="false">☰</button><nav class="nav" aria-label="Menu chính">${nav}</nav></div>`;
  document.body.prepend(h);
  if (demo) { const b = document.createElement('div'); b.className = 'demo-bar'; b.textContent = 'Chế độ Demo: dữ liệu chỉ lưu trên trình duyệt này'; document.body.prepend(b); }
  const mb = $('.menu-btn', h); mb.onclick = () => { const o = $('nav', h).classList.toggle('open'); mb.setAttribute('aria-expanded', o); };
  $('#out', h)?.addEventListener('click', async (e) => { e.preventDefault(); await auth.signOut(); location.href = base + 'index.html'; });
  const f = document.createElement('footer'); f.className = 'ftr';
  f.innerHTML = `<div class="bar" style="display:block"><b>${esc(CONFIG.tenCongTy)}</b> · Hotline <a href="tel:${esc(CONFIG.hotline.replace(/\s/g, ''))}">${esc(CONFIG.hotline)}</a><br>${CONFIG.diaChi.map(esc).join(' · ')}${gon && !inAdmin ? ` · <a href="${base}dang-nhap.html" style="font-size:.8em;opacity:.7">Quản trị</a>` : ''}</div>`;
  document.body.append(f);
  if (!document.title.includes('|')) document.title += ' | ' + CONFIG.tenCongTy;
  if (denied) { $('main').innerHTML = '<div class="card"><h1>Không có quyền</h1><p>Tài khoản của bạn không phải quản trị viên.</p><a class="btn" href="../index.html">Về trang chủ</a></div>'; await new Promise(() => {}); }
  return me;
}

export function errs(form, map) { // map: {tên ô: thông báo lỗi hoặc ''}
  let bad = 0;
  $$('.err', form).forEach(e => e.remove()); $$('.in-err', form).forEach(e => e.classList.remove('in-err'));
  for (const [n, m] of Object.entries(map)) if (m) {
    bad++; const el = form.elements[n]; el.classList.add('in-err'); el.setAttribute('aria-invalid', 'true');
    const s = document.createElement('small'); s.className = 'err'; s.textContent = m; s.setAttribute('role', 'alert');
    (el.type === 'checkbox' ? el.closest('label') : el).after(s);
  }
  if (bad) form.querySelector('.in-err')?.focus(); return bad;
}

// Khung chat dùng cho ứng viên và quản trị (bảng tin_nhan).
export async function chatBox(el, hsId, me, admin) {
  el.innerHTML = `<div class="chat"><div class="msgs" aria-live="polite"></div><form><input name="t" maxlength="1000" placeholder="Nhập tin nhắn..." aria-label="Tin nhắn" autocomplete="off"><button class="btn">Gửi</button></form></div>`;
  const box = $('.msgs', el), form = $('form', el);
  const load = async () => {
    if (!el.isConnected) return;
    const ms = await db.list('tin_nhan', { eq: { ho_so_id: hsId }, order: 'tao_luc' });
    const atEnd = box.scrollTop + box.clientHeight >= box.scrollHeight - 30;
    box.innerHTML = ms.length ? ms.map(m => `<div class="m ${m.la_quan_tri === admin ? 'me' : ''}"><small>${m.la_quan_tri ? 'Nhà tuyển dụng' : 'Ứng viên'} · ${fmt(m.tao_luc)}</small>${esc(m.noi_dung)}</div>`).join('') : '<p class="muted">Chưa có tin nhắn.</p>';
    if (atEnd || ms.length < 2) box.scrollTop = box.scrollHeight;
  };
  form.onsubmit = async (e) => {
    e.preventDefault(); const t = form.t.value.trim();
    if (!t) return toast('Hãy nhập nội dung tin nhắn.', 1);
    if (t.length > 1000) return toast('Tin nhắn tối đa 1000 ký tự.', 1);
    try { await db.insert('tin_nhan', { ho_so_id: hsId, nguoi_gui_id: me.id, la_quan_tri: admin, noi_dung: t }); form.t.value = ''; await load(); } catch (x) { toast(x.message, 1); }
  };
  el._load = load; if (!el._sub) { el._sub = 1; db.subscribe(['tin_nhan'], () => el._load()); }
  await load();
}
