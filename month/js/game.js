/* ============================================================
   game.js  遊戲核心：劇本直譯、移動、NPC、對話演出、存檔
   ============================================================ */
const GAME=(()=>{
const $=i=>document.getElementById(i),PI=Math.PI,clamp=(v,a,b)=>v<a?a:v>b?b:v,wait=ms=>new Promise(r=>setTimeout(r,ms*(fast?.05:1)));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const NAME={rin:'凜',mio:'澪',akane:'茜',tsumugi:'紬',reina:'玲奈',ruri:'琉璃',yoruko:'夜子'},FULL={rin:'御堂凜',mio:'白瀨澪',akane:'早乙女茜',tsumugi:'一之瀨紬',reina:'九條玲奈',ruri:'星野琉璃',yoruko:'月城夜子'};
const TINT={rin:'#b3273c',mio:'#4a86cf',akane:'#c9472f',tsumugi:'#3f7d53',reina:'#8a5bc7',ruri:'#1f86a3',yoruko:'#5d3f91',pa:'#7a1f33'},VOICE={rin:330,mio:520,akane:440,tsumugi:480,reina:400,ruri:360,yoruko:300};
const NPCS=['mio','akane','tsumugi','reina','ruri','yoruko'];
let fast=false;

/* ===== 劇本解析 ===== */
const SC={},LIST=[];
(function parse(){let cur=null;for(const raw of (STORY+'\n'+STORY2+'\n'+STORY3).split('\n')){if(!raw.trim())continue;if(raw.startsWith('# ')){const p=raw.slice(2).replace(/\([^()]*\)/g,m=>m.replace(/ \| /g,' \u0001 ')).split(' | ').map(s=>s.replace(/\u0001/g,'|').trim()),k=(p[1]||'sub').split(' ');cur={id:p[0],kind:k[0],who:k[1]||'',cond:p[2]||'',once:p[3]==='once',ex:p[4]||'',lines:[]};SC[cur.id]=cur;LIST.push(cur)}else cur.lines.push([raw.length-raw.trimStart().length,raw.trim()])}
 const tree=(L,i,ind)=>{const out=[];while(i<L.length&&L[i][0]>=ind){const [d,t]=L[i];let n;
   if(t.startsWith('- ')){const m=t.slice(2).match(/^(.*?)(?:\s\[(.+)\])?$/);n={k:'opt',t:m[1],c:m[2]||''}}
   else if(t.startsWith('@if '))n={k:'if',c:t.slice(4)};else if(t==='@else')n={k:'else'};else if(t.startsWith('@ ')){const a=t.slice(2).split(' ');n={k:'cmd',a}}
   else if(t.startsWith(': '))n={k:'nar',t:t.slice(2)};else if(t.startsWith('* ')){const m=t.slice(2).match(/^(\w+) (\w+): (.*)$/);n={k:'mon',w:m[1],e:m[2],t:m[3]}}else if(t.startsWith('~ '))n={k:'inn',t:t.slice(2)};
   else{const m=t.match(/^(\w+)(?: (\w+))?: (.*)$/);n=m?{k:'say',w:m[1],e:m[2]||'normal',t:m[3]}:{k:'raw',t}}
   i++;if(n.k==='opt'||n.k==='if'||n.k==='else'){if(i<L.length&&L[i][0]>d){const r=tree(L,i,L[i][0]);n.b=r[0];i=r[1]}else n.b=[]}out.push(n)}return[out,i]};
 for(const s of LIST)s.body=tree(s.lines,0,0)[0]})();for(const k in WIN)SC[k].cond=(SC[k].cond?'('+SC[k].cond+') & ':'')+WIN[k];for(const s of LIST)if(/^hg_/.test(s.id)){COST[s.id]=s.ex;s.cond='('+s.cond+') & slot<2 & !jailed & !hgt_'+s.who}

/* ===== 狀態 ===== */
let S;const fresh=()=>({run:Date.now(),hg:{},day:1,slot:0,half:0,did:[],ch:0,v:{mio:10,akane:10,tsumugi:10,reina:10,ruri:10,yoruko:8},alert:0,f:{},it:[],tr:[],seen:{},notes:[],doors:{},pos:[2.6,17.4],npc:{mio:[4,17]},follow:true,t:0});
S=fresh();
const KEY='birdcage-month-v1',ls={get(k){try{return JSON.parse(localStorage.getItem(KEY+k))}catch(e){return null}},set(k,v){try{localStorage.setItem(KEY+k,JSON.stringify(v));return true}catch(e){return false}},del(k){try{localStorage.removeItem(KEY+k)}catch(e){}}};
const cap=()=>QUIET[S.day]?1:2;let peek=false;const outN=()=>S.f['sneak'+S.day]&&!S.f['slept'+S.day]?1:0,nightEv=()=>{peek=true;try{return LIST.some(s=>s.kind==='obs'&&/\bout\b/.test(s.cond)&&!S.seen[s.id]&&test(s.cond))?1:0}finally{peek=false}};
const val=n=>{if(n==='day')return S.day;if(n==='out')return peek?1:outN();if(n==='tired')return outN2(S.day-1);if(n==='nightev')return nightEv();if(n.startsWith('hgt_'))return (S.hg||{})[n.slice(4)]===S.day?1:0;if(n==='slot')return S.slot;if(n==='ch')return S.ch;if(n==='alert')return S.alert;if(n==='truth')return S.tr.length;if(n==='sus')return['board','arch','chart','note'].filter(k=>S.f['sus_'+k]).length;if(n in S.v)return S.v[n];if(n==='with')return withMio()?1:0;if(n.startsWith('item_'))return S.it.includes(n.slice(5))?1:0;if(n.startsWith('seen_'))return S.seen[n.slice(5)]?1:0;if(n.startsWith('room_'))return World.roomAt(P.x,P.z)===n.slice(5)?1:0;return S.f[n]?1:0};
function test(c){if(!c)return true;const T=c.match(/[()&|!]|>=|<=|==|[<>]|\w+/g);let i=0;const or=()=>{let a=and();while(T[i]==='|'){i++;const b=and();a=a||b}return a},and=()=>{let a=un();while(T[i]==='&'){i++;const b=un();a=a&&b}return a},
  un=()=>{if(T[i]==='!'){i++;return !un()}if(T[i]==='('){i++;const a=or();i++;return a}const l=T[i++],L=/^\d+$/.test(l)?+l:val(l);if(/^([<>]=?|==)$/.test(T[i]||'')){const o=T[i++],r=T[i++],R=/^\d+$/.test(r)?+r:val(r);return o==='>='?L>=R:o==='<='?L<=R:o==='=='?L===R:o==='>'?L>R:L<R}return !!L};return or()}

const outN2=d=>S.f['sneak'+d]&&!S.f['slept'+d]?1:0,fill=q=>q.includes('{')?q.replace('{day}',DAYN[S.day].replace('天','日')).replace('{left}',CNUM(Math.max(1,LASTDAY-S.day))).replace('{n}',CNUM(S.day)).replace('{gate}',DAYN[gateD]):q;let gateD=2;
const callRin=w=>(CALL_RIN[w]||[]).find(c=>test(c[0]));
const tx=(n,w)=>LANG==='ja'&&n.ja?n.ja.replace('{rin}',()=>(callRin(w)||[0,'御堂さん'])[1]):fill(n.t);
const nm_=id=>t(NAME[id]),noteT=s=>LANG==='ja'&&NOTE_JA[s]||s;

/* ===== 場景 ===== */
const wrap=$('game');let ren;try{ren=new THREE.WebGLRenderer({antialias:true})}catch(e){$('tMsg').textContent='這個瀏覽器無法顯示 3D 畫面，請換用新版的 Chrome 或 Safari。';throw e}
ren.setPixelRatio(Math.min(devicePixelRatio||1,1.75));ren.autoClear=false;wrap.append(ren.domElement);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(42,1,.1,90),pS=new THREE.Scene(),pC=new THREE.PerspectiveCamera(18,1,1,120);
const dimS=new THREE.Scene(),dimC=new THREE.OrthographicCamera(-1,1,1,-1,0,1),dimM=new THREE.MeshBasicMaterial({color:0x0f1730,transparent:true,opacity:0,depthTest:false});dimS.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),dimM));
const todS=new THREE.Scene(),todC=new THREE.Color(),todM=new THREE.MeshBasicMaterial({color:0xffffff,blending:THREE.MultiplyBlending,depthTest:false,transparent:true});todS.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),todM));
let VW=1,VH=1;function resize(){VW=wrap.clientWidth;VH=wrap.clientHeight;ren.setSize(VW,VH);cam.aspect=VW/VH;cam.updateProjectionMatrix();pC.aspect=VW/VH;pC.updateProjectionMatrix()}addEventListener('resize',resize);
const shG=new THREE.CircleGeometry(.36,20),shM=new THREE.MeshBasicMaterial({color:0x101430,transparent:true,opacity:.34,depthWrite:false});
const A={};// 世界中的角色
const AMB={b_corr:[.82,.9,1],b_stair:[.82,.9,1],b_gen:[1.02,.9,.84],b_water:[.78,.94,1.04],b_zero:[.84,.82,1.04],b_arch:[1,.94,.84],b_clock:[.94,.86,1.04],c_corr:[1.03,.97,.9],c_stair:[1.03,.97,.9],c_office:[1.03,.95,.86],c_dorm:[.98,.95,1.05],c_tower:[.92,.9,1.08],slope:[1.05,1.02,1.02],festival:[1,.86,.8],school:[1.06,.97,.86],cellD:[.93,.88,1.05],chapel:[.98,.9,1.02],control:[.8,.95,1.1],library:[1.04,.98,.9],canteen:[1.04,.99,.93],laundry:[1.02,.95,.92],infirmary:[1.02,1.03,1.03]};
function actor(id,x,z){const c=Chars.make(id);const s=new THREE.Mesh(shG,shM);s.rotation.x=-PI/2;s.position.y=.02;scene.add(c.g,s);return A[id]={id,c,s,x,z,r:0,tr:0,path:null,sp:id==='rin'?3.5:2.1,on:true,wt:0,spot:null,seat:null,y:0,pause:0}}
let P;

/* ===== NPC 的日常：站點 [x,z,面向角度,座位?] ===== */
const FS=0,N=PI,E=PI/2,Wt=-PI/2;
const SPOT={
 mio:[[4,17,Wt],[4,18,Wt,[4.7,18.4]]],
 akane:[[5,13,FS],[12,10,FS],[24,13,Wt],[33,13,Wt],[39,12,E],[9,18,FS],[27,10,FS,[26.9,9.66]]],
 tsumugi:[[12,3,N],[15,3,FS],[16,6,Wt],[10,18,FS],[28,19,N,[27.2,19.15]],[22,10,FS],[8,10,FS,[8.2,9.66]]],
 reina:[[24,6,FS],[23,3,N],[30,18,Wt],[29,13,FS],[15,19,N],[28,20,FS,[27.4,20.2]]],
 ruri:[[14,13,FS],[14,18,E],[31,21,Wt],[20,10,Wt],[9,10,FS,[8.8,9.66]],[16,18,Wt,[16.7,18.4]]],
 yoruko:[[21,18,E],[16,10,FS],[33,12,Wt],[32,17,FS],[20,18,E,[19.35,18.6]],[27,10,FS,[27,9.66]]]};
