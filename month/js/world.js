/* ============================================================
   world.js  監獄地圖：格子資料、牆、地板繪製、家具、可互動物件
   一格 = 1 單位。x 往東、z 往南。
   ============================================================ */
const World=(()=>{
const W=45,H=120,FH=30,PI=Math.PI;
const ROOMS={ // x0,x1,z0,z1
 control:{n:'監控室',r:[1,8,1,7]},library:{n:'圖書室',r:[10,17,1,7]},infirmary:{n:'醫務室',r:[19,26,1,7]},chapel:{n:'告解室',r:[28,35,1,7]},
 hall:{n:'中央大廳',r:[1,35,9,14]},laundry:{n:'鍋爐洗衣房',r:[37,43,9,14]},
 cellA:{n:'七號牢房',r:[1,5,16,20]},cellB:{n:'六號牢房',r:[7,11,16,20]},cellC:{n:'五號牢房',r:[13,17,16,20]},cellD:{n:'四號牢房',r:[19,23,16,20]},canteen:{n:'食堂',r:[25,35,16,22]},...World2.ROOMS};
const DOORS={ // 門：格子、樣式
 cellA:{c:[[3,15]],t:'bar',open:0},cellB:{c:[[9,15]],t:'bar',open:0},cellC:{c:[[15,15]],t:'bar',open:0},cellD:{c:[[21,15]],t:'bar',open:0},
 control:{c:[[5,8]],t:'steel',open:0},library:{c:[[13,8]],t:'wood',open:1},infirmary:{c:[[22,8]],t:'white',open:1},chapel:{c:[[31,8]],t:'dark',open:0},
 gate:{c:[[0,11],[0,12]],t:'gate',open:0},...World2.DOORS};
const OPEN=[[30,15],[31,15],[36,11],[36,12],...World2.OPEN];
const g=[];for(let z=0;z<H;z++)g.push(new Uint8Array(W)); // 0 虛空 1 地板 2 牆
for(const k in ROOMS){if(ROOMS[k].open)continue;const [a,b,c,d]=ROOMS[k].r;for(let z=c-1;z<=d+1;z++)for(let x=a-1;x<=b+1;x++)if(!g[z][x])g[z][x]=2;}
for(const k in ROOMS){const [a,b,c,d]=ROOMS[k].r;for(let z=c;z<=d;z++)for(let x=a;x<=b;x++)g[z][x]=1}
OPEN.forEach(([x,z])=>g[z][x]=1);for(const k in DOORS)DOORS[k].c.forEach(([x,z])=>g[z][x]=1);
const block=[];for(let z=0;z<H;z++)block.push(new Uint8Array(W));
const doorAt={};for(const k in DOORS)DOORS[k].init=DOORS[k].open;for(const k in DOORS)DOORS[k].c.forEach(([x,z])=>doorAt[x+','+z]=k);
const walk=(x,z)=>x>=0&&z>=0&&x<W&&z<H&&g[z][x]===1&&!block[z][x]&&!(doorAt[x+','+z]&&!DOORS[doorAt[x+','+z]].open);
const floorOf=z=>Math.floor((z+3)/FH);
const FG={},grp=k=>FG[k]||(FG[k]=(()=>{const q=new THREE.Group();q.visible=k===0;return q})());
const roomAt=(x,z)=>{x=Math.round(x);z=Math.round(z);for(const k in ROOMS){const [a,b,c,d]=ROOMS[k].r;if(x>=a&&x<=b&&z>=c&&z<=d)return k}return World2.DEF[floorOf(z)]||'hall'};

/* ===== 路徑 ===== */
function path(sx,sz,tx,tz,near=0){sx=Math.round(sx);sz=Math.round(sz);tx=Math.round(tx);tz=Math.round(tz);
  const key=(x,z)=>z*W+x,open=[[sx,sz]],G=new Float32Array(W*H).fill(1e9),F=new Float32Array(W*H).fill(1e9),from=new Int32Array(W*H).fill(-1),done=new Uint8Array(W*H);
  const hd=(x,z)=>Math.hypot(x-tx,z-tz);G[key(sx,sz)]=0;F[key(sx,sz)]=hd(sx,sz);let best=[sx,sz],bd=hd(sx,sz);
  while(open.length){let bi=0;for(let i=1;i<open.length;i++)if(F[key(...open[i])]<F[key(...open[bi])])bi=i;const [x,z]=open.splice(bi,1)[0],k=key(x,z);if(done[k])continue;done[k]=1;const h=hd(x,z);if(h<bd){bd=h;best=[x,z]}if(h<=near)break;
    for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++){if(!dx&&!dz)continue;const nx=x+dx,nz=z+dz;if(!walk(nx,nz)||(dx&&dz&&(!walk(x+dx,z)||!walk(x,z+dz))))continue;const c=G[k]+Math.hypot(dx,dz),n=key(nx,nz);if(c<G[n]-1e-4){G[n]=c;F[n]=c+hd(nx,nz);from[n]=k;open.push([nx,nz])}}}
  const out=[];let k=key(...best);while(k>=0&&k!==key(sx,sz)){out.unshift([k%W,Math.floor(k/W)]);k=from[k]}out.reach=bd;return out}
function los(ax,az,bx,bz){const n=Math.ceil(Math.hypot(bx-ax,bz-az)*3);for(let i=1;i<n;i++){const x=Math.round(ax+(bx-ax)*i/n),z=Math.round(az+(bz-az)*i/n),d=doorAt[x+','+z];if(g[z]?.[x]!==1&&!(z===15&&x<24))return false;if(d&&!DOORS[d].open&&DOORS[d].t!=='bar')return false}return true}

/* ===== 幾何收集：面光影直接烤進頂點色，另外輸出放大的描邊殼 ===== */
const Lv=new THREE.Vector3(-.35,.85,.42).normalize();
let CAT=null;function cat(){if(CAT)return CAT;const b=new Bld(),k='#2b2836';b.sph(0,.2,-.04,.13,k,{s:[.8,.85,1.35]});b.sph(0,.35,.17,.1,k,{s:[1,.9,.9]});for(const s of [-1,1]){b.cyl(s*.055,.41,.17,.035,.075,k,{r2:.004,seg:4,o:.012});b.cyl(s*.06,0,.09,.026,.18,k,{seg:6,o:.012});b.cyl(s*.06,0,-.16,.028,.18,k,{seg:6,o:.012});b.sph(s*.038,.365,.254,.017,'#ffd75e',{o:0,seg:6})}b.cyl(0,.16,-.24,.022,.3,k,{seg:6,r2:.016,r:[-.55,0,0],o:.012});b.cyl(0,.26,.14,.075,.025,'#a8434c',{seg:10,o:0});b.sph(0,.25,.225,.024,'#b99a4a',{seg:8,o:.008});b.cyl(0,.325,.275,.022,.2,'#f3e7c9',{seg:8,r:[0,0,Math.PI/2],o:.008});CAT=b.mesh();CAT.scale.setScalar(1.5);CAT.visible=false;scn.add(CAT);return CAT}
class Bld{constructor(){this.p=[];this.c=[];this.op=[];this.oc=[]}
  add(geo,m,col,{o=.022,grad}={}){const C=new THREE.Color(col),q=geo.index?geo.toNonIndexed():geo;q.applyMatrix4(m);const a=q.attributes.position,A=new THREE.Vector3(),B=new THREE.Vector3(),D=new THREE.Vector3(),n=new THREE.Vector3();
    for(let i=0;i<a.count;i+=3){A.fromBufferAttribute(a,i);B.fromBufferAttribute(a,i+1);D.fromBufferAttribute(a,i+2);n.copy(B).sub(A).cross(D.clone().sub(A)).normalize();const d=n.dot(Lv),s=d>.72?[1.06,1.05,1.02]:d>.3?[.93,.93,.96]:d>-.05?[.80,.80,.88]:[.66,.66,.79];
      for(const v of [A,B,D]){const f=grad?grad(v):1;this.p.push(v.x,v.y,v.z);this.c.push(C.r*s[0]*f,C.g*s[1]*f,C.b*s[2]*f)}}}
  out(geo,m,col){const C=new THREE.Color(col).multiplyScalar(.22).lerp(new THREE.Color(.09,.09,.17),.55),q=geo.index?geo.toNonIndexed():geo;q.applyMatrix4(m);const a=q.attributes.position;for(let i=0;i<a.count;i++){this.op.push(a.getX(i),a.getY(i),a.getZ(i));this.oc.push(C.r,C.g,C.b)}}
  mat(x,y,z,r=[0,0,0]){return new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)),new THREE.Vector3(1,1,1))}
  box(x,y,z,w,h,d,c,{r,o=.022,grad}={}){const m=this.mat(x,y+h/2,z,r);this.add(new THREE.BoxGeometry(w,h,d),m,c,{grad});if(o)this.out(new THREE.BoxGeometry(w+o*2,h+o*2,d+o*2),m,c);return this}
  cyl(x,y,z,rad,h,c,{r2=rad,seg=14,r,o=.022}={}){const m=this.mat(x,y+(r?0:h/2),z,r);this.add(new THREE.CylinderGeometry(r2,rad,h,seg),m,c);if(o)this.out(new THREE.CylinderGeometry(r2+o,rad+o,h+o*2,seg),m,c);return this}
  sph(x,y,z,rad,c,{s=[1,1,1],o=.022,seg=12}={}){const m=this.mat(x,y,z).scale(new THREE.Vector3(...s));this.add(new THREE.SphereGeometry(rad,seg,Math.ceil(seg*.7)),m,c);if(o)this.out(new THREE.SphereGeometry(rad+o,seg,Math.ceil(seg*.7)),m,c);return this}
  mesh(){const f=(p,c,m)=>{const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(p,3));q.setAttribute('color',new THREE.Float32BufferAttribute(c,3));return new THREE.Mesh(q,m)};const r=new THREE.Group();if(this.p.length)r.add(f(this.p,this.c,MB));if(this.op.length)r.add(f(this.op,this.oc,MO));return r}}
