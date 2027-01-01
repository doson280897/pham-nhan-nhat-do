/* Vẽ phù: tô theo nét mờ trên giấy bằng một ngón tay. Nét nào lệch xa hay nhấc tay giữa chừng thì tô lại nét đó, không mất gì.
   Tô xong mới trừ nguyên liệu; nét đều tay thì được hai tấm. */
(() => {
  const V = window.Ve, NET = { // nét phù trong khung 100 x 160
    hoa: ['M50 150C14 148 6 112 26 88C30 104 38 100 36 82C32 54 50 42 52 10C76 34 66 56 78 76C82 72 82 66 80 58C102 92 90 146 50 150Z', 'M50 134C34 118 62 108 48 90S58 70 54 58'],
    kim: ['M50 12L86 32V84Q86 122 50 148Q14 122 14 84V32Z', 'M50 34V124', 'M30 58Q50 74 70 58'],
    dinh: ['M50 10V150', 'M18 46L82 114', 'M82 46L18 114', 'M30 24Q50 44 70 24'],
    tu: ['M50 84C58 76 68 88 56 97S28 94 31 72 62 44 79 64 84 124 50 134 7 104 15 64 52 14 88 24'],
  }, MUC = { hoa: '#b3200e', kim: '#a06a08', dinh: '#1d3f7a', tu: '#12705c' }, mau = {};
  const diem = k => mau[k] ||= NET[k].map(d => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d); const L = p.getTotalLength(), n = Math.round(L / 2.2); return Array.from({ length: n + 1 }, (_, i) => { const q = p.getPointAtLength(L * i / n); return [q.x, q.y]; }); });
  let S = null;
  /* giấy trên tranh nền: phần của tranh, tranh phủ kín màn */
  const GIAY = { x: .525, y: .45, w: .54, W: 864, H: 1536 };
  function khung(cv) { const w = cv.clientWidth, h = cv.clientHeight, k = Math.max(w / GIAY.W, h / GIAY.H), pw = Math.min(GIAY.w * GIAY.W * k, w * .74), s = Math.min(pw / 100, h * .5 / 160); return { s, x: w / 2 + (GIAY.x - .5) * GIAY.W * k - 50 * s, y: h / 2 + (GIAY.y - .5) * GIAY.H * k - 80 * s, w, h }; }
  function play(cv, o) { // o: k, duoc() còn vẽ được không, xong(dep)
    S = { cv, k: o.k, o, net: 0, i: 0, tay: null, lech: 0, dem: 0, t: 0, xong: 0, bui: [] };
    if (!cv.dataset.v) { cv.dataset.v = 1; cv.addEventListener('pointerdown', xuong); cv.addEventListener('pointermove', keo); for (const e of ['pointerup', 'pointercancel']) cv.addEventListener(e, nhac); requestAnimationFrame(ve); }
  }
  const cho = e => { const r = S.cv.getBoundingClientRect(), K = khung(S.cv), z = r.width / S.cv.clientWidth || 1; return [((e.clientX - r.left) / z - K.x) / K.s, ((e.clientY - r.top) / z - K.y) / K.s, K.s]; };
  const xuong = e => { if (!S || S.xong || S.tay !== null || !S.o.duoc()) return; const [x, y, s] = cho(e), P = diem(S.k)[S.net]; if (Math.hypot(x - P[0][0], y - P[0][1]) * s > 46) return; S.tay = e.pointerId; S.i = 0; S.l0 = S.lech; S.d0 = S.dem; try { S.cv.setPointerCapture(e.pointerId); } catch {} di(x, y, s); };
  const keo = e => { if (S && e.pointerId === S.tay) for (const v of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) { const [x, y, s] = cho(v); if (S.tay !== null) di(x, y, s); } };
  const lai = () => { S.tay = null; S.i = 0; S.lech = S.l0; S.dem = S.d0; };
  const nhac = e => { if (S && e.pointerId === S.tay) lai(); };
  function di(x, y, s) {
    const P = diem(S.k)[S.net]; let d = Math.hypot(x - P[S.i][0], y - P[S.i][1]) * s, j = S.i;
    for (let i = S.i; i < Math.min(P.length, S.i + 14); i++) { const e = Math.hypot(x - P[i][0], y - P[i][1]) * s; if (e <= d) { d = e; j = i; } }
    if (d > 62) return lai(); S.i = j; S.lech += d; S.dem++;
    if (S.bui.length < 60) S.bui.push({ x: P[j][0], y: P[j][1], a: Math.random() * 6.28, t: 0 });
    if (j >= P.length - 2) { S.tay = null; S.net++; S.i = 0; window.navigator.vibrate?.(8); if (S.net >= NET[S.k].length) { S.xong = .001; const dep = S.lech / Math.max(1, S.dem) < 10; S.dep = dep; setTimeout(() => { if (!S) return; const o = S.o; S.net = S.i = S.xong = S.lech = S.dem = 0; o.xong(dep); }, 900); } }
  }
  function net(c, P, a, b, w, col) { // bút lông: đậm ở giữa nét, thanh ở hai đầu
    c.strokeStyle = c.fillStyle = col; c.lineCap = 'round'; for (let i = a + 1; i <= b; i++) { const u = i / P.length; c.lineWidth = w * (.5 + .6 * Math.sin(Math.min(1, u * 1.15) * 2.9) + .1 * Math.sin(i * .9)); c.beginPath(); c.moveTo(...P[i - 1]); c.lineTo(...P[i]); c.stroke(); }
  }
  let luc = 0;
  function ve(now) {
    if (!S || !S.cv.isConnected) { S = null; return; } requestAnimationFrame(ve); const dt = Math.min(.05, (now - luc) / 1000); luc = now; S.t += dt; if (S.xong) S.xong += dt;
    const cv = S.cv, D = Math.min(3, devicePixelRatio || 1), K = khung(cv); if (cv.width !== Math.round(K.w * D)) { cv.width = Math.round(K.w * D); cv.height = Math.round(K.h * D); } const c = cv.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height); c.setTransform(D * K.s, 0, 0, D * K.s, K.x * D, K.y * D);
    const A = diem(S.k), col = MUC[S.k], ok = S.o.duoc(); c.globalAlpha = ok ? .24 : .12; for (let i = S.net; i < A.length; i++) { c.strokeStyle = col; c.lineWidth = 4.4; c.lineCap = c.lineJoin = 'round'; c.beginPath(); A[i].forEach((p, j) => j ? c.lineTo(...p) : c.moveTo(...p)); c.stroke(); }
    c.globalAlpha = .9; const het = S.xong ? A.length : S.net; for (let i = 0; i < het; i++) net(c, A[i], 0, A[i].length - 1, 5.4, col);
    if (!S.xong && ok) { const P = A[S.net], p = P[S.i]; if (S.i) net(c, P, 0, S.i, 5.4, col); const q = .5 + .5 * Math.sin(S.t * 5), g = c.createRadialGradient(p[0], p[1], 0, p[0], p[1], 9 + q * 3); g.addColorStop(0, '#fff6d0'); g.addColorStop(.3, '#ffc24acc'); g.addColorStop(1, '#ff8a2000'); c.globalAlpha = 1; c.fillStyle = g; c.beginPath(); c.arc(p[0], p[1], 12, 0, 7); c.fill();
      if (S.tay === null) { const u = S.t * .7 % 1.35, j = Math.min(P.length - 1, Math.round(Math.min(1, u) * P.length * .42)), r = P[j]; c.globalAlpha = .55 * Math.min(1, (1.35 - u) * 4); c.fillStyle = '#ffdc8a'; c.beginPath(); c.arc(r[0], r[1], 3, 0, 7); c.fill(); } }
    if (S.xong) { const u = Math.min(1, S.xong / .9); c.globalCompositeOperation = 'lighter'; c.globalAlpha = Math.sin(u * 3.14) * .9; for (const P of A) net(c, P, 0, P.length - 1, 3.4, S.dep ? '#ffdb7a' : '#d99a4a'); c.globalCompositeOperation = 'source-over'; }
    for (const b of S.bui) { b.t += dt * 1.6; c.globalAlpha = Math.max(0, 1 - b.t) * .8; c.fillStyle = '#ffb84a'; c.beginPath(); c.arc(b.x + Math.cos(b.a) * b.t * 9, b.y + Math.sin(b.a) * b.t * 9 - b.t * 6, .9 * (1 - b.t * .5), 0, 7); c.fill(); } S.bui = S.bui.filter(b => b.t < 1); c.globalAlpha = 1;
  }
  V.phu = { play, diem, get s() { return S; }, khung, MUC };
})();