// 第三、四章：大家分散在新樓層
const SPOT3={akane:[[31,45,FS],[29,41,N],[14,45,E]],tsumugi:[[12,49,N],[14,51,N],[20,45,FS]],reina:[[26,45,Wt],[39,46,FS],[13,49,FS]],ruri:[[32,39,E],[28,50,N],[24,45,FS]],yoruko:[[10,45,E],[22,50,N],[16,45,FS]]},
 SPOT4={akane:[[31,75,FS],[28,76,E],[27,68,N]],tsumugi:[[27,82,E],[21,75,FS],[31,68,N]],reina:[[22,70,Wt],[14,75,E],[33,75,Wt]],ruri:[[25,75,FS],[10,71,N],[29,71,E]],yoruko:[[18,80,FS],[21,81,N],[16,75,Wt]]};
const STAIR={'01':[39,21],'02':[42,21],'10':[42,48],'12':[42,48],'20':[39,78],'21':[39,78]},LAND={'01':[40,46],'21':[40,46],'10':[40,20],'20':[40,20],'02':[40,75],'12':[40,75]};
// 跨樓層移動：先走到樓梯，再出現在另一層
function goF(a,x,z){const f=World.floorOf(a.z),t=World.floorOf(z);if(f===t)return go(a,x,z);const s=STAIR[f+''+t],put=q=>{a.x=q[0];a.z=q[1];a.path=null;a.seat=null;a.c.g.position.set(q[0],0,q[1])};if(!s||f!==World.floorOf(P.z)&&t!==World.floorOf(P.z))return put([x,z]);const near=Math.hypot(a.x-s[0],a.z-s[1])<1.3;if(f===World.floorOf(P.z)&&!near&&!World.path(a.x,a.z,...s).length&&dist(a,P)<16){a.spot=null;a.wt=3;return}if(f!==World.floorOf(P.z)||near||!World.path(a.x,a.z,...s).length){put(LAND[f+''+t]);return go(a,x,z)}go(a,...s)}
const FIN={akane:[7,10,Wt],tsumugi:[8,13,Wt],reina:[10,10,Wt],ruri:[10,13,Wt],yoruko:[3,11,E]};
const go=(a,x,z,near=0)=>{if(a.seat){a.seat=null}const p=World.path(a.x,a.z,x,z,near);a.path=p.length?p:null;a.goal=[x,z];return p};
const turn=(a,x,z)=>{a.tr=Math.atan2(x-a.x,z-a.z)};
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const mioTier=()=>{const m=S.v.mio;return m<20?0:m<40?1:m<60?2:3};
const mioFollows=()=>S.f.c1done&&S.follow&&!S.f.solo&&!S.f.jailed&&!obsOf('mio')&&!(S.ch===2&&S.f.film);
const withMio=()=>A.mio&&A.mio.on&&dist(A.mio,P)<(S.ch===0?9:5.6);
let obsAct=[];const obsOf=id=>obsAct.find(o=>o.ids.includes(id));
function scanObs(){obsAct=obsAct.filter(o=>!S.seen[o.sc.id]&&test(o.sc.cond));for(const sc of LIST){if(sc.kind!=='obs'||S.seen[sc.id]||obsAct.some(o=>o.sc===sc)||!test(sc.cond))continue;const ids=sc.who.split('+');if(ids.some(i=>obsOf(i)))continue;const sp=sc.ex.split(';').map(s=>s.split(',').map(Number));obsAct.push({sc,ids,sp,ready:false});ids.forEach((id,k)=>{const a=A[id];a.seat=null;a.spot=null;goF(a,...sp[k])})}}
/* 澪單獨行動：依序走到會洩漏真相的地方動手腳，再四處晃。玩家先看過的就不會被改 */
const PROWL=[['board',17,9],['notes',10,17],['archive',11,6],['chart',20,5],['gate',1,11],['musicbox',22,19],['pillar',18,14],['menu',33,17]];
function hide1(){for(const k of ['board','archive','chart'])if(!S.f['mv_'+k]){S.f['mv_'+k]=1;return}}
function prowl(a,dt){if(S.slot===3){const s=S.f.jailed?[22,18]:[4,17];if(Math.hypot(a.x-s[0],a.z-s[1])>.6)go(a,...s);return}
  if(S.f.jailed){if(Math.hypot(a.x-16,a.z-14)>.6)go(a,16,14);return}
  const AT={archive:'at_arch',notes:'at_notes'};a.wt=(a.wt||0)-dt;if(a.at){if(AT[a.at]&&a.wt>0&&!S.f[AT[a.at]]&&Math.hypot(a.x-PROWL[a.pi][1],a.z-PROWL[a.pi][2])<.7){S.f[AT[a.at]]=1;a.wt=26;scanObs()}const o=World.OBJ[a.at];turn(a,o.x,o.z);if(a.wt<4&&['board','archive','chart'].includes(a.at))S.f['mv_'+a.at]=1}
  if(a.wt<=0){const i=a.pi=(a.pi==null?0:(a.pi+1)%PROWL.length),q=PROWL[i];a.at=q[0];a.wt=a.pi0?13:16;a.pi0=1;go(a,q[1],q[2])}}
function beside(){const a=A.mio;for(const [i,j] of [[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1]])if(World.walk(Math.round(P.x)+i,Math.round(P.z)+j)){a.x=Math.round(P.x)+i;a.z=Math.round(P.z)+j;break}a.path=null;a.seat=null;a.c.g.position.set(a.x,0,a.z)}
function stepNPC(a,dt){if(!a.on)return;const o=obsOf(a.id);
  if(a.id==='mio'&&(S.f.at_arch||S.f.at_notes)&&!busy){a.wt-=dt;if(a.wt<=0||!S.f.solo){delete S.f.at_arch;delete S.f.at_notes;scanObs();return}}
  if(a.path&&a.path.length)return;
  if(o){const k=o.ids.indexOf(a.id),s=o.sp[k];if(Math.hypot(a.x-s[0],a.z-s[1])>.6){goF(a,...s);return}const q=o.ids[1-k];if(q)turn(a,A[q].x,A[q].z);else a.tr=PI;return}
  if(a.id==='mio'){if(S.ch===2&&S.f.film){if(Math.hypot(a.x-33,a.z-6)>1&&World.DOORS.chapel.open)go(a,33,6);return}
    if(mioFollows()&&World.floorOf(a.z)!==World.floorOf(P.z)){const q=LAND['0'+World.floorOf(P.z)]||LAND['10'];if(Math.hypot(q[0]-P.x,q[1]-P.z)<5)beside();else{const m=A.mio;m.x=q[0];m.z=q[1];m.path=m.seat=null;m.c.g.position.set(q[0],0,q[1])}return}
    if(mioFollows()){const d=[4.4,2.7,1.7,1.25][mioTier()],q=dist(a,P);if(q>d+.7)go(a,P.x,P.z,d);else if(q<6)turn(a,P.x,P.z);return}if(S.f.solo||S.f.jailed){prowl(a,dt);return}if(S.ch>0){return}}
  if(S.ch===5&&FIN[a.id]){const s=FIN[a.id];if(Math.hypot(a.x-s[0],a.z-s[1])>.6)goF(a,s[0],s[1]);else a.tr=s[2];return}
  a.wt-=dt;if(a.spot&&!a.seat&&a.wt>0&&a.id!=='rin'&&Math.hypot(a.x-a.spot[0],a.z-a.spot[1])>1.1){a.spot=null;a.wt=S.slot===3?3:.8}if(a.spot&&!a.seat&&a.spot[3]&&a.wt>0){a.seat=a.spot[3];a.tr=a.spot[2]}else if(a.spot&&a.wt>0&&!a.greet)a.tr=a.spot[2];
  if(a.wt<=0){a.greet=false;if(S.slot===3&&a.id!=='mio'){const s={akane:[9,17,FS],tsumugi:[10,17,FS],reina:[14,18,E,[13.35,18.4]],ruri:[16,18,Wt,[16.7,18.4]],yoruko:[21,18,E]}[a.id];a.spot=s;a.wt=99;if(Math.hypot(a.x-s[0],a.z-s[1])>.6)go(a,s[0],s[1]);return}
    const L=(S.ch===3&&S.f.b1in&&SPOT3[a.id]||S.ch===4&&S.f.c4done&&SPOT4[a.id]||SPOT[a.id]);let s=L[Math.floor(Math.random()*L.length)];if(NPCS.some(i=>i!==a.id&&A[i].spot&&Math.hypot(A[i].spot[0]-s[0],A[i].spot[1]-s[1])<1.3))return void(a.wt=.5);a.spot=s;a.seat=null;a.wt=11+Math.random()*16;goF(a,s[0],s[1])}}
function moveA(a,dt){let mv=false;if(a.path&&a.path.length&&!a.seat){let sp=a.sp;if(a.id==='mio'&&mioFollows())sp=dist(a,P)>5?3.9:3.0;const [x,z]=a.path[0],dx=x-a.x,dz=z-a.z,l=Math.hypot(dx,dz),st=sp*dt;a.tr=Math.atan2(dx,dz);if(l<=st){a.x=x;a.z=z;a.path.shift();if(!a.path.length)a.path=null}else{a.x+=dx/l*st;a.z+=dz/l*st}mv=true}
  let gx=a.x,gz=a.z;if(a.seat){gx=a.seat[0];gz=a.seat[1]}const g=a.c.g;if(a.on){g.position.x+=(gx-g.position.x)*(a.seat?Math.min(1,dt*6):a===P?1:Math.min(1,dt*13));g.position.z+=(gz-g.position.z)*(a.seat?Math.min(1,dt*6):a===P?1:Math.min(1,dt*13))}
  let d=a.tr-a.r;d=Math.atan2(Math.sin(d),Math.cos(d));a.r+=d*Math.min(1,dt*11);g.rotation.y=a.r;a.s.position.x=g.position.x;a.s.position.z=g.position.z;g.visible=a.s.visible=a.on&&!(INT&&a===P);
  a.c.anim=mv||a.kb?'walk':a.seat?'sit':'idle';const am=AMB[World.roomAt(a.x,a.z)]||[1,1,1],k=S.ch===2&&!S.f.film?.86:1,q=a.c.uni.amb.value;q.r+=(am[0]*k-q.r)*dt*4;q.g+=(am[1]*k-q.g)*dt*4;q.b+=(am[2]*k-q.b)*dt*4;
  if(a.on)a.c.update(dt,a.sp/2.6);if(a===P&&mv){a.ft=(a.ft||0)+dt;if(a.ft>.34){a.ft=0;Sfx.play('step')}}}

/* ===== 對話演出 ===== */
const PT={},DR={},AC={};let cast=[],busy=0,seqEnd=null,auto=false,skip=false,log=[],camF=null;
const key=id=>id+(DR[id]||'');
function portrait(id){const q=key(id);if(!PT[q]){const c=Chars.make(q,{portrait:true});c.g.visible=false;c.px=0;c.k=0;c.who=id;pS.add(c.g);PT[q]=c}return PT[q]}
// 換裝：''=制服、_s=沒有囚犯臂章的制服、_y=浴衣
function dress(id,s){for(const i of id==='all'?Object.keys(NAME):[id]){if((DR[i]||'')===s)continue;AC[key(i)]=A[i].c;DR[i]=s;const c=AC[key(i)]||(AC[key(i)]=Chars.make(key(i)));scene.remove(A[i].c.g);c.g.position.copy(A[i].c.g.position);scene.add(c.g);A[i].c=c}}
function stage(id,e){if(!cast.includes(id)){cast.push(id);if(cast.length>2){const i=cast.findIndex((c,j)=>j<cast.length-1&&(c!=='rin'||cast.length>3));cast.splice(Math.max(0,i),1)}const c=portrait(id);c.k=0;c.pose=Chars.LOOK[id].pose}
  for(const i of cast){const c=portrait(i);c.act=i===id;if(i===id)c.setExpr(e)}
  const c=portrait(id);const ps={shy:'heart',cry:'heart',think:'chin'}[e];c.pose=ps||(id==='akane'&&e==='sad'?'clasp':Chars.LOOK[id].pose);if(A[id])A[id].c.setExpr(e)}