const MB=new THREE.MeshBasicMaterial({vertexColors:true}),MO=new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide});

/* ===== 窗光：窗戶、光束、地上光影共用同一組資料與光線方向 =====
   [x, 牆的 z, 光線往東偏多少（每下降 1 單位）] */
const WINS=[[3,8,.4],[9.5,8,.4],[20,8,.4],[27,8,.4],[16.7,0,-.5],[20.3,0,.25],[25,0,-.25],[39,8,.4],...World2.WINS],WY0=1.52,WY1=2.18,WHW=.5,LZ=1.05;
/* ===== 地板貼圖 ===== */
function floorTex(F){const S=40,cv=document.createElement('canvas');cv.width=W*S;cv.height=(F===3?14:24)*S;const c=cv.getContext('2d');c.fillStyle='#10172a';c.fillRect(0,0,cv.width,cv.height);c.translate(0,-F*FH*S-(F===3?3*S:0));const inF=k=>floorOf(ROOMS[k].r[2])===F;
  let sd=5;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;const px=(x,z,w,h)=>[(x-.0)*S,(z-.0)*S,w*S,h*S];
  const tile=(k,a,b,n,line)=>{if(!inF(k))return;const [x0,x1,z0,z1]=ROOMS[k].r;for(let z=z0-.5;z<z1+.5;z+=1/n)for(let x=x0-.5;x<x1+.5;x+=1/n){const i=Math.round((x-x0+.5)*n)+Math.round((z-z0+.5)*n);c.fillStyle=i%2?a:b;c.fillRect((x+.5)*S,(z+.5)*S,S/n+1,S/n+1);c.fillStyle=`rgba(${R()>.5?'255,255,255':'10,10,40'},${R()*.045})`;c.fillRect((x+.5)*S,(z+.5)*S,S/n+1,S/n+1);if(line){c.strokeStyle=line;c.lineWidth=1.5;c.strokeRect((x+.5)*S,(z+.5)*S,S/n,S/n)}}};
  const wood=(k,cols)=>{if(!inF(k))return;const [x0,x1,z0,z1]=ROOMS[k].r;for(let z=z0-.5,i=0;z<z1+.5;z+=.25,i++){let x=x0-.5-(i%3)*.8;while(x<x1+.5){const w=2.4,a=Math.max(x,x0-.5),b=Math.min(x+w,x1+.5);if(b>a){c.fillStyle=cols[Math.floor(R()*cols.length)];c.fillRect((a+.5)*S,(z+.5)*S,(b-a)*S,.25*S);c.strokeStyle='rgba(50,24,20,.38)';c.lineWidth=1.4;c.strokeRect((a+.5)*S,(z+.5)*S,(b-a)*S,.25*S)}x+=w}}};
  tile('hall','#8fa3b8','#7d93aa',1,'rgba(40,58,86,.30)');tile('laundry','#7fa9b8','#6e99ab',2,'rgba(30,60,80,.3)');tile('infirmary','#dcebe6','#c5ddd8',2,'rgba(90,130,130,.25)');tile('canteen','#f0dcb8','#dfb98a',1,'rgba(120,80,50,.25)');
  for(const k of ['cellA','cellB','cellC','cellD'])tile(k,'#9a9aac','#9191a5',1,'rgba(50,48,76,.35)');
  wood('library',['#a8744e','#9b6844','#b27f57','#93603e']);tile('control','#3c4762','#364059',1,'rgba(110,210,240,.18)');tile('chapel','#76709a','#6a648e',1,'rgba(36,28,66,.4)');
  // 連通口
  for(const [x,z,f] of [[30,15,'#dfb98a'],[31,15,'#f0dcb8'],[36,11,'#6e99ab'],[36,12,'#7fa9b8'],[3,15,'#7d859b'],[9,15,'#7d859b'],[15,15,'#7d859b'],[21,15,'#7d859b'],[5,8,'#3c4762'],[13,8,'#9b6844'],[22,8,'#c5ddd8'],[31,8,'#6a648e'],[0,11,'#59657e'],[0,12,'#59657e']]){c.fillStyle=f;c.fillRect(...px(x,z,1,1))}
  if(F===0){
  // 大廳：中線與箭頭、中央圓徽
  c.fillStyle='rgba(240,122,44,.75)';c.fillRect(1*S,9.42*S,35*S,.07*S);c.fillRect(1*S,14.5*S,35*S,.07*S);
  c.save();c.translate(18.5*S,12*S);c.fillStyle='#5d7391';c.beginPath();c.arc(0,0,2.3*S,0,7);c.fill();c.strokeStyle='#dfe8f2';c.lineWidth=4;c.beginPath();c.arc(0,0,2.1*S,0,7);c.stroke();for(let i=0;i<7;i++){c.rotate(PI*2/7);c.fillStyle='#dfe8f2';c.beginPath();c.moveTo(0,-1.95*S);c.lineTo(.16*S,-1.55*S);c.lineTo(-.16*S,-1.55*S);c.fill()}c.restore();
  // 地毯
  }const rug=(x,z,w,h,a,b)=>{c.fillStyle=a;c.fillRect(...px(x,z,w,h));c.strokeStyle=b;c.lineWidth=4;c.strokeRect((x+.12)*S,(z+.12)*S,(w-.24)*S,(h-.24)*S)};
  World2.paint(c,S,tile,wood,rug,px);for(const [x,z,f] of [[40,15,'#7d93aa'],[36,45,'#526569'],[30,43,'#6a5d53'],[18,43,'#507074'],[9,43,'#545166'],[12,47,'#715f47'],[22,47,'#61526c'],[36,75,'#ac7b52'],[30,73,'#ba8e60'],[20,73,'#925643'],[11,73,'#634232'],[30,77,'#9e847b'],[17,77,'#8fa884'],[18,77,'#9fb693'],[7,75,'#827b9f']]){c.fillStyle=f;c.fillRect(...px(x,z,1,1))}
  rug(31,2.6,2,5.4,'#a63a4c','#e8bd72');rug(12.2,3.3,4,2.6,'#3f6a62','#d9c48a');rug(20.4,17.6,2.2,2,'#5a4a86','#b99be0');rug(2.6,17.4,1.8,1.8,'#7d8bab','#c8d3ea');
  // 告解室彩窗投影
  c.save();c.globalAlpha=.42;['#e8627c','#f2b64a','#5fb6e8','#9a7cf0','#6fd0a0'].forEach((q,i)=>{c.fillStyle=q;for(let j=0;j<3;j++){c.beginPath();c.moveTo((29.0+i*.42+j*.2)*S,(2.5+j*.9)*S);c.lineTo((29.38+i*.42+j*.2)*S,(2.5+j*.9)*S);c.lineTo((29.56+i*.42+j*.2)*S,(3.25+j*.9)*S);c.lineTo((29.18+i*.42+j*.2)*S,(3.25+j*.9)*S);c.fill()}});c.restore();
  // 月光窗影：把窗格沿光線投到地面，邊緣疊幾層讓它變柔
  for(const [x,z,k] of WINS){const z0=z+.5,pt=(u,y)=>[(x+u+k*y+.5)*S,(z0+LZ*y+.5)*S];
    const gl=c.createRadialGradient(...pt(0,1.85),0,...pt(0,1.85),1.7*S);gl.addColorStop(0,'rgba(214,232,255,.20)');gl.addColorStop(1,'rgba(214,232,255,0)');c.fillStyle=gl;const g0=pt(0,1.85);c.fillRect(g0[0]-1.7*S,g0[1]-1.7*S,3.4*S,3.4*S);
    for(let i=0;i<4;i++)for(let e=0;e<5;e++){const q=.05-e*.022,a=-WHW+i*.25+.035-q,b=-WHW+(i+1)*.25-.035+q;c.fillStyle='rgba(228,240,255,.062)';c.beginPath();c.moveTo(...pt(a,WY0-q));c.lineTo(...pt(b,WY0-q));c.lineTo(...pt(b,WY1+q));c.lineTo(...pt(a,WY1+q));c.fill()}}
  // 光暈
  const lit=(x,z,r,col,a)=>{const q=c.createRadialGradient((x+.5)*S,(z+.5)*S,0,(x+.5)*S,(z+.5)*S,r*S);q.addColorStop(0,`rgba(${col},${a})`);q.addColorStop(1,`rgba(${col},0)`);c.fillStyle=q;c.fillRect((x-r)*S,(z-r)*S,(2*r+1)*S,(2*r+1)*S)};
  // 接觸陰影：貼牆變暗
  for(let z=Math.max(0,F*FH);z<Math.min(H,(F+1)*FH);z++)for(let x=0;x<W;x++)if(g[z][x]===1)for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){if(g[z+dz]?.[x+dx]!==2)continue;if(z+dz===15&&x<24)continue;if(z>=92&&x<32)continue;const a=c.createLinearGradient((x+.5+dx*.5)*S,(z+.5+dz*.5)*S,(x+.5-dx*.25)*S,(z+.5-dz*.25)*S);a.addColorStop(0,'rgba(20,20,60,.42)');a.addColorStop(1,'rgba(20,20,60,0)');c.fillStyle=a;c.fillRect(x*S,z*S,S,S)}
  return{cv,c,S,lit}}

