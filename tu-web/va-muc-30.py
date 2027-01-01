# Mục 30: nhân vật đi theo ngón tay ngay. Chạy ở gốc repo: python3 tu-web/va-muc-30.py game
import sys
p=sys.argv[1]
def r(f,a,b):
    s=open(p+f,encoding='utf-8').read(); assert s.count(a)==1,(f,a[:50],s.count(a)); open(p+f,'w',encoding='utf-8').write(s.replace(a,b))
r('/main.js',"const d = Math.hypot(x, y), R = 46;","const d = Math.hypot(x, y), R = 22, DU = 14, CHET = 2; // tâm bám theo ngón ở 22 điểm; kéo 14 điểm là chạy hết tốc độ")
r('/main.js',"  joy.x = x / R; joy.y = y / R; if (!ui.keo","  const n = Math.hypot(x, y), v = n < CHET ? 0 : Math.min(1, n / DU) / n; joy.x = x * v; joy.y = y * v; if (!ui.keo")
r('/logic.js',"dt * (mx || my ? 20 : 26)","dt * (mx || my ? 60 : 30)")
