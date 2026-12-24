// Shared parts of the Limmat bridges: a bridge body lofted under the decks of the engine, railings, lamps and cast figures.
const {hypot,min,max,floor,round,abs,sin,cos,PI}=Math;
/** collects quads by colour and material, so that thousands of small parts stay a few geometries */
export class Soup{
 constructor(b,kit){this.b=b;this.T=kit.THREE;this.m=new Map()}
 a(col,mat){const k=col+'|'+mat;let v=this.m.get(k);if(!v)this.m.set(k,v=[]);return v}
 /** quad p,q,r,s around its edge, turned so that it faces along n */
 quad(p,q,r,s,n,col,mat='stone'){const u=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],v=[s[0]-p[0],s[1]-p[1],s[2]-p[2]],w=[r[0]-p[0],r[1]-p[1],r[2]-p[2]];let x=u[1]*w[2]-u[2]*w[1]+w[1]*v[2]-w[2]*v[1],y=u[2]*w[0]-u[0]*w[2]+w[2]*v[0]-w[0]*v[2],z=u[0]*w[1]-u[1]*w[0]+w[0]*v[1]-w[1]*v[0];
  if(x*n[0]+y*n[1]+z*n[2]>=0)this.a(col,mat).push(...p,...q,...r,...p,...r,...s);else this.a(col,mat).push(...p,...r,...q,...p,...s,...r)}
 /** thin upright bar with three sides */
 bar(x,y,z,h,r,col,mat='metal'){const A=[0,1,2].map(i=>[x+sin(i*PI*2/3)*r,z+cos(i*PI*2/3)*r]);for(let i=0;i<3;i++){const p=A[i],q=A[(i+1)%3];this.a(col,mat).push(p[0],y,p[1],q[0],y,q[1],q[0],y+h,q[1],p[0],y,p[1],q[0],y+h,q[1],p[0],y+h,p[1])}}
 /** beam with a rectangular section from p to q (middle of its top) */
 beam(p,q,w,h,col,mat='metal'){const dx=q[0]-p[0],dz=q[2]-p[2],l=hypot(dx,dz)||1,nx=-dz/l*w/2,nz=dx/l*w/2,P=(a,s,d)=>[a[0]+nx*s,a[1]-d,a[2]+nz*s];
  this.quad(P(p,-1,0),P(q,-1,0),P(q,1,0),P(p,1,0),[0,1,0],col,mat);this.quad(P(p,-1,h),P(q,-1,h),P(q,1,h),P(p,1,h),[0,-1,0],col,mat);for(const s of[-1,1])this.quad(P(p,s,0),P(q,s,0),P(q,s,h),P(p,s,h),[nx*s,0,nz*s],col,mat)}
 flush(){for(const[k,v]of this.m){const[c,m]=k.split('|'),g=new this.T.BufferGeometry();g.setAttribute('position',new this.T.BufferAttribute(new Float32Array(v),3));g.computeVertexNormals();this.b.geo(g,c,m)}this.m.clear()}}

/** soft tapering limb through [x,y,z,radius] points; flat = width across the reference direction */
export function limb(b,T,pts,col,mat='metal',{seg=9,flat=1,ref=[1,0,0],n=0}={}){const c=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(p[0],p[1],p[2])),false,'centripetal'),N=n||pts.length*3,P=[],I=[],R=new T.Vector3(...ref),t=new T.Vector3(),X=new T.Vector3(),Y=new T.Vector3(),o=new T.Vector3();
 for(let i=0;i<=N;i++){const u=i/N,k=u*(pts.length-1),j=min(pts.length-2,floor(k)),f=k-j,e=f*f*(3-2*f),r=pts[j][3]*(1-e)+pts[j+1][3]*e;c.getPoint(u,o);c.getTangent(u,t);X.copy(R).addScaledVector(t,-R.dot(t)).normalize();Y.crossVectors(t,X);
  for(let s=0;s<seg;s++){const a=s/seg*PI*2,p=cos(a)*r*flat,q=sin(a)*r;P.push(o.x+X.x*p+Y.x*q,o.y+X.y*p+Y.y*q,o.z+X.z*p+Y.z*q);if(i){const m=i*seg+s,m1=i*seg+(s+1)%seg;I.push(m-seg,m1-seg,m,m,m1-seg,m1)}}}
 for(const[at,rev]of[[0,1],[N*seg,0]])for(let s=1;s<seg-1;s++)I.push(at,...(rev?[at+s+1,at+s]:[at+s,at+s+1]));
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(P),3));g.setIndex(I);g.computeVertexNormals();return b.geo(g,col,mat)}

