// Everything you hear. No recordings: systems/sound-synth.js computes the sounds, this file decides who plays, how loud and from which side.
// ctx.sys.sound.set(v) volume 0..1 (false = mute, true = back on), kept in the store as 'sound'. ctx.sys.sound.play(name,{x,z,vol,ref,rate}) for other modules.
// Listens to: bell bike-bell tram-bell tram-stop horn{x,z,ship} siren{x,z} posthorn{x,z} birds kerb bump hop land wobble splash drink dock find stamp sound hour menu map.
// Starts with the first click or key. At most CAP audio nodes live at any time; a quieter, less important sound makes room for a more important one.
import {SR,NAMES,make} from './sound-synth.js';
const {hypot,min,max,abs,sin,cos,atan2,floor,round,PI}=Math,cl=(v,a=0,b=1)=>max(a,min(b,v)),ss=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)},C=340,CAP=38,Rnd=Math.random;
// tower, quarter bell, hour bell, seconds between hour strokes, seconds it lags behind (tower clocks never quite agree)
const TOWERS=[{id:'st-peter',x:187,z:262,q:'sp_2',h:'sp_1',gap:2.5,lag:0},{id:'grossmuenster',x:487,z:328,q:'gm_g',h:'gm_c',gap:2.3,lag:3.1},{id:'fraumuenster',x:278,z:373,q:'fm_2',h:'fm_1',gap:2.1,lag:5.6},{id:'predigerkirche',x:560,z:-60,q:'pr_2',h:'pr_1',gap:1.9,lag:8.2}];
const GULLS=[[430,712,1],[270,832,1],[538,830,.8],[356,215,.4]];
const UNDER={asphalt:['asphalt',.5],pavement:['asphalt',.55],cobbles:['cobbles',1],gravel:['gravel',.9],grass:['grass',.75],steps:['cobbles',1.2],rails:['asphalt',.6]};

