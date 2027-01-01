# Mục 21, phần số liệu: linh thạch khó kiếm hơn, chiêu mộ không còn đổi ra tu vi, nhịp cảnh giới gấp đôi dần.
# Chạy từ thư mục gốc: python -X utf8 tu-web/do-kho/va-muc-21.py game/logic.js   (thêm tên file thứ hai để ghi ra bản thử, không đụng bản thật)
import re, sys
src = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else src
s = open(src, encoding='utf-8', newline='').read()
K = '0.33'
if 'Math.pow(2.2, Math.max(0, realm(st.lv)))' in s: sys.exit('đã lắp rồi')
def doi(a, b):
    global s
    if s.count(a) != 1: sys.exit(f'không khớp ({s.count(a)} chỗ), chưa ghi gì: {a}')
    s = s.replace(a, b)
doi('60 * Math.pow(1.6, realm(st.lv))', '60 * Math.pow(2.2, Math.max(0, realm(st.lv)))')
doi('leaveGain(st, c) * .6', 'leaveGain(st, c) * .25')
s, n = re.subn(r"const TANG = \[.*\];", "const TANG = [['thiet', 1], ['thiet', 2], ['thiet', 4], ['thiet', 8], ['ct', 1]];", s)
if n != 1: sys.exit('không thấy TANG, chưa ghi gì')
doi('PILLN = [0, 800, 1700, 3000, 4600,', 'PILLN = [0, 450, 1100, 2000, 4600,')
doi('this.stone += D.st * u', f'this.stone += D.st * u * {K}')
doi('Math.round(this.def.st * Math.min(12', f'Math.round({K} * this.def.st * Math.min(12')
doi('this.stone += D.st * 1.2', f'this.stone += D.st * 1.2 * {K}')
open(out, 'w', encoding='utf-8', newline='').write(s); print('xong', out)
