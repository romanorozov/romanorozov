// Riding with a thumb, and with a gamepad.
// One finger anywhere: hold to pedal, slide sideways to steer, up to pedal hard, down to coast. Two fingers: brake, slide them to look around, pull down when standing to roll back.
// The hands only write ctx.input (pedal, steer, brake) and the same key codes the keyboard uses, so every other module works unchanged.
const {abs,min,max,sign,hypot}=Math,cl=(v,a,b)=>max(a,min(b,v));
const FONT='"Helvetica Neue",Helvetica,Inter,Arial,sans-serif';
const HARD=72,EASY=46; // px of upward slide for pedalling hard; downward slide before the legs stop
const ICON={
 hop:'<path d="M3 20h7v-3h11"/><path d="M4 13C6 5 14 3 18 9"/><path d="M18.6 4.6 18.3 9.4 13.7 8.6"/>',
 bell:'<path d="M4 16a8 8 0 0 1 16 0Z"/><path d="M2.5 19.5h19M12 8V5M9.5 5h5"/>',
 view:'<circle cx="6" cy="16.5" r="3.7"/><circle cx="18" cy="16.5" r="3.7"/><path d="M6 16.5 9.3 9.5h6L18 16.5M9.3 9.5l3 7H6M15.3 9.5l-3 7M14.6 6.5h3M8 8h3"/>',
 map:'<path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20ZM9 4v13.5M15 6.5V20"/>',
 menu:'<path d="M4 7h16M4 12h16M4 17h16"/>'};
