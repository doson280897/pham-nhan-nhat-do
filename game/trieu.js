// Cảnh triệu hoán: cổng trận, lệnh cháy, ngọc linh căn sáng dần, cột sáng, người (hay vật) hiện ra. Dùng lại được cho quầy quay đồ.
// V.trieu.open({ token, html, pick, snd }) mở cảnh; V.trieu.play(list) chạy một hay nhiều lượt.
// mỗi lượt: { n: 1..5, on: [chỉ số ngọc sáng], cols: [màu theo độ hiếm], draw(c, t), name, dots, line, tag, id }
{
const V = window.Ve, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const GEM = [[195, 214], [330, 313], [282, 476], [108, 476], [59, 313]], ROOT = ['#fff0c0', '#4fe07a', '#3fb4ff', '#ff5a2a', '#e6a04a'], FEET = 598;
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
// chiếu một điểm trên sân đá ra ảnh nền 390x760
const F = (() => { const l = Math.hypot(.25, 12.6); return [.25 / l, 12.6 / l]; })();
const proj = (X, Z) => { const y = -2.7, z = Z + 1 + 8.6, zc = y * F[0] + z * F[1], yc = y * F[1] - z * F[0]; return [195 + 390 * 1.55 * X / zc, 380 - 390 * (1.55 * yc / zc - .02)]; };
const BP = [0, 1, 2, 3, 4].map(i => { const a = i * 1.25664; return proj(Math.sin(a) * 1.95, -Math.cos(a) * 1.95); });
const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}';
const FS = `precision highp float;
uniform sampler2D B,K;uniform vec4 Q,tk;uniform float D,t,op,sp,pl,fl,rv,sw,bu,dim,sh,rb;uniform float G[5],bm[5];uniform vec3 c1,c2,R5[5];uniform vec2 gp[5],bp[5];
float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.31+p.y);}
float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec3 hue(float a){return .55+.45*cos(6.2832*(a+vec3(0,.33,.67)));}
float seg(vec2 p,vec2 a,vec2 b){vec2 d=b-a;return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.));}
mat2 ro(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
void main(){
 vec2 p=(vec2(gl_FragCoord.x,Q.w*D-gl_FragCoord.y)/D-Q.xy)/Q.z;p+=sh*3.*vec2(sin(t*61.),cos(t*53.));
 vec2 C=vec2(195.,336.),q=p-C;float r=length(q)/120.;vec3 a=vec3(0);vec2 s=p;
 if(r<1.)s=C+ro(op*2.6*(1.-r)*(1.-r))*q;
 vec3 b=texture2D(B,clamp(s/vec2(390.,760.),.001,.999)).rgb;
 // cổng xoáy
 float ed=smoothstep(1.02,.93,r);vec3 k1=mix(c1,hue(atan(q.y,q.x)/6.2832+t*.15),rb*.75);
 if(r<1.03){float lr=log(r+.05),th=atan(q.y,q.x)+lr*2.1+t*(.5+op*.9);vec2 w=vec2(cos(th),sin(th));
  float n=nz(w*1.7+lr*2.2+t*.9)*.6+nz(w*4.3+lr*5.+t*1.7)*.4;float o=.16+op;
  b*=1.-ed*min(op,1.)*.8;a+=mix(c2,k1,n)*(smoothstep(.38,.85,n)*1.15+.1)*o*ed*(.45+.75*r);
  a+=mix(k1,vec3(1),.65)*op*op*.05/(r*r+.05)*ed;}
 a+=k1*op*.16/(abs(r-1.)*9.+.14);b+=b*c1*op*1.5*exp(-abs(r-1.25)*3.2);
 // năm ngọc linh căn
 for(int i=0;i<5;i++){float d=length(p-gp[i])/17.;a+=R5[i]*G[i]*(exp(-d*d*1.3)*1.5+.2/(d*d+.4));b+=b*R5[i]*G[i]*2.6*exp(-d*.4);}
 // hai chậu lửa
 for(int i=0;i<2;i++){vec2 e=(p-vec2(i==0?46.:344.,404.))/vec2(19.,-54.);if(abs(e.x)<2.4&&e.y>-.2&&e.y<1.4){float n=nz(vec2(e.x*1.5+float(i)*7.,e.y*2.1-t*2.6)),m=nz(vec2(e.x*3.4,e.y*4.4-t*4.1+float(i)*5.));
   float x=abs(e.x+(n-.5)*1.1*max(e.y,0.)),w=max(.82*(1.-e.y*.8)*smoothstep(-.28,.12,e.y),.02);float f=smoothstep(w,w*.15,x+(m-.5)*.35)*smoothstep(1.2,.5,e.y);
   a+=mix(mix(vec3(1.,.28,.05),vec3(1.,.82,.4),f*f),c1*1.2,min(op,1.)*.75)*f*1.25;}
  float g=length(p-vec2(i==0?46.:344.,385.))/60.;a+=mix(vec3(1.,.42,.12),c1,min(op,1.)*.75)*.2*exp(-g*g*1.4)*(.85+.15*sin(t*9.+float(i)*2.));}
 // trận đồ trên sân
 vec2 uv=vec2(p.x/390.-.5,(380.-p.y)/390.+.02);float ry=${F[0].toFixed(5)}*1.55+${F[1].toFixed(5)}*uv.y,rz=${F[1].toFixed(5)}*1.55-${F[0].toFixed(5)}*uv.y;
 if(ry<-.02){float T=-2.7/ry;vec2 P=vec2(uv.x*T,-9.6+rz*T);float R=length(P),m=smoothstep(526.,540.,p.y)*smoothstep(6.6,5.8,R),lw=.012+.0032*T;
  if(m>0.){float A=atan(P.x,P.y)+t*.25;float l=0.;
   for(int i=0;i<3;i++){float z=abs(R-(i==0?2.98:i==1?3.32:1.18));l+=smoothstep(lw*1.6,0.,z)+.22*exp(-z*9.);}
   float u=fract(A/6.2832*48.);l+=step(3.05,R)*step(R,3.25)*step(.25,u)*step(u,.75)*step(.42,h(vec2(floor(A/6.2832*48.),floor(R*14.))))*.8;
   vec2 W=ro(-t*.32)*P;for(int i=0;i<5;i++){float x=float(i)*1.25664,y=x+2.51327;float z=seg(W,2.98*vec2(sin(x),cos(x)),2.98*vec2(sin(y),cos(y)));l+=smoothstep(lw*1.5,0.,z)+.2*exp(-z*10.);}
   a+=mix(k1,vec3(1),.18)*l*sp*.85*m;a+=k1*sp*.2*exp(-R*.55)*m;b+=b*c1*sp*1.1*exp(-R*.38);
   if(sw>0.&&sw<1.)a+=mix(k1,vec3(1),.4)*smoothstep(.9,0.,abs(R-sw*8.))*(1.-sw)*1.6*smoothstep(500.,560.,p.y);}}
 // cột sáng theo linh căn
 for(int i=0;i<5;i++)if(bm[i]>.004&&p.y<bp[i].y+6.){float x=(p.x-bp[i].x)/8.,y=smoothstep(bp[i].y+6.,bp[i].y-4.,p.y)*smoothstep(-40.,260.,p.y);a+=(R5[i]*exp(-x*x*.8)*(.5+.8*nz(vec2(p.x*.16,p.y*.016+t*3.4)))+vec3(.9)*exp(-x*x*9.))*bm[i]*y;}
 if(pl>.004){float x=(p.x-195.)/(12.+58.*pl),y=smoothstep(${FEET}.+18.,${FEET}.-12.,p.y+abs(x)*6.);float n=nz(vec2(p.x*.13,p.y*.012+t*4.5));a+=(k1*exp(-x*x)*(.45+1.*n)+mix(k1,vec3(1),.6)*exp(-x*x*9.)*.9)*min(pl*1.6,1.3)*y;}
 // tia tỏa khi hiện ra
 if(rv>.004){vec2 e=p-vec2(195.,455.);float d=length(e),x=atan(e.y,e.x);vec2 w=vec2(cos(x),sin(x));float n=nz(w*5.+t*.22)*.6+nz(w*13.-t*.3)*.4;a+=mix(mix(c2,c1,n),hue(x/6.2832*2.+t*.1),rb*.7)*(smoothstep(.42,.86,n)*1.5*exp(-d/210.)+.55*exp(-d*d/16000.))*rv;}
 b*=1.-dim;
 // lệnh bài cháy dần từ dưới lên
 if(tk.w>.004){vec2 e=(p-tk.xy)/(tk.z*vec2(44.,70.));a+=vec3(.9,.7,.35)*tk.w*(1.-bu)*.22*exp(-dot(e,e)*.45);if(max(abs(e.x),abs(e.y))<1.){vec4 x=texture2D(K,e*.5+.5);float v=(1.-e.y)*.3+nz(p*.11)*.28+nz(p*.31)*.12-bu*1.02;float o=x.a*tk.w*step(0.,v);b=mix(b,x.rgb/max(x.a,.01)*mix(.12,1.,smoothstep(0.,.16,v)),o);a+=vec3(2.6,.95,.2)*smoothstep(.07,0.,v)*o*step(.001,bu);}}
 vec3 c=b+a*(1.-b*.5);float mx=max(c.r,max(c.g,c.b));c=mix(c,vec3(mx),smoothstep(1.,3.2,mx)*.7);c=mix(c,mix(vec3(1),c1,.18),clamp(fl,0.,1.));gl_FragColor=vec4(c,1.);}`;
