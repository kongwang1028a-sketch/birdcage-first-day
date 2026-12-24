/* 番外《七個人的七年》引擎：行程選單、對話演出、存檔、匯入本篇 */
const GAME=(()=>{
const $=i=>document.getElementById(i),PI=Math.PI,clamp=(v,a,b)=>v<a?a:v>b?b:v;let fast=false,replay=false;const wait=ms=>new Promise(r=>setTimeout(r,replay?0:ms*(fast?.02:1)));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const NAME={rin:'凜',mio:'澪',akane:'茜',tsumugi:'紬',reina:'玲奈',ruri:'琉璃',yoruko:'夜子',chizuru:'校長'},N6=['mio','akane','tsumugi','reina','ruri','yoruko'];
const TINT={rin:'#b3273c',mio:'#4a86cf',akane:'#c9472f',tsumugi:'#3f7d53',reina:'#8a5bc7',ruri:'#1f86a3',yoruko:'#5d3f91',chizuru:'#6b6488'},VOICE={rin:330,mio:520,akane:440,tsumugi:480,reina:400,ruri:360,yoruko:300,chizuru:260};

/* ===== 行事曆：ev=早上的劇情、pm=放學後的劇情、t=群組、i=幕間、slots=這天能安排的時段 ===== */
const DAYS=[
 {d:'五月十一日　星期一',n:'晚了一個月的教室',open:1,ev:'d1',pm:'d1_pm',t:'nt_chat1',i:'in1',slots:[0,1,2]},
 {d:'五月十二日　星期二',n:'平常的日子',slots:[0,1,2]},
 {d:'五月十四日　星期四',n:'看過影片的人',ev:'d2',pm:'d2_pm',t:'nt_chat2',i:'in2',slots:[0,1,2]},
 {d:'五月十八日　星期一',n:'平常的日子',slots:[0,1,2]},
 {d:'五月二十日　星期三',n:'道歉的順序',ev:'d3',pm:'d3_pm',t:'nt_chat3',i:'in3',slots:[1,2]},
 {d:'五月二十五日　星期一',n:'考試前',slots:[0,1,2]},
 {d:'五月二十七日　星期三',n:'期中考',ev:'d4',pm:'d4_pm',t:'nt_chat4',i:'in4',slots:[1,2]},
 {d:'五月二十九日　星期五',n:'平常的日子',slots:[0,1,2]},
 {d:'六月二日　星期二',n:'交棒',ev:'d5',pm:'d5_pm',t:'nt_chat5',i:'in5',slots:[2]},
 {d:'六月五日　星期五',n:'還沒有名字的社團',ev:'d6',pm:'d6_pm',t:'nt_chat6',i:'in6',slots:[0,2]},
 {d:'七月十日　星期五',n:'公布欄上的紅線',ev:'e1',pm:'e1_pm',t:'nu_chat1',i:'jn1',slots:[0,1,2]},
 {d:'七月十五日　星期三',n:'放暑假以前',slots:[0,1,2]},
 {d:'七月二十四日　星期五',n:'夏日祭典',sum:1,ev:'e2',pm:'e2_pm',t:'nu_chat2',i:'jn2',slots:[2]},
 {d:'七月三十日　星期四',n:'回去的人',sum:1,ev:'e3',pm:'e3_pm',t:'nu_chat3',i:'jn3',slots:[2]},
 {d:'八月十二日　星期三',n:'蟬聲',sum:1,slots:[0,1,2]},
 {d:'八月二十日　星期四',n:'剩下的作業',sum:1,slots:[0,1,2]},
 {d:'九月三日　星期四',n:'三比三',ev:'e4',pm:'e4_pm',t:'nu_chat4',i:'jn4',slots:[0,1,2]},
 {d:'九月十五日　星期二',n:'平常的日子',slots:[0,1,2]},
 {d:'九月二十九日　星期二',n:'展覽的名字',ev:'e5',pm:'e5_pm',t:'nu_chat5',i:'jn5',slots:[0,2]},
 {d:'十月七日　星期三',n:'文化祭以前',slots:[0,1,2]},
 {d:'十月十日　星期六',n:'文化祭',ev:'e6',pm:'e6_pm',t:'nu_chat6',i:'jn6',slots:[2]},
 {d:'十一月十三日　星期五',n:'月曆上的一格',ev:'f1',pm:'f1_pm',t:'nv_chat1',i:'kn1',slots:[0,1,2]},
 {d:'十一月十八日　星期三',n:'模擬考',slots:[0,1,2]},
 {d:'十一月二十五日　星期三',n:'變冷的早晨',slots:[0,1,2]},
 {d:'十一月二十九日　星期天',n:'四十秒的樓梯',ev:'f2',pm:'f2_pm',t:'nv_chat2',i:'kn2',slots:[2]},
 {d:'十二月九日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'十二月二十四日　星期四',n:'凹下去的蛋糕',ev:'f3',pm:'f3_pm',t:'nv_chat3',i:'kn3',slots:[2]},
 {d:'一月一日　星期五',n:'新年的第一天',ev:'f4',pm:'f4_pm',t:'nv_chat4',i:'kn4',slots:[2]},
 {d:'一月二十日　星期三',n:'下雪的前一天',slots:[0,1,2]},
 {d:'二月五日　星期五',n:'第一封回信',ev:'f5',pm:'f5_pm',t:'nv_chat5',i:'kn5',slots:[0,2]},
 {d:'二月二十四日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'三月十二日　星期五',n:'自己的那一句',ev:'f6',pm:'f6_pm',t:'nv_chat6',i:'kn6',slots:[0,2]}];
/* 章：to 是下一章第一天的位置 */
const CHS=[{n:'第一章',t:'晚了一個月的教室',from:0,to:10},{n:'第二章',t:'拆掉，或者留下',from:10,to:21},{n:'第三章',t:'第三年的樓梯',from:21,to:32}],chOf=d=>CHS.findIndex(c=>d>=c.from&&d<c.to);
const SLOT=['早上','放學後','晚上'];
const ACT1=[
 [{k:'focus',n:'專心聽課',h:'學力＋　體力－',s:['am_focus','am_focus2']},{k:'help',n:'分組討論',h:'表達＋　學力＋',s:['am_help','am_help2']},{k:'nap',n:'補眠',h:'體力＋',s:['am_nap','am_nap2']},{k:'write',n:'在筆記角落寫字',h:'表達＋',s:['am_write','am_write2']}],
 [{k:'ramen',n:'打工：拉麵店',h:'賺最多，也最累',s:['pm_ramen','pm_ramen2','pm_ramen3'],hard:1},{k:'book',n:'打工：舊書店',h:'客人不多',s:['pm_book','pm_book2','pm_book3'],hard:1},{k:'rehab',n:'打工：復健中心',h:'收掛號證、折毛巾',s:['pm_rehab','pm_rehab2','pm_rehab3'],hard:1},{k:'lib',n:'圖書室念書',h:'學力＋',s:['pm_lib','pm_lib2','pm_lib3']},{k:'dojo',n:'道場',h:'體能＋　體力－',s:['pm_dojo','pm_dojo2'],hard:1},{k:'walk',n:'到處閒晃',h:'不知道會遇到誰',s:['pm_walk','pm_walk2','pm_walk3','pm_walk4']}],
 [{k:'study',n:'念書',h:'學力＋　睡得比較少',s:['nt_study']},{k:'chat',n:'看群組訊息',h:'大家都在'},{k:'card',n:'寫明信片',h:'100 圓　過幾天會收到回信'},{k:'sleep',n:'早點睡',h:'體力大幅＋',s:['nt_sleep']}]];

/* 第二章以後，同樣的行動換成新的場景 */
const T2={focus:['bm_focus','bm_focus2'],help:['bm_help','bm_help2'],nap:['bm_nap'],write:['bm_write','bm_write2'],ramen:['cm_ramen','cm_ramen2'],book:['cm_book','cm_book2'],rehab:['cm_rehab','cm_rehab2'],lib:['cm_lib','cm_lib2'],dojo:['cm_dojo','cm_dojo2'],walk:['cm_walk','cm_walk2','cm_walk3','cm_walk4']};
const ACT2=ACT1.map(L=>L.map(a=>T2[a.k]?{...a,s:T2[a.k]}:a));ACT2[1].splice(3,0,{k:'site',n:'打工：舊校舍',h:'搬東西、貼標籤',s:['cm_site','cm_site2','cm_site3'],hard:1});
const SUM2=[{k:'home',n:'寫暑假作業',h:'學力＋',s:['bs_home']},{k:'run',n:'陪茜晨跑',h:'體能＋　體力－',s:['bs_run'],hard:1},{k:'doc',n:'整理舊資料',h:'校史室的四個箱子',s:['bs_doc']},{k:'late',n:'睡到中午',h:'體力大幅＋',s:['bs_sleep']}];
const T3={focus:['dm_focus','dm_focus2'],help:['dm_help','dm_help2'],nap:['dm_nap'],write:['dm_write','dm_write2'],ramen:['em_ramen','em_ramen2'],book:['em_book','em_book2'],rehab:['em_rehab','em_rehab2'],lib:['em_lib','em_lib2'],dojo:['em_dojo'],walk:['em_walk','em_walk2','em_walk3','em_walk4']};
const ACT3=ACT1.map(L=>L.map(a=>T3[a.k]?{...a,s:T3[a.k]}:a));ACT3[1].splice(3,0,{k:'let',n:'寫信',h:'給四百一十七個人',s:['em_let','em_let2','em_let3']});ACT3[2]=ACT3[2].map(a=>a.k==='card'?{...a,n:'寫賀年卡'}:a);
const PC=['pc_','pd_','pg_'],RE=['re_','rf_','rg_'],acts=(x,D)=>D.sum&&x===0?SUM2:[ACT1,ACT2,ACT3][chOf(S.day)][x];

/* ===== 劇本解析 ===== */
const SC={};(()=>{let cur=null;for(const raw of (CH1+'\n'+CH2+'\n'+CH3).split('\n')){if(!raw.trim())continue;if(raw.startsWith('# ')){const p=raw.slice(2).split(' | ');cur=SC[p[0]]={id:p[0],n:p[1],lines:[]}}else cur.lines.push([raw.length-raw.trimStart().length,raw.trim()])}
 const tree=(L,i,ind)=>{const o=[];while(i<L.length&&L[i][0]>=ind){const [d,t]=L[i];let n,m;
  if(t.startsWith('- '))n={k:'opt',t:t.slice(2)};else if(t.startsWith('@if '))n={k:'if',c:t.slice(4)};else if(t==='@else')n={k:'else'};else if(t.startsWith('@ '))n={k:'cmd',a:t.slice(2).split(' ')};
  else if(t.startsWith(': '))n={k:'nar',t:t.slice(2)};else if(t.startsWith('~ '))n={k:'inn',t:t.slice(2)};else if(m=t.match(/^\* (\w+) (\w+): (.*)$/))n={k:'mon',w:m[1],e:m[2],t:m[3]};else if(m=t.match(/^\? (.+?): (.*)$/))n={k:'npc',w:m[1],t:m[2]};
  else if(m=t.match(/^(\w+)(?: (\w+))?: (.*)$/))n={k:'say',w:m[1],e:m[2]||'normal',t:m[3]};else throw Error('bad line '+t);
  i++;if('opt if else'.split(' ').includes(n.k)){if(i<L.length&&L[i][0]>d){const r=tree(L,i,L[i][0]);n.b=r[0];i=r[1]}else n.b=[]}o.push(n)}return[o,i]};
 for(const k in SC)SC[k].body=tree(SC[k].lines,0,0)[0]})();

/* ===== 狀態 ===== */
let S;const fresh=()=>({day:0,step:0,hp:80,yen:2000,study:2,body:2,word:1,v:Object.fromEntries(N6.map(i=>[i,45])),ask:0,carry:0,keep:0,f:{},seen:{},cnt:{},mail:[],sent:{},b0:[0,0],op:'op_true',one:'mio',from:'',t:0,at:0});S=fresh();
const KEY='birdcage-seven-v1',ls={get(k){try{return JSON.parse(localStorage.getItem(KEY+k))}catch(e){return null}},set(k,v){try{localStorage.setItem(KEY+k,JSON.stringify(v));return true}catch(e){return false}},del(k){try{localStorage.removeItem(KEY+k)}catch(e){}}};
const val=n=>n in S&&typeof S[n]==='number'?S[n]:n in S.v?S.v[n]:S.f[n]?1:0;
const test=c=>c.split('&').every(q=>{q=q.trim();const m=q.match(/^(\w+)\s*(>=|<=|==|<|>)\s*(\d+)$/);if(m){const a=val(m[1]),b=+m[3];return{'>=':a>=b,'<=':a<=b,'==':a===b,'<':a<b,'>':a>b}[m[2]]}return q[0]==='!'?!val(q.slice(1)):!!val(q)});
const top=()=>N6.reduce((a,b)=>S.v[b]>S.v[a]?b:a),who_=w=>w==='one'?S.one:w==='top'?top():w,fill=t=>t.replace('{one}',NAME[S.one]).replace('{top}',NAME[top()]);
const bond=(k,d)=>{k=who_(k);S.v[k]=clamp(S.v[k]+(d>0?d*(110-S.v[k])/70:d),0,100)};

/* ===== 畫面 ===== */
const wrap=$('game');let ren;try{ren=new THREE.WebGLRenderer({antialias:true})}catch(e){$('tMsg').textContent='這個瀏覽器無法顯示 3D 畫面，請換用新版的 Chrome 或 Safari。';throw e}
ren.setPixelRatio(Math.min(devicePixelRatio||1,1.75));ren.autoClear=false;wrap.append(ren.domElement);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(38,1,.1,120),pS=new THREE.Scene(),pC=new THREE.PerspectiveCamera(18,1,1,120),dimC=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
const quad=o=>{const s=new THREE.Scene(),m=new THREE.MeshBasicMaterial({depthTest:false,transparent:true,...o});s.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),m));return[s,m]},[dimS,dimM]=quad({color:0x0f1730,opacity:0}),[todS,todM]=quad({blending:THREE.MultiplyBlending});
let VW=1,VH=1;const resize=()=>{VW=wrap.clientWidth;VH=wrap.clientHeight;ren.setSize(VW,VH);for(const c of [cam,pC]){c.aspect=VW/VH;c.updateProjectionMatrix()}};addEventListener('resize',resize);
const shG=new THREE.CircleGeometry(.36,20),shM=new THREE.MeshBasicMaterial({color:0x101430,transparent:true,opacity:.3,depthWrite:false}),A={};
const TODC={day:'#ffffff',eve:'#ffd9b4',night:'#8f9be0'},DEEP={gate:-13,river:-10,field:-6};let sfx='s';const key=id=>Chars.LOOK[id+'_'+sfx]?id+'_'+sfx:id+'_s';let cur=null,tod='day',setK='gate',crew=[];
function actor(id){const q=key(id);if(A[q])return A[q];const c=Chars.make(q),s=new THREE.Mesh(shG,shM);s.rotation.x=-PI/2;s.position.y=.02;scene.add(c.g,s);return A[q]={id,c,s}}
function setStage(k,t){if(cur)scene.remove(cur);setK=k;tod=t||'day';cur=Sets.get(k,tod);scene.add(cur);scene.background=new THREE.Color(Sets.SKYC[tod][1]).multiplyScalar(['gate','river','field','street'].includes(k)?1:.25)}
function place(ids){crew=ids.map(who_);for(const i in A)A[i].c.g.visible=A[i].s.visible=false;const n=crew.length,nar=VW/VH<.8,row=nar&&n>4?Math.ceil(n/2):n;crew.forEach((id,i)=>{const a=actor(id),r=Math.floor(i/row),m=Math.min(row,n-r*row),j=i-r*row,gap=nar?.82:Math.min(1.25,7/n),x=(j-(m-1)/2)*gap+(r?gap*.35:0),z=.6-r*.95+(j%2)*.18;a.c.g.position.set(x,0,z);a.s.position.set(x,.02,z);a.c.g.rotation.y=-x*.09;a.c.g.visible=a.s.visible=true;a.c.setExpr('normal')})}
const cp=new THREE.Vector3(0,2,9),ct=new THREE.Vector3(0,1.2,0);let snapCam=true,hubOn=false;
function camera(dt){const nar=VW/VH<.8,d=nar?9.6:8.2,y=nar?2.5:2.2;const k=snapCam?1:Math.min(1,dt*3);snapCam=false;cp.lerp(new THREE.Vector3(Math.sin(T*.12)*.12,y,d),k);ct.lerp(new THREE.Vector3(0,nar?hubOn?.55:1.35:1.35,-.6),k);cam.position.copy(cp);cam.lookAt(ct)}

/* ===== 對話演出 ===== */
const PT={};let cast=[],busy=0,auto=false,skip=false,log=[],T=0;const portrait=id=>PT[key(id)]||(PT[key(id)]=(c=>{c.who=id;c.g.visible=false;c.px=0;c.k=0;pS.add(c.g);return c})(Chars.make(key(id),{portrait:true})));
function stage(id,e){if(!cast.includes(id)){cast.push(id);if(cast.length>2)cast.splice(cast.findIndex(c=>c!==id&&c!=='rin')<0?0:cast.findIndex(c=>c!==id&&c!=='rin'),1)}for(const i of cast){const c=portrait(i);c.act=i===id;if(i===id)c.setExpr(e)}const c=portrait(id);c.pose={shy:'heart',cry:'heart',think:'chin'}[e]||Chars.LOOK[key(id)].pose;if(A[key(id)])A[key(id)].c.setExpr(e)}
const unstage=()=>{cast=[];for(const i in PT)PT[i].talk=false};
function tickPT(dt){const n=cast.length,w=clamp(VW/VH*3.1,1.25,3.6),ord=cast.includes('rin')?['rin',...cast.filter(i=>i!=='rin')]:cast;for(const id in PT){const c=PT[id],i=key(c.who)===id?ord.indexOf(c.who):-1,on=i>=0;c.k+=((on?1:0)-c.k)*Math.min(1,dt*9);c.g.visible=on;if(!on){c.k=0;continue}const tx=n<2?0:(i?1:-1)*w;if(c.k<.12)c.px=tx+(tx>=0?1.2:-1.2);c.px+=(tx-c.px)*Math.min(1,dt*9);const a=c.act?1:.62,q=c.uni.amb.value;q.r+=(a-q.r)*Math.min(1,dt*10);q.g=q.r;q.b=q.r*1.02;c.g.position.set(c.px,c.act?.06:-.12,c.act?.8:-.8);c.g.rotation.y=n<2?.12:(i?-.34:.34);c.update(dt)}
 const H=VH<560?11.2:12.6;pC.position.set(0,7.75,H/2/Math.tan(pC.fov*PI/360));pC.lookAt(0,7.75,0)}
let tap=null;const onTap=()=>{if($('bk').hidden)tap&&tap()};$('vn').onclick=e=>{if(!e.target.closest('button'))onTap()};
addEventListener('keydown',e=>{if(!$('vn').hidden&&$('bk').hidden&&(e.key===' '||e.key==='Enter')&&document.activeElement.tagName!=='BUTTON'){e.preventDefault();onTap()}if(e.key==='Escape')$('bk').hidden=true});
const setSkip=v=>{skip=v;$('vSkip').classList.toggle('on',v);if(v)onTap()};$('vAuto').onclick=()=>{auto=!auto;$('vAuto').classList.toggle('on',auto);if(auto)onTap()};$('vSkip').onclick=()=>setSkip(!skip);$('vLog').onclick=()=>{book('紀錄','<div class="lg">'+log.map(l=>`<p>${l[0]?`<b>${esc(l[0])}</b>`:''}${esc(l[1])}</p>`).join('')+'</div>');$('bkB').scrollTop=1e6};
let dark=false;async function darken(ms=430){if(dark&&!replay)return;$('vn').hidden=true;$('hub').hidden=true;hubOn=false;unstage();$('fade').classList.add('on');dark=true;await wait(ms)}
async function lighten(){if(!dark||replay)return;snapCam=true;await wait(80);$('fade').classList.remove('on');dark=false;await wait(240)}
const hold=n=>new Promise(r=>{let h;const f=()=>{clearTimeout(h);tap=null;r()};tap=f;if(auto)h=setTimeout(function g(){$('bk').hidden?f():h=setTimeout(g,600)},900+n*75)});
// 回標題或讀檔之後，舊的對話要馬上停下來
let runId=0;class Stop extends Error{}const alive=my=>{if(my!==runId)throw new Stop()};
/* 隨時存檔：存下這一段開始時的狀態、做過的選擇和目前是第幾句。讀檔時在黑幕後快速重演到同一句 */
let base=null,done=[],todo=[],pos=0,goal=0;const mark=()=>{if(replay&&pos>=goal)replay=false;pos++},snap=()=>({...JSON.parse(base||JSON.stringify(S)),t:S.t,at:Date.now(),rp:[...done],pos:Math.max(0,pos-1)});
const took=v=>{done.push(v);return v};
async function line(kind,who,e,text){const my=runId;text=fill(text);mark();await lighten();alive(my);$('vn').hidden=false;if(chatOn&&(kind==='say'||kind==='nar'))return bubble(kind,who,text);
 const b=$('box');b.hidden=false;b.className={nar:'nar',mon:'mon',inn:'inn'}[kind]||'';const w=$('who');w.hidden=kind==='nar'||kind==='inn';if(kind==='npc'){w.textContent=who;w.style.background='#59627e';for(const i of cast)portrait(i).act=false}else if(kind!=='nar'){w.textContent=NAME[who];w.style.background=TINT[who];b.style.setProperty('--c',TINT[who])}
 if(kind==='mon'){cast=[who];stage(who,e)}else if(kind==='say')stage(who,e);else if(kind!=='npc')for(const i of cast)portrait(i).act=kind==='inn'&&i==='rin';
 log.push([kind==='nar'?'':kind==='npc'?who:NAME[who],text]);if(log.length>150)log.shift();
 const p=$('txt'),ch=[...text];p.classList.remove('done');$('next').hidden=true;const c=kind==='say'&&PT[key(who)];if(c)c.talk=true;
 if(!(skip||fast||replay)){let cut=false;p.textContent='';tap=()=>{cut=true};for(let i=0;i<ch.length&&!cut&&!skip;i++){p.textContent+=ch[i];if(kind==='say'&&i%3===0)Sfx.play('blip',VOICE[who]*(.95+Math.random()*.1));await wait('，。、…！？—'.includes(ch[i])?95:kind==='mon'?38:30);alive(my)}}
 p.textContent=text;p.classList.add('done');if(c)c.talk=false;$('next').hidden=false;if(fast)return;if(replay)return alive(my);if(skip){await wait(45);return alive(my)}await hold(ch.length);alive(my);Sfx.play('tap')}
let pick=null;async function choose(L){const my=runId;if(replay&&todo.length&&pos<goal){pos++;const i=took(todo.shift()),o=L[i]||L[0];log.push(['▸',o.t]);return o}mark();await lighten();alive(my);setSkip(false);if(pick)return pick(L);if(playing)ls.set('-auto',snap());$('vn').hidden=false;return new Promise(r=>{const c=$('ch');c.innerHTML='';c.classList.toggle('low',chatOn);$('chL').style.paddingBottom=chatOn?L.length*66+30+'px':'';$('chL').scrollTop=1e6;L.forEach(o=>{const b=document.createElement('button');b.textContent=o.t;b.onclick=ev=>{ev.stopPropagation();c.innerHTML='';$('chL').style.paddingBottom='';Sfx.play('tap');log.push(['▸',o.t]);took(L.indexOf(o));r(o)};c.append(b)})})}
/* 群組訊息 */
let chatOn=false;function chatStart(){document.querySelector('#chat header').textContent=S.day<9?'鳥籠':'鳥籠會';chatOn=true;unstage();$('box').hidden=true;$('chat').hidden=false;$('chL').innerHTML=''}function chatEnd(){chatOn=false;$('chat').hidden=true}
async function bubble(kind,who,text){const d=document.createElement('div');d.className=kind==='nar'?'cn':who==='rin'?'cb me':'cb';if(kind==='nar')d.textContent=text;else{d.innerHTML=(who==='rin'?'':`<b style="color:${TINT[who]}">${NAME[who]}</b>`)+`<span>${esc(text)}</span>`}log.push([kind==='nar'?'':NAME[who],text]);$('chL').append(d);$('chL').scrollTop=1e6;if(!replay)Sfx.play('blip',620);const my=runId;if(fast)return;if(replay)return alive(my);if(skip)await wait(60);else await hold(text.length);alive(my)}

async function card(a,b,c='#e0503f',ms=1900){if(replay)return;const my=runId,q=$('inter');q.style.setProperty('--c',c);q.innerHTML=`<b>${esc(a)}</b><span>${esc(b)}</span>`;q.classList.add('on');await wait(skip?400:ms);q.classList.remove('on');await wait(skip?60:380);alive(my)}
const ROOMOF={mio:['room','night'],yoruko:['room','night'],reina:['hallroom','night'],ruri:['room','night'],akane:['field','eve'],tsumugi:['club','night']};
async function body(L){const my=runId;for(let i=0;i<L.length;i++){alive(my);const n=L[i];
 if(n.k==='say')await line('say',who_(n.w),n.e,n.t);else if(n.k==='opt'){const g=[n];while(L[i+1]&&L[i+1].k==='opt')g.push(L[++i]);const o=await choose(g);await body(o.b)}
 else if(n.k==='if'){const ok=test(n.c),el=L[i+1]&&L[i+1].k==='else'?L[++i]:null;if(ok)await body(n.b);else if(el)await body(el.b)}
 else if(n.k==='cmd')await cmd(n.a);else await line(n.k,n.k==='inn'?'rin':n.w||'',n.e||'think',n.t)}}
async function cmd([c,x,...r]){if(/^[+-]\w+$/.test(c))return bond(c.slice(1),(c[0]==='+'?1:-1)*x);
 switch(c){case 'dress':await darken();sfx=x;place([]);break;case 'set':await darken();setStage(x,r[0]);place([]);break;case 'who':await darken();place([x,...r]);break;case 'bgm':Sfx.bgm(x);break;case 'sfx':Sfx.play(x);break;
 case 'st':S[x]=Math.min(99,S[x]+ +r[0]);break;case 'hp':S.hp=clamp(S.hp+ +x,0,100);break;case 'yen':S.yen=Math.max(0,S.yen+ +x);break;case 'ask':S.ask+=+x;break;case 'carry':S.carry+=+x;break;case 'keep':S.keep+=+x;break;
 case 'all':for(const i of N6)bond(i,+x);break;case 'flag':S.f[x]=1;break;case 'chat':await lighten();chatStart();break;
 case 'inter':await darken(650);await card(NAME[x],r.join(' '),TINT[x]);setStage(...ROOMOF[x]);place([x]);break;
 case 'relay':{S.f.relay_ok=await game(()=>timing('交棒',['第二棒　→　凜','凜　→　下一棒'],'跑者進到藍色的交接區時，按下去。','接棒！',.7,.9))>=1?1:0;break}
 case 'shoot':{S.f.shoot_ok=await game(()=>timing('射擊',['第一發','第二發','第三發'],'準星移到藍色的範圍時，按下去。','射擊！',.55,.72))>=2?1:0;break}
 case 'tune':{S.f.tune_ok=await game(tune)?1:0;break}
 case 'boards':{S.f.boards_ok=await game(boards)?1:0;break}
 case 'chapter':S.f.ch1=1;break;default:throw Error('cmd '+c)}}
/* 小遊戲的結果也要記下來 */
const game=async f=>{if(replay&&todo.length)return took(todo.shift());replay=false;await lighten();$('vn').hidden=true;unstage();return took(pick?9:await f())};
async function play(id){if(!SC[id])throw Error('no scene '+id);S.seen[id]=1;await body(SC[id].body);chatEnd()}

/* ===== 小遊戲：交棒 ===== */
function timing(title,NAMES,hint,btn,lo,hi){return new Promise(done=>{let k=0,ok=0,x=0,live=false,last=0,sp=.62,raf,tm;$('pzT').textContent=title;$('pz').hidden=false;
 const fin=v=>{live=false;cancelAnimationFrame(raf);clearTimeout(tm);$('pz').hidden=true;done(v)};$('pzX').onclick=()=>fin(9);
 const go=()=>{x=0;sp=.52+k*.12;live=true;last=performance.now();$('pzB').innerHTML=`<p class="pls">${NAMES[k]}</p><p class="hint">${hint}</p><div class="lv"><u style="left:${(lo+hi)*50}%;width:${(hi-lo)*100}%"></u><i id="rl"></i></div><button class="bt r" id="rb" style="width:100%;min-height:64px;font-size:20px">${btn}</button><div class="rw"><button class="bt g" id="rs">跳過</button></div>`;$('rb').onclick=()=>{if(live)stop()};$('rs').onclick=()=>fin(9);raf=requestAnimationFrame(f)};
 const stop=()=>{live=false;const g=x>=lo&&x<=hi;if(g)ok++;Sfx.play(g?'pick':'bad');document.querySelector('#pzB .pls').textContent=g?'剛剛好！':x<lo?'太早了！':'太晚了！';k++;tm=setTimeout(()=>k<NAMES.length?go():fin(ok),850)};
 const f=n=>{if(!live)return;x+=(n-last)/1000*sp;last=n;$('rl').style.left=Math.min(100,x*100)+'%';if(x>=1)return stop();raf=requestAnimationFrame(f)};go()})}
/* 調整錄音：把旋鈕轉到聽得最清楚的地方 */
function tune(){return new Promise(done=>{const goal=[22,71,46][S.t|0?(S.t|0)%3:0],fin=v=>{$('pz').hidden=true;done(v)};$('pzT').textContent='海風裡的聲音';$('pz').hidden=false;$('pzX').onclick=()=>fin(9);let miss=0;
 $('pzB').innerHTML=`<p class="hint">慢慢轉動旋鈕，波形最整齊的地方，就是聲音最清楚的地方。</p><svg id="tuW" viewBox="0 0 320 110" style="width:100%;border-radius:14px;background:#1a2342"><path fill="none" stroke="#8fd0ff" stroke-width="2.4"/></svg><p class="pls" id="tuL" style="margin:10px 0 4px"></p><input class="vr" id="tuR" type="range" min="0" max="100" value="${goal>50?8:92}" aria-label="旋鈕" style="width:100%;height:44px;accent-color:#b3273c"><button class="bt r" id="tuB" style="width:100%;min-height:58px;font-size:18px">就是這裡</button><div class="rw"><button class="bt g" id="tuS">跳過</button></div>`;
 const R=$('tuR'),P=$('tuW').firstChild,draw=()=>{const d=Math.min(1,Math.abs(R.value-goal)/34);let h='';for(let x=0;x<=320;x+=3){const v=Math.sin(x/13)*26*Math.sin(x/320*Math.PI)*(1-d*.75)+(Math.sin(x*7.3+R.value*3.1)+Math.sin(x*3.7+R.value*1.7))*20*d;h+=(x?'L':'M')+x+' '+(55+v).toFixed(1)}P.setAttribute('d',h);R.style.setProperty('--p',R.value+'%');$('tuL').textContent=d<.13?'「……幫我擋風的那個孩子……」':d<.4?'「……擋……的那個……」':'沙沙……沙……'};R.oninput=draw;draw();
 $('tuB').onclick=()=>{if(Math.abs(R.value-goal)<=4){Sfx.play('pick');fin(9)}else{Sfx.play('bad');if(++miss>=3)fin(0);else toast('還有一點雜音')}};$('tuS').onclick=()=>fin(9)})}
/* 展板排順序：看牆上的刻痕數 */
function boards(){const B=[['打破的碗',2],['影片放完的早晨',8],['停電的夜晚',14],['七堂課',24],['牢裡的祭典',28]];return new Promise(done=>{const fin=v=>{$('pz').hidden=true;done(v)};$('pzT').textContent='展板的順序';$('pz').hidden=false;$('pzX').onclick=()=>fin(true);let mix=[2,4,0,3,1],on=[],miss=0;
 const tally=n=>{let h='',x=4;for(let i=0;i<n;i++){h+=i%5===4?`<path d="M${x-25} 17 L${x-3} 3"/>`:`<path d="M${x} 2 V18"/>`;x+=i%5===4?6:6}return`<svg viewBox="0 0 190 20" width="190" height="20" fill="none" stroke="currentColor" stroke-width="2.200" aria-label="刻痕 ${n} 道">${h}</svg>`};
 const draw=()=>{$('pzB').innerHTML=`<p class="hint">每塊展板的角落，都畫著那一天的刻痕。從最早的開始，依序點選。</p><div class="bdL">${mix.map(i=>`<button data-i="${i}" class="${on.includes(i)?'on':''}"><b>${on.includes(i)?on.indexOf(i)+1:''}</b><span>${B[i][0]}<br>${tally(B[i][1])}</span></button>`).join('')}</div><div class="rw"><button class="bt g" id="bdS">跳過</button></div>`;$('bdS').onclick=()=>fin(true);$('pzB').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(on.includes(i))return;if(i===on.length){on.push(i);Sfx.play('pick');draw();if(on.length===5)setTimeout(()=>fin(miss<2),700)}else{miss++;on=[];Sfx.play('bad');draw();toast('順序不對，從頭再排一次')}})};draw()})}