/** frame of a bridge: s runs along the axis A-B, o across it to the south; strips are the engine's decks */
export function frame(strips,A,B){const L=hypot(B[0]-A[0],B[1]-A[1]),ux=(B[0]-A[0])/L,uz=(B[1]-A[1])/L,nx=-uz,nz=ux;
 const S=strips.map(d=>({w:d.w,q:d.p.map(p=>[(p[0]-A[0])*ux+(p[1]-A[1])*uz,(p[0]-A[0])*nx+(p[1]-A[1])*nz,p[2]]).sort((a,b)=>a[0]-b[0])}));
 const at=(d,s)=>{const q=d.q;let i=1;while(i<q.length-1&&q[i][0]<s)i++;const a=q[i-1],b=q[i],t=max(0,min(1,(s-a[0])/(b[0]-a[0]||1)));const sl=(b[1]-a[1])/(b[0]-a[0]||1);return[a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t,d.w*hypot(1,max(-2,min(2,sl)))]};
 return{L,ux,uz,nx,nz,S,at,W:(s,o,y)=>[A[0]+ux*s+nx*o,y,A[1]+uz*s+nz*o],
  /** outer deck edge on side -1 (north) or 1 (south): [offset,height] */
  edge(s,side){const e=at(side<0?S[0]:S.at(-1),s);return[e[0]+side*e[2],e[1]]}}}

