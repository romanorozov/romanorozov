// Finds ridges, eaves and roof faces of a tile and sets chimneys, gutters, dormers, skylights, solar panels, terraces and plant on them.
const RCL=[[0.132,0.085,0.066],[0.18,0.105,0.078],[0.219,0.128,0.093],[0.115,0.088,0.074],[0.164,0.115,0.092],[0.253,0.142,0.098],[0.098,0.068,0.057],[0.191,0.132,0.104],[0.145,0.084,0.064],[0.072,0.07,0.07]];
const fr=x=>x-Math.floor(x),hex=h=>[h>>16&255,h>>8&255,h&255].map(v=>(v/255)**2.2);
class Out{constructor(){this.p=[];this.n=[];this.c=[];this.k=[]}
 tri(a,b,c,col,ty=0,ua=[0,0],ub=ua,uc=ua){const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];let x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;const l=Math.hypot(x,y,z);if(l<1e-7)return;x=x/l*127;y=y/l*127;z=z/l*127;
  for(const[p,u]of[[a,ua],[b,ub],[c,uc]]){this.p.push(p[0],p[1],p[2]);this.n.push(x,y,z,0);this.k.push(u[0],u[1],ty);for(let i=0;i<3;i++)this.c.push(Math.min(255,Math.sqrt(col[i])*255));this.c.push(255)}}
 quad(a,b,c,d,col,ty=0,w=0,h=0,u0=0,v0=0){const A=[u0,v0],B=[u0+w,v0],C=[u0+w,v0+h],D=[u0,v0+h];this.tri(a,b,c,col,ty,A,B,C);this.tri(a,c,d,col,ty,A,C,D)}
 // box standing on y0; e = its long side (unit, x/z)
 box(x,z,y0,y1,e,w,d,col,ty=0,topCol=col){const f=[-e[1],e[0]],P=(s,t,y)=>[x+e[0]*w/2*s+f[0]*d/2*t,y,z+e[1]*w/2*s+f[1]*d/2*t],q=[[-1,1],[1,1],[1,-1],[-1,-1]];
  for(let i=0;i<4;i++){const a=q[i],b=q[(i+1)%4],L=i&1?d:w;const v=[P(...a,y0),P(...b,y0),P(...b,y1),P(...a,y1)];this.quad(...v,col,ty,L,y1-y0)}
  this.quad(P(...q[0],y1),P(...q[1],y1),P(...q[2],y1),P(...q[3],y1),topCol,ty===3?0:ty,w,d)}
 done(){return{pos:new Float32Array(this.p),nor:new Int8Array(this.n),col:new Uint8Array(this.c),kin:new Float32Array(this.k)}}}
