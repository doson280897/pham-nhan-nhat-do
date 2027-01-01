# Lên bản: tăng số bản, ghi lại khuôn ảnh (khuon.json), dấu nhạc (anh.json) và danh sách tải (tai.json), dựng mục lục ảnh (README trong images/).
# Chạy ở gốc repo sau khi sửa xong, trước khi commit:  python3 tools/release.py [--nhan đường/dẫn ...]
# --nhan: ảnh do nhà làm game thay (đường dẫn trong game/images/, không đuôi, hoặc "tat" cho mọi ảnh), ghi cỡ và chỗ đặt mới làm khuôn.
# Ảnh người chơi tự đổi trên GitHub thì KHÔNG nhận: giữ khuôn cũ để sw.js canh ảnh mới vào đúng chỗ.
import hashlib,json,os,re,subprocess,sys
from datetime import datetime,timezone,timedelta
from PIL import Image
G='game';I=f'{G}/images'
doc=lambda p:open(f'{G}/{p}','rb').read()
dau=lambda p:hashlib.sha1(doc(p)).hexdigest()[:8]
git=lambda p:(lambda b:hashlib.sha1(b'blob %d\0'%len(b)+b).hexdigest()[:8])(doc(p))
ghi=lambda p,o:open(f'{G}/{p}','w',encoding='utf-8',newline='').write(json.dumps(o,separators=(',',':'),ensure_ascii=False)+'\n')
nhan=sys.argv[sys.argv.index('--nhan')+1:] if '--nhan' in sys.argv else []
s=open(f'{G}/ban.js',encoding='utf-8',newline='').read();n=int(re.search(r'n: (\d+)',s)[1])+1
s=re.sub(r'n: \d+',f'n: {n}',s);s=re.sub(r"luc: '[^']*'",f"luc: '{datetime.now(timezone(timedelta(hours=7))):%d/%m %H:%M}'",s)
open(f'{G}/ban.js','w',encoding='utf-8',newline='').write(s)
ds=sorted(os.path.relpath(os.path.join(d,f),G).replace(os.sep,'/') for d,_,F in os.walk(G) for f in F)
ds=[p for p in ds if p not in('tai.json','cay-thu.json') and not p.split('/')[-1].startswith('.') and not p.endswith('.md')]
# file bị .gitignore chặn thì lên mạng sẽ thiếu (bản 106 đen màn vì vậy): dừng nếu trang có nạp, còn lại bỏ khỏi danh sách
bo=set(x[len(G)+1:] for x in subprocess.run(['git','check-ignore','--stdin'],input='\n'.join(f'{G}/{p}' for p in ds),capture_output=True,text=True).stdout.split('\n') if x)
nap=re.findall(r'(?:src|href)="([^":]+\.(?:js|css))"',open(f'{G}/index.html',encoding='utf-8').read())
hong=[p for p in nap if p in bo or p not in ds]
if hong:sys.exit(f'DỪNG: trang nạp file không lên được mạng: {hong}')
if bo:print('không đẩy:',len(bo),sorted(bo)[:5])
ds=[p for p in ds if p not in bo]
K=json.load(open(f'{G}/khuon.json',encoding='utf-8'));manh=set(m[0] for v in K['ghep'].values() for m in v)
ten=json.loads(re.search(r'window\.TEN = (\{.*?\});',open(f'{G}/ten.js',encoding='utf-8').read(),re.S)[1])
THAN={ten.get(k):int(h) for k,h in re.findall(r'(nv\ds\w+): ?\{w: ?\d+, ?h: ?(\d+)',open(f'{G}/dan.js',encoding='utf-8').read())} # dáng ở Sảnh: dưới chân còn một mẩu bàn tay cắt rời, không tính vào hộp hình
def khuon(p):
    im=Image.open(f'{G}/{p}');W,H=im.size;tr=im.mode in('RGBA','LA','P') and im.convert('RGBA').getchannel('A').getextrema()[0]<250
    b=im.convert('RGBA').getchannel('A').point(lambda v:255*(v>24)).crop((0,0,W,min(H,THAN.get(p[7:-5],H)))).getbbox() if tr else None
    return [W,H,int(tr),*(b or (0,0,W,H)),git(p)]
for p in ds:
    m=re.match(r'images/(.*)\.webp$',p)
    if not m:continue
    b=m[1];k=K['anh'].get(b)
    if not k or nhan and ('tat' in nhan or b in nhan):K['anh'][b]=khuon(p)
    elif k[7]!=git(p):print('người chơi đã đổi, giữ khuôn cũ:',b)
for b in [b for b in K['anh'] if f'images/{b}.webp' not in ds]:print('thiếu ảnh:',b)
thieu=[v for v in ten.values() if v not in K['anh']]
if thieu:sys.exit(f'DỪNG: ten.js chỉ tới ảnh không có: {thieu}')
ghi('khuon.json',K)
moc=lambda p:K['anh'][p[7:-5]][7] if p.startswith('images/') and p.endswith('.webp') and p[7:-5] in K['anh'] else dau(p)
ghi('anh.json',{p:dau(p) for p in ds if re.match(r'audio/|images/ui/icon\d',p)})
bo2=lambda p:p=='images/backgrounds/sanh-man-rong.webp' or p=='cu.json' or p.startswith('images/') and (p[7:-5] in manh or not p.endswith('.webp') and 'ui/icon' not in p) # ảnh nhỏ chỉ để đổi, màn rộng: điện thoại khỏi tải
ghi('tai.json',{p:[moc(p),os.path.getsize(f'{G}/{p}')] for p in ds if not bo2(p)})
print('bản',n,len(ds),'file')
subprocess.run([sys.executable,os.path.join(os.path.dirname(os.path.abspath(__file__)),'gallery.py')],check=True)