/** the body: filled carriageway between the strips, side walls, vaults or beams, piers, cornice */
export function body(b,kit,F,o){const Q=new Soup(b,kit),r=kit.rng(o.seed||'bridge'),{W}=F,{s0,s1,spans,pier=2,ext=[.35,.35],cols=['#b6b0a1','#b1ab9b','#bab4a5','#aea899'],cap='#c6c0b1',paving='#8b8983',n=14}=o;
 const E=(s,k)=>{const e=F.edge(s,k);return[e[0]+k*ext[k<0?0:1],e[1]]},low=s=>min(E(s,-1)[1],E(s,1)[1]);
 const spring=s=>o.spring!=null?o.spring:low(s)-o.haunch,crown=s=>low(s)-o.crown;
 // stations with the height of the underside
 const st=[],P=[],len=(s1-s0-pier*(spans-1))/spans;for(let i=0;i<spans;i++){const a=s0+i*(len+pier);for(let k=0;k<=n;k++){const s=a+len*k/n,u=k/n*2-1,f=1-abs(u)**(o.shape||2);st.push([s,spring(s)+(crown(s)-spring(s))*f,i])}if(i)P.push(a-pier/2)}
 for(let i=1;i<st.length;i++){const[a,ya,ia]=st[i-1],[c,yc,ic]=st[i],m=(a+c)/2;
  // deck surface just under the engine's decks, so that nothing gapes between them
  const prof=s=>{const D=F.S.map(d=>F.at(d,s)),O=[];for(const d of D)for(const k of[-1,1])O.push(d[0]+k*d[2]);O.sort((x,y)=>x-y);const pt=O.map(x=>{let y=9e9;for(const d of D)if(abs(x-d[0])<=d[2]+.06)y=min(y,d[1]);return[x,y-.05]});return[[E(s,-1)[0],pt[0][1]],...pt,[E(s,1)[0],pt.at(-1)[1]]]};
  const p=prof(a),q=prof(c);for(let k=1;k<p.length;k++)Q.quad(W(a,...p[k-1]),W(c,...q[k-1]),W(c,...q[k]),W(a,...p[k]),[0,1,0],paving,'matte');
  const eN=E(a,-1),fN=E(c,-1),eS=E(a,1),fS=E(c,1);if(ia===ic)Q.quad(W(a,eN[0],ya),W(c,fN[0],yc),W(c,fS[0],yc),W(a,eS[0],ya),[0,-1,0],o.under||cols[1]);
  for(const k of[-1,1]){const e=k<0?eN:eS,f=k<0?fN:fS,N=[F.nx*k,0,F.nz*k];
   if(o.ashlar){let y0=ya,y1=yc;const T0=e[1]-.1,T1=f[1]-.1;for(let j=0;j<30;j++){const lv=floor(max(y0,y1)/.46+1.001)*.46+.0,z0=min(T0,lv),z1=min(T1,lv),y=[y0,y1];if(z0>y[0]||z1>y[1]){const cn=round(lv/.46),odd=(i+cn)&1,ja=odd?0:.012,jc=odd?.012:0,id=((i+cn+1)>>1)*7+cn*13+(k>0?5:0),v=k*.02;
     Q.quad(W(a,e[0],y[0]),W(c,f[0],y[1]),W(c,f[0],z1),W(a,e[0],z0),N,'#77726a');Q.quad(W(a+ja,e[0]+v,min(z0,y[0]+.012)),W(c-jc,f[0]+v,min(z1,y[1]+.012)),W(c-jc,f[0]+v,z1),W(a+ja,e[0]+v,z0),N,cols[(id*id+(id>>2))%cols.length])}y0=max(y0,z0);y1=max(y1,z1);if(lv>=max(T0,T1))break}
    if(ia===ic){const v=k*.07,h=.56,g=cols[i%2?2:0];Q.quad(W(a,e[0]+v,ya),W(c,f[0]+v,yc),W(c,f[0]+v,min(yc+h,T1)),W(a,e[0]+v,min(ya+h,T0)),N,i%2?'#c0baab':'#b0aa9b');Q.quad(W(a,e[0]+v,ya),W(c,f[0]+v,yc),W(c,f[0],yc),W(a,e[0],ya),[0,-1,0],g);Q.quad(W(a,e[0]+v,min(ya+h,T0)),W(c,f[0]+v,min(yc+h,T1)),W(c,f[0],min(yc+h,T1)),W(a,e[0],min(ya+h,T0)),[0,1,0],g)}}
   else Q.quad(W(a,e[0],ya),W(c,f[0],yc),W(c,f[0],f[1]-.1),W(a,e[0],e[1]-.1),N,cols[0],o.mat||'stone');
   // cornice with a low kerb on which the railing stands
   const x=[k*.16,-k*(ext[k<0?0:1]>1?.3:ext[k<0?0:1]-.05)],hi=.14,lo=-(o.lip||.3),R=(u0,v0,u1,v1,N)=>Q.quad(W(a,e[0]+u0,e[1]+v0),W(c,f[0]+u0,f[1]+v0),W(c,f[0]+u1,f[1]+v1),W(a,e[0]+u1,e[1]+v1),N,cap,o.mat||'stone');
   R(x[0],hi,x[1],hi,[0,1,0]);R(x[0],hi,x[0],lo,N);R(x[0],lo,0,lo,[0,-1,0]);R(x[1],hi,x[1],-.12,[-N[0],0,-N[2]])}}
 // piers with cutwaters
 for(const s of P){const a=E(s,-1)[0],c=E(s,1)[0],y=spring(s),ring=(g,nose)=>{const w=pier/2+g,p=[];for(const[k,e]of[[-1,a],[1,c]])for(let i=0;i<=6;i++){const t=(i/6*2-1)*-k;p.push(W(s+t*w,e+k*(g+nose*(o.round?Math.sqrt(1-t*t*.98):1-abs(t))),0))}return p.map(q=>[q[0],q[2]])};
  const nose=o.nose??1.3;b.prism(ring(0,nose),-3,y+3-.0,cols[1],'stone').prism(ring(.14,nose),y-.22,.22,cap,'stone');if(o.ashlar)for(let i=0;i<4;i++)b.prism(ring(-.12-i*.16,nose*(1-i*.2)),y+i*.16,.17,cols[i%2*2],'stone');
  b.prism(ring(.2,nose),-3,3.05,'#7d796c','stone')}
 Q.flush();return{E,P,spring}}

