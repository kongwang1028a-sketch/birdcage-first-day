/* ============================================================
   models.js  日系動畫風角色（沿用「星屑大陸」做法：曲面掃出每束頭髮、
   合併成單一帶骨架網格、Canvas 畫臉、兩階賽璐璐陰影＋描邊）
   調整角色外觀：改最下面的 LOOK
   ============================================================ */
const Chars=(()=>{
const PI=Math.PI,V=(x,y,z)=>new THREE.Vector3(x,y,z),lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const spow=(v,p)=>Math.sign(v)*Math.pow(Math.abs(v),p),D=PI/180,LOD=.7;

/* ===== 骨架 ===== */
const AD=V(.2,-.98,0).normalize(),SH=V(.76,8.42,0),aj=d=>[SH.x+AD.x*d,SH.y+AD.y*d,0];
const BD=[['root',null,0,0,0],['hips','root',0,5.9,0],['chest','hips',0,6.9,0],['head','chest',0,8.95,-.05],
 ['hc1','head',0,8.9,-.8],['hc2','hc1',0,7.4,-.95]];
for(const [s,k] of [['L',1],['R',-1]]){const e=aj(1.52),w=aj(2.92);BD.push(['hs1'+s,'head',.95*k,9.4,.1],['hs2'+s,'hs1'+s,.95*k,7.9,.2],
 ['ua'+s,'chest',SH.x*k,SH.y,0],['la'+s,'ua'+s,e[0]*k,e[1],0],['ha'+s,'la'+s,w[0]*k,w[1],0],
 ['th'+s,'hips',.42*k,5.6,0],['sh'+s,'th'+s,.44*k,3.1,.02],['ft'+s,'sh'+s,.44*k,.5,-.03])}
const BI={};BD.forEach((b,i)=>BI[b[0]]=i);

/* ===== 幾何產生器 ===== */
const cat=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
function interp(R,k){const n=R.length-1,f=clamp(k,0,1)*n,i=Math.min(n-1,Math.floor(f)),t=f-i,q=j=>R[clamp(j,0,n)];return q(i).map((_,c)=>cat(q(i-1)[c],q(i)[c],q(i+1)[c],q(i+2)[c],t))}
function grid(rows,cols,fn,{wrapU=true,wrapV=false,capA=false,capB=false,raw=false}={}){
  if(!raw){rows=Math.max(5,Math.round(rows*LOD));cols=Math.max(wrapU?8:6,Math.round(cols*LOD))}
  const p=[],ix=[];for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)p.push(fn(r/(wrapV?rows:rows-1),c/(wrapU?cols:cols-1)));
  const R=wrapV?rows:rows-1,C=wrapU?cols:cols-1;
  for(let r=0;r<R;r++)for(let c=0;c<C;c++){const a=r*cols+c,b=r*cols+(c+1)%cols,d=((r+1)%rows)*cols+c,e=((r+1)%rows)*cols+(c+1)%cols;ix.push(a,d,b,b,d,e)}
  const cap=(r,f)=>{const m=V(0,0,0);for(let c=0;c<cols;c++)m.add(p[r*cols+c]);m.multiplyScalar(1/cols);const k=p.length;p.push(m);for(let c=0;c<cols;c++){const a=r*cols+c,b=r*cols+(c+1)%cols;f?ix.push(k,a,b):ix.push(k,b,a)}};
  if(capA)cap(0,true);if(capB)cap(rows-1,false);return fix({p,i:ix,rows,cols})}
function fix(g){let v=0;const c=V(0,0,0);g.p.forEach(q=>c.add(q));c.multiplyScalar(1/g.p.length);const a=V(),b=V(),d=V();
  for(let k=0;k<g.i.length;k+=3){a.copy(g.p[g.i[k]]).sub(c);b.copy(g.p[g.i[k+1]]).sub(c);d.copy(g.p[g.i[k+2]]).sub(c);v+=a.dot(b.cross(d))}
  if(v<0)for(let k=0;k<g.i.length;k+=3){const t=g.i[k];g.i[k]=g.i[k+1];g.i[k+1]=t}return g}
const ringPt=(q,a)=>V(q[1]+q[3]*spow(Math.sin(a),2/q[5]),q[0],q[2]+q[4]*spow(Math.cos(a),2/q[5]));
const loft=(R,seg=24,rows=18)=>{R=R.map(r=>r.length<6?[...r,2]:r);return grid(rows,seg,(v,u)=>ringPt(interp(R,v),u*PI*2),{capA:true,capB:true})};
const sell=(rx,ry,rz,n=2,m=2,a=18,b=12)=>grid(b,a,(v,u)=>{const t=(v-.5)*PI*.9999,f=u*PI*2,c=spow(Math.cos(t),2/m);return V(rx*c*spow(Math.sin(f),2/n),ry*spow(Math.sin(t),2/m),rz*c*spow(Math.cos(f),2/n))});
function sweep(P,N,S,rows=24,seg=12,closed=false){const e=.002;return grid(rows,seg,(t,u)=>{const p=P(t),T=P(closed?(t+e)%1:Math.min(1,t+e)).clone().sub(P(closed?(t-e+1)%1:Math.max(0,t-e))).normalize(),n=N(t).clone();n.addScaledVector(T,-n.dot(T)).normalize();const b=T.cross(n),[w,h,k=2.6]=S(t),a=u*PI*2;return p.clone().addScaledVector(b,w*spow(Math.cos(a),2/k)).addScaledVector(n,h*spow(Math.sin(a),2/k))},{wrapV:closed,capA:!closed,capB:!closed})}
const poly=pts=>{const c=new THREE.CatmullRomCurve3(pts.map(p=>p.isVector3?p:V(...p)));return t=>c.getPoint(clamp(t,0,1))};
const xf=(g,{t=[0,0,0],r=[0,0,0],s=[1,1,1]})=>{const m=new THREE.Matrix4().compose(V(...t),new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)),V(...s));g.p.forEach(q=>q.applyMatrix4(m));return g};
const mir=g=>fix({...g,p:g.p.map(q=>V(-q.x,q.y,q.z)),i:g.i.slice()});

/* 頭在自己的座標（下巴 y=4.32）建模，再縮放放到脖子上 */
const HS=.9,HM=q=>V(q.x*HS,9.02+(q.y-4.32)*HS,q.z*HS-.02),HMi=q=>V(q.x/HS,4.32+(q.y-9.02)/HS,(q.z+.02)/HS);
const HC=V(0,5.45,-.04),MT={cloth:0,hair:2,skin:3,metal:1};
const C3=h=>new THREE.Color(h);