/* ===== 一天的流程：step 依序往前，存檔就存在每次安排行程的時候 ===== */
const plan=d=>{const D=DAYS[d],L=[];if(d===0)L.push(['s','op']);L.push(['mail']);if(D.ev)L.push(['s',D.ev]);if(D.slots.includes(0))L.push(['hub',0]);if(D.pm)L.push(['s',D.pm]);if(D.slots.includes(1))L.push(['hub',1]);L.push(['hub',2]);if(D.i)L.push(['s',D.i]);return L};
let playing=false;
async function go(){const id=++runId;playing=true;busy=1;try{while(S.day<DAYS.length){const D=DAYS[S.day],L=plan(S.day);
  if(S.step===0){await darken();skip=false;setSkip(false);const C=CHS[chOf(S.day)];if(C.from===S.day){S.hp=Math.max(S.hp,85);S.b0=[S.ask,S.carry];if(S.day){S.sent={};S.cnt={};if(S.from.includes('五十三封信'))S.f.i_letters=1}await card(C.n,C.t,'#4a86cf',2300)}await card(D.d,D.n);if(id!==runId)return;if(S.f.sick&&!D.ev){delete S.f.sick;await play('sick');S.step=L.findIndex(q=>q[0]==='hub'&&q[1]===2)}Sfx.bgm(['calm','title'][S.day%2])}
  while(S.step<L.length){if(id!==runId)return;const [k,x]=L[S.step];base=JSON.stringify(S);done=[];pos=0;
   if(k==='s')await play(x==='op'?S.op:x);else if(k==='mail'){if(!Array.isArray(S.mail))S.mail=S.mail?['re_'+S.mail]:[];if(S.mail.length&&!DAYS[S.day].sum){const q=S.mail.shift(),m=q.slice(3);setStage('class','day');place(['rin',...(m==='mio'||m==='yoruko'?[m]:m==='tsumugi'?[]:[m])]);await play(q)}}else await hub(x);
   if(id!==runId)return;S.step++}
  if(S.hp<=6)S.f.sick=1;S.day++;S.step=0;save();const e=CHS.findIndex(c=>c.to===S.day);if(e>=0){await darken();return chapterEnd(e)}}
  }catch(e){if(!(e instanceof Stop))console.error(e)}}
