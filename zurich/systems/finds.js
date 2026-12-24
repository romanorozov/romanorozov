// The collecting game: ride up to a small scene and it goes into your book of finds.
// For other modules (ctx.sys.finds):
//   found            Set of the ids you have (saved with store as 'finds')
//   near(x,z,r)      finds within r metres, closest first: [{find,d,found}]
//   collect(find)    put one in the book by hand
//   visited          Set of landmark ids you have been to (store 'visited')
// Emits: find (the find) · stamp {quarter,name} when a quarter is complete · visit (landmark from the manifest)
// A find in a quarter module may ask for more than coming close: need:'bell' (ring it) or need:'stop' (stand still for a moment).
const FONT='"Helvetica Neue",Helvetica,Inter,Arial,sans-serif',NS='http://www.w3.org/2000/svg',{hypot,min,max,abs}=Math;
const CSS=`
#plate{position:absolute;right:max(20px,env(safe-area-inset-right));bottom:max(20px,env(safe-area-inset-bottom));box-sizing:border-box;width:min(430px,calc(100vw - 40px));padding:23px 28px 25px;font-family:${FONT};color:#1a2733;border-radius:11px;pointer-events:none;
 background:radial-gradient(130% 90% at 24% 0,#fffdf6 0,#f8f3e4 46%,#ebe4d0 100%);box-shadow:inset 0 0 0 1.5px #d9d1ba,inset 0 0 0 6px #f8f3e4,inset 0 0 0 9px #17479e,inset 0 2px 1px 0 #fff,0 1px 0 #857d69,0 10px 26px #0008;
 transition:opacity .35s,transform .5s cubic-bezier(.2,.9,.25,1.12);-webkit-font-smoothing:antialiased}
#plate.away{opacity:0;transform:translateY(26px) rotate(1.2deg)}
#plate .bits{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;border-radius:11px}
#plate h4{position:relative;margin:0 0 9px;padding-top:3px;font-size:25px;line-height:1.1;font-weight:700;letter-spacing:-.015em;color:#17479e;text-wrap:balance}
#plate p{position:relative;margin:0;font-size:16px;line-height:1.42;text-wrap:pretty}
#plate p.full{margin-top:9px;font-weight:700;color:#a81e28}#plate p.full:empty{display:none}
#plate .mark{position:relative;float:right;margin:-9px -11px 3px 12px;shape-outside:circle(52%);width:94px;height:94px;transform:rotate(-13deg)}
#plate.hit .mark{animation:finds-hit .34s .42s cubic-bezier(.3,0,.5,1) backwards}
@keyframes finds-hit{from{opacity:0;transform:rotate(-24deg) scale(1.9)}70%{opacity:1;transform:rotate(-13deg) scale(.95)}}
.postmark{display:block;color:#26323c}.postmark.full{color:#b3202a}.postmark text{font-family:${FONT};fill:currentColor}
#menu .book .sum{display:flex;align-items:baseline;gap:10px;margin:0 0 8px;font-size:17px}#menu .book .sum b{font-size:58px;line-height:.9;letter-spacing:-.035em;color:#17479e;font-variant-numeric:tabular-nums}
#menu .book h4{font-size:20px;line-height:1.25;margin:34px 0 10px;display:flex;justify-content:space-between;gap:12px}#menu .book h4 span,#menu .book summary span{font-weight:400;font-variant-numeric:tabular-nums;white-space:nowrap}
#menu .book details{border-top:1px solid #cfd5da}#menu .book details:last-of-type{border-bottom:1px solid #cfd5da}
#menu .book summary{list-style:none;cursor:pointer;display:grid;grid-template-columns:54px 1fr auto 14px;align-items:center;gap:12px;min-height:66px;font-size:18px;font-weight:700}
#menu .book summary::-webkit-details-marker{display:none}#menu .book summary:hover{color:#17479e}
#menu .book summary::after{content:"";width:8px;height:8px;border:solid currentColor;border-width:0 2px 2px 0;transform:translateY(-3px) rotate(45deg)}#menu .book details[open] summary::after{transform:translateY(2px) rotate(225deg)}
#menu .book .postmark{width:54px;height:54px;transform:rotate(-9deg)}
#menu .book ul{list-style:none;margin:0;padding:0 0 16px 66px;font-size:16px;line-height:1.42}#menu .book li{margin:0 0 13px}#menu .book li b{display:block}
#menu .book li.not{color:#56636e}
#menu .book .sights{columns:2;column-gap:22px;padding:0}#menu .book .sights li{break-inside:avoid;margin-bottom:7px;color:#56636e}#menu .book .sights li.yes{color:#14212b;font-weight:700}
@media(max-width:700px){#plate{left:max(12px,env(safe-area-inset-left));right:max(12px,env(safe-area-inset-right));bottom:max(16px,env(safe-area-inset-bottom));width:auto;padding:20px 23px 21px}#plate h4{font-size:21px}#plate p{font-size:15px}#plate .mark{width:82px;height:82px}
 #menu .book ul{padding-left:0}#menu .book .sights{columns:1}}
@media(max-height:560px) and (min-width:701px){#plate{width:min(380px,46vw);padding:18px 23px 19px}#plate h4{font-size:20px}#plate .mark{width:82px;height:82px;margin:-6px -8px 2px 10px}#plate p{font-size:14px;line-height:1.36}}
@media(prefers-reduced-motion:reduce){#plate{transition:opacity .2s}#plate.away{transform:none}#plate.hit .mark{animation:none}}
`;
const el=(t,c,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e};
const sv=(t,a,...k)=>{const e=document.createElementNS(NS,t);for(const i in a)e.setAttribute(i,a[i]);e.append(...k);return e};
let uid=0;
/** a round postmark: the quarter along the top, Zürich below, the count on the band. n===0 leaves an empty ring to be stamped */
function postmark(name,n,of,worn){const id='pm'+uid++,s=sv('svg',{viewBox:'0 0 100 100',class:'postmark'+(n>=of?' full':''),'aria-hidden':'true'});
 if(!n){s.append(sv('circle',{cx:50,cy:50,r:44,fill:'none',stroke:'#a9b3bb','stroke-width':2,'stroke-dasharray':'4 5.2'}));return s}
 const line=(a)=>sv(a.r?'circle':'line',{fill:'none',stroke:'currentColor',...a});
 const g=sv('g',{});if(worn){s.append(sv('filter',{id:id+'f',x:'-5%',y:'-5%',width:'110%',height:'110%'},sv('feTurbulence',{type:'fractalNoise',baseFrequency:.32,numOctaves:2,seed:name.length,result:'n'}),sv('feColorMatrix',{in:'n',type:'matrix',values:'0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -7 5.1',result:'m'}),sv('feComposite',{in:'SourceGraphic',in2:'m',operator:'in'})));g.setAttribute('filter',`url(#${id}f)`)}
 g.append(sv('path',{id:id+'a',d:'M16.2 54 A34 34 0 1 1 83.8 54',fill:'none'}),sv('path',{id:id+'b',d:'M11 58 A40 40 0 0 0 89 58',fill:'none'}),
  line({cx:50,cy:50,r:47,'stroke-width':2.4}),line({cx:50,cy:50,r:29.5,'stroke-width':1.1,'clip-path':`url(#${id}c)`}),
  line({x1:3.5,x2:96.5,y1:38.5,y2:38.5,'stroke-width':1.6}),line({x1:3.5,x2:96.5,y1:61.5,y2:61.5,'stroke-width':1.6}));
 s.append(sv('clipPath',{id:id+'c'},sv('path',{d:'M0 0H100V38.5H0ZM0 61.5H100V100H0Z'})));
 const arc=(ref,t,size)=>{const x=sv('text',{'font-size':size,'font-weight':700,'text-anchor':'middle','letter-spacing':.4},sv('textPath',{href:'#'+ref,startOffset:'50%'},t));g.append(x)};
 arc(id+'a',name,min(11.5,64/(name.length*.56)));arc(id+'b','Zürich',10.5);
 g.append(sv('text',{x:50,y:55.8,'font-size':16.5,'font-weight':700,'text-anchor':'middle','letter-spacing':-.2},`${n} of ${of}`));s.append(g);return s}