function build(K){
  const O={bp:[],pos:[],nor:[],on:[],col:[],dat:[],uv:[],si:[],sw:[],idx:[]};
  // add：mode h=頭部座標 w=身體座標
  function add(g,{c,m='cloth',w,ol=1,ao,face=false,h=false,uv}){
    const cf=typeof c==='function'?c:(k=>()=>k)(C3(c)),wf=typeof w==='function'?w:()=>[[w,1]];
    const P=h?g.p.map(HM):g.p,H=h?g.p:g.p.map(HMi);
    const bg=new THREE.BufferGeometry();bg.setAttribute('position',new THREE.Float32BufferAttribute(P.flatMap(q=>[q.x,q.y,q.z]),3));bg.setIndex(g.i);bg.computeVertexNormals();
    // 把接縫處的法線平均，避免描邊裂開
    const sn=bg.attributes.normal,b0=O.pos.length/3;
    P.forEach((p,k)=>{const q=g.p[k],s=V(sn.getX(k),sn.getY(k),sn.getZ(k)),cc=cf(q,s,k,g);
      O.pos.push(p.x,p.y,p.z);O.bp.push(H[k].x,H[k].y,H[k].z);
      let n=s;if(face){n=s.clone().lerp(H[k].clone().sub(HC).setY((H[k].y-HC.y)*.35).normalize(),.75).normalize()}
      O.nor.push(n.x,n.y,n.z);O.on.push(s.x,s.y,s.z);O.col.push(cc.r,cc.g,cc.b);
      O.dat.push(MT[m],typeof ol==='function'?ol(q):ol,ao?ao(q,s):1,face?ss(.05,.35,q.z)*(s.z>-.1?1:0):0);
      if(uv)O.uv.push(...uv(q,k,g));else O.uv.push((q.x+1)/2,(q.y-4.3)/2);
      const W=wf(q).filter(a=>a[1]>.001).slice(0,4),t=W.reduce((a,b)=>a+b[1],0);for(let j=0;j<4;j++){O.si.push(W[j]?BI[W[j][0]]:0);O.sw.push(W[j]?W[j][1]/t:0)}});
    g.i.forEach(k=>O.idx.push(b0+k))}
  const both=(g,o,s)=>add(s>0?g:mir(g),o);

  /* ---------- 頭 ---------- */
  {
    const prof=(P,t)=>{let i=0;while(i<P.length-2&&t>P[i+1][0])i++;const q=j=>P[clamp(j,0,P.length-1)][1],k=clamp((t-P[i][0])/(P[i+1][0]-P[i][0]),0,1);return lerp(lerp(q(i),q(i+1),k),cat(q(i-1),q(i),q(i+1),q(i+2),k),.45)};
    const g=sell(1,1,1,2,2,66,66);
    g.p.forEach(q=>{let x=q.x*.92,y=q.y,z=q.z*(q.z>0?.96:1);
      if(y<0){const t=-y,e=Math.sqrt(Math.max(1e-4,1-t*t)),w=prof([[0,.9],[.2,.888],[.4,.84],[.58,.735],[.74,.55],[.87,.33],[.955,.165],[1,.01]],t),f=prof([[0,.96],[.3,.94],[.6,.87],[.8,.77],[.92,.63],[.975,.42],[1,.01]],t);
        x=q.x/e*w;if(z>0)z=q.z/e*f;else z*=1-.22*t*t;y*=1.13}
      const f=Math.max(0,q.z);z+=.05*f*Math.exp(-(((q.y+.72)/.2)**2))*Math.exp(-((x/.3)**2));
      z+=.06*f*Math.exp(-(((q.y+.55)/.07)**2))*Math.exp(-((x/.06)**2));
      q.set(HC.x+x,HC.y+y,HC.z+z)});
    add(g,{c:K.skin,m:'skin',w:'head',face:true,h:true,ao:q=>1-.3*ss(5.5,5.85,q.y)});
    for(const s of [1,-1]){const e=sell(.12,.21,.15,2,2,14,10);xf(e,{t:[.9,4.98,-.1],r:[0,-.35,-.18]});add(s>0?e:mir(e),{c:K.skin,m:'skin',w:'head',ol:.8,h:true})}
  }

  /* ---------- 頭髮 ---------- */
  const HR=[1.0,1.11,1.07],hp=(az,th,r)=>V(HC.x+HR[0]*r*Math.sin(th)*Math.sin(az),HC.y+HR[1]*r*Math.cos(th),HC.z+HR[2]*r*Math.sin(th)*Math.cos(az));
  const A=C3(K.hair),B=C3(K.hairD),Dk=C3(K.hairX||K.hairD);
  let hid=0;const huv=()=>{const id=++hid;return(q,k,g)=>[id*10+Math.cos((k%g.cols)/g.cols*PI*2),Math.min(1,Math.floor(k/g.cols)/(g.rows-1))]};
  const hcol=(tone,tip)=>(q,n,k,g)=>{const t=Math.min(1,Math.floor(k/g.cols)/(g.rows-1)),e=Math.abs(Math.cos((k%g.cols)/g.cols*PI*2));const c=A.clone().lerp(B,clamp(tone+.35*ss(.55,1,t)+.22*ss(.2,0,t),0,1)).lerp(Dk,.5*ss(.76,1,e));return K.tip&&tip?c.lerp(C3(K.tip),.75*ss(.45,1,t)):c};
  // 貼著頭皮的髮束（角度制：方位角、天頂角）
  function lock(a0,t0,a1,t1,r1,w,{r0=1.03,bul=.1,th=.12,cur=0,tone=0,lift=0,fl=0,blunt=0}={}){
    a0*=D;t0*=D;a1*=D;t1*=D;
    const P=t=>{const az=lerp(a0,a1,t**1.15)+cur*D*Math.sin(t*PI),el=lerp(t0,t1,t),r=r0+bul*Math.sin(Math.min(1,t*1.15)*PI*.8)+(r1-r0-bul*.35)*t**2.3;const q=hp(az,el,r);const o=Math.max(0,(t-.3)/.7)**1.7;q.y+=lift*o;q.x+=Math.sin(a1)*fl*o;q.z+=Math.cos(a1)*fl*o;return q};
    const N=t=>{const q=P(t).sub(HC);q.y*=.9;return q.normalize()};
    const g=sweep(P,N,t=>{const k=t<.45?lerp(.5,1,ss(0,.45,t)):blunt?lerp(1,1-blunt*.0-.28,ss(.45,1,t)):Math.pow(Math.max(0,1-((t-.45)/.55)**1.7),.85);return[Math.max(.004,w*k),Math.max(.004,th*(.4+.6*k)*(t>.88?(1-t)/.12*.9+.1:1)),1.7]},22,14);
    add(g,{uv:huv(),c:hcol(tone),m:'hair',w:'head',ol:.8,h:true})}
  // 長髮：從頭皮一路垂到身上（身體座標）
  const LW={c:['hc1','hc2',9.6,8.7,7.9,6.9],L:['hs1L','hs2L',10,9.3,8.4,7.5],R:['hs1R','hs2R',10,9.3,8.4,7.5]};
  function strand(pts,w,th,part,{tone=0,taper=.62,n,rows=30,start=.55}={}){
    const P=poly(pts),L=LW[part],wt=q=>{const a=ss(L[2],L[3],q.y),b=ss(L[4],L[5],q.y);return[['head',1-a],[L[0],a*(1-b)],[L[1],a*b]]};
    const N=n||(t=>{const q=P(t);return V(q.x,q.y>9?(q.y-9.8)*.6:0,q.z+.05).normalize()});
    const g=sweep(P,N,t=>{const k=t<.3?lerp(start,1,ss(0,.3,t)):t>taper?Math.pow(Math.max(0,1-((t-taper)/(1-taper))**1.8),.8):1;return[Math.max(.005,w*k),Math.max(.005,th*(.35+.65*k)),1.8]},rows,14);
    add(g,{uv:huv(),c:hcol(tone,true),m:'hair',w:wt,ol:.85})}
  const W=(az,th,r)=>HM(hp(az*D,th*D,r));
  // 頭皮底
  add(grid(26,48,(v,u)=>{const az=u*PI*2,f=Math.cos(az);const m=lerp(K.capLow||112,56,ss(.05,.75,f))*D;return hp(az,.001+v*m,1.03-.03*v)},{capA:true,capB:true}),{c:K.hairD,m:'hair',w:'head',ol:0,h:true});
  const crown=(k=0)=>{for(let i=0;i<9;i++){const a=i*40+14;lock(a,2,a+10,58+[0,12,4,14,2,10,6,13,5][i],1.15+k,[.34,.3,.36,.31,.35,.29,.35,.32,.3][i],{r0:1.045,bul:.1,th:.1,cur:9})}};
  // 後腦包覆（長短髮共用）
  const backCap=(low,r=1.16)=>{for(let i=0;i<9;i++){const k=i-4;lock(180+k*17,16,180+k*24,low-[0,5,2,7,0,6,3,5,0][i],r,.33,{bul:.11,th:.14,cur:k%2?4:-4,tone:.06})}};
  const BANGS={
    // 齊中帶撥的姬式瀏海
    hime:()=>{[[-46,-52,93,.17],[-31,-35,90,.17],[-16,-19,92,.17],[-1,-3,89,.17],[14,13,92,.17],[29,31,89,.17],[45,50,93,.17]].forEach(([a,b,t,w],i)=>lock(a*.72,16,b,t,1.17,w,{bul:.12,th:.1,cur:i%2?2:-2}));
      [-40,-12,16,42].forEach(a=>lock(a*.6,24,a,80,1.1,.24,{tone:.5,bul:.06,th:.08}))},
    // 旁分
    side:()=>{lock(8,30,-20,84,1.1,.22,{bul:.07,tone:.45,th:.08});lock(34,30,44,86,1.1,.22,{bul:.07,tone:.45,th:.08});lock(-14,30,-50,88,1.1,.22,{bul:.07,tone:.45,th:.08});
      lock(20,15,-60,99,1.22,.25,{bul:.12,cur:-15,fl:.06});lock(23,16,-37,93,1.2,.23,{bul:.12,cur:-13});lock(25,17,-14,95,1.18,.2,{bul:.11,cur:-9});lock(26,18,5,90,1.17,.16,{bul:.11,cur:-5});
      lock(30,18,34,92,1.18,.21,{bul:.11,cur:8});lock(33,17,56,97,1.23,.23,{bul:.12,cur:12,fl:.06})},
    // 柔軟垂落、中間交叉
    soft:()=>{lock(-10,28,-22,84,1.1,.24,{tone:.4,bul:.06,th:.08});lock(12,28,24,84,1.1,.24,{tone:.4,bul:.06,th:.08});
      lock(-4,15,-58,98,1.21,.22,{bul:.12,cur:-10});lock(-2,16,-38,95,1.19,.2,{bul:.12,cur:-8});lock(0,17,-20,97,1.18,.18,{bul:.11,cur:-6});lock(2,17,-3,100,1.18,.13,{bul:.11,cur:-4});
      lock(3,17,13,95,1.18,.17,{bul:.11,cur:5});lock(4,16,32,97,1.19,.2,{bul:.12,cur:8});lock(6,15,55,98,1.21,.22,{bul:.12,cur:10})},
    // 蓬亂
    wild:()=>{lock(-10,28,-30,84,1.1,.24,{tone:.4,bul:.06,th:.08});lock(12,28,24,84,1.1,.24,{tone:.4,bul:.06,th:.08});
      lock(6,14,-62,92,1.28,.24,{bul:.13,cur:-14,fl:.14});lock(8,15,-40,96,1.23,.2,{bul:.13,cur:-13,fl:.05});lock(8,16,-20,88,1.21,.18,{bul:.12,cur:-10,fl:.05});lock(10,16,-4,98,1.2,.13,{bul:.12,cur:-6});
      lock(12,16,18,90,1.21,.18,{bul:.12,cur:6,fl:.04});lock(14,15,38,97,1.23,.2,{bul:.13,cur:10,fl:.07});lock(16,14,62,90,1.28,.24,{bul:.13,cur:12,fl:.15})}
  };
  const sides=(len,r=1.14,fl=.03)=>{for(const s of [1,-1]){lock(s*66,24,s*74,len,r,.2,{bul:.1,th:.12,cur:s*3,fl});lock(s*84,22,s*92,len+3,r+.02,.27,{bul:.11,th:.13,cur:s*-3,fl,tone:.06});lock(s*104,20,s*112,len+4,r+.03,.3,{bul:.11,th:.14,fl,tone:.08})}};
  // 臉側的長鬢髮
  const sideLong=(yEnd,w=.2,z=.52)=>{for(const s of [1,-1]){const k=s>0?'L':'R';strand([W(s*60,24,1.1),W(s*66,58,1.17),W(s*68,88,1.15),V(s*.93,9.35,.42),V(s*.86,8.7,z),V(s*.8,lerp(8.7,yEnd,.55),z+.12),V(s*.76,yEnd,z+.08)],w,.09,k,{taper:.8})}};
  // 背後長髮
  const backLong=(yEnd,spread=1,wave=0)=>{const n=9;
    for(let i=0;i<n;i++){const k=i-(n-1)/2,az=180+k*21,s=Math.sin(az*D),c=Math.cos(az*D),y1=yEnd+[.25,.05,.3,0,.12,.02,.28,.08,.22][i],wv=f=>wave*Math.sin(f*3+i*1.7);
      strand([W(180+k*17,14,1.05),W(az,48,1.17),W(az,84,1.17),V(s*.98,9.25,c*.93-.05),V(s*1.0*spread+wv(1),8.3,c*.86-.18),V(s*1.04*spread+wv(2),lerp(8.3,y1,.5),c*.74-.3),V(s*1.02*spread+wv(3),y1,c*.6-.36)],.31,.13,'c',{taper:.82,tone:.05*(i%2),rows:36})}
    for(let i=0;i<5;i++){const k=i-2,az=180+k*30,s=Math.sin(az*D),c=Math.cos(az*D);strand([W(az,60,1.02),W(az,95,1.03),V(s*.8,9,c*.72),V(s*.86,8,c*.6-.2),V(s*.86,yEnd+.5,c*.5-.26)],.36,.08,'c',{tone:.75,taper:.85,rows:26})}};
  const tuft=(pts,w,tone=0)=>{const P=poly(pts),g=sweep(P,()=>V(.15,.35,1),t=>{const k=t<.3?lerp(.7,1,t/.3):Math.pow(Math.max(0,1-((t-.3)/.7)**1.6),.9);return[Math.max(.004,w*k),Math.max(.004,w*.55*k),1.9]},20,10);add(g,{uv:huv(),c:hcol(tone),m:'hair',w:'head',ol:.85,h:true})};
  // 蝴蝶結
  const bow=(at,s,c,wt,r=[0,0,0],h=false,tail=.9)=>{const o={c,w:wt,h},M=g=>xf(g,{t:at,r,s:[s,s,s]});
    for(const k of [1,-1]){add(M(sweep(poly([[.02*k,0,.02],[.3*k,.05,.06],[.62*k,.1,.02],[.74*k,.1,0]]),()=>V(0,0,1),t=>[t>.9?.14:lerp(.09,.25,ss(0,.8,t)),.07,2.6],18,12)),o);
      if(tail)add(M(sweep(poly([[.04*k,-.04,0],[.16*k,-.4*tail,.06],[.26*k,-tail,.02]]),()=>V(0,0,1),t=>[.09+.07*t,.03,3.5],12,10)),o)}
    add(M(sell(.13,.13,.1)),{...o,c:C3(c).multiplyScalar(.85)})};
  K.style({lock,strand,W,hp,crown,backCap,BANGS,sides,sideLong,backLong,tuft,bow,add,sell,xf,sweep,poly,V,mir,both,loft,hcol,huv,HM});

  /* ---------- 軀幹 ---------- */
  const YU=K.yukata;const petal=(q,base)=>{if(!YU)return base;const a=Math.atan2(q.x,q.z)*2.2+Math.floor(q.y/1.1)*1.7,u=(a%1.1+1.1)%1.1-.55,v=((q.y%1.1)+1.1)%1.1-.55;return u*u+v*v<.075?C3(YU.dot):base};
  const TR=[[8.86,0,-.05,.3,.27],[8.72,0,-.04,.5,.33],[8.52,0,-.01,.74,.38],[8.2,0,.02,.74,.43],[7.8,0,.05,.67,.45],[7.35,0,.03,.6,.4],[6.95,0,.01,.57,.38],[6.6,0,0,.65,.43],[6.2,0,-.01,.76,.49]].map(r=>[...r,2.15]);
  const bodyW=q=>{const t=ss(6.5,7.2,q.y);return[['chest',t],['hips',1-t]]};
  const TY=[...TR].reverse(),surf=(a,y,o=0)=>{let lo=0,hi=1;for(let i=0;i<16;i++){const m=(lo+hi)/2;interp(TR,m)[0]>y?lo=m:hi=m}const q=interp(TR,lo);q[3]+=o;q[4]+=o;const p=ringPt(q,a);p.y=y;return p};
  const outN2=a=>V(Math.sin(a)*.8,.1,Math.cos(a)*1.2).normalize();
  const wrapA=a=>{a=((a%(PI*2))+PI*2)%(PI*2);return a>PI?PI*2-a:a};
  const inY=a=>lerp(7.98,8.8,ss(0,.85,wrapA(a))),outY=a=>{const w=wrapA(a);return w<1.5?lerp(7.7,8.42,ss(.12,1.05,w)):lerp(8.42,7.6,ss(1.75,2.2,w))};
  add(loft(TR,YU?70:40,YU||K.bod?80:34),{c:q=>{const a=Math.atan2(q.x,q.z);return q.y>(K.stand?8.95:8.6)?C3(K.skin):K.bod&&q.y<7.86?C3(q.y>7.78?K.hem:K.bod):petal(q,C3(K.top))},w:bodyW,ol:q=>q.y>8.45?0:1,ao:q=>q.y>8.62&&!K.stand?.5:1});
  add(loft([[9.4,0,-.05,.25,.26],[9.0,0,-.05,.225,.235],[8.75,0,-.04,.235,.26],[8.55,0,0,.28,.3]],22,10),{c:K.skin,m:'skin',w:q=>[['head',ss(8.95,9.3,q.y)],['chest',1-ss(8.95,9.3,q.y)]],ao:()=>.45,ol:.6});
  // 水手領
  if(K.stand){const st=K.stand;
    // 立領＋荷葉領巾
    add(grid(20,40,(v,u)=>{const inn=v>.5,t=inn?(1-v)*2:v*2,a=u*PI*2,rr=lerp(.36,.285,t)-(inn?.03:0)+.018*Math.sin(a*14)*ss(.7,1,t);return V(rr*Math.sin(a),lerp(8.68,9.06,t),rr*1.04*Math.cos(a)-.045)},{wrapV:true,raw:true}),{c:(q)=>C3(q.y>8.98?st.edge:st.c),w:'chest',ol:.7});
    for(let k=0;k<3;k++)add(sweep(t=>V(lerp(-1,1,t)*(.17+.055*k),8.42-.2*k+.03*Math.cos(t*PI*7),surf(0,8.42-.2*k).z+(K.outer?.13:.08)+.05*Math.cos((t-.5)*PI)),()=>V(0,.35,1),t=>[.1+.02*Math.cos(t*PI*7),.035,2.6],22,8),{c:st.jabot,w:'chest',ol:.7});
    if(K.outer&&K.outer.vest)for(const k of [1,-1])add(sweep(t=>{const y=lerp(8.5,7.55,t);const p=surf(k*lerp(1.15,.62,t),y,.12+.02*Math.sin(t*26));return p},t=>outN2(k*lerp(1.15,.62,t)),t=>[.13+.02*Math.sin(t*26),.04,2.6],30,8),{c:st.frill,w:'chest',ol:.75});
    if(st.lace){for(let i=0;i<4;i++){const y=7.42-i*.24;for(const k of [1,-1])add(sweep(t=>{const p=surf(lerp(-.24,.24,t)*k,lerp(y,y-.2,t),.16);return p},()=>V(0,0,1),()=>[.022,.018,2.4],6,6),{c:st.lace,w:bodyW,ol:.4})}
      bow([0,7.55,surf(0,7.55).z+.2],.34,st.lace,'chest',[0,0,0],false,.8)}
    // 胸針
    const by=8.62,bz=.47;if(st.pin==='cage'){for(let i=0;i<5;i++)add(sweep(t=>{const a=lerp(-1,1,t)*1.35;return V(Math.sin(a)*.115*(i-2)/2,by-.1+.26*Math.cos(a)*.7,bz+.07)},()=>V(0,0,1),()=>[.012,.012,2],10,6),{c:'#e6e8f2',m:'metal',w:'chest',ol:.35});add(xf(sell(.13,.03,.05),{t:[0,by-.08,bz+.06]}),{c:'#cfd3e2',m:'metal',w:'chest',ol:.5});add(xf(sell(.035,.045,.03),{t:[0,by-.01,bz+.07]}),{c:'#b3263d',w:'chest',ol:.3})}
    else for(let i=0;i<5;i++){const a=i*PI*2/5;add(xf(sell(.036,.1,.03,2,1.3),{t:[Math.sin(a)*.07,by+Math.cos(a)*.07,bz+.06],r:[0,0,-a]}),{c:'#eaf4ff',m:'metal',w:'chest',ol:.4})}
  }else{const off=K.outer?.075:.035;
   add(grid(30,72,(v,u)=>{const inn=v>.5,t=inn?(1-v)*2:v*2,a=u*PI*2;return surf(a,lerp(inY(a),outY(a),t),(inn?off-.03:off)+.03*t)},{wrapV:true,raw:true}),{c:(q,n,k,g)=>{const r=Math.floor(k/g.cols)/g.rows,t=r>.5?(1-r)*2:r*2;return C3(t>.66&&t<.84?K.stripe:K.collar)},w:'chest',ol:.9});
   if(K.scarf)bow([0,7.76,surf(0,7.76).z+(K.cape?.2:K.outer?.13:.1)],K.scarfS||.62,K.scarf,'chest',[.05,0,0],false,1.15)}
  // 百褶裙
  const SK=K.skLen||3.75,skR=t=>[lerp(6.85,SK,t),0,-.01,YU?lerp(.62,.86,t**.6):lerp(.6,1.2,t**.8),YU?lerp(.44,.66,t**.6):lerp(.41,1.02,t**.8),2.05];
  const legMix=(q,k)=>{const s=ss(-.55,.55,q.x);return[['hips',1-k],['thL',k*s],['thR',k*(1-s)]]};
  const skW=q=>{const W=legMix(q,ss(6.25,5.35,q.y)*lerp(.4,1,ss(-.55,.12,q.z)));if(SK>3.2||q.y>3.5)return W;const k=ss(3.5,2.5,q.y);return[W[0],[W[1][0],W[1][1]*(1-k)],[W[2][0],W[2][1]*(1-k)],[q.x>0?'shL':'shR',(W[1][1]+W[2][1])*k]]};
  {const N=22;add(grid(YU||K.skLine?90:26,132,(v,u)=>{const inn=v>.5,t=inn?(1-v)*2:v*2,a=u*PI*2,q=skR(t),s=(u*N)%1,pl=(s<.72?s/.72:1-(s-.72)/.28)-.5,k=1+(YU?0:pl*.11*ss(.04,.5,t));q[3]=q[3]*k-(inn?.05:0);q[4]=q[4]*k-(inn?.05:0);return ringPt(q,a)},{wrapV:true,raw:true}),
    {c:(q,n,k,g)=>{const r=Math.floor(k/g.cols)/g.rows,inn=r>.5,t=inn?(1-r)*2:r*2,s=((k%g.cols)/g.cols*N)%1;return inn?C3(K.skirtD):YU?petal(q,C3(K.skirt)):(K.skLine&&t>.82&&t<.93)?C3(K.skLine):C3(K.skirt).lerp(C3(K.skirtD),s>.7?.75:0)},w:skW,ao:(q,n)=>n.x*q.x+n.z*q.z<0?.3:1-.25*ss(6.2,6.7,q.y)})}
  if(K.hem)add(grid(14,150,(v,u)=>{const inn=v>.5,t=inn?(1-v)*2:v*2,a=u*PI*2,q=skR(1);q[0]=lerp(SK+.12,SK-.24-.07*Math.abs(Math.sin(a*15)),t);q[3]=q[3]*.97+.05*t-(inn?.03:0);q[4]=q[4]*.97+.05*t-(inn?.03:0);return ringPt(q,a)},{wrapV:true,raw:true}),{c:(q,n,k,g)=>{const r=Math.floor(k/g.cols)/g.rows,t=r>.5?(1-r)*2:r*2,u=(k%g.cols)/g.cols;return C3(t>.55&&(u*30%1)<.45?K.hem2:K.hem)},w:skW,ol:.8});
  add(xf(sell(.62,.5,.44),{t:[0,5.75,0]}),{c:K.leg,w:'hips',ol:0,ao:()=>.4});
  if(YU){add(loft([[7.36,0,.02,.5,.34],[7.34,0,.02,.67,.475],[6.9,0,.01,.665,.475],[6.36,0,0,.74,.52],[6.34,0,0,.6,.4]].map(r=>[...r,2.15]),40,14),{c:YU.obi,w:bodyW});add(loft([[6.92,0,.01,.6,.4],[6.91,0,.01,.7,.51],[6.8,0,.01,.7,.51],[6.79,0,.01,.6,.4]].map(r=>[...r,2.15]),40,6),{c:YU.cord,w:bodyW,ol:.6});bow([0,7.0,-.72],1.25,YU.obi,'chest',[.1,Math.PI,0],false,.8)}
  // 上衣下襬
  if(!YU)add(loft([[6.98,0,.01,.5,.34],[6.96,0,.01,.615,.42],[6.6,0,.01,.7,.48],[6.42,0,.01,.74,.52],[6.41,0,.01,.6,.4]].map(r=>[...r,2.15]),40,12),{c:K.bod||K.top,w:bodyW,ao:q=>1-.3*ss(6.8,6.98,q.y)});

  /* 外套／背心：開襟薄殼 */
  if(K.outer){const o=K.outer,y0=8.66,y1=o.len||5.95,o1=o.off||.07;
    const R=t=>{const y=lerp(y0,y1,t);const p=surf(PI/2,Math.max(6.25,y)),z=surf(0,Math.max(6.25,y));const e=o1+.05*t+(y<6.25?(6.25-y)*.22:0);return[y,0,-.0+.02,p.x+e,z.z-.02+e,2.15]};
    const gap=t=>o.close?lerp(.95,.02,ss(0,.32,t)):lerp(.95,o.gap||.42,ss(0,.4,t));
    const sh=grid(48,64,(v,u)=>{const inn=v>.5,t=inn?(1-v)*2:v*2,q=R(t),g=gap(t),a=g+u*(PI*2-2*g);if(inn){q[3]-=.045;q[4]-=.045}return ringPt(q,a)},{wrapU:false,wrapV:true,raw:true});
    add(sh,{c:(q,n,k,g)=>{const r=Math.floor(k/g.cols)/g.rows,t=r>.5?(1-r)*2:r*2,u=(k%g.cols)/(g.cols-1),ed=u<.035||u>.965||t>.955;return C3(ed&&o.trim?o.trim:o.c)},w:q=>{const b=bodyW(q);const k=ss(6.1,5.2,q.y)*.35;return k>0?legMix(q,k):b},ao:(q,n)=>n.x*q.x+n.z*q.z<-.02?.35:1});
    if(o.btn)for(const y of [7.0,6.6]){const p=surf(.06,y,.14);add(xf(sell(.05,.05,.03),{t:[p.x,p.y,p.z+.04]}),{c:o.btn,m:'metal',w:bodyW,ol:.5})}
    if(o.hood){add(xf(sweep(t=>{const a=lerp(.75,PI*2-.75,t);return V(.62*Math.sin(a),8.72+.12*Math.cos(a+PI),.48*Math.cos(a)-.04)},t=>V(0,1,0),t=>[.17+.12*Math.sin(t*PI),.15+.05*Math.sin(t*PI),2.2],40,14),{}),{c:o.c,w:'chest'});
      add(xf(sell(.52,.55,.26,2.4,2.2),{t:[0,8.25,-.62],r:[.18,0,0]}),{c:o.hoodIn||o.c,w:'chest'})}}
  // 短披肩：從領口順著肩膀垂下，前方在領結處微開，布料以身體為主、只有外側略跟著手臂
  if(K.cape){const CR=[[8.74,0,-.02,.5,.36],[8.66,0,-.01,.74,.42],[8.5,0,.01,.96,.49],[8.2,0,.03,1.1,.56],[7.85,0,.04,1.18,.61],[7.45,0,.04,1.24,.65]].map(r=>[...r,2.1]);
    add(grid(44,96,(v,u)=>{const inn=v>.5,t=inn?(1-v)*2:v*2,q=interp(CR,t).slice(),g=lerp(.3,.2,t),a=g+u*(PI*2-2*g),f=.022*Math.sin(a*11)*ss(.35,1,t);q[3]+=f-(inn?.035:0);q[4]+=f-(inn?.035:0);return ringPt(q,a)},{wrapU:false,wrapV:true,raw:true}),{c:(q,n,k,g)=>{const r=Math.floor(k/g.cols)/g.rows,t=r>.5?(1-r)*2:r*2;return C3(t>.86&&t<.95?K.cape.trim:K.cape.c)},w:q=>{const k=ss(.85,1.2,Math.abs(q.x))*.3;return[['chest',1-k],[q.x>0?'uaL':'uaR',k]]}})}

  /* ---------- 手臂、腿 ---------- */
  const armLoft=(R,seg=20,rows=16)=>xf(loft(R.map(r=>[-r[0],0,r[3]||0,r[1],r[2],2.1]),seg,rows),{t:[SH.x,SH.y,SH.z],r:[0,0,Math.atan2(AD.x,-AD.y)]});
  const oc=K.outer&&!K.outer.vest?K.outer:null,sl=K.sleeve||2.92,wd=oc?(oc.wide||1.16):1;
  for(const [s,sg] of [['L',1],['R',-1]]){
    const Ab='ua'+s,F='la'+s,H='ha'+s,ey=SH.y+AD.y*1.52,el=q=>{const t=ss(ey+.32,ey-.32,q.y),c=(1-ss(.5,.86,Math.abs(q.x)))*ss(ey+.7,ey+1.1,q.y);return[['chest',c],[Ab,(1-t)*(1-c)],[F,t*(1-c)]]};
    both(armLoft([[2.2,.11,.115],[1.4,.15,.155],[1.8,.145,.155],[2.4,.12,.125],[2.8,.095,.105],[3.02,.09,.1]].slice(sl>2.4?3:1),16,14),{c:K.skin,m:'skin',w:el},sg);
    const e=sl;both(armLoft([[-.16,.08,.1],[-.1,.2,.24],[.12,.275*wd,.3*wd],[.5,.255*wd,.27*wd],[1.1,.225*wd,.235*wd],[lerp(1.1,e,.35),.21*wd,.22*wd],[lerp(1.1,e,.8),.215*wd,.225*wd],[e-.06,.235*wd,.24*wd],[e,.225*wd,.23*wd],[e+.005,.12,.12]],22,30),
      {c:q=>C3(oc?oc.sl||oc.c:K.top),w:el,ao:q=>1-.25*ss(8.4,8.1,q.y)*ss(.9,.6,Math.abs(q.x))},sg);
    if(YU)both(armLoft([[1.0,.1,.12],[1.02,.24,.27],[1.6,.27,.46,-.16],[2.3,.27,.72,-.38],[2.72,.26,.82,-.5],[2.74,.18,.7,-.5]],40,44),{c:q=>petal(q,C3(K.top)),w:q=>[[F,1]]},sg);
    if(K.cuff){const cw=wd*1.07;both(armLoft([[e-.36,.18*cw,.18*cw],[e-.35,.232*cw,.242*cw],[e-.2,.24*cw,.25*cw],[e+.02,.24*cw,.245*cw],[e+.03,.12,.12]],22,18),{c:(q,n,k,g)=>{const t=Math.floor(k/g.cols)/(g.rows-1);return C3(t>.42&&t<.6?K.stripe:K.cuff)},w:F,ol:.8},sg)}
    // 手：手掌＋四指＋拇指
    const hc=SH.clone().addScaledVector(AD,2.96),hd=(g,o={})=>both(xf(g,{t:[hc.x,hc.y,hc.z],r:[-.05,-.25,.12],s:[.92,.92,.92]}),{c:K.skin,m:'skin',w:H,ol:.6,...o},sg);
    hd(loft([[.12,0,0,.085,.1],[0,0,0,.09,.13],[-.16,0,0,.08,.175],[-.3,-.005,0,.065,.17],[-.34,-.005,0,.03,.13]],18,12));
    [[.128,.34],[.044,.4],[-.044,.37],[-.124,.28]].forEach(([z,l],i)=>{const c=.03+.03*i,P=poly([[0,-.26,z],[.005,-.32-.3*l,z*1.08],[-.02-c*.7,-.32-.65*l,z*1.05],[-.06-c*1.4,-.32-l,z]]);hd(sweep(P,()=>V(1,0,0),t=>{const r=.047*(1-.25*t)*(t>.88?Math.sqrt(Math.max(.05,1-((t-.88)/.12)**2)):1);return[r,r,2.1]},10,8),{ol:.45})});
    {const P=poly([[-.01,-.02,.1],[-.03,-.14,.2],[-.05,-.27,.235],[-.06,-.38,.22]]);hd(sweep(P,()=>V(1,0,0),t=>{const r=.056*(1-.25*t)*(t>.86?Math.sqrt(Math.max(.05,1-((t-.86)/.14)**2)):1);return[r,r,2.1]},10,8),{ol:.45})}
    // 囚犯臂章
    if(s==='L'&&!K.noband){const wa=(oc?wd:1)*1.06;both(armLoft([[.72,.2,.2],[.73,.255*wa,.272*wa],[1.12,.242*wa,.255*wa],[1.13,.18,.18]],22,10),{c:'#f07a2c',w:Ab,ol:.8},1);
      both(armLoft([[.78,.2,.2],[.79,.262*wa,.279*wa],[.82,.262*wa,.279*wa],[.83,.2,.2]],22,6),{c:'#fff3e2',w:Ab,ol:0},1);both(armLoft([[1.02,.2,.2],[1.03,.255*wa,.266*wa],[1.06,.255*wa,.266*wa],[1.07,.2,.2]],22,6),{c:'#fff3e2',w:Ab,ol:0},1)}
    // 腿
    const T='th'+s,S='sh'+s,Fo='ft'+s,kn=q=>{const t=ss(3.5,2.7,q.y);return[[T,1-t],[S,t]]},an=q=>{const t=ss(.85,.45,q.y);if(q.y>1.2)return kn(q);return[[S,1-t],[Fo,t]]};
    both(loft(YU?[[2.7,.45,-.01,.2,.2],[2.2,.455,-.05,.22,.24],[1.6,.455,-.04,.2,.22],[1.0,.45,-.03,.155,.175],[.6,.45,-.03,.145,.17],[.35,.45,-.03,.16,.2]]:[[5.8,.36,0,.3,.36],[5.4,.41,0,.37,.41],[4.8,.43,0,.36,.4],[4.0,.44,.01,.315,.34],[3.4,.445,.03,.27,.285],[3.05,.445,.035,.255,.268],[2.7,.45,-.01,.255,.27],[2.2,.455,-.05,.262,.285],[1.6,.455,-.04,.215,.235],[1.0,.45,-.03,.155,.175],[.6,.45,-.03,.145,.17],[.35,.45,-.03,.16,.2]],24,44),{c:q=>C3(q.y<(K.sockY||0)?K.sock:K.leg),m:K.legSkin?'skin':'cloth',w:an},sg);
    if(K.sockY)both(loft([[K.sockY+.05,.45,-.02,.22,.24],[K.sockY+.04,.45,-.02,.285,.3],[K.sockY-.12,.45,-.02,.283,.3],[K.sockY-.13,.45,-.02,.22,.24]],22,8),{c:K.sockT||K.sock,w:S,ol:.7},sg);
    if(K.boots){const bt=K.boots;both(loft([[1.98,.455,-.05,.2,.21],[1.96,.455,-.05,.285,.3],[1.8,.455,-.05,.268,.285],[1.3,.452,-.04,.215,.235],[.9,.45,-.03,.2,.225],[.55,.45,-.03,.205,.235],[.3,.45,-.03,.2,.25]],24,26),{c:q=>C3(q.y>1.86?bt.trim:bt.c),w:an},sg);
      for(let i=0;i<5;i++){const y=1.62-i*.24;both(sweep(t=>V(.45+lerp(-.1,.1,t),y+.05*(i%2?t:1-t),.215-.0*t+.02+(y>1.3?.0:-.0)),()=>V(0,0,1),()=>[.022,.02,2.4],6,6),{c:bt.lace,w:an,ol:.4},sg)}}
    const ft=(g,o)=>both(xf(g,{t:[.45,0,-.03],r:[0,.14,0]}),{w:Fo,...o},sg);
    const FS=[[-.27,.05,.18],[-.25,.12,.3],[-.17,.165,.4],[-.02,.175,.4],[.13,.18,.36],[.3,.2,.29],[.45,.215,.24],[.6,.195,.2],[.72,.13,.15],[.78,.05,.09]],fq=t=>interp(FS,t);
    ft(sweep(t=>{const q=fq(t);return V(0,.07+q[2]/2,q[0])},()=>V(0,1,0),t=>{const q=fq(t);return[Math.max(.02,q[1]),q[2]/2,2.35]},26,20),{c:K.shoe});
    ft(sweep(t=>V(0,.045,lerp(-.29,.8,t)),()=>V(0,1,0),t=>[Math.max(.02,fq(t)[1]+.02),.045,3.4],20,14),{c:C3(K.shoe).multiplyScalar(.5)});
    ft(sweep(t=>{const a=lerp(-1.5,1.5,t),q=fq(.5);return V((q[1]+.012)*Math.sin(a),.07+q[2]/2+(q[2]/2+.014)*Math.cos(a),.2)},t=>V(Math.sin(lerp(-1.5,1.5,t)),Math.cos(lerp(-1.5,1.5,t)),0),()=>[.07,.02,4],16,8),{c:C3(K.shoe).multiplyScalar(1.25),ol:.5});
  }
  const F=(a,n)=>new THREE.Float32BufferAttribute(a,n),geo=new THREE.BufferGeometry();
  geo.setAttribute('position',F(O.pos,3));geo.setAttribute('bp',F(O.bp,3));geo.setAttribute('normal',F(O.nor,3));geo.setAttribute('onor',F(O.on,3));geo.setAttribute('color',F(O.col,3));geo.setAttribute('dat',F(O.dat,4));geo.setAttribute('uv',F(O.uv,2));
  geo.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(O.si,4));geo.setAttribute('skinWeight',F(O.sw,4));geo.setIndex(new THREE.Uint32BufferAttribute(O.idx,1));
  return geo}