/** railing along both edges. kind: iron (close bars), tube (long rails), net (thin wires) */
export function rail(b,kit,F,o){const Q=new Soup(b,kit),{s0,s1,kind='iron',h=1.05,col='#2f3a3d',step=2.2,inset=.12,ext=[.35,.35],stone=0}=o;
 for(const k of[-1,1]){const p=s=>{const e=F.edge(s,k);return F.W(s,e[0]+k*(ext[k<0?0:1]-inset),e[1]+.14)},n=round((s1-s0)/step),up=(q,d)=>[q[0],q[1]+d,q[2]];
  for(let i=0;i<=n;i++){const s=s0+(s1-s0)*i/n,q=p(s),big=stone&&i%stone===0;
   if(big){b.at(q[0],q[1],q[2],Math.atan2(F.nx,F.nz),()=>b.box(0,-.1,0,.52,h+.12,.44,'#bcb6a7','stone').box(0,h+.02,0,.64,.14,.56,'#cbc5b6','stone'))}
   else Q.beam([q[0]-F.ux*.03,q[1]+h,q[2]-F.uz*.03],[q[0]+F.ux*.03,q[1]+h,q[2]+F.uz*.03],.06,h,col);
   if(!i)continue;const a=p(s-(s1-s0)/n);Q.beam(up(a,h+.03),up(q,h+.03),kind==='net'?.09:.075,.05,kind==='net'?'#8d9496':col);
   if(kind==='iron'){Q.beam(up(a,.14),up(q,.14),.04,.035,col);Q.beam(up(a,h-.16),up(q,h-.16),.035,.025,col);const m=round(step/.15);for(let j=1;j<m;j++){const t=j/m;Q.bar(a[0]+(q[0]-a[0])*t,a[1]+(q[1]-a[1])*t+.1,a[2]+(q[2]-a[2])*t,h-.1,.012,col)}}
   else{const m=kind==='net'?7:4;for(let j=1;j<=m;j++){const y=h*j/(m+1);Q.beam(up(a,y),up(q,y),kind==='net'?.012:.035,kind==='net'?.012:.035,col)}if(kind==='net'){const g=8;for(let j=1;j<g;j++){const t=j/g;Q.bar(a[0]+(q[0]-a[0])*t,a[1]+(q[1]-a[1])*t+.08,a[2]+(q[2]-a[2])*t,h-.1,.007,col)}}}}}
 Q.flush()}

/** candelabrum: cast-iron mast with one or two lanterns */
export function lamp(b,x,y,z,ry,{h=4.4,arms=1,col='#23302f',globe=false}={}){b.at(x,y,z,ry,()=>{b.lathe(0,0,0,[[.2,0],[.2,.12],[.13,.22],[.15,.5],[.075,.75],[.06,h*.6],[.085,h*.62],[.05,h*.66],[.045,h]],col,'metal',8);
 for(const s of arms>1?[-1,1]:[0]){const X=s*.55;if(s)b.tube([[0,h-.5,0],[s*.3,h-.62,0],[X,h-.35,0],[X,h-.05,0]],.028,col,'metal',5,true);
  if(globe)b.cyl(X,h-.05,0,.08,.11,.1,col,'metal',8).sphere(X,h+.24,0,.22,'#fff0cf','glow',10);
  else b.cyl(X,h-.04,0,.1,.13,.06,col,'metal',6).cyl(X,h+.02,0,.11,.19,.42,'#ffe2ad','glow',6).cone(X,h+.44,0,.26,.2,col,'metal',6).sphere(X,h+.66,0,.04,col,'metal',5)}
 if(arms>1)b.cone(0,h,0,.06,.4,col,'metal',6)})}
