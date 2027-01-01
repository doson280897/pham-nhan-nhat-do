# Mục 17 và 18, phần luật trong logic.js: đứng yên bị phạt (sát cơ), và năm lá trận kỳ nâng bằng đồ dư.
# Chạy từ thư mục gốc: python -X utf8 tu-web/do-kho/va-muc-17-18.py game/logic.js   (thêm tên file thứ hai để ghi ra bản thử)
# Phần hình và chữ trong main.js thì laptop làm tay, xem tu-web/LOI-CAN-SUA.md.
import sys
src = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else src
s = open(src, encoding='utf-8', newline='').read()
if 'sat(dt)' in s: sys.exit('đã lắp rồi')
NL = '\r\n' if '\r\n' in s else '\n'
def doi(a, b, sau=''):
    global s
    i = s.find(sau) if sau else 0
    j = s.find(a, i)
    if i < 0 or j < 0 or (not sau and s.count(a) != 1): sys.exit('không khớp, chưa ghi gì: ' + a)
    s = s[:j] + b.replace('\n', NL) + s[j + len(a):]
# 17: quanh quẩn trong 70 điểm quá 4 giây thì hồi máu còn 35%, cứ 2,2 giây một đòn có báo trước giáng dưới chân
doi('this.meetStep(dt); if (this.over) return; this.tai(dt);', 'this.meetStep(dt); if (this.over) return; this.sat(dt); this.tai(dt);')
doi('    tai(dt) {', '''    sat(dt) { // sát cơ: từ Trúc Cơ, đứng mãi một chỗ thì khí huyết ngưng trệ và bị khóa vị trí
      const h = this.hero; if (realm(this.st.lv) < 1 || !this.foes.length) return; const s = this.sc ||= { x: h.x, y: h.y, t: 0, lau: 0 };
      if (d2(s, h) > 4900) { s.x = h.x; s.y = h.y; s.t = s.lau = 0; return; }
      if ((s.t += dt) > 4) { s.t = 1.8; if (!s.lau) this.emit('sat'); s.lau = 1; this.warn(null, h.x, h.y, 60, 1.1, 1.6, { d: this.def.A }); }
    }
    tai(dt) {''')
doi('const h = this.hero; n = Math.min(h.max - h.hp, n);', 'const h = this.hero; if (this.sc?.lau) n *= 0.35; n = Math.min(h.max - h.hp, n);')
# 18: trận kỳ, năm lá, mỗi lá 24 bậc, mở từ Nguyên Anh (tới bậc 8), Hóa Thần tới hết
doi('  function heroStats(st, eq = st.eq) {', '''  const KY = { kim: { name: 'Kim kỳ', st: 'pa', v: 1 }, moc: { name: 'Mộc kỳ', st: 'ph', v: 1 }, thuy: { name: 'Thủy kỳ', st: 'spd', v: 1 }, hoa: { name: 'Hỏa kỳ', st: 'cm', v: 2 }, tho: { name: 'Thổ kỳ', st: 'pd', v: 2 } }, KYMAX = 24;
  const kyMo = st => realm(st.lv) > 2, kyTran = st => kyMo(st) ? realm(st.lv) > 3 ? KYMAX : 8 : 0;
  const kyGia = (st, k) => { const n = st.ky[k]; return { stone: Math.round(rollCost(st) * (4 + 1.2 * n)), thiet: 20 + 8 * n, ct: 1 + Math.floor(n / 4) }; };
  const kyOk = (st, k) => { const g = kyGia(st, k); return !!KY[k] && st.ky[k] < kyTran(st) && st.stone >= g.stone && st.thiet >= g.thiet && st.ct >= g.ct; };
  function kyUp(st, k) { if (!kyOk(st, k)) return false; const g = kyGia(st, k); st.stone -= g.stone; st.thiet -= g.thiet; st.ct -= g.ct; st.ky[k]++; return true; }
  function heroStats(st, eq = st.eq) {''')
doi('    help *= 1 + t.dh / 100;', '    for (const k in KY) t[KY[k].st] += KY[k].v * (st.ky?.[k] || 0);\n    help *= 1 + t.dh / 100;')
doi('const newState = () => ({ v: 2,', 'const newState = () => ({ v: 2, ky: { kim: 0, moc: 0, thuy: 0, hoa: 0, tho: 0 },')
doi('    s.gio = int(o.gio,', '    for (const k in KY) s.ky[k] = int(o.ky?.[k], 0, KYMAX, 0);\n    s.gio = int(o.gio,')
doi('PILLN = [0, 450, 1100, 2000, 4600,', 'PILLN = [0, 450, 1100, 2000, 5000,') # trận kỳ làm mạnh hơn, giữ độ dài Hóa Thần
doi('const api = {', 'const api = { KY, KYMAX, kyMo, kyTran, kyGia, kyOk, kyUp,')
open(out, 'w', encoding='utf-8', newline='').write(s); print('xong', out)