/* ===== 臉：表情 = 眼睛＋眉毛＋嘴巴＋特效 ===== */
const EXPR={ // eye:開合 1=正常；lid:上眼瞼下壓；brow:[內側高,外側高]；mouth
  normal:{},smile:{mouth:'smile',brow:[.02,.02]},happy:{eye:'arc',mouth:'grin',brow:[.05,.03],blush:.5},sad:{lid:.05,brow:[.1,-.06],mouth:'frown',look:-.03},
  angry:{lid:.045,brow:[-.11,.07],mouth:'tight'},shout:{brow:[-.1,.09],mouth:'shout'},surprise:{big:1,brow:[.1,.09],mouth:'o'},shy:{blush:1,lid:.03,brow:[.07,-.03],mouth:'wave',lookx:.05,look:-.03},
  cold:{lid:.075,brow:[-.03,.0],mouth:'flat'},think:{lid:.03,brow:[-.04,.05],mouth:'flat',lookx:-.06,look:.03},cry:{lid:.04,brow:[.12,-.06],mouth:'wave',tear:1,blush:.6},blink:{eye:'shut'},cgshy:{blush:1,lid:.05,brow:[.09,-.02],mouth:'wave',look:-.05,lookx:.04},cgtender:{blush:1,lid:.03,brow:[.07,.01],mouth:'smile',look:.0,lookx:-.05},smirk:{lid:.05,brow:[-.02,.06],mouth:'smirk'},
  // 結局 CG 專用
  cglaugh:{mouth:'shout',brow:[.06,.05],blush:.7},shout2:{mouth:'shout',brow:[.04,.07],blush:.4},cgtearsmile:{lid:.05,brow:[.11,-.02],mouth:'smile',tear:1,blush:.85,look:-.03},cgtearsmile2:{lid:.02,brow:[.1,-.01],mouth:'smile',tear:1,blush:.6,lookx:-.05},
  cgsoft:{lid:.06,brow:[.06,.01],mouth:'smile',blush:.55,look:-.05,lookx:.03},cgsoft2:{lid:.02,brow:[.05,.02],mouth:'smile',blush:.6},cgproud:{lid:.05,brow:[.05,-.01],mouth:'wave',blush:1,lookx:.07,look:-.02,tear:0},cgproud2:{lid:.05,brow:[-.01,.04],mouth:'smirk',blush:.9,lookx:.05},
  cgpeek:{blush:1,brow:[.09,.01],lookx:-.07,mouth:'line'},cgsob:{eye:'shut',brow:[.13,-.05],mouth:'wave',tear:1,blush:.5},cghold:{lid:.07,brow:[.04,.01],mouth:'tight',tear:1,look:-.02,blush:.25},cgwant:{lid:.01,brow:[.12,-.02],mouth:'o',blush:.35,lookx:.05},
  cgsadsmile:{lid:.04,brow:[.12,-.05],mouth:'smile',blush:.5,lookx:-.05},cgresolve:{lid:.03,brow:[.03,.02],mouth:'tight',tear:1,blush:.5},cgup:{brow:[.08,.04],mouth:'line',look:.05,lookx:.06}};
