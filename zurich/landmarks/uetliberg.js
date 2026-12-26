// Uetliberg, the two towers seen from the whole city: the open steel lookout tower (72 m, platform at 30 m, 178 steps) and the television tower (187 m).
// Radius 5000 because both stand on the skyline. Everything that only matters up there is in uetliberg-gipfel.js.
const X=-3457,Z=2668,ST='#a9b0b1',ST2='#939b9d',GR='#7d8587',RED='#c62a22',WH='#eceae4',CON='#b1aea6';
const lerp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
export default{id:'uetliberg',name:'Uetliberg',x:X,z:Z,radius:5000,hide:[{id:'1E139C07'},{id:'8CC56DFA'}],clear:[{x:X,z:Z,r:6}],
async build(ctx,kit){await ctx.world.exact(X,Z);const b=new kit.Builder(),g0=ctx.world.terrain(X,Z);
 lookout(b);b.at(-87.2,ctx.world.terrain(X-87.2,Z-202.4)-g0,-202.4,0,()=>tv(b));return b}};

function lookout(b){
 const V=[[-3.5,-2.3],[-.4,5.5],[4.5,-.5]],c=[.2,.9],at=(i,s)=>{const v=V[(i+3)%3];return[c[0]+(v[0]-c[0])*s,c[1]+(v[1]-c[1])*s]},p3=(i,s,y)=>{const q=at(i,s);return[q[0],y,q[1]]};
 const H=30,N=10,h=H/N;
 b.prism([0,1,2].map(i=>at(i,1.18)),-2.5,2.62,'#a9a59b','stone');
 for(let i=0;i<3;i++){const q=at(i,1);b.cyl(q[0],.12,q[1],.34,.34,.1,GR,'paint',12).cyl(q[0],.2,q[1],.17,.17,H+.9,ST,'paint',12);
  // cross bracing outside, one bay per 3 m
  for(let k=0;k<N;k++){const y=.4+k*h;if(k)b.tube([p3(i,1,y),p3(i+1,1,y)],.065,ST,'paint',6);
   if(i===2&&k===0)continue; // the way in, on the north side
   b.tube([p3(i,1,y),p3(i+1,1,y+h)],.042,ST2,'paint',5).tube([p3(i+1,1,y),p3(i,1,y+h)],.042,ST2,'paint',5)}}
 // stairs: 12 flights round the inside, 178 steps
 const F=12,n=[];for(let f=0;f<F;f++)n.push(f===5||f===11?14:15);const rise=(H-.12)/178;let y=.12;
 for(let f=0;f<F;f++){const A=at(f+2,.68),B=at(f+3,.68),dx=B[0]-A[0],dz=B[1]-A[1],L=Math.hypot(dx,dz),u=[dx/L,dz/L],ry=Math.atan2(u[0],u[1]),a0=.5,run=(L-1)/n[f],y0=y;
  for(let s=0;s<n[f];s++){y+=rise;const d=a0+(s+.5)*run;b.at(A[0]+u[0]*d,y-.04,A[1]+u[1]*d,ry,()=>b.box(0,0,0,.92,.04,run+.02,GR,'paint'))}
  const pt=(d,o,yy)=>[A[0]+u[0]*d+u[1]*o,yy,A[1]+u[1]*d-u[0]*o];
  for(const o of[-.48,.48]){b.tube([pt(a0,o,y0),pt(L-a0,o,y)],.045,ST2,'paint',4);for(const r of[.55,1.05])b.tube([pt(a0,o,y0+r),pt(L-a0,o,y+r)],.022,ST,'paint',5);for(let k=0;k<=3;k++){const t=k/3,d=a0+(L-2*a0)*t,q=y0+(y-y0)*t;b.tube([pt(d,o,q),pt(d,o,q+1.05)],.02,ST,'paint',4)}}
  if(f<F-1){const q=at(f+3,.7);b.cyl(q[0],y-.05,q[1],.74,.74,.05,GR,'paint',10);const m=at(f+3,.98);b.tube([[q[0],y-.03,q[1]],[m[0],y-.03,m[1]]],.05,ST2,'paint',5);if(f%2)b.sphere(m[0]*.94+c[0]*.06,y+2.1,m[1]*.94+c[1]*.06,.09,'#ffe2ae','glow',8)}}
 // platform: a wider triangle with cut corners, open where the last flight comes up
 const cut=(s,k)=>{const o=[];for(let i=0;i<3;i++){const a=at(i-1,s),q=at(i,s),d=at(i+1,s);o.push(lerp(q,a,k),lerp(q,d,k))}return o},P=cut(1.95,.13);
 const A=at(1,.68),B=at(2,.68),l=Math.hypot(B[0]-A[0],B[1]-A[1]),u=[(B[0]-A[0])/l,(B[1]-A[1])/l],hole=[[.4,-.56],[l-.5,-.56],[l-.5,.56],[.4,.56]].map(([d,o])=>[A[0]+u[0]*d+u[1]*o,A[1]+u[1]*d-u[0]*o]);
 b.prism(P,H-.02,.1,GR,'paint',[hole]);
 for(let i=0;i<3;i++){b.tube([lerp(p3(i,1.9,H-.12),p3(i+1,1.9,H-.12),.13),lerp(p3(i,1.9,H-.12),p3(i+1,1.9,H-.12),.87)],.12,ST,'paint',6).tube([p3(i,1,H-2.6),p3(i,1.6,H-.2)],.09,ST,'paint',6).tube([p3(i,1,H-.2),p3(i,1.62,H-.2)],.1,ST,'paint',6)}
 const Q=[...P,P[0]].map(p=>[p[0],H+.08,p[1]]);b.railing(Q,1.2,'#7d8588',1.2,1);for(let i=1;i<Q.length;i++){const a=Q[i-1],e=Q[i],L=Math.hypot(e[0]-a[0],e[2]-a[2]),k=Math.round(L/.17);for(let j=1;j<k;j++){const q=lerp(a,e,j/k);b.box(q[0],H+.12,q[2],.018,1.1,.018,'#8c9497','paint')}}
 // panorama boards along the parapet
 for(let i=0;i<6;i+=2){const a=P[(i+1)%6],e=P[(i+2)%6],m=lerp(a,e,.5),r=Math.atan2(m[0]-c[0],m[1]-c[1]);b.at(m[0]-Math.sin(r)*.22,H+1.12,m[1]-Math.cos(r)*.22,r,()=>b.box(0,0,0,2.6,.03,.42,'#dfe3dd','paint'),1,-.35)}
 // lattice mast from the platform to 72 m
 const T=70,W=y=>.62-.44*(y-H)/(T-H);for(let i=0;i<3;i++){b.tube([p3(i,1,H+.8),p3(i,W(H+6),H+6)],.1,ST,'paint',6).tube([p3(i,W(H+6),H+6),p3(i,W(T),T)],.075,ST,'paint',6);let q=H+6,up=0;while(q<T-.6){const z=Math.min(T,q+1.1+5.4*W(q)*.35);b.tube([p3(i,W(q),q),p3(i+1,W(q),q)],.03,ST2,'paint',4).tube(up%2?[p3(i,W(q),q),p3(i+1,W(z),z)]:[p3(i+1,W(q),q),p3(i,W(z),z)],.03,ST2,'paint',4);q=z;up++}}
 b.cyl(c[0],T,c[1],.8,.8,.08,GR,'paint',10).cyl(c[0],T,c[1],.05,.03,2,WH,'paint',6).sphere(c[0],T+.35,c[1]+.3,.16,'#ff2a1c','glow',8);
 for(const[y,a]of[[44,.5],[47,2.7],[52,4.4],[58,1.2]])b.at(c[0]+Math.sin(a)*2.1*W(y)*1.6,y,c[1]+Math.cos(a)*2.1*W(y)*1.6,a,()=>b.box(0,0,0,.28,1.9,.14,WH,'paint'));
}

