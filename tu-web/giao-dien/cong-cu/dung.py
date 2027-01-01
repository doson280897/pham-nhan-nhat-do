import re,base64,io
from PIL import Image
def u(im,q=88):
    b=io.BytesIO();im.save(b,'WEBP',quality=q,method=6);return 'url(data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()+')'
P={}
for k in('ngoc','da','son'):
    im=Image.open(f'nut/tt-nut-{k}.webp');w,h=im.size;c=76
    P[k+'-l']=u(im.crop((0,0,c,h)));P[k+'-r']=u(im.crop((w-c,0,w,h)));P[k+'-m']=u(im.crop((c,0,w-c,h)).resize((300,h)),84)
b=Image.open('nut/tt-bang.webp');w=b.width
P['bang-l']=u(b.crop((0,0,80,80)),92);P['bang-r']=u(b.crop((w-80,0,w,80)),92);P['bang-m']=u(b.crop((80,0,w-80,80)).resize((240,80)),88)
s=open('tu-tien.src.css').read();s=re.sub('@@(.+?)@@',lambda m:P[m[1]],s);open('../tu-tien.css','w').write(s);print(len(s))
