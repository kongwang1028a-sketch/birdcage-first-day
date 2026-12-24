/* ============================================================
   cg.js  結局 CG：獨立的小場景，手繪背景分層＋專用姿勢的 3D 角色
   CG.has(k) / CG.start(k) / CG.step(dt) / CG.draw(ren,w,h) / CG.stop()
   ============================================================ */
const CG=(()=>{
const V=(x,y,z)=>new THREE.Vector3(x,y,z),PI=Math.PI,Q=()=>new THREE.Quaternion();
const cvs=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const tex=c=>{const t=new THREE.CanvasTexture(c);t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;return t};
const rng=s=>()=>((s=(s*16807)%2147483647)-1)/2147483646;
const basis=(d,n)=>{const f=d.clone().normalize(),p=n.clone().addScaledVector(f,-n.dot(f)).normalize(),m=new THREE.Matrix4().makeBasis(f,p,f.clone().cross(p));return Q().setFromRotationMatrix(m)};
/* 手臂：肩→手腕的兩節 IK。to 手腕位置、pole 手肘方向、dir 指尖方向、palm 掌心方向（世界座標） */
function arm(c,s,{to,pole,dir,palm}){const B=c.B,sg=s==='L'?1:-1,U=B['ua'+s],F=B['la'+s],H=B['ha'+s];c.g.updateMatrixWorld(true);
  const rest=basis(V(.2*sg,-.98,0),V(-sg,0,0)).invert(),a=U.getWorldPosition(V(0,0,0)),k=c.g.scale.x,l1=F.position.length()*k,l2=H.position.length()*k,t=to.clone().sub(a),L=Math.min(t.length(),(l1+l2)*.995),d=t.normalize(),x=(l1*l1-l2*l2+L*L)/(2*L),y=Math.sqrt(Math.max(0,l1*l1-x*x)),p=pole.clone().addScaledVector(d,-pole.dot(d)).normalize(),e=a.clone().addScaledVector(d,x).addScaledVector(p,y),w=a.clone().addScaledVector(d,L);
  const put=(b,q)=>{const P=b.parent.getWorldQuaternion(Q());b.quaternion.copy(P.invert().multiply(q));b.updateMatrixWorld(true)};
  put(U,basis(e.clone().sub(a),p.clone().negate().add(palm.clone().multiplyScalar(.3))).multiply(rest));put(F,basis(w.clone().sub(e),palm).multiply(rest));put(H,basis(dir,palm).multiply(rest))}

/* ----- 背景（E3：櫻花坡道、雪、遠處的鳥籠） ----- */
const SKY={dusk:[[0,'#4f6fc4'],[.3,'#7f98dd'],[.47,'#b4b4e6'],[.6,'#f0c3d4'],[.7,'#ffdcc9'],[.76,'#b3a6cc'],[1,'#a99fca']],day:[[0,'#2f7fdc'],[.3,'#4a97ec'],[.42,'#7dbdf6'],[.52,'#bfe2fb'],[.62,'#eaf6ff'],[1,'#cfd8e8']],morn:[[0,'#4b8fe0'],[.3,'#69abee'],[.43,'#a9d3f6'],[.53,'#fff0cf'],[.62,'#ffdcae'],[1,'#d8cbd8']],grey:[[0,'#66728f'],[.32,'#7f8ba8'],[.5,'#b4bacb'],[.62,'#d5d3dc'],[1,'#a9a6b6']],pale:[[0,'#8fb9ea'],[.32,'#a4c9f3'],[.46,'#cfe2f8'],[.58,'#fdf0ec'],[1,'#d8d4e6']]};
function paintSky(g,w,h,stops=SKY.dusk,sun=1){const a=g.createLinearGradient(0,0,0,h);stops.forEach(q=>a.addColorStop(...q));g.fillStyle=a;g.fillRect(0,0,w,h);
  const r=rng(7);for(let i=0;i<26;i++){const x=r()*w,y=h*(.1+r()*.36),k=60+r()*150;for(let j=0;j<9;j++){const q=g.createRadialGradient(x+(j-4)*k*.4,y+(r()-.5)*k*.3,0,x+(j-4)*k*.4,y,k*.62);q.addColorStop(0,'rgba(255,240,248,.1)');q.addColorStop(1,'rgba(255,248,250,0)');g.fillStyle=q;g.fillRect(x-k*3,y-k*1.4,k*6,k*2.8)}}
  const s=g.createRadialGradient(w*.5,h*.45,0,w*.5,h*.45,w*.25);s.addColorStop(0,'rgba(255,252,236,1)');s.addColorStop(.13,'rgba(255,240,216,.8)');s.addColorStop(.45,'rgba(255,220,204,.4)');s.addColorStop(1,'rgba(255,220,220,0)');g.globalAlpha=sun;g.fillStyle=s;g.fillRect(0,0,w,h);g.globalAlpha=1}
const lerp=(a,b,t)=>a+(b-a)*t;
const petalDab=(g,x,y,s,a)=>{g.beginPath();g.ellipse(x,y,s,s*.68,a,0,7);g.fill()};
/* 一團櫻花：由暗到亮三層，亮面朝太陽 */
function puff(g,r,x,y,R,sx,sy,cols=['#d98fb4','#f1b0ca','#ffd0df','#fff0f4']){cols.forEach((c,k)=>{g.fillStyle=c;const n=[60,70,64,34][k]*(R/60);for(let i=0;i<n;i++){const a=r()*7,d=Math.sqrt(r())*R*(1-.13*k),px=x+Math.cos(a)*d*1.25+sx*k*R*.1,py=y+Math.sin(a)*d*.8+sy*k*R*.12;petalDab(g,px,py,R*(.06+r()*.07),r()*3)}})}
function paintFar(g,w,h,top='cage'){const r=rng(21),hz=h*.62;
  // 遠山
  for(const [y,c,k] of [[.565,'#b9bfe2',1],[.59,'#c9bfdd',2]]){g.fillStyle=c;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=8)g.lineTo(x,h*y-Math.sin(x*.006*k+k)*34-Math.sin(x*.017+k*3)*13);g.lineTo(w,h);g.fill()}
  // 鳥籠：山丘上的剪影
  const cx=w*.5,by=hz-262,cw=84,ch=182;
  g.fillStyle='#a9a4d2';g.beginPath();g.moveTo(cx-900,hz+30);g.bezierCurveTo(cx-420,hz-30,cx-300,by+30,cx-110,by+18);g.lineTo(cx+110,by+18);g.bezierCurveTo(cx+300,by+30,cx+420,hz-30,cx+900,hz+30);g.fill();
  for(let i=0;i<26;i++){const s=i%2?1:-1,t=r(),x=cx+s*(130+t*430),y=by+40+t*t*250+r()*30;puff(g,r,x,y,26+r()*26,-s,-.3,['#c592bd','#dba9cb','#edc3d8','#fbdfe8'])}
  g.strokeStyle='#efe3f0';g.lineCap='round';for(let i=0;i<40;i++){const t=i/40,y=by+24+t*(hz+20-by);g.lineWidth=7+t*24;g.beginPath();g.moveTo(cx+Math.sin(t*7)*(26+t*50)*(1-t),y);g.lineTo(cx+Math.sin((t+.025)*7)*(26+t*50)*(1-t),y+8);g.stroke()}
  if(top==='school'){ // 學校與鐘塔
   const box=(x,y,W,H,c)=>{g.fillStyle=c;g.fillRect(x,y,W,H)};box(cx-330,by-70,660,110,'#f3ecea');box(cx-330,by-82,660,14,'#b9707a');g.fillStyle='#8fa9d2';for(let i=0;i<20;i++)for(let j=0;j<2;j++){const x=cx-318+i*33;if(Math.abs(x+10-cx)>56)g.fillRect(x,by-56+j*42,21,26)}
   box(cx-50,by-190,100,230,'#fbf6f2');g.fillStyle='#b9707a';g.beginPath();g.moveTo(cx-64,by-188);g.lineTo(cx,by-268);g.lineTo(cx+64,by-188);g.fill();g.fillStyle='#fffdf6';g.strokeStyle='#5a5676';g.lineWidth=5;g.beginPath();g.arc(cx,by-138,29,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(cx,by-138);g.lineTo(cx,by-159);g.moveTo(cx,by-138);g.lineTo(cx+15,by-130);g.stroke();box(cx-20,by-6,40,46,'#8a6a86');
  }else if(top==='gate'){ // 關上的大門與高牆
   g.fillStyle='#8d8fa6';g.fillRect(cx-1000,by-70,2000,160);g.fillStyle='#74768f';g.fillRect(cx-1000,by-84,2000,18);for(let i=-10;i<=10;i++){g.fillStyle='rgba(60,60,90,.16)';g.fillRect(cx+i*96,by-66,4,150)}
   g.fillStyle='#5b5d77';g.fillRect(cx-150,by-190,300,280);g.fillStyle='#3a3c54';g.beginPath();g.moveTo(cx-108,by+92);g.lineTo(cx-108,by-70);g.arc(cx,by-70,108,PI,0);g.lineTo(cx+108,by+92);g.fill();g.strokeStyle='#777a96';g.lineWidth=6;for(let i=-4;i<=4;i++){g.beginPath();g.moveTo(cx+i*24,by+90);g.lineTo(cx+i*24,by-70-Math.sqrt(Math.max(0,108*108-(i*24)**2)));g.stroke()}g.lineWidth=9;for(const q of [-60,20]){g.beginPath();g.moveTo(cx-106,by+q);g.lineTo(cx+106,by+q);g.stroke()}g.strokeStyle='#23243a';g.lineWidth=5;g.beginPath();g.moveTo(cx,by+90);g.lineTo(cx,by-176);g.stroke();
  }else if(top!=='none'){
  g.strokeStyle=g.fillStyle='#7d74b4';g.fillRect(cx-cw-20,by-10,cw*2+40,44);g.lineWidth=5;for(let i=-4;i<=4;i++){const x=cx+i*cw/4;g.beginPath();g.moveTo(x,by);g.lineTo(x,by-ch*.52);g.quadraticCurveTo(x,by-ch*.92,cx,by-ch);g.stroke()}g.lineWidth=7;for(const q of [.04,.5]){g.beginPath();g.ellipse(cx,by-ch*q,cw,9,0,0,7);g.stroke()}g.beginPath();g.arc(cx,by-ch-14,11,0,7);g.lineWidth=5;g.stroke();
  // 開著的門
  g.fillStyle='#fff3da';g.beginPath();g.moveTo(cx-15,by+2);g.lineTo(cx-15,by-38);g.arc(cx,by-38,15,PI,0);g.lineTo(cx+15,by+2);g.fill();
  }
  // 坡道
  const gr=g.createLinearGradient(0,hz-10,0,h);gr.addColorStop(0,'#fbe8e8');gr.addColorStop(.35,'#d9cde2');gr.addColorStop(1,'#a99fca');g.fillStyle='#cfe0cf';g.beginPath();g.moveTo(0,hz+24);g.quadraticCurveTo(w*.5,hz-30,w,hz+24);g.lineTo(w,h);g.lineTo(0,h);g.fill();
  g.fillStyle=gr;g.beginPath();g.moveTo(cx-22,hz+4);g.lineTo(cx+22,hz+4);g.quadraticCurveTo(cx+280,h*.8,cx+770,h);g.lineTo(cx-770,h);g.quadraticCurveTo(cx-280,h*.8,cx-22,hz+4);g.fill();
  g.strokeStyle='rgba(255,255,255,.35)';for(let i=0;i<11;i++){const t=(i/11)**1.8,y=hz+14+(h-hz-14)*t;g.lineWidth=1+t*5;g.beginPath();g.moveTo(cx-22-700*t,y);g.quadraticCurveTo(cx,y+8*t,cx+22+700*t,y);g.stroke()}
  // 遠處兩排樹
  for(let i=0;i<13;i++){const t=(i/12)**1.4,y=hz+10+t*70;for(const s of [-1,1]){const x=cx+s*(80+t*w*.47),R=34+t*80;g.strokeStyle='#8d6f8e';g.lineWidth=5+t*13;g.beginPath();g.moveTo(x,y+30+t*60);g.quadraticCurveTo(x-s*4,y-20,x-s*10,y-R);g.stroke();puff(g,r,x-s*6,y-R*1.25,R,-s,-.4);puff(g,r,x-s*R*.7,y-R*1.75,R*.72,-s,-.4)}}
  g.fillStyle='#ffe9f0';for(let i=0;i<620;i++){const t=r(),y=hz+30+(h-hz-30)*t;g.globalAlpha=.75;petalDab(g,cx+(r()-.5)*2200*(.2+t),y,1.5+t*5,r()*3)}g.globalAlpha=1}
/* 前景的枝條 */
function paintBranch(g,w,h,seed,flip){const r=rng(seed);g.lineCap='round';if(flip){g.translate(w,0);g.scale(-1,1)}
  const tip=[],br=(x,y,a,l,t,n)=>{for(let i=0;i<8;i++){const x2=x+Math.cos(a)*l/8,y2=y+Math.sin(a)*l/8;g.strokeStyle='#5b3f58';g.lineWidth=t*(1-i/11);g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke();g.strokeStyle='#a97f98';g.lineWidth=t*.22;g.beginPath();g.moveTo(x,y-t*.28);g.lineTo(x2,y2-t*.28);g.stroke();x=x2;y=y2;a+=(r()-.45)*.2;if(i>1)tip.push([x,y,t]);if(n&&i%2===1&&i>1)br(x,y,a+(r()<.5?-1:1)*(.5+r()*.5),l*.5,t*.45,n-1)}};
  br(-20,h*.2,.02,w*.72,24,2);br(-20,h*.42,.16,w*.42,17,1);br(w*.1,-20,.35,w*.6,15,1);
  for(let i=tip.length;i--;)if(tip[i][0]>w-110||tip[i][1]>h-110)tip.splice(i,1);tip.sort(()=>r()-.5);for(const [x,y,t] of tip.slice(0,120)){puff(g,r,x+(r()-.5)*36,y+(r()-.5)*36,24+r()*34,.6,.7)}
  // 清楚的五瓣花
  for(const [x,y] of tip.slice(0,90)){const X=x+(r()-.5)*90,Y=y+(r()-.5)*80,s=9+r()*10,a0=r()*7;for(let i=0;i<5;i++){const a=a0+i*PI*.4;g.save();g.translate(X,Y);g.rotate(a);g.fillStyle=r()<.5?'#fff3f7':'#ffdbe7';g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-s*.7,-s*.5,-s*.55,-s*1.3,-s*.12,-s*1.25);g.lineTo(0,-s*1.08);g.lineTo(s*.12,-s*1.25);g.bezierCurveTo(s*.55,-s*1.3,s*.7,-s*.5,0,0);g.fill();g.restore()}g.fillStyle='#e0608c';petalDab(g,X,Y,s*.22,0)}}
const petalT=()=>tex(cvs(64,64,g=>{g.translate(32,34);g.rotate(.5);const a=g.createLinearGradient(0,-26,0,20);a.addColorStop(0,'#fff4f8');a.addColorStop(1,'#ffb9d0');g.fillStyle=a;g.beginPath();g.moveTo(0,22);g.bezierCurveTo(-26,4,-18,-26,-4,-25);g.lineTo(0,-19);g.lineTo(4,-25);g.bezierCurveTo(18,-26,26,4,0,22);g.fill()}));
const dotT=(k=.25)=>tex(cvs(64,64,g=>{const a=g.createRadialGradient(32,32,0,32,32,31);a.addColorStop(0,'#fff');a.addColorStop(k,'rgba(255,255,255,.9)');a.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=a;g.fillRect(0,0,64,64)}));

let cur=null;
function plane(t,w,h,x,y,z,o={}){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,...o}));m.position.set(x,y,z);return m}
/* 飄落的東西 */
function fall(sc,t,n,{x=9,y=[2,17],z=[-6,6],s=.2,vy=.8,vx=-.35,o=1}){const g=[];for(let i=0;i<n;i++){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false,opacity:o,rotation:Math.random()*7}));m.position.set((Math.random()-.5)*2*x,y[0]+Math.random()*(y[1]-y[0]),z[0]+Math.random()*(z[1]-z[0]));const k=s*(.6+Math.random()*.8);m.scale.set(k,k,1);m.userData={p:Math.random()*7,k:.6+Math.random()*.8,r:(Math.random()-.5)*1.6};sc.add(m);g.push(m)}
  return(dt,T)=>{for(const m of g){const u=m.userData;m.position.y-=vy*u.k*dt;m.position.x+=(vx+Math.sin(T*.9+u.p)*.45)*dt*u.k;m.material.rotation+=u.r*dt;if(m.position.y<y[0])m.position.y=y[1];if(m.position.x<-x)m.position.x+=2*x}}}