/* ===== 牆 ===== */
const HW=2.5,TH={hall:['#4d6784','#aebccb'],laundry:['#3f6f82','#a9c6d0'],infirmary:['#7fb3ab','#edf5f2'],canteen:['#b36b46','#f6e6c8'],library:['#6d4632','#d9c3a0'],control:['#28324c','#4c5a7c'],chapel:['#453b68','#8f86b5'],cellA:['#5b6078','#b3b5c6'],cellB:['#5b6078','#b3b5c6'],cellC:['#5b6078','#b3b5c6'],cellD:['#4c4568','#a59dbf'],...World2.TH};
const walls=[],gk=z=>floorOf(z)===3?'school':floorOf(z);
function buildWalls(scene){
  const used=[];for(let z=0;z<H;z++)used.push(new Uint8Array(W));const isBar=(x,z)=>z===15&&x>0&&x<24&&x%6!==0;
  const themeS=(x,z)=>TH[g[z+1]?.[x]===1?roomAt(x,z+1):null],themeN=(x,z)=>TH[g[z-1]?.[x]===1?roomAt(x,z-1):null];
  const seg=(x0,x1,z0,z1)=>{const b=new Bld(),cx=(x0+x1)/2,cz=(z0+z1)/2,w=x1-x0+1,d=z1-z0+1;
    b.box(0,0,0,w,HW,d,'#26304a',{o:.03});b.box(0,HW,0,w+.04,.1,d+.04,'#39456a',{o:.02});
    const face=(px,pz,fw,fd,t)=>{if(!t)return;b.box(px,0,pz,fw,.95,fd,t[0],{o:0,grad:v=>.72+.28*Math.min(1,v.y/.9)});b.box(px,1.0,pz,fw,HW-1.02,fd,t[1],{o:0,grad:v=>1-.16*Math.max(0,(v.y-1.4)/1.1)});b.box(px,.93,pz,fw+(fw<.1?.03:0),.08,fd+(fd<.1?.03:0),'#26304a',{o:0})};
    for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){face(x-cx,z-cz+.5,1,.04,themeS(x,z));face(x-cx,z-cz-.5,1,.04,themeN(x,z));
      if(g[z][x+1]===1)face(x-cx+.5,z-cz,.04,1,TH[roomAt(x+1,z)]);if(g[z][x-1]===1)face(x-cx-.5,z-cz,.04,1,TH[roomAt(x-1,z)])}
    const m=b.mesh();m.position.set(cx,0,cz);grp(gk(cz)).add(m);walls.push({m,x:cx,z:cz,hw:w/2,hd:d/2,s:1})};
  for(let z=0;z<H;z++)for(let x=0;x<W;x++){if(g[z][x]!==2||used[z][x]||isBar(x,z))continue;let w=1;while(w<5&&g[z][x+w]===2&&!used[z][x+w]&&!isBar(x+w,z))w++;let h=1;if(w===1)while(h<4&&g[z+h]?.[x]===2&&!used[z+h][x]&&!isBar(x,z+h)&&!(g[z+h][x+1]===2&&!used[z+h][x+1]))h++;
    for(let i=0;i<w;i++)for(let j=0;j<h;j++)used[z+j][x+i]=1;seg(x,x+w-1,z,z+h-1)}
  // 牢房鐵欄
  const b=new Bld();for(let x=1;x<24;x++){if(!isBar(x,15))continue;const dr=[3,9,15,21].includes(x);if(!dr)for(const k of [-.33,0,.33])b.cyl(x+k,0,15,.045,2.35,'#8a93a8',{seg:7,o:.014});b.box(x,2.3,15,1.02,.12,.16,'#5b6480',{o:.015});if(!dr){b.box(x,.0,15,1.02,.12,.16,'#5b6480',{o:.015});b.box(x,1.2,15,1.02,.07,.1,'#5b6480',{o:.012})}}
  const m=b.mesh();grp(0).add(m);barM=m}
