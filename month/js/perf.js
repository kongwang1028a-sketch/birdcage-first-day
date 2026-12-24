/* 畫質與更新次數：不限制的話，高更新率的螢幕會每秒重畫一百多次 */
const Perf=(()=>{
 // [有動作時每秒幾張, 靜止時每秒幾張, 最多畫幾百萬點, 解析度倍率上限]
 const M={eco:[30,20,.95,1],std:[60,30,2.1,1.5],high:[120,60,9,1.75]},N=[['eco','省電'],['std','標準'],['high','高']],KEY='birdcage-gfx';
 let mode='std',next=0,till=0,blur=false,R=null,W=1,H=1,lx=0,ly=0,lz=0,lq=0;
 try{const v=localStorage.getItem(KEY);if(M[v])mode=v}catch(e){}
 const wake=()=>{till=performance.now()+800};
 for(const e of ['pointerdown','pointermove','keydown','wheel','touchmove'])addEventListener(e,wake,{passive:true,capture:true});
 addEventListener('blur',()=>{blur=true});addEventListener('focus',()=>{blur=false;wake()});addEventListener('pointerdown',()=>{blur=false},true);
 const size=(r,w,h)=>{R=r;W=w;H=h;const m=M[mode];r.setPixelRatio(Math.max(.6,Math.min(devicePixelRatio||1,m[3],Math.sqrt(m[2]*1e6/Math.max(1,w*h)))));r.setSize(w,h)};
 const set=v=>{if(!M[v])return;mode=v;try{localStorage.setItem(KEY,v)}catch(e){}if(R)size(R,W,H);wake()};
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-gfx]');if(!b)return;set(b.dataset.gfx);document.querySelectorAll('[data-gfx]').forEach(q=>q.setAttribute('aria-pressed',q.dataset.gfx===mode))});
 return{size,set,wake,get mode(){return mode},
  // 這一次要不要畫；鏡頭在動或剛操作過，就用比較順的次數
  due(n,cam){const p=cam.position,q=cam.quaternion.y,mv=Math.abs(p.x-lx)+Math.abs(p.y-ly)+Math.abs(p.z-lz)+Math.abs(q-lq)>.004;
   const gap=1000/(blur?Math.min(20,M[mode][1]):n<till?M[mode][0]:M[mode][1]);if(n<next-1.5)return false;next=n-next>gap?n+gap:next+gap;
   if(mv)till=Math.max(till,n+250);lx=p.x;ly=p.y;lz=p.z;lq=q;return true},
  row:(t=q=>q)=>`<div class="sl lgs"><span>${t('畫質')}</span>${N.map(q=>`<button data-gfx="${q[0]}" aria-pressed="${mode===q[0]}">${t(q[1])}</button>`).join('')}</div>`}
})();