/* ----- 其他背景 ----- */
// 俯瞰小鎮
function paintTown(g,w,h){const r=rng(9),hz=h*.5;for(const [y,c,k] of [[.47,'#a9bfe0',1],[.5,'#b9cfe0',2]]){g.fillStyle=c;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=8)g.lineTo(x,h*y-Math.sin(x*.004*k+k)*46-Math.sin(x*.013+k*3)*14);g.lineTo(w,h);g.fill()}
  g.fillStyle='#bfe0ee';g.fillRect(0,hz+10,w,h);g.fillStyle='rgba(255,255,255,.6)';for(let i=0;i<70;i++)g.fillRect(r()*w,hz+14+r()*36,30+r()*90,2);
  for(let j=0;j<15;j++){const t=j/14,y=hz+44+t*t*(h-hz)*.9,S=13+t*62;for(let x=-S*r();x<w;x+=S*(1.1+r()*.9)){if(r()<.22){puff(g,r,x+S*.4,y+S*.2,S*.5,0,-.4,r()<.55?['#c98fb4','#e6b0ca','#fbd3e0','#fff0f4']:['#6f9f7c','#8fbc8c','#b2d49c','#d6eab8']);continue}const H=S*(.55+r()*.5),W=S*(.8+r()*.5),c=['#d9808a','#8f9fc9','#c9a184','#7fa9b8','#b98ab0'][r()*5|0];g.fillStyle=['#fff8f2','#f4ecf2','#fbf1e2'][r()*3|0];g.fillRect(x,y,W,H);g.fillStyle='rgba(90,90,140,.16)';g.fillRect(x+W*.66,y,W*.34,H);g.fillStyle=c;g.beginPath();g.moveTo(x-W*.09,y+2);g.lineTo(x+W*.2,y-S*.36);g.lineTo(x+W*.82,y-S*.36);g.lineTo(x+W*1.09,y+2);g.fill();g.fillStyle='#7f94bd';for(let k=0;k<2;k++)g.fillRect(x+W*(.14+k*.3),y+H*.25,W*.15,H*.28)}}}
// 岔路口
function paintFork(g,w,h){paintTown(g,w,h);const cx=w/2,y0=h*.66;g.fillStyle='#b9d3a8';g.fillRect(0,y0,w,h);const rd=(x,s)=>{const a=g.createLinearGradient(0,y0,0,h);a.addColorStop(0,'#f3ece8');a.addColorStop(1,'#cfc6d6');g.fillStyle=a;g.beginPath();g.moveTo(x-16,y0);g.lineTo(x+16,y0);g.quadraticCurveTo(cx+s*360,h*.8,cx+s*60+260,h);g.lineTo(cx+s*60-260,h);g.quadraticCurveTo(cx+s*240,h*.8,x-16,y0);g.fill()};rd(cx-560,-1);rd(cx+560,1);
  g.fillStyle='#8a6a58';g.fillRect(cx-7,y0-150,14,210);for(const [s,y] of [[-1,-140],[1,-98]]){g.fillStyle='#fff6e6';g.strokeStyle='#8a6a58';g.lineWidth=5;g.beginPath();g.moveTo(cx-s*22,y0+y);g.lineTo(cx+s*96,y0+y);g.lineTo(cx+s*122,y0+y+17);g.lineTo(cx+s*96,y0+y+34);g.lineTo(cx-s*22,y0+y+34);g.closePath();g.fill();g.stroke()}
  const r=rng(4);for(let i=0;i<26;i++){const s=i%2?1:-1,x=cx+s*(90+r()*1100),y=y0+r()*26,R=40+r()*52;if(Math.abs(Math.abs(x-cx)-560)<90)continue;g.strokeStyle='#8d6f8e';g.lineWidth=9;g.beginPath();g.moveTo(x,y+60);g.lineTo(x-4,y-40);g.stroke();puff(g,r,x,y-R*1.2,R,-s*.5,-.5)}g.fillStyle='#ffe9f0';for(let i=0;i<500;i++){const t=r();petalDab(g,r()*w,y0+20+(h-y0)*t,2+t*5,r()*3)}}
