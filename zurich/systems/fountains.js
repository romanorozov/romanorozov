// Ride up to a fountain, press E: drink and fill the bottle. Also keeps the bicycle out of the basins.
const RAD={fountain:[1.9,1.5,1.35,1.5,1.25,1.2,1.85,1.2],drinking_water:[.45,.55,.6,.35,.8,.45]};
const ST={x:462.9,z:61.1,r:3,st:1};
const LINES=['Ahh, früsch und chalt! Bottle full.','Drinkable, like nearly every fountain in Zurich. Bottle full.','Zurich has around 1,280 fountains. This one is yours for a minute.','About 320 fountains in the city run on spring water with its own pipes. Bottle full.','Cold enough to hurt your teeth. Bottle full.','Merci, Brunne! Bottle full.'];
const STL='Stüssibrunnen: many take the banner-bearer for mayor Rudolf Stüssi, killed in 1443. Nobody has proved it. Bottle full.';
export default{id:'fountains',order:60,
init(ctx){this.ctx=ctx;this.tiles=new Map();this.near=null;this.t=0;this.fill=0;this.level=ctx.store?.get?.('bottle')??.4;this.n=0;
 ctx.world.onTile((e,t)=>{const k=t.i+'_'+t.j;if(e!=='add')return this.tiles.delete(k);const L=[],q=t.pts||[];for(let i=0;i<q.length;i+=6){const n=q[i]===5?'drinking_water':q[i]===6?'fountain':0;if(!n)continue;const x=q[i+1],z=q[i+3],h=Math.abs(Math.sin(x*12.9898+z*78.233)*43758.5453)%1,R=RAD[n];L.push({x,z,r:R[h*R.length|0]})}this.tiles.set(k,L)});
 const s=document.createElement('style');s.textContent=`#fountain{position:absolute;left:50%;bottom:21%;transform:translate(-50%,8px);opacity:0;transition:opacity .25s,transform .25s;pointer-events:none;display:flex;gap:10px;align-items:center;padding:8px 14px 8px 10px;border:0;border-radius:10px;background:rgba(16,30,36,.82);color:#fff;font:500 15px/1.2 system-ui,sans-serif;cursor:pointer}#fountain.on{opacity:1;transform:translate(-50%,0);pointer-events:auto}#fountain kbd{font:600 13px system-ui,sans-serif;padding:3px 8px;border-radius:5px;background:#fff;color:#14323c}#fountain i{position:relative;width:11px;height:26px;border:1.5px solid #fff;border-radius:3px 3px 4px 4px;overflow:hidden}#fountain i b{position:absolute;left:0;right:0;bottom:0;background:#69c3e6}`;document.head.append(s);
 const b=this.el=document.createElement('button');b.id='fountain';b.type='button';b.tabIndex=-1;b.innerHTML='<i><b></b></i><span>Drink and fill the bottle</span><kbd>E</kbd>';b.onclick=()=>{this.drink();b.blur()};ctx.ui.append(b);this.bar=b.querySelector('b');
 ctx.on('key',k=>{if(k==='KeyE'&&ctx.mode==='ride')this.drink()})},
drink(){const f=this.near;if(!f||this.fill>0)return;this.fill=1.6;this.ctx.emit('drink',{x:f.x,z:f.z});this.ctx.say(f.st?STL:LINES[this.n++%LINES.length],f.st?6000:4000)},
update(dt,ctx){const p=ctx.player?.pos;if(!p)return;const T=250,i=Math.floor(p.x/T),j=Math.floor(p.z/T);let best=null,bd=2.6;
 const see=f=>{const dx=p.x-f.x,dz=p.z-f.z,d=Math.hypot(dx,dz),e=d-f.r;if(e<bd){bd=e;best=f}const m=f.r+.35;if(d<m&&ctx.mode==='ride'){const k=m/(d||.01);p.x=f.x+(d?dx:.01)*k;p.z=f.z+dz*k}};
 for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(const f of this.tiles.get((i+a)+'_'+(j+b))||[])if(!ctx.scatter?.skip?.some(s=>Math.hypot(s.x-f.x,s.z-f.z)<s.r))see(f);see(ST);
 if(this.lx!=null){const m=Math.hypot(p.x-this.lx,p.z-this.lz);if(m<20)this.level=Math.max(.05,this.level-m/5000)}this.lx=p.x;this.lz=p.z;
 if(this.fill>0){this.fill-=dt;this.level=Math.min(1,this.level+dt*.8);if(this.fill<=0){this.level=1;ctx.store?.set?.('bottle',1)}}
 this.near=ctx.mode==='ride'?best:null;const on=!!this.near&&!ctx.cfg?.cam;if(on!==this.on){this.on=on;this.el.classList.toggle('on',on)}if(on)this.bar.style.height=Math.round(this.level*100)+'%'}};
