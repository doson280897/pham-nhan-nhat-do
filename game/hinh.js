/* người đứng trong màn thông tin đồng hành, linh thú: thở nhẹ, vạt áo lay; hào quang dày theo số linh căn, mỗi sao mở thêm một lớp.
   1 sao: quầng dưới chân. 2: hạt sáng bay lên. 3: trận đồ xoay dưới chân. 4: hai dải linh khí quấn quanh. 5: vòng sáng sau đầu và cột sáng */
(() => {
const V = window.Ve, T = Math.PI * 2, bag = {}, im = {};
const mk = (k, w, h, f) => { if (bag[k]) return bag[k]; const a = document.createElement('canvas'); a.width = w; a.height = h; f(a.getContext('2d')); return bag[k] = a; };
const glow = col => mk('g' + col, 128, 128, g => { const G = g.createRadialGradient(64, 64, 0, 64, 64, 64); G.addColorStop(0, col); G.addColorStop(.35, col + '88'); G.addColorStop(1, col + '00'); g.fillStyle = G; g.fillRect(0, 0, 128, 128); });
const spark = col => mk('s' + col, 32, 32, g => { const G = g.createRadialGradient(16, 16, 0, 16, 16, 16); G.addColorStop(0, '#fff'); G.addColorStop(.22, col); G.addColorStop(1, col + '00'); g.fillStyle = G; g.fillRect(0, 0, 32, 32); });
const rays = col => mk('r' + col, 512, 512, g => { g.translate(256, 256); for (let i = 0; i < 22; i++) { const a = i * 2.399, w = .035 + i % 4 * .018, l = 170 + i * 37 % 86, G = g.createRadialGradient(0, 0, 30, 0, 0, l); G.addColorStop(0, col + '00'); G.addColorStop(.3, col + '66'); G.addColorStop(1, col + '00'); g.fillStyle = G; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, l, a - w, a + w); g.fill(); } });
const tran = col => mk('t' + col, 512, 512, g => { g.translate(256, 256); g.strokeStyle = col; g.shadowColor = col; g.shadowBlur = 9; for (const [r, w] of [[240, 3], [224, 1.4], [150, 2], [92, 1.4]]) { g.lineWidth = w; g.beginPath(); g.arc(0, 0, r, 0, T); g.stroke(); } g.lineWidth = 1.6; for (let k = 0; k < 2; k++) { g.beginPath(); for (let i = 0; i <= 4; i++) { const a = i * T / 4 + k * T / 8; g.lineTo(Math.cos(a) * 224, Math.sin(a) * 224); } g.stroke(); } g.lineWidth = 4; for (let i = 0; i < 24; i++) { g.save(); g.rotate(i * T / 24); for (let j = 0; j < 3; j++) if ((i * 7 + j * 3) % 5) { g.beginPath(); g.moveTo(-9, -(170 + j * 14)); g.lineTo(9, -(170 + j * 14)); g.stroke(); } g.restore(); } });
const vong = col => mk('v' + col, 384, 384, g => { g.translate(192, 192); g.strokeStyle = col; g.shadowColor = col; g.shadowBlur = 14; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 150, 0, T); g.stroke(); g.lineWidth = 1.2; g.beginPath(); g.arc(0, 0, 134, 0, T); g.stroke(); g.fillStyle = col; for (let i = 0; i < 32; i++) { g.save(); g.rotate(i * T / 32); const l = i % 4 ? 9 : 24; g.beginPath(); g.moveTo(-3, -153); g.lineTo(0, -153 - l); g.lineTo(3, -153); g.fill(); g.restore(); } });
const cot = col => mk('c' + col, 64, 256, g => { const G = g.createLinearGradient(0, 0, 64, 0); G.addColorStop(0, col + '00'); G.addColorStop(.5, col + '99'); G.addColorStop(1, col + '00'); g.fillStyle = G; g.fillRect(0, 0, 64, 256); g.globalCompositeOperation = 'destination-in'; const F = g.createLinearGradient(0, 0, 0, 256); F.addColorStop(0, '#0000'); F.addColorStop(.6, '#000a'); F.addColorStop(.86, '#000'); F.addColorStop(1, '#0000'); g.fillStyle = F; g.fillRect(0, 0, 64, 256); });
const pic = n => { const s = im[n]; if (s) return s.ok ? s : null; const i = new Image(), o = im[n] = { i, ok: 0 }; i.onload = () => { o.ok = 1; }; i.onerror = () => { delete im[n]; }; i.src = `${D9(n)}`; return null; };
/* o: tên ảnh, màu phẩm, màu từng linh căn, số linh căn n, số sao, thú, đứng yên, bung (vừa lên sao) */
function play(cv, o) {
  const c = cv.getContext('2d'), D = Math.min(3, devicePixelRatio || 1); let last = 0, t = Math.random() * 9, bung = o.bung ? 1 : 0, hien = o.san ? 1 : 0;
  const S = o.sao || 1, n = o.n || 1, col = o.col, C = o.cols?.length ? o.cols : [col], vang = '#e9bd62';
  const loop = now => {
    if (!cv.isConnected) return; requestAnimationFrame(loop);
    const dt = Math.min(.05, (now - (last || now)) / 1000); last = now; if (!o.calm) t += dt; bung = Math.max(0, bung - dt / 1.5);
    const W = cv.clientWidth, H = cv.clientHeight; if (!W) return; if (cv.width !== Math.round(W * D) || cv.height !== Math.round(H * D)) { cv.width = Math.round(W * D); cv.height = Math.round(H * D); }
    c.setTransform(D, 0, 0, D, 0, 0); c.clearRect(0, 0, W, H); c.imageSmoothingQuality = 'high';
    const x = W * (o.gon ? .5 : .34), y = H * (o.gon ? .93 : H < 620 ? .69 : .72), h0 = H * (o.gon ? .84 : H < 620 ? .5 : .54), p = pic(o.im), z = p ? Math.min(o.thu ? 9 : h0 / p.i.height, W * (o.gon ? .94 : o.thu ? .6 : .66) / p.i.width, o.thu ? h0 * (o.gon ? .9 : .7) / p.i.height : 9) : 1, w = p ? p.i.width * z : 0, h = p ? p.i.height * z : h0, tho = Math.sin(t * 1.7), bay = o.thu ? 5 + Math.sin(t * 1.5) * 4 : 0, giua = y - h * .55; hien = p ? Math.min(o.mo ? .45 : 1, hien + dt * 4) : 0;
    const put = (s, X, Y, a, b, al) => { if (al <= 0) return; c.globalAlpha = Math.min(1, al); c.drawImage(s, X - a / 2, Y - b / 2, a, b); };
    c.globalCompositeOperation = 'lighter';
    // sau lưng: quầng theo phẩm
    put(glow(col), x, giua, h0 * (.8 + n * .09), h0 * (1 + n * .08), .12 + n * .035 + tho * .02);
    if (n > 2) C.forEach((k, i) => { const a = t * .35 + i * T / C.length; put(glow(k), x + Math.cos(a) * h0 * .17, giua + Math.sin(a) * h0 * .2, h0 * .55, h0 * .55, .1 + n * .02); });
    if (n > 3) { c.save(); c.translate(x, giua - h * .1); c.rotate(t * .06); put(rays(col), 0, 0, h0 * 1.35, h0 * 1.35, .1 + n * .02); c.rotate(-t * .13); put(rays(col), 0, 0, h0 * 1.1, h0 * 1.1, .1); c.restore(); }
    if (S > 4) { put(cot(vang), x, y - h0 * .62, h0 * .62, h0 * 1.3, .5 + tho * .07); const r = h0 * (o.thu ? .8 : .42); c.save(); c.translate(x, o.thu ? giua : y - h * .885); c.rotate(t * .16); put(vong(vang), 0, 0, r, r, .72 + tho * .1); c.restore(); }
    if (bung > 0) { put(cot(vang), x, y - h0 * .6, h0 * (.5 + .5 * bung), h0 * 1.4, bung); put(glow(vang), x, giua, h0 * 1.5, h0 * 1.5, bung * .7); } // vừa lên sao: sáng bừng phía sau, không che người
    // dưới chân: trận đồ dẹt theo mặt đất
    put(glow(col), x, y, h0 * .85, h0 * .17, .55 + tho * .08);
    if (S > 2) { c.save(); c.translate(x, y); c.scale(1, .25); c.rotate(t * .22); put(tran(S > 4 ? vang : col), 0, 0, h0 * .8, h0 * .8, .75); if (S > 3) { c.rotate(-t * .5); put(tran(col), 0, 0, h0 * .46, h0 * .46, .6); } c.restore(); }
    const dai = truoc => { if (S < 4) return; for (let k = 0; k < 2; k++) for (let i = 0; i < 34; i++) { const a = t * 1.25 + k * Math.PI - i * .06, s = Math.sin(a); if (s > 0 !== truoc) continue; const f = 1 - i / 34, Y = y - h * (.4 + k * .2) + (k ? -1 : 1) * Math.cos(a) * h0 * .11 + s * h0 * .05; put(spark(C[(k + (S > 4 ? i >> 3 : 0)) % C.length]), x + Math.cos(a) * h0 * .27, Y, 5 + f * 11, 5 + f * 11, f * .7); } };
    const hat = truoc => { if (S < 2) return; const N = 8 + S * 5; for (let i = truoc ? 0 : 1; i < N; i += 2) { const f = (t * (.1 + i % 4 * .028) + i * .377) % 1, a = i * 2.4 + t * .3, r = h0 * (.12 + i % 5 * .045), q = 3 + i % 3 * 2.4; put(spark(C[i % C.length]), x + Math.cos(a) * r, y - f * h0 * 1.02, q, q, Math.sin(f * Math.PI) * .9); } };
    dai(false); hat(false);
    c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
    if (p) { c.globalAlpha = .55 * hien; c.fillStyle = '#000'; c.beginPath(); c.ellipse(x, y, w * .36, h0 * .022, 0, 0, T); c.fill(); c.globalAlpha = hien;
      const R = o.thu ? 1 : 150, sh = p.i.height / R, x0 = x - w / 2, y0 = y - h - bay;
      if (o.thu) { c.save(); c.translate(x, y - bay); c.rotate(Math.sin(t * .9) * .018); c.scale(1 - tho * .006, 1 + tho * .012); c.drawImage(p.i, -w / 2, -h, w, h); c.restore(); }
      else for (let i = 0; i < R; i++) { const u = i / R, tren = Math.max(0, 1 - u / .5), vat = u > .5 && u < .96 ? Math.sin((u - .5) / .46 * Math.PI) : 0, dx = Math.sin(t * .8) * h * .0042 * tren * tren + Math.sin(t * 1.5 - u * 9) * h * .0036 * vat, dy = -tho * h * .0032 * Math.min(1, Math.max(0, (.62 - u) / .4)), g = 1 + tho * .004 * Math.max(0, 1 - Math.abs(u - .27) / .13); c.drawImage(p.i, 0, i * sh, p.i.width, sh + .8, x0 + dx - w * (g - 1) / 2, y0 + i * h / R + dy, w * g, h / R + .8); }
    }
    c.globalCompositeOperation = 'lighter'; dai(true); hat(true);
    if (bung > 0) { const u = 1 - bung, r = h0 * (.3 + u * 1.5); c.save(); c.translate(x, y); c.scale(1, .28); put(tran(vang), 0, 0, r, r, bung * 1.3); c.restore(); }
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  };
  requestAnimationFrame(loop);
}
/* hào quang gọn cho người đứng trong đội hình, cùng luật với màn thông tin: h là chiều cao người */
function nen(c, x, y, h, o, t) {
  const put = (s, X, Y, a, b, al) => { if (al > .004) { c.globalAlpha = Math.min(1, al); c.drawImage(s, X - a / 2, Y - b / 2, a, b); } }, S = o.sao, n = o.n, col = o.col, vang = '#e9bd62', C = o.cols, th = Math.sin(t * 1.7 + x);
  c.save(); c.globalCompositeOperation = 'lighter';
  put(glow(col), x, y - h * .5, h * (.7 + n * .08), h * (.95 + n * .07), .1 + n * .05 + th * .02); put(glow(col), x, y, h * .95, h * .22, .5 + th * .08);
  if (n > 3) { c.save(); c.translate(x, y - h * .6); c.rotate(t * .08); put(rays(col), 0, 0, h * 1.2, h * 1.2, .3); c.restore(); }
  if (S > 4) { c.save(); c.translate(x, y - h * .88); c.rotate(t * .16); put(vong(vang), 0, 0, h * .42, h * .42, .75); c.restore(); }
  if (S > 2) { c.save(); c.translate(x, y); c.scale(1, .27); c.rotate(t * .25); put(tran(S > 4 ? vang : col), 0, 0, h * .86, h * .86, .8); c.restore(); }
  if (S > 1) for (let i = 0; i < 2 + S * 2; i++) { const f = (t * (.12 + i % 3 * .03) + i * .377) % 1, a = i * 2.4 + t * .3; put(spark(C[i % C.length]), x + Math.cos(a) * h * (.16 + i % 3 * .07), y - f * h, 3 + i % 2 * 1.6, 3 + i % 2 * 1.6, Math.sin(f * Math.PI) * .85); }
  c.restore();
}
// trận đồ lớn nối sáu chỗ đứng
const tranDo = (c, x, y, w, h, t, col) => { c.save(); c.globalCompositeOperation = 'lighter'; c.translate(x, y); c.scale(1, h / w); c.rotate(t * .035); c.globalAlpha = .3 + .06 * Math.sin(t); c.drawImage(tran(col), -w / 2, -w / 2, w, w); c.restore(); };
V.hinh = { play, nen, tranDo, pic, glow };
})();
