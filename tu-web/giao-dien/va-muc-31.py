# Mục 31: câu chữ sai, và đơn vị đo theo khung (không theo cửa sổ). Chạy từ thư mục gốc:
#   python -X utf8 tu-web/giao-dien/va-muc-31.py      rồi chạy lap.py.   Chạy lại bao nhiêu lần cũng được.
import pathlib, re, sys
game = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else pathlib.Path(__file__).resolve().parents[2] / 'game'
F, loi = {}, []
def doc(n):
    if n not in F: b = (game / n).read_bytes().decode('utf-8'); F[n] = [b.replace('\r\n', '\n'), '\r\n' in b]
    return F[n]
def doi(n, a, b):
    f = doc(n)
    if b in f[0]: return
    if f[0].count(a) != 1: loi.append(f'{n}: {a[:90]}'); return
    f[0] = f[0].replace(a, b)
# 1. hào quang cảnh giới GIỮ NGUYÊN như bản gốc (người chơi dặn 13:50, 01/01/2027). Bản script trước có làm dịu: đã lắp rồi thì chạy lại là trả về như cũ
def tra(n, moi, cu):
    f = doc(n)
    if moi in f[0]: f[0] = f[0].replace(moi, cu)
tra('aura.js', "['#2b9f74', '#cdeec8'], ['#a87436', '#f0d9a2'], ['#4b4fa8', '#a3c8ea'], ['#b5602f', '#f0d095']", "['#1fd07a', '#d4ffa0'], ['#f07800', '#ffd23c'], ['#5a1fff', '#3fb4ff'], ['#ff3d00', '#ffc21a']")
tra('aura.js', "['#b98a4e', '#f2dfae'], ['#8263b4', '#dcc3ee'], ['#b5628a', '#f2d6b0']", "['#ff9a2e', '#ffdc70'], ['#b52bff', '#ff8df2'], ['#ff2f86', '#ffc95c']")
tra('aura.js', 'GL = [.34, .36, .42, .48, .54]', 'GL = [.4, .42, .56, .68, .78]')
tra('aura.js', 'st(c, blade(e), 0, 0, H / 2, H, .62)', 'st(c, blade(e), 0, 0, H / 2, H, .95)')
tra('aura.js', '(.44 + .1 * Math.sin(t * 2 + n)) * p + b * .4', '(.62 + .2 * Math.sin(t * 2 + n)) * p + b * .4')
# 2. tia sáng sau đồng hành, linh thú phẩm cao
doi('hinh.js', 'h0 * 1.35, h0 * 1.35, .3 + n * .05)', 'h0 * 1.35, h0 * 1.35, .1 + n * .02)')
doi('hinh.js', 'h0 * 1.1, h0 * 1.1, .25)', 'h0 * 1.1, h0 * 1.1, .1)')
doi('hinh.js', '.13 + n * .055 + tho * .02', '.12 + n * .035 + tho * .02')
# 3. câu chữ sai
doi('main.js', "noBook() ? 'Tìm một công pháp để nhập đạo'", "noBook() ? st.lv ? 'Đủ dược lực, còn thiếu vật liệu độ kiếp' : 'Tìm một công pháp để nhập đạo'")
tra('main.js', '<button class="go ${c || an && st.lv < L.MAXLV ? \'\' : \'off\'}" data-a="${c ? \'break\' : \'eatmax\'}" ${c || an && st.lv < L.MAXLV ? \'\' : \'disabled\'}>${c ? st.lv ? \'Độ kiếp\' : upV() : st.lv >= L.MAXLV ? \'Hạ giới viên mãn\' : `Uống hết', '<button class="go ${c || an ? \'\' : \'off\'}" data-a="${c ? \'break\' : \'eatmax\'}" ${c || an ? \'\' : \'disabled\'}>${c ? st.lv ? \'Độ kiếp\' : upV() : `Uống hết')
doi('main.js', "luyenbao(k) { if (!L.luyenBao(st, k)) return; chime", "luyenbao(k) { if (!L.luyenBao(st, k)) return say($('#sheet'), 'Chưa đủ mảnh hoặc linh thạch'); chime") # bấm mà im thì tưởng nút hỏng
# 4. vw, vh thành cqw, cqh: trên điện thoại như cũ, trên máy tính tính theo khung giữa chứ không theo cửa sổ
for n in ('style.css', 'giao-dien.css'): f = doc(n); f[0] = re.sub(r'(?<=\d)v([wh])\b', r'cq\1', f[0])
if loi: sys.exit('Chưa ghi gì. Không khớp:\n  ' + '\n  '.join(loi))
for n, (t, r) in F.items(): (game / n).write_bytes((t.replace('\n', '\r\n') if r else t).encode('utf-8'))
print('Xong mục 31. Chạy tiếp lap.py rồi soat.js.')
