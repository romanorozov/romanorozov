// Streets along a hillside: the 2.5 m survey grid lets the bank or the foot of a retaining wall slant across the carriageway.
// Grid points on a street come to the height of its middle, with at most a natural cross fall; beside it the hill takes over within 3.5 m,
// or at once where a wall must stand (more than 2.2 m of difference). Water keeps its bed.
const FALL=.05,SLACK=.04,SIDE=.7,OUT=3.5,EDGE=6,MAX=12,WALL=2.5;
/** H = heights (N x N, step GS) of one block, changed in place; roads = h.r; areas = h.a; skip(x,z) true where hand-made levels hold. Returns the number of points moved. */
export function grade(H,N,GS,roads,areas,skip){const K=(N-1)*GS,O=H.slice(),W=new Float32Array(N*N),S=new Float32Array(N*N),M=new Float32Array(N*N);
 const wet=new Uint8Array(N*N);for(const a of areas)if(a[0]===1){const R=a[1].map(r=>r.map(v=>v/10/GS)),o=R[0];let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(let i=0;i<o.length;i+=2){x0=Math.min(x0,o[i]);x1=Math.max(x1,o[i]);z0=Math.min(z0,o[i+1]);z1=Math.max(z1,o[i+1])}
  for(let j=Math.max(0,Math.ceil(z0));j<=Math.min(N-1,z1);j++){const X=[];for(const r of R)for(let i=0,p=r.length-2;i<r.length;p=i,i+=2)if(r[i+1]>j!==r[p+1]>j)X.push(r[i]+(r[p]-r[i])*(j-r[i+1])/(r[p+1]-r[i+1]));X.sort((a,b)=>a-b);for(let e=0;e+1<X.length;e+=2)for(let k=Math.max(0,Math.ceil(X[e]));k<=Math.min(N-1,X[e+1]);k++)wet[j*N+k]=1}}
 const hs=(x,z)=>{x=Math.max(0,Math.min(N-1.001,x/GS));z=Math.max(0,Math.min(N-1.001,z/GS));const i=x|0,j=z|0,f=x-i,g=z-j,q=j*N+i;return(O[q]*(1-f)+O[q+1]*f)*(1-g)+(O[q+N]*(1-f)+O[q+N+1]*f)*g};
 for(const r of roads){const c=r[0],w=r[1],p=r[4];if(c<1||c>8||r[3]&3||p.length<4)continue;
  const P=[];for(let i=0;i+3<p.length;i+=2){const dx=p[i+2]-p[i],dz=p[i+3]-p[i+1],l=Math.hypot(dx,dz);if(l<.05)continue;const n=Math.max(1,Math.ceil(l/1.5));for(let k=0;k<n+(i+5>p.length?1:0);k++)P.push([p[i]+dx*k/n,p[i+1]+dz*k/n,dx/l,dz/l])}
  const raw=P.map(([x,z,a,b])=>[0,-.25,.25,-.5,.5].map(e=>hs(x-b*w*e,z+a*w*e)).sort((u,v)=>u-v)[2]);
  const run=(L,k,f)=>L.map((_,i)=>{const m=Math.min(k,i,L.length-1-i);return f(L.slice(i-m,i+m+1))}),mid=run(run(raw,6,a=>a.sort((u,v)=>u-v)[a.length>>1]),4,a=>a.reduce((u,v)=>u+v)/a.length);
  const near=new Map(),R=w/2+SIDE+OUT;P.forEach(([x,z,a,b],i)=>{for(let j=Math.max(0,Math.ceil((z-R)/GS));j<=Math.min(N-1,(z+R)/GS);j++)for(let k=Math.max(0,Math.ceil((x-R)/GS));k<=Math.min(N-1,(x+R)/GS);k++){const d=Math.hypot(k*GS-x,j*GS-z);if(d>R)continue;const q=j*N+k,o=near.get(q);if(!o||d<o[0]){const u=(k*GS-x)*a+(j*GS-z)*b;near.set(q,[d,mid[i]+(i&&i<P.length-1?u*(mid[i+1]-mid[i-1])/Math.max(1,Math.hypot(P[i+1][0]-P[i-1][0],P[i+1][1]-P[i-1][1])):0)])}}});
  for(const[q,[d,y]]of near){const e=d-w/2-SIDE,lim=FALL*d+SLACK,dv=O[q]-y,T=Math.abs(dv)<=lim?O[q]:y+Math.sign(dv)*lim;if(wet[q]&&dv<0&&d>w/2-.5)continue;const wall=Math.abs(dv)>2.2;if(wall&&d>w/2+WALL)continue;let g=e<=0||wall?1:1-e/OUT;g=g*g*(3-2*g);const v=g*g*(10-c)/(.2+2*d/w)**4;S[q]+=v*T;W[q]+=v;if(g>M[q])M[q]=g}}
 let n=0;for(let q=0;q<H.length;q++)if(M[q]>0){const x=q%N*GS,z=(q/N|0)*GS,e=Math.min(x,z,K-x,K-z)/EDGE;if(e<=0||skip?.(x,z))continue;const d=Math.max(-MAX,Math.min(MAX,(S[q]/W[q]-O[q])*M[q]*Math.min(1,e)));if(Math.abs(d)>.03){H[q]+=d;n++}}
 return n}
