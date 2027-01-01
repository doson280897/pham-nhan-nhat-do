# Lắp san.js (đo màn thật, tự co giãn) và Động phủ tách vật vào game/. Chạy từ thư mục gốc:
#   python -X utf8 tu-web/giao-dien/va-san.py            Chạy lại bao nhiêu lần cũng được.
import pathlib, shutil, sys
day = pathlib.Path(__file__).resolve().parent; game = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else day.parent.parent / 'game'
def doc(p): b = p.read_bytes().decode('utf-8'); return b.replace('\r\n', '\n'), '\r\n' if '\r\n' in b else '\n'
m, nl = doc(game / 'main.js'); t, nt = doc(game / 'index.html'); loi = []
def doi(a, b, dau=None):
    global m
    if (dau or b) in m: return
    if m.count(a) != 1: loi.append(a[:110]); return
    m = m.replace(a, b)
# 1. Động phủ: chỗ đứng lấy từ Ve.san.dp()
i = m.find('const caveT = () =>'); j = m.find('\n', i)
if 'V.san.dp(' not in m:
    if i < 0: loi.append('const caveT')
    else: m = m[:i] + "const caveT = () => V.san.dp(!!L.kyMo?.(st)); // chỗ đứng từng vật tính từ khoảng trống thật, xem san.js" + m[j:]
doi("return CAVE.filter(c => c[6]()).map(([a, n, x, y, w, h]) => `<button class=\"spot cave\" style=\"left:${t.x + x * t.s}px;top:${t.y + (y - h / 2) * t.s}px;width:${w * t.s}px;height:${(h + 26) * t.s}px\" data-a=\"${a}\">",
    "return CAVE.filter(c => c[6]()).map(([a, n]) => { const [x, y, w] = t.v[a].r; return `<button class=\"spot cave\" style=\"left:${x + w / 2}px;top:${y}px;width:${w}px;height:${t.v[a].chu + t.cl - y}px;--f:${t.f}px\" data-a=\"${a}\">", 't.v[a].chu')
k = m.find('t.v[a].chu + t.cl'); e = m.find("</button>`).join('');", k)
if k > 0 and 0 < e - k < 400: m = m[:e] + "</button>`; }).join('');" + m[e + len("</button>`).join('');"):]
doi("V.scene(g, cave ? 'd' : tab === 'pt'", "cave ? dongVe(g) : V.scene(g, tab === 'pt'", 'cave ? dongVe(g)')
doi("W, H, cave ? .72 : tab === 'pt' ? .74", "W, H, tab === 'pt' ? .74", "W, H, tab === 'pt' ? .74")
doi("for (const [, , x, y, w, , open] of CAVE) if (!open()) { const X = ok.x + x * ok.s, Y = ok.y + y * ok.s, G = g.createRadialGradient(X, Y, 8, X, Y, w * ok.s * .95);",
    "for (const [a9, , , , , , open] of CAVE) if (!open() && ok.v[a9]) { const [x9, y9, w9, h9] = ok.v[a9].r, X = x9 + w9 / 2, Y = y9 + h9 / 2, G = g.createRadialGradient(X, Y, 8, X, Y, Math.max(w9, h9) * .95);", 'ok.v[a9].r')
# ảnh vật: [ô trong img/dpv.webp, khung trong tranh gốc]
doi("function hang(b, t) {", """const DPV = { soul: [0, 0, 276, 273, 142, 297.5, 106], 'up:dan': [278, 0, 281, 342, 24, 413, 108], garden: [0, 344, 432, 257, 120, 557, 166], forge: [561, 0, 338, 318, 247, 421, 130], phu: [434, 344, 265, 213, 17, 592, 102] };
function dongVe(g) { // hang trống trước, rồi từng vật một
  const n = V.get('bgd'), a = V.get('dpv'); if (!n || !a) return null; const d = V.san.dp(), q = d.n; g.fillStyle = '#04070a'; g.fillRect(0, 0, W, H); g.drawImage(n, q.x, q.y, 390 * q.s, 390 * q.s * n.height / n.width);
  const co = V.get('co'); if (d.v.ky && co) for (const [i, x, y] of [[1, 0, 0], [0, 28, 0], [3, 56, 0], [2, 14, 16], [4, 42, 16]]) { const b = d.v.ky, w1 = 40 * b.s, h1 = 88 * b.s, X = b.x + x * b.s, Y = b.y + y * b.s; g.save(); g.translate(X + w1 * .18, Y + h1 * .985); g.scale(w1 * .34, h1 * .035); g.fillStyle = '#000a'; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore(); g.drawImage(co, i * 200, 0, 200, 440, X, Y, w1, h1); } // Trận kỳ
  for (const k in DPV) { const [sx, sy, sw, sh, x, y, w] = DPV[k], b = d.v[k], X = b.x + x * b.s, Y = b.y + y * b.s, w1 = w * b.s, h1 = w1 * sh / sw, G = g.createRadialGradient(0, 0, 0, 0, 0, 1); G.addColorStop(0, '#000c'); G.addColorStop(.6, '#0007'); G.addColorStop(1, '#0000'); g.save(); g.translate(X + w1 / 2, Y + h1 * .93); g.scale(w1 * .62, h1 * .14); g.fillStyle = G; g.fillRect(-1, -1, 2, 2); g.restore(); g.drawImage(a, sx, sy, sw, sh, X, Y, w1, h1); }
  return d;
}
function hang(d, t) {
  let b = d.n;""", 'function dongVe(g)')