let pulse = [];
let el, gc, gl, U = {}, tb, tkT, fc, c, W, H, D, S, X0, Y0, on = false, last = 0, t = 0, opt = {}, dead = false, busy = false, skip = 0, tapped = null, tw = [], waits = [], bits = [], orbs = [], fig = null, buf = document.createElement('canvas'), rid = 0;
const P = {}, zero = () => Object.assign(P, { op: .12, sp: .28, pl: 0, fl: 0, rv: 0, sw: 0, bu: 0, dim: 0, sh: 0, rb: 0, ta: 0, ts: 1, ty: 690, G: [0, 0, 0, 0, 0], bm: [0, 0, 0, 0, 0], c1: rgb('#7fe8d8'), c2: rgb('#2a6fb8') });
const IDLE = { op: .12, sp: .28, pl: 0, rv: 0, dim: 0, sh: 0, rb: 0 };
// đổi dần một tham số; bỏ qua thì tới đích ngay
const to = (k, v, d = .3, i) => { tw = tw.filter(x => x.k !== k || x.i !== i); const a = i === undefined ? P[k] : P[k][i]; tw.push({ k, i, a: Array.isArray(a) ? a.slice() : a, v, d, s: 0 }); };
const wait = s => new Promise(r => skip ? r() : waits.push({ s, r }));
const all = (k, v, d) => { for (let i = 0; i < 5; i++) to(k, v, d, i); };
const snd = (...a) => opt.snd?.(...a);
function init() {
  const o = { alpha: false, antialias: false, premultipliedAlpha: true }; gl = gc.getContext('webgl', o); if (!gl) { dead = true; return; }
  try {
    const p = gl.createProgram(); for (const [k, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); gl.attachShader(p, x); }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error('link'); gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(p, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(p, 'a'), 2, gl.FLOAT, false, 0, 0);
    for (const k of ['B', 'K', 'Q', 'tk', 'D', 't', 'op', 'sp', 'pl', 'fl', 'rv', 'sw', 'bu', 'dim', 'sh', 'rb', 'G', 'bm', 'c1', 'c2', 'R5', 'gp', 'bp']) U[k] = gl.getUniformLocation(p, k) || gl.getUniformLocation(p, k + '[0]');
    gl.uniform1i(U.B, 0); gl.uniform1i(U.K, 1); gl.uniform3fv(U.R5, ROOT.flatMap(rgb)); gl.uniform2fv(U.gp, GEM.flat()); gl.uniform2fv(U.bp, BP.flat());
  } catch (e) { console.warn('trieu', e.message); dead = true; gc.hidden = true; }
}
function tex(unit, im) { const x = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, x); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !!unit); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return x; }
/* lệnh bài ngọc viền vàng, chữ khắc giữa */
function lenh(ch = '令') {
  const k = document.createElement('canvas'); k.width = 264; k.height = 420; const g = k.getContext('2d'), shp = d => { g.beginPath(); g.moveTo(132, 14 + d); g.quadraticCurveTo(170, 44 + d, 226 - d, 52 + d); g.quadraticCurveTo(244 - d, 90, 236 - d, 130); g.lineTo(236 - d, 330); g.quadraticCurveTo(226 - d, 372 - d, 132, 406 - d); g.quadraticCurveTo(38 + d, 372 - d, 28 + d, 330); g.lineTo(28 + d, 130); g.quadraticCurveTo(20 + d, 90, 38 + d, 52 + d); g.quadraticCurveTo(94, 44 + d, 132, 14 + d); g.closePath(); };
  let G = g.createLinearGradient(20, 0, 244, 420); for (const [a, b] of [[0, '#fff0b8'], [.22, '#b98a35'], [.42, '#f6d98a'], [.65, '#8a5f1e'], [.85, '#e9c56e'], [1, '#7a5118']]) G.addColorStop(a, b); shp(0); g.fillStyle = G; g.fill();
  G = g.createLinearGradient(40, 40, 220, 390); G.addColorStop(0, '#2f6f63'); G.addColorStop(.45, '#0f3a36'); G.addColorStop(1, '#082422'); shp(15); g.fillStyle = G; g.fill(); g.lineWidth = 3; g.strokeStyle = '#0008'; g.stroke(); shp(25); g.lineWidth = 2; g.strokeStyle = '#e9c56e'; g.stroke();
  g.save(); shp(15); g.clip(); G = g.createLinearGradient(30, 40, 200, 210); G.addColorStop(0, '#d9fff030'); G.addColorStop(.5, '#d9fff000'); g.fillStyle = G; g.fillRect(0, 0, 264, 420); g.restore();
  g.strokeStyle = '#e9c56e'; g.lineWidth = 2.5; for (const y of [96, 340]) for (const s of [-1, 1]) { g.beginPath(); g.moveTo(132, y); g.bezierCurveTo(132 + s * 26, y - 18, 132 + s * 54, y - 10, 132 + s * 50, y + 6); g.bezierCurveTo(132 + s * 44, y + 18, 132 + s * 30, y + 8, 132 + s * 36, y + 1); g.stroke(); }
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 132px "Kaiti SC","STKaiti","Songti SC",serif'; g.fillStyle = '#0009'; g.fillText(ch, 135, 222); G = g.createLinearGradient(0, 150, 0, 290); G.addColorStop(0, '#fff3c4'); G.addColorStop(.5, '#e2b457'); G.addColorStop(1, '#a87628'); g.fillStyle = G; g.fillText(ch, 132, 218); return k;
}
const spark = (n, x, y, o = {}) => { for (let i = 0; i < n; i++) { const a = o.a === undefined ? Math.random() * 6.283 : o.a + (Math.random() - .5) * (o.w || 1), v = (o.v || 160) * (.25 + Math.random()); bits.push({ x: x + (Math.random() - .5) * (o.r || 8), y: y + (Math.random() - .5) * (o.r || 8), vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: o.g || 0, l: 0, L: (o.L || 1) * (.5 + Math.random()), s: (o.s || 5) * (.4 + Math.random()), c: o.c || '#ffffff' }); } };
const dotC = {}; const dot = col => dotC[col] ||= (() => { const k = document.createElement('canvas'); k.width = k.height = 64; const g = k.getContext('2d'), G = g.createRadialGradient(32, 32, 0, 32, 32, 32); G.addColorStop(0, '#fff'); G.addColorStop(.18, col); G.addColorStop(.45, col + '55'); G.addColorStop(1, col + '00'); g.fillStyle = G; g.fillRect(0, 0, 64, 64); return k; })();
function size() { const r = el.getBoundingClientRect(); W = r.width; H = r.height; D = Math.min(devicePixelRatio || 1, 2); S = Math.max(W / 390, H / 760); X0 = (W - 390 * S) / 2; Y0 = (H - 760 * S) / 2; for (const k of [gc, fc]) { k.width = Math.round(W * D); k.height = Math.round(H * D); } if (gl) gl.viewport(0, 0, gc.width, gc.height); }
function frame(now) {
  if (!on) return; rid = requestAnimationFrame(frame); const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; t += dt;
  for (const w of tw) { w.s += dt; const f = skip ? 1 : Math.min(1, w.s / w.d), e = 1 - (1 - f) * (1 - f), v = Array.isArray(w.v) ? w.v.map((b, j) => w.a[j] + (b - w.a[j]) * e) : w.a + (w.v - w.a) * e; if (w.i === undefined) P[w.k] = v; else P[w.k][w.i] = v; w.done = f >= 1; } tw = tw.filter(w => !w.done);
  const rs = []; for (const w of waits) { w.s -= dt; if (w.s <= 0 || skip) rs.push(w); } waits = waits.filter(w => !rs.includes(w)); rs.forEach(w => w.r());
  if (!dead && tb) { gl.uniform4f(U.Q, X0, Y0, S, H); gl.uniform4f(U.tk, 195, P.ty, P.ts, P.ta); gl.uniform1f(U.D, D); gl.uniform1f(U.t, calm ? 3 : t % 900); for (const k of ['op', 'sp', 'pl', 'fl', 'rv', 'sw', 'bu', 'dim', 'rb']) gl.uniform1f(U[k], P[k]); gl.uniform1f(U.sh, calm ? 0 : P.sh); gl.uniform1fv(U.G, P.G); gl.uniform1fv(U.bm, P.bm); gl.uniform3f(U.c1, ...P.c1); gl.uniform3f(U.c2, ...P.c2); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, fc.width, fc.height); c.setTransform(D * S, 0, 0, D * S, D * X0, D * Y0);
  if (!calm && Math.random() < dt * (6 + 26 * P.op)) spark(1, 195 + (Math.random() - .5) * 250, 585 + (Math.random() - .5) * 50, { a: -1.57, w: .4, v: 60, L: 1.8, s: 4, c: opt.col || '#7fe8d8' });
  if (fig) { fig.t += dt; frameOf(); person(); }
  c.globalCompositeOperation = 'lighter';
  for (const o of orbs) { o.t += dt; const e = Math.min(1, Math.max(0, (o.t - o.d) / .6)), f = 1 - (1 - e) ** 3, x = 195 + (o.x - 195) * f, y = 336 + (o.y - 336) * f - Math.sin(e * 3.14) * 40, z = (o.n * 7 + 40) * (e ? 1 + .1 * Math.sin(t * 4 + o.x) : 0); c.globalAlpha = o.off ? Math.max(0, 1 - (o.f += dt * 4)) : 1; c.drawImage(dot(o.c), x - z / 2, y - z / 2, z, z); if (o.n > 3) { c.globalAlpha *= .5; c.drawImage(dot(o.c), x - z, y - z / 9, z * 2, z / 4.5); c.drawImage(dot(o.c), x - z / 9, y - z, z / 4.5, z * 2); } }
  // linh căn vừa sáng: vòng sáng lan ra từ viên ngọc, tên hiện ngay cạnh
  pulse = pulse.filter(o => (o.t += dt) < 1.5); for (const o of pulse) { const [x, y] = GEM[o.j], u = Math.min(1, o.t / .55), a = Math.min(1, (1.5 - o.t) * 2.2), col = ROOT[o.j]; c.strokeStyle = col; for (const [d, w] of [[0, 3], [.18, 1.4]]) { const v = Math.max(0, u - d); if (v <= 0) continue; c.globalAlpha = (1 - v) * .95; c.lineWidth = w; c.beginPath(); c.arc(x, y, 16 + 40 * v, 0, 7); c.stroke(); } c.globalAlpha = a; c.lineWidth = 2; c.beginPath(); c.arc(x, y, 19, 0, 7); c.stroke(); if (opt.roots) { c.globalCompositeOperation = 'source-over'; c.font = '700 24px Philosopher,serif'; c.textAlign = 'center'; c.lineWidth = 5; c.lineJoin = 'round'; c.strokeStyle = '#04080ed0'; const Y = y - 30 - 6 * u; c.strokeText(opt.roots[o.j], x, Y); c.fillStyle = col; c.fillText(opt.roots[o.j], x, Y); c.globalCompositeOperation = 'lighter'; } } c.globalAlpha = 1;
  bits = bits.filter(b => { b.l += dt; if (b.l > b.L) return false; b.vy += b.g * dt; b.vx *= 1 - dt * 1.4; b.vy *= 1 - dt * 1.1; b.x += b.vx * dt; b.y += b.vy * dt; const z = b.s * 3.2; c.globalAlpha = Math.min(1, (1 - b.l / b.L) * 1.6); c.drawImage(dot(b.c), b.x - z / 2, b.y - z / 2, z, z); return true; }); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
}
/* khung sáng ôm quanh người: vòng ngọc sau lưng và hai cánh sáng cong hai bên, càng nhiều linh căn càng nhiều lớp */
const ringC = {}; const ringOf = (col, n) => ringC[col + n] ||= (() => {
  const k = document.createElement('canvas'); k.width = k.height = 560; const g = k.getContext('2d'); g.translate(280, 280); g.strokeStyle = g.fillStyle = col; g.lineCap = 'round';
  const draw = () => { g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 200, 0, 7); g.stroke(); if (n > 1) { g.lineWidth = 1.6; g.beginPath(); g.arc(0, 0, 186, 0, 7); g.stroke(); } const m = 8 + n * 4;
    for (let i = 0; i < m; i++) { g.save(); g.rotate(i * 6.2832 / m); g.beginPath(); if (i % 2 || n < 3) { g.arc(0, -193, 3, 0, 7); g.fill(); } else { g.moveTo(0, -200 - 9 * n); g.quadraticCurveTo(5, -208, 13, -201); g.lineTo(-13, -201); g.quadraticCurveTo(-5, -208, 0, -200 - 9 * n); g.fill(); } if (n > 2) { g.lineWidth = 1.6; g.beginPath(); g.arc(0, -172, 13, .5, 2.64); g.stroke(); } g.restore(); } };
  g.shadowColor = col; g.shadowBlur = 22; draw(); draw(); g.shadowBlur = 5; g.globalAlpha = .75; g.strokeStyle = g.fillStyle = '#fff'; draw(); return k; })();
