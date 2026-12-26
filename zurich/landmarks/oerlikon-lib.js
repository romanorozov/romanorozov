// Shared by the Hallenstadion and the open racing track: draws the official shapes and finds their walls.
import {SHAPES} from './oerlikon-data.js';
export const G0=22.53;
/** triangles of a shape; roof(cx,cy,cz,slope) and wall(cx,cy,cz) return [colour, material] or null to leave out */
export function shape(b,name,wall,roof){const S=SHAPES[name],B=new Map();for(let i=0;i<S.length;i+=9){const p=[0,3,6].map(k=>[S[i+k],S[i+k+1],S[i+k+2]]),[a,c,d]=p;
 const n=[(c[1]-a[1])*(d[2]-a[2])-(c[2]-a[2])*(d[1]-a[1]),(c[2]-a[2])*(d[0]-a[0])-(c[0]-a[0])*(d[2]-a[2]),(c[0]-a[0])*(d[1]-a[1])-(c[1]-a[1])*(d[0]-a[0])],l=Math.hypot(...n);if(l<1e-3)continue;
 const m=[0,1,2].map(k=>(a[k]+c[k]+d[k])/3),r=n[1]/l>.2?roof(...m,n[1]/l):wall(...m);if(!r)continue;const k=r.join();(B.get(k)??B.set(k,[]).get(k)).push(...p)}
 for(const[k,p]of B){const[c,m]=k.split(',');b.face(p,c,m)}return b}
/** upright walls of a shape as {a,b,y0,y1,l,ry,x,z}, front towards +z after turning by ry */
export function walls(name){const S=SHAPES[name],M=new Map();for(let i=0;i<S.length;i+=9){const p=[0,3,6].map(k=>[S[i+k],S[i+k+1],S[i+k+2]]),[a,c,d]=p;
 let nx=(c[1]-a[1])*(d[2]-a[2])-(c[2]-a[2])*(d[1]-a[1]),ny=(c[2]-a[2])*(d[0]-a[0])-(c[0]-a[0])*(d[2]-a[2]),nz=(c[0]-a[0])*(d[1]-a[1])-(c[1]-a[1])*(d[0]-a[0]);const l=Math.hypot(nx,ny,nz);if(l<1e-3||Math.abs(ny/l)>.15)continue;nx/=l;nz/=l;
 let e=[a,c],q=-1;for(const[u,v]of[[a,c],[c,d],[d,a]]){const w=Math.hypot(u[0]-v[0],u[2]-v[2]);if(w>q){q=w;e=[u,v]}}const key=e.map(u=>Math.round(u[0]*2)+'_'+Math.round(u[2]*2)).sort().join('|');
 let s=M.get(key);if(!s)M.set(key,s={a:e[0],b:e[1],l:q,ry:Math.atan2(nx,nz),x:(e[0][0]+e[1][0])/2,z:(e[0][2]+e[1][2])/2,lo:[],hi:[]});
 for(const v of p){const t=Math.hypot(v[0]-e[0][0],v[2]-e[0][2])<q/2?0:1;s.lo[t]=Math.min(s.lo[t]??1e9,v[1]);s.hi[t]=Math.max(s.hi[t]??-1e9,v[1])}}
 return[...M.values()].map(s=>({...s,y0:Math.max(...s.lo),y1:Math.min(...s.hi)})).filter(s=>s.y1-s.y0>1&&s.l>.8)}
/** a carpet over the terrain: outline shrunk towards its middle in rings, lifted by lift */
export function drape(b,pts,h,lift,col,mat='matte',rings=6){const c=[0,1].map(k=>pts.reduce((s,p)=>s+p[k],0)/pts.length),P=(p,t)=>{const x=c[0]+(p[0]-c[0])*t,z=c[1]+(p[1]-c[1])*t;return[x,h(x,z)+lift,z]},T=[];
 let ar=0;pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length];ar+=p[0]*q[1]-q[0]*p[1]});const L=ar>0?[...pts].reverse():pts;
 L.forEach((p,i)=>{const q=L[(i+1)%L.length];for(let k=0;k<rings;k++){const s=k/rings,t=(k+1)/rings,A=P(p,t),B=P(q,t);if(k)T.push(P(p,s),A,B,P(p,s),B,P(q,s));else T.push(P(p,0),A,B)}});return b.face(T,col,mat)}
