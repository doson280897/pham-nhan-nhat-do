/* kiep.js: độ kiếp. Một ngón tay kéo để tránh lôi kiếp trên đài đá đỉnh núi. Ba mạng, khiên từ Phá Cảnh Đan. Không có may rủi: né được là qua */
{
const V = window.Ve, CX = 260, CY = 543, RX = 200, RY = 112, SW = 520, SH = 1013.3, cl = v => Math.max(0, Math.min(1, v)), TAU = 6.2832, R = Math.random;
let on = null;
const X = u => CX + u * RX, Y = v => CY + v * RY;
const rnd = r => { const a = R() * TAU, q = Math.sqrt(R()) * r; return [Math.cos(a) * q, Math.sin(a) * q]; };
/* mỗi đợt là một hàm rải đòn theo thời gian: [giây, hàm]. g: trạng thái, w: hệ số báo trước */
const WAVES = {
  tia: (g, n) => Array.from({ length: n }, (_, i) => [i * .62, () => { put(g, { k: 'tia', p: near(g, i % 3 ? .1 : .34), r: .23, w: .95 }); if (g.r > 2 && i % 2) put(g, { k: 'tia', p: rnd(.85), r: .2, w: 1 }); }]),
  hang: (g, n) => Array.from({ length: n }, (_, i) => [i * 1.35, () => { const dir = i % 2 ? 1 : -1, ax = i % 4 > 1; for (let j = 0; j < 5; j++) { if (j === (i * 2 + 1) % 5) continue; put(g, { k: 'hang', ax, v: dir * (-.8 + j * .4), h: .19, w: .95 + j * .07 }); } }]),
  hong: (g, n) => Array.from({ length: n }, (_, i) => [i * 1.9, () => put(g, { k: 'hong', a: R() * TAU, s: .62 - g.r * .03, w: 1.45 })]),
  cau: (g, n) => Array.from({ length: n }, (_, i) => [i * 1.1, () => { const a = R() * TAU; put(g, { k: 'cau', p: [Math.cos(a) * 1.15, Math.sin(a) * 1.15], r: .15, w: .5, d: 6.2 }); if (i > 1) put(g, { k: 'tia', p: near(g, .2), r: .2, w: 1 }); }]),
  quet: (g, n) => [[0, () => put(g, { k: 'quet', a: R() * TAU, s: R() < .5 ? 1 : -1, n: g.r > 4 ? 3 : 2, w: 1.3, d: n })], ...Array.from({ length: Math.floor(n / 1.3) }, (_, i) => [2 + i * 1.3, () => put(g, { k: 'tia', p: near(g, .25), r: .19, w: 1.05 })])],
  chot: (g, n) => Array.from({ length: n }, (_, i) => [i * 2.5, () => put(g, { k: 'chot', p: rnd(.62), r: .4 - i * .05, w: 2 - i * .12 })]),
};
const near = (g, d) => { const a = R() * TAU, p = [g.p[0] + Math.cos(a) * d, g.p[1] + Math.sin(a) * d], m = Math.hypot(...p); return m > .92 ? [p[0] / m * .92, p[1] / m * .92] : p; };
const put = (g, o) => g.L.push({ t: 0, ...o, w: o.w * g.slow });
const PLAN = [[], [['tia', 9], ['hang', 4], ['chot', 2]], [['tia', 10], ['hong', 4], ['cau', 4], ['chot', 2]], [['tia', 11], ['hang', 6], ['cau', 6], ['hong', 4], ['chot', 3]], [['tia', 12], ['hang', 7], ['quet', 8], ['cau', 7], ['hong', 5], ['chot', 3]]];
/* o: {hero, r: cảnh giới sắp vào 1..4, shield, slow, name}; done(true|false|null) — null là tự bỏ */
function play(o) {
  return new Promise(done => {
    const el = document.createElement('div'); el.id = 'kiep'; el.innerHTML = `<canvas></canvas><div class="kt"><b></b><span class="kd"></span></div><div class="kh"></div><button class="qua">Bỏ</button><p class="kb"></p>`; document.querySelector('#app').append(el);
    const cv = el.querySelector('canvas'), c = cv.getContext('2d'), P = PLAN[o.r], who = o.hero ? 'uyen' : 'han', big = el.querySelector('.kb');
    const g = on = { p: [0, .25], v: [0, 0], L: [], r: o.r, life: 3, sh: o.shield || 0, slow: o.slow || 1, t: -2.6, wave: -1, q: [], inv: 0, shake: 0, over: 0, end: 0, face: 1, hit: 0 };
    V.fx.clear(); V.fx.rank = 0; let W = 0, H = 0, D = 1, k = 1, ox = 0, oy = 0, last = 0, raf = 0, man = null, said = 0;
    const size = () => { W = el.clientWidth; H = el.clientHeight; D = Math.min(3, devicePixelRatio || 1); cv.width = W * D; cv.height = H * D; k = Math.max(Math.min(W / SW, Math.max(H / 760, Math.min(W / 761, H / 430))), H / SH); if (SW * k > W * 1.25) k = W * 1.25 / SW; ox = (W - SW * k) / 2; oy = Math.min(0, H * .56 - CY * k); if (oy + SH * k < H) oy = H - SH * k; man = null; };
    const body = () => { if (man) return man; const s = V.lead.small(o.hero, o.from); if (!s) return null; const { im, q } = s, h = 118 * k * D, z = h / (q.bh || q.h); let a = im, w = im.width, y = im.height; while (w * .5 > q.w * z * 1.3) { const b = document.createElement('canvas'); b.width = w = w >> 1; b.height = y = y >> 1; b.getContext('2d').drawImage(a, 0, 0, w, y); a = b; } const b = document.createElement('canvas'); b.width = q.w * z; b.height = q.h * z; const x = b.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(a, 0, 0, b.width, b.height); return man = { a: b, ox: q.cx * z, oy: b.height - 3 }; };
    const pips = () => { el.querySelector('.kh').innerHTML = '<i></i>'.repeat(g.life) + '<i class="no"></i>'.repeat(Math.max(0, 3 - g.life)) + '<i class="sh"></i>'.repeat(g.sh); el.querySelector('.kd').innerHTML = P.map((_, i) => `<i class="${i < g.wave ? 'x' : i === g.wave ? 'on' : ''}"></i>`).join(''); };
    const say = (s, d = 1300) => { big.textContent = s; big.classList.remove('on'); void big.offsetWidth; big.style.animationDuration = d + 'ms'; big.classList.add('on'); };
    el.querySelector('.kt b').textContent = o.name; pips(); size(); addEventListener('resize', size); V.am.play('kiepden'); V.loi.kiep(who, 'truoc_' + ['lk', 'tc', 'kd', 'na', 'ht'][o.r]); say('Kéo ngón tay để né sét', 2400);
    let f = null; el.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; el.setPointerCapture(e.pointerId); f = [e.clientX, e.clientY, ...g.p]; }); el.addEventListener('pointermove', e => { if (!f || g.over) return; let u = f[2] + (e.clientX - f[0]) * 1.35 / (RX * k), v = f[3] + (e.clientY - f[1]) * 1.35 / (RY * k); const m = Math.hypot(u, v); if (m > .94) { u *= .94 / m; v *= .94 / m; f = [e.clientX, e.clientY, u, v]; } g.to = [u, v]; }); for (const n of ['pointerup', 'pointercancel']) el.addEventListener(n, () => { f = null; });
    const quit = r => { cancelAnimationFrame(raf); removeEventListener('resize', size); V.fx.clear(); on = null; el.classList.add('out'); setTimeout(() => el.remove(), 350); done(r); };
    el.querySelector('.qua').onclick = () => { if (!g.over) { g.over = 1; quit(null); } };
    const struck = () => { if (g.inv > 0 || g.over) return; g.inv = 1.1; g.shake = 1; g.hit = 1; V.am.play('dau'); if (g.sh) { g.sh--; V.fx.ring(X(g.p[0]), Y(g.p[1]), 70, '#8fd8ff'); } else g.life--; pips(); if (g.life <= 0) { g.over = 2; g.end = 0; say('Độ kiếp thất bại', 2200); V.loi.kiep(who, 'hong'); V.fx.bolt(X(g.p[0]), Y(g.p[1]), 1); } };
    const D2 = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), ang = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
    // có trúng không; z: đang đánh xuống
    const inside = (e, p) => e.k === 'tia' || e.k === 'cau' ? D2(e.p, p) < e.r : e.k === 'hang' ? Math.abs((e.ax ? p[0] : p[1]) - e.v) < e.h : e.k === 'hong' ? ang(Math.atan2(p[1], p[0]), e.a) > e.s && Math.hypot(...p) > .1 || Math.hypot(...p) <= .1 : e.k === 'chot' ? D2(e.p, p) > e.r : false;
    const boom = e => { V.am.play('kiep' + (1 + Math.min(3, e.k === 'chot' ? 3 : R() * 3 | 0)), .07); g.shake = Math.max(g.shake, e.k === 'tia' ? .3 : .6); const n = { tia: 1, hang: 3, hong: 7, chot: 11 }[e.k] || 0; if (e.k === 'tia') V.fx.bolt(X(e.p[0]), Y(e.p[1]), 1); else for (let i = 0, j = 0; i < n && j < 60; j++) { const p = e.k === 'hang' ? (u => e.ax ? [e.v, u] : [u, e.v])(-.7 + i * .7 + (R() - .5) * .3) : rnd(.92); if (Math.hypot(...p) > .95 || !inside(e, p)) { if (e.k === 'hang') i++; continue; } V.fx.bolt(X(p[0]), Y(p[1]), i % 3 === 0); i++; } };
    const under = dt => {
      for (const e of g.L) { const u = cl(e.t / e.w); c.save(); c.beginPath(); c.ellipse(CX, CY, RX * 1.02, RY * 1.02, 0, 0, TAU); c.clip(); c.translate(CX, CY); c.scale(RX, RY); const live = e.t >= e.w;
        c.fillStyle = `rgba(255,${70 - u * 40 | 0},48,${live ? 0 : .16 + .3 * u})`; c.strokeStyle = '#ff8a6a'; c.lineWidth = .012; c.globalAlpha = 1;
        if (e.k === 'tia') { c.beginPath(); c.arc(...e.p, e.r, 0, TAU); c.fill(); c.stroke(); c.beginPath(); c.arc(...e.p, e.r * u, 0, TAU); c.fill(); }
        else if (e.k === 'hang') { e.ax ? c.fillRect(e.v - e.h, -1.1, e.h * 2, 2.2) : c.fillRect(-1.1, e.v - e.h, 2.2, e.h * 2); }
        else if (e.k === 'hong') { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 1.1, e.a + e.s, e.a - e.s + TAU); c.closePath(); c.fill(); c.strokeStyle = '#7ff0d0'; c.lineWidth = .02; c.beginPath(); c.arc(0, 0, .97, e.a - e.s, e.a + e.s); c.stroke(); }
        else if (e.k === 'chot') { c.beginPath(); c.arc(0, 0, 1.1, 0, TAU); c.arc(...e.p, e.r, 0, TAU, true); c.fill(); c.strokeStyle = '#7ff0d0'; c.lineWidth = .02; c.beginPath(); c.arc(...e.p, e.r, 0, TAU); c.stroke(); }
        else if (e.k === 'quet') { for (let i = 0; i < e.n; i++) { c.save(); c.rotate(e.a + i * TAU / e.n); c.fillStyle = live ? 'rgba(150,140,255,.35)' : `rgba(255,60,48,${.2 + .3 * u})`; c.fillRect(.08, -.055, 1.1, .11); c.restore(); } }
        c.restore();
        if (e.k === 'cau') { const x = X(e.p[0]), y = Y(e.p[1]); V.fx.glow(c, x, y, 150, '#8a7aff', .9); V.fx.glow(c, x, y - 10, 62, '#e8e4ff', 1); if (R() < dt * 9) V.fx.zap(x, y - 8, 38); }
        if (e.k === 'quet' && live) for (let i = 0; i < e.n; i++) { const a = e.a + i * TAU / e.n, dx = Math.cos(a) * RX, dy = Math.sin(a) * RY; V.fx.beam(c, CX, CY, Math.atan2(dy, dx), Math.hypot(dx, dy), 46, '#a79cff', g.T); } }
    };
    let T = 0; const frame = now => {
      raf = requestAnimationFrame(frame); const dt = Math.min(.05, (now - (last || now)) / 1000); last = now; T += dt; g.T = T; const sl = g.over === 2 ? .35 : 1;
      if (g.to) { const a = 1 - Math.exp(-dt * 26), dx = (g.to[0] - g.p[0]) * a; if (Math.abs(dx) > .006) g.face = dx < 0 ? -1 : 1; g.p[0] += dx; g.p[1] += (g.to[1] - g.p[1]) * a; }
      g.t += dt * sl; g.inv -= dt; g.hit = Math.max(0, g.hit - dt * 3);
      if (!g.over) { while (g.q.length && g.q[0][0] <= g.t) g.q.shift()[1](); if (g.t > 0 && !g.q.length && !g.L.length) { if (++g.wave >= P.length) { g.over = 1; g.end = 0; pips(); say('Độ kiếp thành công', 2200); V.loi.kiep(who, 'duoc'); V.am.play('dotphat'); V.canh.pillar(X(g.p[0]), Y(g.p[1]), '#ffe6a0', 1.4); } else { g.t = -.9; pips(); const [w, n] = P[g.wave]; g.q = WAVES[w](g, n); if (g.wave === P.length - 1) say('Tia cuối: đứng vào vòng xanh', 1900); if (g.wave && !said && R() < .7) { said = 1; V.loi.kiep(who, 'trong'); } } } }
      else { g.end += dt; if (g.end > 2.5) return quit(g.over === 1); }
      for (let i = g.L.length; i--;) { const e = g.L[i]; e.t += dt * sl; if (e.k === 'cau') { if (e.t > e.w) { const a = Math.atan2(g.p[1] - e.p[1], g.p[0] - e.p[0]), q = .3 * dt * (1 + g.r * .06); e.p[0] += Math.cos(a) * q; e.p[1] += Math.sin(a) * q; if (inside(e, g.p)) struck(); } if (e.t > e.w + e.d || g.over) { V.fx.zap(X(e.p[0]), Y(e.p[1]), 60); g.L.splice(i, 1); } continue; }
        if (e.k === 'quet') { if (e.t > e.w) { e.a += e.s * dt * (.72 + g.r * .06); const m = Math.hypot(...g.p); if (m > .1) for (let j = 0; j < e.n; j++) { const d = ang(Math.atan2(g.p[1], g.p[0]), e.a + j * TAU / e.n); if (d < 1.5 && Math.sin(d) * m < .085) struck(); } } if (e.t > e.w + e.d || g.over) g.L.splice(i, 1); continue; }
        if (e.t >= e.w) { if (!g.over) { boom(e); if (inside(e, g.p)) struck(); } g.L.splice(i, 1); } }
      c.setTransform(D, 0, 0, D, 0, 0); c.fillStyle = '#0b0d18'; c.fillRect(0, 0, W, H); const im = V.get('kiep'); g.shake = Math.max(0, g.shake - dt * 3); const sx = V.fx.still ? 0 : Math.sin(T * 91) * 5 * g.shake, sy = V.fx.still ? 0 : Math.cos(T * 77) * 4 * g.shake;
      c.setTransform(D * k, 0, 0, D * k, (ox + sx) * D, (oy + sy) * D); if (im) V.trai(c, im, -120, -135, 761, 1223, 0, SH, -ox / k, (W - ox) / k); /* mặt đài trong tranh nằm đúng ở CX, CY, RX, RY */
      under(dt); V.fx.under(c, dt); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
      const b = body(), x = X(g.p[0]), y = Y(g.p[1]); V.fx.glow(c, x, y, 130, o.hero ? '#9ad8ff' : '#8affc8', .35 + .1 * Math.sin(T * 3)); c.fillStyle = '#05080c66'; c.beginPath(); c.ellipse(x, y, 26, 9, 0, 0, TAU); c.fill();
      if (b) { c.save(); c.setTransform(g.face, 0, 0, 1, (x * k + ox + sx) * D, (y * k + oy + sy) * D); if (g.over === 2) c.rotate(-1.35 * cl(g.end * 2.4)); if (g.inv > 0 && !g.over && (T * 14 & 1)) c.globalAlpha = .45; c.drawImage(b.a, -b.ox, -b.oy); if (g.hit > 0) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = g.hit * .6; c.drawImage(b.a, -b.ox, -b.oy); } c.restore(); }
      if (g.sh) V.fx.shield(c, x, y - 52, '#7fc4ff', T, g.hit); V.fx.over(c, dt); V.canh.light(c, dt); c.setTransform(D, 0, 0, D, 0, 0); V.fx.screen(c, W, H, dt);
    }; V.get('kiep'); raf = requestAnimationFrame(frame);
  });
}
V.kiep = { play, get on() { return on; } };
}
