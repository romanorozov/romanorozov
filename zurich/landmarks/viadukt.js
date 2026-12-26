// Im Viadukt: the railway viaducts of 1894 in Zürich-West, two side by side: the upper one still carries trains, the lower Letten line is a path today; shops sit in the arches.
// Everything is built straight (x = distance along the line, z = distance to its north side, y = height above the lake) and then bent along the real axis.
import {AXIS,LETTEN,UNITS,TOP,LOW} from './viadukt-data.js';
import {mergeGeometries} from '../vendor/BufferGeometryUtils.js';
const X0=-883,Z0=-1610,{hypot,min,max,abs,PI,sin,cos,round}=Math;
const lerpT=(T,s)=>{if(s<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++)if(s<=T[i][0]){const a=T[i-1],b=T[i];return a[1]+(b[1]-a[1])*(s-a[0])/(b[0]-a[0])}return T.at(-1)[1]};
const Y=s=>lerpT(TOP,s),YL=s=>lerpT(LOW,s);
class Line{
 constructor(p){this.p=p;this.L=[0];for(let i=1;i<p.length;i++)this.L.push(this.L[i-1]+hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));this.len=this.L.at(-1);
  this.d=p.map((_,i)=>{const a=p[max(0,i-1)],b=p[min(p.length-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1]);return[(b[0]-a[0])/l,(b[1]-a[1])/l]})}
 at(s){const{p,L,d}=this;let i=1;while(i<p.length-1&&L[i]<s)i++;const t=(s-L[i-1])/(L[i]-L[i-1]),q=max(0,min(1,t)),dx=d[i-1][0]*(1-q)+d[i][0]*q,dz=d[i-1][1]*(1-q)+d[i][1]*q,l=hypot(dx,dz);return[p[i-1][0]+(p[i][0]-p[i-1][0])*t,p[i-1][1]+(p[i][1]-p[i-1][1])*t,dx/l,dz/l]}
 to(s,o){const[x,z,a,b]=this.at(s);return[x-b*o,z+a*o]}
 /** [distance along, offset to the north, how far beyond the ends] */
 find(x,z){let m=1e9,r=null;const{p,L}=this;for(let i=1;i<p.length;i++){const a=p[i-1],l=L[i]-L[i-1],ux=(p[i][0]-a[0])/l,uz=(p[i][1]-a[1])/l,u=(x-a[0])*ux+(z-a[1])*uz,t=max(0,min(l,u)),d=hypot(x-a[0]-ux*t,z-a[1]-uz*t);if(d<m){m=d;r=[L[i-1]+t,-uz*(x-a[0])+ux*(z-a[1]),abs(u-t)]}}return r}
}
const A=new Line(AXIS),B=new Line(LETTEN);
// ---- the plan: where each arch stands and what is in it ----
const NF=4.9,MF=-3.5,SF=-8.5,CLEAR=8;                                   // north face, face between the two viaducts, south face
const SPANS=[[21,46],[133,153.4],[319,344]];                              // truss bridges: Limmatstrasse, Heinrichstrasse, Josefstrasse
const BAYS=[];{const add=(a,b,k)=>BAYS.push({a,b,c:(a+b)/2,k});for(let i=0;i<9;i++)add(46+i*87/9,46+(i+1)*87/9,i<6?'markt':i===7?'open':'shop');
 const C=[...UNITS.map(u=>[u[0],'shop']),[457.8,'open'],[469.6,'open'],[551.3,'open']].sort((a,b)=>a[0]-b[0]);
 C.forEach(([c,k],i)=>{const p=C[i-1]?.[0],n=C[i+1]?.[0],w=p&&c-p<14?(c-p)/2:n-c<14?(n-c)/2:5;BAYS.push({a:c-w,b:n&&n-c<14?(c+n)/2:c+(c-p)/2,c,k})});for(let i=0;i<6;i++)add(631+i*10,641+i*10,'open')}
