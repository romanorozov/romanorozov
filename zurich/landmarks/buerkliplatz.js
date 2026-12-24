// Bürkliplatz: Bürkliterrasse with its stone balustrade and Ganymed, steps for the swans, the landing stages of the lake ships,
// the concrete music pavilion of 1908 (Robert Maillart) on Stadthausanlage, the flower and vegetable market, and the flea market in summer.
// Everything inside is written in world metres; the terrace wall, the piers and the pavilion follow the official survey.
import {limb,ganymed,flag} from './buerkliplatz-figures.js';
const PI=Math.PI,X=260,Z=720,ST='#c9c2b1',ST2='#b9b2a1',CON='#e4decd',IRON='#2e383b';
// centre line of the terrace wall, west end to east end
const WALL=[[252.05,772],[255.9,784.6],[267.45,780.95],[270.95,783.85],[274.35,785.8],[277.95,786.7],[281.2,786.8],[284.75,786.3],[288.45,784.65],[291.8,782.4],[293.75,779.8],[295.65,776.45],[296.75,773.55],[307.3,770.7],[308.9,770],[305.7,757.1]];
const PARK=[[219.5,651],[284.5,653],[292,694],[291,703],[240,717],[236.5,712]],TERR=[[252.6,767],[256,760.5],[303.6,747.5],[305.7,757],[308.7,770.1],[256.1,784.4]],APSE=[[267.5,781],[271.1,783.7],[274.5,785.6],[278,786.5],[281.2,786.6],[284.7,786.1],[288.3,784.5],[291.6,782.3],[293.5,779.7],[295.5,776.3],[296.6,773]];
const PIERS=[{a:[255.2,793.6],b:[287,859.8],w:1.5,n:'1'},{a:[311,778.8],b:[337.7,824.9],w:1.5,n:'2'}];
const cw=P=>P.reduce((s,p,i)=>{const q=P[(i+1)%P.length];return s+p[0]*q[1]-q[0]*p[1]},0)>0?P:[...P].reverse();
/** gravel that lies on the ground: the terrain's own triangles cut to a convex outline */
function gravel(b,w,P0,up,col){const P=cw(P0),S=2.5,x0=Math.floor(Math.min(...P.map(p=>p[0]))/S)*S,x1=Math.max(...P.map(p=>p[0])),z0=Math.floor(Math.min(...P.map(p=>p[1]))/S)*S,z1=Math.max(...P.map(p=>p[1]));const H=(x,z)=>w.terrain(x,z)+up;
 const cut=T=>{for(let i=0;i<P.length&&T.length;i++){const a=P[i],c=P[(i+1)%P.length],s=p=>(c[0]-a[0])*(p[2]-a[1])-(c[1]-a[1])*(p[0]-a[0]),o=[];for(let k=0;k<T.length;k++){const p=T[k],q=T[(k+1)%T.length],sp=s(p),sq=s(q);if(sp>=0)o.push(p);if(sp*sq<0){const f=sp/(sp-sq);o.push(p.map((v,e)=>v+(q[e]-v)*f))}}T=o}return T};const out=[];
 for(let x=x0;x<x1;x+=S/2)for(let z=z0;z<z1;z+=S/2){const h=S/2,q=(a,c)=>[a,H(a,c),c];for(const t of[[q(x,z),q(x,z+h),q(x+h,z)],[q(x+h,z),q(x,z+h),q(x+h,z+h)]]){const o=cut(t);for(let k=1;k+1<o.length;k++)out.push(o[0],o[k],o[k+1])}}
 if(out.length)b.face(out.length===4?out.slice(0,3):out,col,'stone')}