/* 眼睛大小：[寬, 高]，1 為基準，改這裡就會套用到所有角色 */
const EYE=[.96,.9];
const texC=new Map();
function faceTex(id,ex,talk){const key=id+ex+(talk?'+':'');let t=texC.get(key);if(t){texC.delete(key);texC.set(key,t);return t}
  const K=LOOK[id],E=EXPR[ex]||{},S=640,cv=document.createElement('canvas');cv.width=cv.height=S;const g=cv.getContext('2d');g.scale(S/1024,S/1024);
  const X=x=>(x+1)*512,Y=y=>(6.3-y)*512,U=512;g.fillStyle=K.skin;g.fillRect(0,0,1024,1024);g.lineCap='round';g.lineJoin='round';
  const P=(pts,close)=>{g.beginPath();g.moveTo(X(pts[0][0]),Y(pts[0][1]));for(let i=1;i<pts.length;i++){const q=pts[i];q.length===2?g.lineTo(X(q[0]),Y(q[1])):g.bezierCurveTo(X(q[0]),Y(q[1]),X(q[2]),Y(q[3]),X(q[4]),Y(q[5]))}if(close)g.closePath()};
  const bl=E.blush||0;for(const s of [-1,1]){const r=g.createRadialGradient(X(.5*s),Y(4.74),4,X(.5*s),Y(4.74),104);const a=.16+.42*bl;r.addColorStop(0,`rgba(250,112,112,${a})`);r.addColorStop(1,'rgba(250,112,112,0)');g.fillStyle=r;g.fillRect(X(.5*s)-110,Y(4.74)-110,220,220);
    if(bl>.7){g.strokeStyle='rgba(224,84,90,.55)';g.lineWidth=5;for(const k of [-1,0,1]){g.beginPath();g.moveTo(X(.5*s)+k*24+8,Y(4.78));g.lineTo(X(.5*s)+k*24-8,Y(4.70));g.stroke()}}}
  const lash=K.lash,sl=K.slant||0,L=E.lid||0,bg=E.big?.03:0;
  for(const s of [-1,1]){
    const TY=(x,y)=>y+(x-.4)*sl,bz=(pts,c)=>P(pts.map(a=>a.map((v,i)=>i%2?TY(a[i-1],v):v*s)),c);
    g.save();g.translate(X(.385*s),Y(4.99));g.scale(EYE[0],EYE[1]);g.translate(-X(.395*s),-Y(5.0));
    if(E.eye){g.strokeStyle=lash;g.lineWidth=17;if(E.eye==='arc')bz([[.19,4.93],[.27,5.13,.5,5.13,.6,4.95]]);else bz([[.19,4.98],[.28,4.86,.5,4.86,.6,4.98]]);g.stroke();g.lineWidth=8;E.eye==='arc'?bz([[.58,4.98],[.65,4.95]]):bz([[.58,4.95],[.66,4.97]]);g.stroke()}
    else{const tp=5.31-L+bg,bt=4.74-bg*.5,cx=.395;
      g.save();bz([[.185,5.03],[.19,tp-.08,.29,tp,.4,tp],[.53,tp,.61,tp-.1,.602,5.03],[.595,4.85,.52,bt,.395,bt],[.27,bt,.19,4.86,.185,5.03]],true);g.fillStyle='#fffefc';g.fill();g.clip();
      const ix=X(s*.385+(E.lookx||0)),iy=Y(5.03+(E.look||0)),k=E.big?.86:1,rx=.158*U*k,ry=.245*U*k,gr=g.createLinearGradient(0,iy-ry,0,iy+ry);gr.addColorStop(0,K.eye[0]);gr.addColorStop(.45,K.eye[1]);gr.addColorStop(1,K.eye[2]);
      g.fillStyle=gr;g.beginPath();g.ellipse(ix,iy,rx,ry,0,0,7);g.fill();g.lineWidth=8;g.strokeStyle=K.eye[0];g.stroke();
      g.fillStyle=K.eye[0];g.beginPath();g.ellipse(ix,iy-6,rx*.42,ry*.42,0,0,7);g.fill();
      g.globalAlpha=.7;g.fillStyle=K.eye[3];g.beginPath();g.ellipse(ix,iy+ry*.6,rx*.66,ry*.26,0,0,7);g.fill();g.globalAlpha=1;
      g.fillStyle='rgba(50,40,90,.26)';g.fillRect(X(cx*s)-150,Y(tp+.02),300,.115*U);g.restore();
      g.fillStyle='#fff';g.beginPath();g.ellipse(ix-24,iy-ry*.46,21,28,.25,0,7);g.fill();g.beginPath();g.ellipse(ix+30,iy+ry*.36,10,13,0,0,7);g.fill();
      if(E.tear||ex==='sad'){g.globalAlpha=E.tear?.95:.5;g.beginPath();g.ellipse(ix+4,iy+ry*.78,34,11,0,0,7);g.fill();g.globalAlpha=1}
      g.fillStyle=lash;bz([[.158,5.04],[.165,tp-.03,.29,tp+.05,.41,tp+.047],[.55,tp+.045,.65,tp-.05,.705,tp-.15],[.665,tp-.15,.64,tp-.15,.622,tp-.155],[.6,tp-.055,.52,tp-.018,.4,tp-.018],[.29,tp-.02,.205,tp-.1,.198,5.03],[.185,5.0,.165,5.0,.158,5.04]],true);g.fill();
      g.strokeStyle=lash;g.lineWidth=8;bz([[.6,4.96],[.58,4.83,.52,4.745,.44,4.732]]);g.stroke();
      g.strokeStyle='rgba(180,96,90,.6)';g.lineWidth=5;bz([[.26,tp+.075],[.34,tp+.12,.48,tp+.115,.57,tp+.05]]);g.stroke()}
    g.restore();
    if(E.tear){g.fillStyle='rgba(190,226,255,.9)';g.strokeStyle='rgba(120,170,220,.8)';g.lineWidth=3;P([[.44*s,4.72],[.5*s,4.62,.5*s,4.5,.45*s,4.48],[.4*s,4.5,.4*s,4.62,.44*s,4.72]],true);g.fill();g.stroke()}
    const br=E.brow||[0,0],bi=5.46+br[0],bo=5.49+br[1]+sl*.25;g.strokeStyle=K.brow;g.lineWidth=15;P([[.17*s,bi],[.3*s,bi+.065,.46*s,bo+.05,.63*s,bo-.03]]);g.stroke()}
  g.strokeStyle='rgba(206,120,104,.8)';g.lineWidth=6;P([[-.012,4.845],[.004,4.832,.014,4.834,.022,4.845]]);g.stroke();
  // 嘴
  const ink='#7c3434',open=(w,t,b)=>{P([[-w,t],[-w*.4,t-.02,w*.4,t-.02,w,t],[w*.9,b+.03,w*.5,b,0,b],[-w*.5,b,-w*.9,b+.03,-w,t]],true);g.fillStyle='#a83c44';g.fill();g.save();g.clip();g.fillStyle='#f59a94';g.beginPath();g.ellipse(X(0),Y(b),w*.75*U,.05*U,0,0,7);g.fill();g.fillStyle='#fff';g.fillRect(X(-w),Y(t+.02),2*w*U,.032*U);g.restore();g.strokeStyle=ink;g.lineWidth=7;g.stroke()};
  g.strokeStyle=ink;g.lineWidth=8;const m=E.mouth||'line';
  if(m==='shout')open(.13,4.66,talk?4.5:4.55);else if(m==='grin')open(.13,4.665,talk?4.52:4.56);
  else if(m==='o'||talk){const w=m==='o'?.05:.075,h=m==='o'?.05:.042;if(m==='smile'||m==='smirk')open(.1,4.65,4.57);else{g.fillStyle='#a83c44';g.beginPath();g.ellipse(X(0),Y(4.61),w*U,h*U,0,0,7);g.fill();g.stroke()}}
  else{const q={line:[[-.07,4.622],[-.03,4.608,.03,4.608,.07,4.622]],smile:[[-.12,4.645],[-.06,4.59,.06,4.59,.12,4.645]],frown:[[-.075,4.598],[-.03,4.628,.03,4.628,.075,4.598]],tight:[[-.085,4.6],[-.03,4.626,.03,4.626,.085,4.6]],flat:[[-.07,4.615],[.07,4.615]],smirk:[[-.07,4.605],[-.02,4.59,.06,4.6,.12,4.65]],wave:[[-.1,4.605],[-.06,4.645,-.03,4.575,0,4.612],[.03,4.645,.06,4.575,.1,4.612]]}[m];P(q);g.stroke()}
  t=new THREE.CanvasTexture(cv);t.generateMipmaps=false;t.minFilter=THREE.LinearFilter;texC.set(key,t);
  if(texC.size>34){const [k,o]=texC.entries().next().value;o.dispose();texC.delete(k)}
  return t}

