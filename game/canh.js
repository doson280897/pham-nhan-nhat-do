/* canh.js: những thứ làm trận đánh giống phim. Trùm xuất hiện, quay chậm lúc hạ trùm, thời tiết từng vùng, quái ngã theo hệ, cột sáng đồ hiếm */
(() => { const V = window.Ve, TAU = 6.2832, memo = {}, ease = u => u * u * (3 - 2 * u), cl = u => Math.max(0, Math.min(1, u));
const mk = (k, w, h, f) => memo[k] ||= (() => { const a = document.createElement('canvas'); a.width = w; a.height = h; f(a.getContext('2d'), w, h); return a; })();
const dot = col => mk('d' + col, 32, 32, g => { const G = g.createRadialGradient(16, 16, 0, 16, 16, 16); G.addColorStop(0, '#fff'); G.addColorStop(.3, col); G.addColorStop(1, col + '00'); g.fillStyle = G; g.fillRect(0, 0, 32, 32); });
const leaf = (a, b) => mk('l' + a, 40, 24, g => { const G = g.createLinearGradient(0, 4, 30, 22); G.addColorStop(0, a); G.addColorStop(1, b); g.fillStyle = G; g.beginPath(); g.moveTo(2, 13); g.quadraticCurveTo(16, 0, 38, 11); g.quadraticCurveTo(20, 24, 2, 13); g.fill(); g.strokeStyle = b; g.globalAlpha = .6; g.beginPath(); g.moveTo(2, 13); g.quadraticCurveTo(18, 11, 38, 11); g.stroke(); });
const rain = () => mk('r', 22, 96, g => { const G = g.createLinearGradient(20, 0, 2, 96); G.addColorStop(0, '#dff0ff00'); G.addColorStop(1, '#dff0ffb0'); g.strokeStyle = G; g.lineWidth = 1.6; g.beginPath(); g.moveTo(20, 0); g.lineTo(2, 96); g.stroke(); });
// id: [loại, số hạt, vận tốc ngang, vận tốc rơi, cỡ, màu]
const WX = {
  tn: [['la', 9, 26, 34, 15, ['#8f9a4a', '#4a5a24']], ['la', 5, 34, 46, 12, ['#c9a04a', '#7a4f1c']]], hs: [['la', 10, -22, 30, 14, ['#9a3a30', '#4a1414']], ['dom', 10, 8, -10, 9, '#ff6a5a']],
  lt: [['dom', 16, 90, 10, 6, '#d8f2ff'], ['mua', 14, -60, 620, 1]], ml: [['la', 12, 120, 16, 10, ['#d8c06a', '#8a6a2a']], ['dom', 8, 150, 6, 5, '#ffe9b0']],
  tm: [['dom', 22, 14, -58, 11, '#ff7a2a'], ['dom', 10, -10, -90, 6, '#ffc25a']], dt: [['mua', 42, -70, 760, 1.15], ['dom', 6, 6, -14, 12, '#7affc0']],
  cn: [['la', 12, 30, 26, 11, ['#ffd9e0', '#d890a4']], ['dom', 9, 10, -14, 8, '#ffe08a']], tc: [['tuyet', 26, 22, 62, 9], ['tuyet', 16, 46, 104, 16]],
};
function weather(c, W, H, cx, cy, z, t, id, calm) {
  let n = 0; for (const [k, m, vx, vy, s, col] of WX[id] || []) { const im = k === 'la' ? leaf(...col) : k === 'mua' ? rain() : dot(k === 'tuyet' ? '#f2f9ff' : col); if (k === 'dom') c.globalCompositeOperation = 'lighter';
    for (let i = 0; i < m; i++, n++) { const a = n * 137.508, d = .75 + (n * 53 % 50) / 100, tt = calm ? 3 : t, w = W + 120, h = H + 160, sw = k === 'mua' ? 0 : Math.sin(tt * (.7 + i % 4 * .22) + a) * 22;
      const x = (((a * 7.3 + tt * vx * d + sw - cx * z * d) % w) + w) % w - 60, y = (((a * 11.9 + tt * vy * d - cy * z * d) % h) + h) % h - 80, q = s * d;
      if (k === 'la') { const r = tt * (1 + i % 3 * .5) + a; rot(r, .35 + .65 * Math.abs(Math.sin(r * 1.7)), q / 24); c.setTransform(D * T[0], D * T[1], D * T[2], D * T[3], x * D, y * D); c.globalAlpha = .85; c.drawImage(im, -20, -12); }
      else { c.setTransform(D, 0, 0, D, 0, 0); if (k === 'mua') { c.globalAlpha = .5 * d; c.drawImage(im, x, y, 22 * s, 96 * d); } else { c.globalAlpha = k === 'tuyet' ? .75 : .35 + .5 * Math.abs(Math.sin(tt * 2.3 + a)); c.drawImage(im, x, y, q, q); } } }
    c.globalCompositeOperation = 'source-over'; }
  c.setTransform(D, 0, 0, D, 0, 0); c.globalAlpha = 1;
}
let D = 1; const T = [1, 0, 0, 1], rot = (r, fl, k) => { const a = Math.cos(r) * k, b = Math.sin(r) * k; T[0] = a; T[1] = b; T[2] = -b * fl; T[3] = a * fl; return T; };
/* quái ngã: văng ra sau rồi tan theo hệ vừa trúng */
const dead = [], TINT = { hoa: ['#1a0d08', .8], bang: ['#bfeaff', .55], set: ['#120e1a', .82], than: ['#ffa63c', .95], moc: ['#3c5a2c', .5] };
const tinted = (s, k) => { const m = TINT[k]; if (!m) return s.a; return (s.tt ||= {})[k] ||= (() => { const a = document.createElement('canvas'); a.width = s.a.width; a.height = s.a.height; const g = a.getContext('2d'); g.drawImage(s.a, 0, 0); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = m[1]; g.fillStyle = m[0]; g.fillRect(0, 0, a.width, a.height); return a; })(); };
/* kiểu chết theo đòn cuối: chem đứt đôi, xa văng xa, gio cuốn bay, hoa cháy thành tro từ trên xuống, bang đông cứng rồi vỡ, set cháy đen rồi sụp, tho bị đè bẹp, moc bị dây leo kéo xuống, doc rữa ra. Trùm ngã kiểu cũ */
const LIVE = { chem: .7, xa: .7, gio: .8, hoa: .95, bang: .95, set: .85, tho: .7, moc: .85, doc: .75 };
function fall(f, s, kind, h, big, nga) {
  const a = f.lk === 'phu' && f.ka != null ? f.ka : Math.atan2(f.y - h.y, f.x - h.x), old = big > 1.7 && f.f.boss || !LIVE[kind], v = old ? kind === 'bang' && !nga ? 0 : 150 + Math.random() * 90 : kind === 'xa' ? 330 + Math.random() * 90 : kind === 'chem' ? 95 : kind === 'gio' ? 150 : 0;
  if (dead.length > 36) dead.splice(Math.max(0, dead.findIndex(o => !o.nga)), 1); const o = { x: f.x, y: f.y, vx: Math.cos(a) * v / big, vy: Math.sin(a) * v / big, s, kind, old, big, nga, face: f.face || 1, t: 0, d: nga ? 4.2 : old ? big > 1.7 ? 1.3 : .55 : LIVE[kind], r: (Math.cos(a) < 0 ? -1 : 1), sd: Math.random() * 9 }; dead.push(o); if (old) return;
  if (kind === 'set') V.fx.zap(f.x, f.y - 16, 30 * big); else if (kind === 'tho') { V.fx.puff(f.x, f.y + 8, 15 * big); V.fx.rubble(f.x, f.y, 7, ['#6b5a44', '#8a765a', '#4a3e30'], 140); } else if (kind === 'moc') V.fx.land(1, f.x, f.y, a); else if (kind === 'xa') V.fx.dust(f.x, f.y);
}
/* mặt nạ cháy: lửa liếm từ đầu xuống theo vân khói, 24 nấc dùng chung cho mọi con; m = 1 là riêng viền than đỏ */
let van = null, giay = null; const nhap = (w, h) => { giay ||= document.createElement('canvas'); if (giay.width < w) giay.width = w; if (giay.height < h) giay.height = h; return giay; };
const tro = (j, m) => mk('tro' + m + j, 96, 128, g => {
  if (!van) { van = new Float32Array(96 * 128); for (const [n, k] of [[5, .5], [11, .3], [23, .2]]) { const R = Array.from({ length: (n + 2) * (n + 3) }, Math.random); for (let y = 0; y < 128; y++) for (let x = 0; x < 96; x++) { const u = x / 96 * n, v = y / 128 * n, i = u | 0, l = v | 0, f = (u - i) ** 2 * (3 - 2 * (u - i)), h = (v - l) ** 2 * (3 - 2 * (v - l)), a = l * (n + 2) + i; van[y * 96 + x] += k * ((R[a] * (1 - f) + R[a + 1] * f) * (1 - h) + (R[a + n + 2] * (1 - f) + R[a + n + 3] * f) * h); } } }
  const I = g.createImageData(96, 128), z = j / 23 * 1.24 - .06; for (let y = 0; y < 128; y++) for (let x = 0; x < 96; x++) { const i = y * 96 + x, d = y / 128 * .66 + van[i] * .5 - z; I.data[i * 4] = I.data[i * 4 + 1] = I.data[i * 4 + 2] = 255; I.data[i * 4 + 3] = 255 * (m ? d < 0 ? 0 : Math.max(0, 1 - d / .13) ** 1.4 : cl(d / .035)); } g.putImageData(I, 0, 0); });
/* hai nửa của hình bị chém: vết chéo 17 độ, gợn không đều, mép mờ dần, kèm vệt sáng mảnh theo vết. Mặt nạ tính ở cỡ một phần tư, mỗi hình dựng một lần */
const CHEO = .3, nua = new WeakMap(); const doi = (s, cy) => { let r = nua.get(s.a); if (r) return r; const W = s.a.width, H = s.a.height, w = Math.ceil(W / 4), h = Math.ceil(H / 4), m = Math.max(4, H * .05), A = H * .045;
  const lam = (al, mau) => { const k = document.createElement('canvas'); k.width = w; k.height = h; const q = k.getContext('2d'), I = q.createImageData(w, h), o = I.data; for (let x = 0; x < w; x++) { const X = x * 4 - s.ox, u = X / H * 9, e = cy - X * Math.tan(CHEO) + A * (Math.sin(u * 1.7 + 1) + .7 * Math.sin(u * 3.9 + 2) + .45 * Math.sin(u * 8.3)); for (let y = 0; y < h; y++) o[(y * w + x) * 4 + 3] = 255 * al((y * 4 - e) / m); } q.putImageData(I, 0, 0);
    const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.drawImage(s.a, 0, 0); g.globalCompositeOperation = 'destination-in'; g.imageSmoothingQuality = 'high'; g.drawImage(k, 0, 0, w * 4, h * 4); if (mau) { g.globalCompositeOperation = 'source-in'; g.fillStyle = mau; g.fillRect(0, 0, W, H); } return c; };
  const em = v => { v = cl(v); return v * v * (3 - 2 * v); }; nua.set(s.a, r = [lam(d => em(.5 - d * .5)), lam(d => em(.5 + d * .5)), lam(d => .8 * em(1 - Math.abs(d) * 1.6), '#ffe2a6')]); return r; };
function bodies(c, dt, X, Y, q) {
  for (let i = dead.length; i--;) { const o = dead[i], p = (o.t += dt) / o.d; if (p >= 1) { dead.splice(i, 1); continue; } o.x += o.vx * dt; o.y += o.vy * dt; o.vx *= 1 - 3 * dt; o.vy *= 1 - 3 * dt; const s = o.s, K = o.kind, W = s.a.width, H = s.a.height, foot = Math.min(H, s.oy), x = X(o.x), y = Y(o.y);
    if (o.nga) { // trùm có hình nằm: đổ người, chạm đất thì thành hình nằm, nằm lại một lúc rồi mờ
      const t = o.t, n = o.nga, m = cl((t - .36) / .16), u = Math.min(1, t / .46) ** 2 * 1.25 * o.r, a = Math.cos(u), b = Math.sin(u);
      if (m < 1) { c.setTransform(a * o.face, b * o.face, -b, a, x, y); c.globalAlpha = 1 - m * m; c.drawImage(s.a, -s.ox, -s.oy); }
      if (m > 0) { if (!o.b) { o.b = 1; V.fx.dust(o.x - 24, o.y); V.fx.dust(o.x + 24, o.y); V.fx.puff(o.x, o.y + 6, 30); } c.setTransform(o.r, 0, 0, 1, x, y); c.globalAlpha = m * cl((o.d - t) / .9); c.drawImage(n.a, -n.ox, -n.oy); }
      continue;
    }
    if (o.old) {
      if (K && !o.b && p > .45) { o.b = 1; V.fx.bits(o.x, o.y - 14, 5, { hoa: '#ff8a3c', bang: '#c8f0ff', set: '#b49cff' }[K] || '#ffe9b0', 80, { z: 26, up: 70 }); }
      const u = K === 'bang' ? 0 : ease(cl(p * 1.8)) * 1.35 * o.r, up = K === 'bang' ? 0 : Math.sin(cl(p * 1.8) * 3.14) * 26 * q, a = Math.cos(u), b = Math.sin(u), k = K === 'bang' && p > .5 ? 1.05 : 1;
      c.setTransform(a * o.face * k, b * o.face * k, -b * k, a * k, x, y - up); c.globalAlpha = cl(2.1 - 2.1 * p); c.drawImage(tinted(s, K), -s.ox, -s.oy); continue;
    }
    // đặt gốc ở chân, xoay r, co sx sy
    const put = (r, sx, sy, dx = 0, dy = 0) => { const a = Math.cos(r), b = Math.sin(r); c.setTransform(a * o.face * sx, b * o.face * sx, -b * sy, a * sy, x + dx, y + dy); };
    c.globalAlpha = cl(2.6 - 2.6 * p);
    if (K === 'chem') { // nửa trên trượt khỏi nửa dưới theo vết chém chéo, mép mờ dần
      const cy = Math.round(foot * .56), u = ease(cl(p * 1.7)), [tren, duoi, vet] = doi(s, cy); put(u * .9 * o.r, 1, 1, 0, u * 6 * q); c.drawImage(duoi, -s.ox, -s.oy);
      const sang = () => { if (p >= .2) return; const g = c.globalAlpha; c.globalCompositeOperation = 'lighter'; c.globalAlpha = 1 - p * 5; c.drawImage(vet, -s.ox, -s.oy); c.globalCompositeOperation = 'source-over'; c.globalAlpha = g; }; sang();
      put(u * 1.5 * o.r, 1, 1, u * 26 * q * o.r, (u * foot * .42 - Math.sin(cl(p * 1.7) * 3.14) * 14 * q)); c.drawImage(tren, -s.ox, -s.oy); sang();
      if (p < .22) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = 1 - p / .22; put(0, 1, 1); c.translate(0, cy - s.oy); c.rotate(-CHEO); c.fillStyle = '#fff6d8'; const w = W * (.5 + p * 2.4); c.fillRect(-w / 2, -1.5 * q, w, 3 * q); c.globalCompositeOperation = 'source-over'; }
    } else if (K === 'xa') { const u = ease(cl(p * 1.5)); put(u * 1.5 * o.r, 1, 1, 0, -Math.sin(cl(p * 1.5) * 3.14) * 34 * q); c.drawImage(s.a, -s.ox, -s.oy); if (!o.b && p > .62) { o.b = 1; V.fx.dust(o.x, o.y); } }
    else if (K === 'gio') { const u = p * p, k = 1 - u * .55; put(p * 8 * o.r, k, k, Math.sin(p * 9 + o.sd) * 16 * q, -ease(p) * 62 * q); c.drawImage(s.a, -s.ox, -s.oy + foot * .4); }
    else if (K === 'hoa') { // cháy đen, viền than đỏ ăn từ đầu xuống chân, tro bay lên
      const e = cl((p - .14) / .78), cy = Math.round(foot * e), j = Math.min(23, e * 24 | 0), A = nhap(W, H), g = A.getContext('2d'); put(0, 1, 1); c.globalAlpha = 1;
      g.globalCompositeOperation = 'copy'; g.drawImage(tinted(s, 'hoa'), 0, 0); g.globalCompositeOperation = 'destination-in'; g.drawImage(tro(j, 0), 0, -foot * .04, W, foot * 1.08); c.drawImage(A, 0, 0, W, H, -s.ox, -s.oy, W, H);
      if (e > 0) { g.globalCompositeOperation = 'copy'; g.drawImage(tinted(s, 'than'), 0, 0); g.globalCompositeOperation = 'destination-in'; g.drawImage(tro(j, 1), 0, -foot * .04, W, foot * 1.08); c.globalCompositeOperation = 'lighter'; c.drawImage(A, 0, 0, W, H, -s.ox, -s.oy, W, H); c.globalCompositeOperation = 'source-over'; }
      if ((o.n = (o.n || 0) + dt) > .07 && e < 1) { o.n = 0; const z = (foot - cy) / q; V.fx.rubble(o.x, o.y, 1, ['#3a332e', '#575049'], 34, -50, z); V.fx.bits(o.x, o.y, 1, '#ff8a3c', 36, { z, up: 60, g: -20, s: 5 }); }
    } else if (K === 'bang') { // đông cứng, rồi vỡ thành mảnh
      if (p < .36) { put(0, 1, 1); c.globalAlpha = 1; c.drawImage(tinted(s, 'bang'), -s.ox, -s.oy); }
      else { if (!o.b) { o.b = 1; V.fx.bits(o.x, o.y - 14, 8, '#c8f0ff', 130, { z: 24, up: 110 }); } const t = (p - .36) * o.d, im = tinted(s, 'bang'), pw = W / 3, ph = H / 3; for (let j = 0; j < 9; j++) { const u = j % 3, v = j / 3 | 0, w = Math.sin(o.sd * 7 + j * 5.3), g = (u - 1) * 95 + w * 40, z = Math.max(-(H - (v + .5) * ph - (H - foot)), -(70 + (2 - v) * 28 + w * 24) * q * t + 260 * q * t * t), rr = w * 7 * t, a = Math.cos(rr), b = Math.sin(rr); c.setTransform(a, b, -b, a, x + ((u + .5) * pw - s.ox) * o.face + g * t * q, y + (v + .5) * ph - s.oy + Math.min(z, foot - (v + .5) * ph)); c.drawImage(im, u * pw, v * ph, pw, ph, -pw / 2, -ph / 2, pw, ph); } }
    } else if (K === 'set') { const j = p < .45 ? (Math.random() - .5) * 5 * q : 0, u = ease(cl((p - .5) / .4)); put(0, 1 + u * .25, 1 - u * .85, j); c.drawImage(tinted(s, 'set'), -s.ox, -s.oy); if (!o.b && p > .5) { o.b = 1; V.fx.puff(o.x, o.y + 6, 13 * o.big); V.fx.rubble(o.x, o.y, 6, ['#1c1820', '#332c38'], 80); } }
    else if (K === 'tho') { const u = ease(cl(p * 4)); put(0, 1 + u * .45, 1 - u * .78); c.drawImage(s.a, -s.ox, -s.oy); }
    else { const u = ease(cl((p - .2) / .8)), g = K === 'moc'; put(Math.sin(p * 12) * .06 * (1 - p), g ? 1 - u * .35 : 1 + u * .3, 1 - u * .92); c.drawImage(tinted(s, 'moc'), -s.ox, -s.oy); }
  }
  c.globalAlpha = 1;
}
/* cột sáng */
const col = k => mk('c' + k, 64, 256, g => { let G = g.createLinearGradient(0, 0, 64, 0); G.addColorStop(0, k + '00'); G.addColorStop(.34, k + '55'); G.addColorStop(.5, '#ffffff'); G.addColorStop(.66, k + '55'); G.addColorStop(1, k + '00'); g.fillStyle = G; g.fillRect(0, 0, 64, 256); g.globalCompositeOperation = 'destination-in'; G = g.createLinearGradient(0, 0, 0, 256); G.addColorStop(0, '#0000'); G.addColorStop(.45, '#000b'); G.addColorStop(.94, '#000'); G.addColorStop(1, '#0000'); g.fillStyle = G; g.fillRect(0, 0, 64, 256); });
const beams = [];
function pillar(x, y, k, m = 1) { if (beams.length > 5) beams.shift(); beams.push({ x, y, k, m, t: 0, d: 1.5 }); V.fx.ring(x, y, 90 * m, k); V.fx.bits(x, y, 12, k, 150, { up: 160, z: 8 }); }
function light(c, dt, calm) { if (!beams.length) return; c.globalCompositeOperation = 'lighter'; for (let i = beams.length; i--;) { const b = beams[i], p = (b.t += dt) / b.d; if (p >= 1) { beams.splice(i, 1); continue; } const g = ease(cl(p * 6)), o = cl((1 - p) * 2.2), w = 74 * b.m * g * (.8 + .2 * (calm ? 1 : Math.sin(b.t * 30))) * (.5 + .5 * o), h = 460 * b.m; c.globalAlpha = o; c.drawImage(col(b.k), b.x - w / 2, b.y - h * g + 10, w, h * g); c.globalAlpha = o * .6; c.drawImage(dot(b.k), b.x - 80 * b.m, b.y - 30 * b.m, 160 * b.m, 60 * b.m); } c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; }
/* đột phá ở Sảnh: linh khí xoáy vào người rồi bung thành cột sáng. p chạy từ 0 tới 1 */
function rise(c, x, foot, H, p, k, t) {
  c.globalCompositeOperation = 'lighter'; const a = cl(p / .37), b = p > .37 ? (p - .37) / .63 : 0;
  for (let i = 0; i < 46; i++) { const u = (i * .618 + p * 2.2) % 1, an = i * 2.4 + u * 5, r = b ? 40 + u * 190 * (1 + b) : (1 - u) * 230, y = foot - (b ? u * H * .8 : i % 9 * 26 * (1 - u * .3)), z = 5 + i % 4 * 3; c.globalAlpha = (b ? 1 - b : a) * Math.sin(u * 3.14); c.drawImage(dot(k), x + Math.cos(an) * r - z / 2, y + Math.sin(an) * r * .28 - z / 2, z, z); }
  if (b) { const g = ease(cl(b * 5)), o = cl((1 - b) * 1.8), w = 260 * g * (.92 + .08 * Math.sin(t * 34)); c.globalAlpha = o * .85; c.drawImage(col(k), x - w / 2, foot - H, w, H + 14); c.globalAlpha = o * .6; c.drawImage(col('#ffffff'), x - w * .16, foot - H, w * .32, H + 8); for (let i = 0; i < 3; i++) { const u = cl(b * 1.7 - i * .16); if (u > 0 && u < 1) { c.globalAlpha = (1 - u) * .9; c.strokeStyle = k; c.lineWidth = 5 * (1 - u) + 1; c.beginPath(); c.ellipse(x, foot, 60 + 420 * u, 16 + 110 * u, 0, 0, TAU); c.stroke(); } } }
  c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
}
/* máy quay. 'ra': trùm giáng xuống, trận đứng lại 2,2 giây. 'ha': hạ trùm, quay chậm */
let cine = null, stop = 0, stopAt = -9, el = null, view = null, clock = 0;
const box = () => el ||= (() => { const e = document.createElement('div'); e.id = 'cine'; e.innerHTML = '<i></i><b></b><small></small><i></i>'; document.querySelector('#stage').append(e); return e; })();
const zoom = v => { const e = document.querySelector('#cv'); e.style.transformOrigin = '50% 47%'; e.style.transform = v > .002 ? `scale(${1 + v})` : ''; };
function boss(f, name, sub, on) { cine = { k: 'ra', t: 0, f, on }; const e = box(); e.querySelector('b').textContent = name; e.querySelector('small').textContent = sub; e.className = ''; void e.offsetWidth; e.className = 'ra'; f.drop = 1; }
function down(f) { cine = { k: 'ha', t: 0, f: { x: f.x, y: f.y } }; const e = box(); e.className = ''; void e.offsetWidth; e.className = 'ha'; }
// trả về tốc độ trôi của trận: 0 đứng, 1 bình thường
function step(dt) {
  clock += dt; if (stop > 0) { stop -= dt; return 0; } if (!cine) return 1; cine.t += dt; const t = cine.t;
  if (cine.k === 'ra') { cine.f.drop = t < .62 ? 1 : 1 - Math.pow(cl((t - .62) / .38), 2); if (t > 1 && !cine.hit) { cine.hit = 1; cine.f.drop = 0; cine.on?.(cine.f); } if (t > 2.25) return end(); view = ease(cl(t / .5)) * (1 - ease(cl((t - 1.75) / .5))); zoom(view * .24); return 0; }
  if (cine.k === 'cham') { if (t > cine.d) return end(); view = Math.sin(cl(t / cine.d) * 3.14); zoom(view * .22); return .12 + .88 * cl((t - cine.d * .75) / (cine.d * .25)); }
  if (t > 1.5) return end(); view = ease(cl(t / .25)) * (1 - ease(cl((t - 1) / .5))); zoom(view * .2); return t < 1.1 ? .16 : .16 + .84 * cl((t - 1.1) / .4);
}
function end() { if (cine?.f) cine.f.drop = 0; cine = null; view = null; if (el) el.className = ''; zoom(0); return 1; }
V.canh = { slow(d, h) { cine = { k: 'cham', t: 0, d, f: { x: h.x, y: h.y } }; }, D(v) { D = v; }, weather, fall, bodies, pillar, light, rise, boss, down, step, warm(s) { for (const k in TINT) tinted(s, k); }, warmTro: [0, 4, 8, 12, 16, 20].map(j => () => { for (let i = j; i < j + 4; i++) { tro(i, 0); tro(i, 1); } }),
  freeze(s = .05) { if (clock - stopAt > .9) { stopAt = clock; stop = s; } }, skip() { if (cine?.k === 'ra' && cine.t > 1.1 && cine.t < 1.75) cine.t = 1.75; },
  get on() { return !!cine; }, eye: h => cine && view ? { x: h.x + (cine.f.x - h.x) * view * .86, y: h.y + (cine.f.y - h.y) * view * .86 } : null, clear() { dead.length = beams.length = 0; stop = 0; end(); } };
})();