const along=(b,a,c,y,fn)=>{const l=Math.hypot(c[0]-a[0],c[1]-a[1]);b.at((a[0]+c[0])/2,y,(a[1]+c[1])/2,-Math.atan2(c[1]-a[1],c[0]-a[0]),()=>fn(l))};
function terrace(b,w){gravel(b,w,TERR,.045,'#c6b999');gravel(b,w,APSE,.055,'#c6b999');
 for(let i=0;i+1<WALL.length;i++)along(b,WALL[i],WALL[i+1],0,l=>{b.box(0,-.6,0,l+.14,3.55,.52,ST2,'stone').box(0,2.93,0,l+.2,.17,.68,ST,'stone').box(0,1.55,0,l+.18,.3,.6,ST2,'stone');
  const n=Math.max(1,Math.round(l/3.6)),s=l/n;for(let k=0;k<n;k++)b.balustrade(-l/2+(k+.5)*s,3.1,0,s-.3,.92,ST,.33)
  for(let k=1;k<n;k++)b.box(-l/2+k*s,3.1,0,.36,.98,.36,ST,'stone')});
 WALL.forEach((p,i)=>{const big=[0,1,2,12,13,15].includes(i);if(i===14)return;const s=big?.62:.38;b.box(p[0],big?1:3.1,p[1],s,big?3.13:.98,s,ST,'stone').box(p[0],big?4.13:4.08,p[1],s+.14,.1,s+.14,ST,'stone');if(big)b.lathe(p[0],4.23,p[1],[[.2,0],[.12,.08],[.24,.22],[.3,.42],[.27,.46],[.02,.46]],ST,'stone',14).sphere(p[0],4.78,p[1],.27,'#4d6b36','leaf',9)});
 // Ganymed on the terrace axis, looking out over the lake
 b.at(282.9,2.95,781.1,.25,()=>{b.box(0,-.3,0,2.5,.45,2.1,ST2,'stone').box(0,.15,0,1.95,.14,1.55,'#a9a496','stone').box(0,.29,0,1.7,1.35,1.3,'#b4ae9f','stone').box(0,1.64,0,1.85,.13,1.45,'#a9a496','stone');b.at(-.28,1.77,0,0,()=>{b.box(.27,0,0,1.35,.07,.85,'#4b5c50','copper');b.at(0,.07,0,0,()=>ganymed(b))},1.38);
  b.text('Ganymed\nHermann Hubacher, 1952',0,.95,.665,{size:.075,color:'#4a463d',weight:600,font:'Georgia,serif'});for(const s of[-1,1])b.box(s*1.05,.15,1,.16,.1,.12,'#ffd9a0','glow')})}