function unstage(){cast=[];for(const i in PT)PT[i].talk=false;for(const i in A)A[i].c.setExpr(S.slot===3&&i!=='rin'&&i!=='mio'&&i!=='yoruko'?'blink':'normal')}
function tickPT(dt){const n=cast.length,ord=[...cast].sort((a,b)=>(b==='rin')-(a==='rin')),w=Math.min(2.15,VW/VH*3.1);
  for(const id in PT){const c=PT[id],i=key(c.who)===id?ord.indexOf(c.who):-1,on=i>=0;c.k+=((on?1:0)-c.k)*Math.min(1,dt*9);c.g.visible=c.k>.03&&on;if(!on){c.k=0;continue}const tx=n<2?0:(i?1:-1)*w;if(c.k<.12)c.px=tx+(tx>=0?1.2:-1.2);c.px+=(tx-c.px)*Math.min(1,dt*9);
    const a=c.act?1:.62,q=c.uni.amb.value;q.r+=(a-q.r)*Math.min(1,dt*10);q.g+=(a-q.g)*Math.min(1,dt*10);q.b+=(a*1.02-q.b)*Math.min(1,dt*10);c.g.position.set(c.px,(c.act?.06:-.12),c.act?.8:-.8);c.g.rotation.y=n<2?.12:(i?-.34:.34);c.update(dt)}
  pC.position.set(0,7.75,0);const H=VH<560?11.2:12.6;pC.position.z=H/2/Math.tan(pC.fov*PI/360);pC.lookAt(0,7.75,0)}
let tap=null;const onTap=()=>{if(tap){const t=tap;tap=null;t()}};
$('vn').addEventListener('click',e=>{if(e.target.closest('#vt')||e.target.closest('#ch'))return;if(skip){setSkip(false);return}onTap()});
addEventListener('keydown',e=>{if(!$('vn').hidden&&$('bk').hidden&&$('pz').hidden&&(e.key==='Enter'||e.key===' ')&&!(document.activeElement&&document.activeElement.tagName==='BUTTON')){e.preventDefault();onTap()}});
const setSkip=v=>{skip=v;$('vSkip').classList.toggle('on',v);if(v)onTap()};
$('vAuto').onclick=()=>{auto=!auto;$('vAuto').classList.toggle('on',auto);if(auto)onTap()};$('vSkip').onclick=()=>setSkip(!skip);$('vLog').onclick=()=>showLog();
async function line(kind,who,e,text){await lighten();$('vn').hidden=false;const b=$('box');b.hidden=false;if(kind==='mon'){cast=[who];b.style.setProperty('--c',TINT[who])}b.className=kind==='nar'?'nar':kind==='mon'?'mon':kind==='inn'?'inn':who==='pa'?'pa':'';const w=$('who');w.hidden=kind==='nar';if(kind!=='nar'){w.textContent=who==='pa'?t('廣播'):who==='rin'?t('凜'):knows(who)?nm_(who):t('？？？');w.style.background=TINT[who]}
  if((kind==='say'||kind==='mon')&&who!=='pa')stage(who,e);else for(const i of cast)portrait(i).act=kind==='inn'&&i==='rin';
  log.push([kind==='nar'?'':who==='pa'?t('廣播'):NAME[who]?nm_(who):'',text]);if(log.length>120)log.shift();
  const p=$('txt'),ch=[...text];$('next').hidden=true;const c=kind==='say'&&who!=='pa'&&PT[key(who)];if(c)c.talk=true;
  if(!(skip||fast)){let cut=false;p.textContent='';tap=()=>{cut=true};for(let i=0;i<ch.length;i++){if(cut||skip)break;p.textContent+=ch[i];if(kind==='say'&&i%3===0&&VOICE[who])Sfx.play('blip',VOICE[who]*(.95+Math.random()*.1));await wait('，。、…！？—'.includes(ch[i])?95:kind==='mon'?38:30)}}
  p.textContent=text;p.classList.add('done');if(c)c.talk=false;$('next').hidden=false;
  if(fast){await null;return}if(skip){await wait(45);return}
  await new Promise(r=>{let h;const f=()=>{clearTimeout(h);tap=null;r()};tap=f;if(auto)h=setTimeout(f,900+ch.length*75)});p.classList.remove('done');Sfx.play('tap')}
const knows=id=>id==='mio'||S.ch>0;
let pick=null;
async function choose(opts){await lighten();setSkip(false);const L=opts.filter(o=>test(o.c));if(!L.length)return Promise.resolve(null);if(pick)return Promise.resolve(pick(L));$('vn').hidden=false;return new Promise(r=>{$('ch').innerHTML='';L.forEach(o=>{const b=document.createElement('button');b.textContent=tx(o,'rin');b.onclick=ev=>{ev.stopPropagation();$('ch').innerHTML='';Sfx.play('tap');log.push(['▸',tx(o,'rin')]);r(o)};$('ch').append(b)})})}
class Exit extends Error{}
/* 換場：先全黑，等角色都擺好位置、下一句話出現之前才亮回來。看得到的角色要換位置時，也會自動先變黑 */
let dark=false;async function darken(ms=460){if(dark)return;$('box').hidden=true;$('ch').innerHTML='';unstage();$('fade').classList.add('on');dark=true;await wait(ms)}
async function lighten(){if(!dark)return;snapCam=true;await wait(90);$('fade').classList.remove('on');dark=false;await wait(260)}
const onView=a=>!fast&&!dark&&World.floorOf(a.z)===World.floorOf((INT||P).z)&&dist(a,INT||P)<15,seenJump=(a,x,z)=>a.on&&(onView(a)||!fast&&!dark&&World.floorOf(z)===World.floorOf(P.z)&&Math.hypot(x-P.x,z-P.z)<15)&&Math.hypot(a.x-x,a.z-z)>1.1;
/* 幕間：鏡頭暫時移到另一個女孩身上，演完再回到凜。只能看，不能操作 */
let INT=null;async function inter(id,at,title){await darken(720);const a=A[id],[x,z]=at.split(',').map(Number);INT=a;INT0={a,x:a.x,z:a.z,on:a.on};Object.assign(a,{x,z,path:null,seat:null,spot:null,on:true,tr:0,r:0,wt:9});a.c.g.position.set(x,0,z);camF=[a];$('vn').classList.add('look');const c=$('inter');c.style.setProperty('--c',TINT[id]);c.innerHTML='<b>'+esc(nm_(id))+'</b><span>'+esc(title.replace(/^第[一二三四五六七八九十]+天/,DAYN[S.day]))+'</span>';c.classList.add('on');await wait(skip?500:2100);c.classList.remove('on');await wait(skip?100:420);snapCam=true}
let INT0=null;async function endInter(){if(!INT)return;await darken(720);const q=INT0,a=q.a;Object.assign(a,{x:q.x,z:q.z,on:q.on,path:null,seat:null,spot:null,wt:0});a.c.g.position.set(q.x,0,q.z);INT=INT0=null;camF=null;tint=null;$('vn').classList.remove('look');snapCam=true}
async function interlude(k){const L=LIST.map(s=>[+(s.id.match(new RegExp('^i'+k+'(\\d+)[a-z]?$'))||[])[1],s]).filter(q=>q[0]<=S.day&&!S.seen[q[1].id]&&(q[1].ex==='late'||q[0]===S.day)&&test(q[1].cond)).sort((a,b)=>(b[0]===S.day)-(a[0]===S.day)||a[0]-b[0])[0];if(!L)return;hideVN();await runBody(L[1].id);await endInter()}
async function body(L){for(let i=0;i<L.length;i++){const n=L[i];
  if(n.k==='say')await line('say',n.w,n.e,tx(n,n.w));else if(n.k==='mon')await line('mon',n.w,n.e,tx(n));else if(n.k==='nar')await line('nar','','',tx(n));else if(n.k==='inn')await line('inn','rin','think',tx(n,'rin'));
  else if(n.k==='opt'){const g=[n];while(L[i+1]&&L[i+1].k==='opt')g.push(L[++i]);const o=await choose(g);if(o)await body(o.b)}
  else if(n.k==='if'){const ok=test(n.c),el=L[i+1]&&L[i+1].k==='else'?L[++i]:null;if(ok)await body(n.b);else if(el)await body(el.b)}
  else if(n.k==='cmd')await cmd(n.a)}}