// 石牆牢房。o: 牆色 a,b、窗光 win、刻痕 tally、門 door（門外的光）、床
function paintCell(g,w,h,o){const r=rng(o.seed||3),bw=172,bh=92,mix=(a,b,t)=>'#'+new THREE.Color(a).lerp(new THREE.Color(b),t).getHexString();g.fillStyle=o.line;g.fillRect(0,0,w,h);
  for(let j=0;j*bh<h;j++)for(let i=-1;i*bw<w;i++){const x=i*bw+(j%2)*bw/2+4,y=j*bh+4,c=mix(o.a,o.b,r());g.fillStyle=c;g.beginPath();g.moveTo(x+8,y);g.lineTo(x+bw-18,y+r()*3);g.lineTo(x+bw-9,y+10);g.lineTo(x+bw-10,y+bh-18);g.lineTo(x+bw-20,y+bh-9);g.lineTo(x+7,y+bh-10);g.lineTo(x,y+bh-18);g.lineTo(x,y+9);g.fill();g.fillStyle='rgba(255,255,255,.07)';g.fillRect(x+8,y+2,bw-34,5);g.fillStyle='rgba(20,18,50,.10)';g.fillRect(x+6,y+bh-20,bw-28,9);for(let k=0;k<3;k++){g.fillStyle='rgba(20,18,50,.10)';g.fillRect(x+12+r()*(bw-50),y+14+r()*(bh-44),8+r()*18,3)}}
  // 高窗
  if(o.win){const [wx,wy]=o.wp||[w*.5,h*.2],W=118,H=150,q=g.createRadialGradient(wx,wy,20,wx,wy,430);q.addColorStop(0,o.glow);q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(wx-440,wy-440,880,880);const pa=(k,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(wx-W/2-k,wy+H/2+k);g.lineTo(wx-W/2-k,wy-H/4);g.arc(wx,wy-H/4,W/2+k,PI,0);g.lineTo(wx+W/2+k,wy+H/2+k);g.fill()};pa(20,o.frame);pa(0,o.win);if(o.moon){g.fillStyle='#fdf6d8';g.beginPath();g.arc(wx+14,wy-30,24,0,7);g.fill()}g.strokeStyle=o.frame;g.lineWidth=9;for(const k of [-1,0,1]){g.beginPath();g.moveTo(wx+k*30,wy-H*.72);g.lineTo(wx+k*30,wy+H/2);g.stroke()}g.beginPath();g.moveTo(wx-W/2,wy);g.lineTo(wx+W/2,wy);g.stroke()}
  if(o.tally){g.strokeStyle=o.tc||'rgba(238,240,255,.75)';g.lineCap='round';g.lineWidth=6;for(const [x,y,n] of o.tally)for(let i=0;i<n;i++){const X=x+(i-(i/5|0)*5)*20+(i/5|0)*128;g.beginPath();if(i%5===4){g.moveTo(X-92,y+48);g.lineTo(X-4,y+8)}else{g.moveTo(X+r()*4,y);g.lineTo(X+r()*5,y+56)}g.stroke()}}
  if(o.door){const x=o.door[0],y=o.door[1];g.fillStyle=o.frame;g.fillRect(x-20,y-20,300,h);const q=g.createLinearGradient(0,y,0,h);q.addColorStop(0,'#fff8e2');q.addColorStop(1,'#ffe0bd');g.fillStyle=q;g.fillRect(x,y,260,h);g.fillStyle='#3f3b58';g.beginPath();g.moveTo(x+260,y);g.lineTo(x+400,y-50);g.lineTo(x+400,h);g.lineTo(x+260,h);g.fill();g.fillStyle='#5a5678';for(let k=0;k<4;k++)g.fillRect(x+282+k*30,y+30-k*9,14,190)}
  if(o.speaker){const [x,y]=o.speaker;const q=g.createRadialGradient(x,y,6,x,y,300);q.addColorStop(0,'rgba(255,170,80,.6)');q.addColorStop(1,'rgba(255,150,70,0)');g.fillStyle=q;g.fillRect(x-300,y-300,600,600);g.fillStyle='#2a2742';g.fillRect(x-66,y-44,132,88);g.fillStyle='#4a4668';g.fillRect(x-58,y-36,116,72);g.fillStyle='#211e36';for(let i=0;i<5;i++)g.fillRect(x-46,y-26+i*12,62,5);g.fillStyle='#ffb65c';g.beginPath();g.arc(x+37,y+16,9,0,7);g.fill()}}
// 舊教室：左邊黑板、右邊大窗，窗外坡道上六個小小的影子
function paintRoom(g,w,h){const cx=w/2;g.fillStyle='#d8c3a8';g.fillRect(0,0,w,h);g.fillStyle='#b99a7e';g.fillRect(0,h*.72,w,h);g.fillStyle='#a5866c';g.fillRect(0,h*.71,w,10);
  const wx=cx+30,wy=h*.12,W=720,H=h*.53;g.fillStyle='#8d6d57';g.fillRect(wx-22,wy-22,W+44,H+44);g.save();g.beginPath();g.rect(wx,wy,W,H);g.clip();const a=g.createLinearGradient(0,wy,0,wy+H);a.addColorStop(0,'#f2b98a');a.addColorStop(.45,'#ffdcae');a.addColorStop(.7,'#fff1d2');g.fillStyle=a;g.fillRect(wx,wy,W,H);g.fillStyle='#c9a8bd';g.beginPath();g.moveTo(wx,wy+H*.62);g.quadraticCurveTo(wx+W*.5,wy+H*.44,wx+W,wy+H*.58);g.lineTo(wx+W,wy+H);g.lineTo(wx,wy+H);g.fill();
  g.strokeStyle='#fbe6d6';g.lineWidth=62;g.lineCap='round';g.beginPath();g.moveTo(wx+W*.36,wy+H*1.06);g.bezierCurveTo(wx+W*.3,wy+H*.8,wx+W*.2,wy+H*.78,wx+W*.13,wy+H*.62);g.stroke();g.lineWidth=30;g.beginPath();g.moveTo(wx+W*.13,wy+H*.62);g.quadraticCurveTo(wx+W*.1,wy+H*.55,wx+W*.16,wy+H*.51);g.stroke();const r=rng(5);for(const [x,y,R] of [[.0,.6,40],[.9,.62,84],[.95,.86,110],[.32,.62,52],[.02,.94,80],[.6,.6,70],[.24,.5,26],[.42,.86,60]])puff(g,r,wx+W*x,wy+H*y,R,0,-.4,['#cf8aa6','#e8a9bd','#f8cbd2','#ffe9e2']);
  [['#e2553a',.66],['#8a5f45',.69],['#e9bd62',.72],['#3d9fb8',.755],['#5b4387',.79],['#ffffff',.70]].forEach(([c,y],i)=>{const x=wx+W*[.262,.248,.222,.2,.176,.145][i],Y=wy+H*[.86,.815,.775,.735,.695,.63][i],k=1.25-i*.04;g.fillStyle='#4a3f5e';g.beginPath();g.moveTo(x-7*k,Y);g.lineTo(x-11*k,Y+32*k);g.lineTo(x+11*k,Y+32*k);g.lineTo(x+7*k,Y);g.fill();g.fillStyle=i===5?'#a9c6ea':'#efe6ea';g.fillRect(x-7*k,Y-5*k,14*k,17*k);g.fillStyle=c;g.beginPath();g.arc(x,Y-12*k,10*k,0,7);g.fill();if(i===5){g.fillStyle='#ffe6d6';g.beginPath();g.arc(x+3,Y-10,5.5,0,7);g.fill()}});g.restore();
  g.fillStyle='#8d6d57';for(const k of [.333,.667])g.fillRect(wx+W*k-8,wy,16,H);g.fillRect(wx,wy+H*.3,W,14);
  // 黑板
  const bx=cx-850,bw=810,by=h*.17,bh=h*.4;g.fillStyle='#8a6448';g.fillRect(bx-18,by-18,bw+36,bh+36);g.fillStyle='#3f6a58';g.fillRect(bx,by,bw,bh);g.fillStyle='rgba(255,255,255,.06)';for(let i=0;i<14;i++)g.fillRect(bx+r()*bw*.8,by+r()*bh*.9,140,26);const col=(t,x,y,f,k,c)=>{g.font=`${f} ${k}px "Noto Serif TC",serif`;g.fillStyle=c;g.textAlign='center';[...t].forEach((ch,i)=>'，。'.includes(ch)?g.fillText(ch,x+k*.55,y+i*k*1.04-k*.42):g.fillText(ch,x,y+i*k*1.04))};col('忘了我，',bx+bw-24,h*.17+40,600,27,'rgba(240,240,225,.8)');col('她就能往前走。',bx+bw-58,h*.17+40,600,27,'rgba(240,240,225,.8)');col('騙人。',bx+bw-116,h*.17+66,700,56,'#fffdf0');g.fillStyle='#8a6448';g.fillRect(bx-18,by+bh+10,bw+36,20)}
