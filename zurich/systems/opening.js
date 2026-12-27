// The first ten seconds: the cover lifts, a slow flight comes in from over the lake towards the towers and settles behind the handlebars.
// Any key, click or tap skips it. Later visits get the last stretch only; with prefers-reduced-motion there is no flight at all.
// Not active when ctx.cfg.manual is set (tools/shot.cjs), unless ctx.cfg.opening is set too (for testing; it then runs on the dt it is given).
// While it runs: ctx.mode==='opening', ctx.cameraOwner==='opening'. Emits: opening {open:false} once the rider has the bike.
import * as THREE from 'three';
const {min,max,exp,hypot}=Math,cl=(v,a,b)=>max(a,min(b,v)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,v)=>{v=cl((v-a)/(b-a),0,1);return v*v*(3-2*v)};
const START={at:[478.6,468.75],heading:323};       // Limmatquai by the Wasserkirche: Grossmuenster on the right, Fraumuenster across the river
const FROM=[408,70,1010],OVER=[436,46,760];     // over the lake basin, then over the Quaibruecke; y above the lake
const AIM=[415,34,350];                         // between the towers of Grossmuenster, Fraumuenster and St. Peter
const TOWERS=['grossmuenster','fraumuenster','st-peter','quaibruecke'];
const LONG=9.5,SHORT=3.2,SHORT_FROM=.5;         // seconds, seconds, and where on the path the short one begins
const CSS=`
#opening{position:absolute;left:50%;bottom:max(28px,calc(env(safe-area-inset-bottom) + 20px));transform:translateX(-50%);padding:9px 16px;border-radius:3px;background:#14212be0;color:#fff;font:500 16px/1.4 "Helvetica Neue",Helvetica,Inter,Arial,sans-serif;white-space:nowrap;opacity:0;transition:opacity .5s}
#opening.on{opacity:1}
#opening-veil{position:absolute;inset:0;background:#dbe8ea;opacity:0;transition:opacity .16s}#opening-veil.on{opacity:1}`;
const QUIET=/^(Tab|Shift|Control|Alt|Meta|OS|CapsLock|F\d|Audio|Print)/;
export default{id:'opening',order:1,state:'off',
 init(ctx){this.ctx=ctx;const c=ctx.cfg,given=!!c.at;if(c.manual&&!c.opening)return;
  if(!given){c.at=[...START.at];c.heading??=START.heading;const p=ctx.player;p.pos.set(c.at[0],ctx.world.ground(...c.at),c.at[1]);p.yaw=c.heading*-Math.PI/180}
  this.still=matchMedia('(prefers-reduced-motion:reduce)').matches;this.first=!ctx.store.get('opened',false);
  this.fly=!given&&!this.still;this.state='load';this.fov0=ctx.camera.fov;this.near0=ctx.camera.near;
  ctx.mode='opening';ctx.cameraOwner='opening';
  // main.js lifts whatever is called #cover on 'start'. From here on this module decides when.
  this.cover=document.getElementById('cover');if(this.cover)this.cover.id='opening-cover';
  const st=document.createElement('style');st.textContent=CSS;document.head.append(st);
  const touch=matchMedia('(pointer:coarse)').matches;this.tip=document.createElement('div');this.tip.id='opening';this.tip.textContent=touch?'Tap to start riding':'Click or press any key to start riding';
  this.veil=document.createElement('div');this.veil.id='opening-veil';ctx.ui.append(this.veil,this.tip);
  this.skip=e=>{if(e.type==='keydown'&&(QUIET.test(e.code||e.key)||e.ctrlKey||e.metaKey||e.altKey))return;this.want=true};
  addEventListener('keydown',this.skip,true);addEventListener('pointerdown',this.skip,true);
  this.offStart=ctx.on('start',()=>{if(this.state!=='load')return;this.state='wait';this.t=0});this.now=performance.now()},
 /** where the rider's eyes will be */
 ridePose(){const c=this.ctx,k=c.camera,p=c.player,m=c.mode,o=c.cameraOwner,p0=k.position.clone(),q0=k.quaternion.clone(),f=k.fov;c.mode='ride';c.cameraOwner=null;p.look.set(0,0);p._c=null;p.camera(0);
  const r={p:k.position.clone(),q:k.quaternion.clone()};c.mode=m;c.cameraOwner=o;k.position.copy(p0);k.quaternion.copy(q0);k.fov=f;return r},
 /** camera at u (0 over the lake, 1 on the bike) */
 pose(u){const k=this.ctx.camera,w=this.ctx.world,R=this.ridePose(),d=this.ctx.player.dir,V=(x,y,z)=>new THREE.Vector3(x,y,z);
  const B=V(R.p.x-d.x*34,R.p.y+11,R.p.z-d.z*34),a=V(...FROM),b=V(...OVER);
  // one cubic from the lake to the point behind the bike, bent over the bridge, easing into the line of travel
  const c1=b.clone(),c2=B,s=u,q=1-s,p=k.position;p.set(0,0,0).addScaledVector(a,q*q*q).addScaledVector(c1,3*q*q*s).addScaledVector(c2,3*q*s*s).addScaledVector(R.p,s*s*s);
  const left=hypot(p.x-R.p.x,p.z-R.p.z);if(left>4)p.y=max(p.y,w.terrain(p.x,p.z)+2.2);
  const M=this._m??=new THREE.Matrix4(),Q=this._q??=new THREE.Quaternion();M.lookAt(p,this._a??=V(...AIM),k.up);Q.setFromRotationMatrix(M);k.quaternion.copy(Q).slerp(R.q,ss(.5,.97,u));
  const fov=mix(43,this.ctx.player.view==='bars'?70:58,ss(.35,1,u)),near=cl(left*.02,this.near0,4);if(Math.abs(k.fov-fov)>.01||Math.abs(k.near-near)>near*.03){k.fov=fov;k.near=near;k.updateProjectionMatrix()}
  const r=this.ctx.sys['bike-player']?.rider;if(this.ctx.player.view==='bars'){const on=left<.35;/* the last hand's breadth: bike-player.js puts the hands on the bars once nobody else owns the camera */if(this.state==='fly')this.ctx.cameraOwner=on?null:'opening';if(r)r.visible=on||left>3.2}k.updateMatrixWorld()},
 landed(){const c=this.ctx,A=c.registry.active;return TOWERS.every(id=>!c.man.landmarks.some(l=>l.id===id)||c.cfg.only&&!c.cfg.only.includes(id)||A.get(id)?.obj)},
 lift(){const e=this.cover;if(!e)return;this.cover=null;e.classList.add('gone');setTimeout(()=>e.remove(),1000)},
 update(raw,ctx){if(this.state==='off')return;const n=performance.now(),dt=ctx.cfg.manual?raw:min(.12,(n-this.now)/1000);this.now=n;const p=ctx.player;
  const u0=this.first?0:SHORT_FROM;if(p.here)p.pos.y=ctx.world.ground(p.pos.x,p.pos.z);
  if(this.state==='load'||this.state==='wait'){
   // behind the cover: draw both ends of the flight in turn, so that no picture has to be prepared in mid-air
   this.n=(this.n||0)+1;this.pose(this.fly&&this.n&4?u0:1);if(this.state==='load')return;
   this.t+=dt;if(!this.fly||this.want){if(this.t>.1)this.finish();return}
   if(this.t>.25&&(this.landed()||this.t>(this.first?6:1.5))){this.state='fly';this.t=0;this.pose(u0);this.lift()}
   return}
  this.t+=dt;
  if(this.state==='fly'){const D=this.first?LONG:SHORT,k=min(1,this.t/D);
   // a gentle start, a long even glide, a soft landing
   this.pose(mix(u0,1,k<1?ss(-.35,1,k)*1.0/1-(ss(-.35,1,0)*(1-k)**2):1));this.tip.classList.toggle('on',this.first&&this.t>1.4&&k<.86);
   if(k>=1)return this.finish();if(this.want){this.state='cut';this.t=0;this.veil.classList.add('on');this.tip.classList.remove('on')}}
  else if(this.state==='cut'&&this.t>.18){this.pose(1);this.finish()}},
 finish(){const c=this.ctx,k=c.camera,r=c.sys['bike-player']?.rider;this.state='off';removeEventListener('keydown',this.skip,true);removeEventListener('pointerdown',this.skip,true);this.offStart?.();
  k.near=this.near0;k.updateProjectionMatrix();if(r)r.visible=true;c.cameraOwner=null;c.mode='ride';c.player.look.set(0,0);c.player._c=null;c.player.camera(0);
  this.lift();this.tip.remove();const v=this.veil;v.style.transitionDuration='.4s';requestAnimationFrame(()=>v.classList.remove('on'));setTimeout(()=>v.remove(),600);
  c.canvas.focus({preventScroll:true});c.store.set('opened',true);if(this.first)setTimeout(()=>c.say('Grüezi! Keep to the right, and cross tram tracks at an angle.',5000),700);c.emit('opening',{open:false})}};