const SHOPS=[['Zum Speichenrad','velo'],['Brocki Bogen','moebel'],['Kaffee Gleisbett','cafe'],['Faden & Naht','mode'],['Wollspinnerei','mode'],['Ledermanufaktur Rüegg','schuh'],['Holzwurm Möbel','moebel'],['Blattwerk','blumen'],['Papier Peter','buch'],['Schienenstoss Bar','cafe'],['Sohle 9','schuh'],['Kletterlade','sport'],['Lampenfieber','lampen'],['Weinbogen','wein'],['Tonspur Platten','buch'],['Kinderkram','mode'],['Töpferei Lehm','moebel'],['Velowerk Letten','velo'],['Bogenschütz Sport','sport'],['Znünibeiz','cafe'],['Stoffwechsel','mode'],['Seifensieder','wein'],['Goldschmitte','lampen'],['Bücherbrugg','buch'],['Rösterei Dampf','cafe'],['Hutmacherei Filz','mode'],['Grünzeug','blumen'],['Atelier Kämpfer','moebel'],['Rahmenhandlung Eck','buch'],['Turnschuh Depot','schuh'],['Käse & Konsorten','wein'],['Werkstatt Nord','velo'],['Bogenlampe','lampen'],['Suppenküche Kelle','cafe'],['Zweithand','mode'],['Skischuh Service','sport'],['Kindertheater Kulisse','moebel'],['Tanzatelier','sport'],['Siebdruck Farbtopf','buch'],['Bar Prellbock','cafe'],['Tabak & Tee','wein'],['Gitarrenbau Saite','moebel']];
const TINT={velo:'#5b5a50',moebel:'#6e5234',cafe:'#7a4a26',mode:'#6d5a58',schuh:'#4f5a63',blumen:'#46603c',buch:'#5c4a38',sport:'#3f5a6b',lampen:'#7d6232',wein:'#5e2f2c',markt:'#80602f'};
const STUFF={velo:['#b8412f','#2f6f8a','#d9b23c','#22262a'],moebel:['#a87b4c','#c9a06a','#6b4a2c','#d8d0be'],cafe:['#d8d0be','#8a5a34','#e9e2d0','#3a2a20'],mode:['#c95f56','#2e4a63','#e2d6c0','#6f8a6a'],schuh:['#e8e4da','#b8412f','#2a2d30','#c08a4a'],blumen:['#d65a78','#e9c13f','#5d8a42','#f0e6e6'],buch:['#a83c32','#2d5a7a','#d9b860','#4d6b4a'],sport:['#e08a2a','#2a7aa8','#d8d8d4','#b8322e'],lampen:['#f0d9a0','#d8b060','#e8e4da','#a8742e'],wein:['#2f4a2f','#5a1f28','#c9a85a','#e2d6c0'],markt:['#c9402e','#e08a2a','#6f9a3c','#e9c13f']};
const LIME='#a3a096',LIME2='#b9b19c',CUT=['#bab5a7','#aca899','#c3beb0','#a5a194'],BLACK='#17191b',IRON='#3f4a48',CONC='#a3a098';
// ---- raising the engine's track and path to the surveyed height, collision with piers; once for every block that loads ----
let hooked=false;const WALLS=[];
const wall=(L,s0,o0,s1,o1)=>{const n=max(1,Math.ceil(abs(s1-s0)/10));for(let i=0;i<n;i++)WALLS.push([...L.to(s0+(s1-s0)*i/n,o0+(o1-o0)*i/n),...L.to(s0+(s1-s0)*(i+1)/n,o0+(o1-o0)*(i+1)/n)])};
function plan(){const pier=(a,b)=>{wall(A,a,NF,b,NF);wall(A,a,MF,a,NF);wall(A,b,MF,b,NF)};
 for(const q of BAYS){if(q.k==='open'){pier(q.a,q.c-4);pier(q.c+4,q.b)}else pier(q.a,q.b);
  if(q.a>155&&q.b<556){if(q.k==='open'){wall(A,q.a,SF,q.c-3.6,SF);wall(A,q.c+3.6,SF,q.b,SF)}else wall(A,q.a,SF,q.b,SF)}else if(q.k!=='open')wall(A,q.a,MF,q.b,MF)}
 for(const[a,b]of[[0,21],[153.4,158],[314.4,319],[344,349]]){pier(a,b);if(a>100)wall(A,a,SF,b,SF)}
 for(const o of[-2.7,2.3]){wall(B,0,o,22,o);wall(B,108,o,135,o)}for(let s=22;s<108;s+=9.6)for(const o of[-2.7,2.3])wall(B,s-1,o,s+1,o);
 wall(B,528,-2.7,574,-2.7);wall(B,553,2.3,574,2.3)}
function onTile(e,t){if(e!=='add'||t.viadukt)return;t.viadukt=1;
 // decks
 let q=0,dirty=false,mesh=null;t.g.traverse(o=>{if(o.geometry?.attributes.duv)mesh=o});const pos=mesh?.geometry.attributes.position;
 for(const d of t.decks||[]){const n=d.p.length>>1,low=d.name==='Lettenviadukt'&&d.p[0]<-795;if(low||d.c===16&&d.x1<-825&&d.x0>-1320&&d.z1>-1690&&d.z0<-1190)for(let i=0;i<n;i++){const f=(low?B:A).find(d.p[i*2],d.p[i*2+1]);if(!low&&(abs(f[1])>8||f[2]>1))continue;
   const y=low?YL(f[0]):Y(f[0]),dy=y-d.y[i];d.y[i]=y;if(pos)for(let k=0;k<8;k++)pos.array[(q+i*8+k)*3+1]+=dy-(low?.32:0);dirty=true}
  if(low){d.w=4.5;d.x0-=2;d.x1+=2;d.z0-=2;d.z1+=2}q+=n*8}
 if(dirty&&pos){pos.needsUpdate=true;mesh.geometry.computeVertexNormals();mesh.geometry.computeBoundingSphere();mesh.geometry.computeBoundingBox()}
 // walls: the shop boxes of the survey make way for the piers and shop fronts built here
 const S=t.solid;if(!S||!t.grid)return;const inside=(x,z)=>{if(x>-935||x<-1300||z<-1600||z>-1255)return false;const f=A.find(x,z);return f[0]>150&&f[0]<634&&f[1]>-12.4&&f[1]<6.6&&f[2]<1};
 for(let n=0;n<S.length;n+=4)if(inside(S[n],S[n+1])&&inside(S[n+2],S[n+3]))S[n]=S[n+1]=S[n+2]=S[n+3]=1e6;
 const mine=WALLS.filter(w=>Math.floor((w[0]+w[2])/500)===t.i&&Math.floor((w[1]+w[3])/500)===t.j);if(!mine.length)return;
 const N=new Float32Array(S.length+mine.length*4);N.set(S);mine.forEach((w,k)=>{const n=S.length+k*4;N.set(w,n);const l=hypot(w[2]-w[0],w[3]-w[1]),m=Math.ceil(l/4)||1,seen=new Set();for(let e=0;e<=m;e++){const c=Math.floor((w[0]+(w[2]-w[0])*e/m)/8)*65536+Math.floor((w[1]+(w[3]-w[1])*e/m)/8);if(seen.has(c))continue;seen.add(c);let G=t.grid.get(c);G||t.grid.set(c,G=[]);G.push(n)}});t.solid=N}