const BTN=[['menu','Menu','Escape'],['map','City map','KeyM'],['view','Change the view','KeyV'],['bell','Ring the bell','KeyB'],['hop','Hop','Space']];
const CSS=`
html.thumbs,html.thumbs body{touch-action:none;-webkit-touch-callout:none;-webkit-text-size-adjust:100%}
#touch{position:absolute;inset:0;font-family:${FONT};transition:opacity .25s;--b:max(16px,calc(env(safe-area-inset-bottom) + 6px));--l:max(12px,env(safe-area-inset-left));--r:max(14px,env(safe-area-inset-right))}
#touch.off{opacity:0;visibility:hidden}
#touch button{position:absolute;bottom:var(--b);box-sizing:border-box;width:48px;height:48px;padding:0;margin:0;display:grid;place-items:center;border:1.5px solid #ffffff70;border-radius:50%;background:#14212bb8;color:#fff;pointer-events:auto;touch-action:none;cursor:pointer;-webkit-appearance:none;appearance:none;transition:background .15s,transform .15s}
#touch button::before{content:"";position:absolute;inset:-4px;border-radius:50%}
#touch button.on{background:#17479e;border-color:#fff;transform:scale(.93)}#touch button:focus-visible{outline:3px solid #ffc800;outline-offset:2px}
#touch svg.i{width:25px;height:25px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}
#touch .menu{left:var(--l)}#touch .map{left:calc(var(--l) + 56px)}#touch .view{left:calc(var(--l) + 112px)}
#touch .hop{width:68px;height:68px;right:var(--r)}#touch .hop svg.i{width:33px;height:33px}#touch .bell{width:56px;height:56px;right:calc(var(--r) + 78px)}#touch .bell svg.i{width:29px;height:29px}
@media(orientation:landscape){#touch .menu,#touch .map,#touch .view{left:auto;bottom:calc(var(--b) + 82px)}#touch .menu{right:var(--r)}#touch .map{right:calc(var(--r) + 58px)}#touch .view{right:calc(var(--r) + 116px)}}
@media(max-width:350px){#touch .menu,#touch .map,#touch .view{width:44px;height:44px}#touch .map{left:calc(var(--l) + 49px)}#touch .view{left:calc(var(--l) + 98px)}#touch .hop{width:60px;height:60px}#touch .bell{width:50px;height:50px;right:calc(var(--r) + 66px)}}
#touch .ring{position:absolute;left:-75px;top:-75px;width:150px;height:150px;opacity:0;transition:opacity .2s;fill:none;stroke-linecap:round;filter:drop-shadow(0 1px 2px #0008);will-change:transform}
#touch .ring.on{opacity:.85}#touch .ring path{stroke:#fff;stroke-width:3;opacity:.6}#touch .ring circle{fill:#fff}
#touch .ring.hard circle{fill:#ffc800}#touch .ring.hard path{stroke:#ffc800;opacity:.9}#touch .ring.stop path{stroke:#ff6a55;opacity:1}#touch .ring.stop circle{opacity:0}
#touch .how{position:absolute;left:50%;bottom:31%;transform:translateX(-50%);display:grid;grid-template-columns:auto auto;gap:7px 14px;width:max-content;max-width:calc(100vw - 48px);box-sizing:border-box;padding:12px 18px 13px;border-radius:3px;background:#14212be0;color:#fff;font-size:17px;line-height:1.3;transition:opacity .6s}
#touch .how b{font-weight:700}#touch .how span,#touch .how b{transition:opacity .4s}#touch .how .used{opacity:.38}#touch .how.away{opacity:0}
@media(orientation:landscape){#touch .how{bottom:24px;left:46%}}
#ui.bare>#touch.thumb{opacity:1!important}#ui.bare>#touch button:not(.menu){visibility:hidden}#ui.bare>#touch .menu{opacity:.45}#ui.bare>#touch .how{display:none}
#ui.thumb #hud .burger{display:none}
#ui.thumb #fountain kbd,#ui.thumb #dock .main kbd{display:none}#ui.thumb #fountain{min-height:48px;padding-right:16px;border-radius:3px}#ui.thumb #dock button{min-height:48px;min-width:48px;justify-content:center;touch-action:none}
#ui.thumb #dock .side kbd{font-size:0;background:none;color:#fff;padding:0}#ui.thumb #dock .side kbd::after{content:"\\2190";font-size:21px}#ui.thumb #dock .side:last-child kbd::after{content:"\\2192"}
#ui.thumb #plate{bottom:calc(max(16px,env(safe-area-inset-bottom)) + 90px)}
@media(orientation:landscape){#ui.thumb #plate{bottom:max(14px,env(safe-area-inset-bottom));right:calc(max(14px,env(safe-area-inset-right)) + 184px);width:min(430px,calc(100vw - 460px))}}
@media(prefers-reduced-motion:reduce){#touch *{transition:none!important}}`;
const buzz=n=>{try{navigator.vibrate?.(n)}catch{}};
export default{id:'touch',order:7,
 controls:[['Hold one finger','Pedal'],['Slide sideways','Steer'],['Slide up','Pedal hard'],['Slide down','Coast'],['Two fingers','Brake'],['Slide two fingers','Look around'],['Two fingers down, standing','Roll back'],['Hold the hop button','Wheelie'],['Map button','Fly up and land anywhere']],
 get keys(){return this.padOn?[['Gamepad: triggers','Pedal and brake'],['Gamepad: left stick','Steer'],['Gamepad: right stick','Look around'],['Gamepad: A, B, Y','Hop, bell, view'],['Gamepad: X','Wheelie, or drink and dock when offered'],['Gamepad: right shoulder','Pedal hard']]:[]},
 init(ctx){this.ctx=ctx;this.F=new Map();this.held=new Set();this.P={pedal:0,steer:0,brake:0};this.T={pedal:0,steer:0,brake:0};this.wait=0;this.was=[];this.rep=0;
  const wake=()=>{if(!this.el)this.build()};if(matchMedia('(pointer:coarse)').matches)wake();
  // document capture comes before the canvas, whose own drag-to-look stays for the mouse
  const on=(n,f)=>document.addEventListener(n,f,{capture:true,passive:false});
  on('pointerdown',e=>{if(e.pointerType!=='touch'||e.target!==ctx.canvas||ctx.mode!=='ride')return;wake();e.stopPropagation();e.preventDefault();this.down(e)});
  on('pointermove',e=>{const f=this.F.get(e.pointerId);if(f){e.stopPropagation();this.move(f,e)}});
  for(const n of['pointerup','pointercancel'])on(n,e=>{if(this.F.has(e.pointerId)){e.stopPropagation();this.up(e.pointerId)}});
  // no page zoom, no rubber band, no long-press menu; panels that scroll (menu) and the map keep their own gestures
  for(const n of['gesturestart','gesturechange'])on(n,e=>e.preventDefault());
  on('touchmove',e=>{if(e.cancelable&&(e.touches.length>1||e.target===ctx.canvas||this.el?.contains(e.target)))e.preventDefault()});
  on('touchstart',e=>{if(e.target===ctx.canvas&&e.cancelable)e.preventDefault()});
  on('contextmenu',e=>{if(this.el&&(e.target===ctx.canvas||this.el.contains(e.target)))e.preventDefault()});
  addEventListener('blur',()=>this.drop());document.addEventListener('visibilitychange',()=>document.hidden&&this.drop());
  ctx.on('resize',()=>this.drop());
  ctx.on('bump',v=>{if(this.F.size)buzz(v>4?35:18)});ctx.on('wobble',()=>{if(this.F.size)buzz([12,30,12])});
  addEventListener('gamepaddisconnected',()=>{this.padOn=false;Object.assign(this.P,{pedal:0,steer:0,brake:0});this.was=[]})},
 // ---- fingers
 build(){const{ctx}=this,R=this.el=document.createElement('div');R.id='touch';R.className='thumb off';document.documentElement.classList.add('thumbs');ctx.ui.classList.add('thumb');
  const st=document.createElement('style');st.textContent=CSS;document.head.append(st);
  R.innerHTML='<svg class="ring" viewBox="-75 -75 150 150"><path d="M-54-35A64 64 0 0 1 54-35"/><circle r="8" cy="-64"/></svg>';this.ring=R.firstChild;this.dot=this.ring.lastChild;
  for(const[c,label,key]of BTN){const b=document.createElement('button');b.type='button';b.className=c;b.setAttribute('aria-label',label);b.innerHTML=`<svg class="i" viewBox="0 0 24 24">${ICON[c]}</svg>`;
   const late=c==='menu'||c==='map'; // these open something under the finger: wait until it is lifted
   const fire=()=>{buzz(8);ctx.emit('key',key)};
   b.addEventListener('pointerdown',e=>{if(e.button>0)return;b.classList.add('on');if(!late)fire();if(c==='hop')this.lift=0});
   const end=e=>{const was=b.classList.contains('on');b.classList.remove('on');if(c==='hop')this.lift=null;if(late&&was&&e.type==='pointerup'){const r=b.getBoundingClientRect();if(hypot(e.clientX-r.x-r.width/2,e.clientY-r.y-r.height/2)<r.width)fire()}};
   b.addEventListener('pointerup',end);b.addEventListener('pointercancel',end);b.addEventListener('touchend',e=>e.preventDefault(),{passive:false});
   b.addEventListener('click',e=>{if(e.detail===0)fire();else b.blur()});R.append(b)}
  if(!ctx.store.get('thumbed',false)){const h=this.how=document.createElement('div');h.className='how';h.innerHTML='<b data-k="go">Hold</b><span data-k="go">Pedal</span><b data-k="turn">Slide</b><span data-k="turn">Steer</span><b data-k="stop">Two fingers</b><span data-k="stop">Brake</span>';R.append(h);this.done=new Set()}
  ctx.ui.append(R)},
 reach(){return cl(min(innerWidth,innerHeight)*.21,62,96)},
 down(e){const f={id:e.pointerId,x:e.clientX,y:e.clientY,ax:e.clientX,ay:e.clientY,lx:e.clientX,ly:e.clientY};this.F.set(e.pointerId,f);if(this.F.size===2)this.pull=0},
 move(f,e){f.x=e.clientX;f.y=e.clientY;const n=this.F.size;
  if(n===1){const r=this.reach();f.ax=cl(f.ax,f.x-r,f.x+r);f.ay=cl(f.ay,f.y-110,f.y+110)} // the middle follows a long slide, so turning back answers at once
  else{const L=this.ctx.player.look,dx=(f.x-f.lx)/n,dy=(f.y-f.ly)/n;L.x=cl(L.x-dx*.0068,-2.9,2.9);if(this.ctx.player.v>.2||dy<0||L.y>0)L.y=cl(L.y-dy*.0045,-.5,.95);this.pull=max(0,(this.pull||0)+dy)}
  f.lx=f.x;f.ly=f.y},
 up(id){this.F.delete(id);this.wait=.14;for(const f of this.F.values()){f.ax=f.x;f.ay=f.y}}, // lifting two fingers never happens at once: no pedal stroke in between
 drop(){this.F.clear();this.lift=null;for(const b of this.el?.querySelectorAll('.on')||[])b.classList.remove('on')},
 fingers(dt,want){const T=this.T,p=this.ctx.player,n=this.F.size;this.wait=max(0,this.wait-dt);let go=0,turn=0,stop=0,hard=false;
  if(n===1&&!this.wait){const f=this.F.values().next().value,dx=f.x-f.ax,dy=f.y-f.ay,r=this.reach(),a=max(0,abs(dx)-5)/(r-5);turn=sign(dx)*min(1,a)**1.35;go=cl(1-(dy-EASY)/40,0,1);hard=dy<-HARD||!!this.hard&&dy<-HARD+24;f.shown=1}
  if(n>1){const still=p.v<=.06;stop=still?(this.pull>60?1:0):1;if(!still&&p.v>.5)this.pull=0}
  if(hard&&!this.hard)buzz(8);this.hard=hard;if(hard)want.add('ShiftLeft');
  if(this.lift!=null&&(this.lift+=dt)>.24)want.add('KeyX'); // hop button held: front wheel up after landing
  T.pedal=go>T.pedal?min(go,T.pedal+dt*7):go;T.steer=turn;T.brake=stop?min(1,T.brake+dt*6):0;
  if(n>1)p._drag=this.looking=true;else if(this.looking){this.looking=p._drag=false;p._idle=0}},
 paint(){const n=this.F.size,R=this.ring,on=n>0;if(on!==this._on)R.classList.toggle('on',this._on=on);if(!on)return;let x=0,y=0;for(const f of this.F.values()){x+=(n>1?f.x:f.ax)/n;y+=(n>1?f.y:f.ay)/n}
  R.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;this.dot.setAttribute('transform',`rotate(${(this.T.steer*57).toFixed(1)})`);if(this._h!==this.hard)R.classList.toggle('hard',this._h=this.hard);if(this._s!==n>1)R.classList.toggle('stop',this._s=n>1)},
 teach(dt){const h=this.how,p=this.ctx.player,T=this.T;if(!h)return;const D=this.done,use=k=>{if(!D.has(k)){D.add(k);for(const e of h.children)if(e.dataset.k===k)e.classList.add('used')}};
  if(T.pedal>.5&&p.v>1.5)use('go');if(abs(T.steer)>.3&&p.v>1)use('turn');if(T.brake>.5)use('stop');if(D.has('go')&&D.has('turn'))this.left=(this.left??7)-dt;
  if(D.size===3)this.left=min(this.left??1.2,1.2);if(this.left<=0){h.classList.add('away');this.how=null;setTimeout(()=>h.remove(),700);this.ctx.store.set('thumbed',true)}},
 // ---- gamepad (standard layout)
 pad(dt,want){let g=null;for(const q of navigator.getGamepads?.()||[])if(q?.connected&&q.buttons.length>9){g=q;break}const P=this.P;if(!g){if(this.padOn){this.padOn=false;P.pedal=P.steer=P.brake=0}return}
  this.padOn=true;const{ctx}=this,m=ctx.mode,B=i=>g.buttons[i]?.pressed||false,V=i=>g.buttons[i]?.value||0,hit=i=>B(i)&&!this.was[i],key=k=>ctx.emit('key',k);
  const st=(a,b)=>{const x=g.axes[a]||0,y=g.axes[b]||0,r=hypot(x,y),d=.15;if(r<d)return[0,0];const k=(min(1,r)-d)/(1-d)/r;return[x*k,y*k]};
  const[lx,ly]=st(0,1),[rx,ry]=st(2,3);P.pedal=P.steer=P.brake=0;
  if(m==='ride'){P.steer=cl(sign(lx)*abs(lx)**1.4+(B(15)?1:0)-(B(14)?1:0),-1,1);P.pedal=max(V(7),B(12)?1:0);P.brake=max(V(6),B(13)?1:0);if(B(5))want.add('ShiftLeft');if(B(4))want.add('KeyQ');
   const p=ctx.player;if(rx||ry){p.look.x=cl(p.look.x-rx*2.4*dt,-2.9,2.9);p.look.y=cl(p.look.y-ry*1.6*dt,-.75,.95);p._drag=this.gaze=true}else if(this.gaze){this.gaze=p._drag=false;p._idle=0}
   const offer=ctx.sys.fountains?.near||ctx.sys.docks?.near;if(hit(2)){if(offer)key('KeyE');else this.up2=true}if(!B(2))this.up2=false;if(this.up2)want.add('KeyX');
   if(hit(0))key('Space');if(hit(1))key('KeyB');if(hit(3))key('KeyV');if(hit(8))key('KeyM');if(hit(9))key('Escape');if(hit(11))p.look.set(0,0)}
  else if(m==='map'){const M=ctx.sys['city-map'];if(lx<-.3||B(14))want.add('KeyA');if(lx>.3||B(15))want.add('KeyD');if(ly<-.3||B(12))want.add('KeyW');if(ly>.3||B(13))want.add('KeyS');if(B(4)||rx<-.4)want.add('KeyQ');if(B(5)||rx>.4)want.add('KeyE');
   if(M?.state==='map'){const z=ry*1.4+V(6)-V(7);if(abs(z)>.08)M.zoom?.(Math.exp(z*dt*1.5));const x=innerWidth/2,y=innerHeight/2;M.hover={x,y,el:M.root};if(hit(0)){const q=M.pick?.(x,y),s=q&&M.streetAt(q.x,q.z);s?M.landStreet(s):M.miss?.()}}
   if(hit(1)||hit(8)||hit(9))key('Escape')}
  else if(m==='menu')this.browse(dt,{x:(B(15)?1:0)-(B(14)?1:0)||(abs(lx)>.6?sign(lx):0),y:(B(13)?1:0)-(B(12)?1:0)||(abs(ly)>.6?sign(ly):0),ok:hit(0),out:hit(1)||hit(9)});
  else if(m==='dock'){const x=(B(15)||lx>.6?1:0)-(B(14)||lx<-.6?1:0);if(x&&x!==this.sx)key(x<0?'KeyA':'KeyD');this.sx=x;if(hit(0)||hit(1)||hit(2))key('KeyE')}
  this.was=g.buttons.map(b=>b.pressed)},
 browse(dt,{x,y,ok,out}){const M=document.getElementById('menu');if(!M)return;if(out){this.ctx.emit('key','Escape');return}
  const L=[...M.querySelectorAll('button,input,summary,a[href]')].filter(e=>e.offsetParent),a=document.activeElement;if(ok){if(L.includes(a)&&a.tagName!=='INPUT')a.click();return}
  const d=y||x;if(!d){this.rep=0;return}this.rep-=dt;if(this.rep>0)return;this.rep=this.first?.16:.38;this.first=true;
  if(x&&a?.type==='range'){a[x>0?'stepUp':'stepDown'](4);a.dispatchEvent(new Event('input',{bubbles:true}));return}
  const i=L.indexOf(a);L[(i+d+L.length)%L.length]?.focus()},
 update(dt,ctx){const I=ctx.input,ride=ctx.mode==='ride',want=new Set();if(!ride&&(this.F.size||this.lift!=null))this.drop();
  if(this.el){if(!ride&&this.looking)this.looking=ctx.player._drag=false;this.fingers(dt,want);const off=!ride||!ctx.started&&!ctx.cfg.shot||!!ctx.cfg.cam;if(off!==this._off)this.el.classList.toggle('off',this._off=off);this.paint();if(ride)this.teach(dt)}
  this.pad(dt,want);if(!this.rep)this.first=false;if(this.gaze&&ctx.mode!=='ride')this.gaze=ctx.player._drag=false;
  for(const k of this.held)if(!want.has(k))I.keys.delete(k);for(const k of want)I.keys.add(k);this.held=want;
  const T=this.T,P=this.P;I.pedal=max(T.pedal,P.pedal);I.steer=cl(T.steer+P.steer,-1,1);I.brake=max(T.brake,P.brake)}};