// 鐘塔
function paintTower(g,w,h){const r=rng(13),cx=w/2,a=g.createLinearGradient(0,0,0,h);a.addColorStop(0,'#1d2347');a.addColorStop(.6,'#2f3766');a.addColorStop(1,'#232a50');g.fillStyle=a;g.fillRect(0,0,w,h);for(let i=0;i<40;i++){g.fillStyle=`rgba(${i%2?'90,104,168':'16,20,48'},.22)`;g.fillRect(i*w/40,0,w/40-5,h)}
  // 門外的清晨
  const x=cx+70,y=h*.24,W=330;const q=g.createRadialGradient(x+W/2,y+220,30,x+W/2,y+220,760);q.addColorStop(0,'rgba(255,214,170,.75)');q.addColorStop(1,'rgba(255,190,150,0)');g.fillStyle=q;g.fillRect(0,0,w,h);const s=g.createLinearGradient(0,y,0,h*.9);s.addColorStop(0,'#8fa8e6');s.addColorStop(.45,'#ffd3bd');s.addColorStop(.7,'#fff3d8');s.addColorStop(1,'#d9cfe6');g.fillStyle='#141a38';g.fillRect(x-26,y-26,W+52,h);g.fillStyle=s;g.beginPath();g.moveTo(x,h);g.lineTo(x,y+W/2);g.arc(x+W/2,y+W/2,W/2,PI,0);g.lineTo(x+W,h);g.fill();
  // 大鐘
  const bx=cx-230,by=h*.05;g.fillStyle='#141a38';g.fillRect(0,by-10,w,46);g.fillStyle='#39427a';g.fillRect(0,by-10,w,9);const b=g.createLinearGradient(bx-190,0,bx+190,0);b.addColorStop(0,'#4a3f5c');b.addColorStop(.35,'#a5835f');b.addColorStop(.72,'#e6bd82');b.addColorStop(1,'#7f5f58');g.fillStyle=b;g.beginPath();g.moveTo(bx-64,by+50);g.bezierCurveTo(bx-150,by+80,bx-116,by+260,bx-196,by+352);g.lineTo(bx+196,by+352);g.bezierCurveTo(bx+116,by+260,bx+150,by+80,bx+64,by+50);g.fill();g.strokeStyle='#3a2f4a';g.lineWidth=7;g.stroke();g.lineWidth=5;for(const k of [300,322]){g.beginPath();g.moveTo(bx-170,by+k);g.quadraticCurveTo(bx,by+k+16,bx+170,by+k);g.stroke()}g.fillStyle='#5b4a55';g.beginPath();g.arc(bx,by+376,30,0,7);g.fill();
  // 齒輪與繩
  for(const [X,Y,R,n,c] of [[cx-560,h*.5,170,18,'#3f4880'],[cx+640,h*.3,210,22,'#3f4880'],[cx-760,h*.24,110,14,'#343c70']]){g.fillStyle=c;g.beginPath();for(let i=0;i<n*2;i++){const A=i*PI/n,q=i%2?R:R*1.13;g.lineTo(X+Math.cos(A-.05)*q,Y+Math.sin(A-.05)*q);g.lineTo(X+Math.cos(A+.05+PI/n*.5)*q,Y+Math.sin(A+.05+PI/n*.5)*q)}g.fill();g.fillStyle='#232a50';for(let i=0;i<5;i++){const A=i*PI*.4;g.beginPath();g.arc(X+Math.cos(A)*R*.56,Y+Math.sin(A)*R*.56,R*.22,0,7);g.fill()}}
  g.strokeStyle='#c9a983';g.lineWidth=9;g.beginPath();g.moveTo(bx,by+400);g.quadraticCurveTo(bx-14,h*.6,bx+4,h);g.stroke()}
// 街角的販賣機
function paintStreet(g,w,h){paintTown(g,w,h);const cx=w/2,r=rng(8);g.fillStyle='#cfc9d8';g.fillRect(0,h*.74,w,h);g.fillStyle='#e9e4ea';g.fillRect(0,h*.72,w,34);
  g.fillStyle='#efe6e0';g.fillRect(cx-1300,h*.1,980,h*.64);g.fillStyle='#d9cfd2';for(let i=0;i<12;i++)g.fillRect(cx-1300,h*.1+i*76,980,4);
  // 黑頭車
  const x=cx+250,y=h*.6;g.fillStyle='#23222f';g.beginPath();g.moveTo(x,y+110);g.lineTo(x,y+52);g.quadraticCurveTo(x+10,y+34,x+90,y+30);g.lineTo(x+150,y-26);g.lineTo(x+360,y-26);g.lineTo(x+440,y+30);g.quadraticCurveTo(x+560,y+38,x+566,y+62);g.lineTo(x+566,y+110);g.fill();g.fillStyle='#8fa4c9';g.beginPath();g.moveTo(x+112,y+28);g.lineTo(x+162,y-14);g.lineTo(x+248,y-14);g.lineTo(x+248,y+28);g.fill();g.beginPath();g.moveTo(x+260,y+28);g.lineTo(x+260,y-14);g.lineTo(x+352,y-14);g.lineTo(x+412,y+28);g.fill();for(const k of [110,452]){g.fillStyle='#14131c';g.beginPath();g.arc(x+k,y+108,42,0,7);g.fill();g.fillStyle='#b9bccb';g.beginPath();g.arc(x+k,y+108,20,0,7);g.fill()}g.fillStyle='#ffe9b0';g.fillRect(x+548,y+54,18,16);
  for(let i=0;i<7;i++){const X=cx+280+i*170;g.strokeStyle='#8d6f8e';g.lineWidth=16;g.beginPath();g.moveTo(X,h*.72);g.lineTo(X-6,h*.42);g.stroke();puff(g,r,X,h*.36,92+r()*30,-.5,-.6);puff(g,r,X+60,h*.3,70,-.5,-.6)}}
function paintVend(g,w,h){const a=g.createLinearGradient(0,0,w,0);a.addColorStop(0,'#c9404c');a.addColorStop(.8,'#e0525c');a.addColorStop(1,'#a8323f');g.fillStyle='#3b2838';g.fillRect(0,0,w,h);g.fillStyle=a;g.fillRect(8,8,w-16,h-16);const q=g.createLinearGradient(0,40,0,h*.56);q.addColorStop(0,'#fffef6');q.addColorStop(1,'#e8f1ff');g.fillStyle=q;g.fillRect(34,40,w-68,h*.54);const C=['#7fb4ee','#e8a05c','#7cc08a','#f2d06a','#c98fd0','#e2737c','#f3efe6'];for(let j=0;j<3;j++){for(let i=0;i<6;i++){const x=52+i*(w-104)/6,y=62+j*h*.175,W=(w-104)/6-14,H=h*.115;g.fillStyle=j===1&&(i===2||i===3)?'#d9b48c':C[(i*2+j*3)%7];g.beginPath();g.roundRect?g.roundRect(x,y,W,H,7):g.rect(x,y,W,H);g.fill();g.fillStyle='rgba(255,255,255,.55)';g.fillRect(x+6,y+6,6,H-12);g.fillStyle=j===1?'#e2525c':'#5c8fe0';g.fillRect(x+4,y+H+8,W-8,9)}g.fillStyle='#9fa9c4';g.fillRect(34,62+j*h*.175+h*.115+24,w-68,5)}
  g.fillStyle='#8f2c38';g.fillRect(34,h*.64,w-68,h*.1);g.fillStyle='#e8e4ec';g.fillRect(w-150,h*.655,96,h*.07);g.fillStyle='#2b2333';g.fillRect(70,h*.8,w-140,h*.09)}