export default{id:'sound',order:90,
init(ctx){this.ctx=ctx;this.ac=null;this.B=new Map();this.loops=new Map();this.shots=new Set();this.live=0;this.peak=0;this.t=0;this.slow=0;this.air={water:0,wp:0,park:0,wood:0,lake:0,f:null,people:0,pp:0};this.head=new WeakMap();this.nx={bird:2,gull:3};this.still=0;this.due=[];this.squeal=0;
 const v=ctx.store.get('sound',.8);this.vol=v===false?0:v===true?.8:cl(+v||0);this.was=this.vol||.8;
 for(const T of TOWERS){const l=ctx.man?.landmarks?.find(l=>l.id===T.id);if(l){T.x=l.x;T.z=l.z}}
 const go=()=>this.unlock();for(const e of['pointerdown','keydown','touchend'])addEventListener(e,go,{capture:true,passive:true});
 document.addEventListener('visibilitychange',()=>{if(!this.ac)return;document.hidden?this.ac.suspend():this.ac.resume()});
 const on=(e,f)=>ctx.on(e,d=>{if(this.ac)f(d||{})}),at=(n,o)=>d=>this.play(n,{x:d.x,z:d.z,...o});
 ctx.on('sound',v=>this.set(v,true));
 on('bell',()=>this.play('bell',{vol:.5,prio:6}));on('bike-bell',at('ring',{vol:.6,ref:7,prio:4}));on('tram-bell',at('gong',{vol:.8,ref:14,prio:6}));on('tram-stop',at('door',{vol:.6,ref:7}));
 on('horn',d=>{const s=d.ship;for(let k=0;k<min(3,d.n||1);k++)this.play(s==='steam'?'steam':s?'ship':'horn',{x:d.x,z:d.z,vol:s?.9:.45,ref:s?110:12,prio:s?6:4,wait:k*2.5,rate:s?1:.94+Rnd()*.14})});
 on('siren',at('siren',{vol:.7,ref:30,prio:6}));on('posthorn',at('posthorn',{vol:.7,ref:25,prio:6}));
 on('birds',at('wings',{vol:.6,ref:8}));on('kerb',d=>this.play('kerb',{vol:cl(.15+(d.v||0)*.045,0,.6)}));on('wobble',()=>this.play('kerb',{vol:.4,rate:1.25}));
 ctx.on('bump',h=>this.play('bump',{vol:cl(.2+(+h||2)*.09,0,.8)}));ctx.on('land',v=>this.play('land',{vol:cl(abs(+v||1)*.13,.08,.7)}));on('hop',()=>this.play('hop',{vol:.3}));
 on('splash',()=>this.play('splash',{vol:.8,prio:5}));on('drink',()=>this.play('drink',{vol:.6}));on('dock',()=>this.play('dock',{vol:.6}));on('find',()=>this.play('find',{vol:.4,prio:4}));on('stamp',()=>this.play('stamp',{vol:.7,wait:.5}));
 ctx.on('hour',()=>{this.settle=1.3})}, // the clock was moved by hand: strike once it is let go
/** first click or key: build the way out and let a worker compute the instruments */
unlock(){if(this.ac){if(this.ac.state==='suspended'&&!document.hidden)this.ac.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;
 const a=this.ac=new A({latencyHint:'interactive'});this.out=a.createGain();this.out.gain.value=0;const c=a.createDynamicsCompressor();c.threshold.value=-14;c.ratio.value=5;c.attack.value=.004;c.release.value=.2;this.out.connect(c).connect(a.destination);this.live=2;a.resume?.();
 const first=['bell','asphalt','cobbles','freewheel','chain','wind','car','tram','gong','murmur'],L=[...first,...NAMES.filter(n=>!first.includes(n))];
 const page=()=>{this.todo=L.filter(n=>!this.B.has(n))};
 try{const w=this.worker=new Worker(new URL('./sound-synth.js',import.meta.url),{type:'module'});w.onmessage=e=>{this.keep(...e.data);if(this.B.size===NAMES.length){w.terminate();this.worker=null}};w.onerror=()=>{this.worker=null;page()};w.postMessage(L)}catch{page()}},
keep(n,f){const b=new AudioBuffer({length:f.length,sampleRate:SR,numberOfChannels:1});b.copyToChannel(f,0);this.B.set(n,b)},
set(v,told){v=v===true?this.was:v===false?0:cl(+v||0);if(v)this.was=v;this.vol=v;if(!told){this.ctx.store.set('sound',v);this.ctx.emit('sound',v)}return v},
/** where a place lies from the rider's ears: distance, side (-1 left .. 1 right), a little softer from behind */
ear(x,z){const E=this.E,dx=x-E.x,dz=z-E.z,d=hypot(dx,dz);if(d<.5)return{d,pan:0,k:1};const f=(dx*E.fx+dz*E.fz)/d,r=(-dx*E.fz+dz*E.fx)/d;return{d,pan:r*.85*min(1,d/4),k:.86+.14*f}},
ears(){const c=this.ctx,E=this.E||={};if(c.cfg?.cam||c.mode==='photo'||!c.player){const e=c.camera.matrixWorld.elements,h=hypot(e[8],e[10])||1;E.x=e[12];E.z=e[14];E.fx=-e[8]/h;E.fz=-e[10]/h;E.v=0;E.mx=E.mz=0}else{const p=c.player,a=p.yaw+(p.look?.x||0);E.x=p.pos.x;E.z=p.pos.z;E.fx=-sin(a);E.fz=-cos(a);E.v=p.v;E.mx=-sin(p.yaw)*p.v;E.mz=-cos(p.yaw)*p.v}return E},
room(n,prio){while(this.live+n>CAP){let w=null;for(const V of[...this.loops.values(),...this.shots])if(V.prio<prio&&(!w||V.prio<w.prio||V.prio===w.prio&&V.now<w.now))w=V;if(!w)return false;this.drop(w)}return true},
voice(b,o){const a=this.ac,placed=o.x!=null||o.pan!=null,n=placed?3:2;if(!this.room(n,o.prio))return null;const s=a.createBufferSource(),g=a.createGain(),V={src:s,g,p:null,n,now:0,...o};s.buffer=b;s.connect(g);g.gain.value=0;
 if(placed){V.p=a.createStereoPanner?a.createStereoPanner():a.createGain();g.connect(V.p);V.p.connect(this.out)}else g.connect(this.out);this.live+=n;this.peak=max(this.peak,this.live);s.onended=()=>this.drop(V);return V},
drop(V){if(V.gone)return;V.gone=true;this.live-=V.n;try{V.src.onended=null;V.src.stop()}catch{}V.src.disconnect();V.g.disconnect();V.p?.disconnect();this.shots.delete(V);if(V.key&&this.loops.get(V.key)===V)this.loops.delete(V.key)},
/** one sound, once. Far ones arrive late: 340 metres take a second */
play(n,{x,z,vol=.5,ref=10,rate=1,prio=3,wait=0}={}){if(!this.ac||!this.vol)return null;const b=typeof n==='string'?this.B.get(n):n;if(!b)return null;if(!this.E)this.ears();if(x!=null&&!(z!=null&&isFinite(x+z)))x=null;
 let k=vol,pan=0,late=0;if(x!=null){const e=this.ear(x,z);k*=ref/(ref+e.d)*e.k;pan=e.pan;late=min(4,e.d/C)}if(k<.004)return null;
 const V=this.voice(b,{prio,x:x??undefined,z,vol,ref});if(!V)return null;V.now=k;V.src.playbackRate.value=rate;V.g.gain.value=k;if(V.p?.pan)V.p.pan.value=pan;V.src.start(this.ac.currentTime+wait+late);this.shots.add(V);return V},
/** a sound that goes on for as long as it is asked for: call again and again, stop calling and it fades */
loop(key,n,vol,rate=1,pan,prio=2){if(vol<.003)return;let V=this.loops.get(key);const b=this.B.get(n);if(!b)return;if(V&&V.name!==n){V.key=null;this.fade(V);this.shots.add(V);this.loops.delete(key);V=null}
 if(!V){V=this.voice(b,{prio,pan});if(!V)return;V.key=key;V.name=n;V.src.loop=true;V.src.playbackRate.value=rate;V.src.start(0,Rnd()*b.duration);this.loops.set(key,V)}
 const t=this.ac.currentTime;V.seen=this.t;V.now=vol;if(V.dying){V.dying=0}V.g.gain.setTargetAtTime(vol,t,.09);V.src.playbackRate.setTargetAtTime(cl(rate,.2,4),t,.05);if(V.p?.pan)V.p.pan.setTargetAtTime(cl(pan||0,-1,1),t,.06)},
fade(V){if(V.dying)return;V.dying=this.t;V.now=0;V.g.gain.setTargetAtTime(0,this.ac.currentTime,.09)},
update(dt,ctx){this.t+=dt;if(this.settle>0&&(this.settle-=dt)<=0)this.quarter=null,this.ring(ctx.time.hour);this.clock(dt,ctx);
 if(!this.ac)return;if(this.todo?.length&&(this.tw=(this.tw||0)+dt)>.15){this.tw=0;const n=this.todo.shift();this.keep(n,make(n))}
 if((this.tick=(this.tick||0)+dt)<.045)return;const D=this.tick;this.tick=0;const quiet={map:.3,menu:.35,photo:.7}[ctx.mode]??1;
 this.out.gain.setTargetAtTime(this.vol*this.vol*1.5*quiet,this.ac.currentTime,.12);if(!this.vol){for(const V of[...this.loops.values(),...this.shots])this.drop(V);return}
 this.ears();this.night=1-ss(5.5,7.5,ctx.time.hour)*(1-ss(21,23,ctx.time.hour));
 if((this.slow-=D)<=0){this.slow=.5;this.look(ctx)}
 if(!ctx.cfg?.cam&&(ctx.mode==='ride'||ctx.mode==null))this.bike(ctx);this.traffic(ctx,D);this.around(ctx,D);
 for(const V of[...this.shots]){if(V.dying&&this.t-V.dying>.6)this.drop(V);else if(V.x!=null&&!V.dying){const e=this.ear(V.x,V.z),t=this.ac.currentTime;V.g.gain.setTargetAtTime(V.now=V.vol*V.ref/(V.ref+e.d)*e.k,t,.08);V.p.pan?.setTargetAtTime(e.pan,t,.08)}}
 for(const V of[...this.loops.values()])if(V.seen<this.t-.01){this.fade(V);if(this.t-V.dying>.6)this.drop(V)}
 this.bells()},
// ---- the bicycle
bike(ctx){const p=ctx.player,v=abs(p.v||0),W=ctx.weather;if(!p.air&&v>.25){const[n,g]=UNDER[p.surface]||UNDER.asphalt,wet=W.rain||0,snow=W.snow||0,m=snow>.4?'gravel':n;this.loop('tyre',m,g*(1-.45*snow)*ss(0,7,v)*.42*(1+.35*wet)+.01,(m==='cobbles'?.3+v*.14:.62+v*.075)*(snow>.4?.6:1),undefined,5)}
 this.loop('wind','wind',cl(v*v*.0036,0,.6)+(W.kind==='storm'?.12:.012),.7+v*.05,undefined,1);
 if(p.pedalling>.05)this.loop('drive','chain',.07+.13*(p.stand||0)+.05*min(1,v/6),.55+min(v,9)*.09,undefined,3);else if(v>.9&&!p.air||p.air&&v>.9)this.loop('drive','freewheel',.2+.12*ss(1,8,v),cl(v/5,.22,3),undefined,4);
 if(p.skid&&!p.air)this.loop('rub','skid',.42*ss(.5,4,v),.8+v*.03,undefined,5);else if(p.braking>.4&&v>.7&&!p.air)this.loop('rub','brake',(.07+.12*(W.rain||0))*ss(.6,2.5,v)*(1+.8*ss(3,.8,v)),.92+.012*v,undefined,4)},
// ---- trams, cars, trains; the pitch drops as they pass
traffic(ctx,D){const L=ctx.sys['traffic-brain']?.vehicles;if(!L)return;const E=this.E,cars=[],rail=[];for(const v of L){const dx=v.x-E.x,dz=v.z-E.z;if(abs(dx)>150||abs(dz)>150)continue;const d=hypot(dx,dz),r=v.kind==='tram'||v.kind==='train';let h=this.head.get(v),a=atan2(v.dx||0,v.dz||0),turn=0;if(r){if(!h)this.head.set(v,h={a,c:0,id:++this.squeal});let q=a-h.a;q=abs(atan2(sin(q),cos(q)))/max(.05,(v.v||0)*D);h.a=a;h.c+=(min(.2,(v.v||0)>.8?q:0)-h.c)*.15;turn=h.c}else if(!h)this.head.set(v,h={id:++this.squeal});
   if(r?d<140:d<65&&((v.v||0)>.4||d<14))(r?rail:cars).push({v,d,h,turn,s:(v.v||0)*20+40-d})}
 const by=(a,b)=>b.s-a.s,wet=ctx.weather.rain||0;cars.sort(by);rail.sort(by);
 const dop=(v,d)=>{const x=(v.x-E.x)/(d||1),z=(v.z-E.z)/(d||1),away=((v.dx||0)*(v.v||0)-E.mx)*x+((v.dz||0)*(v.v||0)-E.mz)*z;return cl(C/(C+away*1.6),.8,1.25)}; // a touch more than nature, at town speeds
 for(const{v,d,h}of cars.slice(0,3)){const e=this.ear(v.x,v.z),big=v.kind==='bus'||v.kind==='truck',s=v.v||0;this.loop('c'+h.id,'car',(.05+.5*ss(0,13,s))*(big?1.25:1)*(1+.4*wet)*6/(6+d)*e.k,(big?.55:.72)*(.75+s*.045)*dop(v,d),e.pan,2)}
 rail.slice(0,2).forEach(({v,d,h,turn},i)=>{let x=v.x,z=v.z,n=d;for(const q of v.poses||[]){const l=hypot(q.x-E.x,q.z-E.z);if(l<n){n=l;x=q.x;z=q.z}}const e=this.ear(x,z),s=v.v||0,o=dop(v,d);this.loop('t'+h.id,'tram',(.05+.55*ss(0,11,s))*9/(9+n)*e.k*(v.kind==='train'?1.3:1),(v.kind==='train'?.6:.8)*(.55+s*.055)*o,e.pan,3);
  if(!i&&turn>.016&&s>1.2)this.loop('q'+h.id,'squeal',.26*ss(.016,.05,turn)*(1-.75*wet)*ss(1,4,s)*12/(12+n),(.86+s*.022)*o*(h.id%5*.03+.94),e.pan,3)})},
// ---- what lies around, looked up twice a second
look(ctx){const A=this.air,E=this.E,P=ctx.player,c=ctx.world?.city;if(P?.inPoly&&c){let n=0,sx=0,sz=0;for(let i=0;i<8;i++)for(const r of[7,18,34]){const a=i*PI/4,x=E.x+sin(a)*r,z=E.z+cos(a)*r;if(P.inPoly(c.water||[],x,z)){const k=r<8?1:r<20?.6:.3;n+=k;sx+=sin(a)*k;sz+=cos(a)*k}}A.water=min(1,n/4.5);A.wp=n?this.ear(E.x+sx*9,E.z+sz*9).pan*min(1,hypot(sx,sz)/n*1.4):0;A.lake=E.z>740?1:0;A.park=P.inPoly(c.parks||[],E.x,E.z)?1:0;A.wood=P.inPoly(c.woods||[],E.x,E.z)?1:0}
 let f=null,fd=22;for(const L of ctx.sys.fountains?.tiles?.values()||[])for(const q of L){const d=hypot(q.x-E.x,q.z-E.z)-q.r;if(d<fd){fd=d;f=q}}A.f=f;
 let m=0,sx=0,sz=0;for(const q of ctx.sys.pedestrians?.L||[]){const x=q.x-E.x,z=q.z-E.z,d=hypot(x,z);if(d>42||!(d>0))continue;const k=5/(5+d);m+=k;sx+=x/d*k;sz+=z/d*k}A.people=m;A.pp=m?this.ear(E.x+sx*9,E.z+sz*9).pan*min(1,hypot(sx,sz)/m):0},
around(ctx,D){const A=this.air,T=ctx.time,W=ctx.weather,E=this.E,h=T.hour,summer=T.season!=='winter',N=this.night,wet=W.rain||0;
 this.loop('rain','rain',wet*.34,1,undefined,3);this.loop('water','lake',A.water*(A.lake?.3:.17)*(W.kind==='storm'?1.5:1),A.lake?.92:1.18,A.wp,2);
 if(A.f&&!(T.season==='winter'&&W.snow>.6)){const e=this.ear(A.f.x,A.f.z);this.loop('fountain','fountain',.3*2.5/(2.5+max(0,e.d-A.f.r)),1.05-.12*min(2,A.f.r),e.pan,2)}
 this.loop('people','murmur',cl(A.people*.03,0,.24)*(1-.5*N)*(1-.4*wet),1,A.pp,2);
 if(summer&&N>.5&&(A.park||A.wood)&&wet<.1)this.loop('crickets','crickets',.09*N,1,.4,1);
 // single birds, each from its own bush; sing in summer from before dawn to dusk
 const n=this.nx;if((n.bird-=D)<=0){const dawn=ss(4,5,h)*(1-ss(7,9,h)),dusk=ss(18.5,20,h)*(1-ss(21,21.7,h)),day=ss(4.3,5.2,h)*(1-ss(20.8,21.7,h)),green=max(A.park,A.wood);n.bird=(green?1.6:5)+Rnd()*(green?4:11)/(1+dawn*2+dusk);
  if(day>.1&&wet<.35){const r=Rnd();let s,far=9+Rnd()*28;if(!summer)s=r<.5?'crow':r<.75&&green?'greattit':r<.85?'sparrow':null;else if(!green&&dusk&&r<.5){s='swift';far=25+Rnd()*30}else if(green||r<.7)s=(dawn+dusk>.3&&r<.7||r<.3)?(Rnd()<.5?'blackbird':'blackbird2'):r<.55?'greattit':r<.75?'chaffinch':'sparrow';
   if(s){const a=Rnd()*6.28;this.play(s,{x:E.x+sin(a)*far,z:E.z+cos(a)*far,vol:(green?.42:.26)*day,ref:14,prio:1,rate:.94+Rnd()*.12})}}}
 if((n.gull-=D)<=0){n.gull=(summer?5:2.5)+Rnd()*8;let b=null,bd=260;for(const g of GULLS){const d=hypot(g[0]-E.x,g[1]-E.z);if(d<bd){bd=d;b=g}}if(b&&N<.6)this.play(Rnd()<.4?'gull':'gull2',{x:b[0]+(Rnd()-.5)*60,z:b[1]+(Rnd()-.5)*60,vol:.5*b[2],ref:30,prio:1,rate:.9+Rnd()*.25})}},
// ---- church bells, by the player's clock
clock(dt,ctx){const h=ctx.time.hour,q=floor(h*4+1e-6);if(this.quarter==null)this.quarter=q;if(ctx.time.speed){if(q!==this.quarter){const step=(q-this.quarter+96)%96;this.quarter=q;if(step===1&&!(this.settle>0))this.ring(q/4)}}else{this.quarter=q;if((this.still+=dt)>900){this.still=0;this.ring(h)}}}, // a stopped clock still strikes the time it shows, every 15 minutes
/** quarters on the small bell; on the hour four of them, then the hour on the big one. Every tower at its own pace */
ring(hour){if(!this.ac||!this.vol)return;const q=round(hour*4),m=(q%4+4)%4,h=((floor(q/4)+11)%12+12)%12+1,eleven=!m&&floor(q/4)%24===11;for(const V of[...this.shots])if(V.tower){if(m)return;this.fade(V)}
 this.due=TOWERS.map(T=>{const L=[];for(let i=0;i<(m||4);i++)L.push([i*1.35,T.q,.6]);if(!m){const t=4*1.35+1.4;for(let i=0;i<h;i++)L.push([t+i*T.gap,T.h,1]);if(eleven&&T.id==='grossmuenster')for(let i=0;i<20;i++)L.push([t+h*T.gap+3+i*1.24,'gm_e',.45+.5*sin(PI*min(1,(i+1)/21))])}return{T,L,at:this.t+T.lag}})},
bells(){const i=this.due.findIndex(d=>this.t>=d.at-.4);if(i<0)return;const{T,L,at}=this.due[i];if(!L.every(s=>this.B.has(s[1]))){if(this.t>at+20)this.due.splice(i,1);return}this.due.splice(i,1); // one tower a turn: the strokes are laid into one strip, so a whole hour is three nodes
 const n=L.reduce((m,s)=>max(m,s[0]*SR+this.B.get(s[1]).length),0)|0,o=new Float32Array(n+1);for(const[t,b,g]of L){const a=this.B.get(b).getChannelData(0),k=round(t*SR);for(let j=0;j<a.length&&k+j<=n;j++)o[k+j]+=a[j]*g*.6}
 const b=new AudioBuffer({length:o.length,sampleRate:SR,numberOfChannels:1});b.copyToChannel(o,0);const V=this.play(b,{x:T.x,z:T.z,vol:1.15*(1-.55*this.night),ref:130,prio:5,wait:max(0,at-this.t)});if(V)V.tower=T.id}
};