const add=(a,b,s)=>[a[0]+b[0]*s,a[1]+b[1]*s,a[2]+b[2]*s],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const ZINC=hex(0x84857f),COPPER=hex(0x5b4334),DARK=hex(0x35373a),WHITE=hex(0xe6e2d8),CON=hex(0xaaa79f),SOLAR=[.012,.018,.035],GLASS=[.03,.04,.05];
self.onmessage=({data:{id,pos,uv,wall,G,streets}})=>{const big=new Out(),fine=new Out(),N=pos.length/9;
 let i=0;while(i<N){let s=null,s2=null,g=null;const R=[],W=[];const cl=Math.round(wall[i*12+3]);
  for(;i<N;i++){const w=i*12,roof=wall[w]<0,sd=wall[w+2];if(Math.round(wall[w+3])!==cl)break;if(roof){if(s2===null)s2=sd;else if(sd!==s2)break}else{if(s===null){if(R.length)break;s=sd}else if(sd!==s)break;g??=pos[i*9+1]-uv[i*6+1]}(roof?R:W).push(i)}
  if(R.length)try{house(R,W,s2,cl,g)}catch(e){console.error('roofs',e.message)}}
 const a=big.done(),b=fine.done();postMessage({id,uv,wall,big:a,fine:b},[uv.buffer,wall.buffer,...[a,b].flatMap(o=>[o.pos.buffer,o.nor.buffer,o.col.buffer,o.kin.buffer])]);
 function house(R,W,sd,cl,g){let q=(sd*4294967295)>>>0||1;const rnd=()=>{q=Math.imul(q^q>>>15,0x2c1b3c6d)+0x9e3779b9>>>0;return((q^q>>>13)>>>0)/4294967296};for(let k=0;k<4;k++)rnd();
  const V=(t,k)=>[pos[t*9+k*3],pos[t*9+k*3+1],pos[t*9+k*3+2]],K=p=>Math.round(p[0]*50)+','+Math.round(p[1]*50)+','+Math.round(p[2]*50);
  const T=R.map(t=>{const v=[V(t,0),V(t,1),V(t,2)],a=sub(v[1],v[0]),b=sub(v[2],v[0]);let n=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];const l=Math.hypot(...n)||1;n=n.map(x=>x/l);return{t,v,n,A:l/2,f:null,k:v.map(K)}});
  const E=new Map();T.forEach((t,ti)=>{for(let k=0;k<3;k++){const a=t.k[k],b=t.k[(k+1)%3],key=a<b?a+'|'+b:b+'|'+a;let L=E.get(key);L||E.set(key,L=[]);L.push([ti,k])}});
  // a wall that goes on above this edge
  const up=new Set();for(const t of W){const v=[V(t,0),V(t,1),V(t,2)],k=v.map(K);for(let j=0;j<3;j++){const a=k[j],b=k[(j+1)%3];if(v[(j+2)%3][1]>Math.max(v[j][1],v[(j+1)%3][1])+.05)up.add(a<b?a+'|'+b:b+'|'+a)}}
  const F=[],adj=T.map(()=>[]);for(const L of E.values())if(L.length===2&&dot(T[L[0][0]].n,T[L[1][0]].n)>.996){adj[L[0][0]].push(L[1][0]);adj[L[1][0]].push(L[0][0])}
  T.forEach((t,ti)=>{if(t.f)return;const f={T:[],A:0,used:[]};const st=[ti];t.f=f;while(st.length){const a=st.pop();f.T.push(T[a]);f.A+=T[a].A;for(const b of adj[a])if(!T[b].f){T[b].f=f;st.push(b)}}
   const n=f.n=f.T.reduce((a,b)=>b.A>a.A?b:a).n,h=Math.hypot(n[0],n[2]);f.up=n[1]>0;f.q=h;f.flat=h<.17;f.e=f.flat?[1,0,0]:[n[2]/h,0,-n[0]/h];f.s=f.flat?[0,0,1]:[-n[0]*n[1]/h,h,-n[2]*n[1]/h];f.o=f.T[0].v[0];
   f.P=(u,v,d=0)=>add(add(add(f.o,f.e,u),f.s,v),n,d);f.uv=p=>{const d=sub(p,f.o);return[dot(d,f.e),dot(d,f.s)]};
   f.u0=f.v0=1e9;f.u1=f.v1=-1e9;for(const t of f.T){t.q=t.v.map(f.uv);for(const[u,v]of t.q){f.u0=Math.min(f.u0,u);f.u1=Math.max(f.u1,u);f.v0=Math.min(f.v0,v);f.v1=Math.max(f.v1,v)}}
   if(!f.flat&&Math.abs(n[1])<.985){let lo=1e9;for(const t of f.T)for(let k=0;k<3;k++)lo=Math.min(lo,uv[t.t*6+k*2+1]);for(const t of f.T)for(let k=0;k<3;k++){uv[t.t*6+k*2+1]-=lo;wall[t.t*12+k*4]=-1.02-(f.v1-f.v0)}}
   else if(f.A<14)for(const t of f.T)for(let k=0;k<3;k++)wall[t.t*12+k*4]=-1.005; // small flat tops of dormers and bays: sheet metal
   F.push(f)});
  const inn=(f,u,v)=>f.T.some(t=>{const[a,b,c]=t.q,s=(p,q)=>(q[0]-p[0])*(v-p[1])-(q[1]-p[1])*(u-p[0]),x=s(a,b),y=s(b,c),z=s(c,a);return x>=0&&y>=0&&z>=0||x<=0&&y<=0&&z<=0});
  const over=(f,p)=>T.some(t=>{if(t.f===f)return false;const[a,b,c]=t.v,s=(m,n)=>(n[0]-m[0])*(p[2]-m[2])-(n[2]-m[2])*(p[0]-m[0]),x=s(a,b),y=s(b,c),z=s(c,a);if(!(x>=0&&y>=0&&z>=0||x<=0&&y<=0&&z<=0)||Math.abs(t.n[1])<.05)return false;return a[1]-((p[0]-a[0])*t.n[0]+(p[2]-a[2])*t.n[2])/t.n[1]>p[1]+.12});
  // a free rectangle in the face
  const free=(f,u0,v0,u1,v1,m=.25)=>{for(const r of f.used)if(u0<r[2]&&u1>r[0]&&v0<r[3]&&v1>r[1])return false;const C=[[u0-m,v0-m],[u1+m,v0-m],[u1+m,v1+m],[u0-m,v1+m],[(u0+u1)/2,(v0+v1)/2]];return C.every(([u,v])=>inn(f,u,v)&&!over(f,f.P(u,v)))};
  const clay=RCL[fr(sd*7.31)*10|0].map(x=>x*.88),r2=fr(sd*13.7),met=rnd()<.55?COPPER:ZINC,quiet=cl===5||cl>=8,ridges=[],flatE=new Map();
  for(const[key,L]of E){const A=T[L[0][0]],a=A.v[L[0][1]],b=A.v[(L[0][1]+1)%3],c=A.v[(L[0][1]+2)%3],d=sub(b,a),len=Math.hypot(...d);if(len<.35)continue;const f=A.f,lev=Math.abs(d[1])<.06*len;
   const away=(c,m)=>{const x=sub(c,m),t=dot(x,d)/len/len,r=add(x,d,-t),l=Math.hypot(...r)||1;return r.map(v=>v/l)};
   if(L.length===2){const B=T[L[1][0]];if(B.f===f)continue;const c2=B.v[(L[1][1]+2)%3],cv=dot(sub(c2,a),A.n)*(A.n[1]<0?-1:1);if(cv>-.02||dot(A.n,B.n)>.985||f.flat&&B.f.flat||A.n[1]<.05||B.n[1]<.05)continue;
    const same=lev&&A.n[0]*B.n[0]+A.n[2]*B.n[2]>.3*f.q*B.f.q,p=away(c,a),r=away(c2,a),col=same||f.flat||B.f.flat||cl===2||cl===3?met:clay,ty=col===clay?5:0;
    const w=.15,m=A.n.map((x,k)=>x+B.n[k]),ml=Math.hypot(...m)||1,top=m.map(x=>x/ml*.075),A0=add(a,top,1),B0=add(b,top,1),off=(P,s,n)=>add(add(P,s,w),n,.02);
    fine.quad(off(a,p,A.n),off(b,p,A.n),B0,A0,col,ty,len,w);fine.quad(A0,B0,off(b,r,B.n),off(a,r,B.n),col,ty,len,w);
    if(lev&&!same&&!f.flat&&!B.f.flat&&len>2.5)ridges.push([a,b,len,f,B.f,p,r]);continue}
   if(L.length!==1||A.n[1]<.05||up.has(key))continue;const o3=away(c,a).map(x=>-x),oh=Math.hypot(o3[0],o3[2])||1,o=[o3[0]/oh,0,o3[2]/oh];
   if(f.flat){let l=flatE.get(f);l||flatE.set(f,l=[]);l.push([a,b,len,o]);if(len>1.2&&f.A>8){const y=[0,1,0],i0=add(add(a,o,-.28),y,.12),i1=add(add(b,o,-.28),y,.12),x0=add(add(a,o,.05),y,.12),x1=add(add(b,o,.05),y,.12);fine.quad(i0,i1,x1,x0,met);fine.quad(x0,x1,add(x1,y,-.24),add(x0,y,-.24),met);fine.quad(i0,i1,add(i1,y,-.12),add(i0,y,-.12),met)}continue}
   const lowY=f.o[1]+f.v0*f.q,hiY=f.o[1]+f.v1*f.q,my=(a[1]+b[1])/2,y=[0,1,0];
   if(lev&&my<lowY+.4&&len>.9){const pr=[[0,.0],[.03,-.12],[.13,-.12],[.17,.0]];for(let k=0;k<3;k++){const P=(e,j)=>add(add(e,o,pr[j][0]),y,pr[j][1]);fine.quad(P(a,k),P(b,k),P(b,k+1),P(a,k+1),met)}}
   else if(lev&&my>hiY-.2&&len>2.5){const t=add(a,y,.09),t1=add(b,y,.09);fine.quad(add(add(a,o,-.16),y,-.03),add(add(b,o,-.16),y,-.03),t1,t,clay,5,len,.1);fine.quad(t,t1,add(add(b,o,.16),y,-.03),add(add(a,o,.16),y,-.03),clay,5,len,.1)}
   else if(!lev&&len>1){const x=add(a,o,.03),z=add(b,o,.03);fine.quad(add(x,y,.05),add(z,y,.05),add(z,y,-.17),add(x,y,-.17),cl===1?hex(0x5d4a3a):met)}}
  // the official roofs are sheets seen only from above: boards under the eaves, ceilings and posts under open roofs
  // a flat roof that reaches out past its walls needs a ceiling too, else its edge hangs in the air like a loose bar
  const foot=[];for(const t of W){const v=[V(t,0),V(t,1),V(t,2)];let L=.3,m=null;for(let k=0;k<3;k++){const p=v[k],r=v[(k+1)%3],l=Math.hypot(r[0]-p[0],r[2]-p[2]);if(l>L){L=l;m=[p[0],p[2],r[0]-p[0],r[2]-p[2]]}}if(m)foot.push(m)}
  const juts=f=>(flatE.get(f)||[]).some(([a,b,len])=>{if(len<2.5)return false;const x=(a[0]+b[0])/2,z=(a[2]+b[2])/2;return!foot.some(([p,r,c,d])=>{const q=Math.max(0,Math.min(1,((x-p)*c+(z-r)*d)/(c*c+d*d||1)));return Math.hypot(p+c*q-x,r+d*q-z)<1})});
  if(cl<9)for(const f of F){if(!f.up||f.n[1]<.2||f.flat&&cl!==8&&!juts(f))continue;const O=cl===8?big:fine,col=cl===8&&f.flat?hex(0xb9b7ae):cl===1||cl===8?hex(0x7a6048):hex(0xb3a48c);
   for(const t of f.T){const v=t.v.map(p=>[p[0],p[1]-.09,p[2]]);O.tri(v[0],v[2],v[1],col,f.flat?0:4,t.q[0],t.q[2],t.q[1])}}
  if(cl===8&&G){const at=[],road=(x,z)=>streets.some(s=>{for(let k=0;k+3<s.p.length;k+=2){const a=s.p[k],b=s.p[k+1],c=s.p[k+2]-a,d=s.p[k+3]-b,q=Math.max(0,Math.min(1,((x-a)*c+(z-b)*d)/(c*c+d*d||1)));if(Math.hypot(a+c*q-x,b+d*q-z)<s.w/2+.4)return true}return false});
   for(const[key,L]of E){if(L.length!==1||up.has(key))continue;const A=T[L[0][0]],a=A.v[L[0][1]],b=A.v[(L[0][1]+1)%3],c=A.v[(L[0][1]+2)%3],dx=b[0]-a[0],dz=b[2]-a[2],l=Math.hypot(dx,dz);if(!A.f.up||A.n[1]<.2||A.f.A<6||l<2)continue;
    let ox=-dz/l,oz=dx/l;if((c[0]-a[0])*ox+(c[2]-a[2])*oz<0){ox=-ox;oz=-oz}const m=Math.max(1,Math.round((l-.8)/6));
    for(let k=0;k<=m;k++){const q=(.4+(l-.8)*k/m)/l,x=a[0]+dx*q+ox*.4,z=a[2]+dz*q+oz*.4,ro=T.find(t=>{const[p,r,w]=t.v,S=(m,n)=>(n[0]-m[0])*(z-m[2])-(n[2]-m[2])*(x-m[0]),i=S(p,r),j=S(r,w),k=S(w,p);return t.n[1]>.2&&(i>=0&&j>=0&&k>=0||i<=0&&j<=0&&k<=0)});if(!ro)continue;
     const y1=ro.v[0][1]-((x-ro.v[0][0])*ro.n[0]+(z-ro.v[0][2])*ro.n[2])/ro.n[1]-.08,gx=Math.max(0,Math.min(15.999,(x-G.x)/G.s)),gz=Math.max(0,Math.min(15.999,(z-G.z)/G.s)),i=gx|0,j=gz|0,u=gx-i,v=gz-j,h=(i,j)=>G.h[j*17+i],y0=(h(i,j)*(1-u)+h(i+1,j)*u)*(1-v)+(h(i,j+1)*(1-u)+h(i+1,j+1)*u)*v;
     if(y1-y0<1.7||y1-y0>9||at.length>60||at.some(p=>Math.hypot(p[0]-x,p[1]-z)<2.4)||road(x,z))continue;at.push([x,z]);big.box(x,z,y0-.8,y1,[dx/l,dz/l],.13,.13,DARK)}}}
  if(quiet)return;
  // windows for the dormers that the official model has as bare walls
  {const X=W.map(t=>{const v=[V(t,0),V(t,1),V(t,2)],a=sub(v[1],v[0]),b=sub(v[2],v[0]);const n=[a[1]*b[2]-a[2]*b[1],0,a[0]*b[1]-a[1]*b[0]],l=Math.hypot(n[0],n[2])||1;return{v,k:v.map(K),n:[n[0]/l,0,n[2]/l],d:0}}),M=new Map();
   X.forEach((t,j)=>{for(let k=0;k<3;k++){const a=t.k[k],b=t.k[(k+1)%3],y=a<b?a+'|'+b:b+'|'+a;let L=M.get(y);L||M.set(y,L=[]);L.push(j)}});
   for(const t0 of X){if(t0.d)continue;t0.d=1;const G=[t0],n=t0.n,e=[n[2],0,-n[0]];for(let j=0;j<G.length;j++)for(let k=0;k<3;k++){const a=G[j].k[k],b=G[j].k[(k+1)%3];for(const m of M.get(a<b?a+'|'+b:b+'|'+a))if(!X[m].d&&dot(X[m].n,n)>.99){X[m].d=1;G.push(X[m])}}
    let u0=1e9,u1=-1e9,y0=1e9,y1=-1e9;for(const t of G){t.q=t.v.map(p=>[dot(p,e),p[1]]);for(const[u,v]of t.q){u0=Math.min(u0,u);u1=Math.max(u1,u);y0=Math.min(y0,v);y1=Math.max(y1,v)}}
    const w=u1-u0,h=y1-y0;if(w<.8||w>4.2||h<.8||h>3.2||y0<(g??0)+4)continue;const c=(u0+u1)/2,D=dot(t0.v[0],n),Q={T:G},ok=(u,v)=>inn(Q,u,v);
    const m=w>2.6?2:1,ww=Math.min(1.05,(w-.24*(m+1))/m);if(ww<.45||!ok(u0+.1,y0+.1)||!ok(u1-.1,y0+.1))continue;const half=(m*ww+(m-1)*.25)/2;let top=Math.min(y1-.1,y0+1.75);while(top>y0+.55&&!(ok(c-half,top)&&ok(c+half,top)))top-=.1;if(top<y0+.65)continue;
    const Z=(u,v,d)=>[e[0]*u+n[0]*(D+d),v,e[2]*u+n[2]*(D+d)],R=(a,b,p,q,d,col,ty,s=0)=>fine.quad(Z(a,p,d),Z(b,p,d),Z(b,q,d),Z(a,q,d),col,ty,s,0,s);
    for(let j=0;j<m;j++){const a=c-half+j*(ww+.25);R(a,a+ww,y0+.15,top,.03,WHITE,0);const z=(ww-.18)/2;for(const s of[0,1]){const b=a+.06+s*(z+.06);R(b,b+z,y0+.22,top-.07,.05,GLASS,2)}}}}
  // chimneys beside the ridge
  if(cl!==3&&cl!==6){let left=cl===4?1:6;ridges.sort((a,b)=>b[2]-a[2]);for(const[a,b,len,f,B,p,r]of ridges){if(left<=0||len<3.5)break;const n=Math.min(left,Math.max(1,Math.round(len/(cl===1?8:11)-.2+rnd()*.5)));for(let k=0;k<n;k++){const t=(k+.25+.5*rnd())/n,sd2=rnd()<.5,s=sd2?p:r,of=.55+rnd()*.9,w=add(add(a,sub(b,a),t),s,of);if(over(sd2?f:B,w))continue;left--;
     const e=[(b[0]-a[0])/len,(b[2]-a[2])/len],W1=.55+rnd()*.75,D1=.5+rnd()*.15,h=a[1]+.65+rnd()*.6,br=rnd(),col=br<.3?hex(0x8a5a48):br<.75?hex([0xc9c0ae,0xb8b0a2,0xd6cfc0][rnd()*3|0]):cl===1?hex(0xa89f8f):met;
     big.box(w[0],w[2],w[1]-.9,h,e,W1,D1,col,br<.3?3:0);big.box(w[0],w[2],h,h+.09,e,W1+.16,D1+.16,hex(0x77746d));
     if(rnd()<.55){const m=Math.max(1,Math.round(W1/.42));for(let j=0;j<m;j++){const u=(j-(m-1)/2)*.4;fine.box(w[0]+e[0]*u,w[2]+e[1]*u,h+.09,h+.42,e,.2,.2,hex(0x9a6048),0,[.01,.01,.01])}}
     else{for(const u of[-1,1])fine.box(w[0]+e[0]*u*(W1/2-.05),w[2]+e[1]*u*(W1/2-.05),h+.09,h+.36,e,.04,D1*.8,met);fine.box(w[0],w[2],h+.36,h+.41,e,W1+.1,D1+.1,met)}}}}
  const y=[0,1,0];const run=(f,U,Vv,put)=>{let n=0;const nu=Math.floor((f.u1-f.u0-.6)/U),nv=Math.floor((f.v1-f.v0-.6)/Vv);if(nu<2||nv<1||nu*nv>4000)return 0;const mu=(f.u0+f.u1-nu*U)/2,mv=(f.v0+f.v1-nv*Vv)/2;for(let j=0;j<nv;j++){let s=-1;for(let k=0;k<=nu;k++){const ok=k<nu&&free(f,mu+k*U,mv+j*Vv,mu+(k+1)*U,mv+(j+1)*Vv);if(ok&&s<0)s=k;if(!ok&&s>=0){if(k-s>1){put(mu+s*U,mv+j*Vv,mu+k*U,mv+(j+1)*Vv);n+=k-s}s=-1}}}return n};
  const sun=rnd()<[.11,0,.22,.4,.2,0,.06,.2][cl],lots=R.length<150,doDorm=lots&&rnd()<[.55,.7,.15,0,.25,0,0,.3][cl],gab=rnd()<.6,dc=rnd()<.5?met:hex([0xe0d8c6,0xcfc4b0,0x8b7058][rnd()*3|0]);
  for(const f of F){if(!f.up||f.A<6)continue;const L=f.v1-f.v0,U=f.u1-f.u0;
   if(!f.flat){const p=f.n[1];
    if(sun&&f.n[2]>.25&&p>.6&&f.A>22&&run(f,1.05,1.75,(a,b,c,d)=>{big.quad(f.P(a,b,.1),f.P(c,b,.1),f.P(c,d,.1),f.P(a,d,.1),SOLAR,1,c-a,d-b)}))continue;
    if(doDorm&&p>.5&&p<.88&&L>4&&U>4.5&&f.P(f.u0,f.v0)[1]-(g??0)>4){const h=1.3,rh=gab?.5:.12,tan=f.q/p,n=Math.max(1,Math.floor((U-1.2)/3.2)),v=f.v0+Math.max(.7,Math.min(1.8,L*.17)),out=[f.n[0]/f.q,0,f.n[2]/f.q];
     for(let k=0;k<n;k++){const u=f.u0+(k+.5)*U/n;if(!free(f,u-.8,v,u+.8,v+(h+rh)/f.q,.12))continue;f.used.push([u-1,v-.3,u+1,v+(h+rh)/f.q+.3]);const o=f.P(u,v),P=(s,d,hh)=>add(add(add(o,f.e,s),out,d),y,hh),w=.68;
      big.quad(P(-w,0,-.1),P(w,0,-.1),P(w,0,h),P(-w,0,h),dc);if(gab)big.tri(P(-w,0,h),P(w,0,h),P(0,0,h+rh),dc);for(const s of[-w,w])big.tri(P(s,0,0),P(s,0,h),P(s,-h/tan,h),dc);
      const rc=dc===met?met:clay,O=w+.14,hh=h+.03-(gab?.1:0);if(gab)for(const s of[-O,O])big.quad(P(s,.2,hh),P(0,.2,h+rh+.04),P(0,-(h+rh)/tan,h+rh+.04),P(s,-h/tan,hh),rc,rc===clay?6:0,1,2);else big.quad(P(-O,.2,h),P(O,.2,h),P(O,-(h+.45)/tan,h+.45),P(-O,-(h+.45)/tan,h+.45),met);
      fine.quad(P(-.46,.03,.18),P(.46,.03,.18),P(.46,.03,h-.08),P(-.46,.03,h-.08),WHITE);for(const s of[-.22,.22])fine.quad(P(s-.18,.05,.25),P(s+.18,.05,.25),P(s+.18,.05,h-.15),P(s-.18,.05,h-.15),GLASS,2,fr(sd*97+k*.37)+s*.001)}}
    if(cl<8&&cl!==3&&p>.5&&f.A>18){const n=rnd()*Math.min(4,f.A/22)*(cl===1?.8:1.1)|0;for(let k=0;k<n;k++){const u=f.u0+.6+rnd()*(U-1.8),v=f.v0+L*(.35+.3*rnd());if(!free(f,u,v,u+.8,v+1.2,.3))continue;f.used.push([u-.3,v-.3,u+1.1,v+1.5]);
      fine.quad(f.P(u,v,.07),f.P(u+.8,v,.07),f.P(u+.8,v+1.2,.07),f.P(u,v+1.2,.07),DARK);fine.quad(f.P(u+.08,v+.08,.09),f.P(u+.72,v+.08,.09),f.P(u+.72,v+1.1,.09),f.P(u+.08,v+1.1,.09),GLASS,2,rnd())}}
    continue}
   const Es=flatE.get(f)||[],lg=Es.reduce((a,b)=>!a||b[2]>a[2]?b:a,null);if(!lg||cl===6)continue;const dx=(lg[1][0]-lg[0][0]),dz=(lg[1][2]-lg[0][2]),dl=Math.hypot(dx,dz)||1,e=[dx/dl,dz/dl];
   // turn the face's axes along its longest edge
   f.e=[e[0],0,e[1]];f.s=[-e[1],0,e[0]];f.n=[0,1,0];f.u0=f.v0=1e9;f.u1=f.v1=-1e9;for(const t of f.T){t.q=t.v.map(f.uv);for(const[u,v]of t.q){f.u0=Math.min(f.u0,u);f.u1=Math.max(f.u1,u);f.v0=Math.min(f.v0,v);f.v1=Math.max(f.v1,v)}}
   const UU=f.u1-f.u0,VV=f.v1-f.v0,spot=(w,d,m=.4)=>{for(let k=0;k<5;k++){const u=f.u0+rnd()*(UU-w),v=f.v0+rnd()*(VV-d);if(free(f,u,v,u+w,v+d,m)){f.used.push([u-.4,v-.4,u+w+.4,v+d+.4]);const p=f.P(u+w/2,v+d/2);return p}}return null};
   if(f.A<75&&(cl<2||cl===4)&&f.o[1]-(g??0)>6){if(rnd()>.55||UU<2.4||VV<2.4||over(f,f.P((f.u0+f.u1)/2,(f.v0+f.v1)/2)))continue;
    for(const t of f.T)big.tri(...t.v.map(p=>add(p,y,.05)),hex(0x8a7660),4,...t.q);const rail=rnd()<.5?hex(0x3a3d40):ZINC;
    for(const[a,b,len,o]of Es){const A=add(a,o,-.12),B=add(b,o,-.12);for(const h of[.35,.68,1]){fine.quad(add(A,y,h),add(B,y,h),add(B,y,h+.045),add(A,y,h+.045),rail)}const m=Math.max(1,Math.round(len/1.4));for(let k=0;k<=m;k++){const p=add(A,sub(B,A),k/m);fine.box(p[0],p[2],p[1],p[1]+1.02,e,.045,.045,rail)}}
    let p=spot(1.4,1.4,.3);if(p){fine.box(p[0],p[2],p[1]+.7,p[1]+.75,e,.9,.9,hex(0xb9b3a4));fine.box(p[0],p[2],p[1],p[1]+2.4,e,.05,.05,ZINC);if(rnd()<.6){const c=hex([0xe9e2d0,0xc5483a,0xd9b45a,0x6f8a78][rnd()*4|0]),t=[p[0],p[1]+2.55,p[2]];for(let k=0;k<8;k++){const a=k*Math.PI/4,b=a+Math.PI/4;big.tri([p[0]+Math.sin(a)*1.35,p[1]+2.1,p[2]+Math.cos(a)*1.35],[p[0]+Math.sin(b)*1.35,p[1]+2.1,p[2]+Math.cos(b)*1.35],t,c)}}}
    for(let k=0;k<3;k++)if(p=spot(.9,.4,.2)){fine.box(p[0],p[2],p[1],p[1]+.42,e,.9,.36,hex(0x7d6a58));fine.box(p[0],p[2],p[1]+.42,p[1]+.75+rnd()*.4,e,.75,.28,hex(0x4d6334))}continue}
   if(f.A<30)continue;let p;const J=juts(f)?3.2:0; // plant stands over the house, not on the overhang
   if(f.A>160&&cl!==3&&(p=spot(3.4,2.7,.8+J)))big.box(p[0],p[2],p[1],p[1]+2.1+rnd()*.6,e,3.2,2.5,rnd()<.5?CON:met,0,DARK);
   if((cl===2||cl===3||cl===7)&&f.A>350)for(let k=0,n=1+rnd()*4|0;k<n;k++)if(p=spot(2.8,1.5,.6+J)){const h=1.1+rnd()*.7;big.box(p[0],p[2],p[1]+.25,p[1]+h,e,2.6,1.3,hex(0xb4b7b6));fine.box(p[0],p[2],p[1],p[1]+.25,e,2.3,1,DARK);fine.box(p[0]+e[0]*.6,p[2]+e[1]*.6,p[1]+h,p[1]+h+.12,e,.9,.9,DARK)}
   for(let k=0,n=Math.min(10,1+f.A/70*rnd()+1|0);k<n;k++)if(p=spot(.6,.6,.4+J)){const h=.35+rnd()*.7;if(rnd()<.35)big.box(p[0],p[2],p[1],p[1]+.4,e,1.1,1.1,CON,0,[.35,.4,.42]);else{fine.box(p[0],p[2],p[1],p[1]+h,e,.22,.22,met);fine.box(p[0],p[2],p[1]+h,p[1]+h+.1,e,.36,.36,met)}}
   if(rnd()<[.3,0,.3,.42,.3,0,0,.35][cl]&&f.A>60)run(f,1.75,2.5,(a,b,c,d)=>{b+=.12;const m=b+1.08;d=b+2.16;big.quad(f.P(a,b,.14),f.P(c,b,.14),f.P(c,m,.36),f.P(a,m,.36),SOLAR,7,c-a,1.08);big.quad(f.P(a,m+.02,.36),f.P(c,m+.02,.36),f.P(c,d,.14),f.P(a,d,.14),SOLAR,7,c-a,1.08)})}
 }};
