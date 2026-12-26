// The rider: a bicycle that leans, climbs, coasts, hops and skids, and the camera on it. Owner: riding.
// Keys: W pedal · A/D steer · S brake (hold: walk back) · Shift stand · Space hop · C skid · X wheelie (W up, S down) · S then X stoppie
//       Z no hands · B bell · V view · Q look back · R back to the street · mouse drag looks around
// Fields: pos yaw v lean steer pitch (radians, left and up are +) · wheelie, stoppie (radians the front / back wheel is up, 0 = down)
//   pedalling braking sprint stand skid nohands (0..1) · slip (radians the bike points off its course) · crank (pedal angle) · air vy dist
//   surface asphalt|pavement|cobbles|gravel|grass|steps|rails · rumble 0..1 · road {name,c,w} or null
// Events: hop · land (vertical speed) · bump (speed into the wall) · bell · view · move · place {x,z} · splash {x,z} · wobble {k,v} · kerb {v}
//   surface (kind) · skid {on,v} · wheelie / stoppie / nohands {t,on}: ten times a second while it lasts, then once with on:false
import * as THREE from 'three';
const {abs,min,max,sin,cos,sign,hypot,atan2,sqrt,PI}=Math,clamp=(v,a,b)=>max(a,min(b,v)),ease=(k,dt)=>1-Math.exp(-k*dt),wrap=a=>atan2(sin(a),cos(a));
const GAUGE=.5,FRONT=.55; // trams run on metre gauge: rails 0.5 m either side; the front wheel touches down 0.55 m ahead
const RIDE={asphalt:[.05,0],pavement:[.06,.06],cobbles:[.1,.55],gravel:[.14,.35],grass:[.3,.3],steps:[.2,1],rails:[.1,.45]}; // rolling resistance, shake
const BUMPY=x=>(sin(x*7.3)+sin(x*11.9+1.7)+sin(x*19.1+.6)*.6)/2.6;
export class Player{
 constructor(ctx){this.ctx=ctx;const c=ctx.cfg,s=c.at||[479.6,468];this.pos=new THREE.Vector3(s[0],0,s[1]);this.yaw=(c.heading??323)*-PI/180;this.look=new THREE.Vector2();this.view=c.view||'bars';
  Object.assign(this,{v:0,lean:0,steer:0,vy:0,pitch:0,slope:0,wheelie:0,stoppie:0,slip:0,stand:0,skid:0,nohands:0,pedalling:0,braking:0,sprint:0,air:false,bob:0,crank:0,dist:0,surface:'asphalt',rumble:0,tilt:0,road:null,
   _near:[],_nx:1e9,_nz:1e9,_nt:0,_dip:0,_dv:0,_shake:0,_sv:0,_wob:0,_wt:9,_wd:0,_back:0,_time:0,_rev:0,_want:-9,_stuck:0,_safe:null,_sd:0,_wet:0,_hit:0,_trick:{},_calm:matchMedia('(prefers-reduced-motion: reduce)').matches?.2:1});
  this.pos.y=ctx.world.ground(s[0],s[1]);this._fresh=true;
  const I=ctx.input;addEventListener('keydown',e=>{if(e.target.matches?.('input,select,textarea')||e.ctrlKey||e.metaKey)return;if(!e.repeat){I.keys.add(e.code);ctx.emit('key',e.code)}if(/Arrow|Space/.test(e.code))e.preventDefault()});addEventListener('keyup',e=>I.keys.delete(e.code));addEventListener('blur',()=>I.keys.clear());
  ctx.on('key',k=>{if(ctx.mode!=='ride')return;if(k==='KeyV'){this.view=this.view==='bars'?'behind':'bars';this._c=null;ctx.emit('view',this.view)}if(k==='Space')this._want=this._time;if(k==='KeyR')this.reset();if(k==='KeyB')ctx.emit('bell')});
  let id=null,x=0,y=0;const cv=ctx.canvas,end=e=>{if(e.pointerId===id){id=null;this._drag=false;this._idle=0}};
  cv?.addEventListener('pointerdown',e=>{if(ctx.mode!=='ride'||id!==null||e.button>0)return;id=e.pointerId;x=e.clientX;y=e.clientY;this._drag=true;try{cv.setPointerCapture(id)}catch{}});
  cv?.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;this.look.x=clamp(this.look.x-(e.clientX-x)*.0042,-2.9,2.9);this.look.y=clamp(this.look.y-(e.clientY-y)*.0034,-.75,.95);x=e.clientX;y=e.clientY});
  cv?.addEventListener('pointerup',end);cv?.addEventListener('pointercancel',end)}
 /** forward direction: yaw 0 faces -z (north), positive yaw turns left (counter-clockwise from above) */
 get dir(){return{x:-sin(this.yaw),z:-cos(this.yaw)}}
 place(x,z,yaw){const w=this.ctx.world;this.pos.set(x,w.ground(x,z),z);if(yaw!=null)this.yaw=yaw;this.still();this._nt=0;this._fresh=true;this._safe=null;this._c=null;this.ctx.emit('place',{x,z})}
 /** has the piece of town under the wheels arrived? */
 get here(){const p=this.pos;return!!this.ctx.world.tiles.get(Math.floor(p.x/250)+'_'+Math.floor(p.z/250))?.state} // 1 loaded, -1 nothing there, 0 on its way
 still(){this.v=this.vy=this.steer=this.lean=this.slip=this._stuck=this._wet=this._rev=0;this._wt=9;this.air=false}
 /** back onto the nearest street, on the right-hand side, facing the way you were going if that is allowed */
 reset(){const p=this.pos,s=this.ctx.world.street(p.x,p.z,150,s=>s.c>=2&&s.c<=10)||this.cityStreet(p.x,p.z);if(!s)return;let{dx,dz}=s;const d=this.dir;if(!(s.f&2)&&d.x*dx+d.z*dz<0){dx=-dx;dz=-dz}const o=min(2.6,s.w*.27);
  const q={x:s.x-dz*o,y:0,z:s.z+dx*o};this.ctx.world.collide(q,.6);this.place(q.x,q.z,atan2(-dx,-dz))}
 /** nearest street in the whole-town plan, for places whose tiles are not here yet */
 cityStreet(x,z){const c=this.ctx.world.city;let b=null,bd=1e9;if(c)for(const e of c.edges){if(e[2]<2||e[2]>10)continue;const L=[...c.nodes[e[0]],...e[6],...c.nodes[e[1]]];if(hypot(L[0]-x,L[1]-z)>bd+600)continue;for(let i=0;i+3<L.length;i+=2){const dx=L[i+2]-L[i],dz=L[i+3]-L[i+1],l=hypot(dx,dz)||1,q=clamp(((x-L[i])*dx+(z-L[i+1])*dz)/l/l,0,1),X=L[i]+dx*q,Z=L[i+1]+dz*q,d=hypot(X-x,Z-z);if(d<bd){bd=d;b={x:X,z:Z,dx:dx/l,dz:dz/l,w:e[3],f:e[4],c:e[2],d}}}}return b}
 inPoly(L,x,z){x*=10;z*=10;for(const p of L){const b=p.bb??=(()=>{let a=1e9,b=-1e9,c=1e9,d=-1e9;for(const r of p)for(let i=0;i<r.length;i+=2){a=min(a,r[i]);b=max(b,r[i]);c=min(c,r[i+1]);d=max(d,r[i+1])}return[a,b,c,d]})();if(x<b[0]||x>b[1]||z<b[2]||z>b[3])continue;let o=false;for(const r of p)for(let i=0,n=r.length,j=n-2;i<n;j=i,i+=2)if(r[i+1]>z!==r[j+1]>z&&x<(r[j]-r[i])*(z-r[i+1])/(r[j+1]-r[i+1])+r[i])o=!o;if(o)return true}return false}
 /** collects the streets and rails close by, so that every frame only looks at a few pieces */
 gather(){const p=this.pos,w=this.ctx.world;this._nx=p.x;this._nz=p.z;this._nt=1;const N=this._near=[],R=16;const i=Math.floor(p.x/250),j=Math.floor(p.z/250);
  for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const t=w.tiles.get((i+a)+'_'+(j+b));if(t?.streets)for(const s of t.streets){const q=s.p;for(let n=0;n+3<q.length;n+=2){const x0=q[n],z0=q[n+1],dx=q[n+2]-x0,dz=q[n+3]-z0,l=hypot(dx,dz);if(l<.05)continue;const u=clamp(((p.x-x0)*dx+(p.z-z0)*dz)/l/l,0,1);if(hypot(x0+dx*u-p.x,z0+dz*u-p.z)<R+s.w/2)N.push({c:s.c,w:s.w,name:s.name,f:s.f,x:x0,z:z0,dx:dx/l,dz:dz/l,l,y:s.f&1&&s.y?.length?s.y[n/2]:null})}}}
  this._park=this.inPoly(w.city?.parks||[],p.x,p.z)?'grass':this.inPoly(w.city?.woods||[],p.x,p.z)?'gravel':null}
 /** what the wheels are on, and whether the front wheel has just dropped into a tram groove */
 feel(dt){const p=this.pos;this._nt-=dt;if(this._nt<=0||hypot(p.x-this._nx,p.z-this._nz)>8)this.gather();
  let best=null,rank=9,near=99;const d=this.dir,fx=p.x+d.x*FRONT,fz=p.z+d.z*FRONT,wet=this.ctx.weather.rain||0,snow=this.ctx.weather.snow||0;
  for(const s of this._near){if(s.y!=null&&abs(s.y-p.y)>2.5)continue;const u=(p.x-s.x)*s.dx+(p.z-s.z)*s.dz,e=-(p.x-s.x)*s.dz+(p.z-s.z)*s.dx;
   if(s.c<15){const D=hypot(e,u-clamp(u,0,s.l))-s.w/2;near=min(near,D);const r=s.c<9?1:s.c===13?0:s.c===10||s.c===9?2:3;if(D<.1&&(r<rank)){rank=r;best=s}continue}
   if(s.c===16&&abs(e)<1.4&&u>=0&&u<=s.l&&rank>3)best=best||s;if(s.c!==15)continue;
   const fu=(fx-s.x)*s.dx+(fz-s.z)*s.dz,fe=-(fx-s.x)*s.dz+(fz-s.z)*s.dx,side=abs(fe)>GAUGE;if(fu<0||fu>s.l||abs(fe)>2){s.o=null;continue}
   if(s.o!=null&&s.o!==side&&!this.air&&this.wheelie<.05&&this.v>1.6&&this._wt>1.3){const mx=-sin(this.yaw+this.slip),mz=-cos(this.yaw+this.slip),al=mx*s.dx+mz*s.dz,cr=abs(mx*s.dz-mz*s.dx),lim=.42+.16*max(wet,snow);
    if(cr<lim){const k=(1-cr/lim)*min(1,this.v/5)*(1+.4*wet);if(k>.12){this._wt=0;this._wob=min(1,.25+k);const ra=al>0?atan2(-s.dx,-s.dz):atan2(s.dx,s.dz);this._wd=clamp(wrap(ra-this.yaw),-.2,.2);this.v*=1-.12*k;this.ctx.emit('wobble',{k:this._wob,v:this.v})}}}s.o=side}
  this.road=best&&best.c<15?best:null;const old=((p.x-60)/430)**2+((p.z+150)/800)**2<1,c=best?.c;
  const k=!best?this._park||(old?'cobbles':'pavement'):c===13?'steps':c>=15?'rails':c===9||c===7&&old?'cobbles':c===14||c===12?'gravel':c===11?(this._park?'gravel':'pavement'):'asphalt';
  if(k!==this._kc){this._kc=k;this._kt=0}else this._kt+=dt;this._kd=max(0,(this._kd||0)-dt);
  if(k!==this.surface&&this._kt>.1){const a=this.surface;this.surface=k;if(!this.air&&abs(this.v)>1.5&&(a==='asphalt'||k==='asphalt')&&/pavement|cobbles|grass/.test(a+k)&&!this._kd){this._kd=.9;this._dv-=.12+min(.2,this.v*.02);this.ctx.emit('kerb',{v:this.v})}this.ctx.emit('surface',k)}
  this._roadD=near}
 /** runs the clock of a trick: ten events a second, one more when it is over */
 trick(n,on,dt){const T=this._trick,q=T[n];if(on){if(!q)T[n]={t:dt,e:0};else{q.t+=dt;q.e-=dt;if(q.e<=0){q.e=.1;this.ctx.emit(n,{t:q.t,on:true})}}}else if(q){delete T[n];if(q.t>.25)this.ctx.emit(n,{t:q.t,on:false})}}
 update(dt){if(this.ctx.mode==='ride'||this.ctx.mode==null)this.ride(dt);else for(const n of['wheelie','stoppie','nohands'])this.trick(n,false,0);this.camera(dt)}
 ride(dt){if(!(dt>0))return;const ctx=this.ctx,{input:I,world:w,weather:W}=ctx,K=I.keys,p=this.pos,ok=ctx.started!==false,k=(...a)=>ok&&a.some(q=>K.has(q))?1:0;this._time+=dt;
  if(this._fresh){p.y=w.ground(p.x,p.z);if(this.here){this._fresh=false;this._nt=0}} // bridges arrive with their tile: stand on top of them, not underneath
  let pedal=max(k('KeyW','ArrowUp'),ok?I.pedal:0),brake=max(k('KeyS','ArrowDown'),ok?I.brake:0),turn=clamp(k('KeyA','ArrowLeft')-k('KeyD','ArrowRight')-(ok?I.steer:0),-1,1);
  const sprint=k('ShiftLeft','ShiftRight'),X=k('KeyX'),grip=1-.25*max(W.rain||0,W.snow||0);this.feel(dt);const[roll,rough]=RIDE[this.surface];
  // tricks: X lifts the front wheel, S held first makes it the back wheel
  this._xt=X?(this._xt||0)+dt:0;if(!X)this._xmode=null;else if(!this._xmode&&!this.air){if(brake&&this.v>2.5)this._xmode='s';else if(this._xt>.1&&this.v>1.2&&!brake)this._xmode='w';if(this._xmode)this._tt=0}
  if(this._xmode==='w'&&brake&&this._tt<.25&&this.v>2.5){this._xmode='s';this._tt=0}
  if(this._xmode)this._tt+=dt;
  if(this._xmode==='w'){ // balance point 0.6 rad; the rider helps, but the wobble grows until W and S have to catch it
   const t=this._tt,e=this.wheelie-.6,sway=min(3.8,.35+.42*t)*(sin(t*1.3+.6)*.7+sin(t*2.17)*.5);let a=t<.6?-44*e-this._wv*12:-1.2*e-this._wv*2.2+sway*.55+(pedal*2-brake*3.2)*(t>.6?1:.2);if(this.air)a=-this._wv*2;
   this._wv+=a*dt;this.wheelie+=this._wv*dt;if(this.wheelie>1.15||this.v<.9||t>.6&&this.wheelie<.03){if(this.wheelie>1.15){this.v*=.45;this._dv-=.35}this._xmode='x'}}
  else{this._wv=min(this._wv||0,0)-9*dt;const was=this.wheelie;this.wheelie=max(0,this.wheelie+this._wv*dt);if(!this.wheelie){if(was)this._dv+=this._wv*.12;this._wv=0}}
  if(this._xmode==='s'){this.stoppie+=(min(.62,this.v*.13)*brake-this.stoppie)*ease(5,dt);if(!brake||this.v<.7)this._xmode='x'}else{const was=this.stoppie;this.stoppie=max(0,this.stoppie-dt*2.6);if(was&&!this.stoppie)this._dv-=.18}
  const up=this.wheelie>.12&&this._xmode==='w',tail=this._xmode==='s';this.trick('wheelie',up&&!this.air,dt);this.trick('stoppie',tail&&this.stoppie>.1,dt);
  const free=k('KeyZ')&&!brake&&!up&&!this.skid&&!this.air&&this.v>2.4;this.nohands+=((free?1:0)-this.nohands)*ease(7,dt);this.trick('nohands',!!free,dt);
  const skid=k('KeyC')&&this.v>1.5&&!up?1:0;if(skid!==this.skid&&(!this.air||!skid)){this.skid=skid;ctx.emit('skid',{on:!!skid,v:this.v})}
  // along the road: legs, motor (helps up to 25 km/h, most of all uphill), gravity, air, tyres, brakes
  const d=this.dir,h0=w.ground(p.x+d.x*FRONT,p.z+d.z*FRONT,p.y+.4),h1=w.ground(p.x-d.x*FRONT,p.z-d.z*FRONT,p.y+.4),sl=this.air?this.slope:clamp((h0-h1)/(2*FRONT),-.6,.6);this.slope+=(sl-this.slope)*ease(12,dt);const s=clamp(this.slope,-.42,.42);
  let v=this.v;const top=sprint?12.6:8.2;
  if(!this.air){const g=9.81*s/sqrt(1+s*s),help=pedal&&s>0?.5*clamp((7.6-v)/1.6,0,1):0;let a=pedal*(sprint?3.5:2.5)*max(0,1-max(0,v)/top)-g*(1-help*pedal);
   const slow=roll*(this.surface==='grass'||this.surface==='gravel'?1.6:1)+.0036*v*v+(v>0?brake*(tail?3.8:up?1.2:6.6)*grip:0)+skid*4.2*grip+(up?.12:0);
   if(v===0&&!pedal)a=0;v+=a*dt;const dv=slow*dt;v=abs(v)<=dv?0:v-sign(v)*dv;
   if(pedal>.2&&!brake&&v<1.4)v=min(1.4,max(v,0)+2.6*pedal*dt+max(0,g)*dt); // nobody gets stuck on a hill: the first metres always work
   else if(!pedal&&v<=.15&&!brake)v=min(0,v<-.15?v+(3-min(0,g))*dt:0); // a foot goes down

   if(brake&&v<=.05){this._rev+=dt;if(this._rev>.35)v=max(-1.3*brake,v-2.4*dt-max(0,-g)*dt)}else if(!brake)this._rev=0;
   if(this.surface==='steps'&&v>5)v-=(v-5)*dt*2.4}
  else v-=.0036*v*v*dt;
  this.v=v=clamp(v,-1.6,18.5);this.pedalling=v<-.05?0:pedal;this.sprint=sprint;this.braking=brake;this.stand+=((sprint&&pedal?1:0)-this.stand)*ease(5,dt);
  // turning: sharp at walking pace, at speed limited by how far a person dares to lean
  const av=abs(v),bend=(3.9+brake*.7)*(1-.3*max(W.rain||0,W.snow||0)),most=1.65/sqrt(1+(1.65*av/bend)**2),slowTurn=max(min(1,av/1.8),turn&&!this.air?.45:0);
  const want=turn*most*(1-.62*this.nohands)*(up?.6:1);this.steer+=(want/1.5-this.steer)*ease(turn?4.6:7.5,dt);let rate=this.steer*1.5*slowTurn*(v<-.05?-1:1);if(this.air)rate*=.25;
  this._wt+=dt;const wob=this._wob*Math.exp(-this._wt*3.2);let kick=0;if(this._wt<1.6){kick=this._wd*Math.exp(-this._wt*5)*3.2*this._wob+sin(this._wt*21)*wob*.42}
  if(this.nohands>.5)kick+=(sin(this._time*1.7)+sin(this._time*2.9))*.035*clamp(6/av,0,2);
  let extra=0;if(skid&&!this.air){extra=turn*1.15*min(1,v/4);this.slip-=(extra+rate*.35)*dt}this.slip=clamp(this.slip,-.95,.95);const back=this.slip*ease(skid?.7:5.5,dt);this.slip-=back;this.yaw=wrap(this.yaw+(rate+kick+extra)*dt);if(abs(this.slip)>.08&&!skid)this.v=v*=1-min(.5,abs(this.slip))*dt*1.5;
  this.lean+=(Math.atan(v*(rate+extra*.5)/9.81)*.92+wob*sin(this._wt*21+.8)*.16-this.lean)*ease(7,dt);
  // move in short steps so that no wall is thin enough to pass
  this.rail(dt,v);const course=this.yaw+this.slip,mx=-sin(course),mz=-cos(course),n=max(1,Math.ceil(av*dt/.3)),x0=p.x,z0=p.z;let nx=0,nz=0;v=this.v;for(let i=0;i<n;i++){p.x+=mx*v*dt/n;p.z+=mz*v*dt/n;const bx=p.x,bz=p.z;if(w.collide(p,.45)){nx+=p.x-bx;nz+=p.z-bz}}
  this._hit=max(0,this._hit-dt);const q=hypot(nx,nz);if(q>1e-5){nx/=q;nz/=q;const into=-(mx*nx+mz*nz)*sign(v||1);if(into>0){let tx=-nz,tz=nx;if(tx*mx+tz*mz<0){tx=-tx;tz=-tz}if(turn&&into>.93){const l={x:-cos(this.yaw),z:sin(this.yaw)};if((tx*l.x+tz*l.z)*turn<0){tx=-tx;tz=-tz}}
    const hard=av*into;if(hard>1.8&&!this._hit){this._hit=.5;this._dv-=min(.5,hard*.06);ctx.emit('bump',hard)}
    if(v>0){const wall=atan2(-tx,-tz),turnTo=wrap(wall-this.yaw);this.yaw=wrap(this.yaw+clamp(turnTo,-1,1)*ease(into>.8?3.5:7,dt)+sign(turnTo)*min(abs(turnTo),.25*dt));this.v=v=max(min(v,.9),v*(1-(1-sqrt(max(0,1-into*into)))*ease(16,dt))-av*into*.25*dt)}else this.v=0}}
  const moved=hypot(p.x-x0,p.z-z0);this.dist+=moved*sign(v||1);
  if(pedal>.3&&!brake&&moved<.25*dt)this._stuck+=dt;else this._stuck=max(0,this._stuck-dt*2);if(this._stuck>1.2)this.yaw=wrap(this.yaw+1.8*dt*(turn||1));if(this._stuck>4.5){this.reset();return}
  if(p.x<-5950||p.x>4950||p.z<-5950||p.z>4950){p.x=clamp(p.x,-5950,4950);p.z=clamp(p.z,-5950,4950);this.v=0}
  // up and down
  const hop=this._time-this._want<.16;if(hop&&!this.air&&!up){this._want=-9;this.vy=this.v>1?3.7:2.7;this.air=true;ctx.emit('hop')}
  const g=w.ground(p.x,p.z,p.y);if(this.air){this.vy-=11*dt;p.y+=this.vy*dt;if(p.y<=g&&this.vy<=max(0,this.slope*v)+.01||p.y<g-.6){p.y=g;this.air=false;this._dv+=max(-1.1,this.vy*.13);ctx.emit('land',this.vy);this.vy=0}else if(p.y<g)p.y=g}
  else{const e=g-p.y;p.y+=e>0?min(e,max(e*ease(16,dt),av*dt*.8)):max(e,-(av*.75+2.2)*dt);if(p.y-g>.4){this.air=true;this.vy=clamp(this.slope*v,-3,2)}}
  this.water(dt);this.pitch+=(Math.atan(this.slope)-this.pitch)*ease(7,dt);
  // the shaking: cobbles and stairs come through the bars, landings and kerbs press into the arms
  this.rumble=this.air?0:rough*min(1,av/4.5)*(up?.5:1);this._shake=(this.surface==='steps'?abs(sin(this.dist*PI/.34))-.6:BUMPY(this.dist))*this.rumble;
  this._dv+=(-this._dip*170-this._dv*17)*dt;this._dip=clamp(this._dip+this._dv*dt,-.16,.08);
  if(this.pedalling)this.crank+=dt*clamp(this.v*1.3,3.5,sprint?11.5:9);this.bob=this.crank;ctx.emit('move',this)}
 /** railings on bridges and quays: no riding over an edge with a drop behind it, you are led along it (a hop still clears it) */
 rail(dt,v){this._edge=false;if(this.air||this._fresh||abs(v)<.05)return;const p=this.pos,w=this.ctx.world,s=sign(v),far=.55+abs(v)*.06,c=this.yaw+this.slip,drop=a=>{for(const r of[far*.5,far]){if(p.y-w.ground(p.x-sin(a)*r*s,p.z-cos(a)*r*s,p.y)>1.1)return true}return false};if(!drop(c))return;
  for(let i=1;i<9;i++)for(const q of[1,-1]){const a=c+q*i*.2;if(drop(a))continue;this._edge=true;const hard=abs(v)*sin(min(1.57,i*.2));if(hard>1.8&&!this._hit){this._hit=.5;this._dv-=min(.4,hard*.05);this.ctx.emit('bump',hard)}
   if(v<0){this.v=0;return}this.slip=0;this.yaw=wrap(this.yaw+q*i*.2);this.v=max(min(v,1),v*(1-.35*sin(min(1.57,i*.2))));return}}
 /** remembers dry land, and puts a wet rider back on it */
 water(dt){const p=this.pos,w=this.ctx.world;this._sd-=dt;if(this._sd>0||this.air||!this.here)return;this._sd=.15;const deck=p.y-w.terrain(p.x,p.z)>.35,wet=!deck&&this._roadD>1.2&&this.inPoly(w.city?.water||[],p.x,p.z);
  if(!wet){this._wet=0;if(!this._safe||hypot(this._safe.x-p.x,this._safe.z-p.z)>3){this._last=this._safe;this._safe={x:p.x,z:p.z,y:p.y,yaw:this.yaw}}return}
  this._wet+=.15;if(this._wet<.4)return;this.ctx.emit('splash',{x:p.x,z:p.z});const s=this._last||this._safe;if(!s){this.reset();return}const st=w.street(s.x,s.z,60,q=>q.c>=2&&q.c<=11);this.still();p.set(s.x,s.y,s.z);this.yaw=st&&st.d>1?atan2(-(st.x-s.x),-(st.z-s.z)):wrap(s.yaw+PI);this._safe=this._last=null;this._c=null;this._nt=0}
 camera(dt){if(this.ctx.mode!=='ride'||this.ctx.cameraOwner)return;const c=this.ctx.camera,p=this.pos,d=this.dir,L=this.look,calm=this._calm,go=min(1,abs(this.v)/3);c.rotation.order='YXZ';
  if(!this._drag){this._idle=(this._idle||0)+dt;if(this._idle>1.1&&this.v>.8){const e=ease(2.6,dt);L.x-=L.x*e;L.y-=L.y*e}}
  const want=this.ctx.input.keys.has('KeyQ')?1:0;this._back+=(want-this._back)*ease(13,dt);const lk=L.x+this._back*PI,f=cos(lk);
  if(this.view==='bars'){const row=this.pedalling*go*calm,st=this.stand,b=sin(this.crank*2)*(.009+.014*st)*row,side=sin(this.crank)*(.006+.035*st)*row,y=1.62+b+st*.09+(this._dip+this._shake*.011)*calm+this.wheelie*.16+this.stoppie*.2-abs(this.lean)*.1;
   const o=-.12+st*.1-this.wheelie*.22+this.stoppie*.14,r=side-sin(this.lean)*.55;c.position.set(p.x+d.x*o-d.z*r,p.y+y,p.z+d.z*o+d.x*r);
   c.rotation.set((this.pitch*.72+this.wheelie*.5-this.stoppie*.5)*f-.13+L.y+(this._dip*.35+this._shake*.0035)*calm,this.yaw+lk+sin(this.crank)*.004*st*row,(this.lean*.5+side*.35)*f*(calm<1?.5:1)+BUMPY(this.dist*.7+9)*this.rumble*.004*calm)}
  else{const a=this.yaw+lk,R=4.6*cos(L.y*.8),X=sin(a),Z=cos(a);let r=.6;const q={x:0,y:p.y,z:0},w=this.ctx.world;for(;r<R;r+=.45){q.x=p.x+X*r;q.z=p.z+Z*r;if(w.collide(q,.28))break}r=min(R,max(.9,r-.35));
   this._r=this._r==null||r<this._r?r:this._r+(r-this._r)*ease(3,dt);const t=this._t||=new THREE.Vector3();t.set(p.x+X*this._r,p.y+2.25+(4.6-this._r)*.12-this.pitch*2*f-L.y*3,p.z+Z*this._r);t.y=max(t.y,w.ground(t.x,t.z,p.y+.5)+.5);
   if(!this._c||this._c.distanceTo(t)>30)this._c=t.clone();const s=ease(this._drag||want||this._back>.05?22:9,dt);this._c.x+=(t.x-this._c.x)*s;this._c.z+=(t.z-this._c.z)*s;this._c.y+=(t.y-this._c.y)*ease(8,dt);c.position.copy(this._c);c.lookAt(p.x+d.x*2*f,p.y+1.25+max(0,L.y),p.z+d.z*2*f);c.rotateZ(this.lean*.15*f*calm)}
  const fv=(this.view==='bars'?70:58)+min(10,max(0,this.v)*.75)*calm;if(abs(c.fov-fv)>.05){c.fov+=(fv-c.fov)*ease(3,dt);c.updateProjectionMatrix()}}
}
