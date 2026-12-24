// Paradeplatz: Hermann Herter's oval tram shelter of 1928, the former Kreditanstalt (J. F. Wanner, 1876), the second bank's stone corner,
// the Savoy, the confectioner's corner in the Sprünglihaus and the narrow old houses beside it. Outlines and heights follow the official model.
import {street,postClock} from './bahnhofstrasse-lib.js';
const PI=Math.PI,WH='#f0eee6',W2='#d9d6cb',ST='#b9b199',TR='#d0c9b4',DK='#25292b';
// leaves out the triangles that look into the wall or lie hidden on the underside of ground-level blocks: nobody can see them
const trim=(b,from,ry)=>{const X=Math.sin(ry),Z=Math.cos(ry);for(const k in b.p)for(let i=from[k]||0;i<b.p[k].length;i++){const g=b.p[k][i],p=g.attributes.position.array,m=g.attributes.normal.array,keep=[];
 for(let t=0;t<p.length/9;t++){const o=t*9,a=m[o]+m[o+3]+m[o+6],c=m[o+2]+m[o+5]+m[o+8],top=Math.max(p[o+1],p[o+4],p[o+7]);if((a*X+c*Z)/3>-.8||top>19.5)keep.push(t)}
 if(keep.length*9<p.length)for(const n in g.attributes){const a=g.attributes[n],s=a.itemSize*3,q=new a.array.constructor(keep.length*s);keep.forEach((t,j)=>q.set(a.array.subarray(t*s,t*s+s),j*s));a.array=q;a.count=keep.length*3}}
 for(const k in b.p)b.p[k]=b.p[k].filter(g=>g.attributes.position.count)};