/* ===== 著色器：乾淨的兩階賽璐璐＋髮圈高光＋輪廓光 ===== */
const VS=`attribute vec3 color,onor,bp;attribute vec4 dat;varying vec3 vC,vB,vN,vP;varying vec4 vD;varying vec2 vU;
#include <common>
#include <skinning_pars_vertex>
uniform float ow;
void main(){vC=color;vB=bp;vD=dat;vU=uv;
#include <skinbase_vertex>
#ifdef OUT
vec3 objectNormal=onor;
#else
vec3 objectNormal=normal;
#endif
#include <skinnormal_vertex>
vec3 transformed=position;
#include <skinning_vertex>
vN=normalize(normalMatrix*objectNormal);vec4 mv=modelViewMatrix*vec4(transformed,1.);
#ifdef OUT
mv.xyz+=vN*ow*dat.y*-mv.z;
#endif
vP=-mv.xyz;gl_Position=projectionMatrix*mv;}`;
const FS=`precision highp float;varying vec3 vC,vB,vN,vP;varying vec4 vD;varying vec2 vU;uniform sampler2D face;uniform vec3 amb,ld,rimc;uniform float dark;
float h(float p){return fract(sin(p*127.1)*43758.5);}float ns(float x){float i=floor(x),f=fract(x);return mix(h(i),h(i+1.),f*f*(3.-2.*f));}
void main(){
#ifdef OUT
if(vD.y<.01)discard;gl_FragColor=vec4(mix(vC*.32,vec3(.14,.08,.16),.45)*mix(vec3(1.),amb,.5),1.);
#else
vec3 c=vC,N=normalize(vN),E=normalize(vP),L=normalize(ld);float m=floor(vD.x+.5);
if(vD.w>.01){vec4 t=texture2D(face,vU);c=mix(c,t.rgb,smoothstep(.1,.6,vD.w));}
float d=(dot(N,L)*.5+.5)*mix(.45,1.,vD.z);if(m==3.)d+=.08+.1*vD.w;
float a=smoothstep(.485,.515,d),b=smoothstep(.25,.29,d);
vec3 s1=vec3(.74,.72,.88),s2=vec3(.56,.53,.74);if(m==3.){s1=vec3(.97,.79,.79);s2=vec3(.86,.64,.68);}if(m==2.){s1=vec3(.76,.74,.9);s2=vec3(.6,.57,.8);}
vec3 o=c*mix(s2,mix(s1,vec3(1.),a),b);
if(m==2.){float id=floor((vU.x+5.)/10.),u=vU.x-id*10.;float az=atan(vB.x,vB.z+.05);
 float st=ns(u*5.+id*7.3);o*=1.+(st-.5)*.13;
 float y=vB.y-(5.93+.13*abs(fract(az*2.6+id*.37)-.5)-.12*(1.-cos(az)));float w=.045+.10*st;
 float lum=dot(vC,vec3(.33));float k=(1.-smoothstep(w,w+.02,abs(y)))*smoothstep(.3,.6,dot(N,E))*a;o=mix(o,mix(vC*1.9+vec3(.16,.17,.26),vec3(1.),smoothstep(.3,.75,lum)),k*mix(.42,.8,lum));
}
if(m==1.){float r=reflect(-E,N).y;o=mix(o,vec3(1.),smoothstep(.4,.5,r)*.7);}
float rim=smoothstep(.62,.7,1.-dot(N,E))*smoothstep(-.1,.45,N.y*.5+N.x*.6);o+=rimc*rim*(m==3.&&vD.w>.3?0.:.55);
gl_FragColor=vec4(o*amb,1.);
#endif
}`;
/* ===== 實體 ===== */
const S=Math.sin,Co=Math.cos,geoC={};
const base={uaL:[0,0,.02],uaR:[0,0,-.02],laL:[-.14,0,0],laR:[-.14,0,0]};
const POSE={ // 待機姿勢
  stand:{},hip:{uaR:[.15,.3,-.62],laR:[-1.05,.0,.95],chest:[-.02,0,0]},clasp:{uaL:[-.22,0,0],laL:[-.75,0,-.62],uaR:[-.22,0,0],laR:[-.75,0,.62],head:[.06,0,0]},
  head:{uaL:[-2.55,.1,.75],laL:[-2.05,0,-.35],uaR:[-2.55,-.1,-.75],laR:[-2.05,0,.35]},hug:{uaL:[-.3,-.1,.04],laL:[-1.75,0,-1.0],uaR:[-.3,.1,-.04],laR:[-1.35,0,1.0],head:[.08,0,0]},
  cross:{uaL:[-.32,-.1,.1],laL:[-1.3,0,-1.15],uaR:[-.42,.1,-.1],laR:[-1.5,0,1.15],chest:[-.05,0,0],head:[-.04,0,0]},
  back:{uaL:[.42,.15,.1],laL:[-.25,.6,-.3],uaR:[.42,-.15,-.1],laR:[-.25,-.6,.3],chest:[.03,0,0],head:[.02,0,.07]},slouch:{uaL:[.1,0,.12],laL:[-.55,-.35,0],uaR:[.1,0,-.12],laR:[-.55,.35,0],chest:[.12,0,0],head:[.08,0,0]},
  chin:{uaR:[-.5,.1,0],laR:[-2.2,0,.55],uaL:[-.3,0,0],laL:[-1.4,0,-1.05],head:[.05,0,.05]},heart:{uaR:[-.4,.1,0],laR:[-1.9,0,.75],head:[.05,0,0]}};
