# Dựng mục lục ảnh: README.md trong từng thư mục của game/images/, có hình nhỏ, tên file và nút tải lên. release.py tự gọi.
import os
I=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../game/images');KHO='https://github.com/doson280897/pham-nhan-nhat-do/upload/main/game/images'
TEN={'':'Ảnh trong game','characters':'Nhân vật chính','lobby':'Đứng ở Sảnh','battle':'Trong trận','hats':'Mũ đội ở Sảnh','boots':'Giày mang ở Sảnh','weapons-lobby':'Vũ khí cầm ở Sảnh','weapons-battle':'Vũ khí cầm trong trận','companions':'Đồng hành','monsters':'Quái','bosses':'Trùm','pets':'Linh thú, linh trùng','maps':'Vùng đất','story':'Tranh truyện','equipment':'Trang bị','icons':'Hình trong túi đồ','swords':'Kiếm','bows':'Cung','spears':'Thương','fans':'Quạt','robes':'Áo','treasures':'Bảo vật','items':'Đồ dùng','materials':'Nguyên liệu, đan dược','books':'Sách công pháp','talismans':'Phù lục','flags':'Trận kỳ','artifacts':'Chí bảo','chests':'Rương','map-objects':'Vật trên map','encounters':'Kỳ ngộ','plants':'Cây thuốc','forged-weapons':'Vũ khí rèn','cave-home':'Đồ trong động phủ','misc':'Đồ khác','skills':'Chiêu thức','battle-cards':'Thẻ chọn chiêu trong trận','effects':'Hiệu ứng (nền đen là trong suốt)','backgrounds':'Nền các màn','ui':'Giao diện','avatars':'Avatar','avatar-frames':'Khung avatar','badges':'Huy hiệu, nút menu','elements':'Linh căn','generated':'Máy tự ghép, đừng đổi'}
CHU='`full-body` hình lớn, `portrait` hình đứng nhỏ, `face` khuôn mặt, `icon` hình nhỏ trong bảng, `battle-stand` đứng trong trận, `battle-attack` lúc đánh, `walk-1`, `walk-2`... bước đi, `defeated` lúc ngã, `scene` tranh vùng đất, `ground` mặt đất.'
CACH='''## Đổi một tấm

1. Vào đúng thư mục, xem hình nhỏ để biết **tên file**.
2. Đặt ảnh mới **trùng tên** đó. Đuôi `.png`, `.jpg`, `.webp` đều được, cỡ nào cũng được.
3. Bấm **Tải ảnh lên đây**, chọn ảnh, bấm **Commit changes**.
4. Chờ khoảng 1 đến 2 phút, **đóng hẳn game rồi mở lại**.

Game tự thu cho vừa chỗ cũ. Người, quái, đồ vật thì nên để **nền trơn một màu** (xanh lá là tốt nhất), game tự xóa nền. Tranh truyện và nền màn thì ảnh nào cũng được, game cắt giữa cho vừa khung.

Muốn trả lại ảnh cũ: xóa tấm `.png` hoặc `.jpg` vừa tải lên. Nếu đã đè lên tấm `.webp` thì vào **History** của tấm đó lấy lại bản trước.

- Nhân vật ở Sảnh: vẽ luôn vũ khí trong tay nếu muốn có. Với ảnh bạn tự đổi, game không vẽ thêm vũ khí, mũ, giày và không chớp mắt, kẻo lệch chỗ.
- Chỉ đổi hình đứng trong trận thì lúc đi dùng luôn hình đó. Muốn có bước đi thì đổi cả `walk`.
'''
def anh(d):return sorted(f for f in os.listdir(d) if f.lower().endswith(('.webp','.png','.jpg','.jpeg')))
def dau(d): # một hình đại diện cho thư mục
    L=anh(d)
    for t in ('portrait','full-body','battle-stand','scene'):
        for f in L:
            if f.startswith(t+'.'):return f
    if L:return L[0]
    for s in sorted(os.listdir(d)):
        if os.path.isdir(os.path.join(d,s)) and (x:=dau(os.path.join(d,s))):return s+'/'+x
def bang(o,cot=4):
    r='<table>\n'
    for i in range(0,len(o),cot):r+='<tr>'+''.join(f'<td align="center">{x}</td>' for x in o[i:i+cot])+'</tr>\n'
    return r+'</table>\n'
for d,S,F in os.walk(I):
    S.sort();p=os.path.relpath(d,I).replace(os.sep,'/');p='' if p=='.' else p;n=p.split('/')[-1];t=TEN.get(n,n.replace('-',' '))
    s=f'# {t}\n\n'
    if p.startswith('generated'):s+='Các tấm này do game ghép từ ảnh nhỏ. Muốn đổi gì thì đổi ảnh nhỏ ở thư mục khác, game tự ghép lại.\n'
    else:
        if not p:s+=CACH+'\n## Các nhóm\n\n'
        elif anh(d):s+=f'**[Tải ảnh lên đây]({KHO}/{p})** · [Cách đổi ảnh]({"../"*(p.count("/")+1)}README.md)\n\n'
        if S:s+=bang([f'<a href="{x}"><img src="{x}/{dau(os.path.join(d,x))}" height="90"><br>{TEN.get(x,x)}</a>' for x in S if x!='generated' and dau(os.path.join(d,x))])+'\n'
        if L:=anh(d):
            s+=bang([f'<img src="{x}" height="110"><br><code>{x}</code>' for x in L])
            if any(x.split('.')[0] in('battle-stand','scene','full-body') for x in L):s+='\n'+CHU+'\n'
    open(os.path.join(d,'README.md'),'w',encoding='utf-8',newline='\n').write(s)
