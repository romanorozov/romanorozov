// The signals of Zurich's junctions, working: red, red and yellow, green, yellow. Trams get their way, as they do here.
// For other modules (ctx.sys['traffic-lights']):
//   state(node,edge) → 'green'|'yellow'|'red' for the street you arrive on, undefined where there is no signal
//   back(node,edge)  → metres from the end of the lane back to the stop line, before the zebra
//   walk(x,z)        → 'green'|'yellow'|'red' for walkers at the zebra nearest to x,z (within 14 m), undefined where they have no light
import {J,Z} from './traffic-lights-data.js';
const {hypot,sin,cos,abs,PI}=Math,NEAR=330,hash=n=>{const s=sin(n*91.7+3.1)*43758.5453;return s-Math.floor(s)};
const YEL=3,CLEAR=2,RY=1.1,WALKOFF=7,BIKE=1.6; // seconds; walkers lose their green early, bicycles start first
const SAY=['Hoppla, das isch rot gsi! Rot gilt au fürs Velo: das choscht 60 Franke.','Rot! D Tante am Trottoir hät de Chopf gschüttlet.','Das isch rot gsi. Z Züri wartet mer – und lueget derwile is Schaufenschter.','He, rot! S nächscht Mal es Päuseli mache, gäll.'];
const COL={red:[1,0,0],ry:[1,1,0],yellow:[0,1,0],green:[0,0,1]};
export default {id:'traffic-lights',order:29,
init(ctx){this.ctx=ctx;this.J=J;this.by=new Map();this.live=[];this.fl={};this.t=0;this.fx=1e9;this.fz=1e9;this.dirty=true;this.sayAt=-1e9;this.said=0;this.clock=0;
 J.forEach((g,i)=>{g.i=i;g.two=g.m.some(m=>m[3]===1);g.ph=hash(i)>.5?1:0;g.len=[13+hash(i+.3)*6,8+hash(i+.6)*4];g.t=hash(i+.9)*12;g.on=true;g.near=0;for(const a of g.a)this.by.set(a[0]+'_'+a[1],{g,ph:a[2],back:a[3]})});
 ctx.world.onTile(()=>{this.dirty=true});ctx.on('place',()=>{this.dirty=true;this.pend=null});
 this.ready=Promise.all(Object.entries({signal_pole:3,signal_head:4,signal_push:1,crossing_sign:2,signal_lit:10}).flatMap(([n,k])=>Array.from({length:k},async(_,v)=>{const f=await ctx.registry.fleet(n,v,64,{far:n==='signal_lit'?330:n==='signal_push'?70:260,shadow:n!=='signal_lit'});if(f)this.fl[n+v]=f}))).then(()=>{this.ok=true;this.dirty=true})},
// ---- the clockwork: one phase is green at a time ---------------------------------------------------------------------
/** what phase p of junction g shows: red, ry, green or yellow */
show(g,p){if(p<0)return'green';if(g.ph!==p)return'red';const t=g.t-RY;return t<0?'ry':!g.end||g.t<g.end?'green':g.t<g.end+YEL?'yellow':'red'},
/** walkers cross the street of phase p while the other phase drives */
foot(g,p){if(g.ph===p)return'red';if(g.t<RY+.8)return'red';const left=(g.end||RY+g.len[g.ph])-g.t;return!g.end&&left>WALKOFF-YEL?'green':left+YEL>0?'yellow':'red'},
bike(g,p){return g.ph!==p&&g.end&&g.t>g.end+YEL+CLEAR-(BIKE-RY)?'ry':g.ph===p&&g.t<RY&&g.t>RY-.8?'green':this.show(g,p)},
step(g,dt){g.t+=dt;const want=g.tram;if(!g.end){const full=RY+g.len[g.ph];if(want===g.ph&&g.t>full-WALKOFF&&g.hold<25){g.hold+=dt;g.t=Math.min(g.t,Math.max(full-WALKOFF,g.t-dt))}else if(want>=0&&want!==g.ph&&g.t>RY+4||g.t>=full)g.end=g.t}
 else if(g.t>=g.end+YEL+CLEAR){g.ph=1-g.ph;g.t=0;g.end=0;g.hold=0}},
state(node,edge){const q=this.by.get(node+'_'+edge);if(!q)return;const s=this.show(q.g,q.ph);return s==='ry'?'red':s},
back(node,edge){return this.by.get(node+'_'+edge)?.back||0},
walk(x,z){let b,bd=14;for(const g of this.live)for(const p of g.p){const d=hypot(p[0]-x,p[1]-z);if(d<bd){bd=d;b=this.foot(g,p[3])}}return b},
/** a tram on its way asks for green in its direction */
ask(){const T=this.ctx.sys['traffic-brain']?.trams||[];for(const g of this.live){g.tram=-1;for(const v of T){const X=g.x-v.x,Z=g.z-v.z,d=hypot(X,Z);if(d>62||v.dwell>2)continue;const f=X*v.dx+Z*v.dz;if(f<-v.length*.8||f>0&&f<d*.8&&d>18)continue;let best=0,ph=-1;for(const s of g.s){const k=abs(s[2]*v.dx+s[3]*v.dz);if(k>best){best=k;ph=s[6]}}if(ph>=0){g.tram=ph;break}}}},
// ---- putting them up -------------------------------------------------------------------------------------------------
place(){const ctx=this.ctx,w=ctx.world,f=ctx.focus,skip=ctx.scatter?.skip||[];this.fx=f.x;this.fz=f.z;this.dirty=false;const put={},add=(k,...a)=>(put[k]??=[]).push(a),lamps=this.lamps=[];
 const ok=(x,z)=>w.tiles.get(Math.floor(x/250)+'_'+Math.floor(z/250))?.state===1&&!skip.some(s=>hypot(s.x-x,s.z-z)<s.r);
 const head=(k,x,y,z,ry,lx,lz)=>{const X=x+cos(ry)*lx+sin(ry)*lz,Z=z-sin(ry)*lx+cos(ry)*lz;add('signal_head'+k,X,y,Z,ry);return[X,y,Z,ry]};
 const lamp=(P,g,ph,kind,dz,gap)=>lamps.push({x:P[0]+sin(P[3])*dz,y:P[1],z:P[2]+cos(P[3])*dz,ry:P[3],g,ph,kind,gap});
 this.live=J.filter(g=>hypot(g.x-f.x,g.z-f.z)<NEAR);
 for(const g of this.live){const Y=new Map();for(const[x,z,ry,ph,arm,fl]of g.m){if(!ok(x,z))continue;const y=w.ground(x,z),r=arm?.07:.05;Y.set(x+'_'+z,y);add('signal_pole'+arm,x,y,z,ry);lamp(head(0,x,y+2.42,z,ry,0,r-.02),g,ph,0,.215,.3);if(arm)lamp(head(0,x,y+4.92,z,ry,arm===1?-2.9:-4.5,0),g,ph,0,.215,.3);
   if(fl&1)lamp(head(1,x,y+1.52,z,ry,0,r),g,ph,1,.1535,.15);if(fl&2)head(3,x,y+(fl&1?1.3:1.75),z,ry,0,r-.02)}
  for(const[x,z,ry,ph,own]of g.p){if(!ok(x,z))continue;const y=Y.get(x+'_'+z)??w.ground(x,z);if(own)add('signal_pole0',x,y,z,ry);lamp(head(2,x,y+(own?2.3:2.22),z,ry,0,own?.03:.07),g,ph,2,.2045,.22);const q=ry+PI;add('signal_push0',x+(own?0:sin(q)*.035),y+.98,z+(own?0:cos(q)*.035),q)}}
 this.flash=[];for(const[x,z,ry,fl]of Z){if(hypot(x-f.x,z-f.z)>240||!ok(x,z))continue;const y=w.ground(x,z);add('crossing_sign'+fl,x,y,z,ry);if(fl)this.flash.push([x+sin(ry)*.14,y+3.08,z+cos(ry)*.14,ry])}
 for(const k in this.fl){if(k.startsWith('signal_lit'))continue;const F=this.fl[k],L=put[k]||[];if(L.length>F.max)F.alloc(Math.ceil(L.length*1.3));L.forEach((a,i)=>F.set(i,...a));F.commit(L.length)}
 this.key=''},
/** light the lamps; only when something has changed */
shine(){let key='';for(const g of this.live)key+=this.show(g,0)[1]+this.show(g,1)[1]+this.foot(g,0)[0]+this.foot(g,1)[0]+this.bike(g,0)[1]+this.bike(g,1)[1];const bl=this.clock%1<.5;key+=bl;if(key===this.key)return;this.key=key;
 const P=Array.from({length:10},()=>[]);for(const l of this.lamps){const s=COL[l.kind===2?this.foot(l.g,l.ph):l.kind?this.bike(l.g,l.ph):this.show(l.g,l.ph)];for(let i=0;i<3;i++)if(s[i])P[l.kind*3+i].push([l.x,l.y+(2-i)*l.gap,l.z,l.ry])}
 if(bl)P[9]=this.flash;P.forEach((L,v)=>{const F=this.fl['signal_lit'+v];if(!F)return;if(L.length>F.max)F.alloc(Math.ceil(L.length*1.4)+8);L.forEach((a,i)=>F.set(i,...a));F.commit(L.length)})},
// ---- the rider -------------------------------------------------------------------------------------------------------
rider(){const ctx=this.ctx,P=ctx.player;if(ctx.cfg.cam||!P||ctx.mode!=='ride')return;const p=P.pos,d=P.dir;
 if(this.pend&&this.clock>this.pend.t){const q=this.pend;this.pend=null;const right=-q.hz*d.x+q.hx*d.z>.6;if(!(q.ror&&right)&&this.clock-this.sayAt>75){this.sayAt=this.clock;ctx.say(SAY[this.said++%SAY.length],4500)}}
 const o=this.last;this.last={x:p.x,z:p.z};if(!o||hypot(p.x-o.x,p.z-o.z)>4||P.v<1.2)return;
 for(const g of this.live){if(abs(g.x-p.x)>60||abs(g.z-p.z)>60)continue;for(const[x,z,hx,hz,a,b,ph,ror]of g.s){const f0=(o.x-x)*hx+(o.z-z)*hz,f1=(p.x-x)*hx+(p.z-z)*hz;if(f0>=0||f1<0||d.x*hx+d.z*hz<.6)continue;const r=-(p.x-x)*hz+(p.z-z)*hx;if(r>a-.5&&r<b+.5&&this.show(g,ph)==='red'&&this.bike(g,ph)==='red')this.pend={t:this.clock+2.6,hx,hz,ror}}}},
update(dt,ctx){if(!this.ok)return;const f=ctx.focus;this.wait=(this.wait||0)-dt;if(hypot(f.x-this.fx,f.z-this.fz)>50||this.dirty&&this.wait<=0){this.wait=.6;this.place()}
 if(dt>0&&ctx.mode!=='photo'&&ctx.mode!=='menu'){this.clock+=dt;this.t-=dt;if(this.t<=0){this.t=.3;this.ask()}for(const g of this.live)this.step(g,dt);this.rider()}this.shine()}
};
