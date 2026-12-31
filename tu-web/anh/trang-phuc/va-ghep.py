#!/usr/bin/env python3
# va-ghep.py <dan.js> : thêm (hoặc làm mới) phần ghép vũ khí vào tay người mặc trang phục. Chạy lại bao nhiêu lần cũng được.
import sys,os,re
f=sys.argv[1];d=os.path.dirname(os.path.abspath(__file__));s=open(f,encoding='utf8').read()
code='/*GHEP*/\n'+open(d+'/bang.js',encoding='utf8').read()+open(d+'/ghep.js',encoding='utf8').read()+'/*HET GHEP*/\n'
if '/*GHEP*/' in s: s=re.sub(r'/\*GHEP\*/\n.*?/\*HET GHEP\*/\n',lambda m:code,s,flags=re.S)
else:
    def r(a,b,n=1):
        global s
        assert s.count(a)==n,(s.count(a),a); s=s.replace(a,b)
    r('// ảnh theo hệ vũ khí: nv0w2',code+'// ảnh theo hệ vũ khí: nv0w2')
    r(']) if (C[k]) return k;',']) if (C[k] || mat(k)) return k;')
    r('n = name(i, o.r), q = C[n], im = V.get(n); if (!im) return false;','n = name(i, o.r), im = lay(n), q = C[n]; if (!im) return false;')
    r('const n = name(i, r), im = V.get(n); return im &&','const n = name(i, r), im = lay(n); return im &&')
    r('=> V.when(name(i, r),','=> cho(name(i, r),',2)
    r("const has = (i, k) => !!(k && ","const has = (i, k) => !!(k && (B[`nv${i}s${k}`] || ")
    r("startsWith(`nv${i}s${k}`)));","startsWith(`nv${i}s${k}`))));")
open(f,'w',encoding='utf8').write(s)
# thêm hàng ảnh theo hệ vũ khí còn thiếu (../vu-khi/hang-C.txt)
h=d+'/../vu-khi/hang-C.txt'
if os.path.exists(h):
    s=open(f,encoding='utf8').read()
    for l in open(h,encoding='utf8').read().splitlines():
        k=l.strip().split(':')[0]
        if k and not re.search(r'^\s*'+k+r'\s*:',s,re.M): s=s.replace('const C = {\n','const C = {\n'+l+'\n',1);print('+',k)
    open(f,'w',encoding='utf8').write(s)
