// Lời thoại lồng tiếng: đọc am/loi.json, phát bằng thẻ audio (máy tắt chuông vẫn nghe được), hiện phụ đề khi nói. Mỗi lúc một giọng.
{
const V = window.Ve; let D = null, A = null, box = null, last = {}, tm = 0;
const load = () => fetch('audio/loi.json').then(r => r.json()).then(j => { D = j; }).catch(() => setTimeout(load, 8000));
if (document.readyState === 'complete') setTimeout(load, 1200); else addEventListener('load', () => setTimeout(load, 1200));
const hush = () => { clearTimeout(tm); if (A) { try { A.stop(); } catch {} A = null; } V.am?.nho(0); box?.classList.remove('on'); };
// các câu ngắn gộp trong một file, cắt ra lúc cần
const bags = {}, clip = async l => { if (l.u) return l.u; let b; if (l.p) { const [n, a, k] = l.p; b = (await (bags[n] ||= fetch('audio/' + n).then(r => r.arrayBuffer()).catch(e => { delete bags[n]; throw e; }))).slice(a, a + k); } else b = await fetch('audio/' + l.file).then(r => r.arrayBuffer()); return l.u = await new Promise((y, n) => V.am.C.decodeAudioData(b, y, n)); };
let busy = 0, said = -99, no = 0, rank = 0, cast = -99;
const now = () => performance.now() / 1000;
/* câu nói theo tình huống: đang có giọng khác thì thôi, hai câu cách nhau ít nhất 12 giây trừ câu quan trọng */
function moment(who, k, must) { const a = D?.tinh_huong?.[who]?.[k]; if (!a?.length || off() || now() < busy && !(must && rank < 3) || (!must && now() - said < 12)) return; speak(a[Math.random() * a.length | 0], false, must ? 3 : 0); }
/* thứ tự ưu tiên trong trận: 4 trùm, 3 mình sắp gục, 2 chiêu hợp thể, 1 đồng hành, 0 chiêu thường. Câu cao hơn được cắt câu thấp hơn */
const any = a => a?.length ? a[Math.random() * a.length | 0] : null, free = r => !off() && (now() >= busy || r > rank);
function trum(k, w) { const l = D?.boss?.[k]?.[w]; if (!l || !free(4)) return false; speak(l, false, 4); return true; }
function chieu(who, k, big) { const l = any(D?.chieu?.[who]?.[k]); if (!l || !free(big ? 2 : 0) || !big && now() - cast < 10) return; cast = now(); speak(l, true, big ? 2 : 0); }
function kiep(who, k) { const l = any(D?.do_kiep?.[who]?.[k]); if (l && !off()) speak(l, false, 4); }
function tiem(k) { const l = any(D?.chu_tiem?.[k]); if (l && !off()) speak(l, false, 1); }
// tải sẵn túi giọng của trùm và của đội đang theo, để lúc cần là có ngay
const ready = (boss, team) => { const L = [...Object.values(D?.boss?.[boss] || {}), ...team.flatMap(m => ['vao', 'giup', 'lo'].map(k => D?.dong_hanh?.[m]?.[k]))].filter(Boolean); (async () => { for (const l of L) await clip(l).catch(() => {}); })(); };
function mate(look, k, quiet) { const l = D?.dong_hanh?.[look]?.[k]; if (l && !off() && now() >= busy) speak(l, quiet, 1); }
/* lúc chọn nhân vật và hệ vũ khí. Giọng ở am/loi.json mục chon, thiếu thì vẫn hiện chữ */
const CHON = {
  han: { nguoi: 'Phàm Nhân', kiem: ['Kiếm trong tay, lòng mới yên.', 'kiem'], cung: ['Cách trăm bước, vẫn kịp giữ mạng.'], thuong: ['Một thương mở đường, không lùi nửa bước.'], quat: ['Quạt mở gió nổi, lui cả một đàn.'] },
  uyen: { nguoi: 'Phàm Nhân', kiem: ['Kiếm này nhẹ mà nhanh, hợp ý ta.', 'kiem'], cung: ['Đứng xa một chút, ta bắn cho mà xem.'], thuong: ['Đừng thấy ta gầy, thương này nặng lắm đó.'], quat: ['Phe phẩy một cái, bọn chúng bay hết.'] }
};
function chon(who, k) {
  if (off()) return; const c = CHON[who]; if (k === 'nguoi') return speak(D?.[who]?.find(l => l.realm === c.nguoi), false, 1);
  const [vi, da] = c[k], l = D?.chon?.[who]?.[k] || (da && D?.chieu?.[who]?.[da]?.[0]); speak(l || { vi, sec: 2.6 }, false, 1);
}
let off = () => false;
async function speak(l, quiet, r = 1) {
  hush(); if (!l) return; rank = r; said = now(); busy = said + l.sec + .3; const id = ++no, src = (l.p || l.file) && V.am.C && await clip(l).catch(() => null); if (id !== no) return; if (src) { V.am.nho(1); const a = A = V.am.C.createBufferSource(); a.buffer = src; a.connect(V.am.voi); a.onended = () => { if (A === a) { V.am.nho(0); A = null; } }; a.start(); }
  if (quiet) return; if (!box) { box = document.createElement('p'); box.id = 'sub'; box.setAttribute('role', 'status'); document.querySelector('#app').append(box); }
  box.textContent = l.vi; box.classList.add('on'); tm = setTimeout(hush, l.sec * 1000 + 1600);
}
/* chạm vào nhân vật: xoay vòng hai câu chung và câu của cảnh giới đang có, thỉnh thoảng nhắc lại câu cũ; không bao giờ lộ câu chưa tới */
function tap(who, realm, passed) {
  const a = D?.[who]?.filter(l => !l.when); if (!a?.length) return; const k = last[who] ||= { i: -1 }, g = a.filter(l => !l.realm), now = a.filter(l => l.realm === realm), old = a.filter(l => passed.includes(l.realm));
  const ring = [now[0], g[0], ...(old.length ? [old[Math.random() * old.length | 0]] : []), g[1]].filter(Boolean); k.i = (k.i + 1) % ring.length; speak(ring[k.i]);
}
/* cốt truyện: mỗi vùng một file giọng, mục lục ở am/truyen.json; line() trả câu thứ i của cảnh, warm() tải trước cả vùng */
let S = null; const tale = () => S ||= Promise.all(['audio/truyen.json', 'audio/truyen-nu.json'].map(f => fetch(f).then(r => r.json()))).then(a => Object.assign({}, ...a)).catch(() => { S = null; return {}; }), bagOf = k => 'truyen-' + (k[3] === 'd' ? 'nu-' : '') + k[0] + '.mp3', lines = {};
const line = async (k, i) => { const r = (await tale())[k]?.[i]; return r && (lines[k + i] ||= { p: [bagOf(k), r[0], r[1]], sec: r[2] }); };
const warm = k => { tale(); bags[bagOf(k)] ||= fetch('audio/' + bagOf(k)).then(r => r.arrayBuffer()).catch(() => { delete bags[bagOf(k)]; }); };
V.loi = { chon, trum, chieu, kiep, tiem, ready, line, warm, async tell(k, i) { const n = ++no; hush(); if (off()) return; const l = await line(k, i); if (n !== no || !l) return; speak(l, true); line(k, i + 1).then(x => x && V.am.C && clip(x)).catch(() => {}); }, moment, mate, set off(f) { off = f; }, stop() { no++; busy = 0; hush(); }, tap, speak, hush, get data() { return D; } };
}
