/* chơi được khi mất mạng, mở lại nhanh. Code luôn hỏi mạng trước nên không bao giờ kẹt bản cũ.
   Ảnh: khuon.json giữ cỡ, chỗ đặt và dấu của từng ảnh gốc. Mỗi lần mở game hỏi GitHub danh sách ảnh đang có trên kho; tấm nào khác dấu gốc
   là người chơi đã đổi: tải về, tự tách nền, canh cho vừa khuôn cũ, ảnh nhỏ thì dán vào tấm gộp, rồi cất. Không cần ghi lại soMo hay tăng số bản.
   Nhạc và lời nói cất theo dấu trong anh.json. */
const KHO = 'pn-1', GOC = new URL('./', self.location).href, A = GOC + 'images/', NHA = /^(localhost|127\.)/.test(location.hostname);
const CAY = NHA ? GOC + 'cay-thu.json' : `https://api.github.com/repos/${location.hostname.split('.')[0]}/${location.pathname.split('/')[1]}/git/trees/main:game/images?recursive=1`;
let so = null; const nghi = ms => new Promise(r => setTimeout(r, ms));
// lấy một sổ: mạng trước, quá giờ hay hỏng thì dùng bản cất lần trước
const doc = (u, ms, san) => { const cu = () => caches.open(KHO).then(c => c.match(u)).then(r => r ? r.json() : null).catch(() => null);
  const moi = () => fetch(u, { cache: 'no-cache' }).then(async r => { if (!r.ok) throw 0; const c = await caches.open(KHO); await c.put(u, r.clone()); return r.json(); });
  const mang = () => Promise.race([moi(), nghi(ms).then(() => { throw 0; })]).catch(cu); return san ? cu().then(r => r || mang()) : mang(); }; // san: máy vừa đánh thức lại giữa chừng, dùng sổ đã hỏi lúc mở game
const docSo = async san => { const [am, kh, cay] = await Promise.all([doc(GOC + 'anh.json', 4000, san), doc(GOC + 'khuon.json', 4000, san), doc(CAY, 2500, san)]), K = kh?.anh || {}, chon = {};
  for (const x of cay?.tree || []) { const m = x.type === 'blob' && /^(.*?)\s*(?:\(\d+\))?\.(webp|png|jpe?g)$/i.exec(x.path); if (!m) continue; const b = m[1].toLowerCase(); if (!K[b]) continue; if (!chon[b] || /\.webp$/i.test(chon[b].f)) chon[b] = { f: x.path, d: x.sha.slice(0, 8) }; } // có cả webp cũ lẫn ảnh mới khác đuôi thì lấy ảnh mới
  const khac = b => !!chon[b] && chon[b].d !== K[b][7];
  return { am: am || {}, K, G: kh?.ghep || {}, chon, khac }; };