const pzOK={wires:'wires_ok',steps:'steps_ok',liar:'liar_ok',clock:'clock_ok',pots:'pots_ok',piano:'piano_ok',photo:'photo_ok',bell:'bell_ok',free:'cat_in',knock:'knock_ok',w40:'w40_ok',keypad:'keypad_ok',books:'books_ok',valves:'valve_ok',rings:'med_ok',breaker:'breaker_ok'};let partner=null;
async function cmd(a){const [c,x,...r]=a;
  if(/^[+-]\w+$/.test(c)){const k=c.slice(1);if(k in S.v){let d=(c[0]==='+'?1:-1)*+x;if(d>0){S.rw=S.rw||{};S.rw[k]=(S.rw[k]||0)+d;S.v[k]=Math.min(100,S.v[k]+d*(100-S.v[k])/(k==='mio'?125:150));return}/* 三十天很長，越熟成長越慢 */S.v[k]=clamp(S.v[k]+d,0,100)}return}
  switch(c){case 'item':if(!S.it.includes(x)){S.it.push(x);toast(t('取得：')+t(ITEMS[x][0]));Sfx.play('pick');dot(1)}break;case 'drop':S.it=S.it.filter(i=>i!==x);break;
   case 'unflag':delete S.f[x];if(x==='solo')S.follow=true;break;case 'flag':S.f[x]=1;if(x==='trial'){S.slot=1;S.half=1}if(x==='monon')World.drawMon(true);break;case 'truth':if(!S.tr.includes(x))S.tr.push(x);break;case 'alert':S.alert+=+x;break;case 'ch':S.ch=+x;if(S.ch===5){S.slot=0;S.half=0}S.f.follow=1;break;
   case 'open':S.doors[x]=1;World.DOORS[x].open=1;Sfx.play('unlock');break;case 'close':S.doors[x]=0;World.DOORS[x].open=0;break;
   case 'goto':await runBody(x);break;case 'exit':throw new Exit();case 'sfx':Sfx.play(x);break;case 'bgm':Sfx.bgm(x);break;
   case 'fade':await darken();break;case 'inter':await inter(x,r[0],r.slice(1).join(' '));break;case 'who':break;
   case 'at':{const [px,pz]=r.length?r[0].split(',').map(Number):[P.x,P.z],o=A[x];if(seenJump(o,px,pz))await darken();o.x=px;o.z=pz;o.path=null;o.seat=null;o.spot=null;o.wt=5;o.on=true;o.c.g.position.set(px,0,pz);if(x!=='rin')turn(o,P.x,P.z);else{o.kb=0;snapCam=true}break}
   case 'face':{const [px,pz]=r[0].split(',').map(Number);turn(A[x],px,pz);A[x].spot=[A[x].x,A[x].z,A[x].tr];A[x].wt=9;break}
   case 'off':{const L=x==='all'?NPCS:[x];if(L.some(i=>A[i].on&&onView(A[i])))await darken();L.forEach(i=>A[i].on=false);break}case 'dress':dress(x,r[0]?'_'+r[0]:'');break;
   case 'stairs':{if(World.floorOf(P.z)==={b1:1,f1:0,f2:2}[x])break;await darken();const f={b1:1,f1:0,f2:2}[x],q=LAND[World.floorOf(P.z)+''+f];P.x=q[0];P.z=q[1];P.path=null;P.c.g.position.set(q[0],0,q[1]);if(mioFollows())beside();snapCam=true;break}
   case 'note':{const q=[x,...r].join(' ');if(!S.notes.includes(q)){S.notes.push(q);dot(1)}break}
   case 'puzzle':{await lighten();hideVN();const ctx={heard:!!S.f[{free:'cat',knock:'knocked'}[x]],alert(){S.alert++;toast(t('遠處的鐘，敲了一下。'));Sfx.play('bell')},bond:partner?S.v[partner]:x==='steps'?S.v[S.f.t_akane?'akane':S.f.t_reina?'reina':'mio']:-1,partner};const ok=autoPz?!ctx.heard:await Puzzles[x](ctx);if(ok&&pzOK[x]){if(TIME_PZ[x])spend=1;if(TIME_PZ[x]||x==='w40')S.did.push('pz_'+x);S.f['pz_'+x]=1;await runBody(pzOK[x])}break}
   case 'sit':{const [px,pz,d]=r[0].split(',').map(Number),o=A[x];if(seenJump(o,px,pz))await darken();o.x=Math.round(px);o.z=pz<18?17:pz<19.6?19:pz<21?20:22;o.path=null;o.seat=[px,pz];o.spot=null;o.wt=4;o.on=true;o.tr=o.r=d*PI/180;o.c.g.position.set(px,0,pz);break}
   case 'cat':if(x==='in'){const g=World.cat();g.visible=true;snapCam=true;if(!fast){Sfx.play('chime');const a=[20.4,73.6],b=[21.2,70.2],t0=performance.now();await new Promise(r=>{const f=n=>{const k=Math.min(1,Math.max(0,(n-t0)/2600));g.position.set(a[0]+(b[0]-a[0])*k,Math.abs(Math.sin(k*22))*.03,a[1]+(b[1]-a[1])*k);g.rotation.y=Math.atan2(b[0]-a[0],b[1]-a[1]);if(k<1)requestAnimationFrame(f);else r()};requestAnimationFrame(f)})}}else{World.cat().visible=false;Sfx.play('chime')}break;
   case 'egg':{const e=ls.get('-egg')||{};e[x]=1;ls.set('-egg',e);break}
   case 'on':if(!A[x].on&&onView(A[x]))await darken();A[x].on=true;break;case 'sleep':S.f['slept'+S.day]=1;break;case 'sneak':S.f['sneak'+S.day]=1;if(S.f.moved&&World.floorOf(P.z)){await cmd(['stairs','f1'])}if(S.day===29||S.day===5)A.mio.on=false;break;case 'skipday':case 'skipall':S.f[c]=1;break;case 'toeve':S.f.toeve=1;break;
   case 'tint':tint=x==='off'?null:{dark:'#5d6cb4',fest:'#ffb67c'}[x];break;
   case 'room':{tint=null;await cmd(['fade']);if(S.f.moved&&S.ch>=4){await cmd(['at','rin','32,80']);await cmd(['at','yoruko','29,80'])}else{for(const [i,x,z] of [['akane',9,17],['tsumugi',10,17],['reina',14,18],['ruri',16,18],['yoruko',21,18]]){const a=A[i];Object.assign(a,{x,z,path:null,seat:null,spot:null,wt:0});a.c.g.position.set(x,0,z)}await cmd(['at','rin','2,17']);if(S.f.jailed)await cmd(['at','mio','22,18']);else await cmd(['at','mio','4,17'])}break}
   case 'late':S.half=1;break;case 'endnight':S.half=1;spend=1;break;case 'passslot':S.half=1;spend=1;break;
   case 'end':ending=x;throw new Exit()}}
let spend=0;let ending=null,autoPz=false;
async function runBody(id){const s=SC[id];if(!s)throw Error('no scene '+id);S.seen[id]=1;if(id.startsWith('fin_'))partner=NPCS.includes(id.slice(4))?id.slice(4):{fin_true:'mio',fin_side:'mio',fin_letters:'mio'}[id]||null;await body(s.body);if(id.startsWith('fin_')&&SC[id+'2'])await runBody(id+'2')}
const hideVN=()=>{$('vn').hidden=true;$('ch').innerHTML='';unstage()};
async function run(id,opt={}){if(busy)return;busy=1;spend=0;$('hud').hidden=true;P.path=null;P.want=null;P.kb=0;camF=opt.cam||null;$('vn').classList.toggle('look',!!opt.look);const c=SC[id];
  try{
    if(COST[id]&&!opt.free){await line('nar','','',S.slot===3?'今晚，大概只夠好好看完這一件事。':'（這會花上一些時間。）');const o=await choose([{t:S.slot===3?'靜靜地看下去':'留下來',c:'',y:1},{t:'先不要',c:''}]);if(!o||!o.y){const L=c.kind==='talk'?LIST.filter(q=>q.kind==='talk'&&q.who===c.who&&!COST[q.id]&&!(q.once&&S.seen[q.id])&&test(q.cond)):[],rep=L.find(q=>q.once)||L[0];if(rep)await runBody(rep.id);throw new Exit()}spend=1;S.did.push(id);if(/^hg_/.test(id))(S.hg=S.hg||{})[c.who]=S.day}
    await runBody(id);if(id==='keypad0'&&S.seen.c1&&S.slot===0){S.slot=1;S.half=0;World.DOORS.infirmary.open=S.doors.infirmary=0;await runBody('dayguide')}
    if(S.f.toeve){delete S.f.toeve;if(S.slot<2&&S.day<LASTDAY&&!S.f.trial){spend=0;World.DOORS.infirmary.open=S.doors.infirmary=1;await evening()}}
    if(spend){spend=0;await passTime()}
  }catch(e){if(!(e instanceof Exit))console.error(id,e)}
  if(INT)await endInter();if(!ending)await lighten();else{$('fade').classList.remove('on');dark=false}
  setSkip(false);hideVN();camF=null;$('vn').classList.remove('look');busy=0;
  if(after)return after();
  if(ending){const e=ending;ending=null;return showEnd(e)}
  if(S.alert>=5&&S.ch<3){S.alert=0;busy=0;return run('loop')}
  A.mio.on=A.mio.on&&!(S.f.mioin&&!S.f.ctrl_open);$('hud').hidden=false;save();mark7();lastTalk=performance.now();scanObs();
  return autoRun()}
const autoRun=()=>{const a=LIST.find(s=>s.kind==='auto'&&!(s.once&&S.seen[s.id])&&test(s.cond));if(a)return run(a.id)};let after=null;
// 時間往前走：行動用完就換時段，並播放對應的晚餐、夜晚、早晨
async function passTime(){if(S.f.trial)return;if(S.f.solo&&S.ch===1)hide1();S.half++;if(S.day===LASTDAY&&S.f.b1end&&S.ch===3&&!(S.slot===1&&S.half>1))await runBody('c4b');if(S.slot<2&&S.half<cap())return runBody('spend');
  if(S.slot===0){await interlude('m');S.slot=1;S.half=0;return runBody('noonG')}
  if(S.slot===1){if(S.day>=LASTDAY){S.half=1;return runBody(S.it.includes('pardon')?'court7':'timeup')}World.DOORS.infirmary.open=S.doors.infirmary=1;return evening()}
  await morning()}
/* 依進度挑今天的早晨／晚餐／深夜：先播還沒看過的重要劇情（late，日子最早的優先），再來是當天的，最後是通用的 */
function daily(k){const L=LIST.map(s=>[+(s.id.match(new RegExp('^'+k+'(\\d+)$'))||[])[1],s]).filter(q=>q[0]<=S.day&&!S.seen[q[1].id]&&test(q[1].cond)),l=L.filter(q=>q[1].ex==='late').sort((a,b)=>a[0]-b[0])[0]||L.find(q=>q[0]===S.day);if(l){const o=S.day>=27&&L.find(q=>q[0]===S.day);return(o||l)[1].id}
  if(k==='night')return'nightX';const p=S.ch<3?'E':k==='dinner'?'M':S.f.moved?'L':'M',n=LIST.filter(s=>s.id.startsWith(k+p)).length;return k+p+(1+S.day%n)}
async function evening(){S.slot=2;S.half=0;await runBody(daily('dinner'));S.slot=3;S.half=0;Sfx.bgm(S.ch<3?'tense':'calm');const n=daily('night');if(n==='nightX')await cmd(['room']);await runBody(n);if(outN())return;await morning()}
async function morning(){await interlude('n');A.mio.on=true;S.day++;S.slot=0;S.half=0;Sfx.play('bell');Sfx.bgm(S.ch===2&&S.f.film?'sad':'calm');
  if(S.f.jailed&&S.f.film){delete S.f.jailed;await cmd(['room']);await runBody('unjail')}
  if(S.f.b1end&&S.ch===3&&S.day>=22){S.ch=4;await runBody('c4')}else{const d=daily('dawn');if(/^dawn[EML]/.test(d))await cmd(['room']);await runBody(d)}
  if(S.f.skipall){delete S.f.skipall;return morning()}if(S.f.skipday){delete S.f.skipday;return evening()}
  if(outN2(S.day-1)){if(cap()===1)await runBody('tiredq');else{await runBody('tired');S.half=1}}}
/* 每週開頭留一個起點，壞結局之後可以從那裡重來 */
const WEEKS=[8,15,22];function mark7(){const w=WEEKS.find(d=>d===S.day);if(!w||S.mk===w||S.slot>0)return;S.mk=w;let q=ls.get('-ck')||{};if(q.run!==S.run)q={run:S.run};q[w]=snap();ls.set('-ck',q)}
function weeks(){const q=ls.get('-ck')||{},L=q.run===S.run?WEEKS.filter(d=>q[d]):[];book('從哪一週重來','<p class="hint">之後的進度會重新開始。手動存檔不受影響。</p><div class="rw" style="flex-direction:column">'+[1,...L].reverse().map(d=>`<button class="bt" data-wk="${d}">${DAYN[d]}的早上</button>`).join('')+'</div>');$('bkB').querySelectorAll('[data-wk]').forEach(b=>b.onclick=()=>{const d=+b.dataset.wk;$('bk').hidden=true;endK=null;load(d===1?fresh():q[d])})}
let lastTalk=0;
const rot={};
function pickScene(kind,who){const L=LIST.filter(s=>s.kind===kind&&s.who===who&&!(s.once&&S.seen[s.id])&&test(s.cond));return L.find(s=>/^r_/.test(s.id))||L.find(s=>s.once&&/^s_/.test(s.id))||L.find(s=>/^ev\d/.test(s.id))||L.find(s=>s.once)||L[0]||null}
function talk(id){const s=S.slot===3?SC['zz_'+id]:pickScene('talk',id);if(!s)return;const a=A[id];if(!a.seat)turn(a,P.x,P.z);a.greet=true;a.path=null;a.wt=Math.max(a.wt,4);turn(P,a.x,a.z);return run(s.id,{cam:[a]})}
function touch(id){const o=World.OBJ[id],s=pickScene('obj',id);if(!s)return;if(S.slot===3&&NIGHTNO[s.id])return run('nightno');if(GATE[s.id]>S.day){gateD=GATE[s.id];turn(P,o.x,o.z);return run('gated')}turn(P,o.x,o.z);if(withMio()&&!A.mio.seat)turn(A.mio,o.x,o.z);return run(s.id)}