function frameOf() {
  const n = fig.it.n, col = fig.it.cols[n - 1], e = Math.min(1, fig.t / .7), o = 1 - (1 - e) ** 3, k = (fig.out ? Math.max(0, 1 - fig.o) : 1) * o, T = calm ? 0 : t, X = 195, Y = FEET - 142, im = ringOf(col, n); c.save(); c.globalCompositeOperation = 'lighter'; c.translate(X, Y);
  const R = (92 + n * 7) * (.6 + .4 * o); c.save(); c.rotate(T * .22); c.globalAlpha = k * .4; c.drawImage(im, -R * 1.4, -R * 1.4, R * 2.8, R * 2.8); c.restore(); if (n > 3) { c.save(); c.rotate(-T * .3); c.globalAlpha = k * .12; const Q = R * 1.32; c.drawImage(im, -Q * 1.4, -Q * 1.4, Q * 2.8, Q * 2.8); c.restore(); }
  fig.it.on.forEach((j, i) => { const a = T * .5 + i * 6.2832 / n - 1.57, x = Math.cos(a) * R, y = Math.sin(a) * R, z = 40 + 4 * Math.sin(T * 3 + i * 2); c.globalAlpha = k; c.drawImage(dot(ROOT[j]), x - z / 2, y - z / 2, z, z); });
  for (const s of [-1, 1]) for (let i = 0; i < 1 + (n > 1) + (n > 3); i++) { const w = 104 + i * 17, h = 150 - i * 20, G = c.createLinearGradient(0, 140, 0, -h); G.addColorStop(0, col + '00'); G.addColorStop(.35, col); G.addColorStop(.75, '#fff'); G.addColorStop(1, col + '00'); c.strokeStyle = c.fillStyle = G; c.globalAlpha = k * (.38 - i * .1) * (.8 + .2 * Math.sin(T * 2.2 + i)); // cánh sáng: lưỡi liềm thon hai đầu
    c.beginPath(); c.moveTo(s * 40, 136); c.bezierCurveTo(s * (w + 24), 92, s * (w + 18), -h * .4, s * (w - 34), -h); c.bezierCurveTo(s * (w + 9), -h * .4, s * (w + 9), 86, s * 40, 136); c.fill(); }
  c.restore(); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
}
function person() { // từ bóng sáng hiện dần thành người
  const f = fig, s = Math.min(1, f.t / .9), k = f.out ? Math.max(0, 1 - (f.o += .09)) : Math.min(1, f.t * 5); if (f.out && !k) { fig = null; return; }
  const R = Math.min(2, D * S * 1.1), w = Math.round(300 * R); if (buf.width !== w) buf.width = buf.height = w; const g = buf.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, w); g.setTransform(R, 0, 0, R, 150 * R, 280 * R); f.it.draw(g, calm ? 1 : t);
  if (s < 1) { g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = 1 - s * s; g.fillStyle = '#fffdf2'; g.fillRect(0, 0, w, w); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; }
  c.globalAlpha = k * .55; const G = c.createRadialGradient(195, 0, 4, 195, 0, 62); G.addColorStop(0, '#000'); G.addColorStop(1, '#0000'); c.save(); c.translate(0, FEET + 2); c.scale(1, .2); c.fillStyle = G; c.fillRect(120, -70, 150, 140); c.restore(); c.globalAlpha = k; const z = 1 + (1 - s) * .06; c.drawImage(buf, 195 - 150 * z, FEET - 280 * z, 300 * z, 300 * z); c.globalAlpha = 1;
}
const q = s => el.querySelector(s), show = (s, v) => q(s).classList.toggle('on', !!v);
const tint = (it, i, d = .3) => { const col = it.cols[i]; opt.col = col; to('c1', rgb(col), d); to('c2', rgb(it.cols[Math.max(0, i - 1)]).map(x => x * .7), d); };
/* ngọc sáng lần lượt, màu trận đổi dần lên theo độ hiếm */
async function charge(it) {
  const n = it.n; for (let i = 0; i < n; i++) { const j = it.on[i]; tint(it, i); to('dim', .42, .3); all('bm', 0, .25); to('G', 1, .16, j); to('bm', .5, .3, j); to('op', .22 + .05 * i, .3); to('sp', .35 + .06 * i, .3); pulse.push({ j, t: 0 }); spark(10, ...GEM[j], { c: ROOT[j], v: 90, L: .7 }); snd('ngoc', i); await wait(.5 + i * .08); }
  if (n > 3) { to('dim', .55 + (n - 4) * .1, .35); to('sh', 0, .2); snd('nin'); await wait(n > 4 ? .85 : .5); }
  if (n > 4) { to('rb', .5, .5); to('dim', .45, .5); to('sh', .25, .6); snd('rung'); for (let i = 0; i < 6; i++) { spark(7, 195, 336, { c: ROOT[i % 5], v: 260, L: .8 }); await wait(.12); } }
}
async function boom(it, short) {
  const n = it.n; tint(it, n - 1, .1); to('pl', .22 + n * .04, short ? .16 : .3); to('op', .5, .3); if (!short) snd('cot', n); await wait(short ? .16 : .28 + n * .05);
  to('fl', .16 + n * .03, .1); snd('no', n); await wait(.09); fig = { it, t: 0, o: 0 }; to('fl', 0, .35 + n * .07); to('dim', .4, .2); to('sh', 0, .3); P.sw = 0.001; to('sw', 1, .9); to('pl', .0, .7); to('rv', .1 + n * .035, .3); to('op', .2 + n * .02, .8); to('sp', .3 + n * .04, .5); all('bm', 0, .6); for (let i = 0; i < 5; i++) to('G', it.on.includes(i) ? .9 : 0, .4, i);
  if (n === 5) to('rb', .35, .8); spark(8 + n * 6, 195, 480, { c: it.cols[n - 1], v: 200 + n * 40, L: 1.3, g: 90, r: 60 }); if (n > 3) for (const j of it.on) spark(6, 195, 440, { c: ROOT[j], v: 300, L: 1.4, r: 50 });
  await wait(.32); const e = q('.tn'); e.innerHTML = opt.card(it); e.style.setProperty('--c', it.cols[n - 1]); e.className = 'tn on n' + n; await wait(short ? .25 : .5);
}
const tapIt = () => new Promise(r => { if (skip > 1) return r(); show('.th', 1); tapped = () => { tapped = null; show('.th', 0); r(); }; });
const clear = () => { q('.tn').className = 'tn'; if (fig) fig.out = 1; all('G', 0, .25); to('rv', 0, .25); to('rb', 0, .3); };
async function play(list) {
  if (busy || !on || !list.length) return; busy = true; skip = 0; el.classList.add('run'); q('.tg').innerHTML = ''; show('.tg', 0); clear(); orbs = []; const best = list.reduce((a, b) => b.n > a.n ? b : a);
  tint({ cols: ['#7fe8d8'] }, 0, .1); Object.assign(P, { ta: 0, bu: 0, ts: .55, ty: 640 }); to('ta', 1, .25); to('ts', 1, .5); to('ty', 372, .55); snd('len'); await wait(.62); to('bu', 1, .75); to('ty', 352, .75); to('sp', .7, .6); snd('chay'); for (let i = 0; i < 7; i++) { spark(5, 195, 435 - i * 20, { c: '#ff9a3c', a: -1.57, w: 1.6, v: 90, r: 70, L: 1 }); await wait(.09); } to('ta', 0, .1);
  if (list.length > 1) {
    await charge({ ...best, n: Math.min(best.n, 3), on: best.on.slice(0, 3) }); skip = skip > 1 ? 2 : 0; to('fl', .18, .1); snd('no', 2); await wait(.1); to('fl', 0, .5); to('op', .4, .6); all('bm', 0, .5); all('G', 0, .5); to('sh', 0, .2);
    orbs = list.map((it, i) => { const a = -Math.PI * (.08 + .84 * i / (list.length - 1)); return { x: 195 - Math.cos(a) * 158, y: 262 + Math.sin(a) * 118, n: it.n, c: it.cols[it.n - 1], d: i * .05, t: 0, f: 0 }; }); await wait(1.2);
    for (let i = 0; i < list.length && skip < 2; i++) { const it = list[i]; if (i) { clear(); await wait(.2); } orbs[i].off = 1; spark(14, orbs[i].x, orbs[i].y, { c: orbs[i].c }); if (it.n > 3) await charge(it); if (skip === 1) skip = 0; await boom(it, it.n < 4); if (skip === 1) skip = 0; await tapIt(); }
    skip = 0; orbs = []; clear(); to('op', .3, .4); to('sp', .4, .4); await wait(.15); const g = q('.tg'); g.innerHTML = list.map((it, i) => opt.cell(it, i)).join(''); show('.tg', 1); opt.pics?.(g); snd('no', best.n > 3 ? 3 : 1); if (best.n > 3) { tint(best, best.n - 1); to('rv', .15, .4); }
  } else { await charge(best); if (skip === 1) skip = 0; await boom(best); }
  skip = 0; busy = false; el.classList.remove('run'); opt.done?.();
}
function tap() { if (!busy) return; if (tapped) tapped(); else if (!skip) skip = 1; }
function open(o) {
  if (on) return; opt = o; on = true; busy = false; skip = 0; tw = []; waits = []; bits = []; pulse = []; orbs = []; fig = null; tapped = null; zero(); el = document.createElement('div'); el.id = 'trieu'; el.innerHTML = `<canvas class="gc"></canvas><canvas class="fc"></canvas><div class="tn" role="status"></div><div class="tg"></div><p class="th">Chạm để tiếp</p><button class="ts">Bỏ qua</button><div class="tu"></div>`; document.querySelector('#app').append(el);
  gc = q('.gc'); fc = q('.fc'); c = fc.getContext('2d'); gl = null; dead = false; tb = null; init(); size();
  V.when('bgt', im => { if (!on || !gl || dead) return; try { tb = tex(0, im); tkT = tex(1, o.token || lenh()); } catch { dead = true; gc.hidden = true; } });
  fc.addEventListener('click', tap); q('.tn').addEventListener('click', () => busy && tap()); q('.ts').addEventListener('click', () => { skip = 2; tapped?.(); }); ui(); last = performance.now(); rid = requestAnimationFrame(frame);
}
const ui = () => { if (on) q('.tu').innerHTML = opt.html(); };
function close() { if (!on) return; on = false; cancelAnimationFrame(rid); waits = []; tapped = null; /* bỏ phần diễn dở, đừng đánh thức nó khi khung đã mất */ gl?.getExtension('WEBGL_lose_context')?.loseContext(); el.remove(); el = null; busy = false; }
addEventListener('resize', () => on && size());
V.trieu = { open, play, close, ui, get on() { return on; }, get busy() { return busy; } };
}
