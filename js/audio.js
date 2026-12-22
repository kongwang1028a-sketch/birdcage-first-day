/* audio.js  全部用 WebAudio 即時合成的原創配樂與音效 */
const Sfx=(()=>{let ac,out,wet,mus,on=true,cur=null,timer=null,step=0,next=0;
const hz=n=>440*Math.pow(2,(n-69)/12);
function init(){if(ac)return;try{ac=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return}
  out=ac.createGain();out.gain.value=on?.8:0;out.connect(ac.destination);mus=ac.createGain();mus.gain.value=.34;mus.connect(out);
  const d=ac.createDelay(1);d.delayTime.value=.34;const f=ac.createGain();f.gain.value=.38;const lp=ac.createBiquadFilter();lp.frequency.value=1900;wet=ac.createGain();wet.gain.value=.4;wet.connect(d);d.connect(lp);lp.connect(f);f.connect(d);lp.connect(mus);timer=setInterval(tick,120)}
function tone(f,t,d,v,type='triangle',dst=mus,a=.008){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0004,t+d);o.connect(g);g.connect(dst);if(dst===mus)g.connect(wet);o.start(t);o.stop(t+d+.05)}
const key=(n,t,d,v)=>{tone(hz(n),t,d,v);tone(hz(n)*2,t,d*.5,v*.25,'sine');};
const pad=(n,t,d,v)=>tone(hz(n),t,d,v,'sine',mus,d*.35);
// 每拍一格；ch=和弦根與組成、mel=旋律（-1 休止）
const T={
 title:{b:.42,ch:[[53,60,64,69],[55,62,65,71],[52,59,62,67],[57,60,64,72]],mel:[76,-1,-1,72,-1,71,-1,-1,74,-1,-1,71,-1,67,-1,-1,71,-1,-1,67,-1,64,-1,-1,69,-1,-1,71,72,-1,-1,-1]},
 calm:{b:.5,ch:[[45,57,60,64],[41,57,60,65],[48,55,60,64],[43,55,59,62]],mel:[-1,-1,76,-1,-1,-1,74,-1,-1,-1,72,-1,-1,-1,-1,-1,-1,-1,67,-1,-1,-1,72,-1,-1,-1,71,-1,-1,-1,-1,-1]},
 tense:{b:.56,ch:[[38,50,53,57],[38,50,53,56],[34,50,53,58],[33,49,52,55]],mel:[-1,-1,-1,-1,-1,-1,69,68,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,65,64,-1,-1,-1,-1,-1,-1,-1,-1],low:1},
 sad:{b:.6,ch:[[50,57,62,65],[46,58,62,65],[41,57,60,65],[45,57,61,64]],mel:[74,-1,-1,-1,72,-1,69,-1,70,-1,-1,-1,69,-1,65,-1,67,-1,-1,-1,65,-1,60,-1,64,-1,-1,-1,-1,-1,-1,-1]},
 heart:{b:.4,ch:[[53,60,65,69],[55,62,67,71],[52,59,64,67],[57,64,69,72],[50,57,62,65],[55,59,62,67],[48,60,64,67],[48,60,64,67]],mel:[72,-1,-1,76,-1,-1,77,-1,79,-1,-1,74,-1,-1,-1,-1,71,-1,-1,74,-1,-1,76,-1,72,-1,-1,-1,-1,-1,71,72,74,-1,-1,72,-1,-1,69,-1,71,-1,-1,67,-1,-1,-1,-1,72,-1,76,-1,79,-1,84,-1,83,-1,79,-1,76,-1,-1,-1]}};
function tick(){if(!ac||!cur||ac.state!=='running')return;const k=T[cur];if(next<ac.currentTime)next=ac.currentTime+.06;while(next<ac.currentTime+.35){const c=k.ch[Math.floor(step/8)%k.ch.length],i=step%8,m=k.mel[step%k.mel.length];
  if(i===0){pad(c[0],next,k.b*8,.3);if(k.low)pad(c[0]+12,next,k.b*7,.14)}if(!k.low||i%3===0)key(c[[0,1,2,3,2,1,3,2][i]]+(k.low?0:0),next,1.1,k.low?.06:.1);if(m>0)key(m,next,1.8,.2);step++;next+=k.b}}
function noise(d,v,f,t0=0){const n=ac.sampleRate*d,b=ac.createBuffer(1,n,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);const s=ac.createBufferSource();s.buffer=b;const q=ac.createBiquadFilter();q.type='bandpass';q.frequency.value=f;q.Q.value=.8;const g=ac.createGain();g.gain.value=v;s.connect(q);q.connect(g);g.connect(out);s.start(ac.currentTime+t0)}
const F={bell(){const t=ac.currentTime;for(const [r,v] of [[1,.25],[2.4,.12],[3.9,.07]])tone(174*r,t,3.2,v,'sine',out)},unlock(){noise(.06,.6,2600);noise(.09,.7,900,.12);const t=ac.currentTime+.2;tone(hz(79),t,.7,.13,'sine',out);tone(hz(84),t+.12,.9,.13,'sine',out)},steam(){noise(1.6,.45,3200);F.unlock()},alarm(){const t=ac.currentTime;for(let i=0;i<4;i++)tone(i%2?440:587,t+i*.32,.32,.12,'square',out)},power(){const t=ac.currentTime;const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(50,t);o.frequency.exponentialRampToValueAtTime(320,t+.9);g.gain.setValueAtTime(.2,t);g.gain.exponentialRampToValueAtTime(.001,t+1.3);o.connect(g);g.connect(out);o.start();o.stop(t+1.4)},tape(){noise(.7,.25,1500)},tap(){tone(880,ac.currentTime,.07,.07,'sine',out)},pick(){const t=ac.currentTime;[76,81,88].forEach((n,i)=>tone(hz(n),t+i*.07,.4,.1,'sine',out))},bad(){tone(150,ac.currentTime,.25,.16,'square',out)},step(){noise(.045,.07,500+Math.random()*250)},blip(p){tone(p,ac.currentTime,.035,.028,'triangle',out)},turn(){noise(.18,.4,700)}};
return{init(){init();ac&&ac.resume&&ac.resume()},play(n,p){if(!ac||!on)return;try{F[n]&&F[n](p)}catch(e){}},bgm(n){if(cur===n)return;cur=T[n]?n:null;step=0;if(ac)next=ac.currentTime+.4},set(v){on=v;if(out)out.gain.value=v?.8:0},get on(){return on}}
})();