/* ===== 輸入 ===== */
let yaw=0,zoom=1,snapCam=true,ptr={},moved=0,pinch=0;const cv=ren.domElement,keys={};
const active=()=>!busy&&!$('hud').hidden&&$('bk').hidden;
cv.addEventListener('pointerdown',e=>{ptr[e.pointerId]=[e.clientX,e.clientY];moved=0;try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',e=>{const p=ptr[e.pointerId];if(!p)return;const ids=Object.keys(ptr),dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);if(ids.length===2){const [a,b]=ids.map(i=>ptr[i]),d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoom=clamp(zoom*pinch/d,.55,1.5);pinch=d;moved=99}else if(moved>9)yaw-=dx*.0065});
const up=e=>{const had=ptr[e.pointerId];delete ptr[e.pointerId];pinch=0;if(had&&e.type==='pointerup'&&moved<10&&active())click(e.clientX,e.clientY)};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',e=>{e.preventDefault();zoom=clamp(zoom*(1+e.deltaY*.001),.55,1.5)},{passive:false});
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=1;if(active()&&(e.key==='e'||e.key===' '||e.key==='Enter')&&!$('act').hidden&&document.activeElement===document.body){e.preventDefault();$('act').click()}if(e.key==='Escape'&&!$('bk').hidden)$('bkX').click()});addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=0});addEventListener('blur',()=>{for(const k in keys)keys[k]=0});
const v3=new THREE.Vector3(),proj=(x,y,z)=>{v3.set(x,y,z).project(cam);return[(v3.x*.5+.5)*VW,(-v3.y*.5+.5)*VH,v3.z]};
const visObj=id=>{const o=World.OBJ[id],r=World.roomAt(o.s[0],o.s[1]);return r===World.roomAt(P.x,P.z)&&!!pickScene('obj',id)};
function click(mx,my){let best=null,bd=46;for(const id of NPCS){const a=A[id];if(!a.on)continue;const p=proj(a.c.g.position.x,.8,a.c.g.position.z);if(p[2]>1)continue;const d=Math.hypot(p[0]-mx,(p[1]-my)*.62);if(d<bd){bd=d;best=['n',id]}}
  for(const id in World.OBJ){if(!visObj(id))continue;const o=World.OBJ[id],p=proj(o.x,o.y,o.z),q=proj(o.x,o.y*.4,o.z),k=clamp((my-p[1])/((q[1]-p[1])||1),0,1),d=Math.max(0,Math.hypot(p[0]+(q[0]-p[0])*k-mx,p[1]+(q[1]-p[1])*k-my)-8);if(d<bd-4&&d<40){bd=d;best=['o',id]}}
  if(best){P.want=best;if(best[0]==='o'){const o=World.OBJ[best[1]];go(P,...o.s)}else goNPC(best[1]);Sfx.play('tap');return}
  const r=new THREE.Raycaster();r.setFromCamera({x:mx/VW*2-1,y:-(my/VH)*2+1},cam);const o=r.ray.origin,d=r.ray.direction,t=-o.y/d.y;if(t<0)return;const x=o.x+d.x*t,z=o.z+d.z*t;P.want=null;if(x<-1||z<-1||x>World.W||z>World.H)return;const q=go(P,x,z);if(q.length)mark(q[q.length-1])}
function goNPC(id){const a=A[id],t=a.c.g.position;a.pause=6;go(P,a.x,a.z,1.35)}
const ring=new THREE.Mesh(new THREE.RingGeometry(.2,.28,28),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,depthWrite:false}));ring.rotation.x=-PI/2;ring.position.y=.03;ring.visible=false;const mark=p=>{ring.position.x=p[0];ring.position.z=p[1];ring.visible=true;ring.k=1};
function stepP(dt){let kx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),kz=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0);P.kb=0;
  if((kx||kz)&&active()){P.path=null;P.want=null;const l=Math.hypot(kx,kz),c=Math.cos(yaw),s=Math.sin(yaw),dx=(kx*c+kz*s)/l,dz=(-kx*s+kz*c)/l,st=P.sp*dt,ok=(x,z)=>{for(const [i,j] of [[.28,.28],[-.28,.28],[.28,-.28],[-.28,-.28]])if(!World.walk(Math.round(x+i),Math.round(z+j)))return false;return true};if(ok(P.x+dx*st,P.z))P.x+=dx*st;if(ok(P.x,P.z+dz*st))P.z+=dz*st;P.tr=Math.atan2(dx,dz);P.kb=1;P.ft=(P.ft||0)+dt;if(P.ft>.34){P.ft=0;Sfx.play('step')}}
  if(P.want&&active()){const [k,id]=P.want;if(k==='n'){const a=A[id];if(dist(P,a)<1.75){P.want=null;P.path=null;talk(id)}else if(!P.path){if((P.try=(P.try||0)+1)>25){P.want=null;P.try=0}else goNPC(id)}else if(P.goal&&Math.hypot(P.goal[0]-a.x,P.goal[1]-a.z)>1)goNPC(id)}else if(!P.path){P.want=null;const o=World.OBJ[id];if(Math.hypot(P.x-o.s[0],P.z-o.s[1])<1.3)touch(id)}}}

/* ===== 標示、按鈕 ===== */
const tags=$('tags'),mk={},nm={},ey={};let near=null;const SVGE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200"><path d="M2 12c3-5 6.300-7 10-7s7 2 10 7c-3 5-6.300 7-10 7S5 17 2 12z"/><circle cx="12" cy="12" r="3.200" fill="currentColor"/></svg>';
const put=(el,p,dy=0)=>{el.style.transform=`translate(${p[0].toFixed(1)}px,${(p[1]+dy).toFixed(1)}px)`};
function ui(){const show=active();let nb=9,nx=null;
  for(const id in World.OBJ){const o=World.OBJ[id];let e=mk[id];const vis=show&&visObj(id);if(!vis){if(e)e.hidden=true;continue}if(!e){e=mk[id]=document.createElement('div');e.className='mk';e.innerHTML=`<i></i><b>${esc(t(o.n))}</b>`;tags.append(e)}const d=Math.hypot(P.x-o.s[0],P.z-o.s[1]),p=proj(o.x,o.y,o.z);e.hidden=d>9||p[0]<-20||p[0]>VW+20;e.classList.toggle('far',d>3);e.lastChild.hidden=d>2;put(e,p);const w=d+.3*Math.hypot(P.x-o.x,P.z-o.z);if(d<1.95&&w<nb){nb=w;nx=['o',id]}}
  for(const id of NPCS){const a=A[id];let e=nm[id];if(!e){e=nm[id]=document.createElement('div');e.className='nm';tags.append(e)}const d=dist(a,P);e.hidden=!show||!a.on||d>6.5;if(!e.hidden){e.textContent=nm_(id);const g=a.c.g.position,p=proj(g.x,a.seat?1.62:1.98,g.z);e.style.transform=`translate(${p[0]}px,${p[1]}px) translate(-50%,-100%)`}if(show&&a.on&&d<1.8&&d+.3<nb){nb=d+.3;nx=['n',id]}
    if(a.say){const g=a.c.g.position,p=proj(g.x,2.2,g.z);a.say.style.transform=`translate(${clamp(p[0],110,VW-110)}px,${clamp(p[1],130,VH)}px) translate(-50%,-100%)`;a.say.hidden=!show||p[1]<-40||p[1]>VH+40;if(performance.now()>a.sayT){a.say.remove();a.say=null}}}
  for(const o of obsAct){let e=ey[o.sc.id];if(!e){e=ey[o.sc.id]=document.createElement('button');e.className='eye';e.innerHTML=SVGE+t('遠遠觀察');e.onclick=()=>{if(active()){const o2=o;P.path=null;run(o2.sc.id,{look:true,cam:o2.ids.map(i=>A[i])})}};tags.append(e)}
    const rd=o.ids.every((id,k)=>Math.hypot(A[id].x-o.sp[k][0],A[id].z-o.sp[k][1])<.7),m=o.ids.map(i=>A[i]),x=m.reduce((s,a)=>s+a.x,0)/m.length,z=m.reduce((s,a)=>s+a.z,0)/m.length,d=Math.hypot(P.x-x,P.z-z),p=proj(x,2.35,z);e.hidden=!(show&&rd&&d<10&&d>2.5&&World.los(P.x,P.z,m[0].x,m[0].z));if(!e.hidden)e.style.transform=`translate(${clamp(p[0],72,VW-72)}px,${clamp(p[1],120,VH-160)}px) translate(-50%,-100%)`;if(show&&rd&&d<2.2&&!o.shy){o.shy=1;bubble(m[0],t(m.length>1?'……（她們停下了話題）':'……！'))}if(d>4)o.shy=0}
  for(const id in ey)if(!obsAct.some(o=>o.sc.id===id)){ey[id].remove();delete ey[id]}
  near=nx;const b=$('act');b.hidden=!nx||!show;if(nx){const v=t(nx[0]==='o'?'調查':'交談'),q=t(nx[0]==='o'?World.OBJ[nx[1]].n:NAME[nx[1]]);if(b.dataset.t!==v+q){b.dataset.t=v+q;b.innerHTML=`${v}<small>${esc(q)}</small>`}}
  const c=$('call');c.hidden=!(S.f.c1done&&!S.f.solo&&!S.f.jailed&&A.mio.on&&!(S.ch===2&&S.f.film)&&!obsOf('mio'));const ct=t(S.follow?'請澪在這裡等':'叫澪過來');if(c.textContent!==ct)c.textContent=ct;
  const rm=World.ROOMS[World.roomAt(P.x,P.z)].n,tm=(S.ch>4?'第三十一天':DAYN[S.day])+'　'+(S.ch>4?'早上':S.f.trial?'放學後':CLOCK[S.slot][Math.min(1,S.half)]);if($('tod').textContent!==tm)$('tod').textContent=tm;if($('room').textContent!==rm)$('room').textContent=rm;const gl=goal();if($('goal').textContent!==gl)$('goal').textContent=gl}
$('act').onclick=()=>{if(near&&active()){P.path=null;near[0]==='o'?touch(near[1]):talk(near[1])}};
$('call').onclick=()=>{S.follow=!S.follow;bubble(A.mio,t(S.follow?['……嗯。','來了。','嗯，我在。','這就來。……凜。'][mioTier()]:['……好。','我知道了。','不要太久喔。','會回來接我嗎？……開玩笑的。'][mioTier()]))};
function goalDay(){const f=S.f;if(S.ch===1)return!f.badge1?2:!f.badge2?4:!f.badge3?6:7;if(S.ch===2)return f.film?10:8;if(S.ch===3)return!f.c3done?11:!f.b_power?13:!f.w_done?15:!f.l_done?18:!f.k_done?20:22;if(S.ch===4)return!(f.sheet1&&f.sheet2)?(S.day<22?22:23):!f.p_done?25:!f.ph_done?26:0;return 0}
function goal(){if(S.slot<2&&S.ch>0&&S.ch<5&&!S.f.trial){const d=goalDay();if(S.day<d)return'今天沒有急著要做的事。和大家相處吧（下一個進展：'+DAYN[d]+'）'}return t(goalZ(),{n:['badge1','badge2','badge3'].filter(k=>S.f[k]).length})}
function goalZ(){const f=S.f,b=['badge1','badge2','badge3'].filter(k=>f[k]).length;if(S.ch===0)return S.it.includes('charm7')&&S.it.includes('charm24')?'解開牢門的電子鎖':f.s_bag?'向澪問御守的事':'調查牢房，找出四位數密碼';
  if(S.slot===3)return'深夜。看看夜裡的鳥籠，或回自己的床睡覺';
  if(S.f.b1end&&S.ch===3)return'二樓第二十二天開放。在那之前，和大家相處吧';if(S.f.ph_done&&S.ch===4&&!S.f.trial&&S.day<30)return'赦免狀到手了。第三十天放學後開庭，把時間留給大家吧';
  if(S.ch===1)return b>2&&S.day<7?'徽章到齊了。大門第七天早上才會回應':b<3?'找出三枚徽章（已有 {n} 枚）':'把三枚徽章嵌進出口大門';if(S.ch===2)return !f.ctrl_open?'打開監控室的門':!f.pw_ok?'恢復監控室的電力':!f.film?'查看監視器主控台':'前往告解室';
  if(S.ch===3)return !f.b1in?'從鍋爐房旁的樓梯下到地下':!f.b_power?'恢復地下的電力':!f.w_done?'穿過舊水道，找到牢房的鑰匙':!f.zero?'打開零號牢房':!f.l_done?'在舊檔案庫查清五十年前的事':'讓停住的大鐘重新走動';
  if(S.ch===4)return !(f.sheet1&&f.sheet2)?'在寢室和溫室找齊兩張樂譜':!f.p_done?'在音樂室彈出完整的旋律':!f.ph_done?'調查院長室':!f.trial?'前往舊教室':!f.b_done?'登上鐘塔，敲響開籠鐘':'';
  return'到出口大門，決定如何離開'}