function make(id,{portrait=false}={}){
  const K=LOOK[id],geo=geoC[id]||(geoC[id]=build(K)),uni={face:{value:faceTex(id,'normal')},amb:{value:new THREE.Color(1,1,1)},ld:{value:V(-.45,.6,.62)},rimc:{value:new THREE.Color(.75,.85,1)},ow:{value:portrait?.0012:.0013},dark:{value:0}};
  const mk=out=>new THREE.ShaderMaterial({uniforms:uni,vertexShader:VS,fragmentShader:FS,skinning:true,side:out?THREE.BackSide:THREE.FrontSide,defines:out?{OUT:1}:{}});
  const B={},list=BD.map(([n,p,x,y,z])=>{const b=new THREE.Bone();b.position.set(x,y,z);if(p){const q=BD[BI[p]];b.position.sub(V(q[2],q[3],q[4]));B[p].add(b)}B[n]=b;return b});
  const g=new THREE.Group();g.add(B.root);g.updateMatrixWorld(true);const skel=new THREE.Skeleton(list);
  for(const m of [mk(false),mk(true)]){const q=new THREE.SkinnedMesh(geo,m);q.frustumCulled=false;g.add(q);q.bind(skel,new THREE.Matrix4())}
  g.scale.setScalar(portrait?1:.146*(K.h||1));
  const o={id,g,B,uni,expr:'normal',talk:false,anim:'idle',pose:K.pose,t:Math.random()*9,bl:rndB(),w:0,sit:0,cur:{},look:0,lookT:0,sway:0,swayV:0,swz:0,swzV:0,pry:null,ph:0,
    setExpr(e){o.expr=e||'normal'},
    update(dt,speed=1){o.t+=dt;const t=o.t,mv=o.anim==='walk'?1:0;o.w+=(mv-o.w)*Math.min(1,dt*10);o.sit+=((o.anim==='sit'?1:0)-o.sit)*Math.min(1,dt*6);o.ph+=dt*8.2*speed;
      const p=o.ph,s=S(p),b=S(t*1.9),w=o.w,q=1-w,st=o.sit,pz=POSE[o.pose]||{},T={};
      const set=(n,a)=>T[n]=a;for(const n of ['hips','chest','head','uaL','uaR','laL','laR','haL','haR','thL','thR','shL','shR','ftL','ftR']){const r=(pz[n]||base[n]||[0,0,0]);set(n,[r[0]*q,r[1]*q,r[2]*q])}
      T.chest[0]+=.02+b*.014*q;T.head[0]+=-.01-b*.012*q;T.head[1]+=(S(t*.5)*.05)*q;T.uaL[2]+=.02+b*.012;T.uaR[2]-=.02+b*.012;
      T.hips[1]-=.05*q;T.hips[2]+=.015*q;T.thL[2]+=.05*q;T.thL[1]+=.1*q;T.thR[2]-=.03*q;T.thR[1]-=.08*q;
      if(w>.01){T.hips[0]+=.03*w;T.hips[1]-=s*.07*w;T.chest[1]+=s*.12*w;T.head[1]-=s*.05*w;T.thL[0]+=(-s*.37-.04)*w;T.thR[0]+=(s*.37-.04)*w;T.shL[0]+=(.1+.72*Math.max(0,Co(p)))*w;T.shR[0]+=(.1+.72*Math.max(0,-Co(p)))*w;T.uaL[0]+=s*.4*w;T.uaR[0]-=s*.4*w;T.laL[0]-=.3*w;T.laR[0]-=.3*w;T.uaL[2]+=.05*w;T.uaR[2]-=.05*w}
      if(st>.01){for(const k of ['L','R']){const z=k==='L'?1:-1;T['th'+k][0]+=-1.45*st;T['th'+k][2]+=.02*z*st;T['sh'+k][0]+=1.42*st;if(o.pose==='head'||o.pose==='hip'||o.pose==='back'){const c=POSE.clasp;for(const a of ['ua','la'])T[a+k]=T[a+k].map((v,i)=>lerp(v,c[a+k][i],st))}}}
      o.look+=(o.lookT-o.look)*Math.min(1,dt*5);T.head[1]+=o.look;
      for(const n in T)B[n].rotation.set(...T[n]);
      B.hips.position.y=5.9+(Math.abs(Co(p))*.1*w)-2.35*st+(portrait?0:0);
      // 頭髮慣性
      const ry=g.rotation.y;if(o.pry!==null){let d=ry-o.pry;d=Math.atan2(S(d),Co(d));o.swzV-=d*2.2}o.pry=ry;
      const tx=w*.2+S(t*1.3)*.012;o.swayV+=((tx-o.sway)*60-o.swayV*7)*dt;o.sway+=o.swayV*dt;o.swzV+=(-o.swz*60-o.swzV*7)*dt;o.swz=clamp(o.swz+o.swzV*dt,-.5,.5);
      const hx=T.head[0]+T.chest[0];
      B.hc1.rotation.set(o.sway*.6-hx*.6,0,o.swz*.5);B.hc2.rotation.set(o.sway*.7,0,o.swz*.7+S(t*1.1)*.015);
      for(const k of ['L','R']){B['hs1'+k].rotation.set(o.sway*.4-hx*.7,0,o.swz*.5);B['hs2'+k].rotation.set(o.sway*.5,0,o.swz*.6+S(t*1.2+1)*.015)}
      // 眨眼、說話
      o.bl-=dt;if(o.bl<-.12)o.bl=rndB();const eb=o.bl<0&&!(EXPR[o.expr]||{}).eye,tk=o.talk&&S(t*17)+S(t*11.3)*.6>.1;uni.face.value=faceTex(id,eb?'blink':o.expr,tk&&!eb)}};
  o.update(0);return o}
