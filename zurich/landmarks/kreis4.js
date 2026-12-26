// Kreis 4: Volkshaus (1910), Helvetiaplatz with the market and the Denkmal der Arbeit, neon of the Langstrasse, St. Jakob church (1901).
// Walls and roofs come from the official 3D buildings (kreis4-data.js). Coordinates relative to -769,-255; y = metres above the lake.
import DATA from './kreis4-data.js';
import SPOTS from './kreis4-neon.js';
const OX=-769,OZ=-255,PI=Math.PI,VG=4.4,CG=5.05;
const T0=[-20.8,4.2],TR=4.28,CT=[122.45,186.35],CA=-.84;   // round corner tower of the Volkshaus; church tower and the side facing Stauffacherstrasse
const PLASTER='#d3cec0',TRIM='#b7ae9b',SAND='#c9bb98',DRESS='#a98f68',GLASS='#3b4a52';
// neon: t text, c colour, k kind: v upright blade, h flat on the wall, i with a picture; b blinks
const NEON=[{t:'NACHTFALTER',c:'#ff3d7f',k:'v'},{t:'Kebab Bosporli',c:'#ffb02e',k:'h',i:'kebab',s:'Döner · Dürüm · Falafel'},{t:'BLAUE STUND',c:'#45b8ff',k:'v',b:1},{t:'Bar Glüehwürmli',c:'#b8ff4a',k:'h',i:'glass',s:'offen bis spät'},
 {t:'KINO MORGENROT',c:'#ff4a3a',k:'kino'},{t:'HOTEL HALBMOND',c:'#7de8ff',k:'v'},{t:'Karaoke Chräie',c:'#ff6ad5',k:'h',i:'note',s:'jede Nacht falsch',b:1},{t:'BILLARD',c:'#5cff9a',k:'v'},{t:'Pizza Mezzaluna',c:'#ff5a3c',k:'h',i:'pizza',s:'al taglio'},
 {t:'24 H KIOSK',c:'#ffe14a',k:'v'},{t:'Tanzbar Libelle',c:'#c78bff',k:'h',i:'glass',s:'1. Stock'},{t:'COCKTAILS',c:'#ff3d7f',k:'v',b:1},{t:'Kebab Halbi Nacht',c:'#ff8a2e',k:'h',i:'kebab',s:'mit allem'},{t:'JUKEBOX',c:'#45b8ff',k:'v'},{t:'Bar zum Kater',c:'#ffd24a',k:'h',i:'cat',s:'seit gestern'},{t:'LUNGO BAR',c:'#ff6b4a',k:'v'}];
