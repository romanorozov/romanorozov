// The Dolder Grand: Jacques Gros's hotel of 1899 between the two curved wings by Foster + Partners (2008), its terrace, and flags on the golf course below.
// Every wall and roof comes from the official 3D city model (dolder-data.js); this file dresses them.
import {SHELL} from './dolder-data.js';
const X0=2712,Z0=-15,Y0=186.87,{hypot,round,abs,max,min,floor,PI,atan2,cos,sin}=Math;
const CREAM='#efe5cd',STONE='#cfc0a0',JURA='#d3c3a3',TIMBER='#50352a',TILE='#6e4638',COPPER='#5f463a',PALE='#ddd3be',ALU='#cbb68e',GLASS='#33424a',WHITE='#f3eee0';

/** triangles of a shell, sorted into roofs, undersides and wall planes */
function read(id){const T=SHELL[id],roof=[],under=[],planes=[];
 for(let i=0;i<T.length;i+=9){const p=[0,3,6].map(k=>[T[i+k]/20,T[i+k+1]/20,T[i+k+2]/20]),a=p[1].map((v,k)=>v-p[0][k]),b=p[2].map((v,k)=>v-p[0][k]);let n=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];const l=hypot(...n);if(l<1e-3)continue;n=n.map(v=>v/l);
  if(n[1]>.08){roof.push({p,n});continue}if(n[1]<-.08){under.push({p,n});continue}
  const h=hypot(n[0],n[2]),nx=n[0]/h,nz=n[2]/h,d=nx*p[0][0]+nz*p[0][2];let P=planes.find(P=>P.nx*nx+P.nz*nz>.9995&&abs(P.d-d)<.12);if(!P)planes.push(P={nx,nz,d,ry:atan2(nx,nz),t:[],u0:1e9,u1:-1e9,y0:1e9,y1:-1e9});
  const q=p.map(v=>[v[0]*P.nz-v[2]*P.nx,v[1]]);P.t.push(q);for(const[u,y]of q){P.u0=min(P.u0,u);P.u1=max(P.u1,u);P.y0=min(P.y0,y);P.y1=max(P.y1,y)}}
 for(const P of planes){P.has=(u,y)=>P.t.some(([a,b,c])=>{const s=(p,q)=>(q[0]-p[0])*(y-p[1])-(q[1]-p[1])*(u-p[0]),x=s(a,b),v=s(b,c),w=s(c,a);return(x>=-1e-6&&v>=-1e-6&&w>=-1e-6)||(x<=1e-6&&v<=1e-6&&w<=1e-6)});
  P.at=(u,o=0)=>[P.nx*(P.d+o)+u*P.nz,P.nz*(P.d+o)-u*P.nx];
  /** stretches of wall that are there at all the given heights */
  P.runs=(...ys)=>{const R=[];let a=null;const st=min(.25,(P.u1-P.u0)/6);for(let u=P.u0+.02;;u+=st){const e=u>P.u1-.01,ok=!e&&ys.every(y=>P.has(u,y));if(ok&&a==null)a=u;if(!ok&&a!=null){R.push([a,e?P.u1:u-st]);a=null}if(e)break}return R}}
 return{roof,under,planes}}
/** cut a polygon [[u,y]..] to y0..y1 */
const cut=(q,y0,y1)=>{for(const[y,s]of[[y0,1],[y1,-1]]){const o=[];for(let i=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length],A=(a[1]-y)*s,B=(b[1]-y)*s;if(A>=0)o.push(a);if(A*B<0){const t=A/(A-B);o.push([a[0]+(b[0]-a[0])*t,y])}}q=o}return q};