let barM;
/* ===== 門 ===== */
const doorM={};
function buildDoors(scene){for(const k in DOORS){const d=DOORS[k],b=new Bld(),[x,z]=d.c[0];const dg=new THREE.Group();
  if(d.t==='bar'){for(const q of [-.4,-.2,0,.2,.4])b.cyl(q,.05,0,.04,2.2,'#b9c2d6',{seg:7,o:.014});b.box(0,.05,0,.94,.1,.1,'#8a93a8',{o:.014});b.box(0,2.15,0,.94,.1,.1,'#8a93a8',{o:.014});b.box(.3,1.0,.0,.3,.34,.14,'#f07a2c',{o:.014})}
  else if(d.t==='gate'){b.box(0,0,.5,.34,2.4,1.98,'#59627e');for(let i=0;i<4;i++)b.box(.18,.18+i*.56,.5,.06,.4,1.8,'#77819f',{o:.014});b.box(.23,0,.5,.05,2.4,.12,'#f07a2c',{o:.01});
    for(let i=0;i<3;i++)b.cyl(.25,1.75,.05+i*.45,.15,.08,'#2a3149',{r:[0,0,PI/2],o:.015})}
  else{const c={steel:'#5d6a88',wood:'#8a5a3a',white:'#e8f1ef',dark:'#4a3a62'}[d.t];b.box(0,0,0,.96,2.2,.14,c);b.box(0,1.25,.08,.4,.5,.02,{steel:'#8fe6ff',wood:'#f3dfae',white:'#9fd6cf',dark:'#d8a6f0'}[d.t],{o:.014});b.sph(.34,1.0,.12,.055,'#e8bd62')}
  const m=b.mesh();dg.add(m);dg.position.set(x,0,z);const vert=k==='d_tower';if(vert)dg.rotation.y=PI/2;grp(gk(z)).add(dg);
  // 門框
  if(d.t!=='bar'&&d.t!=='gate'){const f=new Bld();f.box(-.5,0,0,.12,2.32,1.06,'#2c3754');f.box(.5,0,0,.12,2.32,1.06,'#2c3754');f.box(0,2.24,0,1.12,.26,1.06,'#2c3754');const q=f.mesh();q.position.set(x,0,z);if(vert)q.rotation.y=PI/2;grp(gk(z)).add(q);walls.push({m:q,x,z,hw:.5,hd:.5,s:1})}
  doorM[k]={g:dg,m,d,x,z,k:d.open?1:0}}}
function tickDoors(dt){for(const k in doorM){const q=doorM[k];q.k+=((q.d.open?1:0)-q.k)*Math.min(1,dt*3.2);if(q.d.t==='gate')q.m.position.z=-2.05*q.k;else if(q.d.t==='bar')q.m.position.x=.95*q.k;else{q.m.position.y=-2.3*q.k;q.m.visible=q.k<.97}}}

