# Đóng hình lẻ từ thư mục ảnh gốc vào game/img: python3 cong-cu/dong-canh.py <thư mục>. Có hình nào thì đóng hình đó.
# canh-*: nền một màn; ruong-1..4 và -mo: rương đóng, mở; mui-ten; *-trum-<mã>-nga: trùm lúc nằm xuống.
import glob,json,os,re,sys
from PIL import Image,ImageEnhance
D=sys.argv[1];O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../game/img/')
NEN={'dong-hanh':('n_doi',.72,.8),'thanh-tuu':('n_tuu',.9,1),'tuan':('n_tuan',.72,.9),'tang-kinh':('n_kinh',.9,.72)} # tên trong game, độ màu, độ sáng: nền phải dịu
def luu(i,n,q=84):i.save(O+n+'.webp',quality=q,method=6,alpha_quality=90);print(n,i.size,os.path.getsize(O+n+'.webp')//1024,'KB')
def hop(f):i=Image.open(f).convert('RGBA');return i.crop(i.getchannel('A').point(lambda a:255 if a>12 else 0).getbbox())
for k,(n,m,s) in NEN.items():
    f=f'{D}/canh-{k}.png'
    if os.path.exists(f):luu(ImageEnhance.Brightness(ImageEnhance.Color(Image.open(f).convert('RGB')).enhance(m)).enhance(s).resize((900,1588),3),n,80)
if os.path.exists(f'{D}/ruong-1.png'): # 4 cột phẩm, hàng trên đóng, hàng dưới mở, ô 200; hai hình một rương cùng tỉ lệ, cùng đáy
    S=Image.new('RGBA',(800,400))
    for c in range(4):
        a,b=hop(f'{D}/ruong-{c+1}.png'),hop(f'{D}/ruong-{c+1}-mo.png');k=min(162/a.width,184/b.height,184/b.width)
        for r,i in enumerate((a,b)):
            if c==0:i=Image.merge('RGBA',(*ImageEnhance.Brightness(i.convert('RGB')).enhance(.8).split(),i.getchannel('A'))) # gỗ mộc trắng quá thì chói
            j=i.resize((round(i.width*k),round(i.height*k)),3);S.alpha_composite(j,(c*200+100-j.width//2,r*200+192-j.height))
    luu(S,'ruong')
if os.path.exists(f'{D}/mui-ten.png'):i=hop(f'{D}/mui-ten.png');luu(i.resize((320,round(320*i.height/i.width)),3),'muiten')
for f in glob.glob(f'{D}/*-trum-*-nga.png'):
    i=hop(f);luu(i.resize((480,round(480*i.height/i.width)),3),'nga_'+re.search(r'trum-(\w+)-nga',f)[1])
NL=['yeu-cot','duong-hon-moc','hoang-long-dan','phu-chi'] # nguyên liệu, đúng thứ tự L.NL trong logic.js
if os.path.exists(f'{D}/nl-yeu-cot.png'):
    S=Image.new('RGBA',(720,180))
    for n,k in enumerate(NL):i=hop(f'{D}/nl-{k}.png');i.thumbnail((168,168),3);S.alpha_composite(i,(n*180+90-i.width//2,90-i.height//2))
    luu(S,'nl')
# avatar 6 cột 2 hàng (Hàn Lập, Nam Cung Uyển), khung 7 cột 2 hàng (khung-cg-1..6, khung-tt-1..8, đúng thứ tự L.KHUNG)
def o(ten,f,c,w):
    if not os.path.exists(f'{D}/{f[0]}.png'): return
    S=Image.new('RGBA',(c*w,2*w))
    for i,k in enumerate(f):S.alpha_composite(Image.open(f'{D}/{k}.png').convert('RGBA').resize((w,w),3),(i%c*w,i//c*w))
    luu(S,ten)
o('avt',[f'avt-{h}-{i}' for h in('hl','ncu') for i in range(1,7)],6,256)
o('khung',[f'khung-cg-{i}' for i in range(1,7)]+[f'khung-tt-{i}' for i in range(1,9)],7,288)
# bốn chiêu lớn ở cột 6, 7 của tấm chiêu (7 cột, ô 192; hàng trên Hàn Lập, hàng dưới Nam Cung Uyển)
if os.path.exists(f'{D}/chieu-hl-6.png'):
    S=Image.open(O+'chieu.webp').convert('RGB')
    for r,h in enumerate(('hl','ncu')):
        for c in(6,7):S.paste(Image.open(f'{D}/chieu-{h}-{c}.png').convert('RGB').resize((192,192),3),((c-1)*192,r*192))
    luu(S,'chieu',88)
# năm linh căn: kim mộc thủy hỏa thổ, mỗi ô 144
if os.path.exists(f'{D}/goc-kim.png'):
    S=Image.new('RGBA',(144*5,144))
    for i,k in enumerate(('kim','moc','thuy','hoa','tho')):S.paste(Image.open(f'{D}/goc-{k}.png').convert('RGBA').resize((144,144),3),(i*144,0))
    luu(S,'goc',88)
# hình nhỏ trong trận: trăng, cánh hoa, băng, đá, mỗi ô 192 (fx.js gọi theo thứ tự này); kèm đan, chuông, nền avatar
if os.path.exists(f'{D}/hx-trang.png'):
    S=Image.new('RGBA',(192*4,192))
    for i,k in enumerate(('trang','canh-hoa','bang','da')):S.paste(Image.open(f'{D}/hx-{k}.png').convert('RGBA').resize((192,192),3),(i*192,0))
    luu(S,'fx_hx',90)
    for a,b in(('dan-tu-linh','ph_dkhi'),('dan-pha-canh','ph_ddot'),('chuong','chuong')):luu(Image.open(f'{D}/{a}.png').convert('RGBA').resize((160,160),3),b,90)
    luu(Image.open(f'{D}/canh-avatar.png').convert('RGB').resize((810,1440),3),'n_av',82)
# trùm vẽ lại: <vùng>-trum-<tên>.png thay hình đứng trong v_<vùng>, quai và b_<vùng>. Chạy trước dong-buoc.py
THAT=json.loads(re.search(r'window\.THAT = (\{.*?\});',open('game/that.js',encoding='utf-8').read(),re.S)[1]);QUAI=json.loads(re.search(r'window\.QUAI=(\[.*?\])',open('game/that.js',encoding='utf-8').read())[1])
for f in glob.glob(f'{D}/*-trum-*.png'):
    m=re.match(r'(\w\w)-trum-([a-z]+)\.png$',os.path.basename(f))
    if not m:continue
    l,k=m.groups();i=hop(f)
    def o(w,h):q=min(w/i.width,h/i.height);return i.resize((round(i.width*q),round(i.height*q)),3)
    x,y,w,h,_=THAT[l][k];S=Image.open(O+f'v_{l}.webp').convert('RGBA');S.paste((0,0,0,0),(x,y,x+w,y+h));j=o(w,h);S.paste(j,(x+(w-j.width)//2,y+h-j.height));luu(S,f'v_{l}',92)
    S=Image.open(O+'quai.webp').convert('RGBA');n=QUAI.index(k);x,y=n%6*180,n//6*180;S.paste((0,0,0,0),(x,y,x+180,y+180));j=o(168,172);S.paste(j,(x+(180-j.width)//2,y+176-j.height));luu(S,'quai',92)
    luu(o(524,608),f'b_{l}',90)
# nền phòng luyện khí, luyện đan, bệ bốc bảo: hạ sáng, tối dần lên trần và xuống chân cho chữ nổi. Chỗ miệng lò, mặt đe ghi trong phong.js và MIENG, BUNG của main.js
import numpy as np
for a,b,s in(('ren','ph_ren',.62),('dan','ph_dan',.66),('boc','n_boc',.42)):
    if os.path.exists(f'{D}/vl-nen-{a}.png'):
        x=np.asarray(Image.open(f'{D}/vl-nen-{a}.png').convert('RGB').resize((864,1525),3)).astype(float);y=np.linspace(0,1,1525)[:,None,None]
        x*=s*np.clip(.45+y/.22*.55,0,1)*np.clip(1-(y-.66)/.3*.85,.15,1);luu(Image.fromarray(x.clip(0,255).astype('uint8')),b,82)
if os.path.exists(f'{D}/canh-sanh-rong.png'):luu(Image.open(f'{D}/canh-sanh-rong.png').convert('RGB').crop((0,0,1920,1080)),'bgrong',84)
for n in('kiem','bang','ngon','nut','lua'):
    if os.path.exists(f'{D}/fx_{n}.png'):luu(Image.open(f'{D}/fx_{n}.png').convert('RGBA'),f'fx_{n}',90)
if os.path.exists(f'{D}/hx-day-leo.png'):luu(hop(f'{D}/hx-day-leo.png').resize((150,170),3),'fx_leo',90)
for f in glob.glob(f'{D}/**/sach.png',recursive=True):luu(Image.open(f).convert('RGBA'),'sach',88)
