# Lắp giao diện Tu Tiên vào game/. Chạy từ thư mục gốc: python -X utf8 tu-web/giao-dien/lap.py
# Chạy lại bao nhiêu lần cũng được. Gỡ ra: python -X utf8 tu-web/giao-dien/lap.py go
import pathlib, shutil, sys
day = pathlib.Path(__file__).resolve().parent
game = pathlib.Path(sys.argv[2] if len(sys.argv) > 2 else day.parent.parent / 'game')
trang, chan = game / 'index.html', game.parent / '.gitignore'
CSS, JS = '<link rel="stylesheet" href="tu-tien.css">\n', '<script src="tu-tien.js"></script>\n'
s = trang.read_bytes().decode('utf-8'); nl = '\r\n' if '\r\n' in s else '\n'; s = s.replace('\r\n', '\n')
if len(sys.argv) > 1 and sys.argv[1] == 'go':
    s = s.replace(CSS, '').replace(JS, ''); print('Đã gỡ hai dòng trong index.html, file vẫn giữ nguyên.')
else:
    for f in ('tu-tien.css', 'tu-tien.js'): shutil.copyfile(day / f, game / f)
    for f in sorted((day / 'img').glob('tt-*.webp')): shutil.copyfile(f, game / 'img' / f.name)
    neo1, neo2 = '<link rel="stylesheet" href="giao-dien.css">\n', '<script src="main.js"></script>\n'
    if CSS not in s:
        if neo1 not in s: sys.exit('Không thấy dòng nạp giao-dien.css trong index.html, hãy thêm tay: ' + CSS)
        s = s.replace(neo1, neo1 + CSS, 1)
    if JS not in s:
        if neo2 not in s: sys.exit('Không thấy dòng nạp main.js trong index.html, hãy thêm tay: ' + JS)
        s = s.replace(neo2, neo2 + JS, 1)
    if chan.exists():
        g = chan.read_bytes().decode('utf-8'); n2 = '\r\n' if '\r\n' in g else '\n'; g = g.replace('\r\n', '\n'); m = '!/game/giao-dien.css\n'
        for f in ('tu-tien.js', 'tu-tien.css'):
            if f'!/game/{f}\n' not in g and m in g: g = g.replace(m, m + f'!/game/{f}\n', 1)
        chan.write_bytes(g.replace('\n', n2).encode('utf-8'))
    print('Xong. Mở game xem lại, rồi ghi bản mới và đẩy như thường.')
trang.write_bytes(s.replace('\n', nl).encode('utf-8'))