function bubble(a,s){if(a.say)a.say.remove();const e=document.createElement('div');e.className='say';e.textContent=s;tags.append(e);a.say=e;a.sayT=performance.now()+3600}
let bkT=8;function barks(dt){if(!active())return;bkT-=dt;if(bkT>0)return;bkT=9+Math.random()*9;const L=NPCS.filter(i=>A[i].on&&dist(A[i],P)<5.5&&!A[i].say&&World.los(P.x,P.z,A[i].x,A[i].z));if(!L.length||S.ch<1)return;const id=L[Math.floor(Math.random()*L.length)],s=LIST.find(s=>s.kind==='bark'&&s.who===id&&test(s.cond));if(s)bubble(A[id],tx(s.body[Math.floor(Math.random()*s.body.length)],id))}
function toast(s,ms=2800){const d=document.createElement('div');d.textContent=s;$('toast').append(d);setTimeout(()=>d.remove(),ms)}
const dot=v=>{$('nDot').hidden=!v};

/* ===== 手記、選單 ===== */
function book(t,h){$('bkT').textContent=t;$('bkB').innerHTML=h;$('bk').hidden=false;$('bkB').scrollTop=0}$('bkX').onclick=()=>{$('bk').hidden=true};
const thumbs={};function thumb(id){if(thumbs[id])return thumbs[id];const s=new THREE.Scene(),c=Chars.make(id,{portrait:true}),k=new THREE.PerspectiveCamera(16,1,.1,60);c.g.rotation.y=.2;c.update(.01);s.add(c.g);k.position.set(0,10,11.500);k.lookAt(0,10,0);const rt=new THREE.WebGLRenderTarget(128,128);ren.setRenderTarget(rt);ren.setClearColor(new THREE.Color(TINT[id]).lerp(new THREE.Color('#ffffff'),.55),1);ren.clear();ren.render(s,k);const px=new Uint8Array(128*128*4);ren.readRenderTargetPixels(rt,0,0,128,128,px);ren.setRenderTarget(null);const e=document.createElement('canvas');e.width=e.height=128;const g=e.getContext('2d'),im=g.createImageData(128,128);for(let y=0;y<128;y++)im.data.set(px.subarray((127-y)*512,(128-y)*512),y*512);g.putImageData(im,0,0);rt.dispose();return thumbs[id]=e}
let tab='n';function notes(k){tab=k||tab;dot(0);const T=[['n','線索'],['p','她們'],['i','道具']];let h='<div style="display:flex;gap:4px;margin-bottom:10px">'+T.map(q=>`<button class="tab${q[0]===tab?' on':''}" data-t="${q[0]}">${t(q[1])}</button>`).join('')+'</div>';
  if(tab==='n')h+=`<p class="hint">${t('現在：')}${esc(goal())}</p><ul class="nt">`+([...S.notes].reverse().map(n=>`<li>${esc(noteT(n))}</li>`).join('')||`<li>${t('還沒有寫下任何事。')}</li>`)+'</ul>';
  if(tab==='p')h+=NPCS.filter(i=>i==='mio'||(S.ch>0&&S.seen[i+'_1'])).map(i=>{const q=IMPRESSION[i].filter(a=>S.v[i]>=a[0]).pop();return`<div class="ps"><span data-c="${i}"></span><div><b>${t(FULL[i])}</b><p>${esc(t(q[1]))}</p></div></div>`}).join('');
  if(tab==='i')h+='<ul class="nt">'+(S.it.map(i=>`<li><b>${t(ITEMS[i][0])}</b><br>${t(ITEMS[i][1])}</li>`).join('')||`<li>${t('口袋裡空空的。')}</li>`)+'</ul>';
  book(t('凜的手記'),h);$('bkB').querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>notes(b.dataset.t));$('bkB').querySelectorAll('[data-c]').forEach(e=>e.append(thumb(e.dataset.c)))}
$('bNote').onclick=()=>notes();
function showLog(){book(t('對話紀錄'),'<div class="lg">'+log.map(([w,q])=>`<p>${w?`<b>${esc(w)}</b>`:''}${esc(q)}</p>`).join('')+'</div>');$('bkB').scrollTop=1e6}
const CHN=['序章　開學日','第一章　七名囚犯','第二章　罪狀','第三章　籠中的籠','第四章　最高的窗','終章　門'];const lab=s=>s?`${DAYN[s.day]||''}　${s.ch>4?'早上':s.f&&s.f.trial?'放學後':CLOCK[s.slot||0][Math.min(1,s.half||0)]}<br><span class="hint">${new Date(s.at).toLocaleString(LANG==='ja'?'ja-JP':'zh-TW',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})}</span>`:t('空白');
const sw=(id,q,v,n)=>`<div class="sl vl"><span id="${id}T">${t(q)}</span><input class="vr${v?'':' off'}" id="${id}V" type="range" min="0" max="100" step="5" value="${n}" style="--p:${n}%" aria-labelledby="${id}T"><output id="${id}N">${n}</output><button class="sw" id="${id}" role="switch" aria-checked="${v}" aria-labelledby="${id}T"><i></i><b>${t(v?'開':'關')}</b></button></div>`,soundRows=()=>`<div class="sl lgs" hidden><span>語言／言語</span>${[['zh','中文'],['ja','日本語']].map(q=>`<button data-lg="${q[0]}" lang="${q[0]==='ja'?'ja':'zh-Hant'}" aria-pressed="${LANG===q[0]}">${q[1]}</button>`).join('')}</div>`+sw('mM','音樂',Sfx.music,Sfx.musicVol)+sw('mS','音效',Sfx.sfx,Sfx.sfxVol);
function setLang(l){ls.set('-lang',l);applyLang(l);for(const k in mk){mk[k].remove();delete mk[k]}for(const k in ey){ey[k].remove();delete ey[k]}for(const i in A)if(A[i].say){A[i].say.remove();A[i].say=null}}
function wireSound(re){$('bkB').querySelectorAll('[data-lg]').forEach(b=>b.onclick=()=>{setLang(b.dataset.lg);Sfx.play('tap');re()});const f=(id,get,set,vol,setVol)=>{const b=$(id),r=$(id+'V'),show=()=>{const v=get(),n=vol();b.setAttribute('aria-checked',v);b.lastChild.textContent=t(v?'開':'關');r.value=n;r.style.setProperty('--p',n+'%');r.classList.toggle('off',!v);$(id+'N').textContent=n;ls.set('-snd2',{music:Sfx.music,sfx:Sfx.sfx,mv:Sfx.musicVol,sv:Sfx.sfxVol})};
  b.onclick=()=>{set(!get());if(get()&&!vol())setVol(70);show();Sfx.play('tap')};r.oninput=()=>{const n=+r.value;setVol(n);if(get()!==n>0)set(n>0);show()};r.onchange=()=>Sfx.play('pick')};f('mM',()=>Sfx.music,v=>Sfx.setMusic(v),()=>Sfx.musicVol,v=>Sfx.setMusicVol(v));f('mS',()=>Sfx.sfx,v=>Sfx.setSfx(v),()=>Sfx.sfxVol,v=>Sfx.setSfxVol(v))}
function settings(){book(t('設定'),soundRows());wireSound(settings)}$('tSet').onclick=settings;
function menu(){book(t('設定'),soundRows()+`<p class="hint" style="margin-top:14px">${t('點地板移動，拖曳旋轉視角，雙指或滾輪縮放。電腦也可以用 WASD 移動、E 鍵互動。')}</p><div class="rw"><button class="bt g" id="mE">${t('結局收藏')}</button><button class="bt" id="mT">${t('回標題畫面')}</button></div>`);
  wireSound(menu);$('mE').onclick=ends;$('mT').onclick=()=>{save();$('bk').hidden=true;title()}}
/* 存檔：100 格，每頁 10 格。點一格就存或讀；會蓋掉東西的動作要再點一次確認 */
const SLOTS=100,PER=10;let svPage=0,svMode='s';
const playT=s=>{const m=Math.floor((s.t||0)/60);return Math.floor(m/60)+':'+String(m%60).padStart(2,'0')};
function saves(mode){if(mode)svMode=mode;if(!playing)svMode='l';let arm=null;const pages=Math.ceil(SLOTS/PER);
  const card=n=>{const s=ls.get('-s'+n);return`<div class="sv${s?'':' em'}" data-n="${n}"><button class="go" ${!s&&svMode==='l'?'disabled':''}><b class="no">${n}</b><span class="in">${s?lab(s)+`<small>${t(World.ROOMS[World.roomAt(...s.pos)].n)}　${t('遊玩')} ${playT(s)}</small>`:t('空白')}</span></button>${s?`<button class="rm" aria-label="${t('刪除')} ${n}">${t('刪除')}</button>`:''}</div>`};
  book(t(playing?'存檔與讀檔':'讀取存檔'),(playing?`<div class="svm"><button class="tab${svMode==='s'?' on':''}" data-m="s">${t('儲存')}</button><button class="tab${svMode==='l'?' on':''}" data-m="l">${t('讀取')}</button></div>`:'')+`<div class="svp">${Array.from({length:pages},(_,i)=>`<button class="tab${i===svPage?' on':''}" data-p="${i}" ${i===svPage?'aria-current="page"':''}>${i*PER+1}–${Math.min(SLOTS,(i+1)*PER)}</button>`).join('')}</div><div class="svg">${Array.from({length:PER},(_,i)=>card(svPage*PER+i+1)).join('')}</div><p class="hint" style="margin:14px 0 0">${t('進度也會自動保存在這個瀏覽器，可以從標題畫面「繼續」。')}</p>`);
  const B=$('bkB'),redraw=()=>{const y=B.scrollTop;saves();B.scrollTop=y},sure=(e,msg,f)=>{if(arm===e){arm=null;return f()}if(arm){arm.classList.remove('arm');arm.dataset.q=''}arm=e;e.classList.add('arm');e.dataset.q=msg;Sfx.play('tap')};
  B.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>saves(b.dataset.m));B.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{svPage=+b.dataset.p;saves()});
  B.querySelectorAll('.sv').forEach(d=>{const n=d.dataset.n,go=d.querySelector('.go'),rm=d.querySelector('.rm'),has=!!rm,put=()=>{ls.set('-s'+n,snap())?toast(t('已儲存到第 {n} 格',{n})):toast(t('這個瀏覽器無法儲存'));Sfx.play('pick');redraw()},get=()=>{const s=ls.get('-s'+n);if(s){$('bk').hidden=true;load(s)}};
   go.onclick=()=>svMode==='s'?has?sure(go,t('再點一次覆蓋'),put):put():playing?sure(go,t('再點一次讀取'),get):get();
   if(rm)rm.onclick=()=>sure(rm,t('確定？'),()=>{ls.del('-s'+n);redraw()})})}
