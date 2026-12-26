// Dolderbahn: metre-gauge rack railway, 1.3 km from Römerhof up to the Dolder. Two cars pass in the loop half-way, in time with the real 10-minute service.
import {RAIL,RISE} from './dolder-data.js';
const X0=2250,Z0=190,{hypot,atan2,max,min,floor,round,PI,abs}=Math,mix=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>max(a,min(b,v)),ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const RED='#c3141b',RED2='#8f0f15',GOLD='#c9a255',DARK='#1d2124',STEEL='#b9bcbb',CONC='#aaa598',BAL='#7d766c';
const D=[0];for(let i=1;i<RAIL.length;i++)D.push(D[i-1]+hypot(RAIL[i][0]-RAIL[i-1][0],RAIL[i][1]-RAIL[i-1][1]));const LEN=D.at(-1);
const raw=s=>{let i=1;while(i<D.length-1&&D[i]<s)i++;const t=(s-D[i-1])/(D[i]-D[i-1]);return[mix(RAIL[i-1][0],RAIL[i][0],t),mix(RAIL[i-1][1],RAIL[i][1],t)]};
/** middle of the line at s metres: place, height and the direction to the right */
const at=s=>{const p=raw(s),a=raw(s-3),b=raw(s+3),l=hypot(b[0]-a[0],b[1]-a[1]),q=clamp(s/6,0,RISE.length-1.001),i=floor(q),t=q-i,P=k=>RISE[clamp(i+k,0,RISE.length-1)],A=P(-1),B=P(0),C=P(1),E=P(2);return{x:(p[0]*2+a[0]+b[0])/4,z:(p[1]*2+a[1]+b[1])/4,y:.5*(2*B+(C-A)*t+(2*A-5*B+4*C-E)*t*t+(3*B-A-3*C+E)*t*t*t)+.1,rx:-(b[1]-a[1])/l,rz:(b[0]-a[0])/l}};
const loop=s=>-3.05*ss(576,592,s)*(1-ss(648,664,s)); // the second track lies to the left going up
const pos=(s,o=0,h=0)=>{const p=at(s);return[p.x+p.rx*o-X0,p.y+h,p.z+p.rz*o-Z0]};
const STOPS=[[16,'Römerhof'],[430,'Titlisstrasse'],[872,'Waldhaus Dolder'],[1296,'Dolder']];
// running: gentle start and stop between two halts
const run=(a,b,t)=>{t=clamp(t,0,1);const k=.12,v=1/(1-k);const f=t<k?v*t*t/2/k:t>1-k?1-v*(1-t)*(1-t)/2/k:v*(t-k/2);return a+(b-a)*f};
const [S0,S1,S2,S3]=STOPS.map(s=>s[0]),up=t=>t<82?run(S0,S1,t/82):t<94?S1:t<180?run(S1,S2,(t-94)/86):t<194?S2:run(S2,S3,(t-194)/78),down=t=>t<78?run(S3,S2,t/78):t<88?S2:t<174?run(S2,S1,(t-88)/86):t<188?S1:run(S1,S0,(t-188)/82);
const T0=()=>Date.now()/1000%600;