const save=()=>{S.at=Date.now();ls.set('-auto',S)};const canSave=()=>playing&&!dark&&$('pz').hidden&&(hubOn||!$('vn').hidden);
const STAGE=[['class','day'],['corr','eve'],['room','night']];
function bars(){const D=DAYS[S.day];$('hDate').textContent=D.d;$('hSlot').textContent=D.sum&&hubS===1?'下午':SLOT[hubS];$('hHp').style.width=S.hp+'%';$('hHp').parentNode.classList.toggle('low',S.hp<30);$('hN').innerHTML=[['學力',S.study],['體能',S.body],['表達',S.word]].map(q=>`<span>${q[0]}<b>${q[1]}</b></span>`).join('')+`<span>零用錢<b>${S.yen}</b>圓</span>`}
let hubS=0,plan_=null;
async function hub(x){hubS=x;chatEnd();await darken();sfx='s';const D=DAYS[S.day];setStage(...(D.sum&&x===0?['room','day']:D.sum&&x===1?['street','eve']:STAGE[x]));place(['rin']);save();
 for(;;){const a=await menu(x,D);if(a.k==='chat'){await darken();setStage('room','night');place(['rin']);await play(D.t);return}
  if(a.k==='card'){const L=N6.filter(i=>!S.sent[i]).map(i=>({t:'寫給'+NAME[i],i}));L.push({t:'還是算了',i:null});$('hub').hidden=true;const o=await choose(L);if(!o.i){$('vn').hidden=true;continue}S.sent[o.i]=1;S.yen-=100;if(!Array.isArray(S.mail))S.mail=S.mail?['re_'+S.mail]:[];S.mail.push(RE[chOf(S.day)]+o.i);await darken();place(['rin']);await play(PC[chOf(S.day)]+o.i);S.hp=clamp(S.hp+18,0,100);return}
  const n=S.cnt[a.k]=(S.cnt[a.k]||0)+1;const b={...S};await play(a.s[(n-1)%a.s.length]);const q=[['學力','study'],['體能','body'],['表達','word']].filter(z=>S[z[1]]>b[z[1]]).map(z=>`${z[0]} +${S[z[1]]-b[z[1]]}`);if(S.yen!==b.yen)q.push(`零用錢 ${S.yen>b.yen?'+':''}${S.yen-b.yen}`);if(S.hp!==b.hp)q.push(`體力 ${S.hp>b.hp?'+':''}${S.hp-b.hp}`);if(q.length)toast(q.join('　'));return}}