$('bSave').onclick=()=>saves('s');$('tLoad').onclick=()=>saves('l');
$('bSet').onclick=menu;
/* 番外用的匯入碼：走過的結局、大家的信任、做過的事 */
function exCode(){const e=Object.keys(ls.get('-end')||{});if(!e.length)return null;let b=ls.get('-auto');if(!b)for(let i=1;i<=100;i++){const s=ls.get('-s'+i);if(s&&(!b||(s.at||0)>(b.at||0)))b=s}const f=b&&b.f||{},v={};for(const i of NPCS)if(b&&b.v&&typeof b.v[i]==='number')v[i]=Math.round(b.v[i]);return'BC1.'+btoa(JSON.stringify({e,v,f:['bowl_rei','roster_bad','solo','fever'].filter(q=>f[q])}))}
function ends(){ends0();const c=exCode(),ja=LANG==='ja';if(!c)return;const d=document.createElement('div');d.innerHTML=`<h4>${ja?'番外編への引き継ぎ':'帶到番外《七個人的七年》'}</h4><p class="hint">${ja?'このコードを番外編の「開始」画面に貼り付けてください。':'把這段匯入碼，貼到番外的「開始」畫面。'}</p><div style="display:flex;gap:8px"><input readonly aria-label="${ja?'引き継ぎコード':'匯入碼'}" style="flex:1;height:48px;padding:0 12px;border:2px solid #b9c2da;border-radius:14px;background:#fff;color:#1a2342;font:14px ui-monospace,monospace;-webkit-user-select:text;user-select:text"><button class="bt">${ja?'コピー':'複製'}</button></div>`;const i=d.querySelector('input'),b=d.querySelector('button');i.value=c;i.onfocus=()=>i.select();b.onclick=async()=>{let ok=false;try{await navigator.clipboard.writeText(c);ok=true}catch(e){i.focus();i.select();try{ok=document.execCommand('copy')}catch(_){}}toast(ok?(ja?'コピーしました':'已複製匯入碼'):(ja?'長押ししてコピーしてください':'請長按這段文字來複製'))};$('bkB').append(d)}
function ends0(){const g=ls.get('-end')||{};book(t('結局收藏'),'<p class="hint">'+Object.keys(g).length+' / '+Object.keys(ENDINGS).length+'</p><div class="en">'+Object.entries(ENDINGS).map(([k,e])=>g[k]?`<div class="got"><b>${t(e[0])}</b><span>${t(e[1])}</span>${SC['af_'+k]?`<button data-af="${k}">${t('後日談')}</button>`:''}${CG.has(k)?` <button data-cg="${k}">${t('看圖')}</button>`:''}</div>`:`<div><b>${t('？？？')}</b><span>${t('還沒有走到的結尾')}</span></div>`).join('')+'</div>'+((ls.get('-egg')||{}).cat?`<div class="en eg"><div class="got"><b>${t('四個人的畫')}</b><span>${t('在我們之前，也有人牽著手，從這裡走出去過。')}</span><button id="egv">${t('看畫')}</button></div></div>`:''));if($('egv'))$('egv').onclick=()=>{$('bk').hidden=true;Puzzles.drawing().then(()=>ends())};$('bkB').querySelectorAll('[data-cg]').forEach(b=>b.onclick=()=>{const on=!$('end').hidden,p=endK;$('bk').hidden=true;cgView(b.dataset.cg,()=>{if(on&&CG.has(p))CG.start(p);ends()})});$('bkB').querySelectorAll('[data-af]').forEach(b=>b.onclick=()=>{if(playing)save();epilogue(b.dataset.af)})}

/* ===== 存檔 ===== */
const snap=()=>{S.pos=[P.x,P.z];for(const i of NPCS)S.npc[i]=[A[i].x,A[i].z];S.at=Date.now();return JSON.parse(JSON.stringify(S))};
function save(){if(playing&&!busy)ls.set('-auto',snap())}
function load(s){after=null;tint=null;CG.stop();dress('all','');S=Object.assign(fresh(),JSON.parse(JSON.stringify(s)));for(const k in World.DOORS)World.DOORS[k].open=k in S.doors?S.doors[k]:World.DOORS[k].init;World.drawMon(!!S.f.monon);obsAct=[];
  const pl=(a,x,z)=>{Object.assign(a,{x,z,path:null,seat:null,spot:null,wt:Math.random()*3,want:null});a.c.g.position.set(x,0,z)};pl(P,...S.pos);const def={mio:[4,18],akane:[12,10],tsumugi:[12,5],reina:[24,5],ruri:[20,10],yoruko:[16,10]};for(const i of NPCS){pl(A[i],...(S.npc[i]||def[i]));A[i].on=(i==='mio'||S.ch>0)&&!(i==='mio'&&S.f.mioin&&!S.f.ctrl_open)}
  if(S.ch===0)A.mio.spot=[4,18,Wt,[4.7,18.4]],A.mio.wt=99;log=[];snapCam=true;yaw=0;playing=true;tMode=false;hideVN();$('title').hidden=true;$('end').hidden=true;$('hud').hidden=false;Sfx.bgm(S.ch===0||S.ch===3?'tense':S.ch===2?S.f.film?'sad':'tense':'calm');scanObs();
  const a=LIST.find(s=>s.kind==='auto'&&!(s.once&&S.seen[s.id])&&test(s.cond));if(a){run(a.id).then(()=>S.ch===0&&toast(t('點地板移動，點菱形標記調查。拖曳可以轉動視角。'),5200))}}
let playing=false,tMode=true;
function title(){after=null;CG.stop();playing=false;tMode=true;busy=0;hideVN();$('hud').hidden=true;$('bk').hidden=true;$('end').hidden=true;$('title').hidden=false;cast=['rin','mio'];for(const i of cast){const c=portrait(i);c.k=.5;c.act=true;c.setExpr(i==='rin'?'normal':'normal');c.pose=i==='rin'?'cross':'clasp'}$('tCont').hidden=!ls.get('-auto');$('tNew').className='bt '+($('tCont').hidden?'r':'g');Sfx.bgm('title')}
// 結局 CG：先滿版看幾秒，再浮出結局名稱；點畫面可以收起或叫回文字
let cgT=0;const cgText=v=>{clearTimeout(cgT);$('end').classList.toggle('bare',!v);CG.text(v)};
$('end').addEventListener('click',e=>{if(CG.on&&!e.target.closest('button'))cgText($('end').classList.contains('bare'))});
function cgView(k,back){const h=$('title').hidden;$('title').hidden=true;tags.hidden=true;CG.start(k);const d=document.createElement('button');d.className='cgv';d.setAttribute('aria-label',t('回到結局收藏'));d.onclick=()=>{d.remove();CG.stop();$('title').hidden=h;back()};document.body.append(d)}
function showEnd(k,seenAf){const g=ls.get('-end')||{};g[k]=1;ls.set('-end',g);playing=false;const e=ENDINGS[k];$('eN').textContent=t('結局　{n} / {m}',{n:Object.keys(g).length,m:Object.keys(ENDINGS).length});$('eA').textContent=t(seenAf?'再看一次後日談':'看後日談');$('eT').textContent=t(e[0]);$('eP').textContent=t(e[1]);$('eB').textContent=k==='E15'?'選一週重來':k==='E0'?'回到剛才':'回到選擇之前';$('eR').hidden=!!seenAf;$('eR').onclick=recap;const af=SC['af_'+k];$('eA').hidden=!af;$('eA').onclick=()=>epilogue(k);$('eB').className='bt '+(af?'g':'r');$('eB').onclick=()=>{if(k==='E15')weeks();else if(k==='E0'){const s=ls.get('-auto')||fresh();s.alert=0;load(s)}else{const s=ls.get('-auto');load(s||fresh())}};
  const who={E1:['rin'],E2:['rin','mio'],E3:['rin','mio'],E5:['rin','akane'],E6:['rin','tsumugi'],E7:['rin','reina'],E8:['rin','ruri'],E9:['rin','yoruko'],E10:['rin','mio','akane','tsumugi','reina','ruri','yoruko'],E0:['mio'],E11:['rin'],E12:['rin','mio'],E13:['rin','mio','akane','tsumugi','reina','ruri','yoruko'],E14:['mio'],E15:['rin','mio']}[k];cast=who;for(const i of who){const c=portrait(i);c.k=.2;c.act=true;c.pose=i==='rin'?'clasp':'heart';c.setExpr({E1:'sad',E2:'sad',E0:'blink',E3:i==='rin'?'shy':'happy',E10:'happy',E13:'happy',E11:'sad',E12:'smile',E14:'cry',E15:'sad'}[k]||(i==='rin'?'smile':'happy'))}endK=k;tMode=true;$('end').hidden=false;$('end').classList.toggle('cg',CG.has(k));if(CG.has(k)){CG.start(k);cgText(true);if(!seenAf){cgText(false);cgT=setTimeout(()=>cgText(true),5200)}}else{CG.stop();cgText(true)}Sfx.bgm(['E0','E1','E2','E11','E12','E14','E15'].includes(k)?'sad':'heart')}
// 後日談：不影響任何存檔
function epilogue(k){CG.stop();cgText(true);$('end').hidden=true;$('bk').hidden=true;$('title').hidden=true;endK=null;const s=fresh();s.ch=5;s.seen={p0:1,c3:1,c5:1,mio_2a:1};s.f={c1done:1,woke:1,film:1,c3done:1,c5done:1};s.follow=false;for(const i in s.v)s.v[i]=80;playing=false;S=s;obsAct=[];for(const i of NPCS)A[i].on=false;tMode=false;busy=0;log=[];
  after=()=>{after=null;ending=null;dress('all','');showEnd(k,true)};return run('af_'+k)}
// 三十天回顧：看過的事件，以及每一週錯過了幾件（不透露內容）
function recap(){const PZ={pz_books:'「誠實」的書架',pz_valves:'「勇氣」的鍋爐',pz_rings:'「寬恕」的藥櫃',pz_breaker:'監控室的電力',pz_wires:'地下的發電機',pz_steps:'舊水道的踏石',pz_liar:'四份證詞',pz_clock:'停住的大鐘',pz_pots:'溫室的五盆花',pz_piano:'完整的旋律',pz_photo:'撕碎的照片',pz_w40:'七個人的四十秒'},done=S.did,sat={mio:'澪',akane:'茜',tsumugi:'紬',reina:'玲奈',ruri:'琉璃',yoruko:'夜子'},w=Object.keys(sat).find(i=>S.f['sat_'+i]),fe=Object.keys(sat).find(i=>S.f['fest_'+i]);
  const out=Array.from({length:30},(_,i)=>i+1).filter(d=>S.f['sneak'+d]).length,g={},wk=k=>{const c=WIN[k]||SC[k].cond,d=c.match(/day[>=]=(\d+)/)||SC[k].cond.match(/day[>=]=(\d+)/);const n=d?+d[1]:/ch==4/.test(SC[k].cond)?22:/ch==3/.test(SC[k].cond)?15:1;return n<8?'第一週':n<15?'第二週':n<22?'第三週':'第四週'};
  for(const k in COST)if(!done.includes(k)&&SC[k])g[wk(k)]=(g[wk(k)]||0)+1;const li=T=>Object.keys(T).filter(k=>done.includes(k)).map(k=>`<li><b>${esc(T[k])}</b></li>`).join('')||'<li>沒有</li>';
  book('這三十天的回顧','<p class="hint">'+(w?'第一晚坐在'+sat[w]+'旁邊。':'')+(S.f.fest_all?'鳥籠祭的晚上，七個人一起過。':fe?'鳥籠祭的晚上，和'+sat[fe]+'一起過。':'')+(out?'有 '+out+' 個晚上溜出了房間。':'每天晚上都乖乖睡覺。')+'</p><h4>一起度過的時間</h4><ul class="nt">'+li(COST)+'</ul><h4>解開的機關</h4><ul class="nt">'+li(PZ)+'</ul><h4>錯過的事</h4><ul class="nt">'+(['第一週','第二週','第三週','第四週'].filter(k=>g[k]).map(k=>`<li>${k}　${g[k]} 件</li>`).join('')||'<li>一件都沒有錯過</li>')+'</ul>')}
