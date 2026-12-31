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
const dead = [], TINT = { hoa: ['#2a120a', .5], bang: ['#bfeaff', .55], set: ['#3a2c78', .42] };
const tinted = (s, k) => { const m = TINT[k]; if (!m) return s.a; return (s.tt ||= {})[k] ||= (() => { const a = document.createElement('canvas'); a.width = s.a.width; a.height = s.a.height; const g = a.getContext('2d'); g.drawImage(s.a, 0, 0); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = m[1]; g.fillStyle = m[0]; g.fillRect(0, 0, a.width, a.height); return a; })(); };
function fall(f, s, kind, h, big) { const a = Math.atan2(f.y - h.y, f.x - h.x), v = kind === 'bang' ? 0 : 150 + Math.random() * 90; if (dead.length > 36) dead.shift(); dead.push({ x: f.x, y: f.y, vx: Math.cos(a) * v / big, vy: Math.sin(a) * v / big, s, kind, face: f.face || 1, t: 0, d: big > 1.7 ? 1.3 : .55, r: (Math.cos(a) < 0 ? -1 : 1) }); }
function bodies(c, dt, X, Y, q) {
  for (let i = dead.length; i--;) { const o = dead[i], p = (o.t += dt) / o.d; if (p >= 1) { dead.splice(i, 1); continue; } o.x += o.vx * dt; o.y += o.vy * dt; o.vx *= 1 - 3 * dt; o.vy *= 1 - 3 * dt;
    if (o.kind && !o.b && p > .45) { o.b = 1; V.fx.bits(o.x, o.y - 14, 5, { hoa: '#ff8a3c', bang: '#c8f0ff', set: '#b49cff' }[o.kind] || '#ffe9b0', 80, { z: 26, up: 70 }); }
    const u = o.kind === 'bang' ? 0 : ease(cl(p * 1.8)) * 1.35 * o.r, up = o.kind === 'bang' ? 0 : Math.sin(cl(p * 1.8) * 3.14) * 26 * q, a = Math.cos(u), b = Math.sin(u), k = o.kind === 'bang' && p > .5 ? 1.05 : 1;
    c.setTransform(a * o.face * k, b * o.face * k, -b * k, a * k, X(o.x), Y(o.y) - up); c.globalAlpha = cl(2.1 - 2.1 * p); c.drawImage(tinted(o.s, o.kind), -o.s.ox, -o.s.oy); }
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
V.canh = { slow(d, h) { cine = { k: 'cham', t: 0, d, f: { x: h.x, y: h.y } }; }, D(v) { D = v; }, weather, fall, bodies, pillar, light, rise, boss, down, step, warm(s) { for (const k in TINT) tinted(s, k); },
  freeze(s = .05) { if (clock - stopAt > .9) { stopAt = clock; stop = s; } }, skip() { if (cine?.k === 'ra' && cine.t > 1.1 && cine.t < 1.75) cine.t = 1.75; },
  get on() { return !!cine; }, eye: h => cine && view ? { x: h.x + (cine.f.x - h.x) * view * .86, y: h.y + (cine.f.y - h.y) * view * .86 } : null, clear() { dead.length = beams.length = 0; stop = 0; end(); } };
})();
