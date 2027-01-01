/* doi-hinh.js: màn Đội vẽ như một bức tranh chung. Hàng trước ba người lớn, hàng sau đứng cao hơn trong sương, chân tan vào sương.
   Chỗ đứng tính từ khoảng trống thật (Ve.san.o). Ve.doi.cho(): chỗ từng người và chỗ đặt tên; nen(): nền; ve(): người; mat(): ảnh nửa người cho bảng chọn. */
{
const V = window.Ve, NEN = '#0a1217', BONG = ['ngoc', 'mong', 'lang', 'te', 'linh', 'luc'], X = [.5, .17, .83, .5, .225, .775];
const ten = l => (V.that.has(l) ? 'c_' : 'm_') + l, mk = (w, h, f) => { const a = document.createElement('canvas'); a.width = Math.max(1, Math.round(w)); a.height = Math.max(1, Math.round(h)); f(a.getContext('2d'), a.width, a.height); return a; };
const cho = () => {
  const { W, H, T, B } = V.san.o, thap = H < 730, tren = thap ? 24 : 44, duoi = thap ? 26 : 50, // máy thấp: chỉ ghi tên, nhường chỗ cho người
     h = Math.max(120, B - T - tren - duoi), F = Math.min(h * .68 / .76, W * 1.06), thay = F * .76, y1 = B - duoi - thay, nang = Math.min(y1 - T - tren, F * .42), y2 = y1 - nang;
  return X.map((x, i) => { const sau = i > 2, k = sau ? .88 : i ? .97 : 1.03, top = (sau ? y2 : y1) + (i % 3 ? sau ? thap ? 14 : 22 : F * .035 : 0); return { x, sau, F: F * k, top, cao: sau ? nang : thay, ten: sau ? top - (thap ? 21 : 40) : B - duoi + 4 }; });
};
/* người: dịu màu một chút cho sáu người cùng một ánh sáng, chân tan vào sương; hàng sau ngả màu sương */
const kho = new Map(), nguoi = (look, F, sau, D) => {
  const p = V.hinh.pic(ten(look)); if (!p) return null; const key = [look, F | 0, +sau, D].join(); let a = kho.get(key); if (a) return a;
  const im = p.i, h = Math.min(im.height, F * D), w = h * im.width / im.height;
  a = mk(w, h, (g, w, h) => {
    g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, w, h); g.globalCompositeOperation = 'source-atop'; g.fillStyle = sau ? '#5a6d7840' : '#3c4c5418'; g.fillRect(0, 0, w, h);
    let G = g.createLinearGradient(0, 0, w, 0); G.addColorStop(0, '#0a141c66'); G.addColorStop(.45, '#0a141c00'); G.addColorStop(1, '#ffe6bc1c'); g.fillStyle = G; g.fillRect(0, 0, w, h); // sáng từ bên phải
    G = g.createLinearGradient(0, h * .3, 0, h * .76); G.addColorStop(0, NEN + '00'); G.addColorStop(1, NEN + (sau ? '90' : '60')); g.fillStyle = G; g.fillRect(0, 0, w, h);
    g.globalCompositeOperation = 'destination-in'; G = g.createLinearGradient(0, h * (sau ? .5 : .6), 0, h * .78); G.addColorStop(0, '#000'); G.addColorStop(1, '#0000'); g.fillStyle = G; g.fillRect(0, 0, w, h);
  });
  if (kho.size > 20) kho.delete(kho.keys().next().value); kho.set(key, a); return a;
};
/* chỗ trống: bóng người bằng sương. Chỗ khóa: bóng tối hơn */
const bong = (i, F, khoa) => {
  const p = V.hinh.pic(ten(BONG[i])); if (!p) return null; const key = ['b', i, F | 0, +khoa].join(); let a = kho.get(key); if (a) return a; const im = p.i, h = F, w = h * im.width / im.height;
  a = mk(w, h, (g, w, h) => { g.filter = 'blur(2px)'; g.drawImage(im, 0, 0, w, h); g.filter = 'none'; g.globalCompositeOperation = 'source-in'; const G = g.createLinearGradient(0, 0, 0, h * .72); if (khoa) { G.addColorStop(0, '#0d1820b8'); G.addColorStop(1, '#0d182000'); } else { G.addColorStop(0, '#a9d9cd70'); G.addColorStop(1, '#a9d9cd00'); } g.fillStyle = G; g.fillRect(0, 0, w, h); });
  kho.set(key, a); return a;
};
let sg = null; const suong = () => sg ||= mk(256, 64, g => { g.scale(1, .25); const G = g.createRadialGradient(128, 128, 0, 128, 128, 128); G.addColorStop(0, '#a8bac2'); G.addColorStop(.5, '#a8bac266'); G.addColorStop(1, '#a8bac200'); g.fillStyle = G; g.fillRect(0, 0, 256, 256); });
const nen = (g, W, H) => { // núi trong sương, tối dần xuống chỗ đặt tên và nút
  const im = V.get('bgh'); if (!im) return false; const B = V.san.o.B, s = Math.max(W / im.width, H / im.height) * 1.02; g.fillStyle = NEN; g.fillRect(0, 0, W, H); g.globalAlpha = 1; g.drawImage(im, (W - im.width * s) / 2, 0, im.width * s, im.height * s); g.globalAlpha = 1;
  const G = g.createLinearGradient(0, 0, 0, H), b = B / H; for (const [q, c] of [[0, '90'], [.16, '20'], [.36, '00'], [b * .66, '30'], [b * .92, 'e8'], [1, 'ff']]) G.addColorStop(Math.min(1, q), NEN + c); g.fillStyle = G; g.fillRect(0, 0, W, H); return true;
};
/* o: [{ look, col }] theo ô, null là trống, undefined là khóa */
let hien = {}; const ve = (c, t, o, W, D) => {
  const P = cho(), dat = (a, w, h, x, y, al) => { c.globalAlpha = al; c.drawImage(a, x - w / 2, y, w, h); };
  for (const i of [4, 5, 3, 1, 2, 0]) {
    const p = P[i], m = o[i], x = W * p.x; if (i === 1) dat(suong(), W * 1.5, p.F * .34, W * (.5 + .05 * Math.sin(t * .11)), p.top - p.F * .02, .13); // dải sương ngăn hai hàng
    const a = m ? nguoi(m.look, p.F, p.sau, D) : bong(i, p.F, m === undefined); if (!a) continue; const w = p.F * a.width / a.height, k = m ? m.look + i : 'b' + i, q = hien[i]?.k === k ? hien[i] : hien[i] = { k, a: 0 }; q.a = t ? Math.min(1, q.a + .07) : 1;
    if (m) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = .16 * q.a; c.drawImage(V.hinh.glow(m.col), x - p.F * .3, p.top - p.F * .1, p.F * .6, p.F * .6); c.globalCompositeOperation = 'source-over'; }
    const u = m ? 1 + Math.sin(t * 1.3 + i * 1.7) * .003 : 1; dat(a, w, p.F * u, x, p.top + p.F * (1 - u) * .76, q.a);
  }
  const f = P[0]; for (let i = 0; i < 3; i++) dat(suong(), W * 1.1, f.F * .26, W * (.2 + i * .3 + .06 * Math.sin(t * .13 + i * 2)), f.top + f.F * .58, .07); c.globalAlpha = 1;
};
const mat = (c, col) => `<span class="mat10" style="--c:${col};background-image:url(img/${ten(c.look)}.webp)"></span>`;
V.doi = { cho, nen, ve, mat };
}