const usable=(a,D)=>a.k==='chat'?!!D.t:a.k==='card'?S.yen>=100&&N6.some(i=>!S.sent[i]):!(a.hard&&S.hp<20);
function menu(x,D){return new Promise(async r=>{if(replay&&todo.length&&pos<goal){pos++;const k=took(todo.shift());return r(acts(x,D).find(a=>a.k===k)||acts(x,D)[0])}mark();const L=acts(x,D).filter(a=>a.k!=='chat'||D.t);if(pick){await null;const U=L.filter(a=>usable(a,D));return r(pick(U.map(a=>({...a,t:a.n}))))}
 $('vn').hidden=true;$('hub').hidden=false;hubOn=true;bars();$('hA').innerHTML='';$('hQ').textContent=D.sum&&x===0?'暑假的早上，要做什麼？':['上課的時候，要做什麼？',D.sum?'下午，要去哪裡？':'放學以後，要去哪裡？','睡前，還有一點時間。'][x];for(const a of L){const ok=usable(a,D),b=document.createElement('button');b.disabled=!ok;b.innerHTML=`<b>${a.n}</b><small>${ok?a.h:a.hard?'體力不夠，今天先休息':a.k==='card'?S.yen<100?'零用錢不夠':'每個人都寫過了':a.h}</small>`;b.onclick=()=>{Sfx.play('tap');$('hub').hidden=true;hubOn=false;took(a.k);r(a)};$('hA').append(b)}await lighten()})}