/* ===== 家具 ===== */
const OBJ={};// id:{x,z,y,n,s:[站立點]}
function props(scene,F){let b=new Bld();const B=(x0,x1,z0,z1)=>{for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++)block[z][x]=1};
  const obj=(id,n,x,z,y,s)=>OBJ[id]={id,n,x,z,y,s};
  const bed=(x,z,c,p='#f7f5ef')=>{b.box(x,.0,z,.86,.32,2.7,'#6d7690');b.box(x,.32,z,.82,.16,2.62,'#e9e8ee');b.box(x,.44,z+.42,.88,.12,1.76,c);b.box(x,.48,z-.98,.6,.14,.42,p);b.box(x,0,z-1.34,.9,.95,.08,'#59627e');b.box(x,0,z+1.34,.9,.6,.08,'#59627e')};
  const cell=(x0,c1,c2)=>{bed(x0,18.6,c1);bed(x0+4,18.6,c2);B(x0,x0,18,20);B(x0+4,x0+4,18,20);
    b.box(x0+2,.62,20.3,.72,.2,.4,'#e6ebf2');b.box(x0+2,0,20.36,.24,.62,.24,'#c4ccd9');b.cyl(x0+2,.8,20.4,.025,.22,'#8a93a8',{seg:6,o:.01});b.box(x0+2,1.25,20.46,.56,.66,.04,'#aee0f5',{o:.03});block[20][x0+2]=1};
  cell(1,'#c25562','#8fb6e6');cell(7,'#e2784a','#6fa07a');cell(13,'#8a64c8','#53b3cb');
  bed(19,18.6,'#6a4f94');B(19,19,18,20);b.box(23,0,19.4,.8,.75,1.2,'#5a4632');B(23,23,19,20);
  // 七號房
  b.box(2.05,0,20.2,.5,.42,.26,'#3b3a55');b.box(2.05,.42,20.2,.24,.06,.06,'#3b3a55',{o:.01});
  obj('bag','掉在地上的書包',2,20,.7,[2,19]);obj('mirror','洗手台與鏡子',3,20,1.6,[3,19]);obj('scratch','牆上的刻痕',5.4,16.2,1.5,[5,16]);obj('bedA','凜的床',1,18,.9,[2,18]);obj('bedM','澪的床',5,18,.9,[4,18]);obj('keypad','電子鎖',4,15.1,1.3,[4,16]);
  b.box(4,1.0,15.14,.34,.44,.1,'#2a3149');b.box(4,1.24,15.2,.24,.12,.02,'#7ff0c0',{o:0});
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)b.box(3.92+i*.08,1.04+j*.06,15.2,.05,.035,.02,'#dfe6f2',{o:0});
  for(let i=0;i<14;i++)b.box(5.47,1.2+Math.floor(i/7)*.4,15.9+(i%7)*.1,.02,.26,.025,'#4a4a62',{o:0,r:i%7===6?[1.1,0,0]:[0,0,0]});
  // 六號房
  b.cyl(9.1,.14,18.6,.05,.5,'#59627e',{r:[0,0,PI/2],o:.014});b.cyl(8.82,.14,18.6,.14,.12,'#2a3149',{r:[0,0,PI/2]});b.cyl(9.38,.14,18.6,.14,.12,'#2a3149',{r:[0,0,PI/2]});
  for(let i=0;i<4;i++)b.box(10.4,.0+i*.09,17.2,.34,.09,.44,['#c96a5a','#5a8fb0','#d9b45a','#6fa07a'][i],{r:[0,i*.2,0],o:.012});
  obj('notes','紬疊好的書',10.4,17.2,.7,[10,17]);
  // 五號房
  b.box(15.2,0,17.6,.8,.4,.5,'#7a4a34');b.box(15.2,.4,17.6,.82,.1,.52,'#8f5b3f');b.box(15.2,.28,17.87,.14,.14,.04,'#ffd97c');obj('trunk','玲奈的皮箱',15.2,17.6,.9,[15,18]);block[17][15]=0;
  // 四號房
  b.box(23,.75,19.3,.36,.18,.28,'#b48be0');b.cyl(23,.93,19.3,.05,.12,'#ffe0a0',{seg:8,o:.01});obj('musicbox','音樂盒',23,19.3,1.3,[22,19]);
  for(let i=0;i<5;i++){b.cyl(22.5+(i%2)*.3,0,16.2+i*.07,.05,.16+.05*(i%3),'#f7efe2',{seg:7,o:.012})}
  // 大廳：中央瞭望柱
  b.cyl(18,0,11.5,.95,.3,'#3c4a6c',{seg:7});b.cyl(18,.3,11.5,.62,2.9,'#6b7b9c',{seg:7});b.cyl(18,2.4,11.5,1.0,.55,'#3c4a6c',{seg:7});b.cyl(18,2.95,11.5,1.12,.1,'#26304a',{seg:7});B(17,19,11,12);
  obj('pillar','七面螢幕的柱子',18,12.1,2.2,[18,13]);
  const bench=(x,z)=>{b.box(x,.38,z,1.9,.1,.5,'#b77a50');b.box(x-.75,0,z,.1,.38,.42,'#3c4a6c');b.box(x+.75,0,z,.1,.38,.42,'#3c4a6c')};bench(8.5,9.5);bench(26.5,9.5);B(8,9,9,9);B(26,27,9,9);
  b.box(17.5,1.05,8.55,1.9,1.1,.07,'#8a5a3a');b.box(17.5,1.12,8.6,1.74,.96,.03,'#d9c3a0',{o:0});[['#fff',-.5,.3],['#ffe9a8',0,.1],['#f7c6cc',.5,.25],['#fff',.45,-.2],['#cfe6ff',-.45,-.18]].forEach(([c,x,y])=>b.box(17.5+x,1.45+y,8.63,.36,.3,.02,c,{o:.008}));obj('board','公布欄',17.5,8.6,2.3,[17,9]);
  b.box(34.5,0,9.15,1,1.9,.7,'#c8434c');b.box(34.4,.75,9.51,.62,.95,.03,'#d9f3ff',{o:.012});for(let i=0;i<9;i++)b.box(34.2+(i%3)*.2,.82+Math.floor(i/3)*.3,9.53,.11,.19,.02,['#ffd84d','#6fd0a0','#ff8f6a'][(i+Math.floor(i/3))%3],{o:0});b.box(34.4,.3,9.52,.6,.18,.03,'#26304a',{o:0});B(34,35,9,9);obj('vending','自動販賣機',34.5,9.4,2.0,[34,10]);
  obj('gate','出口大門',.3,11.5,2.5,[1,11]);
  b.box(.6,1.5,8.9,.2,.3,.1,'#59627e');
  for(const x of [6.6,12.5,24.5]){b.cyl(x,0,14.55,.22,.4,'#8d5b46',{r2:.28,seg:10});b.sph(x,.66,14.55,.32,'#4c8a62',{s:[1,1.1,1],seg:8});b.sph(x+.14,.86,14.5,.2,'#5fa374',{seg:8})}
  // 圖書室
  const bk=['#c9525a','#4d86b8','#e0b04c','#5a9a72','#8763b8','#e8e0d0','#d97b4a','#3d4f78'];let sd=3;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
  const shelf=(x,z,w,ry=0)=>{const h=2.15,q=(a,c,d)=>ry?[x+d,c,z+a]:[x+a,c,z+d],bb=(a,y,d,ww,hh,dd,c,o)=>{const p=q(a,y,d);b.box(p[0],p[1],p[2],ry?dd:ww,hh,ry?ww:dd,c,o)};bb(0,0,-.16*(ry||1),w,h,.1,'#5a3a28');bb(-w/2+.04,0,0,.08,h,.42,'#7a4f34');bb(w/2-.04,0,0,.08,h,.42,'#7a4f34');for(let i=0;i<5;i++){bb(0,i*.52,0,w,.06,.42,'#7a4f34',{o:.012});if(i<4){let a=-w/2+.12;while(a<w/2-.16){const bw=.07+R()*.07,bh=.28+R()*.14;if(R()>.1)bb(a+bw/2,i*.52+.06,.03*(ry||1),bw,bh,.28,bk[Math.floor(R()*8)],{o:.008});a+=bw+.012}}}};
  shelf(11,1.0,1.9);shelf(13,1.0,1.9);shelf(15,1.0,1.9);B(10,15,1,1);shelf(17.1,3,2.8,-1);B(17,17,2,4);
  b.box(14,.0,4.2,.2,.68,.2,'#5a3a28');b.box(14,.68,4.2,2.2,.1,1.1,'#a06a42');B(13,15,4,4);b.box(13.6,.78,4.2,.42,.05,.32,'#fff8e8',{r:[0,.2,0],o:.012});b.cyl(14.8,.78,4.0,.1,.05,'#3d6b5a');b.cyl(14.8,.8,4.0,.02,.36,'#c8a24e',{seg:6,o:.01});b.cyl(14.8,1.12,4.0,.2,.16,'#58a27e',{r2:.08});
  const chair=(x,z,c='#7a4f34',r=0)=>{b.box(x,.34,z,.44,.08,.44,c);b.box(x+Math.sin(r)*.2,.42,z+Math.cos(r)*.2,Math.abs(Math.cos(r))*.44+.05,.5,Math.abs(Math.sin(r))*.44+.05,c);for(const [i,j] of [[-1,-1],[1,-1],[-1,1],[1,1]])b.box(x+i*.17,0,z+j*.17,.06,.34,.06,c,{o:.01})};chair(13.4,5.2);chair(14.7,5.2);B(13,13,5,5);B(15,15,5,5);
  obj('books','缺了順序的書架',13,1.2,2.3,[13,2]);
  b.box(10.1,0,5.8,.7,1.35,1.1,'#66758f');for(let i=0;i<3;i++){b.box(10.47,.1+i*.42,5.8,.03,.34,.96,'#8596b3',{o:.012});b.box(10.5,.26+i*.42,5.8,.03,.05,.2,'#e6ebf2',{o:0})}B(10,10,5,6);obj('archive','上鎖的檔案櫃',10.2,5.8,1.7,[11,6]);
  // 醫務室
  for(const x of [19.6,24.8]){b.box(x,.0,3.2,.06,.5,1.7,'#a9bfc4');b.box(x,.4,3.2,.92,.14,2.1,'#ffffff');b.box(x,.54,3.55,.94,.08,1.4,'#9fd6cf');b.box(x,.54,2.45,.6,.13,.36,'#f4f8f8');b.box(x,0,2.13,.94,1.0,.06,'#cfdfe0')}B(19,20,2,4);B(25,25,2,4);block[2][24]=0;
  for(let i=0;i<9;i++)b.box(21.1+(i%2)*.05,.12,2.0+i*.28,.05,1.85,.27,i%2?'#d6efe9':'#e9f8f4',{o:.01});b.box(21.12,1.97,3.1,.06,.05,2.6,'#8fa9ad',{o:.01});B(21,21,2,4);
  b.box(22.9,0,1.05,1.4,1.95,.55,'#f4f8f8');b.box(22.9,.9,1.34,1.24,.95,.03,'#bfe6f2',{o:.012});for(let i=0;i<8;i++)b.cyl(22.42+(i%4)*.32,.98+Math.floor(i/4)*.46,1.36,.075,.22,['#e8627c','#5fa8e8','#f2c14a','#7cc48a'][(i*3)%4],{seg:8,o:.01});B(22,23,1,1);obj('medcab','三環鎖藥櫃',22.9,1.3,2.2,[23,2]);
  b.box(19.6,.72,4.36,.4,.5,.04,'#c89a62',{r:[-.25,0,0]});b.box(19.6,.76,4.38,.33,.4,.03,'#ffffff',{r:[-.25,0,0],o:0});obj('chart','床尾的病歷板',19.6,4.4,1.4,[20,5]);
  b.box(25.9,0,6.2,.8,.72,1.2,'#dfeaea');B(26,26,6,6);b.box(25.9,.72,6.1,.12,.1,.4,'#7a4fc4');b.box(25.9,.76,5.88,.13,.08,.06,'#d6a8ff',{o:.01});obj('uvlamp','桌上的手電筒',25.9,6.1,1.2,[25,6]);
  // 告解室
  b.box(32,0,1.4,2.4,.25,1.1,'#574c80');b.box(32,.25,1.2,1.5,.75,.55,'#efe6da');b.box(32,1.0,1.2,1.6,.08,.6,'#c9a55a');for(const x of [-.6,-.35,.35,.6]){b.cyl(32+x,1.08,1.2,.04,.2+Math.abs(x)*.2,'#fff6e2',{seg:7,o:.01});b.sph(32+x,1.36+Math.abs(x)*.2,1.2,.045,'#ffc24d',{s:[1,1.6,1],o:0,seg:6})}B(31,33,1,1);
  for(const z of [4,5.4])for(const x of [29.4]){b.box(x,.36,z,2.2,.08,.45,'#6d4632');b.box(x,.4,z+.24,2.2,.5,.07,'#7d5339');b.box(x-1,0,z,.08,.6,.5,'#5a3828');b.box(x+1,0,z,.08,.6,.5,'#5a3828')}B(28,30,4,4);B(28,30,5,5);
  b.box(34.95,0,3.3,1.0,2.1,3.0,'#5a3828');b.box(34.95,2.1,3.3,1.12,.18,3.12,'#7d5339');b.box(34.42,.1,2.5,.05,1.8,1.05,'#8a2f42',{o:.01});b.box(34.42,.1,4.1,.05,1.8,1.05,'#8a2f42',{o:.01});b.box(34.42,1.0,3.3,.06,.5,.36,'#e8bd72',{o:.01});B(34,35,2,5);obj('confess','告解亭',34.4,3.3,2.4,[33,3]);
  // 食堂
  const table=(x,z)=>{b.box(x,.66,z,2.4,.1,.95,'#e9d3a8');b.box(x-.9,0,z,.12,.66,.6,'#59627e');b.box(x+.9,0,z,.12,.66,.6,'#59627e');for(const s of [-1,1]){b.box(x,.36,z+s*.85,2.2,.08,.34,'#d97b4a');b.box(x-.8,0,z+s*.85,.08,.36,.26,'#59627e');b.box(x+.8,0,z+s*.85,.08,.36,.26,'#59627e')}};
  table(27.5,18.4);table(27.5,21.0);B(26,28,18,18);B(26,28,21,21);[[27,18.3],[28,21.0]].forEach(([x,z])=>{b.box(x,.76,z,.55,.03,.38,'#8fb6e6',{o:.01});b.cyl(x-.1,.79,z,.1,.07,'#fff',{seg:10,o:.01});b.cyl(x+.14,.79,z+.02,.05,.13,'#ff9d6a',{seg:8,o:.01})});
  b.box(34.9,0,19.4,.9,.9,4.6,'#e6ebf2');b.box(34.9,.9,19.4,1.0,.08,4.7,'#b9c6d3');B(34,35,17,21);b.box(35.0,.98,18.0,.6,.06,.6,'#2a3149');b.cyl(35,1.04,18,.24,.3,'#d9525a');b.cyl(35,1.34,18,.25,.04,'#b9434a');b.sph(35,1.42,18,.05,'#2a3149',{o:0});obj('pot','爐台上的湯鍋',35,18,1.9,[33,18]);
  b.box(35,.98,20.2,.5,.5,.5,'#cfd8e2');b.box(34.74,1.04,20.2,.02,.36,.4,'#26304a',{o:0});
  b.box(33.4,1.15,15.55,1.4,.9,.05,'#2c4a42');b.box(33.4,1.12,15.55,1.5,.05,.09,'#a06a42');for(let i=0;i<4;i++)b.box(33.2+(i%2)*.1,1.82-i*.17,15.6,.7-(i%3)*.12,.04,.01,'#e9f3ea',{o:0});obj('menu','今日菜單',33.4,15.6,2.4,[33,16]);
  // 洗衣房
  for(let i=0;i<4;i++){const x=37.6+i*1.05;b.box(x,0,9.1,.96,1.0,.8,'#f0f4f8');b.cyl(x,.52,9.51,.3,.05,'#59708f',{r:[PI/2,0,0]});b.cyl(x,.52,9.54,.23,.04,['#8fd0ec','#8fd0ec','#ffb0a0','#8fd0ec'][i],{r:[PI/2,0,0],o:0});b.box(x+.2,.88,9.51,.34,.07,.02,'#f07a2c',{o:0})}B(37,41,9,9);obj('washer','還在轉的洗衣機',39.7,9.4,1.5,[40,10]);
  b.cyl(43,0,11.6,.72,1.9,'#c8623c',{seg:18});b.sph(43,1.9,11.6,.72,'#c8623c',{s:[1,.55,1]});b.cyl(43,2.2,11.6,.14,.9,'#8a93a8',{seg:10});b.cyl(43,.45,11.6,.75,.08,'#8a93a8',{seg:18});b.cyl(43,1.4,11.6,.75,.08,'#8a93a8',{seg:18});
  for(let i=0;i<3;i++){const z=11.05+i*.55;b.cyl(42.2,.95,z,.16,.06,['#e5484d','#3b82f6','#f4b73a'][i],{r:[0,0,PI/2],seg:12});b.cyl(42.32,.95,z,.04,.3,'#8a93a8',{r:[0,0,PI/2],seg:6,o:.01})}
  b.cyl(42.24,1.55,11.6,.2,.05,'#fffaf0',{r:[0,0,PI/2]});b.box(42.2,1.55,11.6,.02,.16,.03,'#e5484d',{o:0});B(42,43,11,12);obj('valves','鍋爐的三個閥門',42.3,11.6,2.4,[41,12]);
  for(const [x,z,l] of [[41,9.0,5]]){b.cyl(x-1,2.42,8.75,.09,l,'#b7694a',{r:[0,0,PI/2],seg:8})}b.box(38,0,13.9,1.2,.55,.7,'#d9c3a0');b.sph(38,.6,13.9,.42,'#ffffff',{s:[1.2,.55,.8],seg:9});b.sph(37.8,.72,13.8,.26,'#8fb6e6',{s:[1.2,.6,1],seg:8});B(37,38,14,14);obj('basket','洗衣籃',38,13.9,1.2,[39,13]);
  obj('vent','牆角的通風口',43.4,13.6,.9,[42,14]);b.box(43.46,.2,13.6,.06,.6,.8,'#59627e');for(let i=0;i<4;i++)b.box(43.42,.27+i*.13,13.6,.04,.05,.68,'#a9b4c8',{o:0});
  // 監控室
  b.box(4.5,0,1.35,5.4,.72,.8,'#46537a');b.box(4.5,.72,1.4,5.5,.07,.9,'#6b7bab');B(2,7,1,1);for(let i=0;i<5;i++){b.box(2.5+i,1.02,.95,.9,.62,.1,'#1c2440');b.box(2.5+i,1.74,.85,.9,.62,.1,'#1c2440')}for(let i=0;i<14;i++)b.box(2.2+i*.35,.8,1.55,.2,.03,.12,['#ff8f6a','#7ff0c0','#ffd84d','#dfe6f2'][i%4],{o:0});
  obj('monitor','監視器主控台',4.5,1.5,2.5,[5,2]);b.box(1.05,.6,4.4,.3,1.3,1.1,'#8a93a8');b.box(1.22,.7,4.4,.03,1.1,.92,'#5b6480',{o:.01});for(let i=0;i<9;i++)b.box(1.25,.82+Math.floor(i/3)*.32,4.12+(i%3)*.28,.04,.16,.14,i%2?'#ffd84d':'#2a3149',{o:0});obj('breaker','配電盤',1.2,4.4,2.2,[2,4]);chair(5,2.7,'#3c4a6c');
  b.box(8.05,0,6.2,.7,.8,.9,'#39456a');b.cyl(7.68,.44,6.2,.16,.05,'#e8bd62',{r:[0,0,PI/2]});B(8,8,6,6);obj('desk','典獄長的抽屜',8,6.2,1.3,[7,6]);
  const st=b.mesh();grp(0).add(st);
  // 發光面：窗、螢幕、彩窗
  const plane=(w,h,x,y,z,ry,draw,pw=128,ph=128)=>{const c=document.createElement('canvas');c.width=pw;c.height=ph;draw(c.getContext('2d'),pw,ph);const t=new THREE.CanvasTexture(c);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:true}));m.position.set(x,y,z);m.rotation.y=ry;return m};
  const win=(c,w,h)=>{const a=c.createLinearGradient(0,0,0,h);a.addColorStop(0,'#5a7fc8');a.addColorStop(1,'#d5ebff');c.fillStyle=a;c.fillRect(0,0,w,h);c.fillStyle='#fff';for(let i=0;i<26;i++){c.globalAlpha=.5+.5*R();c.beginPath();c.arc(R()*w,R()*h,1.5+R()*2.4,0,7);c.fill()}c.globalAlpha=1;c.fillStyle='#1f2944';c.fillRect(0,0,w,6);c.fillRect(0,h-6,w,6);c.fillRect(0,0,6,h);c.fillRect(w-6,0,6,h);for(let i=1;i<4;i++)c.fillRect(w*i/4-3,0,6,h)};
  const att=(m,x,z)=>{let bw=null;for(const w of walls)if(Math.abs(w.x-x)<=w.hw+.02&&Math.abs(w.z-z)<=w.hd+.02)bw=w;if(bw){m.position.x-=bw.x;m.position.z-=bw.z;bw.m.add(m)}else grp(gk(z)).add(m)};
  WINS.forEach(([x,z])=>att(plane(1.1,.75,x,1.85,z+.535,0,win),Math.round(x),z));
  att(plane(1.7,1.5,30,1.6,.535,0,(c,w,h)=>{const q=['#e8627c','#f2b64a','#5fb6e8','#9a7cf0','#6fd0a0'];c.beginPath();c.moveTo(0,h);c.lineTo(0,h*.4);c.quadraticCurveTo(w*.1,0,w/2,0);c.quadraticCurveTo(w*.9,0,w,h*.4);c.lineTo(w,h);c.clip();for(let i=0;i<40;i++){c.fillStyle=q[i%5];c.globalAlpha=.75+.25*R();c.beginPath();c.moveTo(w/2,h*.45);const a=i/40*PI*2;c.arc(w/2,h*.45,w,a,a+PI*2/40);c.fill()}c.globalAlpha=1;c.fillStyle='#fff6da';c.beginPath();c.arc(w/2,h*.45,w*.13,0,7);c.fill();c.strokeStyle='#1f1a36';c.lineWidth=4;for(let i=0;i<10;i++){const a=i/10*PI*2;c.beginPath();c.moveTo(w/2,h*.45);c.lineTo(w/2+Math.cos(a)*w,h*.45+Math.sin(a)*w);c.stroke()}for(const r of [.13,.3])c.beginPath(),c.arc(w/2,h*.45,w*r,0,7),c.stroke()}),30,0);
  // 柱子上的眼睛螢幕
  eye={c:document.createElement('canvas')};eye.c.width=256;eye.c.height=128;eye.t=new THREE.CanvasTexture(eye.c);for(let i=0;i<7;i++){const a=PI*2*(i+.5)/7,m=new THREE.Mesh(new THREE.PlaneGeometry(.74,.42),new THREE.MeshBasicMaterial({map:eye.t}));m.position.set(18+Math.sin(a)*.945,2.68,11.5+Math.cos(a)*.945);m.rotation.y=a;grp(0).add(m)}
  mon={c:document.createElement('canvas'),on:false};mon.c.width=512;mon.c.height=160;mon.t=new THREE.CanvasTexture(mon.c);for(let r=0;r<2;r++){const m=new THREE.Mesh(new THREE.PlaneGeometry(4.82,.52),new THREE.MeshBasicMaterial({map:mon.t}));m.position.set(4.5,1.33+r*.72,1.015-r*.1);grp(0).add(m)}drawMon(false);
  // 燈與光束
  const lamp=(x,z,col,a,r)=>F[floorOf(z)].lit(x,z,r,col,a);World2.lights(lamp);
  World2.props({Bld,B,obj,chair:(x,z,c)=>0,shelf:(bb,x,z,w,ry)=>{const o=b;b=bb;shelf(x,z,w,ry||0);b=o},plane,add:(k,m)=>grp(k).add(m),THREE,block});
  lamp(3,17.6,'255,214,150',.34,3.2);lamp(9,17.6,'255,214,150',.34,3.2);lamp(15,17.6,'255,214,150',.34,3.2);lamp(21,17.6,'200,150,255',.36,3.2);
  for(const x of [4,11,25,32])lamp(x,11.5,'255,238,200',.32,4);lamp(18,11.5,'255,120,90',.34,4);lamp(14,4,'255,205,120',.45,4);lamp(22.5,4,'255,255,255',.4,4);lamp(32,2.6,'255,190,90',.55,3.6);lamp(29,20,'255,220,150',.4,4.4);lamp(41.5,11.6,'255,140,70',.5,3.2);lamp(4.5,2.6,'110,220,255',.42,3.6);
  // 光束：同一扇窗切成幾片薄光，左右羽化、往地面淡出；牆降下時一起消失
  const sc=document.createElement('canvas');sc.width=64;sc.height=64;const sg=sc.getContext('2d'),im=sg.createImageData(64,64);for(let y=0;y<64;y++)for(let x=0;x<64;x++){const u=x/63,v=y/63,e=Math.min(1,Math.min(u,1-u)/.22),f=e*e*(3-2*e)*(1-.92*v)*Math.min(1,v/.04+.3);im.data.set([214,230,255,255*f],(y*64+x)*4)}sg.putImageData(im,0,0);const st2=new THREE.CanvasTexture(sc);
  for(const [x,z,k] of WINS){const P=[],U=[],I=[],n=6;for(let i=0;i<n;i++){const y=WY0+(WY1-WY0)*i/(n-1),o=P.length/3,z0=z+.56;P.push(x-WHW,y,z0,x+WHW,y,z0,x+WHW+k*y,.02,z0+LZ*y,x-WHW+k*y,.02,z0+LZ*y);U.push(0,1,1,1,1,0,0,0);I.push(o,o+1,o+2,o,o+2,o+3)}
    const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(P,3));q.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));q.setIndex(I);
    const m=new THREE.Mesh(q,new THREE.MeshBasicMaterial({map:st2,transparent:true,opacity:.05,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));grp(gk(z)).add(m);const w=walls.find(w=>Math.abs(w.x-x)<=w.hw+.02&&Math.abs(w.z-z)<=w.hd+.02);if(w)(w.beam=w.beam||[]).push(m)}
}
let eye,mon;
function drawEye(t,mood){const c=eye.c.getContext('2d');c.fillStyle='#180f22';c.fillRect(0,0,256,128);const col=mood>2?'#ff3d4f':'#ff9a5a';c.strokeStyle=col;c.lineWidth=7;const o=(t%5.3)<.14?.08:1;c.beginPath();c.moveTo(34,64);c.quadraticCurveTo(128,64-62*o,222,64);c.quadraticCurveTo(128,64+62*o,34,64);c.stroke();if(o>.5){c.fillStyle=col;c.beginPath();c.arc(128+Math.sin(t*.6)*26,64,19,0,7);c.fill();c.fillStyle='#180f22';c.beginPath();c.arc(128+Math.sin(t*.6)*26,64,8,0,7);c.fill()}c.fillStyle='rgba(0,0,0,.22)';for(let y=(t*20)%6;y<128;y+=6)c.fillRect(0,y,256,2);eye.t.needsUpdate=true}
function drawMon(on){mon.on=on;const c=mon.c.getContext('2d');for(let i=0;i<5;i++){const x=i*102.4;c.fillStyle=on?['#2c6e86','#35608f','#2f7f78','#4a5c96','#2c6e86'][i]:'#0d1428';c.fillRect(x+3,6,96,148);if(on){c.fillStyle='rgba(190,245,255,.85)';c.fillRect(x+12,18,30,5);c.strokeStyle='rgba(190,245,255,.6)';c.lineWidth=3;c.strokeRect(x+18+i*2,50,56,60);c.beginPath();c.moveTo(x+6,140);c.lineTo(x+40,100);c.lineTo(x+94,130);c.stroke()}else{c.fillStyle='#ff5a4f';c.fillRect(x+80,138,8,6)}}mon.t.needsUpdate=true}
/* ===== 建立 ===== */
let motes;
function init(scene){scn=scene;scene.background=new THREE.Color('#121a30');scene.fog=new THREE.Fog('#121a30',20,42);
  for(const k of [0,1,2,'slope','festival','school'])scene.add(grp(k));
  buildWalls(scene);buildDoors(scene);const F=[0,1,2,3].map(f=>floorTex(f));props(scene,F);
  F.forEach((f,i)=>{const t=new THREE.CanvasTexture(f.cv);t.anisotropy=8;const h=f.cv.height/40,z0=i*FH+(i===3?3:0);const fl=new THREE.Mesh(new THREE.PlaneGeometry(i===3?13:W,h),new THREE.MeshBasicMaterial({map:t}));if(i===3){t.repeat.set(13/W,1);t.offset.set(32/W,0)}fl.rotation.x=-PI/2;fl.position.set(i===3?38:W/2-.5,0,z0+h/2-.5);grp(i===3?'school':i).add(fl)});
  const n=260,p=new Float32Array(n*3);for(let i=0;i<n;i++){p[i*3]=Math.random()*W;p[i*3+1]=Math.random()*3;p[i*3+2]=Math.random()*24}const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.BufferAttribute(p,3));motes=new THREE.Points(q,new THREE.PointsMaterial({color:0xfff2d8,size:.035,transparent:true,opacity:.55,depthWrite:false}));scene.add(motes);
  for(const k in OBJ)OBJ[k].done=false}