export default{id:'kreis4',name:'Volkshaus, Helvetiaplatz und St. Jakob',x:OX,z:OZ,y:0,radius:1300,
 hide:Object.keys(DATA).map(id=>({id})),
 clear:[{x:OX-47,z:OZ-38,r:4},{x:OX-37.5,z:OZ-66,r:12}],
 build(ctx,kit){const{THREE,U}=kit,b=new kit.Builder(),A=new Map(),gnd=(x,z)=>ctx.world.terrain(x+OX,z+OZ);
 const put=(mat,col,...p)=>{const k=mat+'|'+col;let a=A.get(k);if(!a)A.set(k,a=[]);for(const v of p.length===4?[p[0],p[1],p[2],p[0],p[2],p[3]]:p)a.push(v)};
 const line=(x1,z1,x2,z2)=>{const L=Math.hypot(x2-x1,z2-z1),tx=(x2-x1)/L,tz=(z2-z1)/L;return{L,P:(s,y,d)=>[x1+tx*s-tz*d,y,z1+tz*s+tx*d]}};
 const side=(x,z,a)=>{const c=Math.cos(a),q=Math.sin(a);return(s,y,d)=>[x+c*s+q*d,y,z-q*s+c*d]};   // wall frame at a point, looking to angle a
 const block=(P,s0,s1,y0,y1,d0,d1,mat,col,f='fstu')=>{for(const c of f){if(c==='f')put(mat,col,P(s0,y0,d1),P(s1,y0,d1),P(s1,y1,d1),P(s0,y1,d1));
  else if(c==='s'){put(mat,col,P(s0,y0,d0),P(s0,y0,d1),P(s0,y1,d1),P(s0,y1,d0));put(mat,col,P(s1,y0,d1),P(s1,y0,d0),P(s1,y1,d0),P(s1,y1,d1))}
  else if(c==='t')put(mat,col,P(s0,y1,d1),P(s1,y1,d1),P(s1,y1,d0),P(s0,y1,d0));else if(c==='u')put(mat,col,P(s0,y0,d0),P(s1,y0,d0),P(s1,y0,d1),P(s0,y0,d1))}};
 // window with a stone surround; s = middle, y = sill; o.arch, o.m mullions, o.f surround width, o.lou louvres
 const win=(P,s,y,w,h,o={})=>{const f=o.f??.17,d=o.d??.14,st=o.st||TRIM,fr=o.fr||'#efece2',gl=o.gl||GLASS,g=.025,W=w/2,top=o.arch?y+h-W:y+h,gm=o.lou?'matte':'glass';
  put(gm,gl,P(s-W,y,g),P(s+W,y,g),P(s+W,top,g),P(s-W,top,g));
  for(const e of[-1,1])block(P,e>0?s+W:s-W-f,e>0?s+W+f:s-W,y,top,0,d,'stone',st,'fs');
  if(o.arch){const n=8,q=(a,r)=>[s-Math.cos(a)*r,top+Math.sin(a)*r];for(let i=0;i<n;i++){const a=i*PI/n,c=(i+1)*PI/n,[x0,y0]=q(a,W),[x1,y1]=q(c,W),[X0,Y0]=q(a,W+f),[X1,Y1]=q(c,W+f);
    put(gm,gl,P(s,top,g),P(x1,y1,g),P(x0,y0,g));put('stone',st,P(x0,y0,d),P(x1,y1,d),P(X1,Y1,d),P(X0,Y0,d));put('stone',st,P(x0,y0,g),P(x1,y1,g),P(x1,y1,d),P(x0,y0,d));put('stone',st,P(X0,Y0,d),P(X1,Y1,d),P(X1,Y1,0),P(X0,Y0,0))}
    block(P,s-.16,s+.16,y+h-.05,y+h+f+.14,0,d+.07,'stone',st,'fsu')}
  else block(P,s-W-f,s+W+f,top,top+f*1.2,0,d+.02,'stone',st);
  block(P,s-W-f-.06,s+W+f+.06,y-.16,y,0,d+.1,'stone',st);
  if(o.lou){for(let k=.25;k<h-W*.5;k+=.42)block(P,s-W,s+W,y+k,y+k+.12,g,.1,'wood','#6b5a45','fu');return}
  const m=o.m??1;for(let i=1;i<=m;i++){const q=s-W+w*i/(m+1);block(P,q-.035,q+.035,y,o.arch?y+h-W*(1-Math.sqrt(Math.max(0,1-((q-s)/W)**2))):top,g,.075,o.tr?'stone':'matte',fr,'fs')}
  if(h>1.3){const t=o.arch?top:y+h*.68;block(P,s-W,s+W,t-.035,t+.035,g,.07,'matte',fr,'ftu')}};
 // ---- is a point outside of everything we draw? (looks at the official roofs from above) ----
 const roofs=[];for(const id in DATA){const r=DATA[id].r;for(let i=0;i<r.length;i+=9)roofs.push(r.slice(i,i+9))}
 const free=(x,z,y)=>{for(const q of roofs){const d=(q[5]-q[8])*(q[0]-q[6])+(q[6]-q[3])*(q[2]-q[8]);if(Math.abs(d)<1e-4)continue;const u=((q[5]-q[8])*(x-q[6])+(q[6]-q[3])*(z-q[8]))/d,v=((q[8]-q[2])*(x-q[6])+(q[0]-q[6])*(z-q[8]))/d,w=1-u-v;if(u>=0&&v>=0&&w>=0&&u*q[1]+v*q[4]+w*q[7]>y)return false}return true};
 const inW=(t,s,y)=>{for(let i=0;i<t.length;i+=6){const d=(t[i+3]-t[i+5])*(t[i]-t[i+4])+(t[i+4]-t[i+2])*(t[i+1]-t[i+5]);if(Math.abs(d)<1e-5)continue;const u=((t[i+3]-t[i+5])*(s-t[i+4])+(t[i+4]-t[i+2])*(y-t[i+5]))/d,v=((t[i+5]-t[i+1])*(s-t[i+4])+(t[i]-t[i+4])*(y-t[i+5]))/d;if(u>=-.02&&v>=-.02&&u+v<=1.02)return true}return false};
 const used=[];
 for(const id in DATA){const D=DATA[id],church=id==='B0FF1289',col=church?SAND:PLASTER;
  for(let i=0;i<D.r.length;i+=9){const q=D.r.slice(i,i+9);if(church&&Math.max(q[1],q[4],q[7])>46)continue;const p=[[q[0],q[1],q[2]],[q[3],q[4],q[5]],[q[6],q[7],q[8]]],ny=(q[5]-q[2])*(q[6]-q[0])-(q[3]-q[0])*(q[8]-q[2]);
   const flat=Math.max(q[1],q[4],q[7])-Math.min(q[1],q[4],q[7])<.25;if(ny<0)p.reverse();put(flat?'stone':'tile',flat?'#8e8a80':church?'#74402f':'#6b4538',...p)}
  for(const{f,t}of D.w){if(church&&f[4]>46)continue;const{L,P}=line(...f);if(L<.05)continue;const low=f[4]<4;
   for(let i=0;i<t.length;i+=6){const y=v=>low&&v<f[4]+.3?v-1.2:v,a=[P(t[i],y(t[i+1]),0),P(t[i+2],y(t[i+3]),0),P(t[i+4],y(t[i+5]),0)],c=(t[i+2]-t[i])*(t[i+5]-t[i+1])-(t[i+4]-t[i])*(t[i+3]-t[i+1]);if(c<0)a.reverse();put('stone',col,...a)}
   const ok=(s,y,w,h)=>{for(const[e,g]of[[-1,0],[1,0],[-1,1],[1,1],[0,1]])if(!inW(t,s+e*(w/2+.25),y+g*(h+.25)))return false;const p=P(s,0,2);if(!free(p[0],p[2],y+h*.5))return false;for(const u of used)if(Math.hypot(u[0]-p[0],u[2]-p[2])<(u[3]+w)/2&&Math.abs(u[1]-y)<Math.max(1.2,(u[4]+h)/2))return false;used.push([p[0],y,p[2],w,h]);return true};
   const out=y=>{const p=P(L/2,0,2);return free(p[0],p[2],y)},st=church?DRESS:TRIM;
   // coping on sloping gable edges, cornice under level eaves
   const E=new Map();for(let i=0;i<t.length;i+=6)for(const[j,k]of[[0,2],[2,4],[4,0]]){const p=[t[i+j],t[i+j+1]],q=[t[i+k],t[i+k+1]],K=[p,q].map(v=>v.map(n=>n.toFixed(1)).join()).sort().join('|');E.set(K,E.has(K)?null:[p,q])}
   if(L>1.2)for(const e of E.values()){if(!e)continue;const[p,q]=e[0][0]<e[1][0]?e:[e[1],e[0]],ds=q[0]-p[0],dy=q[1]-p[1];if(ds<.6||!church&&Math.abs(dy)>.3||Math.min(p[1],q[1])<f[4]+3)continue;const mid=P((p[0]+q[0])/2,0,2),ym=(p[1]+q[1])/2;if(inW(t,(p[0]+q[0])/2,ym+.4)||!free(mid[0],mid[2],ym-.4))continue;
     const m0=P((p[0]+q[0])/2,0,0);if(D.w.some(v=>{const l=line(...v.f);if(l.L<.5||v.t===t)return false;const o=l.P(0,0,0),e=l.P(1,0,0),n=l.P(0,0,1),X=m0[0]-o[0],Z=m0[2]-o[2],k=X*(e[0]-o[0])+Z*(e[2]-o[2]);return Math.abs(X*(n[0]-o[0])+Z*(n[2]-o[2]))<.35&&inW(v.t,k,ym+.5)}))continue;
     const d=church?.24:.3,h=.34,B=(s,y,dd)=>P(s,y,dd),u=[[p[0],p[1]],[q[0],q[1]]],lo=church?.24:-.02;put('stone',st,B(u[0][0],u[0][1]-h,d),B(u[1][0],u[1][1]-h,d),B(u[1][0],u[1][1]+lo,d),B(u[0][0],u[0][1]+lo,d));put('stone',st,B(u[0][0],u[0][1]+lo,d),B(u[1][0],u[1][1]+lo,d),B(u[1][0],u[1][1]+lo,-.3),B(u[0][0],u[0][1]+lo,-.3));put('stone',st,B(u[0][0],u[0][1]-h,0),B(u[1][0],u[1][1]-h,0),B(u[1][0],u[1][1]-h,d),B(u[0][0],u[0][1]-h,d));put('stone',st,B(u[1][0],u[1][1]+lo,-.3),B(u[0][0],u[0][1]+lo,-.3),B(u[0][0],u[0][1]-.1,-.3),B(u[1][0],u[1][1]-.1,-.3));
     if(church&&Math.abs(dy)>1.5){const n=Math.floor(ds/1.7);for(let k=1;k<=n;k++){const z=k/(n+.5),c=P(p[0]+ds*z,0,.02);b.sphere(c[0],p[1]+dy*z+.42,c[2],.2,DRESS,'stone',7)}const hi=dy>0?q:p,c=P(hi[0],0,-.02);b.cyl(c[0],hi[1]+.2,c[2],.2,.12,.7,DRESS,'stone',8).sphere(c[0],hi[1]+1.05,c[2],.26,DRESS,'stone',8)}}
   if(low&&L>1&&out(5.6))block(P,-.06,L+.06,f[4]-1.2,church?CG+.9:VG+.75,0,.1,'stone',church?'#a89c84':'#a39b8b','ft');
   if(!church){
    if(L>2.4){const n=Math.max(1,Math.round((L-1)/3.55)),bw=(L-.6)/n,wing=id==='68E973CB';
     for(let i=0;i<n;i++){const s=.3+(i+.5)*bw,portal=f[0]<-21&&f[0]>-22&&L>13&&s>7.4;
      if(low&&!portal)if(L<4?ok(s,VG+1.1,1.2,2.4)&&(win(P,s,VG+1.1,1.2,2.4,{arch:1}),1):ok(s,VG+.95,2.3,3.1))if(L>=4)win(P,s,VG+.95,2.3,3.1,{arch:1,m:2,f:.24,fr:'#3b4038'});
      for(const[y,h,w]of[[9.95,2.15,.95],[13.4,2.1,.95],[16.65,1.65,.85],[20.3,1.6,.85],[23.1,1,.8]]){if(portal&&y<9.9)continue;for(const e of L<4?[0]:[-.68,.68])if(ok(s+e,y,w,h))win(P,s+e,y,w,h,{m:1,f:.13,d:.1})}}}
    if(L>2.4&&low&&out(9))block(P,-.02,L+.02,8.95,9.3,0,.2,'stone',TRIM);if(L>2.4&&low&&out(16))block(P,-.02,L+.02,16.0,16.18,0,.12,'stone',TRIM)}
   else if(f[5]<44&&L>1.5){
    const big=L>6.5;if(big)for(const h of[8.4,7.2,6,4.8]){const w=Math.min(4.6,L*.45);if(ok(L/2,8.6,w,h)){win(P,L/2,8.6,w,h,{arch:1,m:w>3?3:2,f:.42,d:.24,st:DRESS,fr:DRESS,tr:1,gl:'#4c5a66'});if(ok(L/2,8.6+h+1.6,1.1,1.6))win(P,L/2,8.6+h+1.6,1.1,1.6,{arch:1,m:0,f:.2,st:DRESS});break}}
    const n=Math.max(1,Math.floor(L/2.7));for(let i=0;i<n;i++){const s=(i+.5)*L/n;for(const h of[4.4,3.2,2.2])if(ok(s,8.8,1.15,h)){win(P,s,8.8,1.15,h,{arch:1,m:1,f:.24,d:.18,st:DRESS,fr:DRESS,gl:'#4c5a66'});break}if(low&&ok(s,CG+1.5,.95,1.5))win(P,s,CG+1.5,.95,1.5,{m:1,f:.2,st:DRESS})}
    if(low&&L>2&&out(8))block(P,-.02,L+.02,7.75,8.0,0,.18,'stone',DRESS)}
  }}
 // ---- Volkshaus: round corner tower, portal, lettering ----
 {const[x,z]=T0;for(const[y,h,o]of[[8.95,.35,.22],[16,.2,.14],[21.2,.35,.24],[27.75,.3,.22],[28.3,.42,.55]])b.cyl(x,y,z,TR+o*.7,TR+o,h,TRIM,'stone',40);b.cyl(x,3,z,TR+.1,TR+.1,2.15,'#a39b8b','stone',40);
  b.lathe(x,28.72,z,[[TR+.6,0],[TR+.1,.4],[TR*.72,1.05],[TR*.3,1.6],[.12,2.1],[0,2.1]],'#6f7f74','copper',40).cyl(x,30.7,z,.05,.035,5,'#d8d8d2','metal',8).sphere(x,35.7,z,.14,'#d9b04a','gold',10);
  const S=(a,y,w,h,o)=>win(side(x+Math.sin(a)*(TR-.02),z+Math.cos(a)*(TR-.02),a),0,y,w,h,{f:.13,d:.13,...o}),a0=-.93;
  for(const k of[-1,0,1])for(const[y,h]of[[VG+1.1,2.6],[9.95,2.15],[13.4,2.1],[17.3,2.1]])S(a0+k*.42,y,y<9?1.25:1,h,{arch:y<9,m:1,fr:y<9?'#3b4038':undefined});
  for(let i=0;i<14;i++){const a=a0+i*PI/7;S(a,22.6,.95,3.7,{arch:1,m:1});}
  const w=DATA.AF523E34.w.find(w=>w.f[0]<-21&&w.f[0]>-22&&Math.hypot(w.f[2]-w.f[0],w.f[3]-w.f[1])>13).f,{P,L}=line(...w),s=10.9,g=gnd(...[P(s,0,1)].flatMap(p=>[p[0],p[2]]));
  block(P,s-2.9,s+2.9,g-1,8.9,0,.45,'stone','#b3a78e','fst');block(P,s-3.15,s+3.15,8.9,9.35,0,.85,'stone',TRIM);
  win(P,s,g+.12,3.3,4.1,{arch:1,m:0,d:.62,f:.34,gl:'#2c3331',st:'#c2b79f'});
  for(const e of[-1,1]){block(P,s+e*.82-.7,s+e*.82+.7,g+.05,g+2.55,.46,.56,'wood','#4d3524','fst');block(P,s+e*.82-.5,s+e*.82+.5,g+.95,g+2.35,.56,.58,'glass','#5b6a68','f');block(P,s+e*.12-.02,s+e*.12+.02,g+1,g+1.5,.56,.64,'gold','#c99b45','fs');
   const c=P(s+e*2.45,0,.62);b.column(c[0],g-.2,c[2],.23,8.9-g+.2,'#c2b79f');const l=P(s+e*2.45,0,1.02);b.sphere(l[0],g+2.9,l[2],.17,'#ffe2ad','glow',10).cyl(l[0],g+3.03,l[2],.07,.1,.1,'#33332f','metal',8)}
  block(P,s-1.6,s+1.6,g+2.56,g+2.7,.46,.62,'wood','#4d3524','ftu');block(P,s-2.6,s+2.6,g-.6,g+.1,0,1.1,'stone','#a9a294','fst');
  const at=(P,s,y,d,str,o)=>{const p=P(s,y,d),q=P(s,y,d+1);b.at(p[0],y,p[2],Math.atan2(q[0]-p[0],q[2]-p[2]),()=>b.text(str,0,0,0,o))};
  at(P,s,9.72,.24,'VOLKSHAUS',{size:.62,color:'#3a342a',font:'Georgia,serif'});at(P,s,8.55,.47,'1910',{size:.3,color:'#4b4335',font:'Georgia,serif'});
  const N=line(...DATA.AF523E34.w.find(w=>w.f[5]>24&&Math.abs(w.f[0]+7.43)<.02).f);at(N.P,N.L/2,12.75,.17,'VOLKSHAUS',{size:.7,color:'#3a342a',font:'Georgia,serif'});
  // striped sun blinds of the restaurant towards Helvetiaplatz
  const n=Math.round((N.L-1)/3.55),bw=(N.L-.6)/n;for(let i=1;i<n-1;i++){const c=.3+(i+.5)*bw;for(let k=0;k<6;k++){const a=c-1.45+k*2.9/6,e=a+2.9/6,m=k%2?'#efe8d6':'#8f3a30';put('paint',m,N.P(a,7.55,1.45),N.P(e,7.55,1.45),N.P(e,8.75,.2),N.P(a,8.75,.2));put('paint',m,N.P(e,7.53,1.45),N.P(a,7.53,1.45),N.P(a,8.73,.2),N.P(e,8.73,.2));put('paint',m,N.P(a,7.3,1.46),N.P(e,7.3,1.46),N.P(e,7.55,1.46),N.P(a,7.55,1.46))}}}
 // ---- St. Jakob: tower with clocks and belfry, eight-sided lantern, copper spire ----
 const[cx,cz]=CT;for(let k=0;k<4;k++){const a=CA+k*PI/2,R=4.36,P=side(cx+Math.sin(a)*R,cz+Math.cos(a)*R,a),H=4.36;let F=4.4;for(const{f}of DATA.B0FF1289.w){const l=line(...f),m=l.P(l.L/2,0,0),n=l.P(l.L/2,0,1);if(l.L>4&&f[5]>30&&f[5]<36&&(n[0]-m[0])*Math.sin(a)+(n[2]-m[2])*Math.cos(a)>.96&&Math.hypot(m[0]-cx,m[2]-cz)<8)F=Math.max(F,(m[0]-cx)*Math.sin(a)+(m[2]-cz)*Math.cos(a))}const Q=side(cx+Math.sin(a)*F,cz+Math.cos(a)*F,a);
  for(const[y,h,d]of[[19.2,.4,.2],[33.9,.5,.3]])block(Q,-3.15-d*.4,3.15+d*.4,y,y+h,-.3,d,'stone',DRESS);
  for(const[y,h,d]of[[39.1,.35,.26],[44.5,.65,.6]])block(P,-H-d,H+d,y,y+h,-.5,d,'stone',DRESS);
  for(const e of[-1,1])for(const[y0,y1]of[[34.4,39.1],[39.45,44.5]])block(P,e*(H-.45)-.55,e*(H-.45)+.55,y0,y1,-.3,.16,'stone','#b7a27c','fs');
  for(const y of[12.5,22.5,26.6])win(Q,0,y,.9,2.2,{arch:1,m:0,f:.24,st:DRESS});
  for(const s of[-2.1,0,2.1])win(P,s,35.2,1.35,3.5,{arch:1,lou:1,f:.26,d:.24,st:DRESS,gl:'#2a2622'});
  const c=P(0,41.9,.2);b.at(c[0],41.9,c[2],a,()=>b.cyl(0,0,0,.01,.01,.01,DRESS).torus(0,0,.02,1.98,.16,DRESS,'stone',32).clock(0,0,.08,1.9,{face:'#17181a',mark:'#d9ae4a',hand:'#e6bd58'}));
  b.at(P(0,0,.25)[0],45.15,P(0,0,.25)[2],a,()=>b.balustrade(0,0,0,8.6,1.05,SAND,.5));
  const q=P(-H+.05,0,.05);b.box(q[0],45.1,q[2],.85,1.5,.85,DRESS,'stone').spire(q[0],46.6,q[2],.55,2.6,DRESS,'stone',4).sphere(q[0],49.25,q[2],.17,'#d9ae4a','gold',8);
  if(!k){const P=Q,g=gnd(P(0,0,2)[0],P(0,0,2)[2]);block(P,-2.7,2.7,g-1,g+5.7,-.2,.7,'stone','#b7a27c','fst');win(P,0,g+.35,2.7,4.3,{arch:1,m:0,d:.95,f:.4,st:DRESS,gl:'#3a2a1e',lou:0});block(P,-1.3,1.3,g+.3,g+3.2,.7,.8,'wood','#5d3c26','ft');for(const s of[-.02,.6,-.64])block(P,s,s+.04,g+.35,g+3.15,.8,.84,'matte','#33241a','f');
   put('stone',DRESS,P(-3.1,g+5.7,.95),P(3.1,g+5.7,.95),P(0,g+7.5,.95));put('stone',DRESS,P(3.1,g+5.7,.95),P(3.1,g+5.7,0),P(0,g+7.5,0),P(0,g+7.5,.95));put('stone',DRESS,P(-3.1,g+5.7,0),P(-3.1,g+5.7,.95),P(0,g+7.5,.95),P(0,g+7.5,0));block(P,-3.1,3.1,g+5.55,g+5.72,0,1.02,'stone',DRESS);
   for(let i=0;i<3;i++)block(P,-2.9-i*.3,2.9+i*.3,g-.8,g+.33-i*.11,0,1.5+i*.35,'stone','#a89f8c','fst');const e=P(0,0,.98);b.at(e[0],g+6.2,e[2],a,()=>b.text('ST. JAKOB',0,0,0,{size:.36,color:'#3b2f1f',font:'Georgia,serif'}))}}
 b.at(cx,0,cz,CA,()=>{b.cyl(0,44.9,0,3.35,3.35,1.1,DRESS,'stone',8);b.cyl(0,46,0,3.02,3.02,9,SAND,'stone',8);b.cyl(0,54.5,0,3.15,3.6,.7,DRESS,'stone',8);
  b.lathe(0,55.2,0,[[3.55,0],[3.2,.7],[2.55,1.9],[2.05,3.6],[1.75,6],[1.2,14],[.55,24],[.12,30.6],[0,30.7]],'#6fa08c','copper',8).cyl(0,85.7,0,.06,.04,2.1,'#d9ae4a','gold',8).sphere(0,86.0,0,.3,'#d9ae4a','gold',12).box(0,87.0,0,.85,.09,.07,'#d9ae4a','gold')});
 for(let i=0;i<8;i++){const a=CA+PI/8+i*PI/4,r=3.02*Math.cos(PI/8);win(side(cx+Math.sin(a)*r,cz+Math.cos(a)*r,a),0,47.6,1.15,5.2,{arch:1,lou:1,f:.22,d:.2,st:DRESS,gl:'#2a2622'})}
 // ---- Helvetiaplatz: two rows of market stalls in front of the Amtshaus ----
 const dir=[.837,.548],R=kit.rng('helvetia'),row=(d,ry,k0)=>{for(let i=0;i<5;i++){const u=(i-2)*4.5,x=-27.4-.548*d+dir[0]*u,z=-81.6+.837*d+dir[1]*u,y=gnd(x,z),c=[['#3f7f4a','#f1ecdc'],['#b8392f','#f1ecdc'],['#2f6690','#f1ecdc'],['#d79a2b','#f1ecdc'],['#6b4f7d','#f1ecdc']][(i+k0)%5];
  b.at(x,y,z,ry,()=>{for(const e of[-1,1])b.cyl(e*1.6,-.3,-.9,.03,.03,3,'#8a9094','metal',6).cyl(e*1.6,-.3,1,.03,.03,2.65,'#8a9094','metal',6);
   for(let k=0;k<8;k++){const a=-1.8+k*.45,e=a+.45,m=c[k%2];b.face([[a,2.28,1.35],[e,2.28,1.35],[e,2.75,-1.1],[a,2.75,-1.1]],m).face([[e,2.26,1.35],[a,2.26,1.35],[a,2.73,-1.1],[e,2.73,-1.1]],m).box(a+.225,2.05,1.36,.45,.22,.015,m)}
   b.box(0,.66,.45,3.2,.05,1.1,'#8d683f','wood').box(0,-.2,.96,3.1,.86,.03,c[0],'matte');for(const e of[-1,1])b.box(e*1.5,-.2,.4,.07,.86,.9,'#6f5030','wood');
   const G=[['#c8402f','#d97a26','#5d8a3a'],['#e0a83a','#8a9a3c','#7a3550'],['#e9dfae','#d9b45a','#c98a45'],['#d24b6a','#f0d24a','#f3efe6'],['#6d8f3c','#e07b2a','#a8323a']][(i+k0*2)%5];
   for(let k=0;k<4;k++){const X=-1.17+k*.78;b.at(X,.74,.47,0,()=>{b.box(0,0,0,.7,.14,.82,'#a9814f','wood');for(let q=0;q<11;q++)b.sphere(-.24+(q%4)*.16+R()*.03,.17+R()*.03,-.27+((q/4)|0)*.26+R()*.05,.095,G[(k+(R()<.12))%3],'matte',5)},1,.16)}
   b.box(.95,1.05,.98,.3,.2,.02,'#26302b').text(['CHF 4.–','2 für 5','Bio','frisch'][i%4],.95,1.15,1,{size:.075,color:'#f4f1e6'});b.box(0,2.02,.1,1.4,.05,.09,'#ffe6bd','glow');
   if(i%2===k0%2){const m=['#4d6b52','#8a3f35','#3e5670'][i%3];b.cyl(-.3,0,-.45,.16,.13,.85,'#2f3338','matte',8).lathe(-.3,.82,-.45,[[.15,0],[.19,.3],[.21,.5],[.08,.62],[.06,.68]],m,'matte',9).box(-.3,.55,-.29,.28,.6,.02,'#efe9da').sphere(-.3,1.62,-.45,.115,'#d9a883','matte',9).dome(-.3,1.65,-.46,.125,['#4b3524','#b9b2a6','#2a211c'][i%3],'matte',9);for(const e of[-1,1])b.tube([[-.3+e*.2,1.28,-.45],[-.3+e*.27,1.02,-.28],[-.3+e*.15,.98,.02]],.05,m,'matte',5)}
   for(let q=0;q<2;q++)b.box(-1.9-q*.02,q*.3-.1,-.3+q*.05,.55,.28,.38,['#3f7f4a','#2f6690'][q],'paint')})}};
 const na=Math.atan2(-.548,.837);row(11.5,na,0);row(20.5,na+PI,2);
 // ---- Denkmal der Arbeit, Karl Geiser (set up 1964): bronze group on a low stone base ----
 {const x=-47,z=-38,y=gnd(x,z),B='#40362a',J=(r,p)=>{b.tube(p,r,B,'copper',8);for(const q of p)b.sphere(...q,r*1.02,B,'copper',8)};
  b.at(x,y,z,-2.2+PI*.5,()=>{b.box(0,-1,0,5.4,1.12,3.4,'#a8a294','stone').box(0,.12,0,4.2,.75,2.2,'#bdb6a6','stone');
   const fig=(X,Z,ry,H,o={})=>b.at(X,.87,Z,ry,()=>{const w=o.woman;for(const e of[-1,1]){const st=e*(o.step??.3);if(!w)J(.085,[[e*.11,.98,0],[e*.13,.52,st*.55+.06],[e*.13,.08,st]]);b.box(e*.13,0,st+.07,.11,.09,.29,B,'copper')}
    if(w)b.lathe(0,.12,0,[[.27,0],[.25,.35],[.2,.72],[.15,.98]],B,'copper',12);b.lathe(0,.9,0,w?[[.17,0],[.18,.08],[.13,.26],[.17,.42],[.16,.55],[.075,.62],[.065,.72]]:[[.16,0],[.17,.08],[.155,.22],[.215,.45],[.2,.57],[.095,.65],[.08,.75]],B,'copper',12);
    b.at(0,1.71,.03,0,()=>b.sphere(0,0,0,.118,B,'copper',10).box(0,-.03,.1,.03,.05,.05,B,'copper').dome(0,.02,-.02,w?.14:.126,B,'copper',10));if(w)b.sphere(0,1.71,-.12,.075,B,'copper',7);
    for(const[e,q]of[[-1,o.l],[1,o.r]]){const h=q||[e*.3,.86,.05];J(.058,[[e*.2,1.42,0],[(e*.2+h[0])/2+e*.09,(1.42+h[1])/2,h[2]/2-.05],h])}},H);
   fig(-1.2,.1,.25,1.18,{l:[-.34,.95,.2],r:[.36,1.12,.28]});fig(.05,-.15,0,1.12,{woman:1,l:[-.34,1.05,.2],r:[.26,.95,.25]});fig(1.25,.1,-.2,1.2,{step:-.24,l:[-.3,1.1,.28],r:[.33,.92,.1]});fig(.52,.55,-.05,.74,{step:.14,l:[-.24,1.35,-.1]});
   b.text('DENKMAL DER ARBEIT',0,.5,1.12,{size:.17,color:'#4a4336',font:'Georgia,serif'})})}
 // ---- Langstrasse neon: one picture for all signs, two meshes (steady and blinking) ----
 const cv=document.createElement('canvas');cv.width=cv.height=2048;const g=cv.getContext('2d');g.fillStyle='#0c0b10';g.fillRect(0,0,2048,2048);let ux=8,uy=8,rh=0;
 const M=[{p:[],u:[]},{p:[],u:[]}],room=(w,h)=>{if(ux+w>2040){ux=8;uy+=rh+8;rh=0}const r=[ux,uy];ux+=w+8;rh=Math.max(rh,h);return r};
 const quad=(m,P,s,y,d,w,h,r,W,H)=>{const q=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];for(const[a,c]of q){m.p.push(...P(s+a*w/2,y+c*h/2,d));m.u.push((r[0]+(a+1)/2*W)/2048,1-(r[1]+(1-c)/2*H)/2048)}};
 const glow=(c,fn)=>{g.lineCap=g.lineJoin='round';for(const[w,bl,al,s]of[[7,16,.4,c],[4.5,4,1,c],[1.4,0,.65,'#fff0e0']]){g.save();g.globalAlpha=al;g.shadowColor=c;g.shadowBlur=bl;g.strokeStyle=s;g.lineWidth=w;fn();g.restore()}};
 const icon={glass:(x,y)=>{g.beginPath();g.moveTo(x-38,y-40);g.lineTo(x+38,y-40);g.lineTo(x,y+6);g.closePath();g.moveTo(x,y+6);g.lineTo(x,y+46);g.moveTo(x-22,y+46);g.lineTo(x+22,y+46);g.moveTo(x+8,y-20);g.lineTo(x+34,y-58);g.stroke()},kebab:(x,y)=>{g.beginPath();g.moveTo(x,y-58);g.lineTo(x,y+56);for(let i=0;i<5;i++){const w=36-i*6;g.moveTo(x-w,y-38+i*18);g.lineTo(x+w,y-34+i*18)}g.stroke()},note:(x,y)=>{g.beginPath();g.ellipse(x-20,y+36,15,11,0,0,7);g.moveTo(x-5,y+34);g.lineTo(x-5,y-44);g.quadraticCurveTo(x+34,y-34,x+28,y);g.stroke()},pizza:(x,y)=>{g.beginPath();g.moveTo(x-40,y-34);g.quadraticCurveTo(x,y-56,x+40,y-34);g.lineTo(x,y+48);g.closePath();g.moveTo(x-4,y-20);g.arc(x-10,y-20,6,0,7);g.moveTo(x+18,y-8);g.arc(x+12,y-8,6,0,7);g.stroke()},cat:(x,y)=>{g.beginPath();g.arc(x,y+6,32,0,7);g.moveTo(x-30,y-6);g.lineTo(x-28,y-46);g.lineTo(x-8,y-26);g.moveTo(x+30,y-6);g.lineTo(x+28,y-46);g.lineTo(x+8,y-26);g.moveTo(x-46,y+8);g.lineTo(x-14,y+12);g.moveTo(x+46,y+8);g.lineTo(x+14,y+12);g.stroke()}};
 const wide=SPOTS.filter(s=>s[3]<13),step=Math.max(1,Math.floor(wide.length/NEON.length));
 NEON.forEach((n,i)=>{const sp=wide[i*step];if(!sp)return;const x=sp[0]-OX,z=sp[1]-OZ,a=sp[2],y=gnd(x+Math.sin(a),z+Math.cos(a)),P=side(x,z,a),m=M[n.b?1:0];g.textAlign='center';g.textBaseline='middle';
  if(n.k==='v'){const ch=[...n.t],H=ch.length*74+50,W=112,r=room(W,H);g.font='600 66px "Helvetica Neue",Arial,sans-serif';glow(n.c,()=>{ch.forEach((c,k)=>g.strokeText(c,r[0]+W/2,r[1]+64+k*74));g.strokeRect(r[0]+9,r[1]+9,W-18,H-18)});
   const h=Math.min(5.6,ch.length*.52+.3),w=h*W/H,y0=y+4.9,Q=side(...[P(0,0,.35+w/2)].flatMap(p=>[p[0],p[2]]),a+PI/2),Q2=side(...[P(0,0,.35+w/2)].flatMap(p=>[p[0],p[2]]),a-PI/2);
   block(P,-.09,.09,y0-.05,y0+h+.05,.3,.4+w,'metal','#1d1c22');quad(m,Q,0,y0+h/2,.1,w,h,r,W,H);quad(m,Q2,0,y0+h/2,.1,w,h,r,W,H);for(const k of[.4,h-.4])block(P,-.03,.03,y0+k,y0+k+.06,0,.32,'metal','#2b2b30')}
  else if(n.k==='h'){g.font='italic 500 84px "Trebuchet MS",Verdana,sans-serif';g.letterSpacing='6px';const W=Math.ceil(g.measureText(n.t).width)+190,H=170,r=room(W,H);glow(n.c,()=>{g.strokeText(n.t,r[0]+W/2+58,r[1]+68)});glow(i%2?'#ff4f86':'#ffd9a0',()=>icon[n.i](r[0]+72,r[1]+82));g.letterSpacing='0px';g.font='600 32px "Helvetica Neue",Arial,sans-serif';g.fillStyle='#ffe9c8';g.fillText(n.s,r[0]+W/2+58,r[1]+140);
   const w=Math.min(5.2,W*.0066),h=w*H/W;block(P,-w/2-.05,w/2+.05,y+4.35,y+4.45+h,0,.16,'metal','#1d1c22');quad(m,P,0,y+4.4+h/2,.18,w,h,r,W,H)}
  else{ // cinema: canopy with bulbs, film titles, upright name
   const W=900,H=150,r=room(W,H);g.font='600 92px "Helvetica Neue",Arial,sans-serif';glow(n.c,()=>g.strokeText(n.t,r[0]+W/2,r[1]+80,W-40));const r2=room(900,190);g.fillStyle='#fff3d6';g.fillRect(r2[0],r2[1],900,190);g.fillStyle='#1b1512';g.font='700 58px "Helvetica Neue",Arial,sans-serif';g.fillText('DER LETZTE NACHTBUS',r2[0]+450,r2[1]+56);g.fillText('20.15   KEINE BREMSEN   22.30',r2[0]+450,r2[1]+134,860);
   const y0=y+3.5;block(P,-2.7,2.7,y0,y0+1.2,0,1.5,'paint','#7d1f22');quad(m,P,0,y0+.6,1.52,5.1,1.02,r2,900,190);block(P,-2.5,2.5,y0-.06,y0-.01,.2,1.35,'glow','#ffe0a6','u');for(let k=0;k<=18;k++)for(const yy of[y0+.03,y0+1.17]){const p=P(-2.65+k*5.3/18,0,1.55);b.sphere(p[0],yy,p[2],.045,'#ffd27a','glow',5)}
   block(P,-2.75,2.75,y0+1.45,y0+2.45,0,.2,'metal','#1d1c22');quad(m,P,0,y0+1.95,.22,5.4,.9,r,W,H)}});
 for(const[k,a]of A){const[mat,col]=k.split('|');b.face(a,col,mat)}
 const O=b.build(),tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;O.userData.neon=M.map(m=>{const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(m.p,3));q.setAttribute('uv',new THREE.Float32BufferAttribute(m.u,2));q.computeVertexNormals();const mt=new THREE.MeshStandardMaterial({map:tx,emissiveMap:tx,emissive:'#ffffff',emissiveIntensity:.35,roughness:.4});O.add(new THREE.Mesh(q,mt));return mt});return O},
 update(dt,ctx,o){o.userData.tick?.();const n=o.userData.neon;if(!n)return;const k=.35+ctx_night(ctx)*.95,t=ctx.time.elapsed||0;n[0].emissiveIntensity=k;const p=t%7;n[1].emissiveIntensity=k*(p>6.1&&Math.sin(t*43)>.1?.15:1)}
};
const ctx_night=ctx=>{const h=ctx.time.hour;return ctx.day!==undefined&&typeof ctx.day==='number'?1-Math.min(1,Math.max(0,ctx.day)):h<6.5||h>19?1:0};
