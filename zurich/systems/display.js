// The heads-up display and the menu.
// For other modules (ctx.sys.display, there after the 'start' event or in update):
//   page(id,title,element|fn)        a page in the menu; the same id replaces a built-in page ('finds', 'controls', ...); fn runs each time it opens
//   open(id?) close() toggle()       open the menu, or one page of it
//   timer(id,label,seconds|null)     a running stopwatch line, e.g. timer('wheelie','Wheelie',2.4); null ends it, the result stays for a moment
//   control(keys,text)               one more line on the Controls page
//   hold(true|false)                 keep the display away, e.g. during a film sequence
// Emits: menu {open,page}, sound (0..1), season, weather, hour, view, bare. Saved with store: sound, season, weather, hour, clock, view.
import {RoundMap} from './display-map.js';
const FONT='"Helvetica Neue",Helvetica,Inter,Arial,sans-serif';
const CSS=`
#hud,#menu{font-family:${FONT};--ink:#14212b;--blue:#17479e;--yellow:#ffc800;-webkit-font-smoothing:antialiased}
#hud{position:absolute;inset:0;transition:opacity .35s;--g:max(20px,env(safe-area-inset-left));--t:max(20px,env(safe-area-inset-top));--b:max(20px,env(safe-area-inset-bottom))}
#hud.off{opacity:0}#hud.off *{pointer-events:none!important}
#ui.bare>*:not(#menu){opacity:0!important}
#hud .plate{position:absolute;left:var(--g);top:var(--t);max-width:min(560px,calc(100vw - 180px));padding:.34em .72em .38em;font-size:30px;line-height:1.12;font-weight:500;color:#fff;border-radius:3px;
 background:linear-gradient(174deg,#2a62bd 0,#1a4da6 26%,#17479e 70%,#123a84);box-shadow:inset 0 0 0 1px #0d2f6e,inset 0 1.5px 0 1px #6f9be0,0 2px 7px #0007;transition:opacity .5s,transform .5s cubic-bezier(.2,.8,.2,1);overflow-wrap:break-word;hyphens:auto}
#hud .plate.away{opacity:0;transform:translateY(-14px)}
#hud .plate small{display:block;font-size:13px;line-height:1.3;font-weight:400;margin-top:3px}
#hud .plate small:empty{display:none}
#hud .dial{position:absolute;left:var(--g);bottom:var(--b);width:168px}
#hud .round{display:block;width:168px;height:168px;border-radius:50%;box-shadow:0 0 0 3px #fff,0 3px 12px 2px #0006;background:#ece9e1}
#hud .read{position:absolute;left:186px;bottom:0;white-space:nowrap;text-shadow:0 0 10px #0009,0 1px 3px #000a}
#hud .speed{font-size:58px;line-height:.86;font-weight:700;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
#hud .speed i{font:500 17px ${FONT};letter-spacing:0;margin-left:7px}
#hud .where{margin-top:10px;font-size:15px;line-height:1.3;max-width:230px;overflow:hidden;text-overflow:ellipsis}
#hud .top{position:absolute;right:max(20px,env(safe-area-inset-right));top:var(--t);display:flex;gap:10px;align-items:center}
#hud .tally,#hud .burger{height:44px;box-sizing:border-box;background:#14212bd9;color:#fff;border:0;border-radius:3px;font:500 16px/44px ${FONT};padding:0 14px;display:flex;align-items:center;gap:9px;pointer-events:auto;cursor:pointer;font-variant-numeric:tabular-nums}
#hud .tally::before{content:"";width:11px;height:11px;border-radius:50%;background:var(--yellow)}#hud .tally[hidden]{display:none}
#hud .burger{width:44px;padding:0;justify-content:center}#hud .burger span{width:18px;height:12px;border:solid #fff;border-width:2px 0;position:relative}#hud .burger span::after{content:"";position:absolute;inset:3px 0 auto;height:2px;background:#fff}
#hud button:hover{background:#17479e}#hud button:focus-visible,#menu :focus-visible{outline:3px solid var(--yellow);outline-offset:2px}
#hud .word{position:absolute;left:50%;top:18%;transform:translateX(-50%);width:max-content;max-width:min(560px,calc(100vw - 40px));display:grid;gap:8px;justify-items:center;text-align:center}
#hud .say{box-sizing:border-box;max-width:100%;background:#14212be0;padding:10px 16px 11px;border-radius:3px;font-size:18px;line-height:1.38;text-wrap:balance;transition:opacity .3s}
#hud .say.away{opacity:0}
#hud .clock{background:#fff;color:var(--ink);padding:5px 13px 6px;border-radius:3px;font-size:18px;font-weight:500;font-variant-numeric:tabular-nums;transition:opacity .4s}#hud .clock b{font-weight:700;margin-left:9px}
#hud .hint{position:absolute;left:50%;bottom:calc(var(--b) + 4px);transform:translateX(-50%);display:flex;gap:20px;font-size:16px;white-space:nowrap;background:#14212be0;padding:9px 16px;border-radius:3px;transition:opacity .9s}
#hud .hint span{transition:opacity .6s}#hud .hint span.used{opacity:.35}#hud .hint b{font-weight:700;margin-right:6px}#hud .hint.away{opacity:0}
#menu{position:absolute;inset:0;z-index:50;display:flex;pointer-events:auto;color:#fff;background:#0b151d59;user-select:none}
#menu[hidden]{display:none}
#menu nav{box-sizing:border-box;width:300px;flex:none;background:var(--blue);padding:max(34px,env(safe-area-inset-top)) 0 24px;display:flex;flex-direction:column;overflow:auto}
#menu h2{font-size:17px;line-height:1.3;font-weight:500;margin:0 0 30px;padding:0 32px}
#menu nav button{appearance:none;border:0;background:none;color:#fff;font:500 27px/1.2 ${FONT};letter-spacing:-.01em;text-align:left;padding:9px 32px 10px;cursor:pointer}
#menu nav button:hover{background:#0f3680}#menu nav button[aria-current=true]{background:#fff;color:var(--blue)}#menu nav button:focus-visible{outline-offset:-4px}
#menu nav .low{margin-top:auto;font-size:16px;font-weight:400;letter-spacing:0;padding-top:14px}
#menu section{box-sizing:border-box;width:min(520px,calc(100vw - 300px));background:#fff;color:var(--ink);padding:max(34px,env(safe-area-inset-top)) 34px 40px;overflow:auto;overscroll-behavior:contain;touch-action:pan-y}
#menu section[hidden]{display:none}#menu section h3{font-size:32px;line-height:1.15;letter-spacing:-.015em;font-weight:700;margin:0 0 24px}
#menu .back{display:none}
#menu .row{padding:15px 0;border-top:1px solid #cfd5da}#menu .row>label,#menu .row>.lab{display:flex;justify-content:space-between;gap:12px;font-size:16px;font-weight:700;margin-bottom:10px}#menu .row output{font-weight:400;font-variant-numeric:tabular-nums}
#menu .seg{display:flex;flex-wrap:wrap;gap:6px}#menu .seg button{flex:1 1 auto;min-height:42px;border:0;border-radius:3px;background:#e8ecef;color:var(--ink);font:500 16px ${FONT};padding:0 13px;cursor:pointer}#menu .seg button:hover{background:#d6dde3}#menu .seg button[aria-pressed=true]{background:var(--blue);color:#fff}
#menu .seg.under{margin-top:10px}
#menu input[type=range]{appearance:none;-webkit-appearance:none;width:100%;height:30px;margin:0;background:none;cursor:pointer;touch-action:none;display:block}
#menu input[type=range]::-webkit-slider-runnable-track{height:8px;border-radius:4px;background:var(--track,#cfd5da)}#menu input[type=range]::-moz-range-track{height:8px;border-radius:4px;background:var(--track,#cfd5da)}
#menu input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:24px;margin-top:-8px;border-radius:50%;background:var(--blue);border:3px solid #fff;box-shadow:0 0 0 1px #14212b66}#menu input[type=range]::-moz-range-thumb{width:19px;height:19px;border-radius:50%;background:var(--blue);border:3px solid #fff;box-shadow:0 0 0 1px #14212b66}
#menu dl{display:grid;grid-template-columns:auto 1fr;margin:0;font-size:16px;line-height:1.4}#menu dt,#menu dd{margin:0;padding:9px 0;border-top:1px solid #cfd5da}#menu dt{font-weight:700;padding-right:26px}
#menu p{font-size:16px;line-height:1.5;margin:0 0 14px;max-width:62ch}#menu section a{color:var(--blue)}
#menu .fq{display:flex;justify-content:space-between;gap:16px;border-top:1px solid #cfd5da;padding:11px 0;font-size:16px}#menu .fq b{font-weight:700}#menu .fq span{font-variant-numeric:tabular-nums}
@media(max-width:700px){
 #hud{--g:max(12px,env(safe-area-inset-left));--t:max(12px,env(safe-area-inset-top))}
 #hud .top{right:max(12px,env(safe-area-inset-right));gap:8px}
 #hud .plate{font-size:22px;max-width:calc(100vw - 176px);top:var(--t);box-sizing:border-box}#hud .plate.long{font-size:18px}#hud .plate small{font-size:12px}#menu .seg button{flex-basis:28%}
 #hud .dial{left:auto;right:max(15px,env(safe-area-inset-right));top:calc(var(--t) + 58px);bottom:auto;width:104px}#hud .round{width:104px;height:104px}
 #hud .read{position:static;text-align:right;margin-top:12px}#hud .speed{font-size:38px}#hud .speed i{font-size:14px;margin-left:4px}#hud .where{display:none}
 #hud .word{top:calc(var(--t) + 250px)}#hud .say{font-size:16px}#hud .hint{gap:14px;font-size:15px;padding:9px 13px}
 #menu nav{width:100%}#menu nav button{font-size:30px;padding:11px 24px 12px}#menu h2{padding:0 24px}#menu nav .low{font-size:16px}
 #menu.paged nav{display:none}#menu section{width:100%;padding:max(14px,env(safe-area-inset-top)) 22px 40px}#menu .back{display:block;border:0;background:none;color:var(--blue);font:500 17px ${FONT};padding:12px 12px 12px 0;margin-bottom:6px;cursor:pointer}#menu section h3{font-size:29px}}
@media(max-height:560px) and (min-width:701px){#hud .round{width:116px;height:116px}#hud .dial{width:116px}#hud .read{left:132px}#hud .speed{font-size:42px}#menu nav button{font-size:21px;padding:6px 32px 7px}#menu nav .low{font-size:15px}#menu h2{margin-bottom:14px}#menu nav,#menu section{padding-top:20px}}
@media(max-width:1000px) and (min-width:701px){#hud .hint{left:auto;right:20px;transform:none}}
@media(prefers-reduced-motion:reduce){#hud *,#hud{transition:none!important}}
`;
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
const clock=h=>{const m=Math.round(h*60)%1440;return String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
export default{id:'display',order:6,
 init(ctx){this.ctx=ctx;const{store,cfg,time,weather}=ctx;this.pages=new Map();this.extra=[];this.timers=new Map();this.held=false;this.isBare=false;this.thumb=matchMedia('(pointer:coarse)').matches;
  // what you chose last time
  if(!cfg.shot){const h=store.get('hour',null);if(cfg.hour==null&&typeof h==='number')time.hour=h;const s=store.get('season',null);if(!cfg.season&&s)time.season=s;const w=store.get('weather',null);if(!cfg.weather&&w)weather.kind=w;if(!cfg.view)ctx.player.view=store.get('view',ctx.player.view);if(store.get('clock',false))time.speed=120}
  const st=el('style');st.textContent=CSS;document.head.append(st);
  const H=this.hud=el('div','off');H.id='hud';
  this.plate=el('div','plate away');this.plate.lang='de-CH';this.pName=el('span');this.pSub=el('small');this.plate.append(this.pName,this.pSub);
  const dial=el('div','dial'),cv=el('canvas','round');cv.setAttribute('aria-label','Round map');const read=el('div','read');this.speed=el('div','speed');this.kmh=el('span',null,'0');this.speed.append(this.kmh,el('i',null,'km/h'));this.where=el('div','where');read.append(this.speed,this.where);dial.append(cv,read);
  const top=el('div','top');this.tally=el('button','tally');this.tally.hidden=true;this.tally.onclick=()=>this.open('finds');const mb=el('button','burger');mb.append(el('span'));mb.setAttribute('aria-label','Open the menu');mb.title='Menu (Esc)';mb.onclick=()=>this.open();top.append(this.tally,mb);
  this.word=el('div','word');this.word.setAttribute('role','status');this.sayBox=el('div','say away');this.word.append(this.sayBox);
  H.append(this.plate,dial,top,this.word);
  this.used=new Set();if(!store.get('hinted',false)&&!matchMedia('(pointer:coarse)').matches){this.hint=el('div','hint');for(const[k,t]of[['W','pedal'],['A D','steer'],['M','map']]){const s=el('span');s.dataset.k=k;s.append(el('b',null,k),t);this.hint.append(s)}H.append(this.hint)}
  ctx.ui.append(H);this.map=new RoundMap(ctx,cv);this.buildMenu();
  ctx.on('say',({text,ms})=>{if(!text)return;this.sayBox.textContent=text;this.sayBox.classList.remove('away');this.sayT=(ms||3500)/1000});
  ctx.on('place',()=>{this.cand=null;this.name=null;this.quarter=null;this.plateT=0;this.plate.classList.add('away')});
  ctx.on('key',k=>{const m=ctx.mode;if(k==='Escape'){if(m==='ride')this.open();else if(m==='menu')this.close()}else if(k==='KeyH'&&m!=='menu'&&m!=='map')this.bare(!this.isBare)});
 },
 hold(b){this.held=!!b},
 bare(b){this.isBare=b;this.ctx.ui.classList.toggle('bare',b&&this.ctx.mode!=='map');this.ctx.emit('bare',b)},
 timer(id,label,s){let t=this.timers.get(id);if(s==null){if(t&&t.left==null)t.left=1.8;return}if(!t){t={el:el('div','clock'),b:el('b')};t.el.append(label,t.b);this.word.prepend(t.el);this.timers.set(id,t)}t.left=null;t.el.style.opacity=1;t.b.textContent=s.toFixed(1)+' s'},
 control(k,t){this.extra.push([k,t])},
 /** which finds are in the book: the finds module may hold them as Set, array, map or in store 'finds' */
 found(f){const s=this._fs;return s instanceof Set||s instanceof Map?s.has(f.id):Array.isArray(s)?s.includes(f.id):!!s?.[f.id]},
 update(dt,ctx){const p=ctx.player,ride=ctx.mode==='ride';if(ctx.mode!==this._m){this._m=ctx.mode;ctx.ui.classList.toggle('bare',this.isBare&&ctx.mode!=='map')}this.hud.classList.toggle('off',!ctx.started&&!ctx.cfg.shot||!ride||this.held);
  if(this.sayT>0&&(this.sayT-=dt)<=0)this.sayBox.classList.add('away');
  if(this.menu.hidden===false&&ctx.mode!=='menu')this.close(true);
  for(const[id,t]of this.timers)if(t.left!=null){t.left-=dt;if(t.left<.4)t.el.style.opacity=0;if(t.left<=0){t.el.remove();this.timers.delete(id)}}
  // inside a page (claude.ai) the keys go to the page around the ride until the ride is clicked
  const deaf=ride&&ctx.started&&!this.thumb&&!document.hasFocus();this.deafT=deaf?(this.deafT||0)+dt:0;if(!this.deafB===this.deafT>.8){if(this.deafB){this.deafB.remove();this.deafB=null}else this.word.append(this.deafB=el('div','say deaf','Click the picture so that the keys reach the bike'))}
  if(!ride)return;
  const v=Math.round(Math.abs(p.v)*3.6);if(v!==this._v){this._v=v;this.kmh.textContent=v}
  this.map.update(dt,p.pos.x,p.pos.z,p.yaw,ctx.quarters?.finds,f=>this.found(f));
  if((this.slow=(this.slow||0)-dt)<=0){this.slow=.25;this.look(.25)}
  if(this.plateT>0&&(this.plateT-=dt)<=0)this.plate.classList.add('away');
  if(this.hint){const I=ctx.input,K=I.keys,U=this.used,use=k=>{if(!U.has(k)){U.add(k);for(const s of this.hint.children)if(s.dataset.k===k)s.classList.add('used')}};if((K.has('KeyW')||K.has('ArrowUp'))&&p.v>1)use('W');if(['KeyA','KeyD','ArrowLeft','ArrowRight'].some(k=>K.has(k)))use('A D');if(U.has('W')&&U.has('A D')){this.hintT=(this.hintT??5)-dt;if(this.hintT<=0){this.hint.classList.add('away');const h=this.hint;this.hint=null;setTimeout(()=>h.remove(),1000);ctx.store.set('hinted',true)}}}
 },
 look(dt){const{ctx}=this,p=ctx.player.pos;
  const s=ctx.world.street(p.x,p.z,22,q=>q.name&&q.c<15),n=s?.name||null;
  if(n!==this.cand){this.cand=n;this.candT=0}else this.candT+=dt;
  const q=ctx.quarters?.at(p.x,p.z);let news=false;
  // a new quarter counts only once you are clearly inside it
  if(q&&q.id!==this.quarter?.id){const o=this.quarter;if(!o||Math.hypot(o.x-p.x,o.z-p.z)-Math.hypot(q.x-p.x,q.z-p.z)>60){news=!!o||!this.name;this.quarter=q}}
  if((n&&n!==this.name&&this.candT>=.5)||(news&&(this.name||!n))){const ch=n&&n!==this.name&&this.candT>=.5;if(ch)this.name=n;this.pName.textContent=this.name||this.quarter.name;this.plate.classList.toggle('long',this.pName.textContent.length>13);this.pSub.textContent=this.name&&(news||this.plateQ!==this.quarter?.id)?this.quarter?.name||'':'';if(this.name)this.plateQ=this.quarter?.id;this.plate.classList.remove('away');this.plateT=6}
  this.where.textContent=this.name||this.quarter?.name||'';
  const L=ctx.quarters?.finds||[];const F=ctx.sys.finds;this._fs=F?.found&&typeof F.found!=='function'?F.found:ctx.store.get('finds',[]);let c=0;for(const f of L)if(this.found(f))c++;this.count=c;this.tally.hidden=!L.length;const t=`${c} of ${L.length} finds`,short=innerWidth<=700?`${c}/${L.length}`:t;if(this._t!==short){this._t=short;this.tally.textContent=short;this.tally.setAttribute('aria-label',t)}},
 // ---- menu
 page(id,title,element){const o=this.pages.get(id);this.pages.set(id,{title:title||o?.title,element});if(this.nav)this.buildNav();if(this.at===id)this.show(id)},
 buildMenu(){const M=this.menu=el('div');M.id='menu';M.hidden=true;M.setAttribute('role','dialog');M.setAttribute('aria-label','Menu');this.nav=el('nav');this.sec=el('section');this.sec.hidden=true;M.append(this.nav,this.sec);this.ctx.ui.append(M);
  M.addEventListener('click',e=>{if(e.target===M)this.close()});
  M.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();this.close()}else if((e.key==='ArrowDown'||e.key==='ArrowUp')&&this.nav.contains(e.target)){e.preventDefault();const B=[...this.nav.querySelectorAll('button')],i=B.indexOf(e.target);B[(i+(e.key==='ArrowDown'?1:-1)+B.length)%B.length].focus()}});
  for(const k of['pointerdown','pointermove','pointerup','touchstart','touchmove','wheel'])M.addEventListener(k,e=>e.stopPropagation(),{passive:true});
  this.page('finds','Finds',()=>this.findsPage());this.page('settings','Settings',()=>this.settings());this.page('controls','Controls',()=>this.controls());this.page('credits','Credits',()=>this.credits())},
 buildNav(){const N=this.nav,ctx=this.ctx,b=(t,fn,id)=>{const e=el('button',null,t);e.onclick=fn;if(id){e.dataset.id=id;e.setAttribute('aria-current',String(this.at===id))}N.append(e);return e};N.replaceChildren(el('h2',null,'Ride a bike through Zurich'));
  b('Resume',()=>this.close());if(ctx.sys['city-map']&&!this.pages.has('map'))b('City map',()=>{this.close();const c=ctx.sys['city-map'];c.open?c.open():ctx.emit('key','KeyM')});
  const order=['map','finds','settings'],last=['controls','credits'],ids=[...this.pages.keys()];for(const id of[...order.filter(i=>ids.includes(i)),...ids.filter(i=>!order.includes(i)&&!last.includes(i)),...last.filter(i=>ids.includes(i))])b(this.pages.get(id).title,()=>this.show(id),id);
  const l=b(this.wasBare?'Show the display':'Hide the display',()=>{this.wasBare=!this.wasBare;this.close()});l.className='low'},
 show(id){const P=this.pages.get(id);if(!P)return;this.at=id;for(const b of this.nav.querySelectorAll('[data-id]'))b.setAttribute('aria-current',String(b.dataset.id===id));const back=el('button','back','Back to the menu');back.onclick=()=>this.root();const c=typeof P.element==='function'?P.element():P.element;this.sec.replaceChildren(back,el('h3',null,P.title),...(c?[c]:[]));this.sec.hidden=false;this.sec.scrollTop=0;this.menu.classList.add('paged');(back.offsetParent?back:this.nav.querySelector(`[data-id="${id}"]`))?.focus({preventScroll:true});this.ctx.emit('menu',{open:true,page:id})},
 root(){this.at=null;this.sec.hidden=true;this.sec.replaceChildren();this.menu.classList.remove('paged');this.buildNav();this.nav.querySelector('button').focus({preventScroll:true})},
 open(id){const ctx=this.ctx;if(!ctx.started&&!ctx.cfg.shot)return;if(this.menu.hidden){if(ctx.mode!=='ride')return;ctx.mode='menu';ctx.input.keys.clear();this.wasBare=this.isBare;this.menu.hidden=false;ctx.emit('menu',{open:true,page:id||null})}this.root();if(id&&this.pages.has(id))this.show(id)},
 close(keep){if(this.menu.hidden)return;this.menu.hidden=true;this.at=null;this.sec.replaceChildren();if(!keep)this.ctx.mode='ride';if(this.wasBare!==this.isBare)this.bare(this.wasBare);this.ctx.canvas.focus({preventScroll:true});this.ctx.emit('menu',{open:false})},
 toggle(){this.menu.hidden?this.open():this.close()},
 seg(label,opts,get,set){const r=el('div','row'),s=el('div','seg');s.setAttribute('role','group');s.setAttribute('aria-label',label);r.append(el('div','lab',label),s);for(const[v,t]of opts){const b=el('button',null,t);b.dataset.v=v;b.onclick=()=>{set(v);mark()};s.append(b)}const mark=()=>{for(const b of s.children)b.setAttribute('aria-pressed',String(b.dataset.v===String(get())))};mark();r.mark=mark;return r},
 slider(label,min,max,step,val,fmt,set){const r=el('div','row'),l=el('label'),o=el('output',null,fmt(val)),i=el('input');i.type='range';i.id='z-'+label.replace(/\W/g,'');l.htmlFor=i.id;Object.assign(i,{min,max,step});i.value=val;l.append(label,o);i.setAttribute('aria-valuetext',fmt(val));i.oninput=()=>{const v=+i.value;o.textContent=fmt(v);i.setAttribute('aria-valuetext',fmt(v));set(v)};r.append(l,i);r.input=i;return r},
 settings(){const{ctx}=this,{store,time,weather}=ctx,d=el('div');
  d.append(this.slider('Sound',0,1,.05,store.get('sound',.8),v=>v?Math.round(v*100)+' %':'Off',v=>{store.set('sound',v);ctx.emit('sound',v)}));
  const h=this.slider('Time of day',0,23.75,.25,Math.round(time.hour*4)/4%24,clock,v=>{time.hour=v;store.set('hour',v);ctx.emit('hour',v)});h.input.style.setProperty('--track','linear-gradient(90deg,#1b2946,#1b2946 18%,#e9a56b 28%,#8dc3ea 38%,#8dc3ea 68%,#e9a56b 78%,#1b2946 90%)');
  const c=this.seg('Clock',[[false,'Stands still'],[true,'Keeps going']],()=>!!time.speed,v=>{time.speed=v?120:0;store.set('clock',v)}).querySelector('.seg');c.classList.add('under');h.append(c);d.append(h);
  d.append(this.seg('Season',[['summer','Summer'],['winter','Winter']],()=>time.season,v=>{time.season=v;store.set('season',v);ctx.emit('season',v)}));
  const kinds=ctx.sys['sky-weather']?.kinds||[['clear','Clear'],['cloudy','Cloudy'],['fog','High fog'],['rain','Rain'],['snow','Snow']];
  d.append(this.seg('Weather',kinds,()=>weather.kind,v=>{weather.kind=v;store.set('weather',v);ctx.emit('weather',v)}));
  d.append(this.seg('Picture quality',[['low','Low'],['medium','Medium'],['high','High']],()=>ctx.quality.name,v=>ctx.setQuality(v)));
  d.append(this.seg('View',[['bars','Over the handlebars'],['behind','Behind the bike']],()=>ctx.player.view,v=>{ctx.player.view=v;store.set('view',v);ctx.emit('view',v)}));return d},
 findsPage(){const L=this.ctx.quarters?.finds||[],d=el('div');if(!L.length){d.append(el('p',null,'There is nothing to find in this part of town yet.'));return d}d.append(el('p',null,`You have ${this.count||0} of ${L.length}. Yellow dots on the round map mark the ones close to you; ride up to one to collect it.`));
  for(const q of this.ctx.man.quarters){const M=L.filter(f=>f.quarter===q.id);if(!M.length)continue;const r=el('div','fq');r.append(el('b',null,q.name),el('span',null,`${M.filter(f=>this.found(f)).length} of ${M.length}`));d.append(r)}return d},
 controls(){const d=el('dl'),touch=matchMedia('(pointer:coarse)').matches,T=this.ctx.sys.touch?.controls;const R=[['W or up arrow','Pedal'],['S or down arrow','Brake, then roll back'],['A D or side arrows','Steer'],['Shift','Pedal hard'],['Space','Hop'],['B','Ring the bell'],['Q','Look back'],['V','Change the view'],['R','Back onto the street'],['M','City map'],['H','Hide or show the display'],['Esc','Menu']];
  // systems may list their own keys as keys:[['F','Wheelie']]
  for(const s of this.ctx.systems)if(Array.isArray(s.keys))R.splice(6,0,...s.keys.filter(k=>Array.isArray(k)&&!R.some(r=>r[0]===k[0])));R.splice(6,0,...this.extra);
  for(const[k,t]of[...(touch?T||[['Hold','Pedal'],['Slide','Steer']]:[]),...R])d.append(el('dt',null,k),el('dd',null,t));return d},
 credits(){const d=el('div'),p=(...a)=>{const e=el('p');e.append(...a);d.append(e)},a=(t,h)=>{const e=el('a',null,t);e.href=h;e.target='_blank';e.rel='noopener';return e};
  p('Buildings, terrain, roof shapes and house numbers: © ',a('swisstopo','https://www.swisstopo.admin.ch'),'.');p('Public transport stops: ',a('Federal Office of Transport (BAV)','https://www.bav.admin.ch'),'. Protected buildings: ',a('Federal Office for Civil Protection (BABS)','https://www.babs.admin.ch'),'.');p('Streets, trees and street furniture: © ',a('OpenStreetMap contributors','https://www.openstreetmap.org/copyright'),', Open Database Licence, and ',a('Overture Maps Foundation','https://overturemaps.org'),'.');p('Drawn with ',a('three.js','https://threejs.org'),'.');
  p('The shops and their names are invented. Any likeness to a real business is a coincidence.');p('This is an independent project. It is not affiliated with Stadt Zürich, VBZ or SBB.');return d}
};