/* ----- 小道具（有描邊的簡單立體） ----- */
function solid(geo,col,o=.035,grad=1){const c=new THREE.Color(col),n=geo.attributes.normal,A=new Float32Array(n.count*3);for(let i=0;i<n.count;i++){const l=grad?.8+.2*Math.max(-1,Math.min(1,n.getY(i)*.9+n.getZ(i)*.35-n.getX(i)*.2)):1;A[i*3]=c.r*l;A[i*3+1]=c.g*l;A[i*3+2]=c.b*l*(l<.9?1.05:1)}geo.setAttribute('color',new THREE.BufferAttribute(A,3));const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({vertexColors:true}));if(o){geo.computeBoundingBox();const s=geo.boundingBox.getSize(V(0,0,0)),k=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:'#2b2333',side:THREE.BackSide}));k.scale.set(1+2*o/s.x,1+2*o/s.y,1+2*o/s.z);m.add(k)}return m}
const box=(w,h,d,c,o)=>solid(new THREE.BoxGeometry(w,h,d),c,o),cyl=(r,h,c,o)=>solid(new THREE.CylinderGeometry(r,r,h,20),c,o);
const at=(m,x,y,z,rx=0,ry=0,rz=0)=>{m.position.set(x,y,z);m.rotation.set(rx,ry,rz);return m};
const paper=(w,h,f,o={})=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex(cvs(256,Math.round(256*h/w),f)),side:THREE.DoubleSide,transparent:true,...o}));return m};
const omamori=(c,d,tx)=>{const G=new THREE.Group();G.add(at(box(.36,.52,.08,c,.025),0,0,0));G.add(at(paper(.2,.34,(g,w,h)=>{g.fillStyle='#fff6df';g.fillRect(0,0,w,h);g.fillStyle=d;g.font=`700 ${tx.length>1?150:170}px serif`;g.textAlign='center';g.fillText(tx,w/2,h*.62)}),0,-.03,.05));G.add(at(box(.2,.07,.1,'#fff1c9',.02),0,.29,0));return G};
/* ----- 共用導演：背景、角色、鏡頭 ----- */
function stage({sky=SKY.day,sun=.4,far,wall,glow,branch=0,fx=[],cast,props,cam:C,rim=[1.25,.95,.78],amb=[1.03,1,.985],ld=[-.2,.85,.55],veil,tick}){
  const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(24,1,1,200),B=[];let F=null;sc.background=new THREE.Color(C.bg||'#8f93b8');
  if(far){sc.add(plane(tex(cvs(1024,1024,(g,w,h)=>paintSky(g,w,h,sky,sun))),92,92,0,13,-52,{transparent:false}));F=plane(tex(cvs(2600,1400,far)),66.8,36,0,12.6,-30);sc.add(F)}
  if(wall){F=plane(tex(cvs(2200,1300,wall)),30,17.7,0,8.2,-4.5,{transparent:false});sc.add(F)}
  if(glow)sc.add(plane(dotT(.02),glow[0],glow[0],glow[1],glow[2],glow[3],{blending:THREE.AdditiveBlending,opacity:glow[4],color:glow[5]}));
  if(branch)for(const [sd,fl,x,y,z,s] of [[5,0,-2.5,13.6,-2.5,9.4],[77,1,3.4,13.9,-4,8.6]].slice(0,branch)){const m=plane(tex(cvs(1024,1024,(g,w,h)=>paintBranch(g,w,h,sd,fl))),s,s,x,y+(C.by||0),z);m.userData.x=x;m.renderOrder=1;B.push(m);sc.add(m)}
  const P={},L=[];for(const q of cast){const c=Chars.make(q.id,{portrait:true});c.q=q;c.pose=q.pose||'stand';c.g.position.set(q.x||0,q.y||0,q.z||0);c.g.rotation.y=q.ry||0;c.g.scale.setScalar(q.s||Chars.LOOK[q.id].h);c.setExpr(q.ex);c.uni.ld.value.set(...ld);c.uni.rimc.value.setRGB(...rim);c.uni.amb.value.setRGB(...(q.amb||amb));sc.add(c.g);P[q.id.split('_')[0]]=c;L.push(c)}
  const up=props&&props(sc,P),fs=[];
  if(fx.includes('snow'))fs.push(fall(sc,dotT(.35),70,{s:.13,z:[-8,3],vy:.7}));if(fx.includes('petal'))fs.push(fall(sc,petalT(),56,{s:.26,z:[-8,2.5],vy:.9}),fall(sc,petalT(),7,{s:.85,z:[4,7],x:4,y:[4,14],vy:1.5,o:.35}));if(fx.includes('dust'))fs.push(fall(sc,dotT(.2),46,{s:.09,z:[-3,3],vy:.12,vx:.05,o:.7}));
  if(veil){const m=plane(dotT(.01),1,1,0,8.7,6,{color:veil[0],opacity:veil[1],map:null,blending:veil[2]?THREE.AdditiveBlending:THREE.NormalBlending});m.scale.set(60,40,1);m.renderOrder=5;sc.add(m)}
  const lq=v=>V(...v);
  const pose=T=>{for(const c of L){const q=c.q,b=Math.sin(T*1.5+c.g.position.x)*.02;if(q.chest)c.B.chest.rotation.set(...q.chest);if(q.hips)c.B.hips.rotation.set(...q.hips);if(q.head)c.B.head.rotation.set(q.head[0]+b*.5,q.head[1],q.head[2]);if(q.leg)for(const n in q.leg)c.B[n].rotation.set(...q.leg[n]);
     const w=(q.wind===undefined?.16:q.wind)*(1+Math.sin(T*.8)*.35+Math.sin(T*2.1)*.12),k=q.back||0;for(const [n,m] of [['hc1',.6],['hc2',.9],['hs1L',.35],['hs2L',.6],['hs1R',.35],['hs2R',.6]])c.B[n].rotation.set((k*m)*(1+Math.sin(T*2.3+m)*.12)-(n[2]==='1'&&q.head?q.head[0]*.5:0),0,-w*m)}
   for(const c of L)for(const s in c.q.arm||{}){const a=c.q.arm[s],b=Math.sin(T*1.5)*.02+(a.wave?Math.sin(T*a.wave)*.0:0);c.g.updateMatrixWorld(true);const to=a.w?lq(a.to):c.g.localToWorld(V(a.to[0],a.to[1],a.to[2])),R=v=>a.w?lq(v):lq(v).applyQuaternion(c.g.quaternion);to.y+=b;const d=lq(a.dir);if(a.wave)d.x+=Math.sin(T*a.wave)*.28;arm(c,s,{to,pole:R(a.pole),dir:a.w?d:d.applyQuaternion(c.g.quaternion),palm:R(a.palm)})}
   if(up)up(T,P)};
  return{sc,cam,step(dt,T){for(const c of L)c.update(dt);pose(T);fs.forEach(f=>f(dt,T))},
   view(w,h,T){const A=w/h,t=A<.8,e=1-Math.pow(1-Math.min(1,T/9),3),dx=Math.sin(T*.22)*.12,o=(t?C.up||1.6:.9)*lift*lift*(3-2*lift),H=t?lerp(C.H*1.09,C.H,e):lerp((C.WH||8.4)*1.1,C.WH||8.4,e),W=Math.max(H,(C.W||5.4)/A),x=(C.x||0)*(t?1:0),y=t?C.y:C.wy||9.1;cam.aspect=A;cam.position.set(x+dx,y-o,W/2/Math.tan(cam.fov*PI/360));cam.lookAt(x+dx*.4,y+.1-o,0);if(F&&far)F.position.x=-dx*2;for(const m of B){const s=Math.sign(m.userData.x);m.position.x=m.userData.x+(t?0:s*3.2);m.scale.setScalar(t?1:1.15)}cam.updateProjectionMatrix()}}}
// 蓋膝毯：x 中心、w 寬、kn 膝蓋位置、c 顏色
function blanket(x,w,kn,c,d,z0=.45){const P=[[z0,6.5],[1.1,6.42],[1.9,6.36],[2.55,6.22],[2.86,5.9],[2.95,5.3],[2.9,4.2],[2.86,2.2]],nu=60,nv=28,geo=new THREE.PlaneGeometry(1,1,nu,nv),a=geo.attributes.position,uv=geo.attributes.uv,col=new Float32Array(a.count*3);for(let i=0;i<a.count;i++){const u=uv.getX(i),v=(1-uv.getY(i))*(P.length-1),k=Math.min(P.length-2,v|0),f=v-k,X=x+(u-.5)*w;let kb=0;for(const q of kn)kb=Math.max(kb,Math.exp(-(((X-q)/.42)**2)));const t=v/(P.length-1),down=Math.max(0,t-.5)*2,fold=Math.sin(u*46+Math.sin(u*9)*2)*.5+Math.sin(u*21+1)*.5;a.setXYZ(i,X*(1+down*.03),lerp(P[k][1],P[k+1][1],f)-(1-kb)*.36*Math.sin(Math.min(1,t*1.7)*PI),lerp(P[k][0],P[k+1][0],f)+fold*.07*down+(kb-.6)*.42*down);const l=(t<.52?1.0:.86)+fold*.07*down-(1-kb)*.2*Math.sin(Math.min(1,t*1.15)*PI);col[i*3]=l;col[i*3+1]=l;col[i*3+2]=Math.min(1,l*1.03)}geo.setAttribute('color',new THREE.BufferAttribute(col,3));
  const T=tex(cvs(1024,768,(g,W,H)=>{g.fillStyle=c;g.fillRect(0,0,W,H);g.fillStyle=d;g.globalAlpha=.38;for(let i=0;i<9;i++)g.fillRect(i*W/8-26,0,52,H);for(let i=0;i<7;i++)g.fillRect(0,i*H/6-26,W,52);g.globalAlpha=.75;g.fillStyle='#fff6ea';for(let i=0;i<9;i++)g.fillRect(i*W/8+44,0,5,H);for(let i=0;i<7;i++)g.fillRect(0,i*H/6+44,W,5);g.globalAlpha=1;g.fillStyle='#2b2333';g.fillRect(0,0,W,7);g.fillRect(0,0,6,H);g.fillRect(W-6,0,6,H)}));const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:T,vertexColors:true,side:THREE.DoubleSide}));return m}
const HOLD=(s,x,y,z)=>({w:1,to:[x+s*.28,y+.3,z+(s>0?.12:0)],pole:[s*.2,-.3,-1],dir:[-s*.5,-1,.1],palm:[-s*.9,.4,-.1]}); // 牽手：s=-1 左邊的人、1 右邊的人