export default{id:'viadukt',name:'Im Viadukt',x:X0,z:Z0,y:0,radius:1300,hide:[...UNITS.map(u=>({id:u[1]})),{id:'E0810FEE'}],
async build(ctx,kit){
 this._n=kit.U.night;const T=kit.THREE,W=ctx.world;await W.exact(-1100,-1480);await W.exact(-883,-1610);if(!hooked){hooked=true;plan();W.onTile(onTile)}
 const g0=(L,s,o)=>W.terrain(...L.to(s,o)),R=kit.rng('viadukt'),pick=a=>a[R()*a.length|0];
 // signs share one picture
 const cv=document.createElement('canvas');cv.width=cv.height=2048;const cx=cv.getContext('2d');cx.fillStyle=BLACK;cx.fillRect(0,0,2048,2048);cx.textAlign='center';cx.textBaseline='middle';let ns=0;const FONT=['700 62px "Helvetica Neue",Arial,sans-serif','500 60px Georgia,serif','700 58px "Courier New",monospace','italic 600 62px Georgia,serif'],SIGN={},sp=[],su=[],sn=[];
 const sign=(b,str,x,y,z,w,col='#f2ead8',f)=>{let k=SIGN[str];if(k==null){k=SIGN[str]=ns++;cx.fillStyle=col;cx.font=FONT[f??k%4];cx.fillText(str,(k%3+.5)*682,(k/3|0)*96+49,640)}const u0=(k%3)/3,v1=1-(k/3|0)*96/2048,h=w*96/682,u1=u0+.333,v0=v1-96/2048,n=new T.Vector3(0,0,1).transformDirection(b.m);
  for(const[a,c,u,v]of[[-w/2,0,u0,v0],[w/2,0,u1,v0],[w/2,h,u1,v1],[-w/2,0,u0,v0],[w/2,h,u1,v1],[-w/2,h,u0,v1]]){const p=new T.Vector3(x+a,y+c,z).applyMatrix4(b.m);sp.push(b.line,p.x,p.y,p.z);sn.push(n.x,n.y,n.z);su.push(u,v)}};
 const a=new kit.Builder(),b=new kit.Builder(),c=new kit.Builder();a.line=A;b.line=B;c.line=null;
 // light parts: only the sides of a box that can be seen (f front, b back, l left, r right, t top), and flat two-sided bars for railings
 const lb=(q,x,y,z,w,h,d,col,mat,sides='flrt')=>{const l=x-w/2,r=x+w/2,u=y+h,f=z+d/2,b=z-d/2,F={f:[[l,y,f],[r,y,f],[r,u,f],[l,u,f]],b:[[r,y,b],[l,y,b],[l,u,b],[r,u,b]],l:[[l,y,b],[l,y,f],[l,u,f],[l,u,b]],r:[[r,y,f],[r,y,b],[r,u,b],[r,u,f]],t:[[l,u,f],[r,u,f],[r,u,b],[l,u,b]]};for(const k of sides)q.face(F[k],col,mat);return q};
 const lean=(q,sides='flrt')=>{const o={box:(x,y,z,w,h,d,col,mat)=>(lb(q,x,y,z,w,h,d,col,mat,sides),o)};return o};
 const bar=(q,A,B,t,col)=>{const Q=[[A[0],A[1]-t,A[2]],[B[0],B[1]-t,B[2]],[B[0],B[1]+t,B[2]],[A[0],A[1]+t,A[2]]];q.face(Q,col,'matte').face([...Q].reverse(),col,'matte')};
 const arch=(m,w,spr,rise,k=14)=>=>{const p=[];for(let i=0;i<=k;i++){const t=i/k*PI;p.push([m+cos(t)*w/2,spr+sin(t)*rise])}return p};
 // one bay of masonry: a slab with an arched hole, ring of cut stones on the faces given
 const masonry=(q,s0,s1,m,w,g,spr,rise,yt,z0,z1,faces)=>{const h=[...arch(m,w,spr,rise),[m-w/2,g-1.4],[m+w/2,g-1.4]];q.slab([[s0,g-1.5],[s1,g-1.5],[s1,yt(s1)],[s0,yt(s0)]],z1,z1-z0,LIME,'stone',[h]);
  for(const[z,d]of faces){const n=13,P=(t,e)=>[m+cos(t)*(w/2+e),spr+sin(t)*(rise+e),z+d*.07];for(let i=0;i<n;i++){const t0=i/n*PI,t1=(i+1)/n*PI-.014,e=i===6?.82:.62,Q=[P(t0,0),P(t0,e),P(t1,e),P(t1,0)];q.face(d>0?Q:Q.reverse(),CUT[i*7%4],'matte');const o=[P(t0,e),P(t1,e)],r=[...o.map(p=>[p[0],p[1],z]).reverse()];q.face(d>0?[o[0],r[1],r[0],o[1]]:[o[1],r[0],r[1],o[0]],CUT[i%4],'matte')}
   for(const e of[-1,1])q.box(m+e*(w/2+.3),spr-.32,z+d*.03,.75,.32,.14,CUT[0],'matte')}};
 // a black steel shop front, facing +z; the street floor is a real little room
 const front=(q,w,spr,rise,kind,name,{lunette=true,door=(R()*3|0)}={})=>{const Q=lean(q),G2=lean(q,'ft'),H=3.05,cr=spr+rise,half=y=>y<=spr?w/2:w/2*Math.sqrt(max(0,1-((y-spr)/rise)**2)),bw=.09,D=1.9;const C1=STUFF[kind];
  q.box(0,0,-D-.1,w,H+.1,.1,TINT[kind],'light').box(0,-.02,-D/2,w,.05,D,'#6f675a').box(0,H,-D/2,w,.06,D,'#2a2725').box(-w/2+.05,0,-D/2,.08,H,D,TINT[kind]).box(w/2-.05,0,-D/2,.08,H,D,TINT[kind]);
  for(let y=.7;y<2.5;y+=.75){G2.box(0,y,-D+.22,w-1,.05,.4,'#3b322a');for(let x=-w/2+.8;x<w/2-.7;x+=.5+R()*.35)G2.box(x,y+.05,-D+.24,.22+R()*.2,.2+R()*.32,.22,pick(C1))}
  if(kind==='velo')for(const x of[-2.4,1.9]){for(const e of[-.5,.5])q.torus(x+e,.42,-.55,.33,.025,'#1b1d1f','matte',14);q.tube([[x-.5,.42,-.55],[x-.15,.85,-.55],[x+.38,.85,-.55],[x+.5,.42,-.55]],.025,pick(C1),'paint',4).tube([[x-.15,.95,-.55],[x,.42,-.55],[x+.38,.85,-.55]],.025,C1[0],'paint',4)}
  else if(kind==='mode')for(const x of[-2.7,-1.7,2.3]){q.cyl(x,0,-.6,.18,.05,.75,'#ded6c8','matte',6).cyl(x,.75,-.6,.26,.17,.75,pick(C1),'matte',8).sphere(x,1.68,-.6,.12,'#ded6c8','matte',7)}
  else if(kind==='cafe'||kind==='wein')q.box(1.2,0,-1.1,3.2,1.05,.5,'#4a3526','wood').box(1.2,1.05,-1.1,3.3,.05,.6,'#c9b48a');
  else if(kind==='blumen')for(let x=-3.2;x<3.3;x+=.8)q.cyl(x,0,-.5,.14,.2,.4,'#6b6f70','matte',7).sphere(x,.62,-.5,.27,pick(C1),'matte',6);
  else q.box(-1.6,0,-.7,1.9,.5,.7,pick(C1),'wood').box(2.1,0,-.7,1.2,.85,.6,pick(C1),'wood');
  for(const x of[-2.4,0,2.4])q.cone(x,2.35,-.9,.2,.18,'#ffd89a','light',7);
  q.face([[-w/2,.1,0],[w/2,.1,0],[w/2,H,0],[-w/2,H,0]],'#b9cfd0','pane').box(0,-.3,0,w,.42,.14,BLACK,'paint');
  for(let i=0;i<=5;i++)Q.box((i/5-.5)*(w-bw),0,0,bw,H,.14,BLACK,'paint');const dx=(door-1)*w*.4;Q.box(dx,2.2,.02,w/5,.09,.16,BLACK,'paint').box(dx,0,.02,.07,2.2,.13,BLACK,'paint').box(dx-.14,.85,.12,.035,.6,.035,'#c9c4b8','metal').box(dx+.14,.85,.12,.035,.6,.035,'#c9c4b8','metal').box(dx,-.02,.45,w/5+.2,.06,.8,'#55534d');
  const ww=2*half(H+.7)-.1;q.box(0,H,0,min(w,ww+.5),.75,.2,BLACK,'paint');if(name)sign(q,name,0,H+.06,.115,min(4.5,ww-.3));
  if(lunette&&cr>H+1.6){const p=[],y0=H+.75;if(y0<spr){p.push([-w/2,y0],[w/2,y0]);p.push(...arch(0,w,spr,rise,12))}else{const t0=Math.asin((y0-spr)/rise);for(let i=0;i<=12;i++){const t=t0+(PI-2*t0)*i/12;p.push([cos(t)*w/2,spr+sin(t)*rise])}}
   q.slab(p,-.1,.06,'#33434d','glass');for(const f of[-.3,-.1,.1,.3]){const x=f*w,t=spr+rise*Math.sqrt(1-(x/(w/2))**2);Q.box(x,y0,0,.07,t-y0,.1,BLACK,'paint')}for(let y=y0+1.6;y<cr-.6;y+=1.7)Q.box(0,y,0,2*half(y),.07,.11,BLACK,'paint')}
  };
 const table=(q,x,z,g,col,sun)=>{const Q=lean(q,'fblrt'),L=lean(q,'fblr');q.cyl(x,g,z,.03,.03,.72,'#2b2e30','metal',4).cyl(x,g+.72,z,.36,.36,.03,'#cfc7b5','matte',7);for(const e of[-1,1]){const X=x+e*.62;Q.box(X,g+.43,z,.38,.04,.38,col,'paint').box(X+e*.18,g+.47,z,.03,.4,.36,col,'paint');for(const f of[-.16,.16])L.box(X+f,g,z-.15,.025,.43,.025,'#2b2e30').box(X+f,g,z+.15,.025,.43,.025,'#2b2e30')}if(sun)q.cyl(x,g+.7,z,.025,.025,1.75,'#d8d2c4','matte',5).cone(x,g+2.2,z,1.25,.42,sun,'matte',8)};
 const planter=(q,x,z,g)=>{q.box(x,g-.1,z,1,.6,.45,'#4b4a45','wood');for(let i=0;i<4;i++)q.sphere(x-.35+i*.23,g+.62+R()*.1,z+(R()-.5)*.1,.2,pick(['#4f6e35','#6a8440','#3f5c30']),'leaf',5)};
 // ---- the upper viaduct ----
 const cap=s=>Y(s)-.62;let n=0;
 for(const q of BAYS){const g=g0(A,q.c,1),w=min(CLEAR,q.b-q.a-1.7),rise=w/2,cr=Y(q.c)-2,spr=cr-rise;masonry(a,q.a,q.b,q.c,w,g,spr,rise,cap,MF,NF,[[NF,1],[MF,-1]]);q.g=g;
  if(q.k==='open'){for(const e of[-1,1])a.box(q.c+e*(w/2-.14),spr-.2,.7,.12,.12,1.1,'#fff1cf','light');continue}
  const S=q.k==='markt'?['Markthalle','markt']:SHOPS[n++%SHOPS.length];a.at(q.c,g+.06,NF-.55,()=>front(a,w,spr-g-.06,rise,S[1],S[0]));
  a.at(q.c,g,MF+.4,PI,()=>a.slab([...arch(0,w,spr-g,rise,14),[-w/2,q.c>580?3.7:0],[w/2,q.c>580?3.7:0]],-.2,.1,'#2c383e','glass'));
  for(const f of[-.3,-.1,.1,.3])a.box(q.c+f*w,q.c>580?g+3.7:g,MF+.36,.07,spr-(q.c>580?g+3.7:g)+rise*Math.sqrt(1-f*f*4),.1,BLACK,'paint');
  if(q.c>580){const S=SHOPS[(n+9)%SHOPS.length];a.at(q.c,g+.06,MF+.62,PI,()=>front(a,w,spr-g-.06,rise,S[1],S[0],{lunette:false}))}
  const gn=g0(A,q.c,NF+1.2);if(S[1]==='cafe'||q.k==='markt'){const col=pick(['#a83a2c','#33566a','#d0a63a','#e4ddcc']);for(const x of[-2.9,-.9,1.1,3.1])if(R()<.8)table(a,q.c+x,NF+1.25,gn,col,q.k==='markt'&&R()<.5?'#e6dcc4':0)}
  else{planter(a,q.c+3.3*(R()<.5?-1:1),NF+.45,gn);if(R()<.55){a.at(q.c+(R()-.5)*3,gn,NF+1.1,.2,()=>{for(const e of[-1,1])a.at(0,0,e*.17,0,()=>a.box(0,0,0,.6,.95,.03,'#2a2d2c'),1,-e*.17);a.box(0,.93,0,.62,.04,.1,'#8a6a42','wood')})}}
  // lamp over the pier
  a.box(q.a,g+3.6,NF+.14,.16,.3,.2,'#26292a','metal').box(q.a,g+3.52,NF+.16,.12,.08,.14,'#ffdf9e','glow')}
 // solid blocks between arches and bridges
 for(const[s0,s1]of[[-1,21],[153.4,157.95],[314.45,319],[344,349]]){const st=(s1-s0)/Math.ceil((s1-s0)/6);for(let s=s0;s<s1-.01;s+=st){const m=s+st/2,g=min(g0(A,m,NF),g0(A,m,-6),g0(A,m,MF))-2;a.slab([[s,g],[s+st,g],[s+st,cap(s+st)],[s,cap(s)]],NF,NF-MF,LIME,'stone')}
  const e=s0<0?s1-1.2:s1-(s1-s0)/2;a.box(e,cap(e)-1.1,.7,min(2.4,s1-s0-.4),.35,NF-MF+.3,CUT[0],'matte')}
 a.at(155.7,0,NF+.09,()=>{a.box(0,1.1,-.02,4.1,.75,.06,BLACK,'paint');sign(a,'Im Viadukt',0,1.18,.03,4,'#ffffff',0)});a.at(346.5,0,NF+.09,()=>{a.box(0,1.1,-.02,4.1,.75,.06,BLACK,'paint');sign(a,'Im Viadukt',0,1.18,.03,4,'#ffffff',0)});
 // truss bridges over the streets
 const truss=(q,s0,s1,z,y0,h,nb,sec=.2)=>{const p=(s1-s0)/nb,t=.12;for(let i=0;i<nb;i++){const x=s0+i*p,f=y0(x),f2=y0(x+p);for(const e of[0,h])q.tube([[x,f+e,z],[x+p,f2+e,z]],sec*.75,IRON,'paint',4);q.box(x,f,z,t,h,.16,IRON,'paint');q.tube(i<nb/2?[[x,f+h,z],[x+p,f2,z]]:[[x,f,z],[x+p,f2+h,z]],sec*.42,IRON,'paint',3).tube(i<nb/2?[[x,f,z],[x+p,f2+h,z]]:[[x,f+h,z],[x+p,f2,z]],sec*.25,IRON,'paint',3);for(const e of[0,h])q.box(x,f+e-.24,z,.6,.48,.07,'#48544f','paint')}q.box(s1,y0(s1),z,t,h,.16,IRON,'paint')};
 for(const[s0,s1]of SPANS){const N=8;for(const z of[-3,.7,4.4])truss(a,s0-.5,s1+.5,z,s=>Y(s)-3.3,2.6,N);for(let i=0;i<=N;i++){const s=s0+(s1-s0)*i/N;a.box(s,Y(s)-1.05,.7,.22,.38,7.7,IRON,'paint').tube([[s,Y(s)-3.2,-3],[s,Y(s)-1,.7],[s,Y(s)-3.2,4.4]],.05,IRON,'paint',3)}
  for(const e of[s0,s1])a.box(e+(e===s0?-.7:.7),Y(e)-3.8,.7,1.4,.36,8.3,CUT[1],'matte')}
 // trackbed, cornice, service walkways on brackets, railings
 for(let s=0;s<690;s+=5){const s1=s+5,m=s+2.5,slope=(z0,z1,t0,t1,col,mat)=>{const y=[Y(s),Y(s1)];a.face([[s,y[0]+t1,z1],[s1,y[1]+t1,z1],[s1,y[1]+t1,z0],[s,y[0]+t1,z0]],col,mat).face([[s,y[0]+t0,z1],[s1,y[1]+t0,z1],[s1,y[1]+t1,z1],[s,y[0]+t1,z1]],col,mat).face([[s1,y[1]+t0,z0],[s,y[0]+t0,z0],[s,y[0]+t1,z0],[s1,y[1]+t1,z0]],col,mat).face([[s1,y[1]+t0,z1],[s,y[0]+t0,z1],[s,y[0]+t0,z0],[s1,y[1]+t0,z0]],col,mat)};
  slope(-2.9,4.3,-.7,-.03,'#5c544b','stone');slope(4.3,4.62,-.62,.42,CONC,'matte');slope(-3.22,-2.9,-.62,.42,CONC,'matte');slope(4.62,5.12,-1,-.62,CUT[1],'matte');slope(-3.72,-3.22,-1,-.62,CUT[1],'matte');
  if(s>20&&s<632)for(const[z0,z1,o,f]of[[5.12,6.5,6.44,NF],[-5.6,-3.72,-5.54,MF]]){slope(z0,z1,-.86,-.7,CONC,'matte');const y=Y(s)-.7;for(const x of[s,s+2.5]){const v=Y(x)-.7;lb(a,x,v,o,.05,1.05,.05,'#4c5552','matte','fblr');a.tube([[x,v-.2,o],[x,v-1.25,f]],.05,IRON,'paint',3)}for(const h of[.35,.7,1.05])bar(a,[s,y+h,o],[s1,Y(s1)-.7+h,o],.024,'#4c5552')}}
 // ---- the lower viaduct beside it: the old Letten line, a path for walkers and bicycles ----
 const capL=s=>YL(s+3)-.12,path=(q,s0,s1,z0,z1,yl)=>{for(let s=s0;s<s1-.01;s+=(s1-s0)/Math.ceil((s1-s0)/4.5)){const e=s+(s1-s0)/Math.ceil((s1-s0)/4.5),y=yl(s),y1=yl(e);q.face([[s,y,z1],[e,y1,z1],[e,y1,z0],[s,y,z0]],'#8f897c','stone').face([[e,y1-.45,z1],[s,y-.45,z1],[s,y-.45,z0],[e,y1-.45,z0]],'#7b7a74','matte')}};
 const edge=(q,s0,s1,z,yl,out)=>{const n=Math.ceil((s1-s0)/4.8),st=(s1-s0)/n;for(let i=0;i<n;i++){const s=s0+i*st,e=s+st,m=(s+e)/2,y=yl(s),y1=yl(e),p=(x,h,o)=>[x,(x===s?y:y1)+h,z+o*out];const L=[[.22,-.42,-.12],[.22,.16,.16],[-.14,.16,.16],[-.14,-.12,-.42]];
    const F=(k,u,v)=>{const Q=[p(s,...u),p(e,...u),p(e,...v),p(s,...v)];q.face(out>0===!k?Q:Q.reverse(),CUT[1],'matte')};F(0,[-.42,.22],[.16,.22]);F(0,[.16,.22],[.16,-.14]);F(0,[.16,-.14],[-.02,-.14]);
    for(let x=s;x<e-.1;x+=st/2)lb(q,x,yl(x)+.16,z,.05,.98,.05,'#39423f','matte','fblr');for(const h of[.5,.8,1.1])bar(q,[s,y+h,z],[e,y1+h,z],.022,'#39423f')}};
 let ls=5;for(const q of BAYS){if(q.a<155||q.b>556)continue;const g=g0(A,q.c,SF-.6),top=capL(q.c);const w=q.k==='open'?7.2:min(7.8,q.b-q.a-1.9),cr=top-.75,rise=min(3.1,cr-g-2.2);
  if(cr-g>4.6){masonry(a,q.a,q.b,q.c,w,g,cr-rise,rise,capL,SF,MF-.01,[[SF,-1]]);if(q.k==='shop'){const S=SHOPS[(ls+=3)%SHOPS.length];a.at(q.c,g+.05,SF+.6,PI,()=>front(a,w,cr-rise-g-.05,rise,S[1],R()<.5?S[0]:'',{lunette:true}));if(S[1]==='cafe')for(const x of[-2.6,-.4,2])table(a,q.c+x,SF-1.6,g0(A,q.c,SF-1.6),pick(['#a83a2c','#33566a','#d0a63a']),'#e6dcc4');else if(R()<.6)planter(a,q.c-2.6,SF-.5,g)}}
  else a.slab([[q.a,g-1.5],[q.b,g-1.5],[q.b,capL(q.b)],[q.a,capL(q.a)]],MF-.01,MF-SF-.01,LIME,'stone');a.box(q.a,g+3.4,SF-.14,.16,.3,.2,'#26292a','metal').box(q.a,g+3.32,SF-.16,.12,.08,.14,'#ffdf9e','glow')}
 for(const[s0,s1]of[[153.4,157.95],[314.45,319],[344,349]]){const g=g0(A,s0,SF)-1.5;a.slab([[s0,g],[s1,g],[s1,capL(s1)],[s0,capL(s0)]],MF-.01,MF-SF-.01,LIME,'stone')}
 path(a,153.4,525,SF+.1,MF+.02,s=>YL(s+2));edge(a,153.4,318.8,SF+.2,s=>YL(s+2),-1);edge(a,344.2,525,SF+.2,s=>YL(s+2),-1);
 truss(a,319,344,SF+.2,s=>YL(s+2)-.75,1.95,10,.16);truss(a,319,344,MF-.25,s=>YL(s+2)-.75,1.95,10,.16);for(let s=319;s<=344;s+=2.5)a.box(s,YL(s+2)-.82,-6,.2,.38,4.7,IRON,'paint');
 for(let s=168;s<515;s+=6.5+R()*9){if(s>316&&s<347)continue;const y=YL(s+2);for(let k=0;k<5;k++)a.cone(s+R()*1.8,y-.02,MF-.16-R()*.2,.09+R()*.1,.16+R()*.4,pick(['#5d7a3a','#7b8a45','#48662f','#8a9150']),'leaf',5)}
 for(const s of[186,232,288,372,410,466,500]){const y=YL(s+2);a.box(s,y+.42,MF-.62,1.7,.06,.42,'#8b6a43','wood').box(s,y+.62,MF-.36,1.7,.4,.05,'#8b6a43','wood');for(const e of[-.7,.7])a.box(s+e,y,MF-.6,.06,.44,.4,'#2d3231')}
 // where it swings away towards the Limmat it stands alone
 const yb=s=>YL(s),cb=s=>YL(s)-.12;{const N0=22,N1=108,nb=9,st=(N1-N0)/nb;for(let i=0;i<nb;i++){const s=N0+i*st,m=s+st/2,g=g0(B,m,0),cr=cb(m)-.75,rise=min(3.1,max(1.2,cr-g-2.2));masonry(b,s,s+st,m,7.6,g,cr-rise,rise,cb,-2.7,2.3,[[-2.7,-1],[2.3,1]])}
  for(const[s0,s1]of[[.5,22],[108,135]])for(let s=s0;s<s1-.01;s+=(s1-s0)/4){const e=s+(s1-s0)/4,g=min(g0(B,s,-2.7),g0(B,e,-2.7),g0(B,s,2.3))-1.5;b.slab([[s,g],[e,g],[e,cb(e)],[s,cb(s)]],2.3,5,LIME,'stone')}
  path(b,.5,155.6,-2.6,2.2,yb);edge(b,1,135,-2.5,yb,-1);edge(b,1,135,2.1,yb,1);
  truss(b,135.2,155.4,-2.5,s=>yb(s)-.75,1.95,8,.16);truss(b,135.2,155.4,2.1,s=>yb(s)-.75,1.95,8,.16);for(let s=135.2;s<155.5;s+=2.52)b.box(s,yb(s)-.82,-.2,.2,.38,4.5,IRON,'paint')}
 // and at its western end a ramp comes down to the street
 {const s0=526.6,s1=580,k=13,st=(s1-s0)/k;for(let i=0;i<k;i++){const s=s0+i*st,e=s+st,g=min(g0(B,s,-2.7),g0(B,e,2.3))-1.2;b.slab([[s,g],[e,g],[e,yb(e)-.12],[s,yb(s)-.12]],2.3,5,LIME,'stone')}path(b,s0-.6,s1+2,-2.6,2.2,yb);edge(b,s0,576,-2.5,yb,-1);edge(b,558,576,2.1,yb,1)}
 // ---- the market hall where the two lines part: its front towards the park ----
 {const x=24.05+5.4,z=-16.2+-2.9,g=W.terrain(X0+x+3,Z0+z-1);c.at(x,g,z,Math.atan2(.945,-.326),()=>{for(let i=0;i<6;i++){const X=-9.6+i*3.84;c.box(X,.12,.12,3.7,3.3,.05,'#38474c','glass');c.box(X-1.9,0,.18,.1,3.5,.14,BLACK,'paint').box(X,2.35,.18,3.7,.07,.1,BLACK,'paint');if(i===2||i===3)c.box(X,0,.2,.08,2.35,.12,BLACK,'paint').box(X-.16,.9,.3,.04,.6,.04,'#c9c4b8','metal').box(X+.16,.9,.3,.04,.6,.04,'#c9c4b8','metal')}
   c.box(11.5,0,.18,.1,3.5,.14,BLACK,'paint').box(0,3.42,.8,23.4,.16,1.7,BLACK,'paint').box(0,0,.1,23.2,.14,.2,BLACK,'paint');sign(c,'MARKTHALLE',0,3.75,.26,8.5,'#ffffff',0);
   for(let i=0;i<4;i++){const X=-8.4+i*5.4;c.box(X,.72,4.4,3.4,.06,.75,'#a3794a','wood');for(const e of[-.72,.72])c.box(X,.43,4.4+e,3.4,.05,.3,'#a3794a','wood');for(const e of[-1.4,1.4])c.box(X+e,0,4.4,.07,.72,.6,'#2b2e30').box(X+e,0,4.4,.07,.43,1.6,'#2b2e30')}
   for(const X of[-10.8,-3.6,3.6,10.8])c.cyl(X,0,6.4,.05,.04,3.6,'#2b2e30','metal',6);for(let i=0;i<3;i++){const X=-10.8+i*7.2,pt=[];for(let k=0;k<=8;k++){const t=k/8;pt.push([X+7.2*t,3.55-.6*4*t*(1-t),6.4]);if(k%2)c.sphere(pt[k][0],pt[k][1]-.08,6.4,.07,'#ffd48a','light',5)}c.tube(pt,.012,'#1a1a1a','matte',3)}
   for(const[X,k]of[[-7,0],[7,1]])c.at(X,0,2.1,()=>{c.box(0,.5,0,2.6,.08,1,'#8b6a43','wood').box(-1.2,0,0,.07,.5,.9,'#5c452c','wood').box(1.2,0,0,.07,.5,.9,'#5c452c','wood');for(let i=0;i<5;i++){c.box(-1.02+i*.51,.58,0,.46,.16,.86,'#b08c5c','wood');for(let e=0;e<5;e++)c.sphere(-1.18+i*.51+(e%2)*.2,.77,-.3+e*.15,.095,STUFF.markt[(i+k)%4],'matte',5)}})})}
 // ---- bend it ----
 cx.getImageData(0,0,1,1);const G=new T.Group();
 const block=kit.patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.95}),{vhead:'attribute vec3 lp;attribute vec3 ln;varying vec3 vL;varying vec3 vN2;\n',vert:'vL=lp;vN2=ln;',head:'varying vec3 vL;varying vec3 vN2;\n',color:`{vec3 k=abs(vN2);vec2 q=k.y>.35&&k.z<.5?vec2(vL.z,vL.x*1.25):k.x>k.z?vec2(vL.z,vL.y):vec2(vL.x,vL.y);
   float ch=.42,r=floor(q.y/ch);float o=h31(vec3(r,3.,7.));q.x+=o*3.;float cw=.62+.3*h31(vec3(r,9.,1.));float i=floor(q.x/cw+.28*sin(r*2.3));vec2 f=vec2(fract(q.x/cw+.28*sin(r*2.3))*cw,fract(q.y/ch)*ch);
   float far=clamp(1.-length(wp-cameraPosition)/110.,0.,1.);float e=min(min(f.x,cw-f.x),min(f.y,ch-f.y))+.022*(n3(vec3(q*9.,1.))-.5);float s=h31(vec3(i,r,5.));
   if(k.y<.9||vN2.y<0.){diffuseColor.rgb*=.78+.34*s*(.4+.6*far);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.03,.98,.9),step(.7,fract(s*7.)));diffuseColor.rgb*=.8+.4*n3(vec3(q*5.,s*9.));diffuseColor.rgb*=1.-.42*far*(1.-smoothstep(.008,.035,e));
    float d=n3(vec3(q.x*.5,q.y*.12,2.));diffuseColor.rgb*=1.-.3*smoothstep(.5,.85,d);diffuseColor.rgb*=.75+.25*smoothstep(-2.6,-.4,vL.y);}}`});
 const bend=(L,pos,nor)=>{for(let i=0;i<pos.length;i+=3){if(!L){continue}const[x,z,dx,dz]=L.at(pos[i]),o=pos[i+2],nx=nor[i],nz=nor[i+2];pos[i]=x-dz*o-X0;pos[i+2]=z+dx*o-Z0;nor[i]=dx*nx-dz*nz;nor[i+2]=dz*nx+dx*nz}};
 const all={};for(const q of[a,b,c]){const gs=q.geometries();for(const k in gs){const e=gs[k],p=e.attributes.position.array,m=e.attributes.normal.array;if(k==='stone'){e.setAttribute('lp',new T.BufferAttribute(p.slice(),3));e.setAttribute('ln',new T.BufferAttribute(m.slice(),3))}bend(q.line,p,m);(all[k]??=[]).push(e)}}
 const pane=kit.patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.12,metalness:.45}),{emit:'totalEmissiveRadiance+=vec3(1.,.66,.34)*uNight*(.1+.26*n3(wp*vec3(.35,.5,.35)));'});   // tall glass above the shops: a soft light behind it after dark
 for(const k in all){const e=mergeGeometries(all[k]),m=new T.Mesh(e,k==='stone'?block:k==='glass'?pane:kit.MAT[k]);m.castShadow=!['pane','light','glow'].includes(k);m.receiveShadow=k!=='pane';G.add(m)}
 // signs
 {const P=[],N=[];for(let i=0,j=0;i<sp.length;i+=4,j+=3){const p=[sp[i+1],sp[i+2],sp[i+3]],m=[sn[j],sn[j+1],sn[j+2]];bend(sp[i],p,m);P.push(...p);N.push(...m)}const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(P,3));e.setAttribute('normal',new T.Float32BufferAttribute(N,3));e.setAttribute('uv',new T.Float32BufferAttribute(su,2));const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;
  const m=new T.MeshStandardMaterial({map:t,emissiveMap:t,emissive:'#ffffff',emissiveIntensity:.15,roughness:.5});const h=new T.Mesh(e,m);h.receiveShadow=true;G.add(h);G.userData.signs=m}
 return G},
update(dt,ctx,obj){const m=obj.userData.signs;if(m)m.emissiveIntensity=.12+(this._n?.value??0)*.9}
};