function tv(b){
 const HEAD=46.6,TOP=50.6;
 b.cyl(0,-4,0,2.6,2.6,HEAD,CON,'stone',28);for(let y=4;y<42;y+=4)b.cyl(0,y,0,2.62,2.62,.05,'#94918a','stone',28,true);
 b.lathe(0,0,0,[[2.6,HEAD-5],[6.2,HEAD-.4],[6.6,HEAD],[6.6,TOP-.4],[6.3,TOP],[0,TOP]],CON,'stone',28);
 b.cyl(0,HEAD+1.1,0,6.64,6.64,1.5,'#3b464b','glass',28,true).box(0,-1,2.62,1.3,3.3,.12,'#4a565b','paint');
 const R=[];for(let i=0;i<=20;i++){const a=i/20*Math.PI*2;R.push([Math.sin(a)*6.2,TOP,Math.cos(a)*6.2])}b.railing(R,1.1,'#8b9396',2,1);
 // dishes and panels round the head
 for(const[a,r]of[[.4,.9],[1.1,.6],[1.9,1.1],[2.8,.7],[3.7,1],[4.6,.6],[5.5,.9]])b.at(Math.sin(a)*5.2,TOP+.1,Math.cos(a)*5.2,a,()=>{b.cyl(0,0,0,.07,.07,1.9,ST2,'metal',6);b.at(0,1.7,.15,0,()=>b.lathe(0,0,0,[[.05,0],[r*.7,.1],[r,.3],[r,.34],[r*.7,.16],[.05,.06]],WH,'paint',16),1,Math.PI/2)});
 // steel tube, red and white, then the slim aerial on top
 const rad=y=>1.55-.45*(y-TOP)/112,n=9,L=111/n;b.lathe(0,TOP,0,[[2.6,0],[2.5,.5],[1.6,2.2]],ST,'metal',20);
 for(let i=0;i<n;i++){const y=TOP+i*L;b.cyl(0,y,0,rad(y),rad(y+L),L,i%2?WH:RED,'paint',20);if(i)b.cyl(0,y-.12,0,rad(y)+.16,rad(y)+.16,.24,ST2,'metal',20)}
 for(const y of[TOP+37,TOP+74,TOP+111]){b.cyl(0,y,0,2.5,2.5,.1,GR,'metal',18);const q=[];for(let i=0;i<=9;i++){const a=i/9*Math.PI*2;q.push([Math.sin(a)*2.45,y+.1,Math.cos(a)*2.45])}b.railing(q,1.1,ST2,3,1);b.ring(3,2.2,()=>b.sphere(0,y+1.45,0,.28,'#ff2a1c','glow',8))}
 for(let k=0;k<4;k++)b.at(0,TOP+80+k*4.6,0,0,()=>b.ring(4,1.75,()=>b.box(0,0,0,.5,3.6,.3,WH,'paint')));
 b.cyl(0,TOP+111,0,.8,.7,12.4,RED,'paint',16).cyl(0,TOP+123.4,0,.7,.6,12,WH,'paint',16).sphere(0,TOP+135.6,0,.35,'#ff2a1c','glow',8);
}
