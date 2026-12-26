// Shapes swept along a path, shared by the Toni ramp and the Hardbrücke.
/** smooth line through [[x,z,y,width],...], a point every `step` metres: [x,z,y,w,dx,dz,distance] */
export function curve(P,step=2){const o=[];for(let i=0;i+1<P.length;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)],n=Math.max(1,Math.round(Math.hypot(c[0]-b[0],c[1]-b[1])/step));for(let k=0;k<n;k++){const t=k/n,C=e=>.5*(2*b[e]+(c[e]-a[e])*t+(2*a[e]-5*b[e]+4*c[e]-d[e])*t*t+(3*b[e]-a[e]-3*c[e]+d[e])*t*t*t);o.push([C(0),C(1),b[2]+(c[2]-b[2])*t,b[3]+(c[3]-b[3])*t])}}o.push([...P.at(-1)]);return path(o)}
/** adds direction and distance to a list of [x,z,y,w] */
export function path(o){let l=0;return o.map((p,i)=>{const a=o[Math.max(0,i-1)],b=o[Math.min(o.length-1,i+1)],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1;if(i)l+=Math.hypot(p[0]-o[i-1][0],p[1]-o[i-1][1]);return[p[0],p[1],p[2],p[3]??0,(b[0]-a[0])/L,(b[1]-a[1])/L,l]})}
/** sweep a section along the path. prof(p,i) gives [[s,y],...] clockwise seen in riding direction (s to the right, y above the path), always the same number of points; null leaves a gap */
export function sweep(b,S,prof,col,mat){const T=[];let last=null,lp=null;const cap=(q,rev)=>{for(let i=1;i+1<q.length;i++)rev?T.push(q[0],q[i+1],q[i]):T.push(q[0],q[i],q[i+1])};
 S.forEach((p,i)=>{const f=prof(p,i),q=f&&f.map(([s,y])=>[p[0]-p[5]*s,p[2]+y,p[1]+p[4]*s]);if(q&&!last)cap(q,true);if(q&&last)for(let j=0;j<q.length;j++){const k=(j+1)%q.length;T.push(last[j],last[k],q[k],last[j],q[k],q[j])}if(!q&&last)cap(last);last=q||null});if(last)cap(last);if(T.length)b.face(T,col,mat);return b}
export const rect=(a,b,y0,y1)=>[[Math.min(a,b),y1],[Math.max(a,b),y1],[Math.max(a,b),y0],[Math.min(a,b),y0]];
