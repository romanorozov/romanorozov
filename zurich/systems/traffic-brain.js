// Everything that drives by itself: cars, vans and buses on the street graph, trams and trains on their rails, parked cars in blue bays.
// For other modules (ctx.sys['traffic-brain']):
//   vehicles [{kind:'car'|'taxi'|'van'|'truck'|'bus'|'tram'|'train', name, variant, x,y,z, dx,dz (direction), v (m/s), length, w, stopped, dwell, poses:[{x,y,z,ry,len}]}]
//   trams    the trams among them · parked [{name,variant,x,y,z,ry}] · near(x,z,r) → everything within r, nearest first ({..., d, parked})
// Uses, when present: ctx.sys['traffic-lights'].state(node,edge) → 'green'|'yellow'|'red' (edge = the street you arrive on, node = the junction).
// Events: 'tram-bell' {x,z} · 'horn' {x,z} · 'bump' (speed) when the rider touches a vehicle · 'tram-stop' {x,z,v:vehicle}
// Tracks: the map draws each tram track in its direction of travel (93 % have the opposite track on the left), so trams follow it.
const {abs,min,max,sin,cos,hypot,atan2,sqrt,PI}=Math,clamp=(v,a,b)=>max(a,min(b,v));
const KMH=[22,16,13.4,13.2,12.4,8.2,7.6,4.4],PER=[45,45,48,62,95,150,420,900]; // speed by street class; metres of street per vehicle
const H=1.5; // spacing of the points each vehicle looks at along its way
const KIND={car:{w:1.84,a:1.9,b:2.5},taxi:{w:1.84,a:1.9,b:2.5},van:{w:2.05,a:1.5,b:2.3},truck:{w:2.4,a:1.1,b:2},bus:{w:2.55,a:1.1,b:1.5},tram:{w:2.4,a:1.1,b:1.3},train:{w:2.85,a:.5,b:.8}};
const LEN={car:4.4,taxi:4.7,van:5.6,truck:8.2,bus:12,tram:9,train:24};
const PAINT=['#e9eaea','#e9eaea','#15171a','#15171a','#8b9196','#8b9196','#54595e','#54595e','#2b3f63','#7d1f22','#3f5148','#b9ada0'];
const old=(x,z)=>((x-60)/430)**2+((z+150)/800)**2<1;
const hash=n=>{const s=sin(n*127.1+11.7)*43758.5453;return s-Math.floor(s)};

