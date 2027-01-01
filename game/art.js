// Hình vẽ nét mực đã dựng sẵn trong img/. Gốc tọa độ là giữa hai bàn chân, người cao khoảng 100.
{
const INK = '#14111d', RC = ['#c3cabd', '#5fb4e6', '#bd8cf0', '#ffc53d'];
const cache = {}, P = d => cache[d] || (cache[d] = new Path2D(d));
function f(c, d, fill, w = 2.2, st = INK) { const p = P(d); if (fill) { c.fillStyle = fill; c.fill(p); } if (w) { c.lineWidth = w; c.strokeStyle = st; c.lineJoin = c.lineCap = 'round'; c.stroke(p); } }
/* nạp ảnh: chưa có thì trả về null, tải xong thì báo để vẽ lại */
const store = {}, api = { ready: null };
const bags = {}; // trang phục: bốn vũ khí của một bộ gói chung một file
const from = (n, i, q) => { if (n[0] !== 'h' || n[1] !== '_') { i.src = `img/${n}.webp${q}`; return; } const b = n.replace(/_w\d$/, ''); (bags[b] ||= fetch(`img/${b}.json${q}`).then(r => r.json())).then(o => { i.src = 'data:image/webp;base64,' + o[n]; }).catch(() => { delete bags[b]; i.onerror(); }); };
function get(n) {
  const s = store[n] || (store[n] = { img: new Image(), ok: false, wait: [], tries: 0 });
  if (!s.go) { s.go = true; const i = s.img; i.onload = () => { const go = () => { if (s.ok) return; s.ok = true; s.wait.splice(0).forEach(k => k(i)); api.ready?.(n); }; i.decode ? i.decode().then(go, go) : go(); }; i.onerror = () => { if (++s.tries > 3) s.hong = true; else setTimeout(() => from(n, i, `?r=${s.tries}`), 900 * s.tries); }; from(n, i, ''); }
  return s.ok ? s.img : null;
}
const when = (n, k) => { const i = get(n); i ? k(i) : store[n].wait.push(k); };
// chờ một nhóm ảnh tải và giải nén xong
const load = (a, step) => { let k = 0; return Promise.all(a.map(n => new Promise(y => when(n, () => { step?.(++k / a.length); y(); })))); };
const HS = ['kiem', 'van'], KS = ['', 'lien', 'loan', 'da', 'ho', 'long', 'dien', 'truc', 'nguyet'], MS = ['truong', 'hoan', 'le', 'te', 'am', 'huong', 'lenh', 'chung', 'mong', 'tinh', 'hac', 'lyhn', 'huyen', 'ham', 'yen', 'luc', 'nguyet', 'tu', 'mai', 'linh', 'lang', 'phai', 'lac', 'ngoc', 'nguy', 'daidien', 'ngan', 'bach', 'hanly'];
const FS = ['tac', 'soi', 'tuyet', 'sat', 'thi', 'ma', 'cua', 'tien', 'vkl', 'cgv', 'trung', 'xa', 'ky', 'phap', 'thiem', 'dxa', 'thach', 'tst', 'ala', 'yeu', 'bp'], BO = ['loi', 'su', 'mth', 'ttg', 'chu', 'dtt'], PS = ['nghi', 'diep', 'tam', 'hat', 'ho', 'quy'];
const THATM = new Set('truong hoan le te am huong lenh chung mong tinh hac lyhn huyen ham yen luc nguyet tu mai linh lang phai lac ngoc nguy daidien ngan bach'.split(' ')); // đồng hành đã có ảnh thật, do ve/that/dong-hanh.py ghi
const PORT = [...HS, ...MS.slice(0, 28)];
const wx = (id, w) => w > 0 || (w === 0 && id === 'van') ? '_w' + w : ''; // hình cầm vũ khí nào; bản gốc: nam cầm kiếm, nữ cầm châm
const big = (id, skin, w) => HS.includes(id) ? 'h_' + id + (skin ? '_' + skin : '') + wx(id, w) : 'm_' + id;
function unit(c, id, t, o = {}) {
  const s = o.swing ? 1 : 0, h = HS.indexOf(id), m = MS.indexOf(id), b = BO.indexOf(id), k = FS.indexOf(id); let n, i, cols, w, ht = 0;
  if (o.big) { const g = get(big(id, o.skin, o.w)) || get(big(id, o.skin)); if (g) { const y = Math.sin(t * 2.4) * .008; c.save(); c.scale(1 - y, 1 + y); c.drawImage(g, -50, -117, 130, 130); c.restore(); } return !!g; }
  if (h >= 0) { const x = wx(id, o.w), ok = x && get('heroes' + x); [n, i, cols, w] = ['heroes' + (ok ? x : ''), ((ok && o.w === 0 ? 0 : h * 9) + Math.max(0, KS.indexOf(o.skin || ''))) * 2 + s, 6, 220]; }
  else if (m >= 0) [n, i, cols, w] = ['mates', m * 2 + s, 6, 200];
  else if (b >= 0) [n, i, cols, w] = ['boss', b * 2 + s, 5, 300];
  else [n, i, cols, w, ht] = ['foes', k * 2 + s, 8, 180, 222];
  const g = get(n); if (!g) return false;
  const x = i % cols * w, y = (i / cols | 0) * (ht || w);
  ht ? c.drawImage(g, x, y, w, ht, -49.4, -117, 98.8, 121.6) : c.drawImage(g, x, y, w, w, -50, -117, 130, 130);
  return true;
}
function pet(c, id, mut) { const g = get('pets'), i = PS.indexOf(id) * 2 + (mut ? 1 : 0); if (g) c.drawImage(g, i % 4 * 480, (i >> 2) * 420, 480, 420, -43, -72, 86.4, 75.6); }
function deco(c, n, i) { const g = get('deco'), k = n * 3 + i; if (g) c.drawImage(g, k % 9 * 256, (k / 9 | 0) * 296, 256, 296, -56, -117, 112, 129.5); }
function ground(c, n, S) { const g = get('g' + n); if (g) c.drawImage(g, 0, 0, S, S); else { c.fillStyle = ['#5d7a6a', '#6a3a42', '#56649a', '#b4c4d8', '#6f8c68', '#c0a672', '#9a724c', '#54729a', '#d3c093', '#8a9c55'][n]; c.fillRect(0, 0, S, S); } }
// màn rộng hơn tranh: nối tiếp bằng chính tranh lật gương hai bên, tối dần ra mép
function trai(c, g, x, y, w, h, W, H, tr, ph) {
  c.drawImage(g, x, y, w, h); if (tr !== undefined) { if (x <= tr + 1 && x + w >= ph - 1) return; c.save(); c.translate(tr, 0); trai(c, g, x - tr, y, w, h, ph - tr, H); return c.restore(); } if (x <= 1 && x + w >= W - 1) return;
  for (let i = 1; x - w * (i - 1) > 0 || x + w * i < W; i++) for (const q of [-i, i]) { const X = x + w * q; if (X > W || X + w < 0) continue; if (i % 2) { c.save(); c.translate(X + w, y); c.scale(-1, 1); c.drawImage(g, 0, 0, w, h); c.restore(); } else c.drawImage(g, X, y, w, h); }
  for (const d of [-1, 1]) { const a = d < 0 ? x : x + w, b = d < 0 ? 0 : W, G = c.createLinearGradient(a, 0, b, 0); G.addColorStop(0, '#05090c00'); G.addColorStop(1, '#05090cc8'); c.fillStyle = G; c.fillRect(Math.min(a, b), 0, Math.abs(a - b), H); }
}
// đường chân của nhân vật trong tranh nằm ở 77% chiều cao, đặt trùng với foot * H
// màn rộng có tranh Sảnh riêng: chân người đặt vào giữa vòng trận trên sân, phần sân dưới cùng kéo dài tới mép màn
function rong(c, W, H, foot) {
  const g = get('bgrong'); if (!g) return false; const h = Math.max(H * 1.1, W * .5625), w = h * 16 / 9, x = (W - w) / 2, y = Math.min(0, H * foot - h * .86), n = y + h * .8;
  c.drawImage(g, 0, 0, 1920, 864, x, y, w, h * .8); c.drawImage(g, 0, 864, 1920, 216, x, n - 1, w, Math.max(h * .2, H - n) + 2); return { s: h / 1080, x, y };
}
function scene(c, n, W, H, foot) {
  if (n === 's' && W > H * .9) { const r = rong(c, W, H, foot); if (r) return r; if (!store.bgrong?.hong) return false; }
  const g = get('bg' + n); if (!g) { c.fillStyle = '#1b1830'; c.fillRect(0, 0, W, H); return false; }
  const s = Math.max(Math.min(W / 390, H / 507), H / 760), y = Math.min(0, Math.max(H - 760 * s, H * foot - 585 * s)), x = (W - 390 * s) / 2; trai(c, g, x, y, 390 * s, 760 * s, W, H); return { s, x, y };
}
const fit = (cv, S) => { cv.width = cv.height = S; const c = cv.getContext('2d'); c.imageSmoothingQuality = 'high'; return c; };
const petPic = (cv, id, mut) => { const c = fit(cv, 170), i = PS.indexOf(id) * 2 + (mut ? 1 : 0); when('pets', g => c.drawImage(g, i % 4 * 480, (i >> 2) * 420, 480, 420, 0, 12, 170, 149)); };
const full = (cv, id, skin, w) => { const c = fit(cv, 220); when(big(id, skin, w), g => c.drawImage(g, 0, 0, 620, 620, -5, 0, 222, 222)); };
const portrait = (cv, id) => { const c = fit(cv, 150), i = PORT.indexOf(id); if (i >= 0) when('ports', g => c.drawImage(g, i % 6 * 150, (i / 6 | 0) * 150, 150, 150, 0, 0, 150, 150)); };
function herb(c, i, x, y, s) { const g = api.bit?.vuon || get('vuon'); if (g) c.drawImage(g, i % 5 * 180, (i / 5 | 0) * 191, 180, 191, x, y, s, s * 127 / 120); }
const SH = { b: ['wb', 8, 128, 148, 64, 74, 32, 62], m: ['wm', 4, 304, 298, 190, 186, 95, 168], p: ['wp', 4, 354, 168, 236, 112, 118, 56], poi: ['poi', 4, 320, 272, 80, 68, 40, 56] }; // ảnh, số cột, ô gốc, cỡ vẽ, gốc chân
function land(c, k, i) { const [n, m, w, h, W, H, x, y] = SH[k], g = get(n); if (g) c.drawImage(g, i % m * w, (i / m | 0) * h, w, h, -x, -y, W, H); return !!g; }
function meet(c, i, x, y, w) { const g = get('meet'); if (g) c.drawImage(g, i * 480, 0, 480, 416, x - w / 2, y - w * .77, w, w * 208 / 240); }
function item(c, row, r, x, y, s) { const g = get('items'); if (g) c.drawImage(g, r * 120, row * 120, 120, 120, x, y, s, s); }
const dau = () => ['mates', 'pets', 'ruong', 'ports', 'vuon', 'meet', 'card', 'poi', 'mon'].forEach(get); // ảnh dùng chung: main.js gọi khi đã chọn người và hệ, người mới chỉ tải hai nhân vật đang hiện
/* ảnh nhân vật cỡ lớn, chưa tải xong thì null */
const bigImg = (id, skin, w) => get(big(id, skin, w)) || get(big(id, skin));
window.Ve = Object.assign(api, { dau, that: THATM, bigImg, pet, petPic, unit, scene, trai, ground, deco, full, portrait, item, herb, meet, land, get, when, load, has: n => !!store[n]?.ok, hong: n => !!store[n]?.hong, RC, f, INK });
}