function rndB(){return 1.6+Math.random()*3.4}

/* ============================================================
   LOOK：七位角色的外觀設定
   ============================================================ */
const SK='#ffe6d6',U={top:'#fbfaf8',collar:'#2b3563',stripe:'#ffffff',cuff:'#2b3563',skirt:'#2f3a6b',skirtD:'#232b52',shoe:'#6b3f2c',skin:SK};
const LOOK={
 rin:{...U,h:1,pose:'hip',hair:'#33334a',hairD:'#1e1e30',hairX:'#12121f',brow:'#2a2a3c',lash:'#1b1622',slant:.16,eye:['#5a0f22','#b3263d','#ff7d6e','#ffc2a0'],scarf:'#d5303e',leg:'#2a2938',
  style:h=>{h.crown();h.backCap(100);h.BANGS.side();h.sides(88,1.13,0);h.sideLong(7.35,.17);h.backLong(5.3,1);
   const p=h.W(82,58,1.26);h.bow([p.x+.05,p.y+.05,p.z],.62,'#d5303e','head',[0,1.25,.15],false,1.3)}},
 mio:{...U,h:.955,pose:'clasp',hair:'#f6f7ff',hairD:'#ccd3ee',hairX:'#a3add4',brow:'#a9b0cf',lash:'#4a4a68',slant:-.12,eye:['#1c3a78','#4a8ddb','#a5e2ff','#e8fbff'],scarf:'#6f9fd8',leg:SK,legSkin:1,sockY:2.75,sock:'#ffffff',skLen:3.6,
  outer:{c:'#b9d3f0',trim:'#e9f3fd',len:5.55,off:.1,gap:.36,wide:1.3},sleeve:3.12,cuff:null,
  style:h=>{h.crown();for(let i=0;i<9;i++){const k=i-4;h.lock(180+k*17,20,180+k*23,[118,124,120,126,121,125,119,124,118][i],1.13,.3,{bul:.14,th:.15,cur:k%2?4:-4,fl:-.04,tone:.05})}
   for(let i=0;i<7;i++){const k=i-3;h.lock(180+k*18,60,180+k*24,133,1.0,.3,{tone:.6,bul:.05})}
   h.BANGS.soft();for(const s of [1,-1]){h.lock(s*62,22,s*66,117,1.1,.19,{bul:.12,th:.12,cur:s*5,fl:-.03});h.lock(s*80,20,s*88,120,1.13,.27,{bul:.13,th:.14,fl:-.02,tone:.05});h.lock(s*103,18,s*110,121,1.14,.3,{bul:.13,th:.15,tone:.08})}
   h.tuft([[.03,6.52,-.1],[.1,6.76,-.06],[-.06,6.92,0],[-.3,6.88,.06]],.09);
   const p=h.hp(.95,1.02,1.2);for(let i=0;i<3;i++)h.add(h.xf(h.sell(.2,.03,.03),{t:[p.x,p.y,p.z+.02],r:[.1,.85,i*Math.PI/3]}),{c:'#7fb4ee',w:'head',h:true,ol:.7})}},
 akane:{...U,h:1.02,pose:'head',hair:'#e2553a',hairD:'#b5362c',hairX:'#872322',brow:'#a13a28',lash:'#4a1c18',slant:.14,eye:['#5c2f0a','#d98a1c','#ffdc6a','#fff2b8'],leg:SK,legSkin:1,sockY:1.35,sock:'#ffffff',sockT:'#e14b3c',skLen:3.95,shoe:'#f2f2f4',skin:'#fbd9c0',capLow:98,
  outer:{c:'#d8423c',trim:'#ffffff',len:6.15,off:.09,gap:.5,wide:1.12},sleeve:1.5,cuff:null,
  style:h=>{h.crown(.02);h.backCap(92,1.1);h.BANGS.wild();for(const s of [1,-1]){h.lock(s*66,24,s*72,112,1.14,.15,{bul:.09,th:.1,fl:.05});h.lock(s*86,26,s*104,86,1.08,.28,{bul:.08,th:.12})}
   const b=h.W(180,38,1.12);h.add(h.xf(h.sell(.24,.17,.24),{t:[b.x,b.y+.02,b.z-.08]}),{c:'#fff3e2',w:'head'});
   for(let i=0;i<6;i++){const a=(i-2.5)*.22;h.strand([[b.x,b.y,b.z-.05],[a*.6,b.y+.42,b.z-.5],[a*1.3,b.y-.1,b.z-1.0],[a*1.9,b.y-1.2,b.z-1.0],[a*2.1,b.y-2.4-(i%2)*.35,b.z-.75-(i%3)*.12]],.25,.16,'c',{taper:.5,n:()=>h.V(a,.25,-1)})}}},
 tsumugi:{...U,h:.97,pose:'hug',hair:'#8a5f45',hairD:'#69432f',hairX:'#4a2d20',brow:'#6b4633',lash:'#3a241b',slant:-.08,eye:['#1f4a2c','#4c9a5c','#b0e58e','#effccf'],leg:'#4b3a3e',skLen:3.45,scarf:'#3e7a55',scarfS:.5,
  outer:{c:'#ecd9b2',trim:'#b98b56',len:6.25,off:.06,close:1,vest:1},
  style:h=>{h.crown();h.backCap(112,1.08);h.BANGS.soft();h.sides(92,1.09,0);
   for(const s of [1,-1]){const k=s>0?'L':'R',P=h.poly([[s*.78,9.35,-.25],[s*.98,8.85,.05],[s*.86,8.2,.45],[s*.72,7.4,.62],[s*.68,6.7,.6]]);
     for(let i=0;i<9;i++){const p=P(i/8.6),r=.24-.012*i;h.add(h.xf(h.sell(r,.2,r*.85),{t:[p.x+(i%2?.045:-.045),p.y,p.z],r:[0,0,(i%2?.45:-.45)]}),{c:i%2?'#8a5f45':'#7b533b',m:'hair',w:q=>{const a=q.y>8.9?0:q.y<8.3?1:(8.9-q.y)/.6;return[['hs1'+k,1-a],['hs2'+k,a]]},uv:h.huv(),ol:.8})}
     const e=P(1);h.bow([e.x,e.y+.02,e.z+.16],.4,'#3e7a55','hs2'+k,[0,0,0],false,.7);h.strand([[e.x,e.y,e.z],[e.x,e.y-.3,e.z+.03],[e.x-.02*s,e.y-.7,e.z]],.17,.14,k,{taper:.2,rows:12})}
   for(const s of [1,-1]){h.add(h.sweep(t=>{const a=t*Math.PI*2;return h.V(s*.4+.27*Math.cos(a),4.98+.24*Math.sin(a),1.03-.08*Math.abs(.4+.27*Math.cos(a)*s))},()=>h.V(0,0,1),()=>[.017,.017,2],36,8,true),{c:'#5b3a2c',w:'head',h:true,ol:.35});h.add(h.sweep(h.poly([[s*.67,5.02,.97],[s*.88,5.05,.5],[s*.95,5.05,0]]),()=>h.V(0,1,0),()=>[.016,.016,2],10,8),{c:'#5b3a2c',w:'head',h:true,ol:.3})}
   h.add(h.sweep(h.poly([[-.13,5,1.0],[0,5.05,1.04],[.13,5,1.0]]),()=>h.V(0,1,0),()=>[.016,.016,2],8,8),{c:'#5b3a2c',w:'head',h:true,ol:.3})}},
 reina:{...U,h:1.03,pose:'cross',hair:'#ffd97c',hairD:'#e5ab4c',hairX:'#b97a2e',brow:'#b98238',lash:'#4d2e22',slant:.2,eye:['#3b1f6b','#7a4fc4','#cba6ff','#f2e2ff'],leg:'#f7f4f7',scarf:'#7a4fc4',skirt:'#3a3350',skirtD:'#28223c',skLine:'#d9b45a',shoe:'#2c2430',
  outer:{c:'#2c2a40',trim:'#d9b45a',len:6.0,off:.07,gap:.42,btn:'#ffd97c',wide:1.12},cuff:null,
  style:h=>{h.crown();h.backCap(106);h.BANGS.side();h.sides(90,1.12,0);h.backLong(6.3,.92,.03);
   for(const s of [1,-1]){const k=s>0?'L':'R',b=h.W(s*86,48,1.16);h.bow([b.x+.08*s,b.y+.1,b.z+.02],.55,'#5a3b9c','head',[0,s*1.0,0],false,.6);
     for(let j=0;j<3;j++){const y0=b.y,P=t=>{const y=y0-t*3.9,a=t*19+j*2.09,r=(.24-.1*t)*Math.min(1,t*6+.15);return h.V(s*(1.18-.1*t)+r*Math.cos(a)*s,y,.12+.25*t+r*Math.sin(a))};h.strand(Array.from({length:26},(_,i)=>P(i/25)),.17,.13,k,{rows:70,taper:.9,n:t=>{const a=t*19+j*2.09;return h.V(Math.cos(a)*s,0,Math.sin(a))}})}}}},
 ruri:{...U,h:.93,pose:'slouch',hair:'#54b7cf',hairD:'#2f86a8',hairX:'#205f80',brow:'#2f7f9c',lash:'#1c3a4e',slant:-.06,eye:['#5b4a08','#c7a81c','#ffef7c','#fffbd2'],leg:'#3b4256',skLen:3.9,shoe:'#f0f0f4',
  outer:{c:'#eceef4',trim:'#54b7cf',len:5.7,off:.13,gap:.3,wide:1.42,hood:1,hoodIn:'#54b7cf'},sleeve:3.2,cuff:null,
  style:h=>{h.crown(.03);for(let i=0;i<9;i++){const k=i-4;h.lock(180+k*18,18,180+k*26,[108,117,106,120,110,118,107,116,108][i],1.2,.32,{bul:.13,th:.15,cur:k%2?7:-7,fl:.14})}h.BANGS.wild();
   for(const s of [1,-1]){h.lock(s*64,22,s*72,114,1.16,.17,{bul:.1,fl:.06});h.lock(s*84,20,s*94,106,1.22,.27,{bul:.12,fl:.14});h.lock(s*106,18,s*116,112,1.22,.3,{bul:.12,fl:.16})}
   // 掛在脖子上的耳機
   h.add(h.sweep(t=>{const a=.7+t*(Math.PI*2-1.4);return h.V(.6*Math.sin(a),8.98+.1*Math.cos(a),.5*Math.cos(a))},()=>h.V(0,1,0),()=>[.05,.06,3],36,8),{c:'#2a3146',w:'chest'});
   for(const s of [1,-1]){h.add(h.xf(h.sell(.2,.2,.12,2.5,3),{t:[s*.44,8.98,.42],r:[0,s*.8,0]}),{c:'#2a3146',w:'chest'});h.add(h.xf(h.sell(.12,.12,.05,2.5,3),{t:[s*.5,8.98,.52],r:[0,s*.8,0]}),{c:'#ffd84d',w:'chest',ol:.5})}}},
 yoruko:{...U,h:1.01,pose:'back',top:'#35304a',collar:'#1d1a2c',stripe:'#b48be0',cuff:'#1d1a2c',skirt:'#2a263c',skirtD:'#1b1829',hair:'#6a4f94',hairD:'#46336b',hairX:'#2e2150',brow:'#4b3970',lash:'#241a38',slant:.02,eye:['#2e0f4a','#8b3fb8','#f09be6','#ffe0fb'],scarf:'#b48be0',leg:'#1f1c2c',shoe:'#1f1a26',skin:'#fdeae4',skLen:3.35,cape:{c:'#241f36',trim:'#b48be0'},
  style:h=>{h.crown();h.backCap(112,1.1);h.BANGS.hime();h.sides(94,1.1,0);h.sideLong(8.35,.17,.45);
   for(const s of [1,-1]){const k=s>0?'L':'R';h.bow([s*.72,9.25,-.6],.42,'#b48be0','head',[0,Math.PI-s*.5,0],false,.6);
     for(let i=0;i<4;i++){const a=(i-1.5)*.17;h.strand([[s*.6,9.35,-.55],[s*1.02,8.8,-.62+a*.4],[s*1.12,7.8,-.52+a],[s*1.1,6.7,-.5+a*1.2],[s*(1.02+a*.3),5.3-(i%2)*.3,-.5+a*.9]],.23,.15,k,{taper:.62,n:()=>h.V(s,0,.2)})}}}}
};
// 校長・千鶴（只在結局 CG 出現）
LOOK.chizuru={...U,h:1,pose:'stand',noband:1,top:'#f7f3ee',collar:'#f7f3ee',stripe:'#e3dbe6',cuff:null,hair:'#eceaf0',hairD:'#c6c3d2',hairX:'#9c98ad',brow:'#85809a',lash:'#3d3550',slant:-.1,eye:['#33405f','#5f7ba6','#b3cfe8','#eef7ff'],scarf:'#8a6f9c',scarfS:.42,skirt:'#4a4560',skirtD:'#363248',skLen:2.6,leg:'#5a5468',shoe:'#2c2838',skin:'#fbe3d4',
  outer:{c:'#4a4560',trim:'#6b6488',len:5.7,off:.08,gap:.34,wide:1.1,btn:'#d9c08a'},
  style:h=>{h.crown();h.backCap(100,1.06);h.BANGS.side();h.sides(80,1.08,0);const b=h.W(180,48,1.1);h.add(h.xf(h.sell(.52,.46,.46),{t:[b.x,b.y+.1,b.z-.12]}),{c:'#e2dfe9',m:'hair',w:'head',uv:h.huv()});h.add(h.xf(h.sell(.62,.05,.05),{t:[b.x,b.y+.22,b.z-.1],r:[0,0,.3]}),{c:'#a8763f',w:'head',ol:.6})}};
