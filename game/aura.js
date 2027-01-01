// Hào quang sáu cảnh giới: quầng sáng, vòng sáng sau đầu, phi kiếm hoặc hoa sen, trận pháp dưới chân, hạt bay. Hình dựng sẵn một lần rồi xoay, chép lại nên nhẹ.
{
const V = window.Ve, T = Math.PI * 2, tex = {};
// mỗi cảnh giới: màu chính, màu sáng; năm hàng đầu của nam, năm hàng sau của nữ
const AU = [['#2f9f78', '#bff5dc'], ['#2b9f74', '#cdeec8'], ['#a87436', '#f0d9a2'], ['#4b4fa8', '#a3c8ea'], ['#b5602f', '#f0d095'],
  ['#9fc4ff', '#e6f0ff'], ['#6fb2ff', '#dff0ff'], ['#b98a4e', '#f2dfae'], ['#8263b4', '#dcc3ee'], ['#b5628a', '#f2d6b0']];
const PW = [.35, .7, 1, 1.2, 1.45], RN = [1, 2, 2, 3, 3], GL = [.34, .36, .42, .48, .54], SEG = [[.4, .35, 3], [.32, -.6, 6], [.46, .2, 9]];
const mk = (key, w, h, f) => tex[key] || (tex[key] = (() => { const a = document.createElement('canvas'); a.width = w; a.height = h; const g = a.getContext('2d'); f(g, w, h); return a; })());
const glow = e => mk('g' + e, 256, 256, g => { const G = g.createRadialGradient(128, 128, 4, 128, 128, 128); G.addColorStop(0, AU[e][0]); G.addColorStop(.5, AU[e][0] + '74'); G.addColorStop(1, AU[e][0] + '00'); g.fillStyle = G; g.fillRect(0, 0, 256, 256); });
const lit2 = (g, e, w) => { g.strokeStyle = g.fillStyle = AU[e][1]; g.shadowColor = AU[e][0]; g.shadowBlur = w; };
const ring = (e, i) => mk('r' + e + i, 512, 512, g => { // một vòng trận pháp
  const k = SEG[i][2], R = 226; g.translate(256, 256); lit2(g, e, 22); g.lineWidth = [7, 8, 6][i]; for (let n = 0; n < 2; n++) { g.beginPath(); for (let j = 0; j < k; j++) { const a = j * T / k; g.moveTo(R * Math.cos(a), R * Math.sin(a)); g.arc(0, 0, R, a, a + 5.2 / k); } g.stroke(); }
  if (e % 5 > 0 && k < 9) { g.lineWidth = 4; g.beginPath(); for (let j = 0; j <= k; j++) { const a = j * T / k * (k === 6 ? 2 : 1); g[j && !(k === 6 && j === 3) ? 'lineTo' : 'moveTo'](R * Math.cos(a), R * Math.sin(a)); } if (k === 6) { g.moveTo(R * Math.cos(T / 6), R * Math.sin(T / 6)); for (let j = 1; j <= 3; j++) g.lineTo(R * Math.cos(T / 6 + j * T / 3), R * Math.sin(T / 6 + j * T / 3)); } g.stroke(); }
});
const halo = (e, k) => mk('h' + e + k, 360, 360, g => { const R = 136; g.translate(180, 180); lit2(g, e, 18); for (let n = 0; n < 2; n++) { g.lineWidth = 5; g.beginPath(); g.arc(0, 0, R, 0, T); g.stroke(); g.lineWidth = 4; g.beginPath(); for (let i = 0; i < k; i++) { const a = i * T / k, q = i % 2 ? 1.1 : 1.2; g.moveTo(R * 1.04 * Math.cos(a), R * 1.04 * Math.sin(a)); g.lineTo(R * q * Math.cos(a), R * q * Math.sin(a)); } g.stroke(); } });
const blade = e => mk('b' + e, 120, 240, g => { g.translate(60, 122); g.scale(2.9, 2.9); lit2(g, e, 26); for (let n = 0; n < 2; n++) if (e < 5) g.fill(new Path2D('M0-34L4-24L3 14H9V18H2V30H-2V18H-9V14H-3L-4-24Z')); else for (const q of [-.5, 0, .5]) { g.save(); g.rotate(q); g.fill(new Path2D('M0 12Q10-6 0-22Q-10-6 0 12Z')); g.restore(); } g.shadowBlur = 0; g.globalAlpha = .7; g.fillStyle = '#fff'; g.fill(new Path2D(e < 5 ? 'M0-31L1.4-23V13H-1.4V-23Z' : 'M0 9Q4-5 0-18Q-4-5 0 9Z')); });
const spark = e => mk('p' + e, 24, 48, g => { const G = g.createRadialGradient(12, 12, 0, 12, 12, 12); G.addColorStop(0, '#fff'); G.addColorStop(.3, AU[e][1]); G.addColorStop(.6, AU[e][0] + '80'); G.addColorStop(1, AU[e][0] + '00'); g.scale(1, 2); g.fillStyle = G; g.fillRect(0, 0, 24, 24); });
const petal = () => mk('ca', 40, 48, g => { g.translate(20, 26); g.fillStyle = '#ffc4d6'; g.fill(new Path2D('M0-22Q20 0 0 18Q-20 0 0-22Z')); g.fillStyle = '#ff8fb4'; g.globalAlpha = .5; g.fill(new Path2D('M0-10Q8 4 0 16Q-8 4 0-10Z')); });
const mote = r => mk('m' + r, 32, 32, g => { const e = r % 10, G = g.createRadialGradient(16, 16, 0, 16, 16, 16); G.addColorStop(0, '#fff'); G.addColorStop(.25, AU[e][1]); G.addColorStop(.5, AU[e][0] + '66'); G.addColorStop(1, AU[e][0] + '00'); g.fillStyle = G; g.fillRect(0, 0, 32, 32); });
const st = (c, i, x, y, w, h, a) => { c.globalAlpha = Math.min(1, Math.max(0, a)); c.drawImage(i, x - w / 2, y - h / 2, w, h); };
const spin = (c, i, x, y, s, a, rot, sy = 1) => { c.save(); c.translate(x, y); c.scale(1, sy); c.rotate(rot); st(c, i, 0, 0, s, s, a); c.restore(); };
/* khung người mặc định là dáng đầu to; w: bề rộng tham chiếu, m: giữa thân, h: tâm vòng sau đầu, d: đan điền, s: vòng sau đầu to thêm */
const BOX = (y, k) => ({ w: 116 * k, m: y - 60 * k, h: y - 86 * k, d: y - 47 * k, s: 1.45, top: y - 118 * k });
/* r: đại cảnh giới, -1 là phàm nhân. q: 0..1 theo tiểu cảnh giới. b: 0..1 lúc đột phá */
function back(c, x, y, k, r, q, t, b = 0, her = 0, z) {
  if (r < 0 && !b) return; r = Math.max(0, Math.min(4, r)); const e = r + (her ? 5 : 0), p = .8 + .2 * q, { w, m, h, s } = z || BOX(y, k), bs = 1 + b * .9;
  c.save(); st(c, glow(e), x, m, 1.24 * w * bs, 1.36 * w * bs, GL[r] * p + b * .3);
  if (r > 2) for (const [R, v, n] of r > 3 ? [[.17, .25, 24], [.225, -.18, 12]] : [[.18, .25, 16]]) spin(c, halo(e, n), x, h, R * w * s * 360 / 136 * bs, .85 * p + b * .3, t * v);
  if (r > 3) for (let i = 0; i < 6; i++) { const u = [-1, -.72, -.44, .44, .72, 1][i] * 1.1, R = (w * .44 + Math.sin(t * 1.5 + i) * w * .013) * (z ? 1 : 1.12) * bs, H = w * (z ? .22 : .29); c.save(); c.translate(x + Math.sin(u) * R, m - w * .06 - Math.cos(u) * R * (z ? .72 : 1)); c.rotate(u); st(c, blade(e), 0, 0, H / 2, H, .62); c.restore(); }
  c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < RN[r]; i++) { const [R, v, n] = SEG[i]; spin(c, ring(e, i), x, y, R * w * 512 / 226 * bs, (.44 + .1 * Math.sin(t * 2 + n)) * p + b * .4, t * v, .27); }
  if (b) { const v = 1 - b; for (let i = 0; i < 3; i++) { const u = (v * 1.6 + i * .28) % 1; spin(c, ring(e, 2), x, y, (.8 + 3 * u) * w, (1 - u) * b * 1.3, t, .3); } st(c, glow(e), x, m - .3 * w, .7 * w * (1 + b), 3.8 * w, b * .9); }
  c.restore();
}
function front(c, x, y, k, r, q, t, b = 0, her = 0, z) {
  if (r < 0 && !b) return; r = Math.max(0, Math.min(4, r)); const e = r + (her ? 5 : 0), p = .8 + .2 * q, { w, d, top } = z || BOX(y, k), hh = y - top; c.save();
  if (her) { const n = 6 + r * 3; for (let i = 0; i < n; i++) { const f = (t * (.07 + i % 4 * .014) + i * .618) % 1, X = x + ((i * .381 % 1) - .6) * w + f * w * .32 + Math.sin(t * 1.4 + i) * w * .04, Y = top - hh * .1 + f * hh * 1.15, z = (3.5 + i % 4) * w / 390 * 2.4; c.save(); c.translate(X, Y); c.rotate(i + t * .9); c.scale(1, .45 + .4 * Math.sin(t * 2 + i)); st(c, petal(), 0, 0, z, z * 1.2, Math.min(1, f * 6, (1 - f) * 5)); c.restore(); } }
  c.globalCompositeOperation = 'lighter';
  const n = Math.round((her ? 6 : 14) + r * (her ? 3 : 8) + q * 5) + (b ? 26 : 0); for (let i = 0; i < n; i++) { const f = (t * (.38 + i % 5 * .07) * (b ? 1.8 : 1) + i * .382) % 1, X = x + ((i * .618 % 1) - .55) * w * .86 + f * w * .08, Y = y - (i * .277 % 1) * hh * .6 - f * hh * .34, z = (1 + i % 4 * .8) * w / 390 * 3.4; st(c, spark(e), X, Y, z, z * 2.4, Math.min(1, f * 5, (1 - f) * 3) * p); }
  if (r > 1) { const u = .1 * w * (1 + .12 * Math.sin(t * 3) + b); st(c, mote(e), x, d - Math.sin(t * 1.6) * w * .012, u, u, .9); } // kim đan ở đan điền
  c.restore();
}
/* bản nhẹ trong trận: chỉ nằm sát chân nên không che chiêu */
const mini = (key, i) => mk('n' + key, 128, 128, g => { g.imageSmoothingQuality = 'high'; g.drawImage(i, 0, 0, 128, 128); });
function low(c, x, y, k, r, q, t, her = 0) {
  if (r < 0) return; r = Math.min(4, r); const e = r + (her ? 5 : 0), p = .7 + .3 * q; c.save(); c.globalCompositeOperation = 'lighter';
  st(c, mini('g' + e, glow(e)), x, y - 6 * k, (74 + r * 14) * k, (44 + r * 8) * k, .5 * p); for (let i = 0; i < RN[r]; i++) spin(c, mini('r' + e + i, ring(e, i)), x, y, (SEG[i][0] * 150 + r * 7) * k, (.5 + .07 * r) * p, t * SEG[i][1], .42);
  if (r > 2) spin(c, mini('h' + e, halo(e, 16)), x, y - 56 * k, (46 + r * 6) * k, .42 * p, t * .25);
  c.restore();
}
/* nhân vật được phủ ánh sáng của cảnh: mé phải ấm vì hướng nắng, mé trái lạnh, có viền sáng */
const lits = new Map();
function lit(img, warm = '#ffcf9a', cool = '#23385c') {
  const key = (img.key || img.src) + warm; let a = lits.get(key); if (a) return a;
  const S = Math.min(720, img.width), W = (w, f) => { const a = document.createElement('canvas'); a.width = a.height = S; f(a.getContext('2d')); return a; };
  const rim = W(S, g => { g.drawImage(img, 0, 0, S, S); g.globalCompositeOperation = 'source-in'; g.fillStyle = warm; g.fillRect(0, 0, S, S); g.globalCompositeOperation = 'destination-out'; g.drawImage(img, -2.5, 2, S, S); });
  a = W(S, g => { g.drawImage(img, 0, 0, S, S); g.globalCompositeOperation = 'source-atop'; let G = g.createLinearGradient(S * .2, 0, S * .75, 0); G.addColorStop(0, cool + '77'); G.addColorStop(.55, cool + '18'); G.addColorStop(1, warm + '30'); g.fillStyle = G; g.fillRect(0, 0, S, S); G = g.createLinearGradient(0, S * .55, 0, S * .92); G.addColorStop(0, cool + '00'); G.addColorStop(1, cool + '88'); g.fillStyle = G; g.fillRect(0, 0, S, S); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .55; g.drawImage(rim, 0, 0); });
  if (lits.size > 14) lits.delete(lits.keys().next().value); lits.set(key, a); return a;
}
Object.assign(V, { aura: { back, front, low, AU, PW, mote }, lit });
}
