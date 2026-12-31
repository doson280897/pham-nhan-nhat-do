# Lắp truyện riêng của Nam Cung Uyển vào game. Chạy từ thư mục gốc (nơi có thư mục game/):
#   python -X utf8 tu-web/truyen/nam-cung-uyen/lap.py
# Chép các file của gói vào game/ (không đè file nào của game) và sửa 5 chỗ nhỏ trong mã. Chạy lại bao nhiêu lần cũng được:
# khi gói có thêm giọng mới thì chạy lại để chép bản mới.
# Nếu một chỗ sửa không tìm thấy (mã đã đổi), chương trình không ghi gì cả và báo chỗ đó; khi ấy sửa tay theo HUONG-DAN.md.
import os, shutil, sys
D = os.path.dirname(os.path.abspath(__file__)); G = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.getcwd(), 'game')
if not os.path.exists(os.path.join(G, 'story.js')): sys.exit('Không thấy game/story.js. Hãy chạy từ thư mục gốc, hoặc ghi đường dẫn thư mục game ở cuối lệnh.')
SUA = [
  ('index.html', '<script src="story.js"></script>', '<script src="story.js"></script>\n<script src="story-nu.js"></script>'),
  ('main.js', "(T.at[L.MAPS[m].id][z] || []).filter(k => !st.seen.includes(k))", "(T.at[L.MAPS[m].id][z] || []).map(k => T.cua(k, st.hero)).filter(k => !st.seen.includes(k))"),
  ('main.js', "a.map(k => [k, n, st.seen.includes(k)])", "a.map(k => T.cua(k, st.hero)).map(k => [k, n, st.seen.includes(k)])"),
  ('loi.js', "fetch('am/truyen.json').then(r => r.json())", "Promise.all(['am/truyen.json', 'am/truyen-nu.json'].map(f => fetch(f).then(r => r.json()))).then(a => Object.assign({}, ...a))"),
  ('loi.js', "'truyen-' + k[0] + '.mp3'", "'truyen-' + (k[3] === 'd' ? 'nu-' : '') + k[0] + '.mp3'"),
]
van, loi = {}, []
for f, cu, moi in SUA:
  if f not in van:
    with open(os.path.join(G, f), encoding='utf-8', newline='') as h: van[f] = h.read()
  t = van[f]; m2 = moi.replace('\n', '\r\n') if '\r\n' in t else moi
  if m2 in t: print('đã có sẵn:', f); continue
  if t.count(cu) != 1: loi.append(f'{f}: tìm thấy {t.count(cu)} chỗ, cần đúng 1 chỗ:\n    {cu}'); continue
  van[f] = t.replace(cu, m2); print('sửa:', f)
if loi: sys.exit('CHƯA GHI GÌ. Các chỗ cần sửa tay:\n' + '\n'.join(loi))
shutil.copy(os.path.join(D, 'story-nu.js'), G)
for f in sorted(os.listdir(os.path.join(D, 'am'))): shutil.copy(os.path.join(D, 'am', f), os.path.join(G, 'am', f))
for f, t in van.items():
  with open(os.path.join(G, f), 'w', encoding='utf-8', newline='') as h: h.write(t)
print('Xong. Mở game, chọn Nam Cung Uyển rồi vào Thiên Nam để xem cảnh đầu.')