export default {id:'dolder',name:'The Dolder Grand',x:X0,z:Z0,y:Y0,radius:1500,
 hide:['A7B056C3','73053A75','FD026119','99241D76','A5072A05'].map(id=>({id})),clear:[{x:2686,z:13,r:22}],
 build(ctx,kit){const b=new kit.Builder(),{THREE}=kit,W=ctx.world,g=(x,z)=>W.terrain(x+X0,z+Z0)-Y0,R=kit.rng('dolder');
  // is a point inside one of the other parts of the hotel? Nobody sees a window there
  const ALL={};for(const id in SHELL)ALL[id]=read(id);const buried=(own,[x,z],y)=>{for(const id in ALL)if(id!==own)for(const{p:[a,c,d]}of ALL[id].roof){if(max(a[1],c[1],d[1])<y)continue;const s=(p,q)=>(q[0]-p[0])*(z-p[2])-(q[2]-p[2])*(x-p[0]),i=s(a,c),j=s(c,d),k=s(d,a);if((i>=0&&j>=0&&k>=0)||(i<=0&&j<=0&&k<=0))return true}return false};
  const soup={};// flat triangles, collected per colour and material: quicker than one geometry each
  const tri=(col,mat,...p)=>{const L=soup[col+'|'+mat]??=[];for(let i=2;i<p.length;i++)L.push(p[0],p[i-1],p[i])};
  const wall=(P,y0,y1,col,mat,o=0)=>{for(const t of P.t){const q=cut(t,y0,y1);if(q.length>2)tri(col,mat,...q.map(([u,y])=>{const[x,z]=P.at(u,o);return[x,y,z]}))}};
  const on=(P,fn)=>{const[x,z]=P.at(0);b.at(x,0,z,P.ry,fn)};
  const strip=(P,u0,u1,y0,y1,o,col,mat)=>{const a=P.at(u0,o),c=P.at(u1,o);tri(col,mat,[a[0],y0,a[1]],[c[0],y0,c[1]],[c[0],y1,c[1]],[a[0],y1,a[1]])};
  // a moulding on the wall: front, both ends and the top
  const rib=(P,u0,u1,y0,y1,d,col,mat)=>{const v=(u,o,y)=>{const p=P.at(u,o);return[p[0],y,p[1]]};strip(P,u0,u1,y0,y1,d,col,mat);tri(col,mat,v(u0,0,y0),v(u0,d,y0),v(u0,d,y1),v(u0,0,y1));tri(col,mat,v(u1,d,y0),v(u1,0,y0),v(u1,0,y1),v(u1,d,y1));if(u1-u0>y1-y0){const y=y0>16?y0:y1;tri(col,mat,...(y===y1?[v(u0,d,y),v(u1,d,y),v(u1,0,y),v(u0,0,y)]:[v(u0,0,y),v(u1,0,y),v(u1,d,y),v(u0,d,y)]))}};
  // round-headed window with a stone surround
  const archW=(P,u,y,w,h)=>{const O=(k,o)=>{const a=[[-w/2-k,y],[w/2+k,y]];for(let i=0;i<=8;i++){const t=i/8*PI;a.push([cos(t)*(w/2+k),y+h-w/2+sin(t)*(w/2+k)])}return a.map(([d,yy])=>{const p=P.at(u+d,o);return[p[0],yy,p[1]]})},A=O(0,.03),B=O(0,.13),C=O(.17,.13),D=O(.17,0);tri(GLASS,'glass',...A);for(let i=1;i<A.length-1;i++){tri(JURA,'stone',B[i],C[i],C[i+1],B[i+1]);tri(JURA,'stone',C[i],D[i],D[i+1],C[i+1])}{const i=A.length-1;tri(JURA,'stone',B[i],C[i],C[0],B[0]);tri(JURA,'stone',C[i],D[i],D[0],C[0])}
   strip(P,u-.04,u+.04,y,y+h,.06,WHITE,'matte');strip(P,u-w/2,u+w/2,y+h-w/2-.04,y+h-w/2+.04,.062,WHITE,'matte');rib(P,u-w/2-.2,u+w/2+.2,y-.14,y,.24,JURA,'stone')};
  const roofs=(S,pick)=>{for(const{p,n}of S.roof){const[c,m]=pick(p,n);tri(c,m,...p)}};

  // ---------- 1899
  {const S=ALL['A7B056C3'];
   roofs(S,(p,n)=>{const y=max(...p.map(q=>q[1]));return n[1]>.985?['#a39a8a','stone']:y>21.5?[COPPER,'copper']:[TILE,'tile']});for(const{p}of S.under)tri('#8b5f41','wood',...p);
   // [sill, height, width] of each floor
   const F=[[-6.1,1.3,1.1],[-3,1.6,1.15],[.75,2.2,1.35,1],[4.7,1.9,1.15],[7.8,1.9,1.15],[10.95,1.6,1.1],[14.25,1.6,1.05],[17.75,1.5,1],[21.9,1.4,.85],[24.7,1.2,.8]],BAND=[10.35,13.7,17.15,20.6,24.1,27.4];
   for(const P of S.planes){const w=P.u1-P.u0;wall(P,-20,.35,STONE,'stone');wall(P,.35,60,CREAM,'matte');if(w<.9)continue;const holes=[];
    on(P,()=>{
     for(const[r0,r1]of P.runs(.2,.5))rib(P,r0,r1,.2,.4,.12,JURA,'stone');
     for(const[r0,r1]of P.runs(4,4.2))rib(P,r0,r1,4,4.2,.12,JURA,'stone');
     F.forEach(([y,h,ww,arch],f)=>{for(const[r0,r1]of P.runs(y-.25,y+h/2,y+h+.2)){const l=r1-r0,n=floor((l-.3)/(ww+1.15))||(l>ww+.35?1:0);const did=[];for(let i=0;i<n;i++){const u=r0+l*(i+.5)/n,[x,z]=P.at(u,.4);if(g(x,z)>y-.05||buried('A7B056C3',[x,z],y+h))continue;did.push(u);holes.push([u-ww/2-.12,u+ww/2+.12,y-.2,y+h+.15]);const fr=f>4?TIMBER:JURA;
        const q=(a,c,d,e,o,col,m)=>strip(P,u+a,u+c,d,e,o,col,m);
        if(arch){archW(P,u,y,ww,h);continue}
        q(-ww/2,ww/2,y,y+h,.02,GLASS,'glass');{const m=f>4?'wood':'stone';for(const s of[-1,1])rib(P,u+s*(ww/2+.06)-.065,u+s*(ww/2+.06)+.065,y,y+h,.12,fr,m);rib(P,u-ww/2-.15,u+ww/2+.15,y+h,y+h+.14,.15,fr,m);rib(P,u-ww/2-.18,u+ww/2+.18,y-.13,y,.21,fr,m)}q(-.04,.04,y,y+h,.05,WHITE,'matte');q(-ww/2,ww/2,y+h*.68,y+h*.68+.07,.052,WHITE,'matte');for(const s of[-1,1])q(s*ww/2-.05,s*ww/2+.05,y,y+h,.048,WHITE,'matte')}
       // wooden balconies on the two main floors
       if((f===3||f===4)&&P.nz>.4&&did.length>=3){const m=did.length>>1,a=did[max(0,m-1)]-1,c=did[min(did.length-1,m+1)]+1,L=c-a,cx=(a+c)/2,fy=y-.42;b.box(cx,fy,.62,L,.13,1.25,TIMBER,'wood').box(cx,fy+1.02,1.18,L,.09,.12,TIMBER,'wood');for(const s of[-1,1])b.box(cx+s*(L/2-.05),fy+.13,.65,.08,.94,1.1,'#6a4735','wood');
         const k=round(L/.24);for(let i=0;i<=k;i++)strip(P,a+L*i/k-.06,a+L*i/k+.06,fy+.1,fy+1.03,1.17,i&1?'#6a4735':'#5c3d2e','wood');for(let i=0;i<3;i++)b.at(a+.4+(L-.8)*i/2,fy-.75,.02,0,()=>b.slab([[0,0],[.1,0],[.1,.75],[0,.75]],1,.95,TIMBER,'wood'),1,-.0)}}});
     // half-timber on the top floors
     BAND.forEach((y0,k)=>{const y1=BAND[k+1]??30;for(const[r0,r1]of P.runs(y0+.05,y0+.6)){const l=r1-r0;if(l<.7||buried('A7B056C3',P.at((r0+r1)/2,.5),y0+1))continue;rib(P,r0,r1,y0,y0+.24,.13,TIMBER,'wood');const n=max(1,round(l/1.12));let prev=null;
       for(let i=0;i<=n;i++){const u=min(r1-.09,max(r0+.09,r0+l*i/n));let t=y0;while(t<y1-.1&&P.has(u,t+.2))t+=.2;const hit=holes.some(q=>u>q[0]-.05&&u<q[1]+.05&&t>q[2]&&y0<q[3]);
        if(!hit&&t>y0+.5)rib(P,u-.085,u+.085,y0+.24,t,.1,TIMBER,'wood');else if(hit){const q=holes.find(q=>u>q[0]-.05&&u<q[1]+.05&&t>q[2]&&y0<q[3]);if(q[2]>y0+.4)rib(P,u-.075,u+.075,y0+.24,q[2]+.05,.08,TIMBER,'wood')}
        if(prev&&!hit&&!prev.hit){const e=min(t,prev.t,y0+2.6);if(e>y0+1.2&&!holes.some(q=>q[1]>prev.u&&q[0]<u&&q[3]>y0&&q[2]<e)){const s=i&1?1:-1,a=s>0?prev.u:u,c=s>0?u:prev.u;const A=P.at(a,.09),B=P.at(a+s*.17,.09),C1=P.at(c,.09),D=P.at(c-s*.17,.09);const v=[[A[0],y0+.24,A[1]],[B[0],y0+.24,B[1]],[C1[0],e,C1[1]],[D[0],e,D[1]]];tri(TIMBER,'wood',...(s>0?v:v.reverse()))}}
        prev={u,t,hit}}}})})}
   // gilded balls and weather vanes on the three spires
   for(const[x,y,z,s]of[[-26,45.2,14.2,1.3],[-64.9,37,17.7,1],[12.9,37,13.6,1]])b.at(x,y-.25,z,.6,()=>b.cyl(0,0,0,.06,.03,2.4,'#5b4a35','metal',6).sphere(0,.55,0,.26,'#e0b04a','gold',12).sphere(0,1.05,0,.13,'#e0b04a','gold',8).slab([[0,1.5],[.9,1.62],[.7,1.8],[.95,2],[0,2.05]],.02,.04,'#e0b04a','gold'),s);
   b.sphere(-26,22.6,21.3,.01,'#fff','light',4)}

  // ---------- Foster's wings: glass, pale floor edges and stencilled aluminium in front of them
  const sP=[],sN=[],sU=[];
  for(const id of['FD026119','99241D76']){const S=ALL[id],FL=[-9.6,-6.3,-3,.3,3.6,6.9,10.2,13.5,16.8,20.1];
   roofs(S,()=>['#a8a294','stone']);for(const{p}of S.under)tri(PALE,'matte',...p);
   // average the directions of neighbouring walls so that the balconies follow the curve without gaps
   const V=new Map(),key=p=>round(p[0]*4)+','+round(p[1]*4);for(const P of S.planes)for(const u of[P.u0,P.u1]){const k=key(P.at(u));if(!V.has(k))V.set(k,[]);V.get(k).push(P)}
   const out=(P,u,o)=>{const p=P.at(u),L=(V.get(key(p))||[]).filter(q=>q.nx*P.nx+q.nz*P.nz>.7);let x=P.nx,z=P.nz;for(const q of L){x+=q.nx;z+=q.nz}const l=hypot(x,z),c=(x*P.nx+z*P.nz)/l;return[p[0]+x/l*o/c,p[1]+z/l*o/c]};
   for(const P of S.planes){let y=-20;for(const f of FL){wall(P,y,f-.4,y<-10?JURA:GLASS,y<-10?'stone':'glass');wall(P,f-.4,f+.1,PALE,'matte',.02);y=f+.1}wall(P,y,40,GLASS,'glass');
    if(P.u1-P.u0<.25)continue;
    for(const f of FL)for(const[a0,c0]of P.runs(f+.3,f+1.6)){const a=a0<P.u0+.1?P.u0:a0,c=c0>P.u1-.1?P.u1:c0,[mx,mz]=P.at((a+c)/2,1);if(c-a<.25||buried(id,[mx,mz],f+2))continue;
     const n=max(1,round((c-a)/2.2));for(let i=0;i<n;i++){const u=a+(c-a)*(i+.5)/n;strip(P,u-.05,u+.05,f+.1,f+2.9,.05,'#b9ab8d','metal')}
     if(g(mx,mz)>f+.2)continue;const A=P.at(a),C=P.at(c),B=out(P,a,1.15),D=out(P,c,1.15),v=(p,y)=>[p[0],y,p[1]];
     tri(PALE,'matte',v(A,f),v(B,f),v(D,f),v(C,f));tri(PALE,'matte',v(A,f-.3),v(C,f-.3),v(D,f-.3),v(B,f-.3));tri(PALE,'matte',v(B,f-.3),v(D,f-.3),v(D,f),v(B,f));
     const B2=out(P,a,1.2),D2=out(P,c,1.2),y0=f-.8,y1=f+1.25,L=hypot(D2[0]-B2[0],D2[1]-B2[1]),ux=(p)=>(atan2(p[1]-5,p[0]-(id[0]==='F'?-100:60))*28)/8;let ua=ux(B2),uc=ux(D2);if(abs(uc-ua)>3||L>6||abs(uc-ua)*8<L*.5){ua=(B2[0]+B2[1]*.3)/8;uc=ua+L/8}const va=(f*.37)%1;
     const q=[[B2,y0,ua,0],[D2,y0,uc,0],[D2,y1,uc,1],[B2,y0,ua,0],[D2,y1,uc,1],[B2,y1,ua,1]];for(const[p,y,uu,vv]of q){sP.push(p[0],y,p[1]);sN.push(P.nx,0,P.nz);sU.push(uu+va,vv)}
     for(const[yy,hh]of[[y1,.07],[y0-.05,.06]])tri(ALU,'metal',v(B2,yy),v(D2,yy),v(D2,yy+hh),v(B2,yy+hh))}}}

  // ---------- spa and entrance hall: sand-coloured Jura limestone with tall slots of glass
  for(const id of['A5072A05','73053A75']){const S=ALL[id];roofs(S,(p,n)=>n[1]>.97?['#8e9a6c','matte']:['#b4aa94','stone']);for(const{p}of S.under)tri(PALE,'matte',...p);
   for(const P of S.planes){wall(P,-30,60,JURA,'stone');const w=P.u1-P.u0;if(w<.5||P.y1-P.y0<2)continue;const[mx,mz]=P.at((P.u0+P.u1)/2,.8),t=max(g(mx,mz),P.y0),n=max(1,round(w/1.9)),l=w/n;
    if(P.y1-t>.8)on(P,()=>{for(const[a,c]of P.runs(P.y1-.35,P.y1-.1))b.box((a+c)/2,P.y1-.3,.08,c-a+.1,.32,.2,PALE,'stone')});
    for(let s=t+.55;s+2.5<P.y1&&s<t+8;s+=3.6)for(let i=0;i<n;i++){const u=P.u0+l*(i+.5),h=min(.62,l*.33);if(![-h,h].every(d=>P.has(u+d,s)&&P.has(u+d,s+2.3)))continue;if(buried(id,P.at(u,.5),s+1.2))continue;strip(P,u-h,u+h,s,s+2.3,.03,GLASS,'glass');rib(P,u-h-.13,u-h,s-.1,s+2.3,.22,PALE,'stone');rib(P,u-h-.13,u+h+.1,s+2.3,s+2.42,.22,PALE,'stone')}}}

  // ---------- terrace: retaining wall with balustrade, parasols, planters
  {const E=[[-47,33.5],[-39,38.6],[-29,41.2],[-20,40.9],[-12,38.8],[-4,37],[4,37],[12,37.2],[20,35.6]];for(let i=1;i<E.length;i++){const[a,c]=E[i-1],[d,e]=E[i],l=hypot(d-a,e-c);b.at((a+d)/2,0,(c+e)/2,atan2(-(e-c),d-a),()=>{b.box(0,-8.5,0,l+.15,8.3,.6,JURA,'stone').box(0,-.2,0,l+.2,.16,.8,PALE,'stone').box(0,.92,0,l-.4,.13,.34,PALE,'stone');const m=round(l/.45);for(let i=0;i<m;i++)b.cyl(-l/2+(i+.5)*l/m,-.04,0,.1,.06,.96,PALE,'stone',5,true);b.box(-l/2,-.04,0,.5,1.15,.5,PALE,'stone')});b.at(a,1.1,c,0,()=>b.sphere(0,.2,0,.17,'#ffdca4','glow',9))}
   for(const[x,z]of[[-41,28],[-36.5,31],[-36,26],[-31.5,33.5],[-31,28.5],[-20,33.5],[-20.5,28.5],[-15,31.5],[-15,26],[-10,29]]){const y=g(x,z);b.at(x,y,z,R()*3,()=>{b.cyl(0,0,0,.36,.3,.06,'#4c4a45','metal',14).cyl(0,.05,0,.03,.03,2.75,'#a88a5c','wood',6).cyl(0,.72,0,.48,.48,.04,'#f1ead9','matte',18).cyl(0,2.35,0,1.6,.06,.62,'#f0e6cf','matte',8).cyl(0,2.22,0,1.6,1.6,.14,'#dcc9a0','matte',8,true);b.ring(4,.92,()=>b.box(0,.42,0,.46,.06,.46,'#8c6a44','wood').box(0,.45,.22,.46,.48,.05,'#8c6a44','wood').box(-.18,0,0,.04,.42,.42,'#5d4730','wood').box(.18,0,0,.04,.42,.42,'#5d4730','wood'),.4)})}
   for(const[x,z]of[[-44,31],[-34,37],[-26,38.5],[-16,37.5],[-6,34]]){b.at(x,g(x,z),z,0,()=>b.lathe(0,0,0,[[.35,0],[.5,.65],[.54,.7],[.46,.72]],'#b9a98a','stone',16).cyl(0,.65,0,.06,.05,.7,'#5b4a35','wood',6).sphere(0,1.65,0,.52,'#3f5d30','matte',10))}}
  // ---------- drive: flags and the name at the gate on Kurhausstrasse
  [['#d52b1e',1],['#1f6fb5',2],['#f4efe2',3]].forEach(([c,k],i)=>{const x=57+i*4,z=-53.2-i*.3,y=g(x,z);b.cyl(x,y-.3,z,.07,.04,9.3,'#e8e6df','paint',8).sphere(x,y+9.05,z,.1,'#e0b04a','gold',8);b.at(x,y+7.1,z,.5,()=>{if(k===1)b.box(.85,0,0,1.6,1.6,.03,c,'matte').box(.85,.65,0,1,.3,.05,'#fff','matte').box(.85,.3,0,.3,1,.054,'#fff','matte');else if(k===2)b.slab([[.05,0],[1.65,0],[.05,1.6]],.02,.03,c,'matte').slab([[1.65,0],[1.65,1.6],[.05,1.6]],.02,.03,'#fff','matte');else b.box(.85,0,0,1.6,1.6,.03,c,'matte').text('D',.85,.8,.03,{size:.8,color:'#9a7a3c',font:'Georgia,serif',weight:400})})});
  {const x=104.5,z=-41,y=g(x,z);b.at(x,y,z,.95,()=>{b.box(0,-.8,0,4.6,1.95,.45,JURA,'stone').box(0,1.15,0,4.75,.1,.6,PALE,'stone').text('THE DOLDER GRAND',0,.68,.24,{size:.25,color:'#5b4326',font:'Georgia,serif',weight:400}).box(0,-.02,.62,4.2,.06,.08,'#ffd79a','glow')})}
  // ---------- golf: three greens on the meadow below Kurhausstrasse
  [[-12,104,7.5,3],[62,122,8,1],[-62,138,8.5,2]].forEach(([x,z,r,nr],q)=>{const e=(a,k)=>r*k*(1+.16*sin(a*2+q)+.08*sin(a*3)),p=(a,k,o)=>{const X=x+sin(a)*e(a,k),Z=z+cos(a)*e(a,k)*.8;return[X,g(X,Z)+o,Z]};
   for(const[k,o,c]of[[1.22,.05,'#5f8a3c'],[1,.09,'#7fae4e']])for(let i=0;i<28;i++){const a=i/28*PI*2,d=(i+1)/28*PI*2;for(let j=0;j<4;j++){const u=k*j/4,v=k*(j+1)/4;tri(c,'matte',p(a,u,o),p(a,v,o),p(d,v,o),p(d,u,o))}}
   const y=g(x,z);b.cyl(x,y,z,.02,.015,2.3,'#f4f1e6','paint',6).at(x,y+1.85,z,.7,()=>b.slab([[0,0],[.55,.2],[0,.42]],.01,.02,'#c8202a','paint')).cyl(x,y+.1,z,.07,.07,.02,'#1c1c1c','matte',12).sphere(x+1.3,y+.16,z+.7,.05,'#fff','paint',8)});

  for(const k in soup){const[c,m]=k.split('|'),G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(new Float32Array(soup[k].flat()),3));G.computeVertexNormals();b.geo(G,c,m)}
  const o=b.build();
  // the screens: trees from the wood behind the hotel, cut out of sheet metal
  {const c=document.createElement('canvas');c.width=2048;c.height=512;const q=c.getContext('2d'),r=kit.rng('leaves');q.fillStyle='#fff';q.fillRect(0,0,2048,512);q.globalCompositeOperation='destination-out';
   for(let i=0;i<2100;i++){const x=r()*2048,y=r()*512,s=13+r()*21,a=r()*3.2;for(const d of[-2048,0,2048]){q.save();q.translate(x+d,y);q.rotate(a);q.beginPath();q.ellipse(0,0,s,s*.42,0,0,7);q.fill();q.restore()}}
   q.globalCompositeOperation='source-over';q.strokeStyle='#fff';q.lineCap='round';const tree=(x,y,a,l,w)=>{if(w<3)return;const X=x+sin(a)*l,Y=y-cos(a)*l;for(const d of[-2048,0,2048]){q.lineWidth=w;q.beginPath();q.moveTo(x+d,y);q.lineTo(X+d,Y);q.stroke()}const n=r()<.35?3:2;for(let i=0;i<n;i++)tree(X,Y,a+(i-(n-1)/2)*.75+(r()-.5)*.4,l*(.7+r()*.2),w*.68)};for(let i=0;i<11;i++)tree((i+.5)*186+r()*60,530,(r()-.5)*.3,120+r()*60,20+r()*10);
   q.fillRect(0,0,2048,14);q.fillRect(0,498,2048,14);const t=new THREE.CanvasTexture(c);t.wrapS=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
   const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(sP,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(sN,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(sU,2));
   const m=new THREE.Mesh(G,new THREE.MeshStandardMaterial({map:t,color:ALU,alphaTest:.4,side:THREE.DoubleSide,roughness:.5,metalness:.35}));m.castShadow=false;m.receiveShadow=true;o.add(m)}
  return o}};
