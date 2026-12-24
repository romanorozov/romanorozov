// The curve of Stadelhofen: the square-side platform edge from the official survey, relative to 834,712.
// s runs along it from the northern tunnel mouth, d is the distance from it towards the hill (track 1 at 1.6, track 2 at 5.7, track 3 at 13).
const L=[[-66.4,-106.6],[-62.5,-100],[-48,-76],[-32.4,-53.7],[-17.8,-35.5],[-2.4,-18.5],[13.4,-2.9],[28.4,10.4],[48.6,26.7],[66.8,39.6],[87.7,51.9],[116.3,66.5],[121.9,69.3]];
const C=[];{const g=i=>L[i]||(i<0?[2*L[0][0]-L[1][0],2*L[0][1]-L[1][1]]:[2*L[12][0]-L[11][0],2*L[12][1]-L[11][1]]);let s=0,p;
 for(let i=0;i<12;i++)for(let e=0;e<24;e++){const t=e/24,[a,b,c,d]=[g(i-1),g(i),g(i+1),g(i+2)],q=[0,1].map(k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t*t*t));if(p)s+=Math.hypot(q[0]-p[0],q[1]-p[1]);C.push([s,...q]);p=q}}
export const LEN=C.at(-1)[0];
export function at(s){let a=0,b=C.length-1;while(b-a>1){const m=a+b>>1;C[m][0]<=s?a=m:b=m}const p=C[a],q=C[b],t=(s-p[0])/(q[0]-p[0]);const o=C[Math.max(0,a-5)],r=C[Math.min(C.length-1,b+5)],dx=r[1]-o[1],dz=r[2]-o[2],l=Math.hypot(dx,dz);
 return{x:p[1]+(q[1]-p[1])*t,z:p[2]+(q[2]-p[2])*t,nx:dz/l,nz:-dx/l}}
export function near(x,z){let o,m=1e9;for(const c of C){const d=Math.hypot(c[1]-x,c[2]-z);if(d<m){m=d;o=c[0]}}const f=at(o);return[o,(x-f.x)*f.nx+(z-f.z)*f.nz]}