export default {
id:'traffic-brain',order:30,vehicles:[],trams:[],parked:[],
init(ctx){
 this.ctx=ctx;this.R=ctx.kit.rng(8001);this.serial=1;this.fleets=new Map();this.dims=new Map();this.lanes=new Map();this.stops=new Map();this.clock=0;this.tickT=0;this.refill=true;this.fx=1e9;this.fz=1e9;this.stat={removedStuck:0};
 this.sets={};for(const m of ctx.man.models)for(const[k,s]of Object.entries(m.sets||{}))this.sets[k]=s;
 this.graph();this.railGraph();
 ctx.world.onTile((e,t)=>{const k=t.i+'_'+t.j;if(e!=='add'){this.stops.delete(k);return}const L=[],P=t.pts;for(let i=0;i<P.length;i+=6)if(P[i]===11||P[i]===24)L.push({x:P[i+1],z:P[i+3],k:P[i]});this.stops.set(k,L);this.dirty=true});
 ctx.on('place',()=>{this.refill=true;this.clock2=0});
},
// ---- the streets -----------------------------------------------------------------------------------------------------
graph(){const c=this.ctx.world.city,E=c.edges,N=c.nodes.length,deg=this.deg=new Uint8Array(N),rad=this.rad=new Float32Array(N),outs=this.outs=Array.from({length:N},()=>[]);
 this.ok=new Uint8Array(E.length*2);this.grid=new Map();
 E.forEach((e,i)=>{const nm=c.names[e[5]]||'',drive=e[2]<=7&&!/tunnel/i.test(nm)&&(e[4]&2?e[3]>=2.8:e[3]>=4.3);if(e[2]<=8){deg[e[0]]++;deg[e[1]]++}rad[e[0]]=max(rad[e[0]],e[3]);rad[e[1]]=max(rad[e[1]],e[3]);if(!drive||e[0]===e[1])return;
  this.ok[i*2]=1;outs[e[0]].push(i*2);if(!(e[4]&2)){this.ok[i*2+1]=1;outs[e[1]].push(i*2+1)}
  const a=c.nodes[e[0]],b=c.nodes[e[1]],k=Math.floor((a[0]+b[0])/400)+'_'+Math.floor((a[1]+b[1])/400);let L=this.grid.get(k);L||this.grid.set(k,L=[]);L.push(i)});
 // streets that end nowhere are left to the parked cars: nobody drives into them
 const into=Array.from({length:N},()=>[]);for(let d=0;d<this.ok.length;d++)if(this.ok[d])into[this.to(d)].push(d);
 const Q=[];for(let d=0;d<this.ok.length;d++)if(this.ok[d])Q.push(d);
 while(Q.length){const d=Q.pop();if(!this.ok[d])continue;if(outs[this.to(d)].some(o=>this.ok[o]&&(o^1)!==d))continue;this.ok[d]=0;Q.push(...into[this.from(d)].filter(q=>this.ok[q]))}},
to(d){const e=this.ctx.world.city.edges[d>>1];return d&1?e[0]:e[1]},
from(d){const e=this.ctx.world.city.edges[d>>1];return d&1?e[1]:e[0]},
raw(i){const c=this.ctx.world.city,e=c.edges[i],p=[...c.nodes[e[0]],...e[6],...c.nodes[e[1]]],q=[p[0],p[1]];for(let n=2;n<p.length;n+=2)if(hypot(p[n]-q[q.length-2],p[n+1]-q[q.length-1])>.08||n===p.length-2&&q.length<4)q.push(p[n],p[n+1]);return q},
/** which side of a street the blue bays are on: 0 none, 1 right or -1 left of its drawn direction. A whole street has them on one side. */
bays(i){const c=this.ctx.world.city,e=c.edges[i];if(e[2]!==6||e[3]<5.6||e[3]>6.6||e[4]&1)return 0;const a=c.nodes[e[0]],b=c.nodes[e[1]];if(old(a[0],a[1])||hash(e[5]*3.7+5)>.62)return 0;return(b[0]-a[0])*.8+(b[1]-a[1])*.6>0?1:-1},
/** how far right of the middle a vehicle drives */
offset(d){const e=this.ctx.world.city.edges[d>>1],w=e[3],one=e[4]&2,s=this.bays(d>>1)*(d&1?-1:1);if(one)return s?-s*.95:w>8.5?w/4:0;if(s)return .98-s*.93;return w>6.5&&e[2]<=4?max(1.4,(w/2-1.5)/2):w/4},
trim(n){return this.deg[n]<3?2.4:clamp(this.rad[n]/2+1.4,3.6,9)},
cut(p,off,t0,t1){const n=p.length/2,S=[0];for(let i=1;i<n;i++)S.push(S[i-1]+hypot(p[i*2]-p[i*2-2],p[i*2+1]-p[i*2-1]));const L=S[n-1],a=min(t0,L*.4),b=L-min(t1,L*.4),X=[],Z=[];
 const nx=[],nz=[];for(let i=0;i<n;i++){let ax=0,az=0,bx=0,bz=0;if(i){const l=S[i]-S[i-1]||1;ax=(p[i*2]-p[i*2-2])/l;az=(p[i*2+1]-p[i*2-1])/l}if(i<n-1){const l=S[i+1]-S[i]||1;bx=(p[i*2+2]-p[i*2])/l;bz=(p[i*2+3]-p[i*2+1])/l}if(!i){ax=bx;az=bz}if(i===n-1){bx=ax;bz=az}let mx=ax+bx,mz=az+bz;const m=hypot(mx,mz)||1;mx/=m;mz/=m;const k=1/max(.6,mx*ax+mz*az);nx.push(-mz*k);nz.push(mx*k)}
 const put=s=>{let i=0;while(i<n-2&&S[i+1]<s)i++;const f=clamp((s-S[i])/(S[i+1]-S[i]||1),0,1);X.push(p[i*2]+(p[i*2+2]-p[i*2])*f+off*(nx[i]+(nx[i+1]-nx[i])*f));Z.push(p[i*2+1]+(p[i*2+3]-p[i*2+1])*f+off*(nz[i]+(nz[i+1]-nz[i])*f))};
 put(a);for(let i=1;i<n-1;i++)if(S[i]>a+.3&&S[i]<b-.3)put(S[i]);put(b);return{X,Z}},
lane(d){let l=this.lanes.get(d);if(l)return l;const e=this.ctx.world.city.edges[d>>1];let p=this.raw(d>>1);if(d&1){const q=[];for(let i=p.length-2;i>=0;i-=2)q.push(p[i],p[i+1]);p=q}
 l=this.cut(p,this.offset(d),this.trim(this.from(d)),this.trim(this.to(d)));const n=l.X.length;const u=(i,j)=>{const x=l.X[j]-l.X[i],z=l.Z[j]-l.Z[i],k=hypot(x,z)||1;return[x/k,z/k]};l.d0=u(0,1);l.d1=u(n-2,n-1);l.c=e[2];l.f=e[4]&1;const x=l.X[n>>1],z=l.Z[n>>1];l.v=KMH[e[2]]*(this.bays(d>>1)&&!(e[4]&2)?.72:1)*(old(x,z)&&e[2]>4?.7:1);this.lanes.set(d,l);return l},
// ---- the rails -------------------------------------------------------------------------------------------------------
railGraph(){const c=this.ctx.world.city;this.rails=c.rails.map((r,i)=>({i,t:r[0],f:r[1],p:r[2],k0:r[2][0]+','+r[2][1],k1:r[2].at(-2)+','+r[2].at(-1)}));const from=this.railFrom=new Map(),D=this.railD=[];
 for(const r of this.rails){if(r.t>16)continue;for(const rev of r.t===15?[0]:[0,1]){const X=[],Z=[];for(let i=0;i<r.p.length;i+=2){X.push(r.p[i]);Z.push(r.p[i+1])}if(rev){X.reverse();Z.reverse()}const n=X.length,u=(i,j)=>{const x=X[j]-X[i],z=Z[j]-Z[i],k=hypot(x,z)||1;return[x/k,z/k]};let L=0;for(let i=1;i<n;i++)L+=hypot(X[i]-X[i-1],Z[i]-Z[i-1]);
  const d={X,Z,t:r.t,f:r.f&3,a:rev?r.k1:r.k0,b:rev?r.k0:r.k1,d0:u(0,1),d1:u(n-2,n-1),L,ok:1,x0:min(...X),x1:max(...X),z0:min(...Z),z1:max(...Z)};D.push(d);const k=r.t+':'+d.a;let q=from.get(k);q||from.set(k,q=[]);q.push(d)}}
 const nx=d=>(from.get(d.t+':'+d.b)||[]).filter(o=>o.d0[0]*d.d1[0]+o.d0[1]*d.d1[1]>.72);for(const d of D)d.next=nx(d);for(let ch=1;ch;){ch=0;for(const d of D)if(d.t===15&&d.ok&&!d.next.some(o=>o.ok)){d.ok=0;ch=1}}
 // railways end at the edge of the map or at a buffer: a train needs a good stretch ahead of it
 const T=D.filter(d=>d.t===16);for(const d of T)d.reach=0;for(let g=0,ch=1;ch&&g<300;g++){ch=0;for(let i=T.length;i--;){const d=T[i],q=min(1500,d.L+max(0,...d.next.map(o=>o.reach)));if(q>d.reach+.5){d.reach=q;ch=1}}}for(const d of T){const m=max(0,...d.next.map(o=>o.reach));d.next=d.next.filter(o=>o.reach>m*.7);d.go=d.reach>600}},
// ---- a vehicle and its way -------------------------------------------------------------------------------------------
push(V,X,Z,f,v,rail){const P=V.path;for(let i=0;i<X.length;i++){const n=P.length,q=P[n-1],s=q?q.s+hypot(X[i]-q.x,Z[i]-q.z):0;if(q&&s-q.s<.02)continue;P.push({x:X[i],z:Z[i],s,f,v});
  if(n>1){const a=P[n-2],b=P[n-1],c=P[n],l0=b.s-a.s,l1=c.s-b.s,co=((b.x-a.x)*(c.x-b.x)+(b.z-a.z)*(c.z-b.z))/(l0*l1||1),th=Math.acos(clamp(co,-1,1));if(th>.03){const R=clamp((l0+l1)/2,3,9)/th;b.v=min(b.v,max(rail?3.2:2.6,sqrt((rail?.95:2.3)*R)))}}}},
extend(V){const far=V.s+V.look+25;for(let g=0;g<40&&V.path.at(-1).s<far&&!V.end;g++){
  if(V.rail){let N=V.at.next.filter(o=>o.ok);if(!N.length&&V.kind==='train')N=V.at.next;if(!N.length){V.end=true;break}let b=N[0];if(N.length>1){const w=N.map(o=>(o.d0[0]*V.at.d1[0]+o.d0[1]*V.at.d1[1])**8+.15);let r=this.R()*w.reduce((a,b)=>a+b);for(let i=0;i<N.length;i++)if((r-=w[i])<=0){b=N[i];break}}V.at=b;this.push(V,b.X,b.Z,b.f,V.top,1);continue}
  const d=V.at,n=this.to(d),l=this.lane(d),E=this.ctx.world.city.edges,big=V.w>2.1;let O=this.outs[n].filter(o=>this.ok[o]&&(o^1)!==d);if(!O.length){V.end=true;break}
  const w=O.map(o=>{const q=this.lane(o),t=q.d0[0]*l.d1[0]+q.d0[1]*l.d1[1],c=q.c;let k=(t<-.55?.02:.25+max(0,t))*[2,2,4,3.4,2.4,1.2,.6,.12][c];if(c>l.c+1&&c>4)k*=.35;if(big&&c>5||V.w>1.9&&this.bays(o>>1))k*=.004;if(old(q.X[0],q.Z[0])&&c>4)k*=.12;if(/Limmatquai|Bahnhofstrasse/.test(this.ctx.world.names[E[o>>1][5]]||'')&&old(q.X[0],q.Z[0]))k*=.05;return k});
  let r=this.R()*w.reduce((a,b)=>a+b),o=O[0];for(let i=0;i<O.length;i++)if((r-=w[i])<=0){o=O[i];break}
  const q=this.lane(o),e=V.path.at(-1),x1=q.X[0],z1=q.Z[0],D=hypot(x1-e.x,z1-e.z),k=D*.39,m=max(3,min(12,Math.ceil(D/1.3))),X=[],Z=[],tn=Math.acos(clamp(l.d1[0]*q.d0[0]+l.d1[1]*q.d0[1],-1,1)),Rr=D/(2*sin(max(.02,tn/2))),mark={s:e.s,node:n,edge:d>>1,j:this.deg[n]>2};
  for(let i=1;i<m;i++){const t=i/m,u=1-t,a=u*u*u,b=3*u*u*t,c=3*u*t*t,g=t*t*t;X.push(a*e.x+b*(e.x+l.d1[0]*k)+c*(x1-q.d0[0]*k)+g*x1);Z.push(a*e.z+b*(e.z+l.d1[1]*k)+c*(z1-q.d0[1]*k)+g*z1)}
  const vj=max(2.6,min(l.v,q.v,sqrt(2.3*Rr))),i0=V.path.length;this.push(V,X,Z,l.f|q.f?4:0,vj);for(let i=i0;i<V.path.length;i++)V.path[i].v=vj;this.push(V,q.X,q.Z,q.f,q.v);const pe=V.path.find(p=>p.s>=mark.s+D*.98);mark.e=pe?pe.s:mark.s+D;if(mark.j){mark.s-=this.ctx.sys['traffic-lights']?.back?.(mark.node,mark.edge)||0;V.marks.push(mark)}V.at=o}
 const lo=V.s-V.length-4;let c=0;while(c<V.path.length-2&&V.path[c+1].s<lo)c++;if(c>24)V.path.splice(0,c);while(V.marks.length&&V.marks[0].e<V.s-V.length)V.marks.shift()},
spot(V,s,o){const P=V.path;let a=0,b=P.length-1;while(b-a>1){const m=(a+b)>>1;P[m].s<=s?a=m:b=m}const p=P[a],q=P[b]||p,l=q.s-p.s||1,f=clamp((s-p.s)/l,-9,9),dx=(q.x-p.x)/l,dz=(q.z-p.z)/l,g=o??V.lat;return{x:p.x+(q.x-p.x)*f-dz*g,z:p.z+(q.z-p.z)*f+dx*g,dx,dz,f:p.f===q.f?p.f:p.f|q.f}},
/** trains stay down in the cutting unless their own track is on a bridge; everything else follows the deck it came along */
height(V,x,z,f,y){const w=this.ctx.world;return V.kind==='train'&&!(f&1)?w.terrain(x,z):w.ground(x,z,y)},
pose(V,first){let s=V.s;const c=this.ctx.camera.position,far=hypot(V.x-c.x,V.z-c.z)>130;const slow=!first&&far&&(this.frame+V.id)%4;
 V.sec.forEach((q,i)=>{const L=q.length,one=V.sec.length===1,a=one?.17:.02,b=one?.8:.98,A=this.spot(V,s-L*a),B=this.spot(V,s-L*b),o=V.poses[i]||={y0:null,y1:null};s-=L;let dx=A.x-B.x,dz=A.z-B.z;const l=hypot(dx,dz)||1;dx/=l;dz/=l;
  o.x=A.x-dx*L*(.5-a);o.z=A.z-dz*L*(.5-a);o.dx=dx;o.dz=dz;o.len=L;o.ry=atan2(-dx,-dz);o.hid=!!(A.f&2&&B.f&2);
  if(!slow||o.y0==null){const y=o.y0;o.y0=this.height(V,A.x,A.z,A.f,y==null?1e9:y+.6);o.y1=this.height(V,B.x,B.z,B.f,y==null?1e9:o.y1+.6);o.sl=(o.y0-o.y1)/l}else{o.y0+=o.sl*V.v*this.dt;o.y1+=o.sl*V.v*this.dt}
  if(A.f&2)o.y0=o.y1;if(B.f&2)o.y1=o.y0;o.y=o.y1+(o.y0-o.y1)*(one?(.5-(1-b))/(b-a):.5);o.rx=Math.atan((o.y0-o.y1)/l)});
 const p=V.poses[0];V.x=p.x;V.y=p.y;V.z=p.z;V.dx=p.dx;V.dz=p.dz},
/** the points a vehicle covers now and wants to cover next */
sample(V){const nb=V.nb=Math.ceil(V.length/H)+1,na=Math.ceil(V.look/H),n=nb+na;if(!V.X||V.X.length<n){V.X=new Float32Array(n+20);V.Z=new Float32Array(n+20);V.F=new Uint8Array(n+20)}V.n=n;const h0=V.length/(nb-1),P=V.path;let j=0,x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;
 for(let i=0;i<n;i++){const s=i<nb?V.s-V.length+i*h0:V.s+(i-nb+1)*H;while(j<P.length-2&&P[j+1].s<s)j++;const p=P[j],q=P[j+1]||p,l=q.s-p.s||1,f=min(1,(s-p.s)/l),g=i<nb?V.lat:V.latT,x=p.x+(q.x-p.x)*f-(q.z-p.z)/l*g,z=p.z+(q.z-p.z)*f+(q.x-p.x)/l*g;V.X[i]=x;V.Z[i]=z;V.F[i]=p.f===4||q.f===4?4:p.f;if(x<x0)x0=x;if(x>x1)x1=x;if(z<z0)z0=z;if(z>z1)z1=z}
 V.x0=x0;V.x1=x1;V.z0=z0;V.z1=z1},
/** first point of A's way that B is on or wants to be on */
meet(A,B,upto){if((A.kind==='train')!==(B.kind==='train')&&abs(A.y-B.y)>2.2)return null;const t0=(A.w+B.w)/2+(A.rail!==B.rail?.2:A.kind==='train'?.3:.03),t=t0+.25,m=min(B.n,upto);if(A.x0>B.x1+t||A.x1<B.x0-t||A.z0>B.z1+t||A.z1<B.z0-t)return null;const u=this.dirAt(A,A.nb-1),fx=A.X[A.nb-1],fz=A.Z[A.nb-1];
 for(let i=A.nb;i<A.n;i++){const x=A.X[i],z=A.Z[i];if(x<B.x0-t||x>B.x1+t||z<B.z0-t||z>B.z1+t)continue;for(let j=0;j<m;){const d=hypot(B.X[j]-x,B.Z[j]-z);if(d<(A.F[i]===4&&B.F[j]===4?t:t0)){if(j<B.nb&&A.wait>2.5&&A.pr>B.pr&&(B.X[j]-fx)*u[0]+(B.Z[j]-fz)*u[1]<.3){j++;continue} // both stuck side by side: one of them goes
    const a=A.F[i]&3,b=B.F[j]&3;if(a===b||A.F[i]===4||B.F[j]===4&&abs(A.y-B.y)<4||this.level(A,B,x,z))return{i,j};return null}j+=max(1,Math.floor((d-t)/H))}}return null},
/** rails and streets don't agree on where a bridge starts: do these two really meet at x,z? */
level(A,B,x,z){if(A.kind==='train'||B.kind==='train')return false;const w=this.ctx.world;return abs(w.ground(x,z)-w.terrain(x,z))<1.2||abs(A.y-B.y)<1.5},
dirAt(V,i){const a=max(0,i-1),b=min(V.n-1,i+1),x=V.X[b]-V.X[a],z=V.Z[b]-V.Z[a],l=hypot(x,z)||1;return[x/l,z/l]},
think(){const L=this.vehicles,ctx=this.ctx,P=ctx.player,lights=ctx.sys['traffic-lights'],riding=!ctx.cfg.cam&&P;for(const V of L){V.look=V.kind==='train'?130:clamp(V.v*V.v/(1.5*V.b)+V.v*1.2+9,13,V.rail?75:60);this.extend(V);this.sample(V)}
 L.sort((a,b)=>b.pr-a.pr);const pd=riding?P.dir:null;
 for(const A of L){let gap=1e9,vl=0,s0=1,hold=1e9,why='';const con=(g,v,s,w)=>{const need=g-v*v/(2*A.b),cur=gap-vl*vl/(2*A.b);if(need<cur){gap=g;vl=v;s0=s;why=w}};
  // bends and speed limits ahead
  let top=A.top;for(let i=0,Q=A.path;i<Q.length&&Q[i].s<A.s+A.look;i++)if(Q[i].s>A.s-A.length*.6)top=min(top,sqrt(Q[i].v*Q[i].v+1.3*A.b*max(0,Q[i].s-A.s)));A.v0=top;
  const mk=A.marks.find(m=>m.s>A.s-.6);
  if(mk&&!A.rail||mk&&A.rail){const d=mk.s-A.s;if(d<A.look&&lights?.state){let c;try{c=lights.state(mk.node,mk.edge)}catch{}if(c==='red'||c==='yellow'&&A.v*A.v/(2*A.b)<d+1)hold=min(hold,d)}}
  // stops
  A.dwell=max(0,A.dwell-.12);if(A.dwell>0)hold=0;else if((A.kind==='tram'||A.kind==='bus')){if(A.stopAt!=null&&A.s>A.stopAt+3)A.stopAt=null;if(A.stopAt==null&&A.s-A.last>140)this.findStop(A);if(A.stopAt!=null){const g=A.stopAt-A.s;if(g<1.4&&A.v<.4){A.dwell=A.kind==='tram'?16+this.R()*8:9+this.R()*6;A.last=A.s;A.stopAt=null;hold=0;ctx.emit('tram-stop',{x:A.x,z:A.z,v:A})}else hold=min(hold,max(0,g))}}
  if(A.end)hold=min(hold,A.path.at(-1).s-A.s-1);
  // everybody else
  let lead=null,lg=1e9;for(const B of L){if(B===A||A.kind==='train'&&B.kind!=='train')continue;const m=this.meet(A,B,B.nb+Math.ceil((min(B.hold??1e9,200)+1)/H));if(!m)continue;const g=(m.i-A.nb)*H,a=this.dirAt(A,m.i),b=this.dirAt(B,m.j),al=a[0]*b[0]+a[1]*b[1];
   if(m.j<B.nb){const v=max(0,B.v*al);con(g,v,1,'behind '+B.id);if(g<lg){lg=g;lead=B;lead._v=v}continue}
   const gb=(m.j-B.nb)*H,ca=A.v*A.v/(2*A.b)<g-.8||A.v<.1,cb=B.v*B.v/(2*B.b)<gb-.8||B.v<.1;let give=A.pr<B.pr;if(ca!==cb)give=ca;else if(give&&ca){const mine=(g+A.length+3)/max(A.v,2.5),his=gb/max(B.v,3);if(mine+1.2<his)give=false}
   if(give&&this.meet(B,A,A.nb))give=false; // we already stand in its way: clear off
   if(give){hold=min(hold,max(0,g-1.6));if(hold===max(0,g-1.6))why='gives way to '+B.id}}
  // don't stop on a junction: wait until there is room behind it
  if(lead&&mk&&lead._v<1.5&&mk.s>A.s-.3){const at=A.s+lg;if(at>mk.s-1&&at<mk.e+A.length+2.5)hold=min(hold,mk.s-A.s)}
  // the rider
  A.sees=false;A.latT=0;if(riding&&abs(P.pos.y-A.y)<4&&hypot(P.pos.x-A.x,P.pos.z-A.z)<A.look+A.length+5){const q=this.rider(A,P,pd);if(q){A.sees=true;con(q.g,q.v,A.rail?3:2.2,'rider');hold=q.v<.3?min(hold,max(0,q.g-2)):hold;
    if(A.kind==='tram'&&q.g<34&&A.v>1&&this.clock-(A.rang??-9)>3.5){A.rang=this.clock;ctx.emit('tram-bell',{x:A.x,z:A.z})}else if(!A.rail&&A.v<.3&&q.v<.3&&A.wait>7&&this.clock-(A.rang??-99)>20){A.rang=this.clock;ctx.emit('horn',{x:A.x,z:A.z})}}}
  // the other cyclists
  for(const c of ctx.sys.cyclists?.near?.(A.x,A.z,40)||[]){if(abs(c.y-A.y)>4)continue;const l=A.latT,q=this.rider(A,{pos:{x:c.x,y:c.y,z:c.z},v:c.v},{x:c.dx,z:c.dz});A.latT=A.sees?l:min(l,A.latT);if(q){con(q.g,q.v,2.2,'cyclist');if(q.v<.3)hold=min(hold,max(0,q.g-2))}}
  if(hold<1e9)con(hold,0,.35,why.startsWith('gives')?why:'hold');A.gap=gap;A.vl=vl;A.s0=s0;A.why=why;A.hold=hold;A.wait=A.v<.2&&!A.dwell?A.wait+.12:0;A.jam=A.wait&&!A.sees&&why!=='hold'?A.jam+.12:0;A.stopped=A.v<.2}},
/** is the rider in the way, and is there room to go round? */
rider(A,P,d){const r=A.w/2+.75,px=P.pos.x,pz=P.pos.z,v=P.v;const hit=(x,z)=>{for(let i=A.nb-1;i<A.n;i++)if(hypot(A.X[i]-x,A.Z[i]-z)<r)return i;return-1};let i=hit(px,pz),b=0;if(i<0&&abs(v)>.8){i=hit(px+d.x*v*.9,pz+d.z*v*.9);b=1}
 const s=A.s,al=A.dx*d.x+A.dz*d.z;if(!A.rail&&A.w<2.3&&!A.marks.some(m=>m.s>s-A.length-4&&m.s<s+38)){const f=(px-A.x)*A.dx+(pz-A.z)*A.dz,e=-(px-A.x)*A.dz+(pz-A.z)*A.dx+A.lat,c=this.lane(A.at),off=this.offset(A.at),E=this.ctx.world.city.edges[A.at>>1];
  if(!(E[4]&2)&&!this.bays(A.at>>1)&&al>.8&&v>.6&&v<A.v0-1&&f>-A.length*.5-5&&f<24&&c.c>1){const free=!this.vehicles.some(B=>{if(B===A)return false;const g=(B.x-A.x)*A.dx+(B.z-A.z)*A.dz;return g>-6&&g<85&&abs(-(B.x-A.x)*A.dz+(B.z-A.z)*A.dx)<9&&(B.dx*A.dx+B.dz*A.dz<.3||g<32)});const want=e-(A.w/2+1.35);if((free||A.lat<-.8&&f<4)&&want>-2*off-.3&&want<0){A.latT=want;if(A.lat<want+.45)return null}}}
 if(i<0)return null;return{g:max(0,(i-A.nb)*H),v:b?0:max(0,v*al)}},
findStop(A){const i0=Math.floor(A.X[A.nb]/250),j0=Math.floor(A.Z[A.nb]/250),tr=A.kind==='tram';let best=null;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(const q of this.stops.get((i0+a)+'_'+(j0+b))||[]){if(!tr&&q.k===24)continue;if(q.x<A.x0-7||q.x>A.x1+7||q.z<A.z0-7||q.z>A.z1+7)continue;
  let bd=tr?5.2:6.5,bi=-1;for(let i=A.nb;i<A.n;i++){const d=hypot(A.X[i]-q.x,A.Z[i]-q.z);if(d<bd){bd=d;bi=i}}if(bi<A.nb+2||bi>=A.n-1)continue;const u=this.dirAt(A,bi),side=-(q.x-A.X[bi])*u[1]+(q.z-A.Z[bi])*u[0];if(side<(tr?-5:-2))continue;const s=A.s+(bi-A.nb+1)*H+(tr?A.length*.42:1);if(best==null||s<best)best=s}
 if(best!=null&&!A.marks.some(m=>best>m.s&&best-A.length<m.e&&!tr)&&best-A.s>A.v*A.v/(2*A.b))A.stopAt=best},
move(V,dt){const v=V.v,g=V.gap,dv=v-V.vl,s=V.s0+max(0,v*.95+v*dv/(2*sqrt(V.a*V.b)));let a=V.a*(1-(v/max(.5,V.v0))**4-(g<200?(s/max(.05,g))**2:0));if(v>V.v0+.3)a=min(a,-V.b);a=clamp(a,-6.5,V.a);let n=max(0,v+a*dt);if(g<=V.s0+.02&&V.vl<.1)n=min(n,max(0,g-V.s0)*2);let m=(v+n)/2*dt;m=min(m,max(0,g+V.vl*dt-.2));V.v=dt>0&&m<1e-5?0:n;V.s+=m;V.gap=g+V.vl*dt-m;V.hold=V.hold<1e9?V.hold-m:V.hold;
 if(V.lat!==V.latT){const k=.32*max(.2,min(V.v,6))*dt;V.lat+=clamp(V.latT-V.lat,-k,k)}},
// ---- coming and going, out of sight ----------------------------------------------------------------------------------
seen(x,z,near=0){const c=this.ctx.camera.position,X=x-c.x,Z=z-c.z,d=hypot(X,Z);if(d<near)return true;if(d>270)return false;const f=this.cd;return(X*f.x+Z*f.z)/d>.45||d<70},
loaded(x,z){return this.ctx.world.tiles.get(Math.floor(x/250)+'_'+Math.floor(z/250))?.state===1},
/** tracks that climb an embankment like a wall (the map lacks their underpass) and those that only lead there: no trains */
steep(){const w=this.ctx.world,T=this.railD.filter(d=>d.t===16);let ch=0;for(const d of T){if(d.lv||d.f)continue;const n=d.X.length;let all=true,bad=false,px=0,pz=0,py=null;for(let i=0;i<n;i++){const x=d.X[i],z=d.Z[i];if(!this.loaded(x,z)){all=false;py=null;continue}const l=py==null?0:hypot(x-px,z-pz);if(py!=null&&l<8&&i<n-1)continue;const y=w.terrain(x,z);if(py!=null&&l>3&&abs(y-py)/l>.16)bad=true;px=x;pz=z;py=y}if(all||bad)d.lv=1;if(bad&&d.ok){d.ok=0;ch=1}}
 while(ch){ch=0;for(const d of T)if(d.ok&&d.next.length&&!d.next.some(o=>o.ok)){d.ok=0;ch=1}}},
around(){this.steep();const f=this.ctx.focus,R=340,E=this.ctx.world.city.edges,nd=this.ctx.world.city.nodes;this.fx=f.x;this.fz=f.z;this.dirty=false;const C=this.cand=[];let W=0,S=0;const i0=Math.floor(f.x/200),j0=Math.floor(f.z/200);
 for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(const i of this.grid.get((i0+a)+'_'+(j0+b))||[]){const e=E[i],p=nd[e[0]],q=nd[e[1]],x=(p[0]+q[0])/2,z=(p[1]+q[1])/2;if(hypot(x-f.x,z-f.z)>R||!this.loaded(p[0],p[1])||!this.loaded(q[0],q[1]))continue;const L=hypot(p[0]-q[0],p[1]-q[1]);let w=L/PER[e[2]];if(old(x,z))w*=e[2]>4?.1:/Limmatquai|Bahnhofstrasse/.test(this.ctx.world.names[e[5]]||'')?.06:.6;
  for(const d of[i*2,i*2+1])if(this.ok[d]){W+=w*(e[4]&2?1:.5);C.push({d,W,c:e[2]})}}
 this.sumW=W;const T=this.tcand=[],A=this.rcand=[];for(const d of this.railD){if(!d.ok||d.go===false||d.f&2||d.x0>f.x+400||d.x1<f.x-400||d.z0>f.z+400||d.z1<f.z-400)continue;let l=0;for(let i=1;i<d.X.length;i++)if(hypot(d.X[i]-f.x,d.Z[i]-f.z)<380)l+=hypot(d.X[i]-d.X[i-1],d.Z[i]-d.Z[i-1]);if(!l)continue;const L=d.t===15?T:A;L.push({d,W:(L.at(-1)?.W||0)+l})}
 this.park()},
want(){const h=this.ctx.time.hour,l=this.ctx.quality.life,day=h<5?.18:h<6.5?.5:h<9?1.15:h<16?.9:h<19?1.2:h<22?.6:.35,tr=h>.8&&h<5?0:1;return{road:Math.round(min(48*l,(this.sumW||0)*l*1.15)*day),tram:tr*Math.round(min(8*l+1,(this.tcand?.at(-1)?.W||0)/420*max(.6,l))*(h>21||h<6?.6:1)),train:tr*((this.rcand?.at(-1)?.W||0)>300?l>.6?2:1:0)}},
choose(L){const r=this.R()*L.at(-1).W;let a=0,b=L.length-1;while(a<b){const m=(a+b)>>1;L[m].W<r?a=m+1:b=m}return L[a]},
make(kind,name,variant){const set=this.sets[name],k=KIND[kind],n0=n=>this.ctx.registry.man.models.find(m=>m.provides.includes(n))?.variants?.[n]??1;
 let sec=set?.sections?.map(s=>({model:s.model,length:s.length,v:variant%n0(s.model)}));if(!sec){const n=kind==='tram'?4:kind==='train'?4:1;sec=Array.from({length:n},()=>({model:name,v:variant,length:n===1&&this.dims.get(name+'#'+variant)||LEN[kind]}))}
 const length=sec.reduce((a,b)=>a+b.length,0);return{id:this.serial++,kind,name,variant,sec,length,w:k.w,a:k.a*(.85+this.R()*.3),b:k.b,rail:kind==='tram'||kind==='train',top:kind==='tram'?max(9,set?.speed||10)*(1+this.R()*.1):kind==='train'?set?.speed>12?min(24,set.speed):17:30,path:[],marks:[],poses:[],s:0,v:0,lat:0,latT:0,wait:0,jam:0,dwell:0,last:-1e3,look:20,gap:1e9,vl:0,s0:1,v0:5,color:PAINT[this.R()*PAINT.length|0]}},
nvar(n){return this.ctx.registry.man.models.find(m=>m.provides.includes(n))?.variants?.[n]??1},
carVariant(r){const n=this.ctx.registry.has('car')?this.nvar('car'):3;return r*min(n,Math.round(5+4*this.ctx.quality.life))|0},
spawnRoad(any){if(!this.cand?.length)return;const c=this.choose(this.cand),l=this.lane(c.d),r=this.R(),big=c.c<=5&&c.c>1&&!this.bays(c.d>>1),has=n=>this.ctx.registry.has(n);let k='car',n='car';if(big){if(r<.09){k='bus';n=c.c<=4&&this.R()<.6?'bus_trolley':'bus_city'}else if(r<.18){k='van';n=has('van_post')&&this.R()<.35?'van_post':'van'}else if(r<.21){k='truck';n=has('bin_lorry')&&this.R()<.3?'bin_lorry':'truck'}else if(r<.27){k='taxi';n='taxi'}}
 let v=k==='car'?this.carVariant(this.R()):this.R()*this.nvar(n)|0;if(n==='bus_trolley'&&v<2&&this.sets.bus_lightram)n='bus_lightram';const V=this.make(k,n,v);V.at=c.d;V.pr=(k==='bus'?55:0)+(8-c.c)*10+V.id%997/100;this.push(V,l.X,l.Z,l.f,l.v);V.s=V.length+.5+this.R()*max(0,V.path.at(-1).s-V.length-1);this.enter(V,any)},
spawnRail(tram,any){const L=tram?this.tcand:this.rcand;if(!L?.length)return;const at=this.choose(L).d,k=at.X.length>>1,ax=at.X[k],az=at.Z[k],szu=ax>-4300&&ax<-600&&az>400; // the Sihltal and Uetliberg lines have their own trains
 const names=(tram?['tram_cobra','tram_2000','tram_flexity']:szu?['train_szu']:['train_sbahn','train_sbahn','train_ic']).filter(n=>this.sets[n]||this.ctx.registry.has(n)),n=names[this.R()*names.length|0]||(tram?'tram_cobra':'train_sbahn');
 const f=this.ctx.focus,base=Math.floor(f.x/900)*3+Math.floor(f.z/900)*5,V=this.make(tram?'tram':'train',n,((base+(this.R()*3|0))%8+8)%8);V.at=at;V.pr=(tram?1e3:1e4)+V.id%997/10;
 if(!tram){ // Swiss trains keep left: the other track is on the right
  const d=V.at,m=d.X.length>>1,x=(d.X[m]+d.X[m-1])/2,z=(d.Z[m]+d.Z[m-1])/2,ux=d.X[m]-d.X[m-1],uz=d.Z[m]-d.Z[m-1],l=hypot(ux,uz);let e=0,bd=6;for(const {d:o} of L){if(o===d)continue;for(let i=1;i<o.X.length;i++){const q=clamp(((x-o.X[i-1])*(o.X[i]-o.X[i-1])+(z-o.Z[i-1])*(o.Z[i]-o.Z[i-1]))/((o.X[i]-o.X[i-1])**2+(o.Z[i]-o.Z[i-1])**2||1),0,1),X=o.X[i-1]+(o.X[i]-o.X[i-1])*q-x,Z=o.Z[i-1]+(o.Z[i]-o.Z[i-1])*q-z,g=hypot(X,Z);if(g>2.5&&g<bd){bd=g;e=(-X*uz+Z*ux)/l}}}if(e<0)return}
 this.push(V,V.at.X,V.at.Z,V.at.f,V.top,1);V.s=V.length+.5+this.R()*max(0,V.path.at(-1).s-V.length-1);this.enter(V,any)},
enter(V,any){V.look=V.kind==='train'?130:20;this.extend(V);if(V.path.at(-1).s<V.s+3)return;this.sample(V);const f=this.ctx.focus,P=this.ctx.player.pos,reach=V.rail?430:345;let seen=false;const hx=V.X[V.nb-1],hz=V.Z[V.nb-1];if(hypot(hx-f.x,hz-f.z)>reach)return;
 for(let i=0;i<V.nb;i+=2){const x=V.X[i],z=V.Z[i];if(hypot(x-P.x,z-P.z)<(any?14:40))return;if(!this.loaded(x,z)&&!(V.F[i]&2))return;if(V.kind!=='train'&&!(V.F[i]&1)&&this.ctx.world.ground(x,z)-this.ctx.world.terrain(x,z)>.6)return; // above or below? don't start here
  if(!any&&!(V.F[i]&2)&&this.seen(x,z,90))seen=true}if(seen)return;
 for(const B of this.vehicles){if(!B.X)continue;const m=(V.w+B.w)/2+.4;for(let i=0;i<V.nb+4;i++)for(let j=0;j<B.nb+(B.kind===V.kind&&V.kind==='train'?B.n-B.nb:4);j++)if(hypot(V.X[i]-B.X[j],V.Z[i]-B.Z[j])<m)return;if(V.kind==='train'&&B.kind==='train')for(let i=0;i<V.n;i+=2)for(let j=0;j<B.n;j+=2)if(hypot(V.X[i]-B.X[j],V.Z[i]-B.Z[j])<2.4)return}
 V.v=min(6,KMH[4]);V.last=V.s-60;this.pose(V,true);V.v=min(V.v,V.path.find(p=>p.s>=V.s)?.v??5);this.vehicles.push(V)},
manage(){const f=this.ctx.focus,L=this.vehicles;for(let i=L.length;i--;){const V=L[i],d=hypot(V.x-f.x,V.z-f.z),e=V.poses.at(-1),dead=V.jam>14||V.end&&V.v<.1&&V.hold<1.5,far=d>(V.rail?470:360)||d>300&&!this.seen(V.x,V.z);if(far||dead&&!this.seen(V.x,V.z,60)&&!this.seen(e.x,e.z,60)||V.jam>90&&d>120){if(dead)this.stat.removedStuck++;L.splice(i,1)}}
 const w=this.want(),n={road:0,tram:0,train:0};for(const V of L)n[V.kind==='tram'||V.kind==='train'?V.kind:'road']++;const any=this.refill,t=any?14:3;for(let i=0;i<t;i++){if(n.road<w.road){const a=L.length;this.spawnRoad(any);n.road+=L.length-a}if(n.tram<w.tram){const a=L.length;this.spawnRail(1,any);n.tram+=L.length-a}if(i<3&&n.train<w.train){const a=L.length;this.spawnRail(0,any);n.train+=L.length-a}}
 if(any&&this.ctx.world.ready&&(this.clock2+=.12)>1.5)this.refill=false;
 this.trams=L.filter(V=>V.kind==='tram')},
// ---- parked cars and their blue bays ---------------------------------------------------------------------------------
park(){const ctx=this.ctx,w=ctx.world,f=ctx.focus,E=w.city.edges,nd=w.city.nodes,R=110+90*ctx.quality.life,out=[],pos=[],idx=[],i0=Math.floor(f.x/200),j0=Math.floor(f.z/200);
 const line=(ax,az,bx,bz)=>{const l=hypot(bx-ax,bz-az)||1,ox=-(bz-az)/l*.06,oz=(bx-ax)/l*.06,m=l>3?3:1;for(let q=0;q<=m;q++){const x=ax+(bx-ax)*q/m,z=az+(bz-az)*q/m,n=pos.length/3;pos.push(x+ox,w.terrain(x+ox,z+oz)+.025,z+oz,x-ox,w.terrain(x-ox,z-oz)+.025,z-oz);if(q)idx.push(n-2,n,n-1,n-1,n,n+1)}};
 for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(const i of this.grid.get((i0+a)+'_'+(j0+b))||[]){const side=this.bays(i);if(!side)continue;const e=E[i],A=nd[e[0]],B=nd[e[1]];if(hypot((A[0]+B[0])/2-f.x,(A[1]+B[1])/2-f.z)>R||!this.loaded(...A)||!this.loaded(...B))continue;
  const p=this.raw(i),Q=[];for(let q=0,n=0;q+3<p.length;q+=2){const l=hypot(p[q+2]-p[q],p[q+3]-p[q+1]);Q.push({x:p[q],z:p[q+1],dx:(p[q+2]-p[q])/l,dz:(p[q+3]-p[q+1])/l,s:n,l});n+=l}const T=Q.at(-1).s+Q.at(-1).l,t0=this.trim(e[0])+6,t1=T-this.trim(e[1])-6,off=side*(e[3]/2-.92);let run=0;
  for(const q of Q){const u0=max(t0,q.s+(q.s>0?2:0))-q.s,u1=min(t1,q.s+q.l-(q.s+q.l<T-.1?2:0))-q.s,n=Math.floor((u1-u0)/5.4);for(let k=0;k<n;k++){const s=u0+(k+.5)*5.4,h=hash(i*7.13+run++*1.37);const at=(s,o)=>[q.x+q.dx*s-q.dz*o,q.z+q.dz*s+q.dx*o],[x,z]=at(s,off);const c={x,z};if(w.collide(c,1.1)||this.obst(x,z))continue;const iN=off-side*.98,oN=off+side*.9;line(...at(s-2.7,iN),...at(s+2.7,iN));line(...at(s-2.7,iN),...at(s-2.7,oN));if(k===n-1)line(...at(s+2.7,iN),...at(s+2.7,oN));
    if(h>.8)continue;const ry=side>0?atan2(-q.dx,-q.dz):atan2(q.dx,q.dz),g=side>0?1:-1,y0=w.terrain(x+q.dx*g*1.3,z+q.dz*g*1.3),y1=w.terrain(x-q.dx*g*1.3,z-q.dz*g*1.3),l0=w.terrain(x-q.dz*.7*g,z+q.dx*.7*g),l1=w.terrain(x+q.dz*.7*g,z-q.dx*.7*g),r=hash(h*91.7),c2=hash(h*37.3);out.push({kind:'car',name:this.ctx.registry.has('car_off')?'car_off':'car',variant:this.carVariant(r),x:x+q.dx*(c2-.5)*.4,z:z+q.dz*(c2-.5)*.4,y:(y0+y1)/2,ry,rx:Math.atan((y0-y1)/2.6),rz:Math.atan((l0-l1)/1.4),dx:q.dx*g,dz:q.dz*g,len:4.4,w:1.84,v:0,parked:true,color:PAINT[hash(h*17.9)*PAINT.length|0]})}}}
 const c=out.map(o=>[hypot(o.x-f.x,o.z-f.z),o]).sort((a,b)=>a[0]-b[0]).slice(0,Math.round(130*ctx.quality.life));this.parked=c.map(q=>q[1]);
 const T3=ctx.THREE;if(!this.lines){this.lines=new T3.Mesh(new T3.BufferGeometry(),new T3.MeshStandardMaterial({color:'#2f62ad',roughness:.8,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));this.lines.receiveShadow=true;this.lines.frustumCulled=false;ctx.scene.add(this.lines)}
 this.lines.geometry.dispose();const g=this.lines.geometry=new T3.BufferGeometry();this.lines.visible=idx.length>0;const nor=new Float32Array(pos.length);for(let i=1;i<nor.length;i+=3)nor[i]=1;g.setAttribute('position',new T3.BufferAttribute(new Float32Array(pos),3));g.setAttribute('normal',new T3.BufferAttribute(nor,3));g.setIndex(idx)},
/** is there a tree, lamp or the like where a car would park? */
obst(x,z){const t=this.ctx.world.tiles.get(Math.floor(x/250)+'_'+Math.floor(z/250));if(!t?.pts)return true;const P=t.pts;for(let i=0;i<P.length;i+=6)if(abs(P[i+1]-x)<(P[i]===10?5:1.9)&&abs(P[i+3]-z)<(P[i]===10?5:1.9))return true;return false},
// ---- drawing ---------------------------------------------------------------------------------------------------------
fleet(name,v,kind){const k=name+'#'+v;let F=this.fleets.get(k);if(F)return F;F={f:null,n:0,col:[]};this.fleets.set(k,F);const reg=this.ctx.registry,mx=kind==='car'?72:kind==='tram'||kind==='train'?28:20;
 (async()=>{let f=reg.has(name)?await reg.fleet(name,v,mx):null;if(!f)f=await reg.fleet.call({ctx:this.ctx,model:async()=>this.plain(kind)},name,v,mx);const b=new this.ctx.THREE.Box3();for(const p of f.model.parts){p.geometry.computeBoundingBox();b.union(p.geometry.boundingBox)}const L=b.max.z-b.min.z;if(L>2&&L<20)this.dims.set(k,L);F.f=f})().catch(e=>console.error('traffic fleet',name,e));return F},
/** simple stand-ins while a model doesn't exist yet; front towards -z */
plain(kind){const B=new this.ctx.kit.Builder(),k=KIND[kind],L=LEN[kind]-(kind==='tram'||kind==='train'?.3:0),w=k.w-.06,wheel=(z,r)=>{for(const s of[-1,1])B.at(s*(w/2-.12),r,z,PI/2,()=>B.at(0,0,0,0,()=>B.slab(Array.from({length:12},(_,i)=>[cos(i*PI/6)*r,sin(i*PI/6)*r]),-.11,.22,'#16181a','matte')))};
 if(kind==='car'||kind==='taxi'){const c='#ffffff';B.box(0,.28,0,w,.5,L-.1,c,'paint').at(w/2,0,0,-PI/2,()=>B.slab([[-L*.27,.78],[L*.4,.78],[L*.32,1.4],[-L*.1,1.44]],0,w,'#1d262c','glass')).box(0,1.4,L*.09,w-.26,.05,L*.38,c,'paint');wheel(-L*.31,.32);wheel(L*.29,.32);for(const s of[-1,1])B.box(s*.66,.56,-L/2+.03,.34,.13,.06,'#fff6dd','glow').box(s*.68,.6,L/2-.03,.3,.12,.06,'#c01818','glow');if(kind==='taxi')B.box(0,1.46,0,.5,.14,.2,'#f2c417','glow')}
 else{const h=kind==='van'?2.2:kind==='truck'?3:kind==='bus'?2.95:kind==='tram'?3.2:3.9,c={van:'#f2f2ef',truck:'#dfe2e2',bus:'#f1f3f2',tram:'#0b4fa3',train:'#c9252b'}[kind],y=.32;B.box(0,y,0,w,h-y,L,c,'paint').box(0,h*.45,0,w+.04,h*.33,L-(kind==='van'||kind==='truck'?L*.7:.5),'#1c262c','glass').box(0,h*.45,-L/2+.02,w-.2,h*.36,.1,'#1c262c','glass');if(kind==='bus')B.box(0,.5,0,w+.02,.5,L+.02,'#0b4fa3','paint');wheel(-L*.32,.45);wheel(L*.3,.45)}
 const g=B.geometries(),o=['paint',...Object.keys(g).filter(k=>k!=='paint')];return{parts:o.filter(k=>g[k]).map(k=>({geometry:g[k],material:this.ctx.kit.MAT[k]||this.ctx.kit.MAT.matte,mat:k}))}},
draw(){const c=this.ctx.camera.position,f=this.cd,lim=this.cone,show=(x,z,r)=>{const X=x-c.x,Z=z-c.z,d=hypot(X,Z);return d<38+r||d<480&&(X*f.x+Z*f.z)/d>lim};for(const F of this.fleets.values())F.n=0;
 const put=(name,v,kind,x,y,z,ry,rx,rz,col)=>{const F=this.fleet(name,v,kind);if(!F.f||F.n>=F.f.max)return;const i=F.n++;F.f.set(i,x,y,z,ry,1,rx,rz);if(col&&F.col[i]!==col){F.col[i]=col;F.f.color(i,col)}};
 for(const V of this.vehicles)V.poses.forEach((p,i)=>{if(!p.hid&&show(p.x,p.z,V.rail?20:0))put(V.sec[i].model,V.sec[i].v,V.kind,p.x,p.y,p.z,p.ry,p.rx,0,V.kind==='car'?V.color:null)});
 for(const p of this.parked)if(show(p.x,p.z,0))put(p.name,p.variant,'car',p.x,p.y,p.z,p.ry,p.rx,p.rz,p.color);
 for(const F of this.fleets.values())if(F.f&&(F.n||F.was)){F.f.commit(F.n);for(const m of F.f.meshes)m.visible=F.n>0;F.was=F.n}},
/** the rider can touch a vehicle but never goes through one, and never falls */
touch(dt){const ctx=this.ctx,P=ctx.player;this.hit=max(0,(this.hit||0)-dt);if(ctx.cfg.cam||!P||ctx.mode!=='ride')return;const p=P.pos;const test=(o,L,w,v)=>{const X=p.x-o.x,Z=p.z-o.z;if(abs(X)+abs(Z)>L+3||abs(p.y-o.y)>2.6)return;const f=X*o.dx+Z*o.dz,r=-X*o.dz+Z*o.dx,a=L/2+.55-abs(f),b=w/2+.34-abs(r);if(a<=0||b<=0)return;const d=P.dir,rel=hypot(d.x*P.v-o.dx*v,d.z*P.v-o.dz*v);
  if(b<a){const s=r<0?-1:1;p.x-=o.dz*b*s;p.z+=o.dx*b*s;const into=-(d.x*-o.dz+d.z*o.dx)*s*P.v;if(into>0)P.v*=1-min(.75,into/max(1,abs(P.v))*(this.hit?.12:.7))}else{const s=f<0?-1:1;p.x+=o.dx*a*s;p.z+=o.dz*a*s;const into=-(d.x*o.dx+d.z*o.dz)*s*P.v;if(into>0)P.v=min(P.v*.2,.6)}
  ctx.world.collide(p,.45);if(!this.hit&&rel>1.2){this.hit=.7;ctx.emit('bump',min(8,rel))}};
 for(const V of this.vehicles)if(abs(V.x-p.x)+abs(V.z-p.z)<V.length*1.5+8)for(const o of V.poses)if(!o.hid)test(o,o.len,V.w,V.v);for(const o of this.parked)test(o,o.len,o.w,0)},
near(x,z,r){const out=[];for(const V of this.vehicles){let d=1e9;for(const p of V.poses)d=min(d,hypot(p.x-x,p.z-z));if(d<r)out.push(Object.assign(Object.create(V),{d}))}for(const p of this.parked){const d=hypot(p.x-x,p.z-z);if(d<r)out.push(Object.assign(Object.create(p),{d}))}return out.sort((a,b)=>a.d-b.d)},
update(dt,ctx){if(dt<=0)return;const q=ctx.mode;if(q==='menu'||q==='photo')dt=0;this.dt=dt;this.clock+=dt;this.frame=(this.frame||0)+1;const f=ctx.focus,m=ctx.camera.matrixWorld.elements,l=hypot(m[8],m[10])||1;this.cd={x:-m[8]/l,z:-m[10]/l};this.cone=l<.6?-2:cos(min(3,Math.atan(Math.tan(ctx.camera.fov*PI/360)*ctx.camera.aspect)+.3));
 const mv=hypot(f.x-this.fx,f.z-this.fz);if(mv>200){this.refill=true;this.clock2=0}this.listT=(this.listT||0)-dt;if(mv>45||this.dirty&&this.listT<=0){this.listT=1;this.around()}
 if(dt>0){this.tickT-=dt;if(this.tickT<=0){this.tickT=max(0,this.tickT+.12);this.manage();this.think()}for(const V of this.vehicles){this.move(V,dt);this.pose(V)}this.touch(dt)}this.draw()}
};