export default {id:'dolder-bahn',name:'Dolderbahn',x:X0,z:Z0,y:0,radius:1050,
 build(ctx,kit){const b=new kit.Builder(),{THREE}=kit,W=ctx.world,soup={};
  const quad=(col,mat,a,c,d,e)=>(soup[col+'|'+mat]??=[]).push(a,c,d,a,d,e);
  const sweep=(s0,s1,st,prof,col,mat)=>{const n=max(1,Math.ceil((s1-s0)/st));let A;for(let i=0;i<=n;i++){const s=mix(s0,s1,i/n),B=prof(s).map(([o,h])=>pos(s,o,h));if(A)for(let k=0;k<B.length-1;k++)quad(col,mat,A[k],A[k+1],B[k+1],B[k]);A=B}};
  const on=(s,fn,o=0)=>{const p=pos(s,o),a=pos(s-2,o),c=pos(s+2,o);b.at(p[0],p[1],p[2],atan2(-(c[2]-a[2]),c[0]-a[0]),()=>fn(b))};
  // ballast, rails, rack, sleepers
  const Lw=s=>1.5-min(0,loop(s));sweep(2,LEN-2,4,s=>[[-Lw(s)-.5,-.9],[-Lw(s),-.13],[1.5,-.13],[2,-.9]],BAL,'stone');
  for(const[side,a,c]of[[0,3,LEN-3],[1,577,663]]){const o=s=>side?loop(s):0;for(const r of[-.5,.5])sweep(a,c,4,s=>[[o(s)+r-.035,-.1],[o(s)+r-.035,.03],[o(s)+r+.035,.03],[o(s)+r+.035,-.1]],STEEL,'metal');sweep(a,c,4,s=>[[o(s)-.05,-.1],[o(s)-.05,.07],[o(s)+.05,.07],[o(s)+.05,-.1]],'#5f5a52','metal');
   for(let s=a+.5;s<c;s+=.95){const h=-.085,w=.12,l=.95;quad('#5c4a3a','wood',pos(s-w,o(s)-l,h),pos(s-w,o(s)+l,h),pos(s+w,o(s)+l,h),pos(s+w,o(s)-l,h))}}
  // bridge over Kurhausstrasse between two stone banks
  sweep(764,902,3,s=>[[-2,-4.2],[-2,.12],[-1.7,.12],[-1.7,-.12]],CONC,'stone');sweep(764,902,3,s=>[[1.7,-.12],[1.7,.12],[2,.12],[2,-4.2]].map(([o,h])=>[o,s>803&&s<841&&h<-1?-1:h]),CONC,'stone');
  soup.fix=1;delete soup.fix;
  for(const o of[-1.85,1.85]){for(const h of[.6,1.1])b.tube(Array.from({length:22},(_,i)=>pos(796+i*2.4,o,h)),.03,'#5a6462','metal',5);for(let s=796;s<848;s+=2.4){const p=pos(s,o);b.cyl(p[0],p[1]+.1,p[2],.035,.035,1,'#5a6462','metal',6)}}
  // halts: low platform, shelter, name, lamps
  const board=(n,x,y,z,ry)=>b.at(x,y,z,ry,()=>b.box(0,0,0,2.9,.5,.06,'#1c3f94','paint').text(n,0,.25,.035,{size:.2,color:'#fff'}));
  STOPS.forEach(([s,n],i)=>{const o=i===0?2.35:2.35,L=i===3?14:16;for(let k=0;k<8;k++)on(clamp(s-L/2+k*L/8+L/16,2,LEN-3),()=>b.box(0,-1.4,o+.15,L/8+.06,1.75,1.7,CONC,'stone').box(0,.35,o-.62,L/8+.06,.03,.14,'#f1efe6','matte'));
   if(i===0||i===3)return;on(s,()=>{b.box(0,.3,o+2,6,.1,2.2,CONC,'stone').box(0,-1.5,o+2,6,1.85,2.2,CONC,'stone');for(const x of[-2.7,2.7])b.box(x,.4,o+2.9,.1,2.6,.1,'#454b4c','metal').box(x,.4,o+1.2,.1,2.6,.1,'#454b4c','metal');b.box(0,3,o+2,6.2,.12,2.5,'#50585a','metal').box(0,.75,o+2.95,5.3,2.1,.03,'#bcd0d4','pane').box(0,.8,o+2.6,3.4,.07,.4,'#9a7448','wood').box(-1.3,.4,o+2.6,.07,.4,.35,'#454b4c','metal').box(1.3,.4,o+2.6,.07,.4,.35,'#454b4c','metal').box(0,2.9,o+2,4,.06,.12,'#fff0cf','glow');
    board(n,0,2.35,o+2.84,PI)
    });on(s-6.6,()=>{b.cyl(0,.3,o+.75,.05,.04,3.6,'#454b4c','metal',7).sphere(0,3.95,o+.75,.16,'#ffe3b0','glow',9)})});
  // cars: front towards +x, which is uphill
  const car=nr=>{const c=new kit.Builder(),L=14.4,H=1.32,oct=(w,h0,h1,x,l,col,mat)=>c.box(x,h0,0,l,h1-h0,w,col,mat);
   const side=(x0,x1,h0,h1,z,col,mat)=>c.box((x0+x1)/2,h0,z,x1-x0,h1-h0,.05,col,mat);
   // body with raked ends
   const e=L/2,prof=[[-e+.1,.42],[e-.1,.42],[e,1.2],[e-.12,1.75],[e-.75,3.1],[e-1,3.25],[-e+1,3.25],[-e+.75,3.1],[-e+.12,1.75],[-e,1.2]];c.slab(prof,H,H*2,RED,'paint');
   c.slab([[-e+1.1,3.24],[e-1.1,3.24],[e-1.6,3.4],[-e+1.6,3.4]],H-.12,H*2-.24,'#53585b','metal');
   for(const z of[-H-.012,H+.012]){side(-e+.75,e-.75,1.42,2.86,z,DARK,'glass');side(-e+.2,e-.2,1.18,1.25,z*1.004,GOLD,'gold');side(-e+.2,e-.2,.42,.62,z*1.002,'#3a3d40','metal');side(-e+1,e-1,2.95,2.99,z*1.004,GOLD,'gold');
    for(const x of[-3.1,3.1]){side(x-.72,x+.72,.62,2.95,z*1.01,RED2,'paint');for(const d of[-.35,.35])side(x+d-.29,x+d+.29,.95,2.75,z*1.03,'#2b363c','glass');side(x-.015,x+.015,.62,2.95,z*1.04,DARK,'metal')}
    for(const x of[-5.1,-1.2,1.2,5.1])side(x-.04,x+.04,1.42,2.86,z*1.012,RED2,'paint')}
   for(const s of[-1,1])c.at(s*e,0,0,s*PI/2,()=>{c.face([[-1.12,1.8,-.1],[1.12,1.8,-.1],[1.12,3,-.67],[-1.12,3,-.67]],DARK,'glass');c.face([[-.55,2.82,-.565],[.55,2.82,-.565],[.55,3.02,-.66],[-.55,3.02,-.66]],'#ffb347','light');for(const x of[-.9,.9])c.box(x,1.28,-.03,.34,.13,.1,'#fff6de','glow').box(x,1.12,-.03,.34,.09,.1,'#e02018','glow');c.box(0,.35,-.1,2.3,.3,.4,'#33373a','metal').box(0,1.0,.0,.9,.05,.06,GOLD,'gold')});
   for(const z of[-1,1])c.at(0,.92,z*(H+.045),z<0?PI:0,()=>c.text('Dolderbahn',0,.0,.02,{size:.24,color:'#e3c27a',font:'Georgia,serif',weight:400}).text(String(nr),5.6,0,.02,{size:.16,color:'#e3c27a'}));
   for(const x of[-4.2,4.2]){c.box(x,.18,0,2.6,.28,1.5,'#33373a','metal');for(const d of[-.85,.85])for(const z of[-.5,.5])c.at(x+d,.36,z,0,()=>c.at(0,0,0,0,()=>c.cyl(0,-.05,0,.33,.33,.1,'#6d7173','metal',14),1,PI/2))}
   c.box(1.2,3.4,0,2.2,.24,1.3,'#7b8184','metal').box(-3.4,3.4,0,1.8,.2,1.3,'#7b8184','metal');
   // pantograph
   for(const z of[-.35,.35])c.tube([[-.9,3.4,z],[-1.7,4.1,z*.8],[-.95,4.85,z*.6]],.03,'#3b3f42','metal',5);c.box(-.95,4.85,0,.12,.05,1.4,'#3b3f42','metal');
   const G=c.build();G.rotation.order='YXZ';return G};
  const cars=[car(1),car(2)];
  for(const k in soup){const[c,m]=k.split('|'),G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(new Float32Array(soup[k].flat()),3));G.computeVertexNormals();
   const n=G.attributes.normal.array;let up=0;b.geo(G,c,m)}
  const o=b.build();for(const c of cars)o.add(c);o.userData.bahn={cars,t:T0()};this.update(0,ctx,o);return o},
 update(dt,ctx,o){const u=o.userData.bahn;if(!u)return;u.t+=dt;if(window.__bahn!=null)u.t=window.__bahn;u.cars.forEach((c,i)=>{const t=(u.t+i*300)%600,going=t<300,s=going?up(t):down(t-300),f=q=>going?0:loop(q),a=pos(s-4.2,f(s-4.2)),b=pos(s+4.2,f(s+4.2));c.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);c.rotation.set(0,atan2(-(b[2]-a[2]),b[0]-a[0]),Math.atan2(b[1]-a[1],hypot(b[0]-a[0],b[2]-a[2])))})}};