/** broad steps down into the lake beside the terrace, where the swans come out */
function swanSteps(b){
 // the survey's quay line has two gaps at the ends of the round terrace: close them in stone
 b.prism(cw([[289.6,783.8],[290.7,787.15],[294.2,785.6],[296.7,783.4],[296.4,778.4],[292.6,781]]),-1.6,3.42,ST2,'stone').prism(cw([[254.6,785],[254.8,788.4],[260.5,787.3],[260.3,783.8]]),-1.2,3.02,ST2,'stone');
b.at(299.6,0,779.6,.25,()=>{for(let i=0;i<9;i++)b.box(0,-1.6,-.6+i*.36,7.4,3.32-i*.27,.4,i%2?ST:ST2,'stone');b.box(0,-1.6,-2.4,7.4,3.36,3.4,ST2,'stone');for(const s of[-1,1])b.box(s*3.95,-1.6,.55,.5,3.75,4.6,ST2,'stone').box(s*3.95,2.13,.55,.62,.14,4.74,ST,'stone')})}
function pavilion(b){const R=5.35,a0=36*PI/180,A=PI/8,ap=R*Math.cos(A),side=2*R*Math.sin(A),G=2.2,F=G+1.05,E=7.54;
 b.at(255.4,0,669.8,()=>{const oct=(y,r0,r1,h,c,m='stone')=>b.at(0,0,0,a0,()=>b.cyl(0,y,0,r0,r1,h,c,m,8));
  oct(G-.8,4.95,4.95,1.0,ST2);oct(G+.2,4.8,4.8,.7,CON);oct(F-.15,5.02,5.02,.15,ST);
  // entablature ring, bowl-shaped ceiling, bell roof
  b.ring(8,ap-.42,()=>{b.box(0,6.95,0,side*.93,.52,.3,CON,'stone').box(0,7.34,.1,side*.99,.14,.5,ST,'stone').box(0,7.04,.16,side*.8,.05,.04,'#b8924a')
   // flat arch between the columns with a small wreath
   const w=side*.43,o=[[-w,7]];for(let i=0;i<=12;i++){const t=-1+i/6;o.push([w*t,6.2+.62*Math.sqrt(1-t*t*.98)])}o.push([w,7]);b.slab(o.reverse(),.1,.2,CON,'stone');b.torus(0,6.99,.16,.13,.035,'#7c8a5c','matte',14);
   b.slab([[-.5,G+.42],[.5,G+.42],[.5,G+.72],[-.5,G+.72]],.4,.05,ST,'stone')},a0+A);
  b.ring(8,4.62,()=>{for(const s of[-.2,.2])b.cyl(s,F,0,.115,.095,3.05,CON,'stone',12).lathe(s,F+3,0,[[.095,0],[.17,.12],[.17,.2]],CON,'stone',12).cyl(s,F,0,.16,.16,.12,ST,'stone',12);b.box(0,F+3.18,0,.78,.56,.42,CON,'stone')},a0);
  b.at(0,0,0,a0,()=>{b.lathe(0,0,0,[[4.55,6.95],[4.1,7.35],[3.2,7.75],[1.8,8.05],[.02,8.15]].reverse(),'#efe9d8','matte',8)
   const roof=[[5.42,E-.1],[5.62,E-.02],[5.55,E+.12],[4.95,7.95],[4.3,8.6],[3.72,9.5],[2,10.42],[.45,11.02]];b.lathe(0,0,0,roof,'#7b5d49','tile',8);b.lathe(0,0,0,[[4.5,E-.12],[5.42,E-.1]].reverse(),'#d9d2c0','matte',8)});
  b.lathe(0,10.95,0,[[.5,0],[.42,.18],[.14,.3],[.2,.46],[.06,.62],[.02,1.05]],'#6f8f7c','copper',12);
  // iron railing on seven sides, steps on the town side
  for(let i=0;i<8;i++){const a=a0+i*PI/4,c=a+PI/4;if(i===3)continue;const p=[Math.sin(a)*4.6,F,Math.cos(a)*4.6],q=[Math.sin(c)*4.6,F,Math.cos(c)*4.6];b.railing([p,q],.92,IRON,.32,1)}
  b.at(0,0,0,a0+3.5*PI/4,()=>{for(let i=0;i<6;i++)b.box(0,G-.6,4.55+i*.3,2.3,1.65-i*.175,.32,ST,'stone')});
  b.ring(8,2.6,()=>b.sphere(0,7.78,0,.09,'#ffd9a0','glow',8),a0);b.cyl(0,7.6,0,.28,.28,.12,'#ffe2b4','glow',14);
  // chairs and stands left from the last rehearsal
  b.ring(9,2.5,i=>{if(i===4||i===5)return;b.box(0,F+.42,0,.4,.04,.4,'#7a5533','wood').box(0,F+.5,.19,.4,.36,.03,'#7a5533','wood');for(const s of[-1,1])for(const t of[-1,1])b.box(s*.17,F,t*.17,.025,.42,.025,IRON,'metal')});
  b.at(0,0,0,a0+3.5*PI/4+PI,()=>b.text('Musikpavillon · 1908',0,G+.57,4.55,{size:.13,color:'#5b5546',weight:600,font:'Georgia,serif'}))})}