/** screws in the corners, and the places where sixty winters have chipped the enamel */
function bits(){const s=sv('svg',{class:'bits','aria-hidden':'true'});const chip=(x,y,k,r)=>{const g=sv('svg',{x,y,width:1,height:1,overflow:'visible'},sv('g',{transform:`rotate(${r}) scale(${k})`},sv('path',{d:'M-9 -2 L-5 -6 L1 -5 L6 -7 L10 -1 L7 4 L2 5 L-3 7 L-8 4Z',fill:'#cfc6ae'}),sv('path',{d:'M-6.5 -1.5 L-3.6 -4 L1 -3.3 L5 -4.6 L7.4 -.6 L5 2.4 L1 3 L-2.6 4.6 L-6 2.4Z',fill:'#3b2a24'}),sv('path',{d:'M-3 0 L1 -2 L5 -1 L2 1.6 L-1 2.4Z',fill:'#8a4a2a'})));s.append(g)};
 chip('100%','71%',.85,82);chip('31%','100%',.7,4);chip('0%','24%',.5,95);
 for(const[x,y,a]of[[0,0,20],[1,0,75],[0,1,130],[1,1,-15]]){const h=sv('svg',{x:x?'100%':0,y:y?'100%':0,width:1,height:1,overflow:'visible'},sv('g',{transform:`translate(${x?-17:17} ${y?-17:17})`},sv('circle',{r:4.8,fill:'#0004',cy:1}),sv('circle',{r:4.1,fill:'#b7b2a4'}),sv('circle',{r:4.1,fill:'none',stroke:'#6d675a','stroke-width':.8}),sv('line',{x1:-2.9,x2:2.9,stroke:'#4d483e','stroke-width':1.3,transform:`rotate(${a})`})));s.append(h)}return s}
