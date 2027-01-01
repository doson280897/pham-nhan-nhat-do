# Đóng khung bước đi của quái và đồng hành vào game: python3 cong-cu/dong-buoc.py <thư mục ảnh> [<thư mục ảnh> ...]
# Nhận <vùng>-quai-<tên>[-2]-chay-1..2.png, <vùng>-trum-<tên>-chay-1..2.png, dh-<tên>-chay-1..4.png. Thiếu file nào thì con đó giữ hình đứng.
# Mỗi con một tấm img/buoc_<khóa>.webp, ghi thêm vào game/buoc.js. Phần thân trên được dò cho trùng với hình đứng đang có trong game nên không nhảy chỗ.
import glob,json,os,re,sys
import numpy as np
from PIL import Image
G='game/';doc=lambda p:open(G+p,encoding='utf-8').read()
THAT=json.loads(re.search(r'window\.THAT = (\{.*?\});',doc('that.js'),re.S)[1])
MS=re.findall(r"'(\w+)'",re.search(r'MS = \[(.*?)\]',doc('art.js'))[1])
p=G+'buoc.js';B=json.loads(re.search(r'window\.BUOC = (\{.*\});',doc('buoc.js'),re.S)[1]) if os.path.exists(p) else {}
def phang(i): # trộn lên nền xám để so màu và viền cùng lúc
    a=np.asarray(i).astype(np.float32);k=a[...,3:]/255;return np.dstack([a[...,:3]*k+90*(1-k),a[...,3]])
def do(dung,i): # tìm cỡ và chỗ đặt để nửa trên của khung chạy trùng hình đứng
    H=dung.height;M=40;nen=Image.new('RGBA',(dung.width+M*2,H+M*2));nen.paste(dung,(M,M));A=phang(nen)[M:M+int(H*.42)];s0=H/i.height;best=None
    def thu(s,X,Y):
        nonlocal best
        j=phang(i.resize((max(1,round(i.width*s)),max(1,round(i.height*s))),Image.BILINEAR))
        for y in Y:
            for x in X:
                C=np.zeros_like(A)+np.array([90,90,90,0],np.float32);x0,y0=x+M,y;h=min(j.shape[0]-max(0,-y0),C.shape[0]-max(0,y0));w=min(j.shape[1]-max(0,-x0),C.shape[1]-max(0,x0))
                if h<=0 or w<=0:continue
                C[max(0,y0):max(0,y0)+h,max(0,x0):max(0,x0)+w]=j[max(0,-y0):max(0,-y0)+h,max(0,-x0):max(0,-x0)+w];d=float(np.abs(C-A).mean())
                if best is None or d<best[0]:best=(d,s,x,y)
    for s in np.arange(.86,1.12,.02)*s0:
        r=int((dung.width-i.width*s)/2);thu(s,range(r-24,r+25,4),range(-4,5,2))
    _,s,x,y=best
    for t in (-.01,-.005,0,.005,.01):thu(s+t*s0,range(x-4,x+5),range(y-2,y+3))
    return best
def dung(k):
    m=re.match(r'(\w\w)-(?:quai|trum)-(\w+?)(-2)?$',k)
    if m:
        l,f,h=m.groups();n=f+('2' if h else '');t=THAT[l].get(n)
        if not t:return None
        s=Image.open(G+f'img/v_{l}.webp').convert('RGBA');return n,s.crop((t[0],t[1],t[0]+t[2],t[1]+t[3])),(0,0),1
    n=k[3:]
    if n not in MS:return None
    i=MS.index(n)*2;s=Image.open(G+'img/mates.webp').convert('RGBA').crop((i%6*200,i//6*200,i%6*200+200,i//6*200+200));b=s.getbbox();return 'dh_'+n,s.crop(b),b[:2],1.3
ds={}
for d in sys.argv[1:]:
    for f in glob.glob(d+'/**/*-chay-[1-4].png',recursive=True):
        m=re.match(r'(.+)-chay-(\d)\.png',os.path.basename(f))
        if re.match(r'dh-|\w\w-(quai|trum)-',m[1]):ds.setdefault(m[1],{})[int(m[2])]=f
for k,fs in sorted(ds.items()):
    if len(fs)<(4 if k.startswith('dh-') else 2):print('thiếu khung, bỏ qua',k);continue
    r=dung(k)
    if not r:print('game không có hình đứng',k);continue
    ten,D,(ox,oy),net=r;ims=[];kh=[];x=0;loi=[]
    goc=[Image.open(fs[n]).convert('RGBA') for n in sorted(fs)]
    d0,s,x0,y0=do(D,goc[0].crop(goc[0].getbbox()));b0=goc[0].getbbox();X=x0-b0[0]*s;Y=y0-b0[1]*s # mọi khung chung một khung vẽ nên chỉ dò khung đầu
    du=max((g.getbbox()[3]*s+Y)/D.height-1 for g in goc) # chân bước ra dài quá hình đứng: ép nhẹ nửa dưới để lúc đi và lúc dừng không nhấp nhô
    if du>.04 and not k.startswith('dh-'):
        y9=round((D.height*.5-Y)/s);B9=max(g.getbbox()[3] for g in goc);f9=max(.84,1-du*.65*D.height/s/(B9-y9));print('  ép nửa dưới',round(f9,2))
        for q,g in enumerate(goc):
            o=Image.new('RGBA',g.size);o.paste(g.crop((0,0,g.width,y9)),(0,0));o.paste(g.crop((0,y9,g.width,B9)).resize((g.width,round((B9-y9)*f9)),Image.LANCZOS),(0,y9));goc[q]=o
    for g in goc:
        b=g.getbbox();j=g.crop(b).resize((round((b[2]-b[0])*s*net),round((b[3]-b[1])*s*net)),Image.LANCZOS);ims.append((j,x));kh.append([x,0,j.width,j.height,round(X+b[0]*s+ox,1),round(Y+b[1]*s+oy,1)]);x+=j.width+2
    S=Image.new('RGBA',(x,max(j.height for j,_ in ims)))
    for j,xx in ims:S.paste(j,(xx,0))
    S.save(G+f'img/buoc_{ten}.webp',quality=86,method=6);B[ten]=[net]+kh;print(ten,'lệch',round(d0,1),'cỡ',round(s*goc[0].height/512,3),kh[0][4:],os.path.getsize(G+f'img/buoc_{ten}.webp')//1024,'KB')
open(p,'w',encoding='utf-8',newline='').write('// khung bước đi, tạo bằng cong-cu/dong-buoc.py: [độ nét, [x, y, rộng, cao trong tấm, chỗ đặt so với góc hình đứng] x số khung]\nwindow.BUOC = '+json.dumps(B,separators=(',',':'))+';\n')