/* ===== 章末 ===== */
const LAST3={mio:['澪看完了一本舊日記。最後一頁，她看了很久。','澪桌上的書，書名朝著上面了。','澪有一個想去的地方。她還沒有說。'],akane:['茜跟國一的自己說了，可以動了喔。','茜的新鞋，已經有一點髒了。她很得意。','茜說她想贏。說的時候，眼睛沒有閃開。'],tsumugi:['紬的口袋裡，有一條淡紫色的手帕。','紬把自己的名字，寫在了報名表上。','紬看見了妳站在海報前面。她沒有說。她在等。'],reina:['玲奈端著兩碗麵，走得又穩又快。','玲奈考了第十名。她說，這也是前十名。','玲奈的手很冰。可是，她先伸出來了。'],ruri:['琉璃的資料夾裡，不是零了。','琉璃把那十四秒的安靜，留在錄音裡。','琉璃的胸口，存了一張賀年卡。容量不明。'],yoruko:['夜子走完了十四階。','夜子下樓梯之前，停下來的時間，變短了。','夜子說，左邊那一側，今年開放預約。']};
const LAST2={mio:['澪在台上說話的時候，手裡握著紙星星。','澪有一件事，還沒有告訴妳。她說，先讓她一個人看一下。','澪不再只看妳的臉色了。她開始看很多人，看得很仔細。'],akane:['茜把「樓梯」那兩個字，留在紙上，沒有擦掉。','茜輸給了別人。隔天早上，她還是六點起床。','茜難過的時候，會來敲妳的窗戶。帶著兩支冰。'],tsumugi:['紬保管著一張鋼筆寫的紙。','紬問過了一個人。還有好幾個人要問。','紬的稿紙第一頁，換了一句新的獻詞。'],reina:['玲奈對父親說了一個字。她還沒有告訴任何人。','玲奈端拉麵，已經不會打翻了。','玲奈把冰分成兩半，說只是因為會融化。'],ruri:['琉璃的新資料夾，還是空的。','琉璃的資料夾，存進了第一段聲音。','琉璃說，四百一十七個人，一個一個來。'],yoruko:['夜子在右邊最下面的字上，畫了一條線。','夜子寫了一個「等」。她說，還不是「留」喔。','夜子說了「明年」。說完以後，自己嚇了一跳。']};
const LAST={mio:['澪說話的時候，還會先看妳的臉色。','澪開始會說「不是」和「我想」了。','澪說，凜搬不動的時候，她要第一個知道。'],akane:['茜總是很有精神。有精神得有一點用力。','茜早上六點半去拔草，回來的時候鞋子上都是泥巴。','茜跑到一半，會回頭看妳有沒有跟上。然後笑。'],tsumugi:['紬的筆記本，還是抱得很緊。','紬寫下來的字，塗黑的地方變少了。','紬把筆記本攤開來，放在妳看得見的地方。'],reina:['玲奈說她只是路過。每天都路過。','玲奈學會了用熨斗。燙壞了一條手帕。','玲奈的早安，已經不會結巴了。'],ruri:['琉璃在群組裡，只回「已讀」。','琉璃的資料夾裡，多了很多「沒有事」的檔案。','琉璃靠在妳的肩膀旁邊睡著，三十七分鐘，沒有設鬧鐘。'],yoruko:['夜子說「請等我」的時候，還像在開玩笑。','夜子走了一百零一步。她說，是數錯了。','夜子把女鬼的故事，說到了找到工作的那一天。']};
function chapterEnd(e){playing=false;busy=0;chatEnd();sfx='s';const last=e===CHS.length-1,C=CHS[e],ask=S.ask-S.b0[0],carry=S.carry-S.b0[1],f=S.f;f['done'+(e+1)]=1;S.at=Date.now();ls.set('-auto',S);ls.set('-ch'+(e+1),S);
 const rin=[[carry>ask?'這一個月，凜又扛了不少東西。袖子被澪拉住過好幾次。':ask>=9?'凜開口之前，會先看看旁邊。大家都發現了。':'凜走得比以前慢一點。有時候快，有時候，會想起來要等。',f.pres_all?'社長：御堂凜。備註：副社長，白瀨澪，自願。':f.pres_two?'規則第一條：社長不得單獨作業。違反者，請吃拉麵。':'社長那一格的字，寫得比平常小，旁邊留了位置。','關於山上的舊校舍，'+(f.say_keep?'妳說過，有些地方想留下來。':f.say_tear?'妳說過，欄杆一根都不要留。':'妳說過，要先回去問大家。')],
  [carry>ask?'凜還是常常跑到大家的前面去。跑到一半，會停下來看看後面。':ask>=8?'三比三的時候，凜沒有急著數票。':'凜還不知道答案。她第一次，沒有因為不知道而覺得丟臉。',f.talk_keep?'在理事面前，妳請他們留下一個小小的地方。':f.talk_tear?'在理事面前，妳說，請讓我們自己來拆。':'在理事面前，妳要的是時間。','那張大紙上，妳的名字寫在「'+(f.mark_keep?'留':f.mark_tear?'拆':'等')+'」。投票延到了明年春天。'],
  [carry>ask?'凜還是會先跑出去。可是現在，有六個人知道怎麼拉住她。':ask>=8?'凜學會了先問。也學會了，問完以後，自己說。':'凜說完自己的那一句以後，轉過了頭。',f.turn?'在那個樓梯上，妳轉過身，看見了她。':f.behind?'在那個樓梯上，妳走在她的後面，一直看著。':'在那個樓梯上，她拉住了妳的袖子。',f.b_keep?'舊校舍留下了鐘塔、保健室和三間牢房。七號牢房在裡面。':f.b_tear?'舊校舍會全部拆掉。在那之前，有一年的時間，可以把它看完。':'舊校舍留下了鐘塔。其他的，有半年的時間記錄下來。']][e],T=[LAST,LAST2,LAST3][e];
 $('eC').textContent='高中篇　'+C.n+'　完';$('eN').textContent=C.t;$('eB').innerHTML=rin.map(q=>`<p>${q}</p>`).join('')+`<ul>${N6.map(i=>`<li><b style="color:${TINT[i]}">${NAME[i]}</b>${T[i][S.v[i]<56+e*5?0:S.v[i]<70+e*5?1:2]}</li>`).join('')}</ul>`;
 $('eM').textContent=last?'下一章還在準備中。這份進度已經保存，之後可以接著玩。':'';$('eGo').hidden=last;if(!last)$('eGo').textContent='繼續'+CHS[e+1].n;$('eH').className='bt '+(last?'r':'g');$('end').hidden=false;$('hub').hidden=$('vn').hidden=true;setStage('club','eve');place(['rin',...N6]);unstage();dark=true;lighten();Sfx.bgm('heart')}