function piers(b,w){for(const P of PIERS){const l=Math.hypot(P.b[0]-P.a[0],P.b[1]-P.a[1]),t=Math.atan2(P.b[0]-P.a[0],P.b[1]-P.a[1]),Y=1.2;b.at(P.a[0],0,P.a[1],t,()=>{const W=P.w;
  // sloping gangway from the quay to the deck
  {const q=1.7,e=1.27,z0=-3.7,z1=.25,h=W+.1;b.face([[-h,q,z0],[-h,e,z1],[h,e,z1],[h,q,z0]],'#8f887a','stone');for(const s of[-1,1]){const g=[[s*h,q,z0],[s*h,q-.4,z0],[s*h,e-.4,z1],[s*h,e,z1]];b.face(s>0?[...g].reverse():g,'#6b5741','wood');b.railing([[s*(W-.05),q,z0+1.1],[s*(W-.05),e,.4]],1.05,IRON,2,2)}}
  // edge beams, tyres and gates where the ships lie
  for(const s of[-1,1]){b.box(s*(W+.08),Y-.5,l/2,.24,.66,l,'#6b5741','wood');const gate=[.36,.76];let z=.4;for(const g of[...gate,1.08]){const e=Math.min(l-.3,g*l-1.4);b.railing([[s*(W-.08),Y,z],[s*(W-.08),Y,e]],1.05,IRON,2,2);z=g*l+1.4}
   for(const g of gate){for(const e of[-1,1]){b.box(s*(W-.08),Y,g*l+e*1.4,.12,1.2,.12,'#e9ebe8');b.cyl(s*(W-.5),Y,g*l+e*2.6,.15,.13,.34,IRON,'metal',10).cyl(s*(W-.5),Y+.34,g*l+e*2.6,.22,.2,.09,IRON,'metal',10)}for(const e of[-3.4,0,3.4])b.at(s*(W+.24),Y-.42,g*l+e,PI/2,()=>b.torus(0,0,0,.27,.1,'#1d1e1f','matte',12))
    // mooring piles: three trunks strapped together
    for(const e of[-8,8])b.at(s*(W+1.1),0,g*l+e,0,()=>b.ring(3,.2,()=>b.cyl(0,-2.2,0,.17,.14,4.9,'#5f4d3b','wood',8)).cyl(0,2.1,0,.42,.42,.12,IRON,'metal',10).cone(0,2.7,0,.4,.2,'#dfe3e0','matte',10))}}
  for(let z=l;z>1;z-=l/4)b.at(W-.3,Y,z-.35,0,()=>b.cyl(0,0,0,.07,.045,3.1,IRON,'metal',8).sphere(0,3.27,0,.2,'#fff0d2','glow',12).cyl(0,3.42,0,.16,.03,.08,IRON,'metal',10));
  for(let z=3;z<l;z+=6)for(const s of[-1,1])b.cyl(s*(W-.35),-3,z,.16,.16,Y+2.7,'#7a7568','stone',8);
  // life ring and the number of the stage
  b.at(-W+.12,Y,l-1,PI/2,()=>{b.box(0,0,-.05,.08,1.5,.06,IRON,'metal').torus(0,1.25,.05,.27,.065,'#e4572e','matte',18);for(let i=0;i<4;i++)b.at(Math.cos(i*PI/2)*.27,1.25+Math.sin(i*PI/2)*.27,.05,0,()=>b.box(0,-.07,0,.14,.14,.145,'#f3f3ee'))});
  b.at(-W+.35,Y,.5,PI,()=>{b.cyl(0,0,-.1,.05,.05,2.5,'#d9dcdc','paint',8).box(0,1.95,0,.72,.72,.07,'#14477f');b.text(P.n,0,2.31,.045,{size:.42,color:'#fff'})})})}
 // station sign and the timetable at the root of the big pier
 b.at(249.2,1.65,788.9,PI-.15,()=>{b.box(0,-.4,0,1.5,3.5,.18,'#14477f').box(0,-.4,0,1.56,.5,.24,'#3b4144');
  for(const s of[0,PI])b.at(0,0,0,s,()=>{b.slab([[-.42,2.62],[.4,2.62],[.52,2.8],[.2,2.8],[.2,2.93],[-.24,2.93],[-.24,2.8],[-.52,2.8]],.115,.02,'#f4f5f2').box(-.02,2.84,.1,.1,.2,.03,'#f4f5f2')});
  b.text('Bürkliplatz',0,2.18,.1,{size:.19,color:'#fff'});b.text('Schiffe nach\nThalwil und Rapperswil\nRundfahrten\nauf dem Zürichsee',0,1.4,.1,{size:.085,color:'#fff',weight:600});b.box(0,3.1,0,1.5,.05,.2,'#ffe7bf','glow')})
 // ticket window on the lake side kiosk
 b.at(236.62,1.65,786.2,Math.atan2(.966,-.26),()=>{b.box(0,.95,.03,2.1,1.15,.06,'#2b3336').box(0,1.02,.07,1.95,1,.04,'#ffdca6','glow').box(0,.88,.2,2.3,.06,.42,'#8d9599','metal').box(0,1.02,.1,.05,1,.05,'#2b3336').box(0,2.2,.03,2.1,.42,.06,'#14477f');b.text('Schiffsbillette',0,2.41,.075,{size:.21,color:'#fff'})});
 flag(b,245.6,1.6,787.4,7.5,'zh',-.4);flag(b,241.8,1.6,788.5,7.5,'ch',-.4)}
