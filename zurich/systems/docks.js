// Bike share stations of "Limmi" at the 207 places where the map has one. E docks your bike, A and D look along the row, E takes another.
// Each row finds its own strip of pavement near the mapped point: off the road and the rails, clear of walls, trees, lamps and crossings.
// Emits: dock {x,z,name,n,first} when the bike locks in · bike (kind, a string) when you ride off. Store: docks {key:{name,n}} · limmi (index of the paint).
// ctx.sys.docks: stations [{x,z,name,ry,slots}] near you, near (the station in reach), press() = the E key, bike {kind,paint}.
import * as THREE from 'three';
const {sin,cos,abs,min,max,hypot,atan2,PI,round,floor}=Math,cl=(v,a,b)=>max(a,min(b,v)),sm=t=>t*t*(3-2*t),wrap=a=>atan2(sin(a),cos(a));
const TOTAL=207,GAP=.7,BZ=.8,FAR=220; // docks stand 0.7 m apart; a locked bike's middle is 0.8 m in front of the row
// the paint of the fleet multiplies white and blue alike: the classic, three editions, and one bike in sixty is golden
const PAINT=[['Classic','#ffffff'],['Sunflower','#fff08c'],['Mint','#a9e8cd'],['Coral','#ffa893'],['Golden Limmi','#dc951c']];
const pick=r=>r<.0167?4:r<.70?0:1+floor((r-.70)/.3001*3);
const segD=(px,pz,ax,az,bx,bz)=>{const dx=bx-ax,dz=bz-az,q=cl(((px-ax)*dx+(pz-az)*dz)/(dx*dx+dz*dz||1),0,1);return hypot(ax+dx*q-px,az+dz*q-pz)};
const cross=(ax,az,bx,bz,cx,cz,dx,dz)=>{const o=(px,pz,qx,qz,rx,rz)=>(qx-px)*(rz-pz)-(qz-pz)*(rx-px);return o(ax,az,bx,bz,cx,cz)*o(ax,az,bx,bz,dx,dz)<0&&o(cx,cz,dx,dz,ax,az)*o(cx,cz,dx,dz,bx,bz)<0};
const CSS=`#dock{position:absolute;left:50%;bottom:21%;transform:translate(-50%,8px);opacity:0;visibility:hidden;transition:opacity .25s,transform .25s,visibility 0s .25s;display:flex;gap:2px;font:500 16px/1.2 "Helvetica Neue",Arial,sans-serif}
#dock.on{opacity:1;visibility:visible;transform:translate(-50%,0);transition:opacity .25s,transform .25s}
#dock button{pointer-events:auto;appearance:none;border:0;border-radius:3px;background:#14212be6;color:#fff;font:inherit;min-height:44px;padding:0 15px;display:flex;align-items:center;gap:10px;cursor:pointer;white-space:nowrap}
#dock button:hover{background:#17479e}#dock button:focus-visible{outline:3px solid #ffc800;outline-offset:2px}#dock kbd{font:700 14px/1 "Helvetica Neue",Arial,sans-serif;background:#fff;color:#14212b;border-radius:3px;padding:5px 8px}
#dock:not(.foot) .side{display:none}
#dockstamp{position:absolute;right:5%;top:24%;width:min(230px,38vw);opacity:0;transform:rotate(-9deg);transition:opacity .5s;pointer-events:none}
#dockstamp.on{opacity:1;transition:none;animation:dockstamp .24s cubic-bezier(.2,.9,.3,1)}@keyframes dockstamp{from{transform:rotate(-3deg) scale(1.7);opacity:0}}
@media(prefers-reduced-motion:reduce){#dockstamp.on{animation:none}}`;
const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
export default{id:'docks',order:62,
 init(ctx){this.ctx=ctx;this.tiles=new Map();this.memo=new Map();this.stations=[];this.near=null;this.state='ride';this.t=0;this.scan=0;this.fl=null;
  const b=ctx.store.get('docks',{});this.book=b&&typeof b==='object'&&!Array.isArray(b)?b:{};
  const i=ctx.store.get('limmi',0);this.bike={kind:'city',paint:PAINT[i]?i:0};
  ctx.world.onTile((e,t)=>{const k=t.i+'_'+t.j;if(e!=='add'){this.tiles.delete(k);return}const L=[],q=t.pts;for(let n=0;n<q.length;n+=6)if(q[n]===8)L.push({x:q[n+1],z:q[n+3],a:q[n+4]});this.tiles.set(k,L);this.scan=0});
  const s=document.createElement('style');s.textContent=CSS;document.head.append(s);
  const d=this.el=document.createElement('div');d.id='dock';const mk=(c,h,f)=>{const b=document.createElement('button');b.type='button';b.className=c;b.innerHTML=h;b.onclick=()=>{f();b.blur()};d.append(b);return b};
  mk('side','<kbd>A</kbd>',()=>this.shift(-1)).setAttribute('aria-label','Bike to the left');this.btn=mk('main','<kbd>E</kbd><span></span>',()=>this.press());mk('side','<kbd>D</kbd>',()=>this.shift(1)).setAttribute('aria-label','Bike to the right');this.lab=this.btn.querySelector('span');ctx.ui.append(d);
  this.st=document.createElement('div');this.st.id='dockstamp';ctx.ui.append(this.st);
  ctx.on('key',k=>{if(k==='KeyE')this.press();else if(this.state==='foot'){if(k==='KeyA'||k==='ArrowLeft')this.shift(-1);else if(k==='KeyD'||k==='ArrowRight')this.shift(1);else if(k==='Escape')this.press()}});
  this.load()},
 async load(){const r=this.ctx.registry;if(!r.has('dock')||!r.has('bike_share'))return;const o={far:190},f=(n,v,c)=>r.fleet(n,v,c,o);
  const[free,taken,pillar,...bikes]=await Promise.all([f('dock',0,90),f('dock',1,140),f('dock',2,20),f('bike_share',0,60),f('bike_share',1,60),f('bike_share',2,60)]);if(!free||!taken||!pillar||bikes.some(b=>!b))return;
  for(const b of bikes)for(let i=0;i<b.max;i++)b.color(i,'#fff');this.fl={free,taken,pillar,bikes};this.dirty=true},
 // ---- where a row of docks fits
 /** everything within reach of a mapped point; null while a neighbouring tile is still on its way */
 around(x,z){const w=this.ctx.world,S=[],W=[],P=[],done=new Set();for(const a of[-22,22])for(const b of[-22,22]){const k=floor((x+a)/250)+'_'+floor((z+b)/250);if(done.has(k))continue;done.add(k);const t=w.tiles.get(k);if(!t||t.state===0)return null;if(t.state!==1)continue;
   for(const s of t.streets){const p=s.p;for(let n=0;n+3<p.length;n+=2)if(segD(x,z,p[n],p[n+1],p[n+2],p[n+3])<24+s.w/2)S.push({c:s.c,w:s.w,name:s.name,a:p[n],b:p[n+1],e:p[n+2],f:p[n+3]})}
   const q=t.solid;for(let n=0;n<q.length;n+=4)if(segD(x,z,q[n],q[n+1],q[n+2],q[n+3])<22)W.push([q[n],q[n+1],q[n+2],q[n+3]]);
   const T=t.pts;for(let n=0;n<T.length;n+=6)if(T[n]!==8&&T[n]!==18&&hypot(T[n+1]-x,T[n+3]-z)<20)P.push([T[n+1],T[n+3],T[n]===10?3:T[n]===6?1.8:T[n]===7||T[n]===24?1.4:.45])}
  P.push(...this.lamps(x,z));return{S,W,P}},
 /** the lamps that really stand here: street-lamps moves and adds some */
 lamps(x,z){const g=this.ctx.sys['street-lamps']?.grid,L=[];if(g?.get)for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(const l of g.get((floor(x/25)+a)+','+(floor(z/25)+b))||[])if(hypot(l.x-x,l.z-z)<20)L.push([l.x,l.z,.45]);return L},
 /** finds the best place for a row; a generator, so that the search spreads over frames */
 *settle(q){const{ctx}=this,w=ctx.world,A=this.around(q.x,q.z);if(!A)return null;const key=round(q.x)+'_'+round(q.z),R=ctx.kit.rng((round(q.x)*7919^round(q.z)*104729)>>>0),{S,W,P}=A,water=w.city?.water||[],skip=ctx.scatter?.skip||[];
  let road=null,rd=1e9,nm=null,nd=1e9;for(const s of S){const d=segD(q.x,q.z,s.a,s.b,s.e,s.f)-s.w/2;if(s.c<=9&&d<rd){rd=d;road=s}if(s.name&&s.c<=11&&d<nd){nd=d;nm=s.name}}
  const al=road?atan2(road.e-road.a,road.f-road.b):q.a+PI/2,inWater=(x,z)=>ctx.player.inPoly?.(water,x,z);
  const cost=(x,z,ry,n)=>{const M=B?min(40,B.k):40,c=cos(ry),s=sin(ry),h=n*GAP/2,at=(u,v)=>[x+u*c+v*s,z-u*s+v*c];let k=hypot(x-q.x,z-q.z)*.3,lo=1e9,hi=-1e9;
   for(const v of[-.35,.7,1.75])for(const u of[-h,-h/2,0,h/2,h+.95]){const[X,Z]=at(u,v);for(const e of S){if(e.c===11||e.c===9||e.c===17)continue;const d=segD(X,Z,e.a,e.b,e.e,e.f)-(e.c>14?1.5:e.w/2);if(d<.3)k+=e.c>14||e.c<7?3:e.c===13?4:1.4}
     for(const g of W)if(segD(X,Z,...g)<.35||cross(q.x,q.z,X,Z,...g)){k+=7;break}for(const g of skip)if(hypot(g.x-X,g.z-Z)<g.r)k+=.5;if(k>M)return k}
   for(const u of[-h,0,h]){const[X,Z]=at(u,3);for(const g of W)if(segD(X,Z,...g)<.6||cross(...at(u,.7),X,Z,...g)){k+=3;break}}
   for(const p of P){const dx=p[0]-x,dz=p[1]-z,u=dx*c-dz*s,v=dx*s+dz*c;if(u>-h-p[2]&&u<h+.9+p[2]&&v>-.35-p[2]&&v<1.7+p[2])k+=5}
   if(k>30||k>M)return k;for(const u of[-h,h]){const[X,Z]=at(u,.7),y=w.ground(X,Z);lo=min(lo,y);hi=max(hi,y);if(inWater(X,Z))k+=20}return k+max(0,hi-lo-.35)*6};
  let n=6+floor(R()*4),B=null;const walls=[...new Set(W.filter(g=>hypot(g[2]-g[0],g[3]-g[1])>5&&segD(q.x,q.z,...g)<9).map(g=>round(atan2(g[2]-g[0],g[3]-g[1])*20)/20))].slice(0,2);
  for(;;n--){for(const a of[al,...walls])for(const f of[PI/2,-PI/2])for(let u=-8;u<=8;u+=2){yield;for(let v=-8;v<=8;v+=1){const x=q.x+sin(a)*u+cos(a)*v,z=q.z+cos(a)*u-sin(a)*v,ry=wrap(a+f),k=cost(x,z,ry,n);if(!B||k<B.k)B={k,x,z,ry,n}}}if(B.k<5||n<=5)break}
  const T={key,name:nm||w.street(q.x,q.z,160,s=>s.name&&s.c<=12)?.name||'Zürich',x:B.x,z:B.z,ry:B.ry,n:B.n,k:B.k,P,c:cos(B.ry),s:sin(B.ry),h:B.n*GAP/2,slots:[]};const full=min(T.n-1,4+floor(R()*(T.n-3)));for(let i=0;i<T.n;i++)T.slots.push({p:pick(R()),v:floor(R()*3),on:false});
  const o=T.slots.map((_,i)=>[R(),i]).sort((a,b)=>a[0]-b[0]);for(let i=0;i<full;i++)T.slots[o[i][1]].on=true;T.slots.forEach((e,i)=>{e.u=(i-(T.n-1)/2)*GAP});return T},
 at(T,u,v){return[T.x+u*T.c+v*T.s,T.z-u*T.s+v*T.c]},
 local(T,x,z){const dx=x-T.x,dz=z-T.z;return[dx*T.c-dz*T.s,dx*T.s+dz*T.c]},
 // ---- drawing
 text(str,w,h,col,weight){const m=this.ctx.kit.textMesh(str,{size:h,color:col,weight});let o=m;m.traverse(e=>{if(e.isMesh)o=e});o.geometry.computeBoundingBox();const b=o.geometry.boundingBox,k=min(1,w/(b.max.x-b.min.x));m.scale.setScalar(k);o.receiveShadow=true;return m},
 sign(T){const g=T.sign=new THREE.Group(),[x,z]=this.at(T,T.h+.6,0);g.position.set(x,this.ctx.world.ground(x,z),z);g.rotation.y=T.ry;
  for(const s of[0,PI]){const f=new THREE.Group();f.rotation.y=s;const a=this.text(T.name,.45,.13,'#0b3f7d',700),b=this.text('Limmi',.52,.2,'#ffffff',800);a.position.set(0,1.95,.1);b.position.set(0,.62,.09);f.add(a,b);g.add(f)}this.ctx.scene.add(g)},
 unsign(T){if(!T.sign)return;this.ctx.scene.remove(T.sign);T.sign.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.map?.dispose();o.material.dispose()}});T.sign=null},
 draw(){const F=this.fl,w=this.ctx.world;if(!F)return;this.dirty=false;let a=0,b=0,c=0;const k=[0,0,0];
  for(const T of this.stations){const[px,pz]=this.at(T,T.h+.6,0);F.pillar.set(c++,px,w.ground(px,pz),pz,T.ry);
   for(const s of T.slots){const[x,z]=this.at(T,s.u,0),y=w.ground(x,z);if(!s.on){F.free.set(a++,x,y,z,T.ry);continue}F.taken.set(b++,x,y,z,T.ry);const e=this.pose(T,s,BZ),i=k[s.v]++,B=F.bikes[s.v];B.set(i,e.x,e.y,e.z,T.ry,1,e.p);B.color(i,PAINT[s.p][1])}}
  F.free.commit(a);F.taken.commit(b);F.pillar.commit(c);F.bikes.forEach((B,i)=>B.commit(k[i]))},
 pose(T,s,v){const w=this.ctx.world,[x,z]=this.at(T,s.u,v),f=w.ground(...this.at(T,s.u,v-.55)),r=w.ground(...this.at(T,s.u,v+.55));return{x,z,y:(f+r)/2,p:Math.atan((f-r)/1.1)}},
 look(){const f=this.ctx.focus,L=[];let missing=null,md=1e9;for(const t of this.tiles.values())for(const q of t){const d=hypot(q.x-f.x,q.z-f.z);if(d>FAR)continue;const k=round(q.x)+'_'+round(q.z),T=this.memo.get(k);if(T)L.push(T);else if(d<md){md=d;missing=q}}
  if(missing){if(this.jobAt!==missing){this.jobAt=missing;this.job=this.settle(missing)}const t0=performance.now();let r;do r=this.job.next();while(!r.done&&performance.now()-t0<3);if(!r.done)this.scan=0;else{this.jobAt=null;const T=r.value;if(T){this.memo.set(T.key,T);L.push(T)}}}
  if(this.T&&!L.includes(this.T))L.push(this.T);if(L.length!==this.stations.length||L.some(T=>!this.stations.includes(T))){for(const T of this.stations)if(!L.includes(T))this.unsign(T);this.stations=L;this.dirty=true}
  for(const T of L){const on=hypot(T.x-f.x,T.z-f.z)<70;if(on&&!T.sign&&this.fl)this.sign(T);else if(!on&&T.sign)this.unsign(T)}},
 // ---- the rider's part
 bp(){return this.ctx.sys['bike-player']},
 tint(){const m=this.bp()?.M?.paint;m?.color.set(PAINT[this.bike.paint][1])},
 press(){const c=this.ctx;if(this.state==='ride'){if(c.mode!=='ride'||c.cameraOwner||!this.near||c.sys.fountains?.near)return;this.enter(this.near)}else if(this.state==='foot'&&this.t>.35)this.leave()},
 /** you push the bike to the free dock closest to you, round the end of the row if you came from behind */
 enter(T){const c=this.ctx,p=c.player,[u,v]=this.local(T,p.pos.x,p.pos.z);const s=T.slots.filter(s=>!s.on).sort((a,b)=>abs(a.u-u)-abs(b.u-u))[0];if(!s)return;this.T=T;this.slot=s;
  const V=(u,v)=>{const[x,z]=this.at(T,u,v);return new THREE.Vector3(x,0,z)},L=[V(u,v)];if(v<2.1){const e=(u<0?-1:1)*(T.h+(u<0?.8:1.7));if(v<.3)L.push(V(e,min(v,-.2)));if(abs(u)<T.h+.3||v<.3)L.push(V(e,2.3))}L.push(V(s.u,2.9),V(s.u,1.9),V(s.u,BZ));
  this.path=new THREE.CatmullRomCurve3(L,false,'centripetal');this.len=this.path.getLength();this.dur=cl(this.len/2.6,1.3,4);this.yaw0=p.yaw;p.still();for(const k of['pedalling','braking','sprint','stand','skid','nohands','wheelie','stoppie','rumble'])p[k]=0;
  c.mode='dock';c.cameraOwner='docks';c.input.keys.clear();this.go('in');const r=this.bp()?.rider;if(r)r.visible=false},
 go(s){this.state=s;this.t=0;const k=this.ctx.camera;this.c0=k.position.clone();this.q0=k.quaternion.clone()},
 lock(){const c=this.ctx,T=this.T,s=this.slot;s.on=true;s.p=this.bike.paint;s.v=0;this.dirty=true;const g=this.bp()?.rig;if(g)g.visible=false;
  const e=this.book[T.key],first=!e;this.book[T.key]={name:T.name,n:(e?.n||0)+1};c.store.set('docks',this.book);const n=Object.keys(this.book).length;c.emit('dock',{x:T.x,z:T.z,name:T.name,n,first});this.stamp(T,n,first);
  // look at the most tempting other bike first
  const o=T.slots.filter(q=>q.on&&q!==s).sort((a,b)=>(b.p===4)-(a.p===4)||abs(a.u-s.u)-abs(b.u-s.u))[0];this.slot=o||s;this.go('foot')},
 shift(d){if(this.state!=='foot')return;const L=this.T.slots.filter(s=>s.on),i=L.indexOf(this.slot),n=L[cl(i+d,0,L.length-1)];if(n===this.slot)return;this.slot=n;const t=this.t;this.go('foot');this.t=max(.36,min(t,.36))},
 leave(){const c=this.ctx,T=this.T,s=this.slot,p=c.player,b=this.bp();s.on=false;this.dirty=true;this.bike={kind:'city',paint:s.p};c.store.set('limmi',s.p);this.tint();if(b?.rig)b.rig.visible=true;
  // back out and turn into the direction in which the traffic runs on this side
  const[x,z]=this.at(T,s.u,3),st=c.world.street(x,z,40,q=>q.c>=2&&q.c<=9);let want=T.ry+PI/2;if(st){const side=(x-st.x)*-st.dz+(z-st.z)*st.dx;const k=side>=0||st.f&2?1:-1;want=atan2(-st.dx*k,-st.dz*k)}
  this.sg=cos(want-T.ry-PI/2)>=cos(want-T.ry+PI/2)?1:-1;this.dur=1.7;p.still();this.go('out');this.roll(0)},
 roll(k){const p=this.ctx.player,T=this.T,s=this.slot,a=sm(k),v=BZ+a*2.2,tu=sm(cl((k-.3)/.7,0,1)),[x,z]=this.at(T,s.u+this.sg*tu*.5,v);this.move(x,z,T.ry+this.sg*tu*PI/2,-1)},
 move(x,z,yaw,dir=1){const p=this.ctx.player,w=this.ctx.world,d=hypot(x-p.pos.x,z-p.pos.z);p.dist+=d*dir;p.pos.set(x,w.ground(x,z),z);p.yaw=yaw;const c=cos(yaw)*.55,s=sin(yaw)*.55;p.pitch=Math.atan((w.ground(x-s,z-c)-w.ground(x+s,z+c))/1.1)},
 finish(){const c=this.ctx,p=c.player;this.state='ride';this.T=null;const q={x:p.pos.x,z:p.pos.z};c.world.collide(q,.5);p.pos.x=q.x;p.pos.z=q.z;p.yaw=wrap(p.yaw);p.look.set(0,0);p._c=null;p._nt=0;c.input.keys.clear();c.cameraOwner=null;c.mode='ride';this.away={...q,t:8};
  c.emit('bike',this.bike.kind);if(this.bike.paint===4)c.say('The golden Limmi. Most people never get to ride it.',4500)},
 stamp(T,n,first){const w=T.name.split(/(?<=[-\s])/),L=[''];for(const q of w)(L.at(-1)+q).length>13&&L.at(-1)?L.push(q):L[L.length-1]+=q;const y=104-(L.length-1)*11,fit=s=>s.length>11?` textLength="126" lengthAdjust="spacingAndGlyphs"`:'';
  this.st.innerHTML=`<svg viewBox="0 0 200 200" role="img" aria-label="${esc(T.name)}, station ${n} of ${TOTAL}"><circle cx="100" cy="100" r="96" fill="#f7f4ea"/><g fill="none" stroke="#17479e"><circle cx="100" cy="100" r="91" stroke-width="4"/><circle cx="100" cy="100" r="69" stroke-width="1.5"/></g><path id="dsa" d="M24.500 100a75.500 75.500 0 0 1 151 0" fill="none"/><path id="dsb" d="M14.500 100a85.500 85.500 0 0 0 171 0" fill="none"/><g fill="#17479e" font-family="Helvetica Neue,Arial,sans-serif" font-weight="700" text-anchor="middle"><text font-size="14" letter-spacing="2"><textPath href="#dsa" startOffset="50%">LIMMI · VELOSTATION</textPath></text><text font-size="14" letter-spacing="1"><textPath href="#dsb" startOffset="50%">${first?n+' VON '+TOTAL:'WIEDER DA'}</textPath></text>${L.map((l,i)=>`<text x="100" y="${y+i*22}" font-size="19"${fit(l.trim())}>${esc(l.trim())}</text>`).join('')}</g></svg>`;
  this.st.classList.remove('on');void this.st.offsetWidth;this.st.classList.add('on');this.stT=4.5},
 /** the side and distance from which no lamp or tree stands between you and the bike */
 spot(T,s){if(this._ss===s)return this._sv;const P=[...T.P,...this.lamps(T.x,T.z)];let b=null,bk=1e9;for(const v of[3.05,2.7,3.5])for(const f of[1,.4,-.4,-1]){const k=f*(s.u>0?-1:1),[ex,ez]=this.at(T,s.u+k*1.15,v),[ax,az]=this.at(T,s.u,.8);let c=abs(v-3.05)*.5+(1-f)*.2;for(const p of P)if(p[2]!==3){const d=segD(p[0],p[1],ex,ez,ax,az);if(d<.75)c+=(.75-d)*8}if(c<bk){bk=c;b=[k,v]}}this._ss=s;return this._sv=b},
 /** where you stand on the pavement to look at a bike */
 stand(){const T=this.T,s=this.slot,w=this.ctx.world,E=this._e??=new THREE.Vector3(),A=this._a??=new THREE.Vector3(),m=this._m??=new THREE.Matrix4(),q=this._q??=new THREE.Quaternion(),[k,ez0]=this.spot(T,s),[ex,ez]=this.at(T,s.u+k*1.15,ez0),[ax,az]=this.at(T,s.u+k*.1,.55),o={x:ex,z:ez};w.collide(o,.3);E.set(o.x,w.ground(o.x,o.z)+1.62,o.z);A.set(ax,w.ground(ax,az)+.72,az);q.setFromRotationMatrix(m.lookAt(E,A,THREE.Object3D.DEFAULT_UP));return{p:E,q}},
 ridePose(){const c=this.ctx,k=c.camera,p0=k.position.clone(),q0=k.quaternion.clone();c.mode='ride';c.cameraOwner=null;c.player.look.set(0,0);c.player._c=null;c.player.camera(0);const r={p:k.position.clone(),q:k.quaternion.clone()};c.mode='dock';c.cameraOwner='docks';k.position.copy(p0);k.quaternion.copy(q0);return r},
 glide(to,k){const c=this.ctx.camera;k=sm(cl(k,0,1));c.position.lerpVectors(this.c0,to.p,k);c.quaternion.slerpQuaternions(this.q0,to.q,k)},
 scene(dt){const T=this.T;this.t+=dt;
  if(this.state==='in'){const k=min(1,this.t/this.dur),a=k<.5?2*k*k*(1-k*.0):1-(1-k)*(1-k)*2,q=this.path.getPointAt(cl(a,0,1)),t=this.path.getTangentAt(cl(a,0,1)),y=atan2(-t.x,-t.z);this.move(q.x,q.z,k<1?this.yaw0+wrap(y-this.yaw0)*sm(cl(k*4,0,1)):T.ry);this.glide(this.stand(),this.t/min(this.dur,1.6));if(k===1)this.lock()}
  else if(this.state==='foot')this.glide(this.stand(),(this.t+.25)/1);
  else if(this.state==='out'){const k=min(1,this.t/this.dur);this.roll(k);const r=this.bp()?.rider;if(r&&(k===1||k>.45&&this.ctx.player.view!=='bars'))r.visible=true;this.glide(this.ridePose(),(this.t-.35)/(this.dur-.35));if(k===1)this.finish()}},
 /** the row is solid */
 solid(dt){const p=this.ctx.player,q=p.pos;for(const T of this.stations){if(abs(q.x-T.x)+abs(q.z-T.z)>14)continue;const[u,v]=this.local(T,q.x,q.z),x0=-T.h-.3,x1=T.h+1.15,z0=-.6,z1=T.slots.some(s=>s.on)?1.95:.5;if(u<=x0||u>=x1||v<=z0||v>=z1)continue;const d=[u-x0,x1-u,v-z0,z1-v],i=d.indexOf(min(...d)),n=this.at(T,i===0?x0:i===1?x1:u,i===2?z0:i===3?z1:v);if(p.air&&q.y-this.ctx.world.ground(q.x,q.z)>1.1)continue;q.x=n[0];q.z=n[1];p.v*=max(0,1-dt*5)}},
 update(dt,ctx){const p=ctx.player;if(!p?.pos)return;if(!this.tinted&&this.bp()?.M){this.tinted=true;this.tint()}
  this.scan-=dt;if(this.scan<=0){this.scan=.15;this.look()}if(this.state!=='ride')this.scene(dt);else if(ctx.mode==='ride'&&!ctx.cfg.cam)this.solid(dt);if(this.dirty)this.draw();
  if(this.stT>0&&(this.stT-=dt)<=0)this.st.classList.remove('on');
  let near=null,bd=3;if(this.state==='ride'&&ctx.mode==='ride'&&!ctx.cameraOwner&&!ctx.cfg.cam&&abs(p.v)<6&&!p.air&&this.fl)for(const T of this.stations){const[u,v]=this.local(T,p.pos.x,p.pos.z),d=hypot(max(0,abs(u)-T.h),v<0?-v+.8:max(0,v-1.8));if(d<bd&&T.slots.some(s=>!s.on)){bd=d;near=T}}
  const A=this.away;if(A&&this.state==='ride'){if((A.t-=dt)<0||hypot(p.pos.x-A.x,p.pos.z-A.z)>5)this.away=null;else near=null}this.near=near;const say=this.state==='foot'?'Take '+(PAINT[this.slot.p][0]==='Classic'?'this bike':this.slot.p===4?'the '+PAINT[4][0]:'the '+PAINT[this.slot.p][0]+' edition'):near&&!ctx.sys.fountains?.near?'Dock the bike':'';
  if(say!==this.said){this.said=say;this.el.classList.toggle('on',!!say);if(say)this.lab.textContent=say;this.el.classList.toggle('foot',this.state==='foot')}}};
