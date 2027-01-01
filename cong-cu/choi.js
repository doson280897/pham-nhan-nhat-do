// Máy tự chơi để đo nhịp game. Chạy: node choi.js <hạt> <hệ 0-3> <khéo 0-1> <giây chạy> 0 1. Chạy lại cùng tham số thì chơi tiếp từ chỗ cũ.
const L=require(process.env.LOGIC||require('path').join(__dirname,'../game/logic.js'));
const [,,seed0='1',path='2',skill='0.8',wall='45',start='0']=process.argv;
let s0=+seed0*7919+1;Math.random=()=>{s0|=0;s0=s0+0x6D2B79F5|0;let t=Math.imul(s0^s0>>>15,1|s0);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// TRAN=0: không bày trận. TUYEN=0: không bao giờ mua lượt chiêu mộ bằng linh thạch (người chơi không biết mẹo). LOGIC=<đường dẫn>: đo bản logic.js khác
const TRAN=process.env.TRAN!=='0',TUYEN=process.env.TUYEN!=='0',SK=+skill,DT=1/30;
// kiem tra logic co dung Math.random luc nap hay khong: rnd = Math.random da bat truoc => goi setter khong co
function bot(B){ // huong di
  const h=B.hero;let ax=0,ay=0;const add=(x,y,w)=>{const d=Math.hypot(x,y)||1;ax+=x/d*w;ay+=y/d*w};
  const R=[112,300,185,126][B.w]||130,hpq=h.hp/h.max,keep=hpq<.5?170:B.w===1?150:80;
  let n=0;for(const f of B.foes){const dx=h.x-f.x,dy=h.y-f.y,d=Math.hypot(dx,dy);if(d<keep){add(dx,dy,(keep-d)/keep*(f.chief||f.elite?3:1.3));n++}}
  for(const z of B.zones){if(z.ln){const[a,b,c,d,w]=z.ln,L2=(c-a)**2+(d-b)**2||1,t=Math.max(0,Math.min(1,((h.x-a)*(c-a)+(h.y-b)*(d-b))/L2)),px=a+(c-a)*t,py=b+(d-b)*t,q=Math.hypot(h.x-px,h.y-py);if(q<(w||20)+26)add(h.x-px||1,h.y-py,5)}else{const q=Math.hypot(h.x-z.x,h.y-z.y);if(q<z.r+22)add(h.x-z.x||1,h.y-z.y,5)}}
  for(const p of B.pools){const q=Math.hypot(h.x-p.x,h.y-p.y);if(q<p.r+16)add(h.x-p.x||1,h.y-p.y,3)}
  for(const b of B.bolts){const dx=h.x-b.x,dy=h.y-14-b.y,v=Math.hypot(b.vx,b.vy),u=(dx*b.vx+dy*b.vy)/v;if(u>0&&u<120){const s=(dx*b.vy-dy*b.vx)/v;if(Math.abs(s)<26)add(b.vy*(s>=0?1:-1),-b.vx*(s>=0?1:-1),2.5)}}
  let g=null,m=1e9;for(const c of B.chests){const d=Math.hypot(c.x-h.x,c.y-h.y)*.5;if(d<m){m=d;g=c}}for(const o of B.orbs){const d=Math.hypot(o.x-h.x,o.y-h.y)*(o.t&&hpq<.7?.3:1);if(d<m){m=d;g=o}}
  if(B.meet&&B.meet.k!=='hiem'&&B.meet.k!=='kiep')g=B.meet;
  if(g)add(g.x-h.x,g.y-h.y,.9);
  const c=B.closest(700);if(c&&B.w!==1){const d=Math.hypot(c.x-h.x,c.y-h.y);if(d>R*.8)add(c.x-h.x,c.y-h.y,.7)}
  const q=Math.hypot(ax,ay);return q<.15?[0,0]:[ax/q,ay/q]}
const pri=['+','*','kiem','cong','set','toc','hoa','bang','mau','tam','chieu','hut','chay'];
const HZ=Math.round(3+ (1-SK)*12); // phan xa cham
function run(st,map,hard,maxT){const B=new L.Arena(st,map,hard);let mx=0,my=0,k=0;while(!B.over&&B.time<maxT){if(B.choice){const c=B.choice.slice().sort((a,b)=>{const r=x=>x[0]==='+'?0:x[0]==='*'?1:pri.indexOf(x);return r(a)-r(b)});B.take(c[0]);continue}
  if(k++%HZ===0){[mx,my]=bot(B);if(Math.random()>SK+.15){mx=my=0}}
  B.step(DT,mx,my);
  if(TRAN&&k%15===0&&B.bay&&!B.tran&&B.near(B.hero.x,B.hero.y,220).length>3)B.bay();
  if(k%6===0){const h=B.hero,m=B.near(h.x,h.y,200).length,w=B.foes.some(f=>f.wind>0),big=B.foes.some(f=>(f.chief||f.elite)&&Math.hypot(f.x-h.x,f.y-h.y)<330);if(w||m>4)B.cast(0);if(m>6||big){B.cast(1);B.cast(3);B.cast(4);B.cast(6)}if(m>3||big)B.cast(5);if(h.hp<h.max*.6)B.cast(2)}
  B.ev.length=0}
 const o={z:B.z,t:B.time,win:B.over!=='lose',kills:B.kills};B.finish();return o}
function up(st){ // lam moi viec nen lam
  for(let i=0;i<400;i++){let did=0;
   while((st.lenh>0||TUYEN&&st.stone>L.rollCost(st)*3&&st.comp.some(c=>c.up<L.UPM))&&L.roll(st))did=1;const DANH=Object.keys(L.BAO).filter(k=>st.bao[k][0]<L.BAOMAX&&st.bao[k][1]>=L.baoCan(st.bao[k][0])).map(k=>L.baoGia(st,k)).sort((a,b)=>a-b)[0];st.team=L.bestTeam(st);
   while(st.egg.some(Boolean)&&st.pets.length<L.PETCAP&&L.hatch(st))did=1;
   if(st.pets.length){const b=st.pets.slice().sort((a,b)=>L.pPow(b)*(b.k===0?1.2:1)-L.pPow(a)*(a.k===0?1.2:1))[0];if(!L.petOf(st)||L.pPow(b)>1.3*L.pPow(L.petOf(st)))st.pet=b.id;const p=L.petOf(st);while(L.feed(st,p))did=1}
   if(L.KY)for(const k of Object.keys(L.KY).sort((a,b)=>st.ky[a]-st.ky[b]))if(L.kyUp(st,k))did=1;
   if(L.equipBest(st))did=1;if(L.mergeAll(st).length)did=1;
   for(const k in st.book)while(L.upBook(st,k))did=1;for(const c of st.comp)while(L.saoUp(c))did=1;for(const k in L.BAO)while(L.baoOk(st,k)&&L.luyenBao(st,k))did=1;
   for(const it of st.eq)if(it)while(L.moi(st,it).some(x=>!x.b)&&L.dungLuyen(st,it,L.moi(st,it).find(x=>!x.b)))did=1;
   if(st.bag.length>35){const s=st.bag.filter(x=>x.r<2&&!x.b).slice(0,20);if(s.length){L.sell(st,s.map(x=>x.id));did=1}}
   for(let s=0;s<5;s++)if(L.cuOk(st,s)){L.cuongHoa(st,s);did=1}
   if(!L.ripe(st)){let t=12;while(t>=0&&!st.khi[t])t--;if(t>=0&&st.lv<L.MAXLV&&L.takePill(st,t))did=1}
   if(L.canBreak(st)){L.breakUp(st,1);did=1}
   if(L.gardenOpen(st)){/* duoc vien bo qua */}
   while(st.herb>=(L.PILLS.khi.herb)&&st.lv<L.MAXLV&&!L.ripe(st)&&L.brew(st,'khi'))did=1;
   const c=[];for(const k of['the','than'])if(L.artOk?L.artOk(st,k):st[k]<(L.artMax?L.artMax(st):30))c.push([L.artCost(st[k]),()=>L.train(st,k)]);for(const m of L.team(st))if(L.compOk?L.compOk(st,m):m.lv<L.CLV)c.push([L.compCost(m),()=>L.trainComp(st,m)]);
   c.sort((a,b)=>a[0]-b[0]);if(c[0]&&st.stone>=c[0][0]&&!(DANH&&c[0][0]>DANH*.25)){c[0][1]();did=1}
   if(!did)break}}
module.exports={L,run,up};
if(require.main===module){
const fs=require('fs'),id=`s_${seed0}_${path}_${skill}${TUYEN?'':'_k'}${process.env.TEN||''}`,F=`${require("os").tmpdir()}/do-kho-${id}.json`;
let S={T:0,runs:0,bad:{},log:[],ev:[]},st;if(fs.existsSync(F)){const o=JSON.parse(fs.readFileSync(F));S=o.S;st=L.clean(o.st);s0=S.runs*104729+(+seed0)}else{st=L.newState();st.chosen=true;st.hero=0;L.setPath(st,+path)}
const t0=Date.now(),P=()=>L.heroStats(st).power;let cur=0,last=st.lv;
while(Date.now()-t0<+wall*1000&&st.lv<L.MAXLV){let m=0;for(let i=0;i<8;i++)if(L.mapOpen(st,i)&&!(S.bad[i]>S.runs))m=i;cur=m;const p0=P();
 const r=run(st,m,0,1500);S.runs++;S.T+=r.t+45;S.D=(S.D||0)+r.t;if(r.z<3&&m>0)S.bad[m]=S.runs+5;up(st);S.log.push([S.runs,m,r.z,Math.round(r.t),p0,P(),st.lv,r.win?1:0]);
 if(st.lv!==last){S.ev.push([+(S.T/3600).toFixed(2),S.runs,L.lvName(st.lv),P(),st.cl,m,st.eq.map(x=>x?x.lv+'r'+x.r+'s'+(x.sa||0):'-').join(' '),st.cu.join('/'),`the${st.the} than${st.than}`]);if(L.realm(st.lv)!==L.realm(last))fs.writeFileSync(`${require("os").tmpdir()}/do-kho-snap_${id}_${L.realm(st.lv)}.json`,JSON.stringify(st));last=st.lv}}
fs.writeFileSync(F,JSON.stringify({S,st}));
console.log(id,`trong trận ${((S.D||0)/3600).toFixed(1)}h, tính cả nghỉ ${(S.T/3600).toFixed(1)}h,`,S.runs,'lượt',L.lvName(st.lv),P());if(process.argv[7]){for(const e of S.ev)console.log(e.join(' | '));const by={};for(const l of S.log){const k=l[6]+':'+l[1],b=by[k]||=[0,0,0,0,0];b[0]++;b[1]+=l[2];b[2]+=l[3];if(l[5]<=l[4]*1.002)b[3]++;b[4]+=l[7]}for(const k in by){const b=by[k];console.log(k,'tran',b[0],'dot',(b[1]/b[0]).toFixed(1),'phut',(b[2]/b[0]/60).toFixed(1),'khong manh them',b[3],'het gio',b[4])}}}