let cur=0;const setFloor=z=>{const f=floorOf(z);let k=f;if(f===3)k=Object.keys(World2.floor3).reduce((a,b)=>Math.abs(World2.floor3[a][0]-setFloor.x)<Math.abs(World2.floor3[b][0]-setFloor.x)?a:b);if(k===cur)return;cur=k;for(const i in FG)FG[i].visible=String(k)===i;const q=World2.SKY[k];scn.background.set(q[0]);scn.fog.color.set(q[0]);scn.fog.near=q[1];scn.fog.far=q[2];motes.position.z=typeof k==='number'?k*FH:FH*3;motes.visible=k!=='festival'};let scn;
let et=0;
function tick(dt,t,px,pz,cam,mood){tickDoors(dt);const dx=cam.x-px,dz=cam.z-pz,l=Math.hypot(dx,dz)||1,ux=dx/l,uz=dz/l;
  const cf=floorOf(pz);setFloor.x=px;setFloor(pz);for(const w of walls){if(floorOf(w.z)!==cf)continue;const ex=w.x-px,ez=w.z-pz,ext=w.hw*Math.abs(ux)+w.hd*Math.abs(uz),d=ex*ux+ez*uz,side=Math.abs(-ex*uz+ez*ux)-(w.hw*Math.abs(uz)+w.hd*Math.abs(ux));const low=d+ext>.75&&d-ext<11&&side<9&&(d>.55);const tg=low?.13:1;w.s+=(tg-w.s)*Math.min(1,dt*9);w.m.scale.y=w.s;if(w.beam)for(const b of w.beam){b.material.opacity=.05*Math.max(0,(w.s-.4)/.6);b.visible=w.s>.42}}
  if(barM)barM.position.y=0;
  et+=dt;if(et>.08){et=0;drawEye(t,mood)}
  const a=motes.geometry.attributes.position;for(let i=0;i<a.count;i++){let y=a.getY(i)-dt*.05;if(y<0)y=3;a.setY(i,y);a.setX(i,a.getX(i)+Math.sin(t*.4+i)*dt*.04)}a.needsUpdate=true}
return{floorOf,get cur(){return cur},W,H,ROOMS,DOORS,OBJ,walk,roomAt,path,los,init,tick,drawMon,cat,Bld,doorAt,g}
})();
