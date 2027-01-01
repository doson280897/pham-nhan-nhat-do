# Mục 33: màn Đội và bảng chọn người vẽ lại. Chạy từ thư mục gốc:
#   python -X utf8 tu-web/giao-dien/va-muc-33.py      rồi chạy lap.py.   Chạy lại bao nhiêu lần cũng được. Cần va-san.py chạy trước.
import pathlib, shutil, sys
day = pathlib.Path(__file__).resolve().parent; game = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else day.parents[1] / 'game'
F, loi = {}, []
def doc(n):
    if n not in F: b = (game / n).read_bytes().decode('utf-8'); F[n] = [b.replace('\r\n', '\n'), '\r\n' in b]
    return F[n]
def doi(n, a, b):
    f = doc(n)
    if b in f[0]: return
    if f[0].count(a) != 1: loi.append(f'{n}: {a[:90]}'); return
    f[0] = f[0].replace(a, b)
def dong(n, dau, giua, moi): # thay từ "dau" tới hết "giua"
    f = doc(n)
    if moi in f[0]: return
    i = f[0].find(dau); j = f[0].find(giua, i)
    if i < 0 or j < 0 or f[0].count(dau) != 1: loi.append(f'{n}: {dau[:90]}'); return
    f[0] = f[0][:i] + moi + f[0][j + len(giua):]
# 1. tên và vùng chạm
dong('main.js', "return head + seat6().map(([x, y, k], i) =>", "}).join('')\n", """return head + V.doi.cho().map((p, i) => { const c = S6[i], x = `left:${p.x * 100}%`, v = `${x};top:${p.top}px;height:${p.cao}px;width:${p.sau ? 27 : 32}%`, n = `${x};top:${p.ten}px`;
    return c ? `<button class="spot" style="${v}" data-a="ghe:${i}" aria-label="${c.name}, cấp ${c.lv}"></button><p class="nm ten10" style="${n}"><b>${c.name}</b><small><i style="--c:${QC[c.roots.length - 1]}"></i>Cấp ${c.lv}<u>${L.sao(c)}${SV}</u></small></p>`
      : `<button class="spot cho10 ${c === null ? '' : 'shut'}" style="${v}" data-a="${c === null ? 'doi:' + i : 'khoa:' + i}" aria-label="${c === null ? 'Ô trống, chọn người' : 'Ô khóa, mở khi tới ' + L.SEATAT[i]}"><i>${c === null ? '+' : LOCK}</i></button><p class="nm ten10 ${c === null ? 'moi' : 'shut'}" style="${n}"><small>${c === null ? 'Chọn người' : L.SEATAT[i]}</small></p>`; }).join('')
""")
# 2. nền và người
dong('main.js', "const im6 = san && V.get('bgs'), ok = im6 ?", ": cave ? dongVe(g)", "const ok = san ? V.doi.nen(g, W, H) : cave ? dongVe(g)")
dong('main.js', "else { const T0 = slots(), P = seat6(), k0 = V.san.doi6().k", "wet: y > .5 ? 1 : 0 }); }); }", "else V.doi.ve(c, calm ? 0 : t, slots().map(m => m && { look: m.look, col: QC[m.roots.length - 1] }), W, D);")
# 3. bảng chọn: ảnh nửa người
doi('main.js', "<div class=\"nguoi9\">${all.map(", "<div class=\"nguoi9 ch10\">${all.map(")
doi('main.js', "${S6.includes(c) ? ', đang ra trận' : ''}\">${fr(c)}<b>${c.name}</b>${saoN(c)}<small>${S6.includes(c) ? 'Ra trận' : 'Cấp ' + c.lv}</small>", "${S6.includes(c) ? ', đang ra trận' : ''}\">${V.doi.mat(c, QC[c.roots.length - 1])}<b>${c.name}</b><small class=\"${S6.includes(c) ? 'ra' : ''}\">${S6.includes(c) ? 'Ra trận' : 'Cấp ' + c.lv}<em>${L.sao(c)}${SV}</em></small>")
doi('main.js', "${o ? fr(o) : '<i>+</i>'}<b>${o ? o.name : 'Trống'}</b>", "${o ? V.doi.mat(o, QC[o.roots.length - 1]) : '<i>+</i>'}<b>${o ? o.name : 'Trống'}</b>")
doi('hinh.js', "V.hinh = { play, nen, tranDo, pic };", "V.hinh = { play, nen, tranDo, pic, glow };")
doi('index.html', '<script src="san.js"></script>\n', '<script src="san.js"></script>\n<script src="doi-hinh.js"></script>\n')
if loi: sys.exit('Chưa ghi gì. Không khớp:\n  ' + '\n  '.join(loi))
for n, (t, r) in F.items(): (game / n).write_bytes((t.replace('\n', '\r\n') if r else t).encode('utf-8'))
shutil.copyfile(day / 'doi-hinh.js', game / 'doi-hinh.js')
p = game.parent / '.gitignore'
if p.exists():
    b = p.read_bytes().decode('utf-8')
    if '!/game/tu-tien.js' in b and '!/game/doi-hinh.js' not in b: p.write_bytes(b.replace('!/game/tu-tien.js', '!/game/doi-hinh.js' + ('\r\n' if '\r\n' in b else '\n') + '!/game/tu-tien.js', 1).encode('utf-8'))
print('Xong mục 33. Chạy tiếp lap.py rồi soat.js.')
