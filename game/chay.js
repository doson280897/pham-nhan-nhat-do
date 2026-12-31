/* chay.js: dáng di chuyển. Từ một hình đứng dựng ra 8 khung: người chạy đổi chân, thú chạy bốn chân, rắn uốn, hồn trôi, và lướt trên phi kiếm */
(() => { const V = window.Ve, N = 12, S = Math.sin, C = Math.cos;
const KIND = { soi: 4, tuyet: 4, ky: 4, cua: 6, cgv: 6, thiem: 4, thach: 4, xa: 's', trung: 's', loi: 's', vkl: 's', sat: 'f', bp: 'f' };
// s: {a, ox, oy}; kiểu: 2 người, 4 thú, 6 cua, 's' rắn, 'f' trôi, 'k' đứng trên kiếm
function frame(s, kind, n) {
  const w = s.a.width, h = s.a.height, p = n / N * 6.2832, m = Math.ceil(h * .2), a = document.createElement('canvas'); a.width = w + m * 2; a.height = h + 4; const g = a.getContext('2d'), st = 1;
  const row = (x0, x1, y0, y1, dx, dy) => { for (let y = y0; y < y1; y += st) { const e = Math.min(st, y1 - y); g.drawImage(s.a, x0, y, x1 - x0, e, x0 + m + dx(y), dy(y) + 1, x1 - x0, e + .6); } };
  if (kind === 's') { const q = Math.max(2, w / 40 | 0); for (let x = 0; x < w; x += q) { const u = x / w; g.drawImage(s.a, x, 0, q, h, x + m, 2 + S(p - u * 7) * h * .035 * (1.2 - u * .6), q + .8, h); } }
  else if (kind === 'f' || kind === 'k') { const L = kind === 'k' ? .13 : .07, T = kind === 'k' ? .15 : .1; row(0, w, 0, h, y => { const u = y / h, d = Math.max(0, u - .3) / .7; return h * (L * (1 - u) - T * d * d * (kind === 'k' ? 1 - .75 * Math.max(0, u - .86) / .14 : 1) + S(p - u * 6) * .018 * d); }, y => y); }
  else { const hip = h * (kind === 2 ? .66 : .56), A = h * (kind === 2 ? .15 : kind === 6 ? .05 : .12), mid = w * .5, L = kind === 2 ? .075 : 0, bob = Math.abs(S(p)) * h * (kind === 6 ? .008 : .016), len = h - hip;
    const leg = (x0, x1, f, dark) => { const sn = S(f), up = Math.max(0, C(f)) * (kind === 6 ? .1 : .24); if (dark) g.filter = 'brightness(.72)'; row(x0, x1, Math.floor(hip), h, y => A * sn * ((y - hip) / len) ** 1.25, y => hip + (y - hip) * (1 - up) - bob); g.filter = 'none'; };
    if (kind === 2) { g.globalAlpha = 1; g.filter = 'brightness(.5)'; row(w * .22, w * .78, Math.floor(hip), h - len * .28 | 0, y => -h * .05 * (y - hip) / len, y => y - bob); g.filter = 'none'; }
    leg(0, mid, p + 3.1416, kind === 2); leg(mid, w, p, false);
    row(0, w, 0, Math.ceil(hip), y => { const u = y / hip; return h * (L * (1 - u) + (kind === 2 ? S(p * 2 - u * 3) * .008 * u : 0)) + (kind === 4 ? 0 : 0); }, y => y - bob + (kind === 4 ? S(p) * h * .012 : 0)); }
  return { a, ox: s.ox + m, oy: s.oy + 1 };
}
/* bước chân: từ thắt lưng trở lên giữ y nguyên từng điểm ảnh, chỉ hai chân và vạt áo dịch đi. amp 0..1 là độ mạnh */
function step(s, u, amp) {
  const w = s.a.width, h = s.a.height, foot = Math.min(h, s.oy + h * .02), hip = foot * .56 | 0, len = foot - hip, m = Math.ceil(foot * .13), I = s.a.getContext('2d').getImageData(0, 0, w, h).data, W = w + m * 2;
  const a = document.createElement('canvas'); a.width = W; a.height = h; const g = a.getContext('2d'), O = g.createImageData(W, h), o = O.data, p = u * 6.2832, A = foot * .105 * amp, xl = s.ox - foot * .15, xr = s.ox + foot * .17;
  for (let y = 0; y < h; y++) { const v = Math.min(1.1, Math.max(0, (y - hip) / len)), e = v ** 1.35, sw = S(p * 2 - v * 3.4) * foot * .008 * v * amp - foot * .02 * v * (1 - v) * 4 * amp;
    for (let x = 0; x < W; x++) { let sx = x - m, sy = y; if (v > 0) { let k = 0; for (let i = 0; i < 3; i++) { k = Math.min(1, Math.max(0, (sx - xl) / (xr - xl))); sx = x - m - sw - e * A * (S(p) * k - S(p) * (1 - k)); }
        const up = .17 * amp * (Math.max(0, C(p)) * k + Math.max(0, -C(p)) * (1 - k)) * v; sy = hip + (y - hip) / (1 - up); }
      const x0 = Math.floor(sx), y0 = Math.floor(sy); if (x0 < 0 || y0 < 0 || x0 > w - 2 || y0 > h - 2) { if (v > 0 || x0 < 0 || x0 >= w) continue; }
      const fx = sx - x0, fy = sy - y0, i = (y * W + x) * 4; let r = 0, gg = 0, b = 0, al = 0;
      for (let j = 0; j < 4; j++) { const t = (j & 1 ? fx : 1 - fx) * (j & 2 ? fy : 1 - fy); if (!t) continue; const q = (Math.min(h - 1, y0 + (j >> 1)) * w + Math.min(w - 1, x0 + (j & 1))) * 4, z = I[q + 3] * t; r += I[q] * z; gg += I[q + 1] * z; b += I[q + 2] * z; al += z; }
      if (al > 0) { o[i] = r / al; o[i + 1] = gg / al; o[i + 2] = b / al; o[i + 3] = al; } } }
  g.putImageData(O, 0, 0); return { a, ox: s.ox + m, oy: s.oy };
}
V.chay = { N, KIND, frame, step };
})();
