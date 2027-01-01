# Lên bản khi không có thu/day-len.sh: tăng số bản, ghi lại dấu ảnh, nhạc (anh.json) và danh sách tải (tai.json).
# Chạy ở gốc repo sau khi sửa xong, trước khi commit: python3 cong-cu/len-ban.py
import hashlib,json,os,re,subprocess,sys
from datetime import datetime,timezone,timedelta
G='game'
dau=lambda p:hashlib.sha1(open(f'{G}/{p}','rb').read()).hexdigest()[:8]
s=open(f'{G}/ban.js',encoding='utf-8',newline='').read();n=int(re.search(r'n: (\d+)',s)[1])+1
s=re.sub(r'n: \d+',f'n: {n}',s);s=re.sub(r"luc: '[^']*'",f"luc: '{datetime.now(timezone(timedelta(hours=7))):%d/%m %H:%M}'",s)
open(f'{G}/ban.js','w',encoding='utf-8',newline='').write(s)
ds=sorted(os.path.relpath(os.path.join(d,f),G).replace(os.sep,'/') for d,_,F in os.walk(G) for f in F)
ds=[p for p in ds if p!='tai.json' and not p.split('/')[-1].startswith('.')]
# file bị .gitignore chặn thì lên mạng sẽ thiếu (bản 106 đen màn vì vậy): dừng nếu trang có nạp, còn lại bỏ khỏi danh sách
bo=set(x[len(G)+1:] for x in subprocess.run(['git','check-ignore','--stdin'],input='\n'.join(f'{G}/{p}' for p in ds),capture_output=True,text=True).stdout.split('\n') if x)
nap=re.findall(r'(?:src|href)="([^":]+\.(?:js|css))"',open(f'{G}/index.html',encoding='utf-8').read())
hong=[p for p in nap if p in bo or p not in ds]
if hong:sys.exit(f'DỪNG: trang nạp file không lên được mạng: {hong}')
if bo:print('không đẩy:',sorted(bo))
ds=[p for p in ds if p not in bo]
ghi=lambda p,o:open(f'{G}/{p}','w',encoding='utf-8',newline='').write(json.dumps(o,separators=(',',':'),ensure_ascii=False)+'\n')
ghi('anh.json',{p:dau(p) for p in ds if re.match(r'(img|am)/',p) and not re.match(r'img/.*\.json$',p)})
ghi('tai.json',{p:[dau(p),os.path.getsize(f'{G}/{p}')] for p in ds if p!='img/bgrong.webp'}) # tranh Sảnh màn rộng: điện thoại khỏi tải
print('bản',n,len(ds),'file')