/* ===== 匯入本篇 ===== */
const SRC=[['birdcage-month-v1','三十天版'],['birdcage-days-demo-v1','七天版'],['birdcage-first-day-v1','本篇']],ENDN={E1:'一個人的正義',E2:'學校見',E3:'小雪落在掌心',E5:'終點線',E6:'沒有句點的信',E7:'三句話',E8:'真的嗎？',E9:'後半段的旋律',E10:'七個人的開學典禮',E11:'粉筆寫下的「騙人」',E12:'溫柔的遺忘',E13:'五十三封信',E14:'最後一個謊'};
const OPEN={E1:'op_alone',E2:'op_see',E3:'op_one',E5:'op_one',E6:'op_one',E7:'op_one',E8:'op_one',E9:'op_one',E10:'op_true',E11:'op_rin',E12:'op_forget',E13:'op_true',E14:'op_mio'},ONE={E3:'mio',E5:'akane',E6:'tsumugi',E7:'reina',E8:'ruri',E9:'yoruko'};
const raw=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
function sources(){const L=[];for(const [k,n] of SRC){const e=raw(k+'-end');if(!e)continue;const E=Object.keys(e).filter(q=>ENDN[q]);if(!E.length)continue;let best=raw(k+'-auto');if(!best)for(let i=1;i<=100;i++){const s=raw(k+'-s'+i);if(s&&(!best||(s.at||0)>(best.at||0)))best=s}L.push({n,e:E,v:best&&best.v||{},f:best&&best.f?Object.keys(best.f):[]})}return L}
function decode(t){try{const m=String(t).trim().match(/^BC1\.([A-Za-z0-9+/=]+)$/);if(!m)return null;const o=JSON.parse(atob(m[1])),e=(o.e||[]).filter(q=>ENDN[q]);if(!e.length)return null;const v={};for(const i of N6)if(typeof(o.v||{})[i]==='number'&&isFinite(o.v[i]))v[i]=clamp(o.v[i],0,100);return{n:'匯入碼',e,v,f:Array.isArray(o.f)?o.f.filter(q=>/^\w{1,24}$/.test(q)):[]}}catch(e){return null}}
function begin(src,k){replay=false;S=fresh();if(src){S.op=OPEN[k];if(k==='E13')S.f.i_letters=1;S.one=ONE[k]||'mio';S.from=src.n+'・'+ENDN[k];for(const i of N6){const v=src.v[i];S.v[i]=Math.round(30+.35*(typeof v==='number'?v:43))}if(ONE[k])S.v[ONE[k]]=Math.min(72,S.v[ONE[k]]+6);for(const q of ['bowl_rei','roster_bad','solo','fever'])if(src.f.includes(q))S.f['i_'+q]=1}$('bk').hidden=true;$('title').hidden=true;$('end').hidden=true;log=[];go()}
function start(){const L=sources();book('從哪裡開始',`<p class="hint">可以接著本篇走到的結局。大家對凜的信任，會跟著一起過來。</p>${L.map((s,i)=>`<h4>${s.n}</h4><div class="pkL">${s.e.map(k=>`<button data-s="${i}" data-k="${k}">${ENDN[k]}</button>`).join('')}</div>`).join('')||'<p class="hint">這個瀏覽器裡，沒有找到本篇的結局紀錄。</p>'}<h4>用匯入碼</h4><p class="hint">在本篇的「結局收藏」可以複製匯入碼，貼到這裡。</p><div class="cd"><input id="cdI" aria-label="匯入碼" placeholder="BC1.…" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="bt" id="cdB">讀取</button></div><div id="cdL"></div><h4>不匯入</h4><button class="bt g" id="stN" style="width:100%">從統一的數值開始</button>`);
 const wire=(q,arr)=>q.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>begin(arr[+b.dataset.s],b.dataset.k));wire($('bkB'),L);$('stN').onclick=()=>begin();$('cdB').onclick=()=>{const o=decode($('cdI').value);if(!o){$('cdL').innerHTML='<p class="hint" role="alert" style="color:#b3273c;margin-top:10px">這個匯入碼讀不出來。請從本篇重新複製一次，要包含開頭的「BC1.」。</p>';return}$('cdL').innerHTML=`<div class="pkL" style="margin-top:10px">${o.e.map(k=>`<button data-s="0" data-k="${k}">${ENDN[k]}</button>`).join('')}</div>`;wire($('cdL'),[o])}}