export default{id:'finds',order:40,
 init(ctx){this.ctx=ctx;const list=k=>{const v=ctx.store.get(k,[]);return new Set(Array.isArray(v)?v:[])};this.found=list('finds');this.visited=list('visited');this.queue=[];this.t=0;this.left=0;this.still=0;this.told=new Set();this.seen=null;
  const st=el('style');st.textContent=CSS;document.head.append(st);
  const P=this.plate=el('div','away');P.id='plate';P.setAttribute('role','status');P.lang='en';this.h=el('h4');this.p=el('p');this.f=el('p','full');this.mark=el('div','mark');P.append(bits(),this.mark,this.h,this.p,this.f);ctx.ui.append(P);
  ctx.on('bell',()=>{this.rang=.5});ctx.on('place',()=>{this.still=0});
  ctx.sys.display?.page?.('finds','Finds',()=>this.book())},
 get all(){return this.ctx.quarters?.finds||[]},
 /** the full find from its quarter's module once that is loaded (the static list leaves out need, y and build) */
 full(f){return f._mod||=(this.ctx.quarters.on.get(f.quarter)?.mod?.finds||[]).find(g=>g.id===f.id)},
 near(x,z,r){const L=[];for(const f of this.all){const d=hypot(f.x-x,f.z-z);if(d<=r)L.push({find:f,d,found:this.found.has(f.id)})}return L.sort((a,b)=>a.d-b.d)},
 tally(q){const L=this.all.filter(f=>f.quarter===q);return[L.filter(f=>this.found.has(f.id)).length,L.length]},
 collect(f){if(this.found.has(f.id))return false;this.found.add(f.id);this.ctx.store.set('finds',[...this.found]);const[n,of]=this.tally(f.quarter),q=this.ctx.man.quarters.find(q=>q.id===f.quarter);
  this.queue.push({f,n,of,name:q?.name||'Zürich',fresh:true});this.seen=f.id;this.ctx.emit('find',f);if(n===of)this.ctx.emit('stamp',{quarter:f.quarter,name:q?.name});return true},
 show(c){const{f,n,of,name}=c;this.h.textContent=f.title;this.p.textContent=f.caption;this.f.textContent=c.fresh&&n===of&&of>1?`That was the last one in ${name}. The red stamp is in your book.`:'';this.mark.replaceChildren(postmark(name,n,of,true));
  this.plate.classList.toggle('hit',!!c.fresh);this.plate.classList.remove('away');this.left=min(14,5+(f.title.length+f.caption.length+this.f.textContent.length)/19)},
 update(dt,ctx){const ride=ctx.mode==='ride'&&!ctx.sys.display?.held;if(ride!==this._r){this._r=ride;this.plate.style.visibility=ride?'':'hidden'}
  if(!ride||(!ctx.started&&!ctx.cfg.shot)||ctx.cfg.cam)return;
  if(this.left>0){this.left-=dt;if(this.queue.length&&this.left>3.5)this.left=3.5;if(this.left<=0){this.plate.classList.add('away');this.gap=.45}}else if(this.gap>0)this.gap-=dt;else if(this.queue.length)this.show(this.queue.shift());
  const p=ctx.player;this.still=abs(p.v)<.5?this.still+dt:0;if(this.rang>0)this.rang-=dt;if((this.t-=dt)>0)return;this.t=.1;const{x,y,z}=p.pos;
  let close=false;
  for(const f of this.all){const dx=f.x-x,dz=f.z-z;if(abs(dx)>16||abs(dz)>16)continue;const d=hypot(dx,dz);if(d>f.r+4)continue;const m=this.full(f);if(!m)continue;
   // the other level of a bridge or an embankment does not count
   if(abs((m.y??ctx.world.ground(f.x,f.z))-y)>6)continue;if(f.id===this.seen)close=true;if(d>f.r)continue;
   if(this.found.has(f.id)){ // stand still in front of an old friend and read its plate again
    if(this.still>1.2&&this.seen!==f.id&&this.left<=0&&!this.queue.length){const[n,of]=this.tally(f.quarter);this.seen=f.id;close=true;this.queue.push({f,n,of,name:ctx.man.quarters.find(q=>q.id===f.quarter)?.name||'Zürich'})}continue}
   if(m.need==='bell'?!(this.rang>0):m.need==='stop'?this.still<.7:false){if(!this.told.has(f.id)){this.told.add(f.id);ctx.say(f.hint,5000)}continue}
   this.collect(f);close=true}
  if(!close&&this.left<=0)this.seen=null;
  for(const l of ctx.man.landmarks)if(!this.visited.has(l.id)&&hypot(l.x-x,l.z-z)<min(110,max(55,(l.radius||900)*.07))){this.visited.add(l.id);ctx.store.set('visited',[...this.visited]);ctx.emit('visit',l)}},
 // ---- the book, a page of the menu
 book(){const{ctx}=this,d=el('div','book'),L=this.all,{x,z}=ctx.player.pos,n=L.filter(f=>this.found.has(f.id)).length;
  const s=el('div','sum');s.append(el('b',null,String(n)),`of ${L.length} finds`);d.append(s,el('p',null,n?'Every scene you have not found yet left a hint. The quarters closest to you come first.':'Small scenes are hidden all over town. Ride up to one and it is yours. Each has left a hint; the quarters closest to you come first.'));
  const Q=ctx.man.quarters.filter(q=>L.some(f=>f.quarter===q.id)).sort((a,b)=>hypot(a.x-x,a.z-z)-hypot(b.x-x,b.z-z));
  Q.forEach((q,i)=>{const[a,b]=this.tally(q.id),D=el('details'),S=el('summary'),U=el('ul');D.open=!i;S.append(postmark(q.name,a,b),el('div',null,q.name),el('span',null,`${a} of ${b}`));
   const F=L.filter(f=>f.quarter===q.id);for(const f of[...F.filter(f=>this.found.has(f.id)),...F.filter(f=>!this.found.has(f.id))]){const got=this.found.has(f.id),li=el('li',got?null:'not');if(got)li.append(el('b',null,f.title),f.caption);else li.textContent=f.hint;U.append(li)}D.append(S,U);d.append(D)});
  const M=ctx.man.landmarks.filter(l=>l.name);if(M.length){const v=M.filter(l=>this.visited.has(l.id)).length,h=el('h4',null,'Landmarks visited'),U=el('ul','sights');h.append(el('span',null,`${v} of ${M.length}`));for(const l of[...M].sort((a,b)=>this.visited.has(b.id)-this.visited.has(a.id)||a.name.localeCompare(b.name,'de')))U.append(el('li',this.visited.has(l.id)?'yes':null,l.name));d.append(h,U)}
  const k=ctx.store.get('docks',null),c=typeof k==='number'?k:Array.isArray(k)?k.length:k?Object.keys(k).length:0;if(c){const h=el('h4',null,'Bike docks used');h.append(el('span',null,String(c)));d.append(h)}
  return d}
};
