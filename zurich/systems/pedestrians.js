// People on the pavements, squares and zebras around the rider. Knows where one can walk from the streets of the loaded tiles.
import {Crowd,ROLE,SIZE} from '../models/pedestrians.js';
const {hypot,min,max,abs,sin,cos,PI,atan2,floor,sign}=Math,TAU=PI*2,clamp=(v,a,b)=>max(a,min(b,v)),R=Math.random,pick=a=>a[R()*a.length|0],turn=(a,b)=>{let d=(b-a)%TAU;if(d>PI)d-=TAU;if(d<-PI)d+=TAU;return d};
const REACH=105,SPREAD={9:3,11:1.6,12:.35,13:.5,2:1.5,3:1.5,4:1.2,5:1.1,6:1,7:1,8:.25};
// Sechseläutenplatz has no streets on it; people cross it along these lines
const PLAZA=[[605,765,690,895],[600,850,700,790],[640,755,650,910],[615,905,705,840]].map(p=>({c:9,w:16,name:'Sechseläutenplatz',f:0,p}));
export default{id:'pedestrians',order:40,
 async init(ctx){this.ctx=ctx;this.L=[];this.big=[];this.net=null;this.last={x:0,z:0};this.pv={x:0,z:0,v:0};this.bell=0;this.dirty=true;this.n=0;this.season=null;
  ctx.world.onTile(()=>{this.dirty=true});ctx.on('bell',()=>{this.bell=1.6});ctx.on('place',()=>{this.L.length=0;this.net=null;this.full=false});ctx.on('start',()=>this.sweep());
  const box=L=>(L||[]).map(p=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;const o=p[0];for(let i=0;i<o.length;i+=2){a=min(a,o[i]);c=max(c,o[i]);b=min(b,o[i+1]);d=max(d,o[i+1])}return{p,a,b,c,d}});this.water=box(ctx.world.city.water);this.parks=box(ctx.world.city.parks)},
 /** is x,z inside one of these areas (rings in decimetres)? */
 inside(L,x,z){x*=10;z*=10;for(const q of L){if(x<q.a||x>q.c||z<q.b||z>q.d)continue;let o=false;for(const g of q.p)for(let i=0,j=g.length-2;i<g.length;j=i,i+=2)if(g[i+1]>z!==g[j+1]>z&&x<(g[j]-g[i])*(z-g[i+1])/(g[j+1]-g[i+1])+g[i])o=!o;if(o)return true}return false},
 /** where the rider looks: [x,z] */
 front(){const P=this.pv;if(P.v>.8)return[P.dx,P.dz];const y=this.ctx.player.yaw;return[-sin(y),-cos(y)]},
 /** the room in front of the handlebars that stays free when somebody arrives */
 blocks(x,z){const p=this.ctx.player.pos,[dx,dz]=this.front(),a=x-p.x,b=z-p.z,fw=a*dx+b*dz;return hypot(a,b)<3.2||fw>0&&fw<8&&abs(-a*dz+b*dx)<1.5},
 sweep(){const out=new Set();for(const a of this.L)if(this.blocks(a.x,a.z)){out.add(a);for(const b of this.L)if(b.lead&&(b.lead===a||b.lead===a.lead)||a.lead===b||b.circle&&b.circle===a.circle)out.add(b)}for(const a of out)a.gone=1;if(out.size)this.L=this.L.filter(a=>!a.gone)},
 /** people within r metres: [{x,z,vx,vz,child,d}] */
 near(x,z,r){const o=[];for(const a of this.L){const d=hypot(a.x-x,a.z-z);if(d<r)o.push({x:a.x,z:a.z,vx:a.vx,vz:a.vz,child:SIZE[a.v]<.85,crossing:!!a.onRoad,d})}return o},
 // ---- where one can walk
 build(){const{world:w,focus:f}=this.ctx,B=REACH+45,N={S:[],node:new Map(),grid:new Map(),stops:[],trees:new Map(),spots:[],total:0,busy:0};
  const put=(x0,z0,x1,z1,h,t)=>{const m=h+3,o=[x0,z0,x1,z1,h,t];for(let a=floor((min(x0,x1)-m)/10);a<=floor((max(x0,x1)+m)/10);a++)for(let b=floor((min(z0,z1)-m)/10);b<=floor((max(z0,z1)+m)/10);b++){const k=a*65536+b;let l=N.grid.get(k);l||N.grid.set(k,l=[]);l.push(o)}};
  const close=p=>{for(let i=0;i+3<p.length;i+=2)if(max(p[i],p[i+2])>f.x-B&&min(p[i],p[i+2])<f.x+B&&max(p[i+1],p[i+3])>f.z-B&&min(p[i+1],p[i+3])<f.z+B)return true;return false};
  const take=s=>{if(!close(s.p))return;const p=s.p;if(s.c>=2&&s.c<=8||s.c===15)for(let i=0;i+3<p.length;i+=2)put(p[i],p[i+1],p[i+2],p[i+3],s.c===15?1.35:s.w/2,s.c===15?1:s.c===8?2:0);if(!SPREAD[s.c])return;
   let len=0;const q=[];for(let i=0;i+3<p.length;i+=2){const l=hypot(p[i+2]-p[i],p[i+3]-p[i+1]);q.push(l);len+=l}if(len<1)return;
   if(s.wet==null){const m=(p.length>>2)*2,x=(p[m]+p[m-2])/2,z=(p[m+1]+p[m-1])/2;s.wet=!(s.f&1)&&s.c>8&&this.inside(this.water,x,z);s.green=s.c>9&&this.inside(this.parks,x,z)}
   const o={calm:s.wet?.06:s.green?.45:1,green:s.green||s.wet,c:s.c,w:s.w,f:s.f,name:s.name,p,q,len,bhf:s.name==='Bahnhofstrasse'&&s.c<9&&p[0]>40&&p[0]<260};N.S.push(o);for(let i=0;i<p.length;i+=2){const k=Math.round(p[i]*2)+','+Math.round(p[i+1]*2);let l=N.node.get(k);l||N.node.set(k,l=[]);l.push([o,i/2])}};
  let shops=0;for(const t of w.tiles.values()){if(t.state!==1)continue;for(const s of t.streets)take(s);const S=t.shops;for(let i=0;i<S.length;i+=5)if(hypot(S[i+1]-f.x,S[i+3]-f.z)<130)shops++;
   const P=t.pts;for(let i=0;i<P.length;i+=6){const x=P[i+1],z=P[i+3],k=P[i];if(abs(x-f.x)>B||abs(z-f.z)>B)continue;if(k===24||k===11)N.stops.push([x,z,k]);if([0,1,2,3,4,5,6,8,9,13,15,16,17,22,23,25].includes(k)){const g=floor(x/4)*65536+floor(z/4);let l=N.trees.get(g);l||N.trees.set(g,l=[]);l.push(x,z,k===2||k===6?.95:.45)}}}
  if(hypot(f.x-650,f.z-830)<260)PLAZA.forEach(take);
  // spawn weights
  for(const s of N.S){let x=s.p[0],z=s.p[1];s.lively=(s.name&&/^(Bahnhofstrasse|Niederdorfstrasse|Limmatquai|Rennweg|Augustinergasse|Sechsel|Bellevue|Stadelhoferplatz|Münsterhof|Marktgasse|Langstrasse)/.test(s.name)?2.6:1)*(s.f&8?0:1)*s.calm;s.g=s.len*SPREAD[s.c]*s.lively;N.total+=s.g}
  N.busy=clamp(.16+shops/42,.16,1);if(hypot(f.x-620,f.z-760)<190)N.busy=max(N.busy,.85);this.net=N;this.obstacles();this.at={x:f.x,z:f.z};this.dirty=false},
 /** 0 free, 1 carriageway or tram track */
 road(x,z,m=0){const l=this.net.grid.get(floor(x/10)*65536+floor(z/10));if(!l)return 0;for(const s of l){if(s[5]===2)continue;const dx=s[2]-s[0],dz=s[3]-s[1],q=clamp(((x-s[0])*dx+(z-s[1])*dz)/(dx*dx+dz*dz||1),0,1);if(hypot(s[0]+dx*q-x,s[1]+dz*q-z)<s[4]+m)return 1}return 0},
 indoors(x,z){const w=this.ctx.world.wall(x,z,12);return w&&((x-w.x)*w.nx+(z-w.z)*w.nz<.35)},
 pt(s,i,u,off){const p=s.p,l=s.q[i]||1,dx=(p[i*2+2]-p[i*2])/l,dz=(p[i*2+3]-p[i*2+1])/l;return{x:p[i*2]+dx*u-dz*off,z:p[i*2+1]+dz*u+dx*off,dx,dz}},
 /** a sideways place on street s that is not on a road or track; near = position to stay close to */
 /** would one step off a bridge there? */
 edge(s,i,o){const W=this.ctx.world;for(const k of[.12,.5,.88]){const q=this.pt(s,i,s.q[i]*k,o),c=this.pt(s,i,s.q[i]*k,0);if(abs(W.ground(q.x,q.z)-W.ground(c.x,c.z))>1)return true}return false},
 side(s,i,near){const h=s.w/2;let cliff=false,best=null,bd=1e9;for(let n=0;n<8;n++){let o;const g=R()<.5?-1:1;if(s.bhf)o=g*(h+.8+R()*4.6);else if(s.c>=2&&s.c<=6)o=g*(h+.75+R()*1.1);else if(s.c===7||s.c===8)o=g*max(.3,h-.5-R()*.4);else o=(R()*2-1)*max(.1,h-(s.green?.75:.5));const q=this.pt(s,i,s.q[i]*.5,o);if(!(s.f&8)&&s.c!==7&&this.road(q.x,q.z,s.c>8?.1:-.1))continue;if(s.c<9&&this.indoors(q.x,q.z))continue;if(s.c<9&&!s.bhf&&this.edge(s,i,o)){cliff=true;continue}if(!near)return o;const a=this.pt(s,i,0,o),b=this.pt(s,i,s.q[i],o),d=min(hypot(a.x-near.x,a.z-near.z),hypot(b.x-near.x,b.z-near.z));if(d<bd){bd=d;best=o}}return best==null&&cliff?(R()<.5?-1:1)*(h-.25):best},
 /** scenes of the quarters, market huts, the pyre: nobody walks through them */
 taken(x,z,m=.3){for(const b of this.big)if(hypot(x-b[0],z-b[1])<b[2]+m)return true;return false},
 obstacles(){const f=this.ctx.focus,o=[];for(const q of this.ctx.quarters?.finds||[])if(abs(q.x-f.x)<REACH+20&&abs(q.z-f.z)<REACH+20)o.push([q.x,q.z,1.5]);if(hypot(f.x-631,f.z-804)<220)for(const b of this.ctx.registry.active?.get?.('sechselaeutenplatz')?.obj?.userData.S?.blocks||[])o.push([b[0]+631,b[1]+804,b[2]]);for(const k of['kiosks','christmas-market','docks'])for(const b of this.ctx.sys[k]?.blocks||[])if(Array.isArray(b)&&abs(b[0]-f.x)<REACH+20&&abs(b[1]-f.z)<REACH+20)o.push(b);this.big=o},
 // ---- who comes along
 party(){const h=this.ctx.time.hour,win=this.season==='winter',r=R(),kid=h>7&&h<20.5,rain=this.ctx.weather.rain>.2;
  if((h<9.5||h>16.5)&&r<.07||r<.02)return[pick(ROLE.jog)];if(win&&h>13&&h<21&&r<.1)return R()<.5?[15]:[15,16];if(!win&&r<.05&&h<20)return[15,16];
  if(kid&&r<.17)return R()<.4?[9]:R()<.5?[9,10]:pick([[10,11],[6,12],[22,11,12],[10,22,12],[21,11]]);if(r<.25&&h<21)return R()<.6?[13,14]:[pick(ROLE.old)];if(r<.34)return[19,20];
  const work=h>6.5&&h<9.5||h>11.5&&h<13.5||h>16.5&&h<19,pool=work?[0,0,1,1,2,3,5,21,22,23,7,8]:h>20?[3,4,5,7,21,22,23,6]:[0,1,2,3,4,5,6,6,7,8,21,22,23];const a=[pick(pool)];if(R()<.38&&!rain){let b=pick(pool);if(b===a[0])b=pick(pool);a.push(b);if(R()<.25)a.push(pick([3,4,5,21,22,23]))}return a},
 person(v,x,z){return{v,x,z,y:this.ctx.world.ground(x,z),h:R()*TAU,vx:0,vz:0,sp:0,A:0,ph:R()*TAU,talk:0,vary:.02+R()*.97,want:(v===13||v===14?.95:v===17||v===18?2.8:1.2)*(.9+R()*.28),stuck:0}},
 seen(x,z){const c=this.ctx.camera,e=c.matrixWorld.elements,dx=x-e[12],dz=z-e[14],d=hypot(dx,dz)||1;return(-e[8]*dx-e[10]*dz)/d/(hypot(e[8],e[10])||1)>.62},
 ok(x,z,first){const d=hypot(x-this.ctx.focus.x,z-this.ctx.focus.z);if(d>REACH-8)return false;return first?d>3.2&&!this.blocks(x,z):d>70||d>16&&!this.seen(x,z)},
 spawn(first){const N=this.net;if(!N.total)return 0;let g=R()*N.total,s;for(s of N.S)if((g-=s.g)<0)break;let u=R()*s.len,i=0;while(i<s.q.length-1&&u>s.q[i])u-=s.q[i++];const c=this.pt(s,i,u,0);if(!this.ok(c.x,c.z,first)||R()*1.15<hypot(c.x-this.ctx.focus.x,c.z-this.ctx.focus.z)/REACH-.15)return 0;
  const off=this.side(s,i);if(off==null)return 0;const P=this.pt(s,i,u,off);if(this.taken(P.x,P.z)||this.indoors(P.x,P.z)||first&&this.blocks(P.x,P.z))return 0;
  if((s.c===9||s.bhf)&&R()<.2&&s.w>3.4&&!this.road(P.x,P.z,.9))return this.group(P.x,P.z,2+(R()*2.6|0));
  const V=this.party(),d=R()<.5?1:-1,lead=this.person(V[0],P.x,P.z);lead.lane={s,i,u,d,off};lead.mode='walk';lead.h=atan2(P.dx*d,P.dz*d);this.L.push(lead);
  for(let k=1;k<V.length;k++){const a=this.person(V[k],P.x+(R()-.5),P.z+(R()-.5));a.lead=lead;a.mode='follow';a.slot=k;a.h=lead.h;this.L.push(a)}for(let k=0;k<V.length;k++)if(SIZE[V[k]]<.85)lead.want=min(lead.want,1.02);return V.length},
 group(x,z,n){const r=.42+n*.09,a0=R()*TAU,L=[];for(let k=0;k<n;k++){const a=a0+k/n*TAU+(R()-.5)*.35,X=x+sin(a)*r,Z=z+cos(a)*r;if(this.blocks(X,Z)||this.taken(X,Z)||this.indoors(X,Z)||this.road(X,Z,.2))return 0;const p=this.person(pick([0,1,2,3,4,5,7,8,13,14,19,20,21,22,23]),X,Z);p.mode='stand';p.hx=X;p.hz=Z;p.face=a+PI;p.h=p.face;p.k=k;p.circle=L;p.until=25+R()*90;L.push(p)}this.L.push(...L);return n},
 waiters(first){const N=this.net;for(const s of N.stops){s.n??=1+(R()*5*(.35+N.busy)|0);s.a??=[];s.a=s.a.filter(a=>!a.gone&&a.mode==='stop');if(s.a.length>=s.n||!this.ok(s[0],s[1],first))continue;for(let t=0;t<7;t++){const a=R()*TAU,r=1.2+R()*4.2,x=s[0]+sin(a)*r,z=s[1]+cos(a)*r;if(this.blocks(x,z)||this.taken(x,z)||abs(this.ctx.world.ground(x,z)-this.ctx.world.ground(s[0],s[1]))>.8||this.road(x,z,.55)||this.inside(this.water,x,z)||this.inside(this.parks,x,z)||this.indoors(x,z)||this.L.some(b=>abs(b.x-x)<.7&&abs(b.z-z)<.7))continue;const p=this.person(pick([0,1,2,3,4,5,6,7,8,13,14,19,21,22,23]),x,z);p.mode='stop';p.hx=x;p.hz=z;p.until=60+R()*160;p.face=atan2(s[0]-x,s[1]-z)+(R()-.5)*1.4;if(r<2)p.face=R()*TAU;p.h=p.face;s.a.push(p);this.L.push(p);return 1}}return 0},
 // ---- walking
 next(a,I){const N=this.net,l=a.lane,p=l.s.p,at=N.node.get(Math.round(p[I*2]*2)+','+Math.round(p[I*2+1]*2))||[],end=I===0&&l.d<0||I===l.s.q.length&&l.d>0;const D={x:sin(a.h),z:cos(a.h)};
  const go=[];if(end||R()<.22)for(const[s,k]of at){if(s===l.s)continue;for(const d of[1,-1]){const i=d>0?k:k-1;if(i<0||i>=s.q.length)continue;const q=this.pt(s,i,0,0),c=(q.dx*D.x+q.dz*D.z)*d;if(c<-.75)continue;go.push([s,i,d,(SPREAD[s.c]||.1)*s.lively**.5*s.calm*(1.2+c)+(s.f&8?2.2:0)])}}
  if(!go.length&&!end){l.i+=l.d;l.u=l.d>0?0:l.s.q[l.i];if(l.s.c<9&&!l.s.bhf){const q=this.pt(l.s,l.i,l.s.q[l.i]*.5,l.off);if(this.road(q.x,q.z,-.3)){const o=this.side(l.s,l.i,a);if(o!=null)l.off=o}}return}
  for(let t=0;t<3&&go.length;t++){let g=R()*go.reduce((n,e)=>n+e[3],0),e;for(e of go)if((g-=e[3])<0)break;const off=this.side(e[0],e[1],a);if(off==null){go.splice(go.indexOf(e),1);continue}a.lane={s:e[0],i:e[1],d:e[2],u:e[2]>0?0:e[0].q[e[1]],off};if(e[0].f&8){a.pause=.5+R()*1.6;a.zebra=30}return}
  l.d=-l.d;l.u=l.d>0?0:l.s.q[l.i]},
 step(a,dt){const c=this.ctx,P=this.pv;let tx=0,tz=0,sp=0,face=null;
  if(a.mode==='walk'){const l=a.lane,L=l.s.q[l.i],q=this.pt(l.s,l.i,0,0),al=((a.x-q.x)*q.dx+(a.z-q.z)*q.dz);l.u=l.d>0?max(l.u,min(L,al)):min(l.u,max(0,al));
   let u=l.u+l.d*1.5;const over=l.d>0?u-L:-u;if(over>=0&&(l.d>0?al>L-1.1:al<1.1||L<1.2)||L<.4){this.next(a,l.d>0?l.i+1:l.i);u=a.lane.u+a.lane.d*1.2}const m=a.lane,t=this.pt(m.s,m.i,clamp(u,-.3,m.s.q[m.i]+.3),m.off);tx=t.x-a.x;tz=t.z-a.z;sp=a.want;
   if(a.pause>0){a.pause-=dt;sp=0;face=atan2(tx,tz);if(a.zebra>0&&a.pause<=0){a.zebra-=.7;const g=c.sys['traffic-lights']?.walk?.(a.x,a.z);if(g&&g!=='green')a.pause=.5+R()*.4;else a.zebra=0} // red for walkers: wait at the kerb, at most about 30 s
if(a.pause<=0&&P.v>1.5&&hypot(P.x-a.x,P.z-a.z)<16&&!this.bell)a.pause=.4}
   a.onRoad=!!(m.s.f&8)}
  else if(a.mode==='follow'){const b=a.lead;if(b.gone){a.mode='walk';if(!b.lane){a.gone=1;return}a.lane={...b.lane}}else{if(a.file>0)a.file-=dt;const k=a.slot,narrow=a.file>0||b.lane.s.c>9&&b.lane.s.w<2.4||b.lane.s.c>1&&b.lane.s.c<7&&!b.lane.s.bhf,s=sin(b.h),e=cos(b.h),X=narrow&&k>1?0:(k===1?.68:-.68),Z=narrow?-.15-(k>1?.8:0):k*.06;const lx=b.x+e*X*-1+s*(Z+.5),lz=b.z+s*X+e*(Z+.5);tx=lx-a.x;tz=lz-a.z;const d=tx*s+tz*e-.5;sp=clamp(b.sp+d*1.1,0,b.want*1.5);if(b.sp<.1&&hypot(tx,tz)<.75){sp=0;face=b.h}a.onRoad=b.onRoad}}
  else{a.until-=dt;tx=a.hx-a.x;tz=a.hz-a.z;const d=hypot(tx,tz);sp=d>.15?min(1,d*1.5):0;face=a.face;
   if(a.mode==='stand'){const g=a.circle,who=floor((c.time.elapsed+g[0].vary*50)/3.4)%g.length;a.talk+=((who===a.k?1:0)-a.talk)*min(1,dt*3)}
   if(a.until<0){a.talk=0;const s=this.nearest(a);if(s){a.lane=s;a.mode='walk'}else a.until=30}}
  let d=hypot(tx,tz)||1,vx=tx/d*sp,vz=tz/d*sp;
  // keep a little distance to others, trees and lamps
  for(const b of this.cell(a)){if(b===a)continue;const ex=a.x-b.x,ez=a.z-b.z,e=hypot(ex,ez);if(e>1.15||e<1e-3)continue;const pal=b.lead===a||a.lead===b||a.lead&&a.lead===b.lead||a.circle&&a.circle===b.circle,r=pal?.5:.95;if(e<r){const k=(r-e)*(pal?1.2:2.2);vx+=ex/e*k;vz+=ez/e*k;if(!pal&&a.sp>.3){vx+=-ez/e*-.5*k*2;vz+=ex/e*-.5*k*2}}}
  for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const l=this.net.trees.get((floor(a.x/4)+i)*65536+floor(a.z/4)+j);if(l)for(let n=0;n<l.length;n+=3){const ex=a.x-l[n],ez=a.z-l[n+1],e=hypot(ex,ez)||.01,r=l[n+2]+.35;if(e<r){const k=(r-e)*5,sd=sign(ex*tz-ez*tx)||1;vx+=ex/e*k+(sp?tz/d*sd*k*.7:0);vz+=ez/e*k-(sp?tx/d*sd*k*.7:0)}}}
  for(const b of this.big){const ex=a.x-b[0],ez=a.z-b[1],e=hypot(ex,ez)||.01,q=b[2]+.3;if(e>q+.9)continue;const nx=ex/e,nz=ez/e,inw=-(vx*nx+vz*nz);if(inw>0){const sd=a.round||(a.round=sign(-nz*vx+nx*vz)||1);vx+=nx*inw-nz*sd*max(inw,sp*.8);vz+=nz*inw+nx*sd*max(inw,sp*.8)}else a.round=0;if(e<q){vx+=nx*(q-e)*3;vz+=nz*(q-e)*3}}
  // the bike
  const rx=a.x-P.x,rz=a.z-P.z,pd=hypot(rx,rz);let hurry=0;if(pd<22&&c.mode==='ride'&&!c.cfg.cam){const fw=rx*P.dx+rz*P.dz,la=-rx*P.dz+rz*P.dx,T=this.bell>0?2.6:1.7;if(P.v>.8&&fw>-.4&&fw<P.v*T+1.2&&abs(la)<1.35){const s=a.dodge||(a.dodge=sign(la)||1),k=(1.5-abs(la))*(fw<P.v*.9?2.6:1.5);vx+=-P.dz*s*k;vz+=P.dx*s*k;hurry=1}else if(P.v<=.8&&pd<5){const[X,Z]=this.front(),f0=rx*X+rz*Z,l0=-rx*Z+rz*X;if(f0>-.3&&f0<4&&abs(l0)<1.25){const s=a.dodge||(a.dodge=sign(l0)||1),k=(1.5-abs(l0))*1.5;vx+=-Z*s*k;vz+=X*s*k;for(const b of a.circle||(a.hx!=null&&a.mode!=='walk'?[a]:[])){b.hx-=Z*s*k*dt;b.hz+=X*s*k*dt}if(a.mode!=='stand'&&a.mode!=='stop')hurry=f0<2.2?1:0}else a.dodge=0}else a.dodge=0;if(pd<.62){a.x+=rx/(pd||1)*(.62-pd);a.z+=rz/(pd||1)*(.62-pd)}}
  const f=min(1,dt*(hurry?9:5));a.vx+=(vx-a.vx)*f;a.vz+=(vz-a.vz)*f;let v=hypot(a.vx,a.vz);const lim=hurry?2.9:a.want*1.5;if(v>lim){a.vx*=lim/v;a.vz*=lim/v;v=lim}if(v<.06&&!sp)v=a.vx=a.vz=0;
  const ox=a.x,oz=a.z;a.x+=a.vx*dt;a.z+=a.vz*dt;if((a.tick=(a.tick||0)+1)%3===0||pd<15){const q={x:a.x,z:a.z};if(c.world.collide(q,.3)){a.x=q.x;a.z=q.z}}
  const mv=hypot(a.x-ox,a.z-oz);a.sp+=((dt?mv/dt:0)-a.sp)*min(1,dt*8);const go=face!=null&&v<.35?face:v>.12?atan2(a.vx,a.vz):a.h;a.h+=clamp(turn(a.h,go),-dt*5,dt*5);
  const run=a.v===17||a.v===18,S=SIZE[a.v],A=a.sp<.08?0:run&&a.sp>1.9?1.7:clamp(.35+a.sp*.55,0,1.25);a.A+=(A-a.A)*min(1,dt*7);if(mv)a.ph+=mv*TAU/(1.62*S*(a.A>1.4?1.45:max(.45,a.A)));
  if(sp>.4&&a.sp<.15&&!a.pause){a.stuck+=dt;if(a.stuck>2.5){a.stuck=0;if(a.mode==='walk'){a.lane.d*=-1;const o=this.side(a.lane.s,a.lane.i,a);if(o!=null)a.lane.off=o;if((a.fails=(a.fails||0)+1)>2&&!this.seen(a.x,a.z))a.gone=1}}}else a.stuck=max(0,a.stuck-dt);
  if(pd<45||a.tick%4===0||!a.y){const on=(a.lane||a.lead?.lane)?.s.f&1,y=c.world.ground(a.x,a.z,on?1e9:a.y||1e9);if(a.y&&a.y-y>1.1&&a.okx!=null){a.x=a.okx;a.z=a.okz;a.vx=a.vz=0;if(a.mode==='walk')a.lane.off*=.8;else a.file=20;a.stuck=0}else{a.y=y;a.okx=a.x;a.okz=a.z}}},
 nearest(a){let b=null,bd=9;for(const s of this.net.S){if(s.f&8)continue;for(let i=0;i<s.q.length;i++){const q=this.pt(s,i,0,0),u=clamp((a.x-q.x)*q.dx+(a.z-q.z)*q.dz,0,s.q[i]),d=hypot(q.x+q.dx*u-a.x,q.z+q.dz*u-a.z);if(d<bd){bd=d;b={s,i,u,d:R()<.5?1:-1}}}}if(!b)return null;b.off=this.side(b.s,b.i,a);return b.off==null?null:b},
 cell(a){const o=[];const i=floor(a.x/2),j=floor(a.z/2);for(let u=-1;u<2;u++)for(let v=-1;v<2;v++){const l=this.G.get((i+u)*65536+j+v);if(l)o.push(...l)}return o},
 update(dt,ctx){const t=ctx.time,f=ctx.focus;if(this.season!==t.season){this.crowd?.dispose();this.season=t.season;this.crowd=new Crowd(ctx.scene,t.season,28)}
  if(this.bell>0)this.bell-=dt;const pl=ctx.player.pos,P=this.pv;if(dt>0){const dx=pl.x-P.x,dz=pl.z-P.z,v=hypot(dx,dz)/dt;if(v<30&&v>.2){P.dx=dx/v/dt;P.dz=dz/v/dt}P.v=v<30?v:0;P.x=pl.x;P.z=pl.z}P.dx??=0;P.dz??=1;
  const far=this.at&&hypot(f.x-this.at.x,f.z-this.at.z);this.wait=(this.wait||0)-dt;if((this.look=(this.look||0)-dt)<0&&this.net){this.look=2;this.obstacles()}if((!this.net||far>38||this.dirty&&this.wait<0)){this.build();this.wait=.8;if(far>400)this.L.length=0}
  const N=this.net,h=t.hour,day=h<5?.05:h<7?.05+(h-5)*.2:h<20?1:h<23?1-(h-20)*.2:.4-(h-23)*.3,want=Math.round(160*ctx.quality.life*N.busy*day*(1-.45*(ctx.weather.rain||0)));
  const quick=ctx.cfg.shot||!ctx.started||this.L.length<want*.3;this.full=this.full&&far<400;const first=!this.full;if(first&&this.L.length>=want&&want)this.full=true;if(!ctx.started&&!ctx.cfg.cam)this.sweep();
  for(let k=0;k<(quick?14:2)&&this.L.length<want;k++)if(!(this.L.filter(a=>a.mode==='stop').length<want*.28&&R()<.4&&this.waiters(first)))this.spawn(first);
  const G=this.G=new Map();for(const a of this.L){const k=floor(a.x/2)*65536+floor(a.z/2);let l=G.get(k);l||G.set(k,l=[]);l.push(a)}
  if(dt>0)for(const a of this.L)this.step(a,min(dt,.05));
  const C=this.crowd;C.begin();const over=this.L.length-want;let drop=over>12?over:0;this.L=this.L.filter(a=>{const d=hypot(a.x-f.x,a.z-f.z);if(a.gone||d>REACH+15||drop>0&&d>30&&!this.seen(a.x,a.z)&&drop--){a.gone=1;return false}C.add(a.v,a.x,a.y,a.z,a.h+PI,a.ph,a.A,a.talk,0,a.vary);return true});C.end()}};
