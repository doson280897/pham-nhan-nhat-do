/* tai.js: tải toàn bộ tài nguyên về máy để vào trận khỏi chờ mạng. Danh sách ở tai.json (máy ghi lúc đẩy): đường dẫn, dấu, số byte.
   Cất vào đúng kho và đúng khóa của sw.js: ảnh và âm thanh là địa chỉ + '?' + dấu, code là địa chỉ trơn. Không đụng bản lưu. */
{
const KHO = 'pn-1', GOC = new URL('./', location.href).href.split(/[?#]/)[0], CO = 'daocun1tai', theo = p => /^(images|audio)\//.test(p);
const khoa = (p, d) => theo(p) ? GOC + p + '?' + d : p === 'index.html' ? GOC : GOC + p, mb = n => (n / 1048576).toFixed(1).replace('.', ',');
const duoc = () => 'caches' in window && 'serviceWorker' in navigator && isSecureContext, nghi = ms => new Promise(r => setTimeout(r, ms));
let chay = null, ngam = false; const mat = new Set(); // file trên mạng không có: không tính là còn thiếu, kẻo tải hoài không hết
async function thieu() { // những file chưa có trong máy hoặc đã đổi dấu
  const so = await (await fetch('tai.json', { cache: 'no-cache' })).json(), c = await caches.open(KHO), co = new Set((await c.keys()).map(r => r.url)), L = [], tong = Object.values(so).reduce((a, x) => a + x[1], 0);
  const moi = (await window.ANH?.san)?.dau || {}; for (const p in moi) if (so[p]) so[p] = [moi[p], so[p][1], 1]; // ảnh người chơi tự đổi: nhờ sw.js tải và canh khuôn
  for (const p in so) if (!mat.has(p) && !co.has(new URL(khoa(p, so[p][0])).href)) L.push({ p, d: so[p][0], n: so[p][1], tu: so[p][2] });
  return { L, con: L.reduce((a, x) => a + x.n, 0), tong };
}
async function mot(x, c, cat, them) { // một file: thử ba lần, đủ byte mới cất. Có '?' thì sw.js không chen vào
  if (x.tu) { const r = await fetch(GOC + x.p, { signal: cat.signal }); await r.blob(); if (!r.ok) mat.add(x.p); them(x.n); return 'xong'; }
  for (let i = 0; ; i++) {
    let nhan = 0;
    try {
      const r = await fetch(GOC + x.p + '?' + x.d, { cache: 'no-cache', signal: cat.signal }); if (r.status === 404) { console.warn('thiếu file', x.p); mat.add(x.p); return 'bo'; } if (!r.ok) throw Error(r.status);
      const P = [], d = r.body.getReader(); for (;;) { const { done, value } = await d.read(); if (done) break; P.push(value); nhan += value.length; them(value.length); }
      if (nhan !== x.n && theo(x.p)) throw Error('thiếu byte');
      const k = khoa(x.p, x.d); await c.put(k, new Response(new Blob(P), { headers: { 'content-type': r.headers.get('content-type') || 'application/octet-stream', 'content-length': nhan } }));
      if (theo(x.p)) for (const q of await c.keys(GOC + x.p, { ignoreSearch: true })) if (q.url !== new URL(k).href) c.delete(q);
      return 'xong';
    } catch (e) { them(-nhan); if (e.name === 'QuotaExceededError' || cat.signal.aborted || i > 1) throw e; await nghi(700 * (i + 1) ** 2); }
  }
}
async function tai(bao) { // bốn file một lúc; bao(đã, tổng)
  const cat = chay = new AbortController(); let da = 0;
  try {
    const { L, con } = await thieu(), c = await caches.open(KHO), tu = L.slice(); bao(0, con);
    await Promise.all([0, 1, 2, 3].map(async () => { for (let x; (x = tu.shift()) && !cat.signal.aborted;) { await mot(x, c, cat, n => { da += n; if (!cat.signal.aborted) bao(da, con); }); } }));
    if (cat.signal.aborted) return 'dung'; try { localStorage.setItem(CO, '1'); } catch {} return 'xong';
  } catch (e) { const d = cat.signal.aborted; cat.abort(); return d ? 'dung' : e.name === 'QuotaExceededError' ? 'day' : 'mang'; } finally { if (chay === cat) chay = null; }
}
const dung = () => chay?.abort();
const sw = async () => { await navigator.serviceWorker.register('sw.js'); await Promise.race([navigator.serviceWorker.ready, nghi(10000)]); };
/* đã tải đủ rồi mà có bản mới: lúc rảnh ở sảnh thì tải ngầm file đổi dấu, từng file một, không khóa màn */
async function ngamTai(ranh) {
  if (ngam || chay || !duoc() || localStorage.getItem(CO) !== '1') return; ngam = true;
  try { const { L } = await thieu(), c = await caches.open(KHO), cat = new AbortController(); for (const x of L) { while (!ranh()) await nghi(3000); await mot(x, c, cat, () => {}); } } catch {} ngam = false;
}
window.TAI = { thieu, tai, dung, sw, duoc, mb, ngam: ngamTai, get ban() { return !!chay; } };
}
