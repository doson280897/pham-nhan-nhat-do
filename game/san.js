/* san.js: một chỗ duy nhất đo khoảng trống thật của màn hình. Mọi màn lấy số ở đây, không tự đặt số riêng cho một máy.
   Đo: chiều cao thật (kể cả khi mở từ màn hình chính), tai thỏ, hàng đầu, thanh dưới. Đo lại khi xoay máy, khi thanh Safari hiện hay ẩn.
   Cho CSS: --cao cả màn, --tren từ đỉnh tới hết hàng đầu, --duoi từ đáy tới đỉnh thanh dưới (đã gồm phần an toàn), --hut phần iOS đo thiếu.
   Cho JS: Ve.san.o = { W, H, tren, duoi, h } và Ve.san.vat = khung các vật vẽ trong canvas, để soat.js dò chồng chéo. */
{
const V = window.Ve, $ = q => document.querySelector(q), app = $('#app'), goc = document.documentElement, S = V.san = { o: { W: 390, H: 760, tren: 70, duoi: 90, h: 600, T: 110, B: 560 }, vat: [], node: {}, doi: null };
const tham = document.createElement('i'); tham.style.cssText = 'position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px)'; document.body.append(tham);
const dat = (k, v) => { if (S[k] !== v) { S[k] = v; goc.style.setProperty(k, v); } };
// Mở từ màn hình chính, iOS báo chiều cao thiếu đúng phần tai thỏ trong khi trang vẫn phủ kín máy. Trang cao lên thì iOS lại báo đủ,
// nên không được suy ra từ số vừa bị chính mình làm đổi: chốt một lần cho mỗi bề ngang, chỉ đo lại khi xoay máy.
let chot = null; const cao = () => {
  const w = innerWidth, h = innerHeight; if (chot && chot.w === w) return chot.H;
  const tai = parseFloat(getComputedStyle(tham).paddingTop) || 0, d = screen.height - h; chot = null;
  if (navigator.standalone && w < h && tai > 0 && d > 0 && d <= tai + 2) { chot = { w, H: screen.height }; return chot.H; } return h; };
// cầu chì: hai số đo cứ thay nhau liên tục là đang tự kéo nhau thì đứng yên, tới khi có số đo thứ ba. Thanh Safari trượt thì số đi một chiều, không dính
let k1 = '', k2 = '', luc = 0, dem = 0; const qua = o => { const k = Object.values(o).join(), t = performance.now(); if (k === k1) return dem > 5; dem = k === k2 && t - luc < 150 ? dem + 1 : 0; k2 = k1; k1 = k; luc = t; return dem > 5; };
S.do = () => {
  const H = cao(), hut = H - innerHeight; dat('--cao', chot ? H + 'px' : '100%'); dat('--hut', hut + 'px');
  const a = app.getBoundingClientRect(), n = $('#nav'), hd = $('#app>header'); if (!a.height || app.classList.contains('bat')) return;
  const nr = n.getBoundingClientRect(), to = [...n.querySelectorAll('button')].reduce((m, b) => Math.min(m, b.getBoundingClientRect().top), nr.bottom);
  const o = { W: a.width, H: a.height, tren: Math.round(hd.getBoundingClientRect().bottom - a.top), duoi: Math.round(a.bottom - to) + 8 }; o.h = o.H - o.tren - o.duoi; // 8: huy hiệu đang mở phóng to lên trên
  const mot = (q, d, k) => { const e = $(q); return e ? Math.round(e.getBoundingClientRect()[k] - a.top) : d; }; o.T = mot('#panel>.sw', o.tren, 'bottom') + 2; o.B = mot('#panel>.low', mot('.t-ai #panel .go', o.H - o.duoi, 'top'), 'top') - 4; // T, B: khoảng trống của riêng mục đang mở
  const cu = S.o, khac = Object.keys(o).some(k => Math.abs(o[k] - cu[k]) > .5); if (khac && qua(o)) return; S.o = o; dat('--tren', o.tren + 'px'); dat('--duoi', o.duoi + 'px'); dat('--H', o.H + 'px'); dat('--h', o.h + 'px'); return khac;
};
/* các huy hiệu nổi trên cảnh: chia đều khoảng trống thật giữa mục nhỏ ở trên và hàng nút ở dưới; chật thì cùng nhỏ lại */
S.xep = () => {
  const N = [...document.querySelectorAll('#panel>.node,#panel>.duyen9')]; if (!N.length) { S.node = {}; return; }
  const { T, B } = S.o, pr = $('#panel').getBoundingClientRect(), lechP = pr.left - app.getBoundingClientRect().left, rongP = pr.width; // màn rộng thì bảng nút hẹp hơn màn và nằm giữa
  const L = N.map(e => ({ e, k: e.dataset.a.replace('up:', ''), x: parseFloat(e.style.left) / 100, y: +(e.dataset.y ||= parseFloat(e.style.top)), h: e.offsetHeight, i: (e.querySelector(':scope>i') || e).offsetHeight, duy: e.classList.contains('duyen9') })), tr = L[0].e.classList.contains('lg');
  const dat2 = (o, tam, z) => { o.e.style.scale = z < 1 ? z : ''; o.e.style.top = tam + 'px'; o.e.style.marginTop = o.duy ? '0' : -o.i / 2 + 'px'; o.e.style.transformOrigin = o.duy ? '50% 50%' : `50% ${o.i / 2}px`; S.node[o.k] = [lechP + o.x * rongP, tam]; };
  S.node = {};
  if (tr) { // so le hai bên: mỗi cái cách cái cùng bên hai nấc
    L.sort((p, q) => p.y - q.y); const h = Math.max(...L.map(o => o.h)), n = L.length, z = Math.min(1, (B - T) / (h + (n - 1) * (h + 10) / 2)), b = (B - T - h * z) / Math.max(1, n - 1); L.forEach((o, i) => dat2(o, T + b * i + (o.duy ? h * z / 2 : o.i * z / 2), z));
  } else {
    const cot = [L.filter(o => o.x < .5), L.filter(o => o.x >= .5)].map(c => c.sort((p, q) => p.y - q.y)), n = Math.max(...cot.map(c => c.length)), h = Math.max(...L.map(o => o.h)), z = Math.min(1, (B - T) / (n * (h + 6)));
    for (const c of cot) { const m = c.length, b = (B - T) / m; c.forEach((o, i) => dat2(o, T + b * i + (b - h * z) / 2 + o.i * z / 2, z)); }
  }
};
/* động phủ: năm vật rời, ba hàng. Khung gốc (x, y, rộng, cao) theo tranh 390 điểm; tỉ lệ và chỗ đứng tính từ khoảng trống thật, chữ đi liền dưới vật */
const DP = { ky: [48, 0, 96, 104], soul: [195, 210, 106, 192], 'up:dan': [78, 413, 108, 131], forge: [312, 421, 130, 123], phu: [68, 592, 102, 84], garden: [203, 557, 166, 98] };
S.dp = (ky = S.ky) => { S.ky = ky; // ky: Trận kỳ đã mở thì cắm giữa lò và đe
  const { W, H, tren, h } = S.o, f = Math.max(14, Math.min(22, W * .046, h * .036)), cl = Math.round(f * 1.5), R = [['soul'], ky ? ['up:dan', 'ky', 'forge'] : ['up:dan', 'forge'], ['phu', 'garden']], hg = R.map(r => Math.max(...r.map(k => DP[k][3]))), g0 = Math.max(6, h * .014);
  const s = Math.min((h - cl * 3 - g0 * 3) / hg.reduce((a, b) => a + b), (W - 52) / 268, ky ? (W - 28) / (DP['up:dan'][2] + DP.ky[2] + DP.forge[2]) : 9, 1.75), du = h - cl * 3 - s * hg.reduce((a, b) => a + b), g = du / 3, v = {}; let y = tren + g * .6;
  R.forEach((r, i) => { if (r.length > 2) { const e = (W - r.reduce((a, k) => a + DP[k][2] * s, 0)) / 4; let x = e; for (const k of r) { const [cx, oy, ow, oh] = DP[k], y0 = y + (hg[i] - oh) * s; v[k] = { s, x: x + (ow / 2 - cx) * s, y: y0 - oy * s, r: [x, y0, ow * s, oh * s], chu: y + hg[i] * s }; x += ow * s + e; } y += hg[i] * s + cl + g; return; } const w = r.map(k => DP[k][2] * s), e = r.length > 1 ? (W - w[0] - w[1]) / 3 : 0; let x = r.length > 1 ? e * (i ? .85 : .7) : (W - w[0]) / 2; r.forEach((k, j) => { const [cx, oy, ow, oh] = DP[k], x0 = r.length > 1 ? (j ? W - w[1] - x : x) : x, y0 = y + (hg[i] - oh) * s; v[k] = { s, x: x0 + w[j] / 2 - cx * s, y: y0 - oy * s, r: [x0, y0, w[j], oh * s], chu: y + hg[i] * s }; }); y += hg[i] * s + cl + g; });
  const de = v.soul.r[1] + v.soul.r[3], k = Math.max(W / 390, de / 400), n = { s: k, x: (W - 390 * k) / 2, y: Math.min(0, de - 400 * k) };
  S.vat = Object.keys(v).map(k => ({ n: k, r: v[k].r })); return { n, v, f, cl };
};
/* đội: hai hàng ba người, [x, y chân, cỡ] theo phần của màn; cỡ: bề cao một người */
S.doi6 = () => { const { W, H, T, B } = S.o, chu = 40, le = Math.min(16, H * .02), cao = Math.min(W * .34, (B - T - chu * 2 - le * 2) / 2), du = Math.max(0, B - T - 2 * (cao + chu + le)), s = T + cao + le + du * .45, f = B - chu - du * .1, k = cao / 108; return { k, p: [[.5, f / H, 1.04], [.175, (f - le) / H, 1], [.825, (f - le) / H, 1], [.5, s / H, .94], [.2, (s - le) / H, .9], [.8, (s - le) / H, .9]] }; };
/* chân linh thú đang xem và chỗ tên: giữa khoảng trống */
S.thu = () => { const { H, T, B } = S.o, y = T + (B - T - 50) * .8; return { y, k: Math.min(H * .0034, (y - T) / 92), f: y / H }; };
let cho = 0; const lai = () => { cho = 0; const k = S.do(); S.xep(); if (k && S.doi) S.doi(); }, hen = () => { cho ||= requestAnimationFrame(lai); };
/* mục vừa mở có chỗ trống khác thì dựng lại ngay trong MutationObserver, trước khi màn vẽ ra; chờ khung sau thì máy đuối sẽ thấy chữ đè nhau */ addEventListener('resize', hen); addEventListener('orientationchange', () => setTimeout(hen, 250)); window.visualViewport?.addEventListener('resize', hen); addEventListener('pageshow', hen);
new ResizeObserver(hen).observe(app); new MutationObserver(() => { if (S.do()) S.doi?.(); S.vat = app.classList.contains('t-dp') ? S.vat : []; S.xep(); }).observe($('#panel'), { childList: true }); document.fonts?.ready.then(hen);
S.do();
}
