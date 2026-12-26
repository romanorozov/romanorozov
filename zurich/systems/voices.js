// What people say: small speech bubbles over the people you pass. Lines in voices-lines.js, quarter lines from quarters/*.js.
// ctx.sys.voices.react(kind,delay,person) lets another system trigger a situation; speak(person,text,lang) says one line.
import {LINES} from './voices-lines.js';import {SIZE} from '../models/pedestrians.js';import {STOPS,PLATFORMS} from './tram-stops-data.js';
const {hypot,min,max,abs,sin,cos,round}=Math,clamp=(v,a,b)=>max(a,min(b,v)),R=Math.random;
const CSS=`#voices{position:absolute;inset:0;overflow:hidden;pointer-events:none;transition:opacity .25s}#voices.off{opacity:0}
#voices .b{position:absolute;left:0;top:0;box-sizing:border-box;width:max-content;max-width:min(270px,62vw);padding:6px 12px 7px;border-radius:11px;background:#fff;color:#14212b;font:500 17px/1.3 "Helvetica Neue",Helvetica,Inter,Arial,"Noto Sans Tamil",sans-serif;text-align:center;text-wrap:balance;filter:drop-shadow(0 1px 3px #0007);opacity:0;transition:opacity .18s;will-change:transform;-webkit-font-smoothing:antialiased}
#voices .b.on{opacity:1}#voices .b::after{content:"";position:absolute;left:var(--t,50%);top:calc(100% - 1px);margin-left:-7px;border:solid transparent;border-width:9px 7px 0;border-top-color:#fff}`;
const need=t=>1.1+t.length*.045; // seconds to read a line
export default{id:'voices',order:78,
 init(ctx){this.ctx=ctx;this.on=[];this.wait=[];this.past=[];this.next=2.5;this.cool={};this.met=new WeakMap();this.rings=[];this.t=0;this.scan=0;this.quiet=0;this.V=new ctx.THREE.Vector3();
  const st=document.createElement('style');st.textContent=CSS;document.head.append(st);this.el=document.createElement('div');this.el.id='voices';this.el.setAttribute('aria-hidden','true');ctx.ui.append(this.el);
  this.stations=PLATFORMS.filter(p=>/^Bahnhof |\/HB$/.test(STOPS[p[0]])).map(p=>[p[4][0],p[4][1]]);
  // the lake is the largest water area
  let best=0;this.lake=null;for(const w of ctx.world.city.water||[]){const r=w[0];if(!r)continue;let a=0;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)a+=r[j]*r[i+1]-r[i]*r[j+1];if(abs(a)>best){best=abs(a);this.lake=r}}
  ctx.on('bell',()=>{this.rings=this.rings.filter(t=>this.t-t<6);this.rings.push(this.t);if(this.rings.length>=4){this.rings.length=0;this.cool.bell=0;this.react('ringing',.3)}else this.react('bell',.35)});
  ctx.on('wheelie',e=>{if(e?.on===false)this.up=false;else if(e?.t>.7&&!this.up){this.up=true;this.react('wheelie',.1)}});
  for(const k of['stoppie','nohands'])ctx.on(k,e=>{if(e?.on!==false&&e?.t>1.2)this.react('trick',.1)});
  ctx.on('bump',v=>{if(abs(+v||0)>2.5)this.react('bump',.6)});ctx.on('drink',()=>this.react('drink',1.2));
  ctx.on('say',()=>{if(!this.own)this.quiet=2.5});ctx.on('place',()=>{for(const b of this.on)b.el.remove();this.on=[];this.wait=[];this.next=2.5})},
 /** something happened: somebody near answers, unless this kind was answered a moment ago */
 react(kind,delay=.2,who=null){if(!(this.cool[kind]>this.t)&&!this.wait.some(w=>w.kind===kind))this.wait.push({kind,who,at:this.t+delay})},
 people(r){const P=this.ctx.sys.pedestrians,p=this.ctx.player.pos,o=[];if(!P)return o;if(Array.isArray(P.L)){for(const a of P.L){const d=hypot(a.x-p.x,a.z-p.z);if(d<r&&!a.gone)o.push([a,d])}return o}return(P.near?.(p.x,p.z,r)||[]).map(a=>[a,a.d])},
 child:a=>a.child??SIZE[a.v]<.85,
 /** place on the screen of a person's head: [x, y, metres ahead] */
 head(a){const c=this.ctx.camera,h=1.86*(a.child?.7:SIZE[a.v]||1),y=a.y??this.ctx.world.ground(a.x,a.z),v=this.V.set(a.x,y+h,a.z).applyMatrix4(c.matrixWorldInverse),z=-v.z;if(z<.4)return[0,0,z];v.applyMatrix4(c.projectionMatrix);return[(v.x+1)/2*this.w,(1-v.y)/2*this.h,z]},
 /** no house, tram or van between the rider and x,z */
 clear(a){const P=this.ctx.sys.pedestrians,c=this.ctx.camera.position,d=hypot(a.x-c.x,a.z-c.z)||1,ux=(a.x-c.x)/d,uz=(a.z-c.z)/d;for(const V of this.ctx.sys['traffic-brain']?.vehicles||[]){if(!V.X||V.kind==='car'||V.kind==='taxi')continue;for(let i=0;i<V.nb;i++){const q=V.X[i]-c.x,k=V.Z[i]-c.z,f=q*ux+k*uz;if(f>.5&&f<d-.3&&abs(q*uz-k*ux)<V.w/2)return false}}if(!P?.indoors)return true;for(let s=1.5;s<d-.5;s+=1.5)if(P.indoors(c.x+(a.x-c.x)*s/d,c.z+(a.z-c.z)*s/d))return false;return true},
 /** who could speak now, best first */
 speakers(r,lo=2.2){const v=max(0,this.ctx.player.v),o=[];for(const[a,d]of this.people(r)){if(d<lo||this.on.some(b=>b.a===a||hypot(b.a.x-a.x,b.a.z-a.z)<3))continue;const[x,,z]=this.head(a);if(z<lo||x<this.w*.06||x>this.w*.94)continue;o.push([a,d,abs(d-6-v*1.4)+R()*3+(this.t-(this.met.get(a)??-99)<25?20:0)])}return o.sort((p,q)=>p[2]-q[2]).slice(0,4).filter(q=>this.clear(q[0]))},
 /** the situations that hold now, with weights */
 now(){const{player:p,weather:w,time:t,sys,world}=this.ctx,h=t.hour,o=[['any',3]],add=(k,n)=>o.push([k,n]),x=p.pos.x,z=p.pos.z;
  if(w.snow>.15)add('snow',4);else if(w.rain>.15)add('rain',4);else if(t.season==='winter')add('winter',1.2);else if(h>11&&h<20)add('summer',1.2);if(w.fog>.4)add('fog',3);
  if(h>=5&&h<10)add('morning',2.5);else if(h>=11.5&&h<13.5)add('noon',2);else if(h>=17&&h<22)add('evening',2.5);else if(h>=22||h<4)add('night',3);if((this.ctx.day??1)<.25)add('dark',1.5);
  if(p.surface==='pavement'&&p.v>1.5&&p.road&&p.road.c>=2&&p.road.c<=8)add('pavement',6);
  if(this.stations.some(s=>hypot(s[0]-x,s[1]-z)<110))add('station',4);
  if(this.lake){const L=this.lake;for(let i=0;i<L.length;i+=2)if(hypot(L[i]/10-x,L[i+1]/10-z)<130){add('lake',4);break}}
  if(sys['traffic-brain']?.vehicles?.some?.(V=>V.rail&&V.v>1&&V.poses?.[0]&&hypot(V.poses[0].x-x,V.poses[0].z-z)<28))add('tram',7);
  if(p.v>7.5)add('fast',4);else if(p.v>.8&&p.v<4){const dx=-sin(p.yaw),dz=-cos(p.yaw);if(world.terrain(x+dx*8,z+dz*8)-world.terrain(x-dx*2,z-dz*2)>.5)add('climb',5)}return o},
 /** a fresh line of one situation that can be read in s seconds */
 line(kind,s,child){let P=[];const all=[],put=(t,l)=>all.push([t,l]);
  if(kind==='quarter'){const p=this.ctx.player.pos,q=this.ctx.quarters.at(p.x,p.z);for(const t of this.ctx.quarters.on.get(q?.id)?.mod?.lines||[])put(t,'')}else for(const l in LINES[kind]||{})for(const t of LINES[kind][l])put(t,l);
  const{weather:w,time:{hour:h}}=this.ctx,dim=h<7||h>20.5||w.rain>.15||w.snow>.15||w.fog>.4,late=h<5||h>18;
  for(let i=all.length;i--;)if(dim&&/Sunne|Sonne|Alp|Sicht|vista|Rigi/i.test(all[i][0])||late&&/Tag/.test(all[i][0]))all.splice(i,1); // nobody praises the view in the rain
  P=all.filter(q=>need(q[0])<=s&&!this.past.includes(q[0]));if(!P.length&&!child&&kind!=='any'&&kind!=='quarter')P=all.filter(q=>q[0]!==this.past.at(-1)&&q[0].length<28);return P.length?P[R()*P.length|0]:null},
 speak(a,text,lang=''){if(this.on.filter(b=>!b.out).length>1||this.on.length>2)return false;const el=document.createElement('div');el.className='b';if(lang)el.lang=lang==='de'?'de-CH':lang==='sr'?'sr-Latn':lang;el.textContent=text;this.el.append(el);
  this.on.push({a,el,t:0,ms:max(2.2,need(text)+.8),w:el.offsetWidth,h:el.offsetHeight,out:0});this.past.push(text);if(this.past.length>45)this.past.shift();this.met.set(a,this.t);return true},
 time(d){const v=this.ctx.player.v;return v<.6?9:max(1.3,(d-1.2)/v+.5)},
 answer(w){this.cool[w.kind]=this.t+(w.kind==='miss'?5:7);let q=w.who&&this.head(w.who)[2]>1.2?[w.who,3]:null;q||=this.speakers(16,1.8)[0];if(q){const l=this.line(w.kind,this.time(q[1]));if(l){const o=this.on.filter(b=>!b.out);if(o.length>1)this.end(o[0]);if(this.speak(q[0],...l)){this.next=max(this.next,5);return}}}
  // whoever shouts is behind you already
  if(w.kind==='miss'&&w.who){const l=this.line('miss',9);if(l){this.own=true;this.ctx.say('«'+l[0]+'»',2200);this.own=false;this.past.push(l[0])}}},
 chat(){const L=this.speakers(20+max(0,this.ctx.player.v)*1.6,4);if(!L.length)return false;let a,d,s,kid,k,l=null;for(let n=0;n<6&&!l;n++){[a,d]=L[n%L.length];s=this.time(d);kid=this.child(a);if(kid)k='child';else if(R()<.42)k='quarter';else{const N=this.now();let g=R()*N.reduce((q,e)=>q+e[1],0);for(const e of N){k=e[0];if((g-=e[1])<0)break}}l=this.line(k,s,kid)}return!!l&&this.speak(a,...l)},
 end(b){if(!b.out){b.out=.001;b.el.classList.remove('on')}},
 update(dt,ctx){this.t+=dt;const off=ctx.mode!=='ride'&&ctx.mode!=='photo';if(off!==this.was){this.was=off;this.el.classList.toggle('off',off)}if(off)return;this.w=this.el.clientWidth||innerWidth;this.h=this.el.clientHeight||innerHeight;
  ctx.camera.updateMatrixWorld();const p=ctx.player;
  if((this.scan-=dt)<=0){this.scan=.08;if(p.v>2.6)for(const[a,d]of this.people(1.15)){if(!(this.cool.miss>this.t)){this.react('miss',0,a)}}}
  for(let i=this.wait.length;i--;){const w=this.wait[i];if(this.t>=w.at){this.wait.splice(i,1);this.answer(w)}}
  this.quiet-=dt;this.next-=dt;if(this.next<=0&&this.quiet<=0&&ctx.mode==='ride')this.next=this.chat()?(this.on.length<2&&R()<.18?2.2:7+R()*8):.7;
  let last=null;for(let i=this.on.length;i--;){const b=this.on[i];b.t+=dt;if(b.out){b.out+=dt;if(b.out>.22){b.el.remove();this.on.splice(i,1);continue}}
   const a=b.a;if(!Array.isArray(ctx.sys.pedestrians?.L)){a.x+=(a.vx||0)*dt;a.z+=(a.vz||0)*dt}const[x,y,z]=this.head(a);if((b.look=(b.look||0)-dt)<=0){b.look=.25;b.hid=this.clear(a)?0:(b.hid||0)+1}if(z<.7||b.hid>1||a.gone||x<-b.w||x>this.w+b.w||b.t>b.ms)this.end(b);if(z<.7)continue;
   const X=clamp(x-b.w/2,10,this.w-b.w-10);let Y=clamp(y-b.h-13,this.h*.18+58,this.h*.78);if(last&&X<last.X+last.w+8&&X+b.w+8>last.X&&Y<last.Y+last.h+14&&Y+b.h+14>last.Y)Y=last.Y-b.h-14;
   last={X,Y,w:b.w,h:b.h};b.el.style.transform=`translate(${round(X)}px,${round(Y)}px)`;b.el.style.setProperty('--t',round(clamp(x-X,17,b.w-17))+'px');if(!b.out)b.el.classList.add('on')}}};