/* ===== 面板 ===== */
function toast(s,ms=2800){const d=document.createElement('div');d.textContent=s;$('toast').append(d);setTimeout(()=>d.remove(),ms)}
function book(t,h){$('bkT').textContent=t;$('bkB').innerHTML=h;$('bk').hidden=false;$('bkB').scrollTop=0}$('bkX').onclick=()=>{$('bk').hidden=true};
const row=(n,id)=>`<div class="sl vl"><span>${n}</span><button class="sw" role="switch" id="${id}" aria-label="${n}"><i></i><em></em></button><input class="vr" type="range" min="0" max="100" id="${id}V" aria-label="${n}的大小"><output id="${id}N"></output></div>`;
function settings(){book('設定',row('音樂','mM')+row('音效','mS')+(playing?'<div class="rw"><button class="bt" id="mT">回標題畫面</button></div>':''));const w=(id,get,set,vol,sv)=>{const b=$(id),r=$(id+'V'),show=()=>{const v=get(),n=vol();b.setAttribute('aria-checked',v);b.lastChild.textContent=v?'開':'關';r.value=n;r.style.setProperty('--p',n+'%');r.classList.toggle('off',!v);$(id+'N').textContent=n;ls.set('-snd',{m:Sfx.music,s:Sfx.sfx,mv:Sfx.musicVol,sv:Sfx.sfxVol})};b.onclick=()=>{set(!get());show();Sfx.play('tap')};r.oninput=()=>{const n=+r.value;sv(n);if(get()!==n>0)set(n>0);show()};show()};w('mM',()=>Sfx.music,v=>Sfx.setMusic(v),()=>Sfx.musicVol,v=>Sfx.setMusicVol(v));w('mS',()=>Sfx.sfx,v=>Sfx.setSfx(v),()=>Sfx.sfxVol,v=>Sfx.setSfxVol(v));if($('mT'))$('mT').onclick=title}
const PER=10,SLOTS=50;let svP=0,svM='s';const lab=s=>`${DAYS[Math.min(s.day,DAYS.length-1)].d}<small>${s.from||'不匯入'}　遊玩 ${Math.floor(s.t/60)} 分</small>`;
function saves(m){const on=canSave();if(m)svM=m;if(!on)svM='l';let arm=null;const sure=(e,q,f)=>{if(arm===e)return f();if(arm)arm.classList.remove('arm');arm=e;e.classList.add('arm');e.dataset.q=q;Sfx.play('tap')};
 book(on?'存檔與讀檔':'讀取存檔',(on?`<div class="svm"><button class="tab${svM==='s'?' on':''}" data-m="s">儲存</button><button class="tab${svM==='l'?' on':''}" data-m="l">讀取</button></div>`:'')+`<div class="svp">${[0,1,2,3,4].map(i=>`<button class="tab${i===svP?' on':''}" data-p="${i}">${i*PER+1}–${(i+1)*PER}</button>`).join('')}</div><div class="svg">${Array.from({length:PER},(_,i)=>{const n=svP*PER+i+1,s=ls.get('-s'+n);return`<div class="sv${s?'':' em'}" data-n="${n}"><button class="go" ${!s&&svM==='l'?'disabled':''}><b class="no">${n}</b><span class="in">${s?lab(s):'空白'}</span></button>${s?`<button class="rm" aria-label="刪除 ${n}">刪除</button>`:''}</div>`}).join('')}</div>`);
 const B=$('bkB');B.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>saves(b.dataset.m));B.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{svP=+b.dataset.p;saves()});B.querySelectorAll('.sv').forEach(d=>{const n=d.dataset.n,g=d.querySelector('.go'),rm=d.querySelector('.rm'),put=()=>{toast(ls.set('-s'+n,snap())?`已儲存到第 ${n} 格`:'這個瀏覽器無法儲存');saves()},get=()=>load(ls.get('-s'+n));g.onclick=()=>svM==='s'?rm?sure(g,'再點一次覆蓋',put):put():on?sure(g,'再點一次讀取',get):get();if(rm)rm.onclick=()=>sure(rm,'確定？',()=>{ls.del('-s'+n);saves()})})}