const FL=['#d8324a','#f2b632','#f4eee2','#b35bb0','#ef7f9f','#e8632b','#7a5cc4'],VG=['#c8382a','#e2862a','#6f9a3a','#8aa84c','#5b3a63','#d9c04a','#b5552e'];
function stall(b,w,x,z,ry,kind,cols,r){b.at(x,w.terrain(x,z)+.02,z,ry,()=>{const L=3.2;for(const s of[-1,1]){b.cyl(s*L/2,-.1,.95,.028,.028,2.3,'#b9bec0','matte',6).cyl(s*L/2,-.1,-.85,.028,.028,2.75,'#b9bec0','matte',6)}
  // striped awning with a valance
  const n=10,s=(L+.4)/n,F=(p,c)=>b.face(p,c).face([...p].reverse(),c);for(let i=0;i<n;i++){const a=-L/2-.2+i*s,e=a+s,c=cols[i%2];F([[a,2.12,1.35],[e,2.12,1.35],[e,2.66,-.95],[a,2.66,-.95]],c);F([[a,1.9,1.37],[e,1.9,1.37],[e,2.12,1.35],[a,2.12,1.35]],c)}
  b.box(0,.7,.35,L,.05,1.1,'#8a6a45','wood').box(0,.12,.88,L,.58,.03,cols[0]);for(const u of[-1,1])b.box(u*1.4,-.1,.1,.06,.8,.06,'#6d5236','wood');b.sphere(0,2.2,.3,.08,'#ffd9a0','glow',8);
  if(kind==='flowers'){for(let i=0;i<17;i++){const back=i<9,X=back?-1.44+i*.36:-1.4+(i-9)*.4,y=back?.75:-.02,Zz=back?.2+(i%2)*.42:1.25,c=FL[Math.floor(r()*7)];b.cyl(X,y,Zz,.1,.14,.3,i%3?'#39424a':'#8fa3a0','matte',8);b.at(X,y+.42,Zz,0,()=>b.sphere(0,0,0,1,'#4f7a3a','leaf',6),[.15,.17,.15]);for(let k=0;k<6;k++){const a=k*1.05+r(),q=k?.13:0;b.sphere(X+Math.sin(a)*q,y+.53+r()*.11,Zz+Math.cos(a)*q,.05+r()*.022,c,'matte',5)}}}
  else for(let i=0;i<8;i++){const X=-1.2+(i%4)*.8,Zz=i<4?.08:.62,y=i<4?.86:.76,c=VG[(i*3+Math.floor(r()*3))%7];b.at(X,y,Zz,0,()=>{b.box(0,0,0,.7,.05,.46,'#a5814f','wood');for(const u of[-1,1])b.box(0,0,u*.23,.7,.16,.02,'#b08d5a','wood').box(u*.35,0,0,.02,.16,.46,'#b08d5a','wood');for(let k=0;k<12;k++)b.sphere(-.25+(k%4)*.165+r()*.02,.14+r()*.03,-.14+Math.floor(k/4)*.14,.072,c,'matte',6)},1,.12)}})}
