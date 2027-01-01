/* ba phòng trong động phủ: vườn thuốc (sáu luống đất thật), lò rèn, phòng luyện đan. Chỉ vẽ; luật ở logic.js, nút ở main.js */
(() => {
const V = window.Ve, T = Math.PI * 2, im = {}, bag = {};
const pic = n => { const s = im[n]; if (s) return s.ok ? s.i : null; const i = new Image(), o = im[n] = { i, ok: 0 }; i.onload = () => { o.ok = 1; }; i.onerror = () => { setTimeout(() => { delete im[n]; }, 5000); }; i.src = `img/${n}.webp`; return null; };
const mk = (k, w, h, f) => { if (bag[k]) return bag[k]; const a = document.createElement('canvas'); a.width = w; a.height = h; f(a.getContext('2d')); return bag[k] = a; };
const glow = col => mk('g' + col, 128, 128, g => { const G = g.createRadialGradient(64, 64, 0, 64, 64, 64); G.addColorStop(0, col); G.addColorStop(.35, col + '88'); G.addColorStop(1, col + '00'); g.fillStyle = G; g.fillRect(0, 0, 128, 128); });
const spark = col => mk('s' + col, 32, 32, g => { const G = g.createRadialGradient(16, 16, 0, 16, 16, 16); G.addColorStop(0, '#fff'); G.addColorStop(.22, col); G.addColorStop(1, col + '00'); g.fillStyle = G; g.fillRect(0, 0, 32, 32); });
const lua = (t, i) => .72 + .16 * Math.sin(t * 7.3 + i * 2.1) + .12 * Math.sin(t * 12.7 + i * 4.7);
// chỗ sáu luống đất: phần của bề ngang, chiều cao; cỡ. Hàng xa nhỏ hơn
const LUONG = [[.31, .31, .84], [.69, .31, .84], [.28, .46, .93], [.72, .46, .93], [.25, .62, 1.02], [.75, .62, 1.02]];
let hat = [], viec = null, gieo = {}; // hạt sáng đang bay; việc đang diễn: gieo, tưới, hái, rèn, luyện
const bay = (x, y, n, col, luc, roi = 260) => { for (let i = 0; i < n; i++) { const a = Math.random() * T, v = luc * (.35 + Math.random() * .65); hat.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - luc * .55, t: .5 + Math.random() * .6, d: 1.1, col, s: 3 + Math.random() * 5, g: roi }); } };
/* o: { loai, st(): dữ liệu để vẽ, calm } */
function play(cv, o) {
  const c = cv.getContext('2d'), D = Math.min(3, devicePixelRatio || 1); let last = 0, t = Math.random() * 9, hien = 0; hat = []; viec = null; gieo = {};
  const loop = now => {
    if (!cv.isConnected) return; requestAnimationFrame(loop);
    const dt = Math.min(.05, (now - (last || now)) / 1000); last = now; if (!o.calm) t += dt;
    const W = cv.clientWidth, H = cv.clientHeight; if (!W) return; if (cv.width !== Math.round(W * D) || cv.height !== Math.round(H * D)) { cv.width = Math.round(W * D); cv.height = Math.round(H * D); }
    c.setTransform(D, 0, 0, D, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.fillStyle = '#070b0e'; c.fillRect(0, 0, W, H); c.imageSmoothingQuality = 'high';
    const put = (s, x, y, w, h, al = 1) => { if (al > .004 && s) { c.globalAlpha = Math.min(1, al); c.drawImage(s, x - w / 2, y - h / 2, w, h); } }, add = f => { c.globalCompositeOperation = 'lighter'; f(); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; };
    const bg = pic('ph_' + o.loai), q = o.st(); let B = { s: 1, x: 0, y: 0 };
    if (bg) { hien = Math.min(1, hien + dt * 5); const s = Math.max(W / bg.width, H / bg.height); B = { s, x: (W - bg.width * s) / 2, y: (H - bg.height * s) * (o.neo ?? .5) }; c.globalAlpha = hien; c.drawImage(bg, B.x, B.y, bg.width * s, bg.height * s); c.globalAlpha = 1; }
    if (viec) { viec.t += dt; if (viec.t >= viec.d) { const v = viec; viec = null; v.xong?.(); } } for (const i in gieo) if ((gieo[i].t += dt) >= gieo[i].d) delete gieo[i];
    ({ vuon, ren, dan })[o.loai]({ c, W, H, t, dt, put, add, q, B });
    add(() => { for (const p of hat) { p.t -= dt; p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; put(spark(p.col), p.x, p.y, p.s, p.s, p.t / p.d * 1.6); } }); hat = hat.filter(p => p.t > 0);
    const G = c.createLinearGradient(0, 0, 0, H); G.addColorStop(0, '#04070bd8'); G.addColorStop(.17, '#04070b00'); G.addColorStop(.7, '#04070b00'); G.addColorStop(.86, '#04070bd0'); G.addColorStop(1, '#04070bf5'); c.fillStyle = G; c.fillRect(0, 0, W, H);
  };
  requestAnimationFrame(loop);
}
const chu = (c, s, x, y, z, col, w = 600) => { c.font = `${w} ${z}px 'Be Vietnam Pro',sans-serif`; c.textAlign = 'center'; c.lineWidth = 3.5; c.lineJoin = 'round'; c.strokeStyle = '#05080bcc'; c.strokeText(s, x, y); c.fillStyle = col; c.fillText(s, x, y); };
const KHOA = new Path2D('M7 11V8a5 5 0 0 1 10 0v3M5.500 11h13v9h-13z');
/* vườn: q.o = sáu ô { khoa, k, tuoi, nam, phan, hai } ; q.chon */
function vuon({ c, W, H, t, put, add, q }) {
  const nhan = [];
  add(() => { put(glow('#a9cfe6'), W * .5, H * .1, W * .9, H * .5, .1 + .03 * Math.sin(t * .5)); });
  LUONG.forEach(([fx, fy, k], i) => {
    const o = q.o[i], x = W * fx, y = H * fy, w = Math.min(W * .4, H * .212) * k, d = pic('ph_luong'), h = d ? w * d.height / d.width : w * .5, me = q.chon === i && !o.khoa;
    c.globalAlpha = o.khoa ? .38 : 1; if (d) c.drawImage(d, x - w / 2, y - h / 2, w, h); c.globalAlpha = 1;
    if (me) { c.save(); c.translate(x, y + w * .05); c.scale(1, .42); add(() => { put(glow('#e9cf8a'), 0, 0, w * 1.1, w * 1.1, .3 + .06 * Math.sin(t * 3)); c.globalAlpha = .85; c.strokeStyle = '#ffe3a0'; c.lineWidth = 2.2; c.setLineDash([w * .22, w * .09]); c.lineDashOffset = -t * 14; c.beginPath(); c.arc(0, 0, w * .46, 0, T); c.stroke(); c.setLineDash([]); }); c.restore(); }
    if (o.khoa) { c.save(); c.translate(x - 12, y - 24); c.strokeStyle = '#cfd8dc'; c.lineWidth = 1.7; c.stroke(KHOA); c.restore(); chu(c, o.khoa, x, y + 17, 12, '#c4cfd4', 500); return; }
    const v = viec?.i === i ? viec : gieo[i] || null, u = v ? v.t / v.d : 0;
    if (o.k) {
      const p = pic(`cay_${o.k}${o.tuoi}`), lon = [.62, .84, 1.04, 1.12][o.gia], cao = w * .7 * lon, moc = v?.k === 'gieo' ? Math.max(0, (u - .45) / .55) : v?.k === 'tuoi' && u > .55 ? 1 + Math.sin((u - .55) / .45 * Math.PI) * .13 : 1, len = v?.k === 'hai' ? u : 0;
      if (o.gia > 1) add(() => put(glow(o.gia > 2 ? '#ffc65a' : '#7fe0a0'), x, y - cao * .4, cao * 1.3, cao * 1.3, .2 + .07 * Math.sin(t * 2 + i)));
      if (p && moc > 0) { const pw = cao * p.width / p.height * moc, ph = cao * moc, n = 26, gio = Math.sin(t * 1.3 + i * 1.7) * .022 + Math.sin(t * 2.9 + i) * .008; c.globalAlpha = 1 - len; for (let j = 0; j < n; j++) { const f = 1 - j / n; c.drawImage(p, 0, j * p.height / n, p.width, p.height / n + 1, x - pw / 2 + gio * ph * f * f, y + h * .13 - ph + j * ph / n - len * H * .16, pw, ph / n + 1); } c.globalAlpha = 1; }
      if (o.gia > 1) add(() => { for (let j = 0; j < 4 + o.gia; j++) { const f = (t * .22 + j * .31 + i * .17) % 1; put(spark(o.gia > 2 ? '#ffd27a' : '#8fe8a8'), x + Math.sin(j * 2.4 + t) * w * .24, y - f * cao * 1.05, 5, 5, Math.sin(f * Math.PI) * .9); } });
      if (!v) { nhan.push(() => { const Y = y + w * .19 + 13; chu(c, o.hai ? 'Hái được' : o.con, x, Y, 12.5, o.hai ? '#ffd98a' : '#e4ebe6'); if (o.phan < 1) { c.fillStyle = '#05080b99'; c.fillRect(x - 26, Y + 6, 52, 3); c.fillStyle = o.hai ? '#ffc65a' : '#79cf97'; c.fillRect(x - 26, Y + 6, 52 * o.phan, 3); } }); }
    } else if (!v) { chu(c, '+', x, y + 9, 30, me ? '#ffe3a6' : '#e8e2c8b0', 300); }
    if (v?.k === 'gieo' && u < .5) { const f = u / .5; add(() => put(spark('#d8f0a0'), x, y - (1 - f * f) * w * .8, 13, 13, 1)); if (f > .93 && !v.no) { v.no = 1; bay(x, y, 14, '#c9a56a', 90, 340); } }
    if (v?.k === 'tuoi') { const b = pic('ph_binh'), f = Math.min(1, u / .3), ng = Math.min(1, Math.max(0, (u - .12) / .2)) * 1.9, X = x + w * .3, Y = y - w * .8; if (b) { c.save(); c.globalAlpha = u > .8 ? (1 - u) / .2 : f; c.translate(X, Y); c.rotate(-ng); c.drawImage(b, -21, -30, 42, 42 * b.height / b.width); c.restore(); } if (u > .34 && u < .6) { const g = (u - .34) / .26; add(() => { put(glow('#46f08a'), x + w * .04, Y + g * g * w * .72, 24, 34, .9); put(spark('#9affc0'), x + w * .04, Y + g * g * w * .72, 11, 15, 1); }); } if (u > .58 && !v.no) { v.no = 1; bay(x, y - 8, 22, '#6cf0a0', 120, 240); } }
    if (v?.k === 'hai' && !v.no) { v.no = 1; bay(x, y - w * .3, 26, '#ffd27a', 150, 120); }
  });
  nhan.forEach(f => f());
}
/* lò rèn: q = { vk, mau, mo, kiem: cây dài thì nằm chéo } */
function ren({ c, W, H, t, put, add, q, B }) {
  // cây vũ khí treo trước lò; lúc rèn thì hạ xuống mặt đe
  const bg = pic('ph_ren'), L = (a, b) => bg ? [B.x + a * bg.width * B.s, B.y + b * bg.height * B.s] : [W * a, H * b], [fx, fy] = L(.555, .495), [ex, ey] = L(.5, .59), u = viec ? viec.t / viec.d : 0, no = lua(t, 1), xg = viec ? Math.min(1, u / .14, (1 - u) / .12) : 0, k = xg * xg * (3 - 2 * xg);
  const x = W * .35 + (ex - W * .35) * k, y = H * .37 + (ey - H * .37) * k, z = Math.min(W * .56, H * .32);
  add(() => { put(glow('#ff7a30'), fx, fy, W * 1.2, W * .95, .22 * no + (viec ? .2 : 0)); put(glow('#ffb060'), fx, fy + W * .06, W * .4, W * .2, .35 * no); for (let i = 0; i < 14; i++) { const f = (t * (.12 + i % 4 * .04) + i * .377) % 1; put(spark('#ff9a4a'), W * (.2 + i * .37 % .6) + Math.sin(t + i) * 12, H * (.62 - f * .5), 2 + i % 3, 2 + i % 3, Math.sin(f * Math.PI) * .8); } put(glow(q.mau), x, y, z * 1.25, z * 1.25, q.mo ? .3 + .06 * Math.sin(t * 1.8) : .08); });
  const p = q.vk && pic(q.vk); if (p) { const s = z / Math.max(p.width, p.height), hh = Math.sin(t * 1.4) * 4, run = viec ? Math.sin(u * 60) * 2 * (1 - u) : 0; c.save(); c.translate(x + run, y + hh); if (!q.mo) c.filter = 'brightness(.16)'; c.drawImage(p, -p.width * s / 2, -p.height * s / 2, p.width * s, p.height * s); c.filter = 'none'; if (viec) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = .55 * Math.sin(u * Math.PI); c.drawImage(p, -p.width * s / 2, -p.height * s / 2, p.width * s, p.height * s); } c.restore(); }
  if (viec) { const n = Math.floor(u * 4); if (n !== viec.n && n < 4) { viec.n = n; viec.dap?.(n); bay(x + (n - 1.5) * 16, y + 8, 34, '#ffb45a', 230, 420); viec.sang = 1; } viec.sang = Math.max(0, (viec.sang || 0) - .06); add(() => put(glow('#ffd9a0'), x, y, z * 1.5, z * 1.5, viec ? viec.sang * .8 : 0)); }
}
/* phòng đan: q = { dan, mau }; miệng lò ở q.lo (phần của tranh) */
function dan({ c, W, H, t, put, add, q, B }) {
  const bg = pic('ph_dan'), L = ([a, b]) => bg ? [B.x + a * bg.width * B.s, B.y + b * bg.height * B.s] : [W / 2, H * .5], [mx, my] = L(q.mieng), [bx, by] = L(q.bung), u = viec ? viec.t / viec.d : 0, no = lua(t, 3) * (1 + (viec ? Math.sin(u * Math.PI) * 1.3 : 0));
  add(() => { put(glow('#ff7a30'), bx, by, W * .42, W * .3, .5 * no); put(glow('#ff7a30'), bx, H * .7, W * .9, H * .14, .16 * no); if (viec) for (let i = 0; i < 12; i++) { const f = (t * .9 + i / 12) % 1; put(spark('#ffb45a'), bx + Math.sin(i * 2.4) * W * .09 * (1 + f), by - f * H * .16, 5, 5, 1 - f); } });
  for (let i = 0; i < 9; i++) { const f = (t * (viec ? .2 : .09) + i / 9) % 1; put(glow('#c3d4cc'), mx + Math.sin(f * 5 + i * 1.7 + t * .3) * (5 + f * 30), my - f * H * .24, 30 + f * 96, 30 + f * 96, Math.sin(f * Math.PI) * (viec ? .17 : .1)); }
  const p = pic(q.dan); if (p) { const f = viec ? u < .62 ? 0 : (u - .62) / .38 : 1, e = 1 - (1 - f) ** 3, X = mx, Y = my - 10 - e * H * .125 + (viec ? 0 : Math.sin(t * 1.6) * 4), z = Math.min(76, W * .19) * (.35 + .65 * e); add(() => put(glow(q.mau), X, Y, z * 2.6, z * 2.6, (viec ? f : 1) * (.42 + .08 * Math.sin(t * 2)))); put(p, X, Y, z, z, viec ? f : 1); if (viec && u > .62 && !viec.no) { viec.no = 1; bay(mx, my, 40, q.mau, 210, 200); } }
}
const CO = 'cn0 cn1 cn2 cn3 lt0 lt1 lt2 lt3 ml0 ml1 ml2 ml3 tm0 tm1 tm2 tm3'; // vũ khí đã có ảnh lớn, phong.py tự ghi
V.phong = { play, LUONG, gieo(i) { gieo[i] = { k: 'gieo', d: .62, t: 0 }; }, vk: (s, w, g) => ` ${CO} `.includes(` ${s}${w} `) ? `ph_vk${s}${w}` : `ph_vk${s}${g}`, lam(k, d, o = {}) { if (viec) return false; viec = { k, d, t: 0, ...o }; return true; }, get ban() { return !!viec; } };
})();