let endK=null;$('eH').onclick=()=>{endK=null;title()};
$('tNew').onclick=()=>{Sfx.init();endK=null;load(fresh())};$('tCont').onclick=()=>{Sfx.init();const s=ls.get('-auto');if(s)load(s)};$('tEnd').onclick=ends;addEventListener('pointerdown',()=>Sfx.init());

/* ===== 標題背景 ===== */
const bgS=new THREE.Scene();function skyTex(end){const c=document.createElement('canvas');c.width=512;c.height=1024;const g=c.getContext('2d'),a=g.createLinearGradient(0,0,0,1024);(end?[[0,'#7fb6ee'],[.45,'#cfe6fb'],[1,'#fbd9e0']]:[[0,'#25386f'],[.4,'#6d90cf'],[.75,'#d3e4fa']]).forEach(q=>a.addColorStop(...q));g.fillStyle=a;g.fillRect(0,0,512,1024);const r=g.createRadialGradient(256,300,10,256,300,420);r.addColorStop(0,'rgba(255,255,255,.85)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,512,1024);return new THREE.CanvasTexture(c)}
const bgA=skyTex(false),bgB=skyTex(true),bgM=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.MeshBasicMaterial({map:bgA,depthTest:false,depthWrite:false}));bgS.add(bgM);
const flN=130,flP=new Float32Array(flN*3);for(let i=0;i<flN;i++){flP[i*3]=(Math.random()-.5)*16;flP[i*3+1]=Math.random()*15;flP[i*3+2]=(Math.random()-.5)*9}const flG=new THREE.BufferGeometry();flG.setAttribute('position',new THREE.BufferAttribute(flP,3));const flT=(()=>{const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d');g.fillStyle='#fff';g.beginPath();g.ellipse(16,16,12,9,.6,0,7);g.fill();return new THREE.CanvasTexture(c)})();const flM=new THREE.PointsMaterial({map:flT,size:.26,transparent:true,depthWrite:false}),fl=new THREE.Points(flG,flM);fl.frustumCulled=false;pS.add(fl);

/* ===== 第 28 天的燈籠、第 17 天晚上的床單 ===== */
let tint=null;const DECO={};function deco(){const show=(k,on,mk)=>{if(on&&!DECO[k])scene.add(DECO[k]=mk());if(DECO[k])DECO[k].visible=on},M=c=>new THREE.MeshBasicMaterial({color:c}),add=(g,q,c,x,y,z,o)=>{const m=new THREE.Mesh(q,M(c));m.position.set(x,y,z);g.add(m);if(o){const e=new THREE.Mesh(q,new THREE.MeshBasicMaterial({color:0x3a2530,side:THREE.BackSide}));e.position.copy(m.position);e.scale.setScalar(o);g.add(e)}return m};
  show('lamp',S.day===28,()=>{const g=new THREE.Group(),q=new THREE.SphereGeometry(.2,12,9),r=new THREE.CylinderGeometry(.09,.09,.05,10),w=new THREE.BoxGeometry(34,.02,.02);for(const z of [9.3,13.8]){add(g,w,'#5a3a3a',18,2.32,z);for(let i=0;i<15;i++){const x=2.5+i*2.25,y=2.05+Math.sin(i*1.7)*.06,m=add(g,q,['#ff9b52','#ffd27a','#ff7d6b'][i%3],x,y,z,1.14);m.scale.y=1.12;add(g,r,'#5a3030',x,y+.24,z);add(g,r,'#5a3030',x,y-.24,z)}}return g});
  show('sheet',S.day===17&&S.slot===3&&!!S.f.madeup,()=>{const g=new THREE.Group(),q=new THREE.BoxGeometry(1.9,1.5,.04);add(g,new THREE.BoxGeometry(26,.03,.03),'#6b7088',16,2.0,10.6);for(let i=0;i<7;i++)add(g,q,i%2?'#eef2fb':'#e2e8f6',5+i*3.3,1.24,10.6,1.03);return g})}

/* ===== 主迴圈 ===== */
const cp=new THREE.Vector3(),ct=new THREE.Vector3();let T=0,obT=0;
function camera(dt){const land=VW>VH;let fx=P.c.g.position.x,fz=P.c.g.position.z,d=(land?11.6:15)*zoom,pit=.90,fy=.7;if(camF){const a=camF,k=1/(a.length+($('vn').classList.contains('look')?0:1));let sx=0,sz=0;for(const q of a){sx+=q.x;sz+=q.z}if(!$('vn').classList.contains('look')){sx+=fx;sz+=fz}fx=sx*k;fz=sz*k;d*=.66;pit=.72;fy=$('vn').classList.contains('look')?.2:.7}
  const x=fx+Math.sin(yaw)*Math.cos(pit)*d,z=fz+Math.cos(yaw)*Math.cos(pit)*d,y=fy+Math.sin(pit)*d,k=snapCam?1:Math.min(1,dt*(camF?4:7));snapCam=false;cp.lerp(v3.set(x,y,z),k);ct.lerp(v3.set(fx,fy,fz),k);cam.position.copy(cp);cam.lookAt(ct)}
function step(dt){T+=dt;if(!tMode){deco();S.t+=dt;stepP(dt);if(!busy){obT-=dt;if(obT<=0){obT=1;scanObs();if(active()&&!P.path)autoRun()}for(const id of NPCS){const a=A[id];if(a.pause>0){a.pause-=dt;if(dist(a,P)<4&&!obsOf(id)&&P.want&&P.want[1]===id){a.path=null;turn(a,P.x,P.z);continue}}stepNPC(a,dt)}barks(dt)}
    for(const id in A){const a=A[id];if(busy&&a!==P)a.path=null;moveA(a,dt);const n=!busy&&a!==P&&dist(a,P)<3.2&&!obsOf(id);let h=0;if(n){h=Math.atan2(P.x-a.x,P.z-a.z)-a.r;h=Math.atan2(Math.sin(h),Math.cos(h));h=Math.abs(h)<1.7?clamp(h,-.8,.8):0;if(id==='mio'&&S.v.mio<20)h=-h*.4}a.c.lookT=h}
    if(ring.visible){ring.k-=dt*1.6;ring.material.opacity=Math.max(0,ring.k);ring.scale.setScalar(1+(1-ring.k)*.7);if(ring.k<=0)ring.visible=false}
    camera(dt);World.tick(dt,T,(INT||P).x,(INT||P).z,cam.position,S.ch===2&&!S.f.film||S.ch===3||S.ch===4?3:S.alert)}
  tickPT(dt);if(tMode){const fp=flG.attributes.position;for(let i=0;i<flN;i++){let y=fp.getY(i)-dt*(.5+i%5*.12);if(y<0)y=15;fp.setY(i,y);fp.setX(i,fp.getX(i)+Math.sin(T*.7+i)*dt*.3)}fp.needsUpdate=true;pC.position.y=7.0;pC.position.z=VH>VW?37:40;pC.lookAt(0,VH>VW?6.9:7.4,0);if(cast.length>2){const L=[[-1.35,0,0,.2],[1.35,0,0,-.2],[-3.5,.9,-7,.3],[3.4,.9,-7,-.3],[-1.9,2.5,-13,.12],[2.2,2.5,-13,-.12],[.1,1.7,-10,0]];cast.forEach((i,k)=>{const c=portrait(i),q=L[k],m=VW<VH?.8:1.35;c.act=true;c.g.position.set(q[0]*m,q[1],q[2]);c.g.rotation.y=q[3]})}else if(cast.length>1){for(const [k,i] of cast.entries()){const g=portrait(i).g;if(endK){g.position.z=0}else{g.rotation.y=k?-.62+1.1:.62-1.1;g.position.z=0}}}}}
function draw(){ren.setClearColor(0x121a30,1);ren.clear();if(CG.on){CG.draw(ren,VW,VH);return}fl.visible=tMode;if(tMode){const e=endK&&!['E1','E2','E0','E11','E12','E14','E15'].includes(endK);bgM.material.map=endK?(e||!['E0','E11','E12','E14','E15'].includes(endK)?bgB:bgA):bgA;flM.color.set(endK&&endK!=='E3'&&endK!=='E0'?0xffc4d4:0xffffff);ren.render(bgS,dimC);ren.clearDepth();ren.render(pS,pC);return}
  ren.render(scene,cam);dimM.opacity+=((cast.length?.34:0)-dimM.opacity)*.2;todM.color.lerp(todC.set(tint||TOD[S.slot][Math.min(1,S.half)]),snapCam?1:.05);ren.render(todS,dimC);if(dimM.opacity>.01)ren.render(dimS,dimC);if(cast.length){ren.clearDepth();ren.render(pS,pC)}}
let last=0,stop=false,ut=0;function loop(n){requestAnimationFrame(loop);if(stop)return;const dt=Math.min(.05,(n-last)/1000||.016);last=n;if(CG.on)CG.step(dt);else step(dt);tags.hidden=tMode||CG.on;if(!tMode)ui();draw()}
async function boot(){applyLang('zh');const ids=Object.keys(NAME);resize();for(let i=0;i<ids.length;i++){$('tMsg').textContent=t('正在喚醒七名少女… {n} / 7',{n:i+1});await new Promise(r=>setTimeout(r,16));Chars.build(ids[i])}
  $('tMsg').textContent=t('正在搭建鳥籠…');await new Promise(r=>setTimeout(r,16));World.init(scene);scene.add(ring);P=actor('rin',2,17);for(const i of NPCS){actor(i,4,17);A[i].on=i==='mio'}
  {const q=ls.get('-snd2')||(ls.get('-snd')===false?{music:false,sfx:false}:{});const ok=v=>typeof v==='number'&&v>=0&&v<=100;if(ok(q.mv))Sfx.setMusicVol(q.mv);if(ok(q.sv))Sfx.setSfxVol(q.sv);if(q.music===false)Sfx.setMusic(false);if(q.sfx===false)Sfx.setSfx(false)}title();$('tMsg').dataset.i='七名少女，三枚徽章，和一段誰都不肯說的過去。';$('tMsg').textContent=t($('tMsg').dataset.i);$('tNew').disabled=$('tEnd').disabled=$('tSet').disabled=$('tLoad').disabled=false;
  const hot=window.claude&&window.claude.hot;if(hot&&hot.snapshot){hot.snapshot(()=>({s:playing?(busy?ls.get('-auto'):snap()):null}));hot.ready&&hot.ready(d=>{if(d&&d.s)load(d.s)})}
  setInterval(save,15000);requestAnimationFrame(loop)}
boot();
window.SPOTALL={SPOT,SPOT3,SPOT4,FIN:Object.fromEntries(Object.entries(FIN).map(([k,v])=>[k,[v]]))};
return{passTime,setLang,tx,epilogue,dress,goF,get S(){return S},A,SC,LIST,run,runBody,test,load,fresh,step,draw,ui,talk,touch,title,pickScene,scanObs,showEnd,notes,menu,World,get busy(){return busy},get P(){return P},get obs(){return obsAct},set stop(v){stop=v},set fast(v){fast=v},set pick(f){pick=f},set autoPz(v){autoPz=v},set yaw(v){yaw=v},snapCam(){snapCam=true},knows}
})();