doi("  const l = lua(9); P(halo('#ff7a30').a, 78, 482", "  b = d.v['up:dan']; const l = lua(9); P(halo('#ff7a30').a, 78, 482", "b = d.v['up:dan']; const l")
doi("    const m = lua(5); P(", "    b = d.v.forge; const m = lua(5); P(", 'b = d.v.forge;')
doi("    for (let i = 0; i < 9; i++) { const f = (t * (.05 + i % 3 * .02)", "    b = d.v.garden; for (let i = 0; i < 9; i++) { const f = (t * (.05 + i % 3 * .02)", 'b = d.v.garden;')
doi("  // khói đan\n", "  // khói đan\n  b = d.v['up:dan'];\n", "khói đan\n  b =")
doi("  const im = naSp(st.hero), n = st.na,", "  b = d.v.soul; const im = naSp(st.hero), n = st.na,", 'b = d.v.soul;')
# 2. dây linh khí ở Nhân vật nối đúng chỗ huy hiệu đang đứng
doi("const X = W * NODE[id][0], Y = H * NODE[id][1],", "const [X, Y] = V.san.node[id] || [W * NODE[id][0], H * NODE[id][1]],")
# 2b. người, đội, linh thú đứng theo khoảng trống đo được
doi("hy = tab === 'ai' ? H - Math.max(206, H * .285) : tab === 'nv' ? H - Math.max(222, H * .3) : tab === 'tui'", "hy = tab === 'ai' ? V.san.o.B - 14 : tab === 'nv' ? V.san.o.B - 22 : tab === 'tui'")
doi("const TOP = { ai: 82, nv: H < 620 ? 92 : 104, tui: 98 }[tab];", "const TOP = { ai: V.san.o.tren + 8, nv: V.san.o.T + 2, tui: V.san.o.T }[tab];")
doi("top: TOP + (tab === 'ai' ? H * .045 : tab === 'nv' ? H * .03 : 0)", "top: TOP + (tab === 'ai' ? H * .02 : 0)")
i = m.find('const seat6 = () =>'); j = m.find('\n', i)
if 'V.san.doi6().p' not in m:
    if i < 0: loi.append('const seat6')
    else: m = m[:i] + 'const seat6 = () => V.san.doi6().p; // xem san.js' + m[j:]
doi("k0 = Math.min(W * .31, H * .19) / 100", "k0 = V.san.doi6().k")
doi("const k = Math.min(W * .0062, H * .0034);", "const { y: y8, k: k8 } = V.san.thu(), k = Math.min(W * .0062, k8);")
if 'H * .555' in m: m = m.replace('H * .555', 'y8')
doi("style=\"left:50%;top:30%;height:27%;width:60%\"", "style=\"left:50%;top:${V.san.o.T}px;height:${V.san.thu().y - V.san.o.T}px;width:60%\"")
doi("<p class=\"nm\" style=\"left:50%;top:58%\">", "<p class=\"nm\" style=\"left:50%;top:${V.san.thu().y + 12}px\">")
# 3. màn đổi cỡ thì vẽ lại
doi("ro.observe(cv);", "ro.observe(cv); V.san.doi = () => { bgn = -1; if (!B) draw(); };", 'V.san.doi =')
doi("'bgd', 'bgs'", "'bgd', 'dpv', 'co', 'bgs'")
T = '<script src="san.js"></script>\n'; N = '<script src="main.js"></script>\n'
if T not in t:
    if N not in t: loi.append(N)
    t = t.replace(N, T + N, 1)
if loi: sys.exit('Không khớp, chưa ghi gì. Mã đã đổi ở:\n- ' + '\n- '.join(loi))
(game / 'main.js').write_bytes(m.replace('\n', nl).encode('utf-8')); (game / 'index.html').write_bytes(t.replace('\n', nt).encode('utf-8'))
shutil.copyfile(day / 'san.js', game / 'san.js')
if not (game / 'img/co.webp').exists(): print('Lưu ý: chưa có img/co.webp, Trận kỳ chưa hiện trong Động phủ.')
for f in ('bgd.webp', 'dpv.webp'): shutil.copyfile(day / 'dong-phu' / f, game / 'img' / f)
if (game / 'img/n_ky.webp').exists(): shutil.copyfile(day / 'dong-phu/n_ky.webp', game / 'img/n_ky.webp') # nền Trận kỳ bỏ năm lá vẽ sẵn, khỏi thấy hai lớp cờ
g = game.parent / '.gitignore'
if g.exists():
    s, n2 = doc(g); d = '!/game/giao-dien.css\n'
    if '!/game/san.js\n' not in s and d in s: g.write_bytes(s.replace(d, d + '!/game/san.js\n', 1).replace('\n', n2).encode('utf-8'))
print('Xong: san.js, Động phủ tách vật. Giờ chạy lap.py để có phần CSS đi kèm, rồi soat.js.')
