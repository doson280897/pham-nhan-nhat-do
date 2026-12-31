// Ghép vũ khí vào tay người mặc trang phục. B = hàng của ảnh người (g: tâm lòng bàn tay, tay: [x,y,w,h] miếng ngón tay nằm ngay dưới ảnh), K = hàng vũ khí
// K: w,h ảnh; doc: ảnh dựng đứng; g: chỗ cầm; L: chiều dài khi đặt; a: hướng mũi (độ, 0 = sang phải, 90 = xuống đất); dat: chuôi chạm đất; kr, gs, tua
function ghep(im, B, vk, K) {
  if (!K) { const cv = document.createElement('canvas'); cv.width = B.w; cv.height = B.h; cv.getContext('2d').drawImage(im, 0, 0); return { im: cv, q: { ...B, sw: [...B.g, B.g[0], B.g[1] + 1], kr: 0, gs: 2 } }; }
  const k = K.L / (K.doc ? K.h : K.w), a = K.a * Math.PI / 180, r = a + (K.doc ? Math.PI / 2 : 0), cs = Math.cos(r), sn = Math.sin(r), g = K.dat ? [(B.h - 14 - B.g[1]) / k, K.g[1]] : K.g;
  const at = (x, y) => { x = (x - g[0]) * k; y = (y - g[1]) * k; return [B.g[0] + x * cs - y * sn, B.g[1] + x * sn + y * cs]; };
  const P = [at(0, 0), at(K.w, 0), at(0, K.h), at(K.w, K.h)], X = P.map(p => p[0]), Y = P.map(p => p[1]);
  const l = Math.ceil(Math.max(0, 6 - Math.min(...X))), t = Math.ceil(Math.max(0, 6 - Math.min(...Y))), w = l + Math.ceil(Math.max(B.w, Math.max(...X) + 6)), h = t + B.h;
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const c = cv.getContext('2d'); c.imageSmoothingQuality = 'high';
  c.drawImage(im, 0, 0, B.w, B.h, l, t, B.w, B.h);
  c.save(); c.translate(l + B.g[0], t + B.g[1]); c.rotate(r); c.scale(k, k); c.drawImage(vk, -g[0], -g[1], K.w, K.h); c.restore();
  const [x, y, m, n] = B.tay; c.drawImage(im, 0, B.h, m, n, l + x, t + y, m, n);
  const e = K.doc ? [at(g[0], K.h), at(g[0], 0)] : [at(0, g[1]), at(K.w, g[1])];
  const q = { ...B, w, h, bh: B.h, hy: B.hy + t, e: B.e.map((v, i) => v + (i % 2 ? t : l)), cx: B.cx + l, hx: B.hx + l, neck: B.neck + t, waist: B.waist + t, sw: [e[0][0] + l, e[0][1] + t, e[1][0] + l, e[1][1] + t], kr: K.kr, gs: K.gs };
  if (K.tua) { const [u, v] = [at(K.tua[0], g[1]), at(K.tua[1], g[1])]; q.ts = [u[0] + l, u[1] + t, K.tua[2], v[1] + t]; }
  return { im: cv, q };
}
// tên ảnh nv<người>s<trang phục>w<hệ> -> [ảnh người, ảnh vũ khí]; hệ chưa có vũ khí thì để tay không
const mat = n => { const m = /^nv(\d)s([a-z]+)(?:w(\d))?$/.exec(n); if (!m) return null; const b = `nv${m[1]}s${m[2]}`, k = `nvk${m[1]}w${m[3]}`; return B[b] && (!m[3] || K[k]) ? [b, m[3] ? k : ''] : null; };
const DA = new Map();
const lay = n => { const m = mat(n); if (!m) return V.get(n); if (DA.has(n)) return DA.get(n); const a = V.get(m[0]), v = m[1] ? V.get(m[1]) : null; if (!a || (m[1] && !v)) return null;
  const r = ghep(a, B[m[0]], v, K[m[1]]); C[n] = r.q; if (DA.size > 3) { const o = DA.keys().next().value; DA.delete(o); if (T0[o]) { gl?.deleteTexture(T0[o]); delete T0[o]; } } DA.set(n, r.im); return r.im; };
const cho = (n, f) => { const m = mat(n); m ? V.when(m[0], () => m[1] ? V.when(m[1], () => f(lay(n))) : f(lay(n))) : V.when(n, f); };
