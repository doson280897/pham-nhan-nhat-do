# Đóng khung linh thú trong trận: python3 cong-cu/dong-thu.py <thư mục có thu-<tên>[-di]-chay-0..2.png 640x640>
# Ra img/thu.webp: 8 hàng (nghi, diep, ho, quy; mỗi con thường rồi dị chủng), 3 cột, ô 300x260. Cỡ và chân canh theo ô đứng trong img/pets.webp
import sys,os
from PIL import Image
D=sys.argv[1];G=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','game','img','')
P=Image.open(G+'pets.webp').convert('RGBA');A=Image.new('RGBA',(900,260*8))
for r,(i,n) in enumerate([(0,'nghi'),(1,'nghi-di'),(2,'diep'),(3,'diep-di'),(8,'ho'),(9,'ho-di'),(10,'quy'),(11,'quy-di')]):
    c=P.crop((i%4*480,i//4*420,i%4*480+480,i//4*420+420)).getbbox();F=[Image.open(f'{D}/thu-{n}-chay-{k}.png').convert('RGBA') for k in range(3)];b=F[0].getbbox()
    s=((c[2]-c[0])*(c[3]-c[1])/((b[2]-b[0])*(b[3]-b[1])))**.5;dx=(c[0]+c[2])/2-(b[0]+b[2])/2*s+60;dy=c[3]-b[3]*s+90
    for k,f in enumerate(F):
        q=f.getbbox();x0,y0,x1,y1=q[0]*s+dx,q[1]*s+dy,q[2]*s+dx,q[3]*s+dy
        if x0<0 or y0<0 or x1>600 or y1>520:print('tràn ô',n,k,[round(v) for v in (x0,y0,x1,y1)])
        S=f.transform((1200,1040),Image.AFFINE,(1/s/2,0,-dx/s,0,1/s/2,-dy/s),Image.BICUBIC).resize((300,260),Image.BOX);A.paste(S,(k*300,r*260))
A.save(G+'thu.webp',quality=90,method=6);print(os.path.getsize(G+'thu.webp')//1024,'KB')