for(const i of Object.keys(LOOK))LOOK[i+'_s']={...LOOK[i],noband:1};
/* 大學篇的便服 */
const CS=(i,o)=>LOOK[i+'_c']={...LOOK[i],noband:1,scarf:null,stand:null,bod:null,boots:null,hem:null,skLine:null,cuff:null,...o};
CS('rin',{top:'#f3ead9',collar:'#e6d8be',stripe:'#d8c6a6',skirt:'#7d2b3a',skirtD:'#591d2a',skLen:2.5,leg:'#2a2938',shoe:'#4a2f28',outer:{c:'#2f3b5c',trim:'#465585',len:5.2,off:.09,gap:.32,wide:1.16,btn:'#d9c08a'}});
CS('mio',{top:'#ffffff',collar:'#eef4ff',stripe:'#9cc0ea',skirt:'#dfe6f2',skirtD:'#b7c4dc',skLen:2.3,leg:'#f4ece8',shoe:'#c9a27c',outer:{c:'#8fb6e6',trim:'#b9d3f2',len:5.6,off:.08,gap:.32,wide:1.18,btn:'#ffffff'}});
CS('akane',{top:'#ffffff',collar:'#ffffff',stripe:'#f0a24a',skirt:'#34456b',skirtD:'#25324f',skLen:3.3,leg:'#2b3350',legSkin:0,shoe:'#f2f2f4',outer:{c:'#f08a3c',trim:'#fff1d8',len:5.8,off:.12,gap:.3,wide:1.36,hood:1,hoodIn:'#c9602a'}});
CS('tsumugi',{top:'#f6f0dc',collar:'#fbf7e8',stripe:'#b98b56',skirt:'#7a5a42',skirtD:'#573e2d',skLen:2.1,leg:'#4b3a3e',shoe:'#5a3a2a',outer:{c:'#7fa678',trim:'#a9c79f',len:5.1,off:.1,gap:.32,wide:1.24,btn:'#f1e3bd'}});
CS('reina',{top:'#e9defa',collar:'#fff6fb',stripe:'#d9b45a',skirt:'#3b2f52',skirtD:'#281f3a',skLen:2.4,leg:'#3a3148',shoe:'#2c2430',scarf:'#d9b45a',scarfS:.42,outer:null});
CS('ruri',{top:'#2f3a4e',collar:'#2f3a4e',stripe:'#54b7cf',skirt:'#5b6780',skirtD:'#434d63',skLen:2.9,leg:'#2a3142'});
CS('yoruko',{cape:null,pose:'clasp',top:'#efe6f8',collar:'#e2d3f2',stripe:'#b48be0',skirt:'#55487a',skirtD:'#3b3158',skLen:2,leg:'#2a2438',shoe:'#3a2c3c',outer:{c:'#8b76b8',trim:'#b9a6dc',len:5,off:.09,gap:.34,wide:1.2,btn:'#f0c8dc'}});
/* 社會人篇的工作服 */
const WK=(i,o)=>LOOK[i+'_w']={...LOOK[i+'_c'],...o};
WK('rin',{top:'#ffffff',collar:'#f4f1ea',stripe:'#c8303f',skirt:'#2c3350',skirtD:'#1f2540',skLen:2.6,leg:'#2a2938',shoe:'#2a2430',scarf:'#b3273c',scarfS:.34,outer:{c:'#39466e',trim:'#54639a',len:5.7,off:.08,gap:.34,wide:1.12,btn:'#d9c08a'}});
WK('mio',{top:'#f7fbff',collar:'#ffffff',stripe:'#8fc4e8',skirt:'#f2f7fc',skirtD:'#cfdbe8',skLen:2.7,leg:'#eef3f8',shoe:'#ffffff',outer:{c:'#9fd0e6',trim:'#c8e6f2',len:5.9,off:.07,gap:.3,wide:1.14,btn:'#ffffff'}});
WK('akane',{top:'#ffffff',collar:'#ffffff',stripe:'#e2553a',skirt:'#2a2f45',skirtD:'#1d2133',skLen:3.2,leg:'#23283c',outer:{c:'#d8402f',trim:'#ffffff',len:5.8,off:.11,gap:.26,wide:1.32,btn:null}});
WK('tsumugi',{top:'#fbf3dc',collar:'#fffaf0',stripe:'#8a5f45',skirt:'#5c6b4a',skirtD:'#434f35',skLen:2.1,outer:{c:'#a9794f',trim:'#c79b6b',len:5,off:.1,gap:.32,wide:1.24,btn:'#f1e3bd'}});
WK('reina',{top:'#ffffff',collar:'#f5eefc',stripe:'#d9b45a',skirt:'#2b2638',skirtD:'#1c1926',skLen:2.8,leg:'#3a3148',shoe:'#1f1a26',scarf:'#8a5bc7',scarfS:.36,outer:{c:'#352f47',trim:'#5b4f7a',len:5.8,off:.07,gap:.32,wide:1.1,btn:'#d9b45a'}});
WK('ruri',{top:'#e8eef4',collar:'#ffffff',stripe:'#54b7cf',skirt:'#3c4762',skirtD:'#2b344b',skLen:2.8});
WK('yoruko',{top:'#fbf6ff',collar:'#ffffff',stripe:'#e0a0c0',skirt:'#7a68a6',skirtD:'#584a80',skLen:2.1,outer:{c:'#e8c9dc',trim:'#fff0f7',len:4.7,off:.09,gap:.36,wide:1.14,btn:'#8b76b8'}});
const YK=(i,o)=>LOOK[i+'_y']={...LOOK[i],outer:null,cuff:null,scarf:null,stand:null,bod:null,boots:null,hem:null,skLine:null,noband:1,sleeve:2.72,skLen:.72,leg:SK,legSkin:1,sockY:0,shoe:'#8a5a3a',pose:i==='rin'?'stand':'clasp',...o};
YK('rin',{top:'#c23046',skirt:'#c23046',skirtD:'#8f2034',collar:'#fff4ec',stripe:'#e8bd72',yukata:{dot:'#ffd9e0',obi:'#2b2f55',cord:'#e8bd72'}});
YK('mio',{top:'#5f8fd6',skirt:'#5f8fd6',skirtD:'#3f68a8',collar:'#ffffff',stripe:'#d6e8ff',yukata:{dot:'#eaf6ff',obi:'#f3e3b0',cord:'#7a9fe0'}});
YK('akane',{pose:'head',top:'#f08a3c',skirt:'#f08a3c',skirtD:'#b85c22',collar:'#fff4e4',stripe:'#ffd98a',yukata:{dot:'#ffe9b8',obi:'#c9302f',cord:'#ffd98a'}});
YK('tsumugi',{pose:'hug',top:'#5f9a6c',skirt:'#5f9a6c',skirtD:'#3c6b48',collar:'#fbf7e8',stripe:'#d8c48a',yukata:{dot:'#e6f2d8',obi:'#b98b56',cord:'#f1e3bd'}});
YK('reina',{pose:'cross',top:'#7a56b8',skirt:'#7a56b8',skirtD:'#523787',collar:'#fff6fb',stripe:'#e6c15f',yukata:{dot:'#e8d8ff',obi:'#e0b64e',cord:'#fff1c4'}});
YK('ruri',{pose:'slouch',top:'#f1f4f8',skirt:'#f1f4f8',skirtD:'#b9c8d6',collar:'#2f86a8',stripe:'#54b7cf',yukata:{dot:'#6fc3d8',obi:'#2f86a8',cord:'#ffd84d'}});
YK('yoruko',{cape:null,pose:'clasp',top:'#3a3158',skirt:'#3a3158',skirtD:'#241d3b',collar:'#efe6f8',stripe:'#b48be0',yukata:{dot:'#b48be0',obi:'#a34a78',cord:'#f0c8dc'}});
LOOK.chizuru_y={...LOOK.chizuru,outer:null,cuff:null,scarf:null,noband:1,sleeve:2.72,skLen:.72,leg:'#fbe3d4',legSkin:1,sockY:0,shoe:'#8a5a3a',pose:'clasp',top:'#b7a3d6',skirt:'#b7a3d6',skirtD:'#8a76ac',collar:'#fbf7ff',stripe:'#e8dcf4',yukata:{dot:'#f1e8fb',obi:'#6b5488',cord:'#e8dcf4'}};
return{make,LOOK,EXPR,POSE,build:id=>geoC[id]||(geoC[id]=build(LOOK[id])),geoC}
})();
