// Photo mode. P stops the ride and lets you take the camera off the handlebars.
// For other modules: ctx.sys.photo.open() close() shoot(). Emits 'photo' {open:true|false} and 'photo' {open:true,taken:true,film,mm,place}.
import * as THREE from 'three';
import {CSS,FILMS,filmMaterial,paintCard,paintGrid,cardRect} from './photo-film.js';
const {min,max,abs,sin,cos,tan,atan,hypot,exp,log,round,PI}=Math,cl=(v,a,b)=>max(a,min(b,v)),RAD=PI/180;
const REACH=60,MM=[18,135],CLASSIC=[18,24,28,35,50,85,105,135];
const el=(t,a={},...c)=>{const e=document.createElement(t);for(const k in a)k==='text'?e.textContent=a[k]:k.startsWith('on')?e.addEventListener(k.slice(2),a[k]):e.setAttribute(k,a[k]);e.append(...c);return e};
const clock=h=>{const m=round(h*60)%1440;return String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
const arrow=r=>{const s=el('span',{class:'arr'});s.style.transform=`rotate(${r}deg)`;return s};
export default{id:'photo',order:95,on:false,
 init(ctx){this.ctx=ctx;this.film='clean';this.mm=18;this.roll=0;this.grid=false;this.rider=true;this.vel=new THREE.Vector3();this.hold=new Set();this.ptr=new Map();this.size=new THREE.Vector2();this.askSave();
  document.head.append(el('style',{text:CSS}));
  ctx.on('key',k=>this.key(k));ctx.on('resize',()=>this.on&&this.lens());
  ctx.on('start',()=>{ctx.sys.display?.control?.(['P'],'Photo mode');const t=ctx.ui.querySelector('#hud .top');if(t)t.prepend(this.btn=el('button',{class:'burger photo-open',type:'button','aria-label':'Photo mode',title:'Photo mode (P)',onclick:e=>{e.currentTarget.blur();this.open()}},el('i')))})},
 build(){const R=this.root=el('div',{id:'photo'});this.glass=el('div',{class:'glass'});this.over=el('canvas',{class:'over'});this.flash=el('div',{class:'flash'});
  this.tip=el('p',{class:'tip'});
  const slider=(name,label,lo,hi,step,fn)=>{const o=el('output'),i=el('input',{type:'range',min:lo,max:hi,step,'aria-label':label,oninput:()=>fn(+i.value)});this[name+'In']=i;this[name+'Out']=o;return el('label',{class:'sl '+name},el('span',{},el('b',{text:label}),o),i)};
  const seg=(name,label,list,fn)=>{const B=list.map(([v,t])=>el('button',{type:'button','data-v':v,text:t,onclick:()=>fn(v)}));this[name+'B']=B;return el('div',{class:'seg '+name,role:'group','aria-label':label},...B)};
  const flip=(name,t)=>this[name+'T']=el('button',{type:'button',class:'flip',text:t,onclick:()=>{this[name]=!this[name];this.show()}});
  this.bar=el('div',{class:'bar'},el('div',{class:'sets'},
   el('div',{class:'line'},seg('film','Film',Object.entries(FILMS),v=>this.setFilm(v)),seg('season','Season',[['summer','Summer'],['winter','Winter']],v=>this.setSeason(v)),el('div',{class:'flips'},flip('grid','Grid'),flip('rider','Bike'),el('button',{type:'button',class:'flip',text:'Hide',title:'Hide the controls (H)',onclick:()=>this.hide(true)}))),
   el('div',{class:'line'},slider('mm','Lens',0,1,.001,v=>{let f=exp(log(MM[0])+v*log(MM[1]/MM[0]));for(const c of CLASSIC)if(abs(f/c-1)<.025)f=c;this.mm=f;this.lens()}),slider('roll','Tilt',-45,45,1,v=>{this.roll=abs(v)<2?0:v;this.show()}),slider('hour','Time of day',0,23.9,.1,v=>this.setHour(v)))),
   el('div',{class:'take'},el('button',{type:'button',class:'shut','aria-label':'Take the picture',title:'Take the picture (Space)',onclick:()=>this.shoot()}),el('button',{type:'button',class:'leave',text:'Back to the bike',onclick:()=>this.close()})));
  const pad=(k,r,t)=>{const b=el('button',{type:'button','aria-label':t,class:k},arrow(r));b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);this.hold.add(k)});for(const u of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(u,()=>this.hold.delete(k));return b};
  this.pad=el('div',{class:'pad'},pad('KeyW',0,'Forward'),pad('KeyA',-90,'Left'),pad('KeyS',180,'Back'),pad('KeyD',90,'Right'),pad('KeyE',0,'Up'),pad('KeyQ',180,'Down'));
  this.img=el('img',{alt:'Your picture of Zurich',draggable:'true'});this.saveB=el('button',{type:'button',text:'Save picture',onclick:()=>this.save()});this.copyB=el('button',{type:'button',text:'Copy picture',onclick:()=>this.copy()});this.shareB=el('button',{type:'button',text:'Share',onclick:()=>this.share()});
  this.print=el('div',{class:'print',role:'dialog','aria-label':'Your picture',hidden:''},this.img,el('div',{class:'under'},this.saveB,this.how=el('p'),this.copyB,this.shareB,el('button',{type:'button',class:'main',text:'Take another',onclick:()=>this.unprint()})));
  R.append(this.glass,this.over,this.tip,this.pad,this.bar,this.print,this.flash);
  // a mouse click must not leave the keyboard stuck on a slider or button
  R.addEventListener('pointerup',()=>setTimeout(()=>{const a=document.activeElement;if(R.contains(a)&&this.print.hidden)a.blur()},0));
  R.addEventListener('keydown',e=>{if(/^(Space|Enter|Arrow|Tab)/.test(e.code))e.stopPropagation()});
  const g=this.glass,P=this.ptr;g.addEventListener('pointerdown',e=>{if(e.button>0)return;g.setPointerCapture(e.pointerId);P.set(e.pointerId,{x:e.clientX,y:e.clientY});this.moved=0});
  g.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;this.moved+=abs(dx)+abs(dy);
   if(P.size===1){const s=this.ctx.camera.fov*RAD/innerHeight*1.25,c=cos(this.roll*RAD),n=sin(this.roll*RAD);this.yaw-=(dx*c-dy*n)*s;this.pitch=cl(this.pitch-(dy*c+dx*n)*s,-1.5,1.5)}
   else if(P.size===2){const o=[...P.entries()].find(q=>q[0]!==e.pointerId)[1],a=hypot(p.x-o.x,p.y-o.y),b=hypot(e.clientX-o.x,e.clientY-o.y);if(a>20)this.zoom(b/a);const k=.012;this.shift(-dx*k*cos(this.yaw),dy*k,dx*k*sin(this.yaw))}
   p.x=e.clientX;p.y=e.clientY});
  const up=e=>{if(!P.delete(e.pointerId))return;if(!P.size&&this.moved<6&&this.hidden)this.hide(false)};g.addEventListener('pointerup',up);g.addEventListener('pointercancel',up);
  g.addEventListener('wheel',e=>{e.preventDefault();this.zoom(exp(-cl(e.deltaY*(e.deltaMode?30:1),-200,200)*.0014))},{passive:false});
  this.ctx.ui.append(R)},
 key(k){if(!this.on){if(k==='KeyP')this.open();return}
  if(!this.print.hidden){if(k==='Escape'||k==='KeyP')this.unprint();return}
  if(k==='KeyP'||k==='Escape')this.leaving=true; // done in update, so that Escape does not also open the menu
  else if(k==='Space'||k==='Enter')this.shoot();else if(k==='KeyG'){this.grid=!this.grid;this.show()}else if(k==='KeyH')this.hide(!this.hidden);
  else if(k==='KeyF'){const L=Object.keys(FILMS);this.setFilm(L[(L.indexOf(this.film)+1)%L.length])}},
 open(){const c=this.ctx,k=c.camera;if(this.on||c.mode!=='ride'||c.cameraOwner||c.cfg.cam||!c.started)return false;if(!this.root)this.build();
  this.on=true;this.leaving=false;c.mode='photo';c.cameraOwner='photo';c.input.keys.clear();this.hold.clear();this.ptr.clear();this.vel.set(0,0,0);
  this.was={hour:c.time.hour,season:c.time.season,speed:c.time.speed,near:k.near,render:c.render,bare:c.sys.display?.isBare};c.time.speed=0;
  const e=new THREE.Euler().setFromQuaternion(k.quaternion,'YXZ');this.yaw=e.y;this.pitch=e.x;this.roll=0;this.mm=18;
  const p=c.player.pos,s=c.world.street(p.x,p.z,60);this.place=c.player.road?.name||s?.name||'';
  this.draw=()=>{const r=c.renderer;this.was.render?this.was.render(0):r.render(c.scene,k);this.develop()};c.render=this.draw;
  this.tip.textContent=matchMedia('(pointer:coarse)').matches?'Drag to look, pinch to zoom, two fingers to slide':'Drag to look · W A S D to walk · Q down, E up · Scroll to zoom · Space takes the picture';this.tip.classList.remove('gone');this.tipT=9;
  const T=matchMedia('(pointer:coarse)').matches;this.ways();
  // inside a frame (claude.ai) the browser refuses sharing, so it is not offered there
  this.shareB.hidden=!(navigator.canShare&&T&&window.top===window);c.ui.classList.add('photo');this.root.hidden=false;this.hide(false);this.lens();c.canvas.focus?.({preventScroll:true});c.emit('photo',{open:true});return true},
 close(){if(!this.on)return;const c=this.ctx,k=c.camera,w=this.was,b=c.sys['bike-player'];this.on=this.leaving=false;this.print.hidden=true;c.render=w.render;
  c.time.speed=w.speed;if(c.time.hour!==w.hour){c.time.hour=w.hour;c.emit('hour',w.hour)}if(c.time.season!==w.season){c.time.season=w.season;c.emit('season',w.season)}
  if(b?.rig)b.rig.visible=true;k.clearViewOffset();k.near=w.near;k.fov=c.player.view==='bars'?70:58;k.updateProjectionMatrix();
  this.root.hidden=true;c.ui.classList.remove('photo');const d=c.sys.display;if(d?.bare&&d.isBare!==w.bare)d.bare(w.bare);
  c.input.keys.clear();c.mode='ride';c.cameraOwner=null;c.player._c=null;c.player.camera(0);c.emit('photo',{open:false})},
 setFilm(v){this.film=v;if(v==='card'){this.tipT=0;this.tip.classList.add('gone')}this.lens()},
 setSeason(v){const c=this.ctx;if(c.time.season===v)return;c.time.season=v;c.emit('season',v);this.show()},
 setHour(v){this.ctx.time.hour=v;this.ctx.emit('hour',v);this.show()},
 zoom(q){this.mm=cl(this.mm*q,...MM);this.lens()},
 hide(b){this.hidden=b;this.root.classList.toggle('clean',b);if(b){this.tip.textContent=matchMedia('(pointer:coarse)').matches?'Tap the picture to bring the controls back':'H brings the controls back';this.tip.classList.remove('gone');this.tipT=2.2}},
 /** the part of the window that ends up in the picture */
 frame(){const W=innerWidth,H=innerHeight;if(this.film!=='card')return{x:0,y:0,w:W,h:H};return cardRect(W,H-this.below()).pic},
 /** height at the foot of the window kept free of the postcard: the controls, and on an upright phone the arrows */
 below(){return(this.barH||130)+(innerWidth<innerHeight&&getComputedStyle(this.pad).display!=='none'?118:0)},
 /** focal length on 35 mm film: the short side of the picture is 24 mm */
 lens(){const k=this.ctx.camera,W=innerWidth,H=innerHeight;if(this.bar.offsetHeight){this.barH=this.bar.offsetHeight+16;this.pad.style.bottom=this.barH+8+'px'}const F=this.frame();k.fov=2*atan(12/this.mm*H/min(F.w,F.h))/RAD;k.near=.08*max(1,this.mm/24);
  const ox=W/2-(F.x+F.w/2),oy=H/2-(F.y+F.h/2);if(abs(ox)+abs(oy)>1)k.setViewOffset(W,H,ox,oy,W,H);else k.clearViewOffset();k.updateProjectionMatrix();this.show()},
 /** controls and overlay follow the state */
 show(){const t=this.ctx.time;for(const b of this.filmB)b.setAttribute('aria-pressed',b.dataset.v===this.film);for(const b of this.seasonB)b.setAttribute('aria-pressed',b.dataset.v===t.season);this.gridT.setAttribute('aria-pressed',this.grid);this.riderT.setAttribute('aria-pressed',this.rider);
  this.mmIn.value=log(this.mm/MM[0])/log(MM[1]/MM[0]);this.mmOut.textContent=round(this.mm)+' mm';this.rollIn.value=this.roll;this.rollOut.textContent=this.roll?abs(this.roll)+'° '+(this.roll>0?'left':'right'):'Level';this.hourIn.value=t.hour;this.hourOut.textContent=clock(t.hour);
  if(this.sky!==t.season){this.sky=t.season;const su=t.season==='summer',L=[];for(let h=0;h<=24;h+=.5){const D=(su?21.6:-22.6)*RAD,A=(h-(su?13.53:12.52))*15*RAD,a=Math.asin(sin(47.37*RAD)*sin(D)+cos(47.37*RAD)*cos(D)*cos(A))/RAD;L.push(a<-9?'#1d2b52':a<-3?'#46548c':a<3?'#e08a4e':a<10?'#f3c877':'#a9d3ee')}this.hourIn.style.setProperty('--track',`linear-gradient(90deg,${L.join()})`)}
  const c=this.over,W=innerWidth,H=innerHeight,d=min(2,devicePixelRatio||1);c.width=W*d;c.height=H*d;const g=c.getContext('2d');g.scale(d,d);
  if(this.film==='card'){const R=cardRect(W,H-this.below());g.fillStyle='#0b151dc4';g.beginPath();g.rect(0,0,W,H);g.rect(R.x,R.y,R.w,R.h);g.fill('evenodd');paintCard(g,R,this.place,t.season)}
  if(this.grid)paintGrid(g,this.frame())},
 shift(x,y,z){const c=this.ctx,w=c.world,k=c.camera.position,o=c.player.pos,q={x:k.x+x,z:k.z+z};let Y=k.y+y;if(Y-w.ground(q.x,q.z,Y)<8)w.collide(q,.3); // low down the walls hold, higher up the camera flies over the roofs
  const dx=q.x-o.x,dy=Y-o.y,dz=q.z-o.z,l=hypot(dx,dy,dz),s=l>REACH?REACH/l:1;k.set(o.x+dx*s,o.y+dy*s,o.z+dz*s);k.y=max(k.y,w.ground(k.x,k.z,k.y+.5)+.25)},
 update(dt,ctx){if(!this.on)return;if(this.leaving)return this.close();const k=ctx.camera,K=ctx.input.keys,has=(...c)=>c.some(q=>K.has(q)||this.hold.has(q))?1:0,idle=!this.print.hidden;
  const f=has('KeyW','ArrowUp')-has('KeyS','ArrowDown'),r=has('KeyD','ArrowRight')-has('KeyA','ArrowLeft'),u=has('KeyE')-has('KeyQ'),v=(has('ShiftLeft','ShiftRight')?15:4.5)/max(1,hypot(f,r,u)),e=idle?0:1,Y=this.yaw,a=1-exp(-dt*9);
  const V=this.vel;V.x+=((-sin(Y)*f+cos(Y)*r)*v*e-V.x)*a;V.z+=((-cos(Y)*f-sin(Y)*r)*v*e-V.z)*a;V.y+=(u*v*e-V.y)*a;if(V.lengthSq()>1e-5)this.shift(V.x*dt,V.y*dt,V.z*dt);
  k.rotation.set(this.pitch,Y,this.roll*RAD,'YXZ');
  const p=ctx.player.pos,b=ctx.sys['bike-player'];if(b?.rig)b.rig.visible=this.rider&&hypot(k.position.x-p.x,k.position.y-p.y-1.4,k.position.z-p.z)>1.15;
  if(this.tipT>0){this.tipT-=dt;if(this.tipT<=0||(this.tipT<7&&!this.hidden&&V.lengthSq()>4))this.tip.classList.add('gone')}},
 /** the film look, laid over the finished frame */
 develop(){if(this.film==='clean')return;const r=this.ctx.renderer,s=r.getDrawingBufferSize(this.size);if(!this.pass){const m=this.mat=filmMaterial(),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));const q=new THREE.Mesh(g,m);q.frustumCulled=false;this.pass=new THREE.Scene();this.pass.add(q);this.pcam=new THREE.Camera()}
  if(!this.tex||this.tex.image.width!==s.x||this.tex.image.height!==s.y){this.tex?.dispose();this.tex=new THREE.FramebufferTexture(s.x,s.y);this.tex.minFilter=this.tex.magFilter=THREE.LinearFilter}
  r.copyFramebufferToTexture(this.tex);const U=this.mat.uniforms;U.m.value=this.tex;U.res.value.copy(s);U.film.value=Object.keys(FILMS).indexOf(this.film);U.s.value=s.y/900;r.render(this.pass,this.pcam)},
 shoot(){if(!this.on||!this.print.hidden)return null;const c=this.ctx,r=c.renderer,W=innerWidth,H=innerHeight,F=this.frame(),card=this.film==='card',pr=r.getPixelRatio(),T={low:1600,medium:2200,high:2800}[c.quality.name]||2000;
  const S=min(T/max(F.w,F.h),3600/max(W,H),r.capabilities.maxTextureSize/max(W,H)),out=document.createElement('canvas'),g=out.getContext('2d');
  try{r.setPixelRatio(1);r.setSize(round(W*S),round(H*S),false);this.draw();const R=card?cardRect(W,H-this.below()):F;out.width=round(R.w*S);out.height=round(R.h*S);g.drawImage(c.canvas,F.x*S,F.y*S,F.w*S,F.h*S,(F.x-R.x)*S,(F.y-R.y)*S,F.w*S,F.h*S);
   if(card){g.scale(S,S);g.translate(-R.x,-R.y);paintCard(g,R,this.place,c.time.season)}}
  finally{r.setPixelRatio(pr);r.setSize(W,H,false);this.draw()}
  this.out=out;this.img.src=out.toDataURL('image/jpeg',.93);this.copyB.textContent='Copy picture';this.saveB.textContent='Save picture';this.ways();this.print.hidden=false;this.print.classList.toggle('card',card);this.flash.classList.remove('go');void this.flash.offsetWidth;this.flash.classList.add('go');c.input.keys.clear();
  c.emit('photo',{open:true,taken:true,film:this.film,mm:round(this.mm),place:this.place});return out},
 unprint(){this.print.hidden=true;this.img.removeAttribute('src');this.out=null;this.ctx.canvas.focus?.({preventScroll:true})},
 blob(type){const o=this.out;return new Promise((y,n)=>o.toBlob(b=>b?y(b):n(new Error('no picture')),type,.93))},
 /** claude.ai hands out saving through window.claude; the answer may take a minute, so it is asked for once at the start and never waited for */
 askSave(){this.saver=null;try{const u=window.claude?.use;if(typeof u==='function')Promise.resolve(window.claude.use('downloads')).then(d=>{this.saver=d||null;if(this.root)this.ways()},()=>{})}catch{}},
 /** which ways to keep the picture work here: a save button (claude.ai, or a plain download outside a frame), else by hand */
 ways(){const can=!!this.saver||window.top===window,T=matchMedia('(pointer:coarse)').matches;this.saveB.hidden=!can;this.how.textContent=T?(can?'Or press and hold the picture':'Press and hold the picture to save it'):can?'Or right-click the picture':'Right-click the picture to save it'},
 async save(){const b=this.saveB,o=this.out;if(!o||this.saving)return;this.saving=true;const name='zurich'+(this.place?'-'+this.place.toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/[^a-z0-9]+/g,'-'):'')+'.jpg';
  try{const data=await this.blob('image/jpeg');if(this.saver)await this.saver.save({filename:name,data});else{const u=URL.createObjectURL(data),a=el('a',{href:u,download:name});a.click();setTimeout(()=>URL.revokeObjectURL(u),20000)}if(this.out===o)b.textContent='Saved'}catch{/* declined: the button simply stays */}finally{this.saving=false}},
 async copy(){const b=this.copyB;try{await navigator.clipboard.write([new ClipboardItem({'image/png':this.blob('image/png')})]);b.textContent='Copied'}catch{b.textContent='Copying is blocked, save it by hand'}},
 async share(){try{const f=new File([await this.blob('image/jpeg')],'zurich.jpg',{type:'image/jpeg'});if(navigator.canShare({files:[f]}))await navigator.share({files:[f]});else this.shareB.hidden=true}catch(e){if(e.name!=='AbortError')this.shareB.hidden=true}}
};