const soMo = () => so ||= docSo(true);
const dauAnh = (S, b) => { const k = S.K[b]; if (!k) return null; const doi = S.khac(b), man = (S.G[b] || []).filter(m => S.khac(m[0])); return { doi, man, d: (doi ? S.chon[b].d + 'k1' : k[7]) + man.map(m => '-' + S.chon[m[0]].d).join('') }; };
const shaGit = async b => { const n = new TextEncoder().encode('blob ' + b.byteLength + '\0'), a = new Uint8Array(n.length + b.byteLength); a.set(n); a.set(new Uint8Array(b), n.length); return [...new Uint8Array(await crypto.subtle.digest('SHA-1', a))].slice(0, 4).map(x => x.toString(16).padStart(2, '0')).join(''); };
const ban = (w, h) => { const c = new OffscreenCanvas(Math.max(1, Math.round(w)), Math.max(1, Math.round(h))), g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; return [c, g]; };
/* nền trơn một màu (xanh lá, trắng, xám...): loang từ mép vào, ăn hết nền, viền mềm. Nền không trơn thì để nguyên */
function tachNen(D, w, h) {
  const p = D.data, V = []; for (let x = 0; x < w; x += 3) V.push(x, (h - 1) * w + x); for (let y = 0; y < h; y += 3) V.push(y * w, y * w + w - 1);
  const giua = k => V.map(i => p[i * 4 + k]).sort((a, b) => a - b)[V.length >> 1], R = giua(0), G = giua(1), B = giua(2), xa = i => Math.hypot(p[i * 4] - R, p[i * 4 + 1] - G, p[i * 4 + 2] - B);
  if (V.filter(i => xa(i) < 48).length < V.length * .6) return false;
  const gat = Math.max(R, G, B) - Math.min(R, G, B) > 110, S = gat ? 90 : 34, M = gat ? 150 : 60, da = new Uint8Array(w * h), Q = new Int32Array(w * h); let n = 0, dau = 0;
  const them = i => { if (da[i]) return; const d = xa(i); if (d < M) { da[i] = d < S ? 2 : 1; if (d < S) Q[n++] = i; } };
  for (let x = 0; x < w; x++) { them(x); them((h - 1) * w + x); } for (let y = 0; y < h; y++) { them(y * w); them(y * w + w - 1); }
  while (dau < n) { const i = Q[dau++], x = i % w; if (x) them(i - 1); if (x < w - 1) them(i + 1); if (i >= w) them(i - w); if (i < w * h - w) them(i + w); }
  const kenh = [R, G, B].indexOf(Math.max(R, G, B));
  for (let i = 0; i < w * h; i++) { const d = gat || da[i] ? xa(i) : 999; if (da[i] === 2 || gat && d < S) p[i * 4 + 3] = 0; else if (da[i] === 1 || gat && d < M) p[i * 4 + 3] = Math.round(255 * (d - S) / (M - S));
    if (gat && p[i * 4 + 3]) { const o = [0, 1, 2].filter(k => k !== kenh), t = Math.max(p[i * 4 + o[0]], p[i * 4 + o[1]]); if (da[i] && p[i * 4 + kenh] > t) p[i * 4 + kenh] = t; } }
  return true;
}
/* đưa ảnh mới vào khuôn [rộng, cao, có nền trong, hộp hình x0 y0 x1 y1] của ảnh cũ */
async function vaoKhuon(blob, k, b) {
  const [W, H, trong, x0, y0, x1, y1] = k, im = await createImageBitmap(blob), z = Math.min(1, 1800 / Math.max(im.width, im.height)); let [c, g] = ban(im.width * z, im.height * z); g.drawImage(im, 0, 0, c.width, c.height); im.close?.();
  let w = c.width, h = c.height, sx = 0, sy = 0, sw = w, sh = h, tx = 0, ty = 0, tw = W, th = H; const [o, q] = ban(W, H);
  if (trong) {
    const D = g.getImageData(0, 0, w, h), p = D.data; let ho = 0; for (let i = 3; i < p.length; i += 4) if (p[i] < 128) ho++; if (ho < w * h * .01 && tachNen(D, w, h)) g.putImageData(D, 0, 0);
    let a = w, t = h, r = -1, d = -1; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (p[(y * w + x) * 4 + 3] > 24) { if (x < a) a = x; if (x > r) r = x; if (y < t) t = y; if (y > d) d = y; } if (r < 0) { a = t = 0; r = w - 1; d = h - 1; }
    sx = a; sy = t; sw = r - a + 1; sh = d - t + 1; const s = Math.min((x1 - x0) / sw, (y1 - y0) / sh); tw = sw * s; th = sh * s; tx = (x0 + x1 - tw) / 2; ty = /^(characters|companions|monsters|bosses|pets|maps)\//.test(b) ? y1 - th : (y0 + y1 - th) / 2; // người, thú: giữ chân ở chỗ cũ
  } else { const s = Math.max(W / w, H / h); sw = W / s; sh = H / s; sx = (w - sw) / 2; sy = (h - sh) / 2; q.fillStyle = '#000'; q.fillRect(0, 0, W, H); }
  while (sw > tw * 2.2) { const [c2, g2] = ban(sw / 2, sh / 2); g2.drawImage(c, sx, sy, sw, sh, 0, 0, c2.width, c2.height); c = c2; sx = sy = 0; sw = c2.width; sh = c2.height; } // thu nhỏ từng nửa cho nét
  q.drawImage(c, sx, sy, sw, sh, tx, ty, tw, th); return o;
}
const lay1 = async f => { const r = await fetch(A + f.split('/').map(encodeURIComponent).join('/'), { cache: 'no-cache' }); if (!r.ok) throw r; return r; };
/* người chơi cũ có sẵn ảnh ở đường dẫn cũ (img/, am/): dời sang tên mới, khỏi tải lại */
let cuKho = null; const khoCu = () => cuKho ||= (async () => { const c = await caches.open(KHO), L = (await c.keys()).map(r => r.url).filter(u => u.startsWith(GOC + 'img/') || u.startsWith(GOC + 'am/')); if (!L.length) return null; const t = await doc(GOC + 'cu.json', 5000); return t && { co: new Set(L), t }; })();
const doi1 = async (c, p, k) => { const o = await khoCu(); if (!o) return null; const t = /^audio\//.test(p) ? GOC + 'am/' + p.slice(6) + '?' + k.split('?')[1] : o.t[p] && GOC + 'img/' + o.t[p][0] + '?' + o.t[p][1]; if (!t || !o.co.has(t)) return null; const r = await c.match(t); if (!r) return null; await c.put(k, r.clone()); o.co.delete(t); c.delete(t); return r; };
async function chuyen() { const o = await khoCu(); if (!o) return; const c = await caches.open(KHO), S = await soMo(); for (const p in o.t) { const b = p.slice(7).replace(/\.\w+$/, ''), d = dauAnh(S, b); if (d ? !d.doi && !d.man.length : S.am[p]) await doi1(c, p, GOC + p + '?' + (d ? d.d : S.am[p])); } for (const p in S.am) if (/^audio\//.test(p)) await doi1(c, p, GOC + p + '?' + S.am[p]); for (const u of o.co) await c.delete(u); cuKho = Promise.resolve(null); }
/* dọn bản cũ: file đã đổi tên, đổi thư mục hay bỏ hẳn thì xóa khỏi máy. Chỉ dọn khi hỏi được mạng tai.json, và giữ mọi thứ còn tên trong bất kỳ sổ nào.
   Chỉ đụng kho ảnh, nhạc, code; bản lưu nằm ở localStorage nên không dính tới */
async function don() {
  const r = await fetch(GOC + 'tai.json', { cache: 'no-cache' }); if (!r.ok) return; const T = await r.json(), S = await soMo(); if (!T['index.html'] || !T['main.js'] || Object.keys(S.K).length < 50) return; // sổ lạ thì thôi
  const c = await caches.open(KHO), L = await c.keys(), co = new Set(L.map(q => q.url)), anhCua = p => p.startsWith('images/') && p.endsWith('.webp') ? p.slice(7, -5) : '', giu = p => !p || p in T || p in S.am || p === 'anh.json' || p === 'khuon.json' || !!S.K[anhCua(p)];
  for (const q of L) {
    const u = q.url; if (u === CAY || u.startsWith(GOC + 'img/') || u.startsWith(GOC + 'am/')) continue; // hai thư mục đời đầu: chuyen() dời sang tên mới rồi tự xóa
    let p = null; if (u.startsWith(GOC)) try { p = decodeURIComponent(u.slice(GOC.length).split(/[?#]/)[0]); } catch {}
    const d = p && (dauAnh(S, anhCua(p))?.d || S.am[p]), m = d && new URL(p.split('/').map(encodeURIComponent).join('/'), GOC).href + '?' + d;
    if (p === null || !giu(p) || m && m !== u && co.has(m)) await c.delete(q); // m: bản đúng dấu đã có thì bản dấu cũ là thừa
  }
}
const cat = async (c, u, k, r) => { const l = await c.keys(u, { ignoreSearch: true }); await c.put(k, r); for (const x of l) if (x.url !== k) c.delete(x); };
async function anh(u) {
  const c = await caches.open(KHO), p = decodeURIComponent(u.pathname.slice(new URL(GOC).pathname.length)), S = await soMo(), b = p.startsWith('images/') ? p.slice(7).replace(/\.webp$/, '') : '', D = b && dauAnh(S, b), d = D ? D.d : S.am[p], k = u.href + '?' + (d || 0);
  const o = await c.match(k) || d && !(D && (D.doi || D.man.length)) && await doi1(c, p, k); if (o && d) return o;
  const cu = () => c.match(u.href, { ignoreSearch: true });
  try {
    if (!D) { const r = await fetch(u.href, { cache: 'no-cache' }); if (r.status === 200 && r.type === 'basic') { const s = r.clone(); (d ? cat(c, u.href, k, s) : c.put(k, s)).catch(() => {}); return r; } return o || r; }
    const K = S.K[b]; let r, f = S.chon[b]?.f || b + '.webp'; try { r = await lay1(f); } catch (e) { if (f === b + '.webp') throw e; r = await lay1(b + '.webp'); } // ảnh mới chưa lên mạng kịp: dùng tạm ảnh cũ
    const B = await r.clone().arrayBuffer(), s = await shaGit(B); let du = s === (S.chon[b]?.d || K[7]), khung = null; if (s === K[7] && !D.man.length) { if (du) cat(c, u.href, k, r.clone()).catch(() => {}); return r; }
    try {
      khung = s === K[7] ? null : await vaoKhuon(new Blob([B]), K, b); if (!khung) { const [x, g] = ban(K[0], K[1]), i = await createImageBitmap(new Blob([B])); g.drawImage(i, 0, 0); khung = x; }
      const g = khung.getContext('2d'); for (const [m, x, y, w, h] of D.man) { const q = await lay1(S.chon[m].f).catch(() => null); if (!q) { du = false; continue; } const e = await q.arrayBuffer(); if (await shaGit(e) !== S.chon[m].d) du = false; const i = await vaoKhuon(new Blob([e]), S.K[m], m); g.clearRect(x, y, w, h); g.drawImage(i, x, y, w, h); }
      let t = await khung.convertToBlob({ type: 'image/webp', quality: .92 }); const R = new Response(t, { headers: { 'content-type': t.type } }); if (du) cat(c, u.href, k, R.clone()).catch(() => {}); return R;
    } catch (e) { console.warn('không đọc được ảnh mới', b, e); return await cu() || (s === K[7] ? r : await lay1(b + '.webp').catch(() => r)); }
  } catch (e) { return o || await cu() || (e instanceof Response ? e : Response.error()); }
}
/* trang hỏi: tấm nào người chơi đã đổi (doi), dấu mới của tấm đó (dau), tấm bước đi nào phải bỏ vì chỉ mới đổi hình đứng (dung) */
const soAnh = async () => { const S = await soMo(); await chuyen().catch(() => {}); const doi = Object.keys(S.chon).filter(S.khac), D = new Set(doi), dau = {}, dung = []; for (const b in S.K) { const d = dauAnh(S, b); if (d.doi || d.man.length) dau['images/' + b + '.webp'] = d.d; }
  for (const b of doi) { const g = /^(.*?)(battle-stand|-stand)$/.exec(b); if (!g) continue; const w = g[1] + (g[2][0] === '-' ? '-walk-1' : 'walk-1'); if (S.K[w] && !D.has(w)) for (const t in S.G) if (S.G[t].some(m => m[0] === w)) dung.push(t); }
  return new Response(JSON.stringify({ doi, dau, dung }), { headers: { 'content-type': 'application/json' } }); };
self.addEventListener('install', () => { self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('pn-') && x !== KHO).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET' || !u.href.startsWith(GOC) || u.search && q.mode !== 'navigate' || q.headers.has('range') || u.pathname.endsWith('/tai.json')) return;
  if (q.mode === 'navigate') so = docSo(); // mỗi lần mở game hỏi lại có ảnh nào mới
  if (u.href === A + 'so.json') { const a = soAnh(); e.respondWith(a); e.waitUntil(a.then(don).catch(() => {})); return; }
  if (/\.(webp|jpg|png|woff2)$/.test(u.pathname) || /\/(audio|images)\//.test(u.pathname)) { e.respondWith(anh(u)); return; }
  const cat1 = r => { if (r && r.status === 200 && r.type === 'basic') { const b = r.clone(); caches.open(KHO).then(c => c.put(q.mode === 'navigate' ? GOC : q.url, b)).catch(() => {}); } return r; }; // trang chính cất một chỗ, dù địa chỉ có thêm đuôi
  // hỏi lại máy chủ từng file code: bộ nhớ tạm của trình duyệt giữ bản cũ 10 phút, trộn file cũ với file mới là hỏng
  e.respondWith((q.mode === 'navigate' ? fetch(u.href, { cache: 'no-cache' }).then(r => r.redirected ? fetch(q) : r) : fetch(q, { cache: 'no-cache' })).then(cat1).catch(() => caches.open(KHO).then(c => c.match(q.mode === 'navigate' ? GOC : q.url, { ignoreSearch: q.mode !== 'navigate' })).then(o => o || (q.mode === 'navigate' ? caches.open(KHO).then(c => c.match(GOC)) : null) || Response.error())));
});
