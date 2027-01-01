# Mục 35: đồng hành trong trận. Chạy từ thư mục gốc:  python -X utf8 tu-web/giao-dien/va-muc-35.py   Chạy lại bao nhiêu lần cũng được.
import pathlib, sys
game = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else pathlib.Path(__file__).resolve().parents[2] / 'game'
F, loi = {}, []
def doi(n, a, b, lan=1):
    if n not in F: t = (game / n).read_bytes().decode('utf-8'); F[n] = [t.replace('\r\n', '\n'), '\r\n' in t]
    f = F[n]
    if b in f[0] and a not in f[0].replace(b, ''): return
    if f[0].count(a) != lan: loi.append(f'{n}: {a[:90]} ({f[0].count(a)})'); return
    f[0] = f[0].replace(a, b)
# cao thêm một phần ba, nhân vật chính vẫn là .68 và ảnh to hơn
doi('main.js', "{}, .42, '')", "{}, .56, '')", 4)
doi('main.js', "c.drawImage(SH, o.x - 15, o.y - 6, 30, 12)", "c.drawImage(SH, o.x - 19, o.y - 7, 38, 14)")
# kiếm dưới chân và quầng sáng: nhạt lại
doi('main.js', "ride(e.x, e.y - up + 2, 42, A.fly * .85,", "ride(e.x, e.y - up + 2, 40, A.fly * .34,")
doi('main.js', "false, .08 + .07 * o.c.roots.length)", "false, .05 + .035 * o.c.roots.length)")
# có quái đứng ngay sau lưng thì người mờ bớt cho thấy quái
doi('main.js', "else blit(s, x, y - up * q, fx, (up ? o.tl : o.run * .06 * fx) + o.at * .05 * fx, false); }", "else { let an = 1; for (const f of B.foes) if (!f.dead && f.y < e.y && e.y - f.y < 44 && Math.abs(f.x - e.x) < 20) { an = .5; break; } o.mo = ease(o.mo ?? 1, an, 9, dt); blit(s, x, y - up * q, fx, (up ? o.tl : o.run * .06 * fx) + o.at * .05 * fx, false, o.mo); } }")
# vòng lửa nằm hết trên đất, vẽ trước mọi người
i = '78 * B.area, calm ? 1 : time, 1);'
doi('main.js', i, '78 * B.area, calm ? 1 : time, 2);')
doi('fx.js', "if (s < 0 !== !!back) continue;", "if (back !== 2 && s < 0 !== !!back) continue;")
doi('main.js', '  if (B.bk.hoa) V.fx.flames(c, h.x, h.y, 78 * B.area, calm ? 1 : time);', '  // vòng lửa đã vẽ trọn dưới chân, xem trên')
# đội hình giãn ra
doi('logic.js', "OFF = [[-74, 6], [74, 6], [-48, 52], [48, 52], [-62, -44], [62, -44], [0, 70]]", "OFF = [[-96, 6], [96, 6], [-60, 68], [60, 68], [-78, -62], [78, -62], [0, 92]]")
doi('logic.js', "if (g < 46 && (sp > 20 || g < 30)) { ax += (g ? u / g : m.i - o.i) * (46 - g) * 4; ay += (g ? v / g : 1) * (46 - g) * 4; }", "if (g < 58 && (sp > 20 || g < 38)) { ax += (g ? u / g : m.i - o.i) * (58 - g) * 4; ay += (g ? v / g : 1) * (58 - g) * 4; }")
if loi: sys.exit('Chưa ghi gì. Không khớp:\n  ' + '\n  '.join(loi))
for n, (t, r) in F.items(): (game / n).write_bytes((t.replace('\n', '\r\n') if r else t).encode('utf-8'))
print('Xong mục 35.')