const mod={id:'paradeplatz',name:'Paradeplatz',x:107,z:372,y:0,radius:700,hide:[{id:'B6CC975B'}],clear:[{x:104.9,z:377.6,r:5.6}],
build(ctx,kit){
 const gy=(x,z)=>{let y;try{y=ctx.world.terrain(x,z)}catch{}return y>2&&y<4.6?y:3.2};
 // a wall from A to B whose front looks towards P: [x, z, turn, length, ground]
 const wall=(A,B,P=[107,372])=>{const x=(A[0]+B[0])/2,z=(A[1]+B[1])/2,L=Math.hypot(B[0]-A[0],B[1]-A[1]);let nx=-(B[1]-A[1])/L,nz=(B[0]-A[0])/L;if(nx*(P[0]-x)+nz*(P[1]-z)<0){nx=-nx;nz=-nz}return[x,z,Math.atan2(nx,nz),L,gy(x+nx*2,z+nz*2)]};
 const E=[150,410],S=[168,400];
 const H=[
  [...wall([110.9,399.7],[127.3,394.9]),{kind:'choc',name:'Confiserie Zuckerhuet',c:'#ded6c4',aw:'#8a2636',H:16.6,ped:1,bal:[1,3],bay:3.4,size:.46,flags:['zh','ch']}],
  [...wall([127.5,395.5],[133.8,426.9],E),{kind:'choc',name:'Confiserie Zuckerhuet',c:'#ded6c4',aw:'#8a2636',H:16.6,ped:1,bal:[1,5],bay:4.5,size:.42}],
  [...wall([101.1,404.5],[111.1,400]),{kind:'watch',name:'Unruh & Anker',c:'#cfc3a8',H:16.7,arch:0,flags:['zh']}],
  [...wall([92,410.3],[101.1,404.5]),{kind:'bags',name:'Täschnerei Saum',c:'#d9d3c6',aw:'#2e4a3c',H:16.7,bal:[1]}],
  [...wall([83.2,417],[91.7,409.9]),{kind:'fashion',name:'Tuchhaus Faltenwurf',c:'#c4b697',H:16.6,ped:1}],
  [...wall([74.8,425.4],[83.8,416.7]),{kind:'jewel',name:'Perle & Co.',c:'#d5cdbb',H:19.8,pil:1,flags:['ch']}],
  [...wall([141.4,351.2],[146.8,378.6]),{kind:'travel',style:'arch',name:'SAVOY',col:'#1d1a14',c:'#e4ddcb',tr:'#f0ebde',H:19.5,bay:4,ped:1,size:.72,door:3,flags:['zh','ch','ch','zh'],bal:[2,4]}],
  [...wall([146.8,378.6],[189.5,370.2],S),{kind:'jewel',style:'arch',name:'SAVOY',col:'#1d1a14',c:'#e4ddcb',tr:'#f0ebde',H:19.5,bay:5.4,size:.5,bal:[1,6]}]];
 return street(kit,ctx,mod,H,(b,T)=>{
  const on=(w,f)=>b.at(w[0]+Math.sin(w[2])*.05,w[4],w[1]+Math.cos(w[2])*.05,w[2],()=>{const n={};for(const k in b.p)n[k]=b.p[k].length;f(w[3]);trim(b,n,w[2])});
  // ---- draped stone figure, 2.3 m, facing +z. k: 0 anchor and wheel, 1 sheaf, 2 book, 3 torch
  const figure=(k,s=1)=>b.at(0,0,0,0,()=>{const c='#ebe6d8';b.box(0,0,0,.8,.3,.7,TR,'stone');
   b.at(0,.3,0,0,()=>{b.lathe(0,0,0,[[.36,0],[.3,.35],[.27,.85],[.3,1.05],[.21,1.3],[.27,1.6],[.24,1.75],[.08,1.84],[.07,1.95]],c,'stone',11);for(let i=0;i<6;i++)b.tube([[-.24+i*.095,.02,.27],[-.18+i*.07,1,.24]],.035,c,'stone',5)},[1,1,.8]);
   b.sphere(0,2.36,.02,.145,c,'stone',10).sphere(0,2.42,-.07,.13,c,'stone',8);
   const up=k===3;b.tube([[.25,1.98,0],[.42,up?2.15:1.6,.08],[up?.46:.3,up?2.65:1.42,.28]],.065,c,'stone',6,true).tube([[-.25,1.98,0],[-.43,1.62,.04],[-.36,1.3,.2]],.065,c,'stone',6,true);
   if(k===0){b._ring(-.5,.75,.2,.36,.05,c,'stone',14);for(let i=0;i<3;i++)b.at(-.5,.75,.2,0,()=>b.box(0,-.36,0,.045,.72,.045,c,'stone'),1,0,i*PI/3)}
   if(k===1)b.cone(-.48,.4,.2,.1,.9,c,'stone',7).sphere(-.48,1.35,.2,.2,c,'stone',7);
   if(k===2)b.box(.22,1.36,.34,.34,.44,.09,c,'stone');
   if(up)b.cone(.46,2.62,.28,.02,.01,c,'stone',5).cyl(.46,2.55,.28,.03,.08,.3,c,'stone',7).sphere(.46,2.94,.28,.1,'#d9ad4a','gold',7)},s);
  // ---- the bank palace. n bays; mid = bays of the projecting centre
  const F1=5.7,F2=10.9,F3=15.5,EN=18.8;
  const bay=(x,z,w,o={})=>b.at(x,0,z,0,()=>{
   if(!o.portal){b.window(0,1.25,0,w*.5,3.35,{arch:'round',frame:TR,bars:1,depth:.16});for(let i=-1;i<2;i++)b.tube([[i*w*.13,1.3,.13],[i*w*.13,4,.13]],.022,'#4a4030','metal',5);b.box(0,2.5,.13,w*.5,.05,.04,'#4a4030','metal').box(0,4.62,.12,.36,.62,.3,TR,'stone')}
   const h1=2.75,ww=w*.36;b.window(0,F1+1.15,0,ww,h1,{frame:TR,depth:.16});for(const s of[-1,1])b.box(s*(ww/2+.24),F1+1.05,.1,.2,h1+.25,.2,TR,'stone');
   b.box(0,F1+4.12,.16,ww+.95,.16,.42,TR,'stone');b.at(0,F1+4.28,.34,0,()=>o.round?b.slab(Array.from({length:11},(_,i)=>[Math.cos(i*PI/10)*(ww/2+.45),Math.sin(i*PI/10)*.46]),0,.32,TR,'stone'):b.slab([[-ww/2-.48,0],[ww/2+.48,0],[0,.52]],0,.32,TR,'stone'));
   b.balustrade(0,F1+.3,.22,ww+.8,.72,TR,.42);
   b.window(0,F2+.75,0,ww,2.6,{frame:TR,depth:.15});b.box(0,F2+3.5,.14,ww+.6,.16,.34,TR,'stone').box(0,F2+3.68,.12,.3,.3,.2,TR,'stone');
   b.window(0,F3+.75,0,ww*.92,1.65,{frame:TR,depth:.14})});
  const palace=(L,n,mid,name)=>{const w=L/n,a=(n-mid)/2;
   const block=(x,W,z,m)=>{b.box(x,-1.2,z/2,W,EN+1.2,z+.3,ST,'stone').box(x,-1,z/2+.1,W+.06,2,z+.4,'#a8a292','stone');
    for(let y=1.3;y<F1-.5;y+=.55)for(let i=0;i<m;i++)for(const s of[-1,1])b.box(x-W/2+(i+.5)*W/m+s*W/m*.39,y,z+.15,W/m*.215,.47,.16,ST,'stone');
    b.box(x,F1-.35,z/2,W+.14,.4,z+.62,TR,'stone').box(x,F1+.05,z/2,W+.24,.12,z+.8,TR,'stone').box(x,F2-.2,z/2,W+.06,.22,z+.5,TR,'stone').box(x,F3-.05,z/2,W+.06,.26,z+.5,TR,'stone');
    b.box(x,EN-.55,z/2,W+.1,.55,z+.56,TR,'stone').box(x,EN,z/2+.2,W+.5,.24,z+1.3,TR,'stone').box(x,EN+.24,z/2+.25,W+.7,.14,z+1.5,ST,'stone');
    for(let i=0,k=Math.round(W/.75);i<k;i++)b.box(x-W/2+(i+.5)*W/k,EN-.26,z+.5,.26,.25,.5,TR,'stone')};
   block(0,L,.2,n);for(let i=0;i<n;i++)if(!mid||i<a||i>=n-a)bay(-L/2+(i+.5)*w,.36,w,{round:i%2});
   if(!mid){b.balustrade(0,EN+.4,.75,L,1.05,TR,.6);return}
   const M=mid*w,z=1.1;block(0,M,z,mid);for(const s of[-1,1])b.balustrade(s*(M/2+L/2)/2,EN+.4,.75,(L-M)/2,1.05,TR,.6);
   for(let i=0;i<mid;i++)bay(-M/2+(i+.5)*w,z+.16,w,{portal:i===(mid>>1),round:1});
   // giant half columns with gilded-stone capitals through two storeys
   for(let i=0;i<=mid;i++){const x=Math.max(-M/2+.5,Math.min(M/2-.5,-M/2+i*w));b.box(x,F1+.15,z+.36,.9,1,.7,TR,'stone').cyl(x,F1+1.15,z+.4,.36,.31,F3-F1-2,TR,'stone',14).lathe(x,F3-.85,z+.4,[[.31,0],[.4,.12],[.36,.3],[.52,.62],[.52,.78]],TR,'stone',12);
    b.box(x,F3-.07,z+.38,1,.3,.86,TR,'stone');b.at(x,F3+.25,z+.42,0,()=>figure(i%4,1.02))}
   // portal: deep arch, bronze doors, steps, lanterns
   const r=1.35;b.at(0,0,z+.15,0,()=>{const q=[[-2,-.6],[2,-.6],[2,F1-.35],[-2,F1-.35]],h=[[r,0],[-r,0]];for(let i=0;i<=12;i++){const t=PI*(1-i/12);h.push([Math.cos(t)*r,3.35+Math.sin(t)*r])}b.slab(q,.72,.7,TR,'stone',[h]);b.slab(h.map(p=>[p[0],p[1]]).reverse(),.06,.04,'#4a3b26','metal');
    for(const s of[-1,1]){for(let j=0;j<3;j++)b.box(s*.66,.5+j*.95,.08,.95,.78,.06,'#7a5c34','metal');b.sphere(s*.13,1.6,.15,.06,'#d9ad4a','gold',8);b.column(s*1.68,0,.95,.23,F1-.75,TR);
     b.at(s*2.75,3.1,.35,0,()=>b.box(0,-.1,-.1,.06,.06,.5,DK,'metal').cyl(0,-.2,.2,.13,.2,.5,'#ffdf9e','glow',6).cone(0,.3,.2,.26,.26,DK,'metal',6))}
    b.box(0,3.3,.1,2.7,.1,.1,'#7a5c34','metal');for(let i=0;i<5;i++)b.at(0,3.38,.1,0,()=>b.box(0,0,0,.05,1.2,.05,'#7a5c34','metal'),1,0,(i-2)*PI/6);
    b.steps(0,-.35,1.45,4.4,3,.16,.34,'#b4ae9f').box(0,F1-.4,.9,4.6,.24,1.2,TR,'stone')});
   
   // attic with the group above the centre
   b.box(0,EN+.38,z*.4,M*.96,2.1,1.5,ST,'stone').box(0,EN+2.48,z*.4,M,.2,1.9,TR,'stone');T.add(b,name,0,EN+1.45,z*.4+.78,.56,{color:'#14100a',sp:'6px'});
   b.at(0,EN+2.68,z*.4,0,()=>{b.box(0,0,0,2.2,.5,1.2,TR,'stone');b.at(0,.5,0,0,()=>figure(3,1.35));for(const s of[-1,1])b.at(s*1.75,0,.05,s*.35,()=>figure(s>0?1:0,.95))});
   for(const s of[-1,1]){b.lathe(s*(M/2-.6),EN+2.68,z*.4,[[.3,0],[.18,.2],[.42,.7],[.34,1],[.16,1.1],[.02,1.45]],TR,'stone',12);b.tube([[s*(L/2-2.5),EN+1.4,-1],[s*(L/2-2.5),EN+8.5,-1]],.05,'#e6e1d4','paint',6).sphere(s*(L/2-2.5),EN+8.55,-1,.1,'#d9ad4a','gold',8)}};
  on(wall([70.9,367.2],[105.4,352.8]),L=>palace(L,9,3,'SCHWEIZERISCHE KREDITANSTALT'));
  on(wall([60.3,370.2],[70.9,367.2]),L=>palace(L,3,0));on(wall([105.4,352.8],[114.1,347.5]),L=>palace(L,2,0));
  // ---- second bank: a sober stone grid that turns the corner
  const Q=[[47.9,381.9],[54,388.4],[58.3,393.5],[64.6,401.2],[68.3,406.5],[65.5,412],[61.8,416.3],[35.8,442.6]];
  for(let i=1;i<Q.length;i++)on(wall(Q[i-1],Q[i],i<5?[107,372]:[100,440]),L=>{const n=Math.max(2,Math.round(L/2.15)),w=L/n,top=19.9,c='#bdb8a8';
   b.box(0,-1,.03,L,5,.06,'#2e3b41','glass').box(0,-1,.12,L,1.5,.3,'#56554f','stone').box(0,4,.3,L+.2,.5,.72,'#a39e8f','stone');const m=Math.max(1,Math.round(L/4.3));for(let k=0;k<=m;k++)b.box(-L/2+k*L/m,-1,.24,.62,5,.56,'#7b7870','stone');
   const hs=[];for(let j=0;j<4;j++)for(let k=0;k<n;k++){const x=-L/2+(k+.5)*w,y=5.3+j*3.6,a=w*.33;hs.push([[x+a,y],[x-a,y],[x-a,y+2.35],[x+a,y+2.35]]);b.box(x,y,.1,.06,2.35,.05,'#6b5a3e','metal').box(x,y-.12,.42,a*2+.16,.12,.24,'#d0cbbb','stone')}
   b.box(0,4.5,.04,L,top-4.5,.04,'#33434d','glass').slab([[-L/2,4.5],[L/2,4.5],[L/2,top],[-L/2,top]],.36,.3,c,'stone',hs);for(let k=0;k<=n;k++)b.box(-L/2+k*w,4.5,.4,.2,top-4.5,.18,'#cbc6b6','stone');b.box(0,top,.3,L+.4,.34,1.5,'#cbc6b6','stone');
   if(i===3||i===7)T.add(b,'Bankhaus Riegel & Barren',0,4.25,.7,.34,{color:'#f0dca8'})});
  // ---- Savoy: glass canopy over the door and two bay trees
  on(wall([141.4,351.2],[146.8,378.6]),()=>{b.box(0,3.55,1.9,4.6,.14,2.6,'#8a6a3a','metal').box(0,3.5,1.9,4.3,.04,2.3,'#ffe2ab','glow').box(0,3.69,1.9,4.7,.1,2.7,DK,'paint');T.add(b,'SAVOY',0,3.64,3.27,.2,{color:'#f4dfa6'});for(const s of[-1,1])b.tube([[s*2,3.8,3],[s*2,5.5,.5]],.03,'#8a6a3a','metal',5);b.box(0,.02,2,2.2,.03,3,'#7a2230')});
  // ---- the oval shelter
  const cap=(h,r,k=12)=>{const p=[];for(let i=0;i<=k;i++){const a=-PI/2+i/k*PI;p.push([h+Math.cos(a)*r,Math.sin(a)*r])}for(let i=0;i<=k;i++){const a=PI/2+i/k*PI;p.push([-h+Math.cos(a)*r,Math.sin(a)*r])}return p};
  const rim=(h,r,step,fn)=>{const A=2*h,B=PI*r,n=Math.round((2*A+2*B)/step);for(let i=0;i<n;i++){let s=(i+.5)*(2*A+2*B)/n,x,z,a;if(s<A){x=-h+s;z=r;a=0}else if((s-=A)<B){a=s/r;x=h+Math.sin(a)*r;z=Math.cos(a)*r}else if((s-=B)<A){x=h-s;z=-r;a=PI}else{a=PI+(s-A)/r;x=-h+Math.sin(a)*r;z=Math.cos(a)*r}b.at(x,0,z,a,()=>fn(i,n))}};
  b.at(104.9,gy(104.9,377.65),377.65,.38,()=>{const h=7.13,R=5.43,c=2.45,rnd=kit.rng('kiosk');
   b.prism(cap(h,3.7,16),-.5,.62,'#a9a79f','stone').prism(cap(h,c+.12),.1,.45,'#6f6c64','stone').prism(cap(h,c),.55,.45,W2,'stone').prism(cap(h,c-.42),1,1.55,'#8a8069','glow').prism(cap(h,c),2.55,.9,WH);
   rim(h,c-.03,1.15,(i,n)=>{b.box(-.575,1,-.03,.06,1.56,.07,'#4b5357','metal').face([[-.56,1,.0],[.56,1,.0],[.56,2.55,.0],[-.56,2.55,.0]],'#a9bcc0','pane').box(0,.98,0,1.18,.05,.16,'#8d9599','metal');
    if(i%6===5)b.box(0,.12,.02,.98,2.4,.1,'#39484e','glass').box(.36,1.1,.1,.03,.35,.05,'#d5d8d8','metal');
    else for(let y=0;y<4;y++){b.box(0,1.03+y*.37,-.2,1.12,.05,.14,'#5a4a38','glow');for(let k=0;k<6;k++){const q=rnd()*8|0,X=-.45+k*.18,Y=1.08+y*.37;const F=(x,y,w,h,z,c)=>b.face([[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]],c,'glow');F(X,Y,.155,.24,-.215,['#6b3632','#3b5062','#83713f','#77736a','#4b5e4b','#59485a','#8d8778','#3a3a3c'][q]);F(X,Y+.175,.13,.04,-.208,q%3?'#b8b2a4':'#8a2f2a');if(q%2)F(X,Y+.03,.09,.11,-.208,['#8d7a66','#5e6a70','#a08c78'][(q+k)%3])}}
    if(i%6===1||i%6===2){for(let k=0;k<3;k++)b.box(0,.53,.28+k*.13,1.1,.04,.1,'#9a6a3c','wood');b.box(-.4,.1,.41,.06,.43,.36,DK,'metal').box(.4,.1,.41,.06,.43,.36,DK,'metal')}});
   // wide cantilevered roof: thin white edge, stepped soffit with a ring of lamps
   b.prism(cap(h,c+1.2,16),3.26,.2,WH).prism(cap(h,R-.12,20),3.4,.12,WH).prism(cap(h,R,24),3.5,.34,WH).prism(cap(h,R+.05,24),3.84,.06,'#9aa1a3','metal').prism(cap(h-.3,2.2,14),3.9,.36,W2).prism(cap(h-.3,2.35,14),4.26,.08,'#9aa1a3','metal');
   rim(h,4.5,2.3,()=>b.cyl(0,3.35,0,.17,.17,.06,'#ffe9c4','glow',12));
   for(const s of[0,1])b.at(0,0,0,s*PI,()=>{T.add(b,'PARADEPLATZ',0,3.67,R+.02,.25,{color:'#0f2f5c',sans:1,sp:'8px'});T.add(b,'Kiosk Säumärt',-3.6,3,c+.03,.26,{color:'#a02c2c',sans:1});T.add(b,'Billette · Zeitungen · Kafi',3.4,3,c+.03,.2,{color:'#30383c',sans:1})});
   b.at(h+R-.55,4.6,0,PI/2,()=>{b.cyl(0,-.7,-.12,.05,.05,.3,DK,'metal',8);b.at(0,0,-.14,0,()=>b.cyl(0,0,0,.5,.5,.26,DK,'paint',26),1,PI/2);b.clock(0,0,.14,.45,{face:'#f3f0e4',mark:'#15181a',hand:'#15181a',roman:false})})});
  // ---- square furniture
  postClock(b,122,gy(122,365),365,.7);
  const lamp=(x,z)=>b.at(x,gy(x,z),z,.4,()=>{b.lathe(0,-.2,0,[[.3,0],[.3,.4],[.17,.6],[.12,1],[.075,1.15],[.06,4],[.11,4.1],[.04,4.4]],'#24352f','paint',12);for(const s of[-1,1])b.tube([[0,3.7,0],[s*.4,3.75,0],[s*.62,4.1,0]],.03,'#24352f','paint',5).sphere(s*.62,4.32,0,.2,'#ffe8bd','glow',9).cyl(s*.62,4.08,0,.07,.11,.07,'#24352f','paint',8);b.sphere(0,4.62,0,.24,'#ffe8bd','glow',9)});
  const cs=wall([70.9,367.2],[105.4,352.8]),off=(w,x,z)=>[w[0]+Math.cos(w[2])*x+Math.sin(w[2])*z,w[1]-Math.sin(w[2])*x+Math.cos(w[2])*z];for(const x of[-14,-5,5,14])lamp(...off(cs,x,4.6));
  // the confectioner's little tables
  const sp=wall([110.9,399.7],[127.3,394.9]);for(let i=0;i<4;i++){const[x,z]=off(sp,-6+i*3.2+(i>1?1.6:0),2.75);b.at(x,gy(x,z),z,sp[2]+i*.5,()=>{b.cyl(0,0,0,.22,.2,.03,DK,'metal',12).cyl(0,.03,0,.03,.03,.68,DK,'metal',6).cyl(0,.71,0,.34,.34,.03,'#e9e6dc','stone',18).cyl(.12,.74,.05,.09,.1,.015,WH,'paint',10).cyl(.12,.755,.05,.03,.045,.06,WH,'paint',10);for(let k=0;k<3;k++)b.sphere(-.1+k*.05,.765,-.08+k%2*.06,.026,['#d98aa0','#8fb27a','#c79a5a'][k],'matte',7);
   for(const s of[-1,1])b.at(s*.68,0,0,-s*PI/2,()=>{b.cyl(0,.44,0,.2,.2,.03,'#8a2636','paint',10);for(const[p,q]of[[-1,-1],[1,-1],[-1,1],[1,1]])b.tube([[p*.13,.44,q*.13],[p*.18,0,q*.18]],.013,DK,'metal',4);b.tube([[-.17,.45,-.14],[-.17,.85,-.2],[.17,.85,-.2],[.17,.45,-.14]],.014,DK,'metal',4)})})}
 })}};
export default mod;