function market(b,w,r){const W=Math.atan2(-.966,.258);[[249.3,690.4],[250.6,695.2],[249.2,703.3]].forEach((p,i)=>stall(b,w,...p,W,'flowers',[['#2f6b4a','#efe9da'],['#a8323a','#efe9da'],['#2d5f8f','#efe9da']][i],r));[[272.9,661.5],[274,666.2],[275.1,671],[276.3,683.2]].forEach((p,i)=>stall(b,w,...p,W,i===1?'flowers':'veg',[['#c98a2c','#efe9da'],['#2f6b4a','#efe9da'],['#a8323a','#efe9da'],['#2d5f8f','#efe9da']][i],r));
 b.at(246.3,w.terrain(246.3,692.8),692.8,W+.3,()=>{for(const s of[-1,1])b.at(0,0,s*.22,0,()=>b.box(0,0,0,.72,1.15,.035,'#4d3a28','wood'),1,-s*.2);b.at(0,.62,.262,0,()=>b.text('Wochenmarkt\nDienstag\nund Freitag',0,0,0,{size:.085,color:'#f5f1e4',bg:'#26302b',font:'Georgia,serif'}),1,-.2)})}
function flea(b,w,r){for(const[x,z,a]of[[260,686.4,.2],[266.4,688,-1.3],[265,697.4,.3],[270.4,695.2,-1.4],[258.8,705.5,.1],[264.6,704.2,.3]])b.at(x,w.terrain(x,z)+.02,z,a,()=>{b.box(0,.68,0,2.4,.04,.9,'#9a7a52','wood').box(0,.4,.46,2.42,.3,.02,['#7f3f46','#46607a','#8a7a4a'][Math.floor(r()*3)]);for(const s of[-1,1])for(const t of[-1,1])b.box(s*1.1,-.1,t*.38,.05,.8,.05,'#6d5236','wood');
 for(let i=0;i<14;i++){const X=-1.05+(i%7)*.35+r()*.06,Zz=i<7?-.22:.2,c=['#c9b48a','#8d3b34','#3f6b74','#e5dfd0','#6b4a2c','#b8923c','#566b45'][Math.floor(r()*7)],k=Math.floor(r()*5);if(k===0)b.lathe(X,.72,Zz,[[.05,0],[.09,.1],[.04,.2],[.06,.26]],c,'matte',9);else if(k===1)for(let q=0;q<4;q++)b.box(X-.08+q*.05,.72,Zz,.04,.2+r()*.06,.16,['#8d3b34','#3f6b74','#b8923c','#566b45'][q],'matte');else if(k===2)b.cyl(X,.72,Zz,.09,.13,.05,c,'matte',10);else if(k===3)b.box(X,.72,Zz,.22,.13,.16,c,'wood');else b.cyl(X,.72,Zz,.05,.05,.1,c,'matte',8).cone(X,.86,Zz,.12,.18,'#eadfbe','matte',10)}
 b.box(-.7,0,.75,.5,.3,.36,'#a5814f','wood').box(.6,0,.78,.44,.02,.6,'#8d3b34')})}
export default{id:'buerkliplatz',name:'Bürkliplatz',x:X,z:Z,y:0,radius:900,hide:[{id:'83DC1620'},{id:'03513E07'}],
 build(ctx,kit){const w=ctx.world,r=kit.rng('buerkli'),mk=f=>{const b=new kit.Builder();b.at(-X,0,-Z,0,()=>f(b));return b.build()};
  const G=mk(b=>{gravel(b,w,PARK,.045,'#bfb193');terrace(b,w);swanSteps(b);pavilion(b);piers(b,w);market(b,w,r)});const f=mk(b=>flea(b,w,r));f.visible=ctx.time.season!=='winter';G.add(f);G.userData.flea=f;return G},
 update(dt,ctx,o){const f=o.userData.flea;if(f)f.visible=ctx.time.season!=='winter'}};