const DEF={
 E3(){const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(24,1,1,200);
  sc.add(plane(tex(cvs(1024,1024,paintSky)),92,92,0,13,-52,{transparent:false}));
  const far=plane(tex(cvs(2600,1400,paintFar)),55.7,30,0,11.9,-30);sc.add(far);
  const glow=plane(dotT(.02),9,9,0,12.6,-12,{blending:THREE.AdditiveBlending,opacity:.16,color:'#ffe2c4'});sc.add(glow);
  const b1=plane(tex(cvs(1024,1024,(g,w,h)=>paintBranch(g,w,h,5,0))),9.4,9.4,-2.3,13.6,-2.5),b2=plane(tex(cvs(1024,1024,(g,w,h)=>paintBranch(g,w,h,77,1))),8.6,8.6,3.3,13.9,-4);sc.add(b2,b1);
  const rin=Chars.make('rin',{portrait:true}),mio=Chars.make('mio',{portrait:true});
  rin.g.position.set(-1.28,0,0);rin.g.rotation.y=.78;mio.g.position.set(1.22,.0,.1);mio.g.rotation.y=-.8;mio.g.scale.setScalar(.955);
  for(const c of [rin,mio]){c.pose='stand';c.uni.ld.value.set(-.1,.85,.55);c.uni.rimc.value.setRGB(1.25,.86,.72);c.uni.amb.value.setRGB(1.03,.985,1.0);sc.add(c.g)}
  mio.uni.ld.value.set(.1,.8,.6);rin.setExpr('cgshy');mio.setExpr('cgtender');
  const pt=petalT(),st=dotT(.35);const pal=new THREE.Sprite(new THREE.SpriteMaterial({map:tex(cvs(96,96,g=>{g.translate(48,50);g.rotate(.4);g.fillStyle='#fffafc';g.strokeStyle='#e0668f';g.lineWidth=5;g.lineJoin='round';g.beginPath();g.moveTo(0,34);g.bezierCurveTo(-40,6,-28,-38,-7,-37);g.lineTo(0,-27);g.lineTo(7,-37);g.bezierCurveTo(28,-38,40,6,0,34);g.fill();g.stroke();g.strokeStyle='#f6b3c8';g.lineWidth=3;g.beginPath();g.moveTo(0,24);g.lineTo(0,-8);g.stroke()})),depthTest:false,transparent:true,rotation:-.6}));pal.scale.set(.42,.42,1);
  const spark=new THREE.Sprite(new THREE.SpriteMaterial({map:dotT(.05),depthTest:false,transparent:true,blending:THREE.AdditiveBlending,opacity:.2,color:'#ffd9c8'}));sc.add(spark,pal);
  const fs=[fall(sc,st,70,{s:.13,z:[-8,3],vy:.7}),fall(sc,pt,46,{s:.26,z:[-8,2.5],vy:.9}),fall(sc,pt,7,{s:.85,z:[4,7],x:4,y:[4,14],vy:1.5,o:.35}),fall(sc,st,9,{s:.6,z:[4,7],x:4,y:[4,14],vy:1.2,o:.35})];
  const PALM=V(.06,6.98,1.6);
  const pose=T=>{const b=Math.sin(T*1.5)*.02;
   rin.B.chest.rotation.set(.05,.02,0);rin.B.head.rotation.set(.17,.05,.05);mio.B.chest.rotation.set(.03,-.02,0);mio.B.head.rotation.set(.0,-.02,.1);
   const w=.16+Math.sin(T*.8)*.07+Math.sin(T*2.1)*.02;for(const [c,k] of [[rin,1],[mio,1]]){c.B.hc1.rotation.set(-.05,0,-w*.6*k);c.B.hc2.rotation.set(0,0,-w*.9*k);for(const s of ['L','R']){c.B['hs1'+s].rotation.set(0,0,-w*.35);c.B['hs2'+s].rotation.set(0,0,-w*.6)}}
   // 前面的手：凜攤開掌心，澪把花瓣放上去
   arm(rin,'R',{to:PALM.clone().add(V(-.52,-.1+b,-.02)),pole:V(-.5,-1,.2),dir:V(1,.06,.12),palm:V(-.05,1,.25)});
   arm(mio,'L',{to:PALM.clone().add(V(.56,.36+b,.02)),pole:V(1,-.7,-.5),dir:V(-1,-.42,.05),palm:V(-.3,-1,.15)});
   // 後面的手：牽在一起
   const C=V(.04,5.55,.35);arm(rin,'L',{to:C.clone().add(V(-.28,.3,0)),pole:V(-.2,-.3,-1),dir:V(.5,-1,.1),palm:V(.9,.4,-.1)});arm(mio,'R',{to:C.clone().add(V(.28,.3,.12)),pole:V(.2,-.3,-1),dir:V(-.5,-1,.1),palm:V(-.9,.4,-.1)});
   pal.position.set(PALM.x-.02,PALM.y+.13+b,PALM.z+.1);spark.position.copy(pal.position);const s=.95+Math.sin(T*1.7)*.12;spark.scale.set(s,s,1)};
  return{sc,cam,step(dt,T){rin.update(dt);mio.update(dt);pose(T);fs.forEach(f=>f(dt,T))},
   view(w,h,T){const A=w/h,e=1-Math.pow(1-Math.min(1,T/9),3),dx=Math.sin(T*.22)*.12;cam.aspect=A;const H=A<.8?lerp(12.2,11.1,e):lerp(9.4,8.2,e),W=Math.max(H,5.4/A);const o=(A<.8?1.75:.9)*lift*lift*(3-2*lift);cam.position.set(dx,(A<.8?8.6:9.1)-o,W/2/Math.tan(cam.fov*PI/360));cam.lookAt(dx*.4,(A<.8?8.75:9.2)-o,0);far.position.x=-dx*2;const L=A>.8?1:0;b1.position.x=-2.3-L*3.6;b2.position.x=3.3+L*2.8;b1.scale.setScalar(1+L*.15);b2.scale.setScalar(1+L*.15);cam.updateProjectionMatrix()}}},
 // 終點線：茜張開雙手等在終點
 E5:()=>stage({sky:SKY.day,far:(g,w,h)=>paintFar(g,w,h,'cage'),branch:2,fx:['petal'],cam:{H:12,y:8.9,W:6,WH:9.4,by:.4},
  cast:[{id:'akane',x:.62,z:-1.7,y:.35,ry:-.2,ex:'happy',head:[-.06,-.05,.1],chest:[-.06,0,.02],wind:.5,arm:{L:{to:[2.05,10.35,.5],pole:[.6,-1,-.2],dir:[.8,1,.2],palm:[-.3,.1,1]},R:{to:[-2.05,10.3,.6],pole:[-.6,-1,-.2],dir:[-.8,1,.2],palm:[.3,.1,1]}}},
   {id:'rin',x:-1.75,y:-1.75,z:1.5,ry:.85,ex:'cglaugh',head:[-.2,-.22,.08],chest:[.16,.1,0],wind:.12,back:.7,leg:{thL:[-.8,0,0],shL:[.6,0,0],thR:[.5,0,0],shR:[1.0,0,0]},arm:{L:{to:[.45,8.9,2.45],pole:[.6,-1,0],dir:[.05,.5,1],palm:[-.4,-.8,.4]},R:{to:[-1.5,6.6,-.55],pole:[-.4,.2,-1],dir:[-.1,-.4,.9],palm:[1,0,0]}}}]}),
 // 沒有句點的信
 E6:()=>stage({sky:SKY.morn,far:(g,w,h)=>paintFar(g,w,h,'none'),branch:2,fx:['petal'],amb:[1.02,1.01,.97],cam:{H:10.2,y:8.9,W:5.2,WH:7.4,wy:9.1},
  cast:[{id:'tsumugi',x:1.08,z:.1,ry:-.42,ex:'cgtearsmile',head:[.16,.0,-.04],wind:.1,arm:{L:{to:[.62,7.15,1.35],pole:[1,-1,-.3],dir:[-.45,.5,.8],palm:[-1,.1,0]},R:{to:[-.62,7.15,1.35],pole:[-1,-1,-.3],dir:[.45,.5,.8],palm:[1,.1,0]}}},
   {id:'rin',x:-1.08,z:-.1,ry:.62,ex:'cgsoft',head:[.14,.12,.1],chest:[.1,.05,-.06],wind:.12,arm:{L:{to:[.7,6.85,1.35],pole:[1,-.3,-.6],dir:[-.2,-.5,1],palm:[0,-1,0]},R:{to:[-.45,6.8,1.45],pole:[-1,-.3,-.6],dir:[.6,-.1,1],palm:[0,-1,0]}}}],
  props:(sc,P)=>{sc.add(blanket(.05,4.6,[-1.75,-.85,.3,1.15],'#e9c9a4','#b8705c'));for(let i=0;i<3;i++)sc.add(at(box(8,.38,.16,'#c08a5e'),0,6.1+i*.62,-1.05));sc.add(at(box(8,.22,1.9,'#d09a6a'),0,5.18,-.1));const l=paper(1.0,.74,(g,w,h)=>{g.fillStyle='#fffaf0';g.fillRect(0,0,w,h);g.strokeStyle='#d8c9b4';g.lineWidth=2;for(const k of [.25,.5,.75]){g.beginPath();g.moveTo(w*k,0);g.lineTo(w*k,h);g.stroke()}g.beginPath();g.moveTo(0,h/2);g.lineTo(w,h/2);g.stroke();g.strokeStyle='#8d86a8';g.lineWidth=5;for(let i=0;i<6;i++){g.beginPath();g.moveTo(22,24+i*27);for(let x=22;x<(i===5?120:w-24);x+=9)g.lineTo(x,24+i*27+Math.sin(x*1.7+i)*4);g.stroke()}g.fillStyle='#ffb3cb';g.strokeStyle='#d8658c';g.lineWidth=3;g.beginPath();g.ellipse(142,158,20,13,-.4,0,7);g.fill();g.stroke()});l.renderOrder=2;P.tsumugi.g.add(at(l,0,7.32,1.62,-.5,0,.03))}}),
 // 三句話：第二罐奶茶
 E7:()=>stage({sky:SKY.day,far:paintStreet,branch:0,fx:['petal'],cam:{H:11.2,y:8.7},
  cast:[{id:'rin',x:-1.3,ry:.74,ex:'smile',head:[.04,.05,.06],wind:.1,arm:{R:{w:1,to:[-.5,7.35,1.5],pole:[-.4,-1,.2],dir:[1,.15,.1],palm:[.1,.3,-1]},L:{to:[.55,7.0,1.15],pole:[1,-.6,-.3],dir:[-.7,.3,.6],palm:[-.6,0,-.8]}}},
   {id:'reina',x:1.3,ry:-.72,s:.99,ex:'cgproud',head:[.05,.42,-.08],chest:[-.02,.05,0],wind:.06,arm:{L:{w:1,to:[.62,7.2,1.55],pole:[1,-.7,-.3],dir:[-1,.25,.1],palm:[-.1,.4,-1]},R:{to:[-.35,7.9,1.0],pole:[-1,-.8,-.2],dir:[.5,.8,.3],palm:[.4,-.2,-1]}}}],
  props:(sc,P)=>{sc.add(plane(tex(cvs(560,1040,paintVend)),5.6,10.4,-.35,7.9,-3.4,{transparent:false}));const can=()=>{const G=new THREE.Group();G.add(cyl(.2,.62,'#d9b48c',.03));G.add(at(cyl(.205,.2,'#fff4e2',0),0,.02,0));G.add(at(cyl(.18,.04,'#c9ccd8',.02),0,.33,0));return G};sc.add(at(can(),.06,7.42,1.62,0,0,.04));const c2=can();P.rin.g.add(at(c2,.2,7.12,1.42));const st=[0,1,2].map(i=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:dotT(.05),transparent:true,depthWrite:false,opacity:.3}));sc.add(m);return m});return T=>st.forEach((m,i)=>{const u=(T*.35+i/3)%1;m.position.set(.06+Math.sin(u*5+i)*.1,7.85+u*1.0,1.7);m.scale.setScalar(.3+u*.5);m.material.opacity=.42*Math.sin(u*PI)})}}),
 // 真的嗎？背靠著背
 E8:()=>stage({sky:SKY.day,far:paintTown,branch:2,fx:['petal'],amb:[1.01,1.01,1],cam:{H:10.6,y:8.8,W:5.2,WH:8.2},
  cast:[{id:'rin',x:-.98,ry:-.5,ex:'cgtearsmile',head:[.18,.1,.08],chest:[-.03,0,.03],wind:.12,arm:{L:{to:[.62,7.55,1.25],pole:[1,-1,-.1],dir:[-.5,.8,.3],palm:[-.7,0,-.7]},R:{to:[-.18,7.5,1.4],pole:[-1,-1,-.1],dir:[.4,.8,.35],palm:[.7,0,-.7]}}},
   {id:'ruri',x:.98,ry:.42,s:.96,ex:'cgpeek',head:[.04,-.32,-.08],chest:[-.03,0,-.03],wind:.08,arm:{L:{to:[.12,8.45,1.5],pole:[1,-1,-.1],dir:[-.35,1,.1],palm:[-.7,0,-.7]},R:{to:[-.78,8.35,1.3],pole:[-1,-1,-.1],dir:[.35,1,.2],palm:[.7,0,-.7]}}}],
  props:(sc,P)=>{sc.add(at(box(24,1.5,.7,'#d6d0e2'),0,4.6,-1.4));sc.add(at(box(24,.26,1.0,'#efeaf4'),0,5.45,-1.4));const ph=m=>{const G=new THREE.Group();G.add(box(.52,.96,.07,m,.025));G.add(at(cyl(.05,.02,'#22263c',0),-.14,.33,.045,PI/2));return G};P.rin.g.add(at(ph('#d5485a'),.22,7.98,1.5,-.25,.1,0));P.ruri.g.add(at(ph('#4fb6cf'),-.36,8.95,1.62,-.08,-.2,0))}}),
 // 後半段的旋律
 E9:()=>stage({wall:(g,w,h)=>paintCell(g,w,h,{a:'#8f86a6',b:'#a79cb8',line:'#5f5878',win:'#fff6dc',glow:'rgba(255,236,196,.65)',frame:'#4a4566',wp:[w*.5,h*.16],door:[w*.72,h*.3]}),fx:['dust'],rim:[1.35,1.08,.8],amb:[.97,.94,.99],ld:[0,1,.45],cam:{H:10.3,y:8.95,W:5.3,WH:7.6,wy:9.0,bg:'#6f6888'},
  cast:[{id:'yoruko',x:1.15,ry:-.45,ex:'cgtearsmile',head:[.16,-.02,-.03],wind:0,arm:{L:{to:[-.05,7.7,.98],pole:[1,-1,-.1],dir:[-.6,.7,.3],palm:[0,0,-1]},R:{w:1,to:[.72,7.0,1.75],pole:[.6,-.4,-1],dir:[-1,-.1,.1],palm:[-.4,-1,0]}}},
   {id:'rin',x:-1.15,ry:.5,ex:'cgsoft',head:[.1,.16,.05],wind:0,arm:{L:{w:1,to:[-.8,6.75,1.6],pole:[-.6,-.3,-1],dir:[.5,-.1,.9],palm:[0,-1,0]},R:{to:[-.4,6.8,1.4],pole:[-1,-.3,-.6],dir:[.4,-.4,1],palm:[0,-1,0]}}}],
  props:sc=>{sc.add(at(box(20,.5,3,'#e6e0ee'),0,5.1,-.1));sc.add(at(box(20,.5,2.6,'#6a6488'),0,4.5,-.1));const G=new THREE.Group();G.add(box(1.0,.5,.74,'#a8654a'));G.add(at(box(1.06,.08,.8,'#e0b56a',.02),0,.27,0));G.add(at(box(1.0,.6,.08,'#b9745a'),0,.55,-.36,-.25));const d=new THREE.Group();d.add(cyl(.09,.3,'#fff3f8',.02));d.add(at(solid(new THREE.SphereGeometry(.09,12,10),'#ffe6d6',.02),0,.24,0));d.add(at(solid(new THREE.ConeGeometry(.2,.2,14),'#f3a9c4',.02),0,-.02,0));d.position.set(0,.45,.02);G.add(d);sc.add(at(G,-.02,6.68,1.95));sc.add(blanket(0,4.7,[-1.75,-.85,.85,1.75],'#b9b2d8','#7a6fae'));const s=plane(tex(cvs(256,512,(g,w,h)=>{const a=g.createLinearGradient(0,0,0,h);a.addColorStop(0,'rgba(255,240,205,.95)');a.addColorStop(1,'rgba(255,232,190,.12)');g.fillStyle=a;g.beginPath();g.moveTo(w*.4,0);g.lineTo(w*.6,0);g.lineTo(w,h);g.lineTo(0,h);g.fill()})),4.6,8.2,0,9.4,-1.4,{blending:THREE.AdditiveBlending,opacity:.34});sc.add(s);return T=>{d.rotation.y=T*1.6;s.material.opacity=.32+Math.sin(T*.7)*.04}}}),
 // 七個人的開學典禮
 E10:()=>stage({sky:SKY.morn,far:(g,w,h)=>paintFar(g,w,h,'school'),branch:2,fx:['petal'],amb:[1.03,1.015,.98],cam:{H:14,y:10.6,W:7.0,WH:12.4,wy:10.7,by:3.4,up:1.9},
  cast:[{id:'rin',x:-.98,z:1.2,ry:.2,ex:'cgsoft2',head:[.02,.02,.05],wind:.3,arm:{L:HOLD(-1,.02,5.6,1.7),R:{to:[-.25,7.75,1.05],pole:[-1,-1,-.1],dir:[.6,.6,.2],palm:[.1,0,-1]}}},
   {id:'mio',x:.95,z:1.2,ry:-.24,ex:'happy',head:[0,-.02,-.08],wind:.25,arm:{R:HOLD(1,.02,5.6,1.7),L:{to:[1.05,9.0,.85],pole:[.5,-1,0],dir:[.15,1,.15],palm:[0,.1,1],wave:4}}},
   {id:'akane',x:-2.35,y:2.6,z:-2.4,ry:.25,ex:'shout2',head:[-.05,0,.1],wind:.4,arm:{R:{to:[-1.1,11.4,.3],pole:[-1,-.3,0],dir:[0,1,.1],palm:[1,0,.2]},L:{to:[1.05,6.9,.9],pole:[1,-.5,-.6],dir:[-.6,.2,.6],palm:[0,-.3,-1]}}},
   {id:'reina',x:.05,y:4.0,z:-4.2,ry:.08,pose:'cross',ex:'cgproud2',head:[0,.12,.04],wind:.15},
   {id:'tsumugi',x:2.35,y:2.6,z:-2.4,ry:-.25,pose:'hug',ex:'happy',head:[.05,-.05,-.07],wind:.1},
   {id:'ruri',x:-2.1,y:6.0,z:-7,ry:.15,ex:'smile',head:[.02,0,.03],wind:.1,arm:{R:{to:[-.35,8.5,1.5],pole:[-1,-1,0],dir:[.3,1,.2],palm:[.6,0,.7]},L:{to:[1.0,9.3,.7],pole:[1,-.8,0],dir:[0,1,.1],palm:[0,0,1]}}},
   {id:'yoruko',x:2.2,y:6.0,z:-7,ry:-.15,pose:'clasp',ex:'smile',head:[.03,0,-.05],wind:.2}]}),
 // 五十三封信
 E13:()=>stage({sky:SKY.morn,far:(g,w,h)=>paintFar(g,w,h,'school'),branch:2,fx:['petal'],amb:[1.03,1.005,.97],cam:{H:12,y:8.8,W:6.3},
  cast:[{id:'chizuru',amb:[.97,.945,.94],x:1.5,ry:-.5,s:1,ex:'cgsob',head:[.12,.05,-.05],chest:[.06,0,0],wind:.05,arm:{L:{to:[.15,7.0,1.25],pole:[1,-.7,-.2],dir:[-1,.1,.15],palm:[0,.2,-1]},R:{to:[-.28,8.72,1.32],pole:[-1,-1,0],dir:[.3,1,-.05],palm:[.25,0,-1]}}},
   {id:'rin_s',x:-1.62,z:.3,ry:.78,ex:'cgsoft',head:[.03,.02,.04],wind:.2,arm:{R:{to:[.1,6.7,1.2],pole:[-1,-.5,-.5],dir:[.7,-.4,.4],palm:[0,.2,-1]},L:{to:[.1,6.8,1.1],pole:[1,-.5,-.5],dir:[-.7,-.4,.4],palm:[0,.2,-1]}}},
   {id:'mio_s',x:-.12,y:.35,z:-2.3,ry:.3,ex:'cgtearsmile',head:[0,.05,.06],wind:.15,pose:'clasp'}],
  props:(sc,P)=>{const G=new THREE.Group();for(let i=0;i<6;i++)G.add(at(box(1.15,.13,.8,['#f0dfb8','#e6d0a2','#f6e8c9'][i%3],.022),(i%2)*.05-.02,i*.145,0,0,(i%3-1)*.05,0));G.add(at(box(.1,.92,.86,'#c0505e',.01),.12,.36,0));G.add(at(box(1.2,.05,.1,'#c0505e',.01),0,.83,.1));P.chizuru.g.add(at(G,0,7.2,1.1,.62,0,0))}}),
 // 一個人的正義
 E1:()=>stage({sky:SKY.grey,far:(g,w,h)=>paintFar(g,w,h,'gate'),branch:2,fx:['petal'],rim:[.95,.95,1.05],amb:[.9,.91,.97],cam:{H:10.4,y:8.7,W:4.6,WH:8},veil:['#8a92b4',.1],
  cast:[{id:'rin',x:0,ry:-.16,ex:'cghold',head:[.1,.14,-.03],chest:[.04,0,0],wind:.42,leg:{thL:[-.28,0,0],shL:[.12,0,0],thR:[.2,0,0],shR:[.25,0,0]},arm:{R:{to:[-.12,7.6,1.02],pole:[-1,-.9,-.1],dir:[.7,.6,.2],palm:[.1,0,-1]},L:{to:[1.2,5.6,.35],pole:[.4,-.2,-1],dir:[.05,-1,.2],palm:[-1,0,0]}}}]}),
 // 學校見
 E2:()=>stage({sky:SKY.pale,far:paintFork,branch:2,fx:['petal'],amb:[.99,.995,1.02],cam:{H:11.6,y:8.7,W:6.0,WH:8.8},
  cast:[{id:'rin',x:-1.72,z:.5,ry:.62,ex:'cgwant',head:[.02,.1,.03],wind:.28,arm:{R:{to:[-.1,7.7,1.8],pole:[-.5,-1,0],dir:[.25,.1,1],palm:[.6,-.5,0]},L:{to:[1.05,5.75,.5],pole:[.4,-.2,-1],dir:[0,-1,.2],palm:[-1,0,0]}}},
   {id:'mio',x:1.72,z:-.4,ry:-.5,ex:'cgsadsmile',head:[.05,-.02,-.1],wind:.25,arm:{L:{to:[1.0,8.75,1.0],pole:[.5,-1,0],dir:[.05,1,.15],palm:[-.1,.1,1],wave:2.6},R:{to:[-.05,7.4,1.0],pole:[-1,-.9,-.1],dir:[.7,.5,.2],palm:[.1,0,-1]}}}]}),
 // 粉筆寫下的「騙人」
 E11:()=>stage({wall:paintRoom,fx:['dust'],rim:[1.45,1.02,.66],amb:[1,.94,.88],ld:[.7,.6,.4],cam:{H:10.4,y:8.75,W:5.0,WH:8.4,bg:'#a5866c'},
  cast:[{id:'rin',x:-.72,ry:.5,ex:'cgtearsmile',head:[.0,.12,.06],wind:.04,arm:{L:{to:[1.35,9.35,.9],pole:[.5,-1,0],dir:[.1,1,.1],palm:[.2,.1,1],wave:2.2},R:{to:[-.2,7.5,1.12],pole:[-1,-.9,0],dir:[.6,.6,.3],palm:[.2,0,-1]}}}],
  props:(sc,P)=>{P.rin.g.add(at(cyl(.05,.42,'#ffffff',.018),.22,7.98,1.32,.2,0,-.75))}}),
 // 溫柔的遺忘
 E12:()=>stage({sky:SKY.pale,far:(g,w,h)=>paintFar(g,w,h,'school'),branch:2,fx:['petal'],amb:[1.06,1.05,1.05],rim:[1.3,1.2,1.2],cam:{H:11.2,y:8.75,W:5.5},veil:['#fff4f6',.13],
  cast:[{id:'rin_s',x:-1.0,z:.8,ry:-.05,ex:'smile',head:[0,.38,.07],wind:.2,arm:{R:{to:[-1.15,5.7,.4],pole:[-.4,-.2,-1],dir:[0,-1,.2],palm:[1,0,0]},L:{to:[1.05,5.8,.45],pole:[.4,-.2,-1],dir:[-.05,-1,.25],palm:[-1,0,0]}}},
   {id:'mio_s',x:1.15,z:-.7,ry:-.35,ex:'cgtearsmile2',head:[.04,-.05,-.06],wind:.2,arm:{L:{to:[.4,7.2,1.15],pole:[1,-.8,-.2],dir:[-.9,.2,.2],palm:[0,-.3,-1]},R:{to:[-.3,7.25,1.35],pole:[-1,-.8,-.2],dir:[.95,.05,.1],palm:[0,-.1,-1]}}}],
  props:(sc,P)=>{const G=new THREE.Group();G.add(box(1.5,1.05,.4,'#6b4a3c'));G.add(at(box(1.54,.45,.44,'#7d5948',.02),0,.3,.01));G.add(at(box(.24,.14,.06,'#e0b56a',.02),0,.05,.24));P.rin.g.add(at(G,-1.15,4.6,.5,0,.5,0))}}),
 // 最後一個謊
 E14:()=>stage({wall:paintTower,fx:['snow'],rim:[1.6,1.05,.75],amb:[.86,.87,1.02],ld:[.8,.5,.35],cam:{H:10,y:8.75,W:4.6,WH:8,bg:'#232a50'},
  cast:[{id:'rin_s',x:-.3,ry:.12,ex:'cgresolve',head:[.06,.06,.03],wind:.22,arm:{L:{to:[.42,7.35,1.2],pole:[1,-1,-.1],dir:[-.55,.7,.35],palm:[-.5,.3,-.8]},R:{to:[-.42,7.3,1.2],pole:[-1,-1,-.1],dir:[.55,.7,.35],palm:[.5,.3,-.8]}}}],
  props:(sc,P)=>{P.rin.g.add(at(omamori('#d5455a','#b23246','守'),-.2,7.98,1.62,-.1,0,.12),at(omamori('#4f86d8','#2f5fae','24'),.24,7.98,1.66,-.1,0,-.12))}}),
 // 第八道刻痕
 E15:()=>stage({wall:(g,w,h)=>paintCell(g,w,h,{a:'#2c3260',b:'#39406f',line:'#1a1e40',win:'#8fa8e8',glow:'rgba(130,160,240,.5)',frame:'#171a38',moon:1,wp:[w*.44,h*.15],tally:[[w*.5-190,h*.255,15],[w*.5-190,h*.325,15],[w*.5-190,h*.395,1]],speaker:[w*.565,h*.2]}),fx:['dust'],rim:[.75,.8,1.35],amb:[.66,.7,.95],ld:[-.3,.9,.4],cam:{H:10.2,y:8.95,W:5.2,WH:7.6,wy:9.0,bg:'#1f2448'},
  cast:[{id:'rin',x:-1.1,ry:.3,ex:'cgup',head:[-.16,.22,.04],wind:0,arm:{L:{w:1,to:[-.78,6.72,1.5],pole:[-.4,-.5,-1],dir:[.95,-.12,.3],palm:[0,1,.2]},R:{to:[-.35,6.8,1.4],pole:[-1,-.3,-.6],dir:[.4,-.1,1],palm:[0,-1,0]}}},
   {id:'mio',x:1.1,ry:-.42,ex:'cgtender',head:[.02,-.12,-.12],wind:0,arm:{R:{w:1,to:[.1,6.93,1.5],pole:[.7,-.6,-.6],dir:[-1,-.22,0],palm:[0,-1,.1]},L:{to:[-.1,7.5,1.05],pole:[1,-1,-.1],dir:[-.6,.6,.2],palm:[0,0,-1]}}}],
  props:sc=>{sc.add(at(box(20,.5,3,'#5a628f'),0,5.1,-.1));sc.add(blanket(0,4.6,[-1.7,-.85,.75,1.6],'#4d5590','#343b70'))}}),
 // 再一次，四月八日
 E0:()=>stage({wall:(g,w,h)=>{const r=rng(31),t=[];for(let i=0;i<30;i++)t.push([r()*w,h*(.06+r()*.5),3+(r()*8|0)]);paintCell(g,w,h,{a:'#6a5f7c',b:'#7d7090',line:'#40395a',win:'#ffe2d2',glow:'rgba(255,190,170,.4)',frame:'#332d4a',wp:[w*.44,h*.14],tally:t,tc:'rgba(240,232,250,.42)'})},fx:['dust'],rim:[1.6,.5,.5],amb:[.9,.82,.92],ld:[.3,.9,.4],cam:{H:9.8,y:8.95,W:4.7,WH:7.6,wy:9.0,bg:'#4b4264'},
  cast:[{id:'rin',x:-.55,z:.4,ry:.3,ex:'surprise',head:[.12,-.02,.05],wind:0,arm:{R:{to:[-.15,8.0,1.75],pole:[-1,-1,0],dir:[.12,1,.15],palm:[.1,.1,-1]},L:{to:[.6,6.8,1.4],pole:[1,-.3,-.6],dir:[-.3,-.1,1],palm:[0,-1,0]}}},
   {id:'mio',x:1.75,y:2.7,z:-3.4,s:.7,ry:-.35,pose:'hug',ex:'sad',head:[.25,0,0],wind:0,amb:[.72,.68,.8]}],
  props:sc=>{sc.add(at(box(20,.5,3,'#cfc6da'),0,5.1,.2));sc.add(blanket(-.4,3.6,[-.75,.35],'#b3a3bf','#7f6a93',.75));const B2=blanket(0,2.6,[-.5,.4],'#8b7f9e','#62567c');B2.scale.setScalar(.7);B2.position.set(1.65,3.35,-3.4);sc.add(B2);sc.add(at(box(5,.35,1.6,'#8a80a0'),3.4,6.85,-3.7));const m=plane(dotT(.01),16,16,0,15.5,2,{color:'#ff3c46',blending:THREE.AdditiveBlending,opacity:.3});sc.add(m);return T=>{m.material.opacity=.2+.16*(.5+.5*Math.sin(T*2.2))}}})
};
let T=0,lift=0,up=0;
/* 只留目前這一張的貼圖，換張時釋放，手機記憶體才撐得住 */
let live=null;
function free(){if(!live)return;live.sc.traverse(o=>{const m=o.material;if(!m)return;if(m.map)m.map.dispose();m.dispose();if(o.isMesh&&!o.isSkinnedMesh)o.geometry.dispose();if(o.skeleton&&o.skeleton.boneTexture)o.skeleton.boneTexture.dispose()});live=null}
return{text(v){up=v?1:0},has:k=>k in DEF,get on(){return !!cur},start(k){if(!live||live.k!==k){free();live=DEF[k]();live.k=k}cur=live;T=0;lift=0;up=0;cur.step(.016,0)},stop(){cur=null},
 step(dt){if(cur){T+=dt;lift+=Math.max(-dt/1.4,Math.min(dt/1.4,up-lift));cur.step(dt,T)}},draw(ren,w,h){cur.view(w,h,T);ren.render(cur.sc,cur.cam)},list:Object.keys(DEF),_:{get cur(){return cur},set T(v){T=v}}}
})();
