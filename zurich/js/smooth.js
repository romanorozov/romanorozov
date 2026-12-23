// Tram rails in the survey are short straight pieces: round their corners with a curve through every point (ends stay where they are).
export function smooth(p){const n=p.length>>1;if(n<3)return p;const o=[];
 const T=i=>{const a=Math.max(0,i-1),b=Math.min(n-1,i+1),x=p[2*b]-p[2*a],z=p[2*b+1]-p[2*a+1],l=Math.hypot(x,z)||1;if(i===0||i===n-1){// end: mirror the neighbour's direction so the curve bends evenly
   const j=i?n-2:1,c=T(j),cx=x/l,cz=z/l,d=2*(c[0]*cx+c[1]*cz);return[d*cx-c[0],d*cz-c[1]]}
  // interior: weighted by the shorter side, which keeps long straights straight
  const x0=p[2*i]-p[2*i-2],z0=p[2*i+1]-p[2*i-1],x1=p[2*i+2]-p[2*i],z1=p[2*i+3]-p[2*i+1],l0=Math.hypot(x0,z0)||1,l1=Math.hypot(x1,z1)||1;const tx=x0/l0*l1+x1/l1*l0,tz=z0/l0*l1+z1/l1*l0,t=Math.hypot(tx,tz)||1;return[tx/t,tz/t]};
 for(let i=0;i<n-1;i++){const x0=p[2*i],z0=p[2*i+1],x1=p[2*i+2],z1=p[2*i+3],l=Math.hypot(x1-x0,z1-z0),a=T(i),b=T(i+1);o.push(x0,z0);const turn=Math.acos(Math.max(-1,Math.min(1,a[0]*b[0]+a[1]*b[1])));if(l<1||l>45||turn<.03||turn>1.6)continue;const k=Math.min(8,Math.ceil(l/1.6));
  for(let q=1;q<k;q++){const t=q/k,t2=t*t,t3=t2*t,h0=2*t3-3*t2+1,h1=t3-2*t2+t,h2=3*t2-2*t3,h3=t3-t2;o.push(h0*x0+h1*l*a[0]+h2*x1+h3*l*b[0],h0*z0+h1*l*a[1]+h2*z1+h3*l*b[1])}}
 o.push(p[2*n-2],p[2*n-1]);return o}
