# Đóng hình lẻ từ thư mục ảnh gốc vào game/img: python3 cong-cu/dong-canh.py <thư mục>. Có hình nào thì đóng hình đó.
# canh-*: nền một màn; ruong-1..4 và -mo: rương đóng, mở; mui-ten; *-trum-<mã>-nga: trùm lúc nằm xuống.
import glob,os,re,sys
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