function load(s){if(!s)return;runId++;{const f=tap;tap=null;f&&f()}chatEnd();S=Object.assign(fresh(),JSON.parse(JSON.stringify(s)));replay=Array.isArray(s.rp);todo=replay?[...s.rp]:[];goal=s.pos||0;delete S.rp;delete S.pos;sfx='s';auto=false;$('vAuto').classList.remove('on');setSkip(false);$('chL').style.paddingBottom='';$('bk').hidden=$('title').hidden=$('end').hidden=true;$('hub').hidden=$('vn').hidden=true;hubOn=false;$('ch').innerHTML='';log=[];if(S.day>=DAYS.length)return chapterEnd(CHS.length-1);go()}
let tMode=true;function title(){runId++;replay=false;{const f=tap;tap=null;f&&f()}$('inter').classList.remove('on');playing=false;tMode=true;chatEnd();sfx='s';hubOn=false;$('ch').innerHTML='';for(const i of ['bk','end','hub','vn','pz'])$(i).hidden=true;$('fade').classList.remove('on');dark=false;$('title').hidden=false;$('tCont').hidden=!ls.get('-auto');$('tNew').className='bt '+($('tCont').hidden?'r':'g');unstage();setStage('gate','eve');place(['rin',...N6]);snapCam=true;Sfx.bgm('title')}
$('bSave').onclick=$('vSv').onclick=()=>saves('s');$('tLoad').onclick=()=>saves('l');$('bSet').onclick=$('tSet').onclick=$('vSet').onclick=settings;$('tNew').onclick=()=>{Sfx.init();start()};$('tCont').onclick=()=>{Sfx.init();load(ls.get('-auto'))};$('eH').onclick=title;$('eGo').onclick=()=>{$('end').hidden=true;go()};$('eAg').onclick=()=>{$('end').hidden=true;title();start()};
addEventListener('pointerdown',()=>Sfx.init(),{once:true});

/* ===== 迴圈 ===== */
function step(dt){T+=dt;if(playing)S.t+=dt;for(const i of crew)A[key(i)]&&A[key(i)].c.update(dt);tickPT(dt);camera(dt)}
function draw(){ren.setClearColor(0x121a30,1);ren.clear();ren.render(scene,cam);dimM.opacity+=((cast.length?.3:0)-dimM.opacity)*.2;todM.color.set(setK.startsWith('fest')?'#ffe2cc':setK==='xmas'?'#ffe6cf':TODC[tod]);ren.render(todS,dimC);if(dimM.opacity>.01)ren.render(dimS,dimC);if(cast.length){ren.clearDepth();ren.render(pS,pC)}}
let last=0,stop=false;function loop(n){requestAnimationFrame(loop);if(stop)return;const dt=Math.min(.05,(n-last)/1000||.016);last=n;step(dt);draw()}
{const q=ls.get('-snd')||{};if(typeof q.mv==='number')Sfx.setMusicVol(q.mv);if(typeof q.sv==='number')Sfx.setSfxVol(q.sv);if(q.m===false)Sfx.setMusic(false);if(q.s===false)Sfx.setSfx(false)}
resize();title();$('tMsg').textContent='走出去之後，要怎麼繼續過日子？';for(const i of ['tNew','tLoad','tSet'])$(i).disabled=false;requestAnimationFrame(loop);
return{get S(){return S},CHS,chOf,boards,timing,tune,set S(v){S=v},SC,DAYS,ACT1,ACT2,A,fresh,begin,load,play,title,decode,sources,step,draw,setStage,place,stage,unstage,hub,chapterEnd,Sets,set fast(v){fast=v},set pick(f){pick=f},set stop(v){stop=v},test,plan,lighten}})();
