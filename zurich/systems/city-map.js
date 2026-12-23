// The city map: M lifts the camera off the handlebars until Zurich lies below; choose a place or a street and it swoops down.
import * as THREE from 'three';
import {patch} from '../js/kit.js';
import {layer} from './city-map-layer.js';
// name, x, z, rank (1 is always tried first), kind: q quarter, s sight; then the plate's height in metres, and at:[x,z] where to stand when no street leads there
const P=[
 ['Altstadt',330,120,.5,'q'],['Seefeld',1185,1552,2,'q'],['Enge',-555,1254,2,'q'],['Wollishofen',-452,3199,1,'q'],['Leimbach',-1496,4370,2,'q'],
 ['Wiedikon',-1545,812,1,'q'],['Albisrieden',-3975,-156,1,'q'],['Altstetten',-3920,-1713,1,'q'],['Höngg',-3035,-3226,1,'q'],['Wipkingen',-984,-2309,2,'q'],
 ['Unterstrass',160,-1747,2,'q'],['Oerlikon',501,-4109,1,'q'],['Seebach',482,-5443,2,'q'],['Affoltern',-2001,-4964,1,'q'],['Schwamendingen',2548,-3527,1,'q'],
 ['Fluntern',1756,-791,2,'q'],['Hottingen',1848,320,2,'q'],['Witikon',4133,1621,1,'q'],['Langstrasse',-807,-477,2,'q'],['Zürich West',-1507,-1700,1,'q'],
 ['Hauptbahnhof',197,-535,1,'s',18],['Grossmünster',487,328,2,'s',55],['Fraumünster',278,373,4,'s',50],['Bellevue',583,655,3,'s'],['Bürkliplatz',260,720,3,'s'],['Paradeplatz',107,372,3,'s'],
 ['Opernhaus',711,897,3,'s',20],['Lindenhof',242,9,4,'s'],['ETH',761,-373,3,'s',30],['Letten',-384,-1550,4,'s'],['Prime Tower',-1556,-1423,3,'s',120],['Letzigrund',-2567,-1031,3,'s',15],
 ['Zürichhorn',1093,1965,3,'s'],['Rote Fabrik',-60,3260,3,'s',10],['Sihlcity',-1088,1640,3,'s',15],['Hallenstadion',1004,-4277,3,'s',15],['Zoo',3091,-1328,2,'s',10],['Dolder',2712,-15,3,'s',20],['Uetliberg',-3457,2668,1,'s',30,[-3420,2674]]
].map(([name,x,z,rank,kind,h=4,at])=>({name,x,z,rank,kind,h,at}));
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)},turn=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a)),mix=(a,b,k)=>a+(b-a)*k;
const CSS=`#citymap{position:absolute;inset:0;visibility:hidden;touch-action:none;cursor:grab;font:600 14px/1 "Helvetica Neue",Helvetica,Arial,sans-serif;overflow:hidden}
#citymap.on{visibility:visible;pointer-events:auto}#citymap.drag{cursor:grabbing}#citymap.hit{cursor:pointer}
#ui.mapping>:not(#citymap):not([data-map]){visibility:hidden!important}
#citymap button{font:inherit;color:#fff;border:0;margin:0;cursor:pointer;touch-action:none}
.cm-l{position:absolute;left:0;top:0;background:none;padding:0 0 13px;opacity:0;visibility:hidden;transition:opacity .22s,visibility 0s .22s;will-change:transform}
.cm-l.s{padding-bottom:20px}.cm-l.v{opacity:1;visibility:visible;transition:opacity .22s}
.cm-l b{display:block;background:#1c4c9c;border:1.5px solid #fff;outline:1.5px solid #1c4c9c;border-radius:2px;padding:5px 9px 6px;white-space:nowrap;font-weight:600;box-shadow:0 2px 7px rgba(8,20,40,.4)}
.cm-l.q b{font-size:16px;padding:6px 11px 7px}.cm-l.s b{font-size:13px}
.cm-l.s:after{content:"";position:absolute;left:50%;bottom:0;width:2px;height:19px;margin-left:-1px;background:#fff}
.cm-l:hover b,.cm-l:focus-visible b{background:#fff;color:#1c4c9c;border-color:#1c4c9c;outline-color:#fff}.cm-l:focus{outline:0}
#cm-me{position:absolute;left:0;top:0;width:22px;height:22px;margin:-11px;pointer-events:none}#cm-me svg{display:block}
#cm-me i{position:absolute;left:50%;top:26px;transform:translateX(-50%);font-style:normal;font-size:13px;white-space:nowrap;text-shadow:0 1px 3px #0a1a30,0 0 5px #0a1a30}
#cm-spot{position:absolute;left:0;top:0;pointer-events:none;visibility:hidden}#cm-spot:before{content:"";position:absolute;left:-7px;top:-7px;width:10px;height:10px;border:2.5px solid #fff;border-radius:50%;box-shadow:0 0 0 1px #0a1a3088}
#cm-spot span{position:absolute;left:14px;top:-26px;background:#fff;color:#1c4c9c;border-radius:2px;padding:6px 9px;white-space:nowrap;font-size:13px;box-shadow:0 2px 6px rgba(8,20,40,.35)}#cm-spot.flip span{left:auto;right:14px}
.cm-b{position:absolute;background:#12305fee!important;border-radius:4px;height:44px;min-width:44px;padding:0 15px}.cm-b:hover{background:#1c4c9c!important}.cm-b:focus-visible{outline:2px solid #fff;outline-offset:2px}
#cm-back{left:calc(16px + env(safe-area-inset-left));top:calc(16px + env(safe-area-inset-top))}
#cm-north{right:calc(16px + env(safe-area-inset-right));top:calc(16px + env(safe-area-inset-top));padding:0;width:44px;display:grid;place-items:center}
#cm-tip{position:absolute;left:50%;bottom:calc(18px + env(safe-area-inset-bottom));transform:translateX(-50%);width:max-content;max-width:calc(100vw - 32px);box-sizing:border-box;text-align:center;line-height:1.35;font-weight:500;background:#12305fee;border-radius:4px;padding:9px 14px;pointer-events:none}
.cm-ui{opacity:0;transition:opacity .3s}#citymap.ready .cm-ui{opacity:1}#citymap:not(.ready) .cm-ui{pointer-events:none}`;
export default{id:'city-map',name:'City map',order:80,places:P,
 init(ctx){this.ctx=ctx;this.state='off';this.t=0;this.v=0;this.cur=null;this.goal=null;this.ptr=new Map();const T=matchMedia('(pointer:coarse)').matches;
  const st=document.createElement('style');st.textContent=CSS;const r=this.root=document.createElement('div');r.id='citymap';
  r.innerHTML=`<div id="cm-l"></div><div id="cm-spot"><span></span></div><div id="cm-me"><svg width="22" height="22" viewBox="-11 -11 22 22"><path d="M0-10 7 8 0 4-7 8Z" fill="#e2001a" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/></svg><i>You</i></div><button class="cm-b cm-ui" id="cm-back">Back to the bike</button><button class="cm-b cm-ui" id="cm-north" aria-label="Turn the map to north"><svg width="26" height="26" viewBox="-13 -13 26 26"><path d="M0-12 5 0H-5Z" fill="#e2001a"/><path d="M0 12 5 0H-5Z" fill="#fff"/></svg></button><div id="cm-tip" class="cm-ui">${T?'Tap a place or a street to ride there. Pinch to zoom, twist to turn.':'Click a place or a street to ride there. Drag to move, scroll to zoom, right-drag to turn.'}</div>`;
  ctx.ui.append(st,r);const q=s=>r.querySelector(s);this.me=q('#cm-me');this.spot=q('#cm-spot');this.needle=q('#cm-north svg');const box=q('#cm-l');
  this.L=P.map(p=>{const e=document.createElement('button');e.className='cm-l '+p.kind;const b=document.createElement('b');b.textContent=p.name;e.append(b);box.append(e);e.place=p;e.tabIndex=-1;return{...p,e,on:false,w:0,hh:0}});
  r.addEventListener('contextmenu',e=>e.preventDefault());r.addEventListener('pointerdown',e=>this.down(e));r.addEventListener('pointermove',e=>this.move(e));r.addEventListener('pointerup',e=>this.up(e));r.addEventListener('pointercancel',e=>{this.ptr.delete(e.pointerId);this.moved=99});r.addEventListener('pointerleave',()=>this.hover=null);
  r.addEventListener('wheel',e=>{e.preventDefault();if(this.state!=='map')return;this.zoom(Math.exp(cl(e.deltaY*(e.deltaMode?30:1),-240,240)*(e.ctrlKey?.008:.0016)),e.clientX,e.clientY)},{passive:false});
  // Enter on a focused plate or button; pointer taps are handled in up()
  r.addEventListener('click',e=>{if(e.detail===0)this.act(e.target)});
  ctx.on('key',k=>{if(k==='KeyM')this.toggle();else if(k==='Escape'&&this.state!=='off')this.close();else if(this.state==='map'&&(k==='Equal'||k==='NumpadAdd'))this.zoom(.7);else if(this.state==='map'&&(k==='Minus'||k==='NumpadSubtract'))this.zoom(1.4)})},
 toggle(){this.state==='off'||this.v<0||this.dir<0?this.open():this.close()},
 /** lift off. Works from riding only (or while landing). */
 open(){const c=this.ctx;if(this.state==='fly'){this.dir=1;this.gate=0;return true}if(this.state!=='off'||c.mode!=='ride'||c.cameraOwner||c.started===false)return false;
  const p=c.player,f=c.camera.fov;this.rideFov=p.view==='bars'?70:58;const W=innerWidth/innerHeight;this.fov=W<.8?58:46;c.player.v=0;this.A=this.ridePose();this.A.fov=f;
  c.mode='map';c.cameraOwner='city-map';c.freeFocus=true;c.focus.x=p.pos.x;c.focus.z=p.pos.z;this.fog=c.scene.fog?.density;
  this.cur={x:W<.8?300:-150,z:W<.8?150:-350,D:W<.8?7000:5600,az:0,tilt:W<.8?.12:0};this.goal={...this.cur};this.dir=1;this.v=0;this.t=0;this.gate=0;this.state='fly';this.vel=null;
  this.root.classList.add('on');c.ui.classList.add('mapping');layer.open(c);if(!this.grid)this.index();c.emit('map',{open:true});return true},
 close(){if(this.state==='off')return;if(this.state==='fly'){this.dir=-1;return}this.fly(this.ctx.player.pos.x,this.ctx.player.pos.z)},
 /** swoop down to a place: {x,z,yaw} */
 fly(){const c=this.ctx;this.A=this.ridePose();this.A.fov=this.rideFov;this.t=1;this.v=0;this.dir=-1;this.state='fly';this.gate=9;c.focus.x=c.player.pos.x;c.focus.z=c.player.pos.z;this.root.classList.remove('ready','hit');this.spot.style.visibility='hidden';document.activeElement?.blur?.()},
 land(x,z,yaw,then){if(this.state!=='map')return false;this.ctx.player.place(x,z,yaw);this.fine=then||null;this.fly();return true},
 landAt(p){if(p.at){const[x,z]=p.at,y=Math.atan2(x-p.x,z-p.z);return this.land(x,z,y,()=>this.ctx.player.place(x,z,y))}const s=this.approach(p);if(s)return this.land(s.x,s.z,s.yaw,()=>this.settle(p,s));return this.land(p.x,p.z,0,()=>this.settle(p,null))},
 landStreet(s){let dx=s.dx,dz=s.dz;const a=this.cur.az;if(!(s.f&2)&&-dx*Math.sin(a)-dz*Math.cos(a)<0){dx=-dx;dz=-dz}const q=this.lane(s.x,s.z,dx,dz,s.w);return this.land(q.x,q.z,q.yaw,()=>this.settle(null,q))},
 lane(x,z,dx,dz,w){const o=Math.min(2,w*.25);return{x:x-dz*o,z:z+dx*o,yaw:Math.atan2(-dx,-dz)}},
 // the best bit of street from which to see a place: 35 to 110 m away, the street pointing at it
 approach(p){let best=null,bs=-9;const R=p.kind==='q'?160:170;this.near(p.x,p.z,R,(e,ax,az,bx,bz)=>{const l=Math.hypot(bx-ax,bz-az);if(l<6)return;for(let d=3;d<l;d+=8){const x=ax+(bx-ax)*d/l,z=az+(bz-az)*d/l,vx=p.x-x,vz=p.z-z,D=Math.hypot(vx,vz);for(const s of(e[4]&2)?[1]:[1,-1]){const ux=(bx-ax)/l*s,uz=(bz-az)/l*s,al=(vx*ux+vz*uz)/(D||1);const q=p.kind==='q'?-D/60-(e[2]<6?0:.3):al*2-Math.abs(D-70)/70-(e[2]===2?.25:0);if(q>bs){bs=q;best=this.lane(x,z,ux,uz,e[3])}}}});return best},
 // the detailed tiles have arrived: put the wheels on the real street, clear of walls
 settle(p,s){const c=this.ctx,w=c.world,P=c.player,x=P.pos.x,z=P.pos.z;let q=null,yaw=P.yaw;const st=w.street(x,z,s?15:400,s?undefined:t=>t.c!==13&&t.c<14);if(st){let{dx,dz}=st;const fx=s?-Math.sin(s.yaw):(p?.x??x)-st.x||1,fz=s?-Math.cos(s.yaw):(p?.z??z)-st.z||1;if(dx*fx+dz*fz<0){dx=-dx;dz=-dz}q=this.lane(st.x,st.z,dx,dz,st.w)}else q={x,z,yaw};const v=new THREE.Vector3(q.x,0,q.z);for(let i=0;i<4&&w.collide(v,1);i++);P.place(v.x,v.z,q.yaw)},
 // ---- streets under the pointer
 index(){const c=this.ctx.world.city,G=this.grid=new Map();c.edges.forEach((e,i)=>{if(e[2]<2||/tunnel/i.test(c.names[e[5]]||''))return;const a=c.nodes[e[0]],b=c.nodes[e[1]],p=e.p=[a[0],a[1],...e[6],b[0],b[1]];for(let k=0;k+3<p.length;k+=2){const n=Math.ceil(Math.hypot(p[k+2]-p[k],p[k+3]-p[k+1])/80)||1;let last;for(let m=0;m<=n;m++){const q=Math.floor((p[k]+(p[k+2]-p[k])*m/n)/100)*1000+Math.floor((p[k+1]+(p[k+3]-p[k+1])*m/n)/100);if(q!==last){last=q;let L=G.get(q);L||G.set(q,L=[]);L.push(e,k)}}}})},
 near(x,z,r,f){const a=Math.floor((x-r)/100),b=Math.floor((x+r)/100),c=Math.floor((z-r)/100),d=Math.floor((z+r)/100);for(let i=a;i<=b;i++)for(let j=c;j<=d;j++){const L=this.grid.get(i*1000+j);if(L)for(let n=0;n<L.length;n+=2){const p=L[n].p,k=L[n+1];f(L[n],p[k],p[k+1],p[k+2],p[k+3])}}},
 streetAt(x,z){if(Math.abs(x+500)>5400||Math.abs(z+500)>5400)return null;const R=cl(this.cur.D*.018,22,120);let best=null,bd=R;this.near(x,z,R,(e,ax,az,bx,bz)=>{const dx=bx-ax,dz=bz-az,l=dx*dx+dz*dz;if(l<.01)return;const q=cl(((x-ax)*dx+(z-az)*dz)/l,0,1),X=ax+dx*q,Z=az+dz*q,d=Math.hypot(X-x,Z-z);if(d<bd){bd=d;const n=Math.sqrt(l);best={x:X,z:Z,dx:dx/n,dz:dz/n,w:e[3],f:e[4],name:this.ctx.world.names[e[5]]||''}}});return best},
 ray(px,py){const c=this.ctx.camera;return new THREE.Vector3(px/innerWidth*2-1,1-py/innerHeight*2,.5).unproject(c).sub(c.position).normalize()},
 pick(px,py){const o=this.ctx.camera.position,d=this.ray(px,py),w=this.ctx.world;if(d.y>-.02)return null;let a=0,b=0;const st=Math.max(4,this.cur.D/150);for(;b<20000;b+=st){if(o.y+d.y*b<=w.terrain(o.x+d.x*b,o.z+d.z*b))break;a=b}for(let i=0;i<12;i++){const m=(a+b)/2;if(o.y+d.y*m<=w.terrain(o.x+d.x*m,o.z+d.z*m))b=m;else a=m}return{x:o.x+d.x*b,z:o.z+d.z*b}},
 flat(px,py){const o=this.ctx.camera.position,d=this.ray(px,py),k=Math.min((o.y-this.ty)/Math.max(.05,-d.y),this.cur.D*3);return{x:o.x+d.x*k,z:o.z+d.z*k}},
 // ---- hands
 act(el){const l=el.closest?.('.cm-l');if(l&&l.classList.contains('v'))this.landAt(l.place);else if(el.closest?.('#cm-back'))this.close();else if(el.closest?.('#cm-north')){this.goal.az=this.cur.az-turn(0,this.cur.az);this.goal.tilt=0}else return false;return true},
 down(e){if(this.state!=='map')return;e.preventDefault();this.root.setPointerCapture(e.pointerId);if(!this.ptr.size){this.moved=0;this.target=e.target;this.multi=false}else this.multi=true;this.ptr.set(e.pointerId,{x:e.clientX,y:e.clientY,b:e.button||e.ctrlKey||e.shiftKey});this.vel=null;this.hover=null},
 move(e){if(this.state!=='map')return;const p=this.ptr.get(e.pointerId);if(!p){if(e.pointerType==='mouse')this.hover={x:e.clientX,y:e.clientY,el:e.target};return}
  const g=this.goal,ox=p.x,oy=p.y;this.moved+=Math.hypot(e.clientX-ox,e.clientY-oy);if(this.moved<6&&!this.multi)return;this.root.classList.add('drag');
  if(this.ptr.size===1){p.x=e.clientX;p.y=e.clientY;if(p.b){g.az-=(p.x-ox)*.006;g.tilt=cl(g.tilt+(p.y-oy)*.004,-.5,.75)}else this.pan(ox,oy,p.x,p.y,e.timeStamp)}
  else{const[a,b]=[...this.ptr.values()],m0=[(a.x+b.x)/2,(a.y+b.y)/2],d0=Math.hypot(a.x-b.x,a.y-b.y)||1,r0=Math.atan2(b.y-a.y,b.x-a.x);p.x=e.clientX;p.y=e.clientY;const m1=[(a.x+b.x)/2,(a.y+b.y)/2],d1=Math.hypot(a.x-b.x,a.y-b.y)||1,r1=Math.atan2(b.y-a.y,b.x-a.x);this.pan(...m0,...m1);this.vel=null;this.zoom(d0/d1,...m1);g.az+=turn(r0,r1)}},
 up(e){const p=this.ptr.get(e.pointerId);if(!p)return;this.ptr.delete(e.pointerId);if(this.ptr.size)return;this.root.classList.remove('drag');if(this.vel&&e.timeStamp-this.vel.t>70)this.vel=null;if(this.state!=='map'||this.moved>=6||this.multi)return;this.vel=null;if(this.act(this.target)||p.b)return;const q=this.pick(e.clientX,e.clientY),s=q&&this.streetAt(q.x,q.z);if(s)this.landStreet(s);else this.miss()},
 miss(){const t=this.root.querySelector('#cm-tip');this.tip??=t.textContent;t.textContent='No street there. Try closer to a road.';clearTimeout(this.tt);this.tt=setTimeout(()=>t.textContent=this.tip,2200)},
 pan(x0,y0,x1,y1,t){const a=this.flat(x0,y0),b=this.flat(x1,y1),g=this.goal,dx=a.x-b.x,dz=a.z-b.z;g.x+=dx;g.z+=dz;if(t){const v=this.vel,dt=Math.max(8,t-(v?.t??t-16))/1000;this.vel={x:mix(v?.x||0,dx/dt,.4),z:mix(v?.z||0,dz/dt,.4),t}}this.keep()},
 zoom(f,px=innerWidth/2,py=innerHeight/2){const g=this.goal,D=cl(g.D*f,260,9500),k=1-D/g.D,q=this.flat(px,py);g.x+=(q.x-g.x)*k;g.z+=(q.z-g.z)*k;g.D=D;this.vel=null;this.keep()},
 keep(){const g=this.goal;g.x=cl(g.x,-5700,4700);g.z=cl(g.z,-5700,4700)},
 // ---- camera
 ridePose(){const c=this.ctx,m=c.mode,o=c.cameraOwner,k=c.camera,n=k.near;k.updateMatrixWorld();const p0=k.position.clone(),r0=k.rotation.clone();c.mode='ride';c.cameraOwner=null;c.player.camera(0);const e=new THREE.Euler().setFromQuaternion(k.quaternion,'YXZ'),r={pos:k.position.clone(),pitch:e.x,yaw:e.y,roll:e.z,fov:this.rideFov};c.mode=m;c.cameraOwner=o;k.position.copy(p0);k.rotation.copy(r0);return r},
 mapPose(){const c=this.cur,far=ss(500,4500,c.D),pt=cl(mix(.82,.6,far)+c.tilt,.22,1.5),ty=this.ctx.world.terrain(c.x,c.z);this.ty=this.ty==null||this.state==='fly'?ty:mix(this.ty,ty,.12);const h=Math.cos(pt)*c.D,pos=new THREE.Vector3(c.x+Math.sin(c.az)*h,this.ty+Math.sin(pt)*c.D,c.z+Math.cos(c.az)*h);pos.y=Math.max(pos.y,this.ctx.world.terrain(pos.x,pos.z)+50);return{pos,yaw:c.az,pitch:-pt,roll:0,fov:this.fov}},
 tilesHere(){const{x,z}=this.ctx.player.pos,w=this.ctx.world;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const i=Math.floor(x/250)+a,j=Math.floor(z/250)+b;if(i<-24||i>=20||j<-24||j>=20)continue;if(!w.tiles.get(i+'_'+j)?.state)return false}return true},
 update(dt,ctx){if(this.state==='off')return;const k=ctx.camera,w=ctx.world,g=this.goal,c=this.cur;layer.update(ctx,this.state==='map'?1:ss(.35,.8,this.t),k.position.y-(this.ty||0));
  if(this.state==='map'){const K=ctx.input.keys,ax=(K.has('KeyD')||K.has('ArrowRight')?1:0)-(K.has('KeyA')||K.has('ArrowLeft')?1:0),az=(K.has('KeyS')||K.has('ArrowDown')?1:0)-(K.has('KeyW')||K.has('ArrowUp')?1:0);if(K.has('KeyQ'))g.az+=dt;if(K.has('KeyE'))g.az-=dt;
   if(ax||az){const s=c.D*.55*dt,C=Math.cos(c.az),S=Math.sin(c.az);g.x+=(ax*C+az*S)*s;g.z+=(az*C-ax*S)*s;this.keep()}
   if(this.vel&&!this.ptr.size){g.x+=this.vel.x*dt;g.z+=this.vel.z*dt;const f=Math.exp(-dt*4);this.vel.x*=f;this.vel.z*=f;if(Math.hypot(this.vel.x,this.vel.z)<c.D*.005)this.vel=null;this.keep()}
   const f=1-Math.exp(-dt*(this.ptr.size?26:11));for(const q of['x','z','az','tilt'])c[q]+=(g[q]-c[q])*f;c.D*=Math.pow(g.D/c.D,f);
   if(c.D<1500){ctx.focus.x=c.x;ctx.focus.z=c.z}const m=this.mapPose();k.position.copy(m.pos);k.rotation.set(m.pitch,m.yaw,0,'YXZ');this.lens(m.fov,1);this.hoverAt()}
  else{const B=this.mapPose(),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
   let want=this.dir;if(want<0&&this.gate>0){this.gate-=dt;if(this.tilesHere()||this.gate<=0){this.gate=0;if(this.fine){const f=this.fine;this.fine=null;f()}}else want=-cl((this.t-.6)/.14,0,1)}
   if(want<0&&!this.gate)ctx.player.pos.y=w.ground(ctx.player.pos.x,ctx.player.pos.z);if(want<0){const f=this.A.fov;this.A=this.ridePose();this.A.fov=mix(f,this.rideFov,Math.min(1,dt*3))}
   this.v+=(want-this.v)*Math.min(1,dt*7);this.t=cl(this.t+this.v*dt/(still?1:this.dir>0?4.2:3.8),0,1);this.pose(this.t,this.A,B);
   if(this.t>=1&&this.dir>0){this.state='map';this.root.classList.add('ready');for(const l of this.L)l.e.tabIndex=0}else if(this.t<=0&&this.dir<0)return this.done()}
  k.updateMatrixWorld();this.labels()},
 pose(t,A,B){const k=this.ctx.camera,s=t*t*t*(t*(t*6-15)+10),H=Math.max(30,B.pos.y-A.pos.y),n=Math.log(H/5),u=(Math.exp(n*s)-1)/(Math.exp(n)-1),h=Math.pow(u,1.2),p=k.position;p.set(mix(A.pos.x,B.pos.x,h),mix(A.pos.y,B.pos.y,u),mix(A.pos.z,B.pos.z,h));p.y=Math.max(p.y,this.ctx.world.terrain(p.x,p.z)+Math.min(1.2+u*600,25));
  // first look down at the bike left behind, then up over the town
  const dx=A.pos.x-B.pos.x,dz=A.pos.z-B.pos.z,yL=Math.hypot(dx,dz)<5?B.yaw:Math.atan2(-dx,-dz),d=Math.hypot(A.pos.x-p.x,A.pos.z-p.z),pL=-cl(Math.atan2(p.y-A.pos.y+20,d+12),.1,1.25),a=ss(.04,.5,s),b=ss(.5,1,s);const y1=A.yaw+turn(A.yaw,yL)*a;const y=y1+turn(y1,B.yaw)*b,x=mix(mix(A.pitch,pL,a),B.pitch,b);k.rotation.set(x,y,A.roll*(1-a),'YXZ');this.lens(mix(A.fov,B.fov,ss(0,.8,s)),ss(.2,.9,s))},
 lens(f,far){const c=this.ctx,k=c.camera,p=k.position,n=cl((p.y-c.world.terrain(p.x,p.z))*.03,.08,12);if(Math.abs(k.near-n)>n*.04||Math.abs(k.fov-f)>.01){k.near=n;k.fov=f;k.updateProjectionMatrix()}if(c.scene.fog&&this.fog!=null)c.scene.fog.density=mix(this.fog,Math.min(this.fog,.00005),far)},
 done(){const c=this.ctx,k=c.camera;this.state='off';this.fine=null;k.near=.08;k.fov=this.rideFov;k.updateProjectionMatrix();if(c.scene.fog&&this.fog!=null)c.scene.fog.density=this.fog;c.cameraOwner=null;c.freeFocus=false;c.mode='ride';c.player.v=0;c.player.camera(0);this.root.classList.remove('on','ready','drag','hit');c.ui.classList.remove('mapping');for(const l of this.L){l.on=false;l.e.classList.remove('v');l.e.tabIndex=-1}this.ptr.clear();this.hover=null;layer.close();c.emit('map',{open:false})},
 hoverAt(){const h=this.hover,s=this.spot;let q=null;if(h&&!this.ptr.size&&!h.el.closest('button')){const p=this.pick(h.x,h.y);q=p&&this.streetAt(p.x,p.z)}this.root.classList.toggle('hit',!!q);s.style.visibility=q?'visible':'hidden';if(q){const v=this.project(q.x,this.ctx.world.terrain(q.x,q.z)+1,q.z);s.style.transform=`translate(${v.x}px,${v.y}px)`;s.classList.toggle('flip',v.x>innerWidth-220);s.firstChild.textContent=q.name||'Ride here'}},
 project(x,y,z){const v=(this._v??=new THREE.Vector3()).set(x,y,z).project(this.ctx.camera);return{x:(v.x+1)/2*innerWidth,y:(1-v.y)/2*innerHeight,ok:v.z<1}},
 /** greedy by rank; a plate already shown keeps its place unless a more important one needs it */
 labels(){const W=innerWidth,H=innerHeight,w=this.ctx.world,p=this.ctx.player,show=this.state==='map'||this.t>.9,D=this.cur.D,used=show?[[0,0,210,70],[W-76,0,W,76],[W/2-Math.min(W/2,320),H-(W<700?84:64),W/2+Math.min(W/2,320),H]]:[];
  const m=this.project(p.pos.x,p.pos.y+2,p.pos.z);this.me.style.visibility=show&&m.ok?'visible':'hidden';this.me.style.transform=`translate(${m.x.toFixed(1)}px,${m.y.toFixed(1)}px)`;this.me.firstChild.style.transform=`rotate(${(-(p.yaw-this.ctx.camera.rotation.y)*180/Math.PI).toFixed(1)}deg)`;if(show&&m.ok)used.push([m.x-15,m.y-13,m.x+15,m.y+40]);
  this.needle.style.transform=`rotate(${(this.cur.az*180/Math.PI).toFixed(1)}deg)`;
  if(!this.L[0].w)for(const l of this.L){l.w=l.e.offsetWidth;l.hh=l.e.offsetHeight}
  const gap=D>3500?10:6;for(const l of this.L){const v=this.project(l.x,w.terrain(l.x,l.z)+l.h,l.z);l.X=v.x-l.w/2;l.Y=v.y-l.hh;l.in=show&&v.ok&&l.X>4&&l.X+l.w<W-4&&l.Y>4&&v.y<H-4&&(l.rank<4||D<4200);const near=Math.hypot(l.x-this.cur.x,l.z-this.cur.z);l.s=(D<2200&&l.kind==='s'?Math.min(l.rank,1.5):l.rank)-(l.on?.6:0)+near/40000}
  for(const l of [...this.L].sort((a,b)=>a.s-b.s)){const g=l.on?gap-3:gap,a=l.X-g,b=l.Y-g,c=l.X+l.w+g,d=l.Y+l.hh+g-(l.kind==='s'?0:4);const on=l.in&&!used.some(u=>a<u[2]&&c>u[0]&&b<u[3]&&d>u[1]);if(on)used.push([l.X,l.Y,l.X+l.w,l.Y+l.hh]);if(on!==l.on){l.on=on;l.e.classList.toggle('v',on)}if(on||l.e.style.transform)l.e.style.transform=`translate(${l.X.toFixed(1)}px,${l.Y.toFixed(1)}px)`}}
};
