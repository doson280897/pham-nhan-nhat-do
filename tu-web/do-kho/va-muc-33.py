# Mục 33: chí bảo, linh thú, đòn vũ khí mạnh hơn. Chạy ở gốc repo: python3 tu-web/do-kho/va-muc-33.py game/logic.js
import os,sys
f=sys.argv[1]; s=open(f,encoding='utf-8',newline='').read()
def r(a,b):
    global s
    assert s.count(a)==1,(a[:60],s.count(a)); s=s.replace(a,b)
V=os.environ.get('VU','[1, 1.3, 1.8, 2.5, 3.3]'); Q=os.environ.get('QUAI','0.85')
# đòn vũ khí lớn theo đại cảnh giới
r("      const crit = kind !== 'doc' && rnd() * 100 < this.s.crit;","      if (kind === 'danh' || kind === 'dai') mul *= VUKHI[Math.min(4, realm(this.st.lv))];\n      const crit = kind !== 'doc' && rnd() * 100 < this.s.crit;")
r("  const BAO = {\n" if "  const BAO = {\n" in s else "  const BAO = {\r\n","  const VUKHI = "+V+"; // đòn đánh thường và đòn lớn của vũ khí: Luyện Khí, Trúc Cơ, Kết Đan, Nguyên Anh, Hóa Thần\n  const BAO = {\n")
# chí bảo
r("mul: n => 0.7 + 0.16 * n,","mul: n => (0.7 + 0.16 * n) * (1 + 1.8 * n),")
r("mul: n => 1 + 0.2 * n,","mul: n => (1 + 0.2 * n) * (1 + 1.8 * n),")
r("sl: n => 0.1 + 0.05 * n, mul: n => 1 + 0.35 * n, note: n => `Máu dưới 45%: khiên ${10 + 5 * n}% máu","sl: n => 0.15 + 0.075 * n, mul: n => (1 + 0.35 * n) * (1 + 1.8 * n), note: n => `Máu dưới 45%: khiên ${dec(15 + 7.5 * n)}% máu")
# linh thú: nuôi cao thì cắn đau hơn hẳn, khiên và hồi máu dày hơn
r("fx: P.fx, p: P.p * pPow(p) * tm, cd: P.cd, t: 4 }","fx: P.fx, p: P.p * pPow(p) * tm * (P.fx === 'hit' || P.fx === 'burn' ? thuDon(p) : P.fx === 'heal' || P.fx === 'shield' ? 1 + 0.025 * (p.lv - 1) : 1), cd: P.cd, t: 4 }")
r("  const pPow = p =>","  const thuDon = p => 1 + 0.7 * (p.lv - 1); // nuôi càng cao, mỗi cú cắn càng đau: cấp 20 gấp 14 lần cấp 1\n  const pPow = p =>")
r("mul: 0.22 * pPow(p) * tm * this.ally, col: 5","mul: 0.22 * pPow(p) * thuDon(p) * tm * this.ally, col: 5")
# quái dày máu hơn theo vùng để bù lại, Thiên Nam giữ nguyên
r("      H: low ? 32 * Math.pow(1.5, z - 1) : 2300 * Math.pow(2.42, qh), A:","      H: (low ? 32 * Math.pow(1.5, z - 1) : 2300 * Math.pow(2.42, qh)) * (1 + "+Q+" * i / 7), A:")
open(f,'w',encoding='utf-8',newline='').write(s)
