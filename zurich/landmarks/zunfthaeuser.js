// Five guild houses, rebuilt on their surveyed walls, eaves and ridges: Rüden, Zimmerleuten, Saffran, Haue (Limmatquai) and Meisen (Münsterhof).
const X=412,Z=251,SAND='#b9ae95',SAND2='#a89d85',IRON='#23282a',GOLD='#d9a93c',DARK='#4a3a2c',SLAB='#9d978a';
const ZH=['#f4f3ee','#1f5fae'];
/** move every edge of a ring outwards by d (ring runs with the outside on its right: NW, SW, SE, NE) */
const grow=(P,d)=>P.map((p,i)=>{const a=P[(i+P.length-1)%P.length],c=P[(i+1)%P.length],n=(u,v)=>{const l=Math.hypot(v[0]-u[0],v[1]-u[1]);return[-(v[1]-u[1])/l,(v[0]-u[0])/l]},m=n(a,p),k=n(p,c),q=1+m[0]*k[0]+m[1]*k[1];return[p[0]+(m[0]+k[0])*d/q,p[1]+(m[1]+k[1])*d/q]});
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],len=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);
const towards=(a,b,m)=>mix(a,b,m/len(a,b));
export default{id:'zunfthaeuser',name:'Zunfthäuser',x:X,z:Z,y:0,radius:900,
hide:['AFA58DCD','5756730C','3F0865A7','79622437','B88962EF'].map(id=>({id})),clear:[],
build(ctx,kit){const B=new kit.Builder(),{THREE}=kit,UP=new THREE.Vector3(0,1,0),tube0=B.tube;
// slimmer rods and rings than the kit's, as there are over a thousand here
B.torus=(x,y,z,r,t,col,mat,seg=24,arc=Math.PI*2)=>B.geo(new THREE.TorusGeometry(r,t,t<.03?3:4,Math.max(8,Math.round(seg*.7)),arc),col,mat,B._t(x,y,z));
const win0=B.window,sph0=B.sphere;B.sphere=(x,y,z,r,col,mat,seg=12)=>sph0.call(B,x,y,z,r,col,mat,r<.12?6:seg);
B.window=(x,y,z,w,h,o={})=>{if(o.arch||o.shutters)return win0.call(B,x,y,z,w,h,o);const{frame:f='#e9e5da',bars=1,depth:d=.12}=o,a=w/2,q=a+.1,t=h+.1,k=.1,F=[],O=[[-q,-k],[q,-k],[q,t],[-q,t]],I=[[-a,0],[a,0],[a,h],[-a,h]],rect=(x0,y0,x1,y1,zz)=>[[x0,y0,zz],[x1,y0,zz],[x1,y1,zz],[x0,y0,zz],[x1,y1,zz],[x0,y1,zz]],quad=(a,b,c,e)=>[a,b,c,a,c,e];
 for(let i=0;i<4;i++){const j=(i+1)%4,v=(p,zz)=>[p[0],p[1],zz];F.push(...quad(v(O[i],d),v(O[j],d),v(I[j],d),v(I[i],d)),...quad(v(I[i],d),v(I[j],d),v(I[j],.03),v(I[i],.03)),...quad(v(O[i],0),v(O[j],0),v(O[j],d),v(O[i],d)))}
 for(let i=1;i<=bars;i++){const c=-a+w*i/(bars+1);F.push(...rect(c-.03,0,c+.03,h,.07))}if(h>1.1)F.push(...rect(-a,h*.62,a,h*.62+.05,.075));
 return B.at(x,y,z,0,()=>B.face(F,f,'matte').face(rect(-a,0,a,h,.03),o.glass||'#33434d','glass'))};
B.tube=(pts,r,col,mat,seg=6,smooth)=>{if(smooth)return tube0.call(B,pts,r,col,mat,Math.min(seg,4),true);for(let i=1;i<pts.length;i++){const a=new THREE.Vector3(...pts[i-1]),b=new THREE.Vector3(...pts[i]),d=b.clone().sub(a),l=d.length();if(l<1e-4)continue;B.geo(new THREE.CylinderGeometry(r,r,l,r<.03?3:4,1,r<.05),col,mat,new THREE.Matrix4().compose(a.add(b).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(UP,d.normalize()),new THREE.Vector3(1,1,1)))}return B};
/** work on one wall: x along it, +z out of it, y above the lake */
const wall=(a,b,fn)=>B.at((a[0]+b[0])/2,0,(a[1]+b[1])/2,Math.atan2(-(b[1]-a[1]),b[0]-a[0]),()=>fn(len(a,b)));
const loft=(P,y0,Q,y1,col,mat)=>P.forEach((p,i)=>{const j=(i+1)%P.length;B.face([[p[0],y0,p[1]],[P[j][0],y0,P[j][1]],[Q[j][0],y1,Q[j][1]],[Q[i][0],y1,Q[i][1]]],col,mat)});
const dormer=(x,y,z,w=1.15,h=1.25,col='#e9e3d4',roof='#725547')=>B.at(x,y,z,0,()=>{B.box(0,-.6,-1,w,h+.6,2,col).window(0,.12,0,w*.62,h-.3,{frame:'#8c8069'}).hip(0,h,-1,w,.55,2,roof,'tile',.16,.1)});
/** gabled or hipped roof: ridge from the first wall's side (N) to the opposite one; hipN/hipS = how far the ridge end steps in */
const roof=(P,ye,yr,hipN,hipS,col,o={})=>{const ov=o.over??.55,E=grow(P,ov),mN=mix(E[0],E[3],o.at??.5),mS=mix(E[1],E[2],o.at??.5),r0=hipN?towards(mN,mS,hipN):mN,r1=hipS?towards(mS,mN,hipS):mS,w=len(P[0],P[3])/2,yl=ye-(ov/w)*(yr-ye)*.6,v=(p,y)=>[p[0],y,p[1]];
 const go=(dy,c,m,flip)=>{for(const f of[[v(E[0],yl+dy),v(E[1],yl+dy),v(r1,yr+dy),v(r0,yr+dy)],[v(E[2],yl+dy),v(E[3],yl+dy),v(r0,yr+dy),v(r1,yr+dy)],...(hipS?[[v(E[1],yl+dy),v(E[2],yl+dy),v(r1,yr+dy)]]:[]),...(hipN?[[v(E[3],yl+dy),v(E[0],yl+dy),v(r0,yr+dy)]]:[])])B.face(flip?f.reverse():f,c,m)};
 go(0,col,'tile');go(-.16,DARK,'matte',true);
 // verge boards close the gap at open gables
 const edge=(a,b,ya,yb)=>B.tube([[a[0],ya-.07,a[1]],[b[0],yb-.07,b[1]]],.11,DARK,'matte',5);for(const[h,a,b,r]of[[hipN,E[0],E[3],r0],[hipS,E[1],E[2],r1]])if(!h){edge(a,r,yl,yr);edge(b,r,yl,yr)}
 B.tube([[r0[0],yr+.02,r0[1]],[r1[0],yr+.02,r1[1]]],.13,col,'tile',6);
 edge(E[0],E[1],yl,yl);edge(E[2],E[3],yl,yl);return{yl}};
const gableEnd=(a,b,ye,yr,col,fn)=>wall(a,b,L=>{B.face([[-L/2,ye-.1,0],[L/2,ye-.1,0],[0,yr-.12,0]],col,'matte');fn?.(L)});
const chimney=(x,z,y,h=1.8)=>B.box(x,y-2,z,.9,h+2,.7,'#a98f78').box(x,y+h,z,1.1,.14,.9,'#7a6a5c').cyl(x-.2,y+h+.14,z,.12,.1,.35,'#8a4f38','matte',8).cyl(x+.2,y+h+.14,z,.12,.1,.35,'#8a4f38','matte',8);
const lantern=(x,y,z)=>B.tube([[x,y,z],[x,y-.45,z]],.015,IRON,'matte',4).cyl(x,y-.95,z,.1,.15,.42,'#ffd79a','glow',6).cone(x,y-.53,z,.2,.16,IRON,'matte',6).cyl(x,y-1,z,.06,.11,.06,IRON,'matte',6);
const lamp=(x,y,z)=>B.tube([[x,y+.5,z],[x,y+.55,z+.3],[x,y+.42,z+.45]],.02,IRON,'matte',4).cyl(x,y,z+.45,.1,.16,.36,'#ffd79a','glow',6).cone(x,y+.36,z+.45,.21,.16,IRON,'matte',6);
const door=(x,y,w,h,col='#5a3b26')=>B.box(x,y,.06,w+.44,h+.22,.14,SAND2,'stone').box(x,y,.12,w,h,.1,col).box(x,y+.05,.18,.05,h-.1,.04,DARK).box(x-w*.25,y+.3,.17,w*.34,h*.32,.05,DARK).box(x+w*.25,y+.3,.17,w*.34,h*.32,.05,DARK).box(x-w*.25,y+h*.5,.17,w*.34,h*.38,.05,DARK).box(x+w*.25,y+h*.5,.17,w*.34,h*.38,.05,DARK).sphere(x+.12,y+h*.45,.25,.05,GOLD,'gold',8);
/** hanging banner of Zurich: white above right, blue below left */
const flag=(x,y,z,w=1,h=2.6)=>B.at(x,y,z,0,()=>{B.tube([[0,-.5,0],[0,.75,1.5]],.035,'#e8e2d2','matte',6).sphere(0,.8,1.56,.08,GOLD,'gold',8);B.at(0,.42,1.05,0,()=>{const a=-w/2,b=w/2;B.tube([[a,0,0],[b,0,0]],.025,DARK,'matte',5);for(const s of[1,-1]){const k=.012*s,f=p=>s>0?p:p.reverse();B.face(f([[a,0,k],[b,-h,k],[b,0,k]]),ZH[0]).face(f([[a,0,k],[a,-h,k],[b,-h,k]]),ZH[1])}})});
/** wrought-iron arm with a gilded emblem, standing out from the wall */
const sign=(x,y,kind,s=1.25)=>B.at(x,y,0,-Math.PI/2,()=>{const E=IRON;
 B.box(.04,-1.1,0,.07,1.6,.16,E).tube([[0,.3,0],[2,.3,0]],.035,E,'matte',6).tube([[0,-1,0],[.35,-.75,0],[.6,-.2,0],[1.1,.05,0],[1.75,.28,0]],.028,E,'matte',5,true).torus(.32,-.1,0,.22,.022,E,'matte',14,5).torus(.85,.14,0,.12,.018,GOLD,'gold',12,5).torus(1.98,.42,0,.12,.022,E,'matte',12,5).sphere(2.12,.3,0,.07,GOLD,'gold',8).sphere(.32,-.1,0,.06,GOLD,'gold',8);
 B.tube([[.95,.3,0],[.95,.12,0]],.012,E,'matte',4).tube([[1.75,.3,0],[1.75,.12,0]],.012,E,'matte',4);
 B.at(1.35,-.62,0,0,()=>{B.torus(0,0,0,.72,.045,GOLD,'gold',28);for(let i=0;i<9;i++){const a=i/9*6.283;B.sphere(Math.cos(a)*.8,Math.sin(a)*.8,0,.05,GOLD,'gold',6)}emblem(kind)})},s);
const poly=(p,col,mat='gold',d=.08)=>B.slab(p,d/2,d,col,mat);
const emblem=k=>{
 if(k==='hound'){poly([[-.5,-.45],[-.38,-.45],[-.34,-.12],[-.1,-.06],[.16,-.12],[.2,-.45],[.32,-.45],[.34,.06],[.42,.16],[.58,.17],[.6,.27],[.42,.4],[.3,.44],[.24,.3],[.14,.14],[-.36,.12],[-.5,.38],[-.58,.36],[-.48,.04]],'#1e1c1b','matte');B.slab([[.17,.19],[.36,.1],[.4,.17],[.22,.27]],.06,.12,GOLD,'gold').sphere(.43,.31,.05,.025,GOLD,'gold',6).sphere(.43,.31,-.05,.025,GOLD,'gold',6)}
 if(k==='eagle')eagle(.62);
 if(k==='crocus'){for(const a of[-.55,0,.55])B.at(0,-.1,0,0,()=>poly([[0,0],[.15,.22],[.13,.42],[0,.58],[-.13,.42],[-.15,.22]],GOLD),1,0,a);B.tube([[0,-.6,0],[.02,-.3,0],[0,0,0]],.035,GOLD,'gold',6,true);for(const s of[-1,1])B.tube([[0,-.55,0],[s*.2,-.25,0],[s*.42,-.2,0]],.028,GOLD,'gold',5,true).tube([[0,.05,.05],[s*.05,.3,.06],[s*.1,.52,.05]],.02,'#b3401e','matte',5,true)}
 if(k==='hoe'){B.tube([[-.42,-.5,0],[.3,.42,0]],.04,GOLD,'gold',7);poly([[.14,.36],[.4,.5],[.56,.3],[.58,-.08],[.36,-.02],[.36,.2]],'#d5d8d8','gold',.07)}
 if(k==='tit'){B.at(0,.02,0,0,()=>B.sphere(0,0,0,.24,'#e2c23a','matte',14),[1.35,1,.8]).sphere(.27,.23,0,.16,'#1b2230','matte',12).sphere(.32,.2,.08,.08,'#f2f0e6','matte',8).sphere(.32,.2,-.08,.08,'#f2f0e6','matte',8).cone(.46,.18,0,.03,.1,'#22201c','matte',6);poly([[-.2,.08],[-.62,-.1],[-.6,-.2],[-.15,-.1]],'#4d6f95','matte',.1);poly([[-.32,-.02],[.08,.2],[.12,.02],[-.1,-.1]],'#5f7f5a','matte',.42);B.tube([[-.6,-.32,0],[0,-.28,0],[.62,-.2,0]],.035,GOLD,'gold',6,true);for(const i of[-.4,.1,.5])poly([[i,-.3],[i+.1,-.42],[i+.05,-.56],[i-.06,-.42]],GOLD)}};
const eagle=(s,col='#a8231c')=>B.at(0,0,0,0,()=>{for(const q of[1,-1]){const m=p=>q>0?p:p.map(v=>[-v[0],v[1]]).reverse();poly(m([[0,-.35],[.13,-.1],[.2,-.2],[.32,-.62],[.42,-.3],[.52,-.62],[.62,-.2],[.72,-.5],[.86,.1],[.8,.55],[.6,.78],[.5,.6],[.3,.5],[.14,.35],[0,.4]]),col,'matte',.1);poly(m([[0,-.3],[.12,-.45],[.3,-.95],[.12,-.85],[0,-1.05]]),col,'matte',.1);B.tube([[q*.1,-.35,.02],[q*.3,-.62,.04],[q*.42,-.78,.04]],.035,GOLD,'gold',5)}
 B.sphere(0,.6,0,.17,col,'matte',10).cone(.2,.5,0,.05,.16,GOLD,'gold',6);poly([[-.12,.75],[.12,.75],[.16,.95],[.06,.85],[0,.98],[-.06,.85],[-.16,.95]],GOLD)},s);
/** ground floor set back behind an open arcade (Laube), with lit shop windows and doors in its shade */
const laube=(P,g,h,n,col,wallCol,back=2.6)=>{const[NW,SW,SE,NE]=P,a=towards(NW,NE,back),b=towards(SW,SE,back);B.prism([a,b,SE,NE],g-3,h+3,wallCol,'matte').prism([NW,SW,b,a],g-2.5,2.55,SLAB,'stone');
 wall(NW,SW,L=>{B.arcade(0,g,.02,n,L/n,h,.55,col,'stone',.27).box(0,g-2.5,-.26,L,2.52,.6,col,'stone');for(let i=0;i<=n;i++){const x=-L/2+L/n*i;B.box(x+(i?i===n?-.32:0:.32),g+h*.6-.02,-.24,.86,.16,.64,SAND2,'stone').box(x+(i?i===n?-.32:0:.32),g,-.24,.86,.35,.66,SAND2,'stone')}for(let i=0;i<n;i++)B.box(-L/2+L/n*(i+.5),g+Math.min(h-L/n*.365-.25,h*.62)+L/n*.365-.02,.03,.3,.36,.12,SAND2,'stone')});
 wall(a,NW,()=>B.arcade(0,g,0,1,back,h,.45,col,'stone',.3));wall(SW,b,()=>B.arcade(0,g,0,1,back,h,.45,col,'stone',.3));
 wall(a,b,L=>{for(let i=0;i<n;i++){const x=-L/2+L/n*(i+.5);if(i===n>>1)door(x,g+.05,1.5,2.6);else B.window(x,g+.75,0,L/n*.62,2.1,{frame:'#6b4a30',bars:2,mat:'glass'});lantern(x,g+h-.02,1.2)}})};
const course=(P,y,h=.22,d=.12,col=SAND)=>B.prism(grow(P,d),y,h,col,'stone');
const quoins=(L,y0,y1,col=SAND)=>{for(const s of[-1,1])for(let y=y0,i=0;y<y1-.3;y+=.5,i++)B.box(s*(L/2-(i%2?.3:.2)),y+.02,.0,i%2?.6:.4,.46,.1,col,'stone')};
const name=(t,x,y,z,size=.34,color='#e0b04a')=>B.text(t,x,y,z,{size,color,font:'Georgia,"Times New Roman",serif',weight:700,pad:.2});

B.at(-X,0,-Z,0,()=>{
// ---------- Haus zum Rüden: stone below, jettied half-timber floor on top, steep gabled roof
{const P=[[415,232.8],[418,253.1],[430.2,251.4],[427.4,231]],g=2.15,h=3.9,W='#ddd3bd',TI='#5d3529',FILL='#efe6d0',y1=g+h,y2=y1+2.95,y3=11.9,ye=14.9,yr=23.3,T=grow(P,.42);
 laube(P,g,h,6,SAND,W);B.prism(P,y1,y3-y1,W,'matte');course(P,y1-.02,.24);course(P,y2,.16,.08);B.prism(T,y3,ye-y3,FILL,'matte').prism(grow(P,.5),y3-.02,.24,TI,'matte');
 const timber=(L,n)=>{const s=L/n;for(let i=0;i<=n;i++)B.box(-L/2+s*i+(i?i===n?-.12:0:.12),y3+.2,.02,.22,ye-y3-.25,.12,TI);for(const y of[y3+.95,ye-.42])B.box(0,y,.025,L,.19,.12,TI);for(let i=0;i<n;i++){const x=-L/2+s*(i+.5);if(i%4===1||i===n-1||i===0){B.tube([[x-s*.42,y3+.25,.03],[x+s*.42,ye-.45,.03]],.075,TI,'matte',4).tube([[x+s*.42,y3+.25,.03],[x-s*.42,y3+1.6,.03]],.07,TI,'matte',4)}else B.window(x,y3+1.16,.02,s-.42,1.36,{frame:'#c9bd9e',bars:1,depth:.09});B.tube([[x-s*.4,y3+.25,.02],[x+s*.4,y3+.93,.02]],.05,TI,'matte',4)}for(let i=0;i<=n;i++)B.box(-L/2+s*i+(i?i===n?-.14:0:.14),y3-.32,-.22,.2,.34,.5,TI)};
 wall(T[0],T[1],L=>timber(L,14));wall(T[1],T[2],L=>timber(L,9));wall(T[3],T[0],L=>timber(L,9));
 // late Gothic windows in groups with stone mullions
 const goth=(L,n,k)=>{for(const[y,hh]of[[y1+.85,1.75],[y2+.75,1.6]])for(let i=0;i<n;i++){const x=(i-(n-1)/2)*L/n;for(let j=0;j<k;j++)B.window(x+(j-(k-1)/2)*.92,y,0,.74,hh,{frame:SAND,bars:1,depth:.12});B.box(x,y-.2,.06,k*.92+.25,.16,.26,SAND2,'stone').box(x,y+hh+.1,.05,k*.92+.2,.14,.2,SAND2,'stone')}};
 wall(P[0],P[1],L=>{goth(L,4,3);quoins(L,y1+.3,y3-.1);sign(-6.95,y1+2.7,'hound');flag(.05,y2+1.1,0);name('HAUS ZUM RÜDEN',0,y1+.44,.1,.34,'#6e2a1c')});wall(P[1],P[2],L=>{goth(L,2,3);quoins(L,y1+.3,y3-.1);B.window(2.5,g+1,0,1.3,1.8,{frame:SAND});door(-1,g,1.3,2.5)});wall(P[3],P[0],L=>{goth(L,2,3);quoins(L,y1+.3,y3-.1);B.window(-2.6,g+1,0,1.3,1.8,{frame:SAND})});wall(P[2],P[3],L=>B.windows(0,y1+.8,0,5,2,3.6,2.9,1,1.5,{frame:SAND}));
 roof(T,ye,yr,0,0,'#785544',{over:.6});
 const gab=(a,b)=>gableEnd(a,b,ye,yr-.1,FILL,L=>{const H=yr-ye;for(const f of[.02,.33,.62]){const w=L*(1-f);B.box(0,ye+H*f,.03,w-.2,.2,.12,TI)}for(const x of[-4.2,-2.8,-1.4,0,1.4,2.8,4.2]){const t=H*(1-Math.abs(x)/(L/2));B.box(x,ye,.02,.18,t-.25,.1,TI)}for(const[x,f]of[[-2.1,.08],[-.7,.08],[.7,.08],[2.1,.08],[-.7,.38],[.7,.38]])B.window(x,ye+H*f+.55,.02,.85,1.15,{frame:'#c9bd9e',depth:.09})});gab(T[1],T[2]);gab(T[3],T[0]);
 wall(P[0],P[1],L=>{for(let i=0;i<5;i++)dormer((i-2)*3.7,16.7,-1.0,1.1,1.2,FILL)});chimney(424,238,22.4);chimney(425,247,22)}
// ---------- Zunfthaus zur Zimmerleuten: the bay window tower over the quay, with its own pointed roof
{const P=[[425.5,262.5],[426.9,275.3],[452.4,273],[451.8,263]],g=2.15,h=3.8,W='#f0e9d8',ST='#b5aa92',ye=13,yr=17.8,y1=g+h,y2=y1+3.45;
 laube(P,g,h,4,ST,W);B.prism(P,y1,ye-y1,W,'matte').prism([[451.7,263],[452.4,273],[459.1,272.7],[458.6,263.8]],-1.5,18.3,'#e6dcc6','matte');course(P,y1-.02,.24,.12,ST);course(P,y2+.05,.16,.08,ST);course(P,ye-.4,.34,.28,ST);
 const o={frame:ST,bars:1};
 wall(P[0],P[1],L=>{quoins(L,y1+.3,ye-.5,ST);for(const x of[-5.1,-3.4,3.4,5.1])for(const[y,q]of[[y1+.8,1.95],[y2+.8,1.8]])B.window(x,y,0,1.12,q,o).box(x,y+q+.12,.07,1.5,.14,.28,ST,'stone').box(x,y-.22,.05,1.4,.14,.22,ST,'stone');
  // the oriel: carved corbel, two glazed storeys, a gallery storey above the eaves, copper hood
  const R=1.75,hex=r=>[[-r,-.3],[-r*.62,.35+r*.62],[r*.62,.35+r*.62],[r,-.3]];const H=hex(R),ring=(r,y,hh,c,m='stone')=>B.prism(hex(r),y,hh,c,m);
  B.at(0,0,0,0,()=>{for(let i=0;i<6;i++)ring(.55+i*.24,y1-.95+i*.2,.21,i%2?SAND2:ST);for(const s of[-1,1])B.sphere(s*.72,y1-.12,1.05,.16,GOLD,'gold',10);
   const top=16.1;ring(R,y1+.25,top-y1-.25,ST);for(const y of[y1+.22,y2,ye-.25,top-.1])ring(R+.12,y,.2,SAND2);
   for(let i=0;i<3;i++){const a=H[i],b=H[i+1],n=i===1?2:1;wall(a,b,l=>{for(const[y,q]of[[y1+1.12,1.95],[y2+1.1,1.95],[ye+.65,1.75]]){for(let j=0;j<n;j++)B.window((j-(n-1)/2)*l/n,y,0,Math.min(.86,l/n*.72),q,{frame:'#d8cfb8',depth:.09});if(y!==ye+.65){B.box(0,y-.78,.03,l*.82,.52,.08,'#cbbfa4','stone');if(i!==1)B.torus(0,y-.52,.08,.15,.03,GOLD,'gold',14)}}for(const s of[-1,1])B.cyl(s*(l/2-.04),y1+.45,.03,.085,.085,top-y1-.6,SAND,'stone',8)})}
   wall(H[1],H[2],l=>{B.at(0,y2+.62,.1,0,()=>eagle(.3));B.at(0,y1+.63,.09,0,()=>{B.tube([[-.4,-.2,0],[.4,.2,0]],.035,GOLD,'gold',6);poly([[.2,.02],[.46,.16],[.36,.32],[.1,.18]],GOLD)})});
   B.at(0,top+.08,.55,0,()=>B.cyl(0,-.06,0,2.1,2.1,.1,SAND2,'stone',8).lathe(0,0,0,[[2.1,0],[2.08,.25],[1.9,.95],[1.5,1.65],[.95,2.15],[.55,2.7],[.26,3.5],[.07,4.5]],'#5f8f7c','matte',8).tube([[0,4.3,0],[0,5.5,0]],.035,GOLD,'gold',6).sphere(0,4.6,0,.17,GOLD,'gold',10));B.at(.32,top+5.25,.55,0,()=>poly([[-.3,-.16],[.35,-.12],[.22,0],[.35,.14],[-.3,.16]],GOLD,'gold',.03))});
  sign(-6.05,y1+2.75,'eagle');flag(4.25,y2+1.5,0);name('ZUR ZIMMERLEUTEN',-4.15,y1+.46,.05,.29,'#7a2a1d')});
 for(const[a,b,n]of[[P[1],P[2],8],[P[3],P[0],8]])wall(a,b,L=>{quoins(L,y1+.3,ye-.5,ST);B.windows(0,y1+.8,0,n,2,L/n,3.45,1.05,1.75,o).windows(-L*.0,g+1,0,n-2,1,L/n,1,1.05,1.7,o);for(let i=0;i<5;i++)dormer((i-2)*4.2,14.35,-1.55)});
 wall([452.4,273],[459.1,272.7],()=>B.windows(0,4,0,2,4,3,3.2,1.05,1.7,o));wall([459.1,272.7],[458.6,263.8],()=>B.windows(0,4,0,3,4,2.7,3.2,1.05,1.7,o));wall([458.6,263.8],[451.7,263],()=>B.windows(0,4,0,2,4,3,3.2,1.05,1.7,o));
 roof([P[3],P[0],P[1],P[2]],ye,yr,.01,5.2,'#75564a');roof([[451.7,263],[452.4,273],[459.1,272.7],[458.6,263.8]],16.8,19.8,0.01,.01,'#75564a',{over:.4});chimney(438,270,17)}
// ---------- Zunfthaus zur Saffran: baroque front of seven bays, sandstone pilasters, gilded signs
{const P=[[406.5,169.3],[410.3,183],[421.4,179.4],[417.9,166.6]],Q=[[418,167],[421.5,179.2],[430.8,175.2],[428.7,163.9]],g=2.38,h=4.1,W='#e7d9b4',ST='#aba38f',ye=15.1,yr=18.6,y1=g+h,s=2.95;
 laube(P,g,h,5,ST,W);B.prism(P,y1,ye-y1,W,'matte').prism(Q,-1.5,22.7,'#dccfb0','matte').prism([[417,177.5],[420.4,180],[425.6,178],[425,175]],-1,11,'#dccfb0','matte');course(P,y1-.02,.3,.16,ST);course(P,ye-.5,.2,.14,ST);course(P,ye-.3,.34,.34,ST);
 wall(P[0],P[1],L=>{const n=7,b=(L-1.1)/n;for(let j=0;j<3;j++)for(let i=0;i<n;i++){const x=(i-3)*b,y=y1+.72+j*s*.95,q=[1.85,1.75,1.4][j];B.window(x,y,0,1.06,q,{frame:ST}).box(x,y-.2,.06,1.4,.14,.24,ST,'stone');if(j<2)B.box(x,y+q+.1,.07,1.45,.13,.28,ST,'stone');if(j===0){B.slab([[-.7+x,y+q+.23],[.7+x,y+q+.23],[x,y+q+.52]],.18,.2,ST,'stone')}else if(j===1)B.sphere(x,y+q+.02,.12,.09,GOLD,'gold',8)}
  for(const x of[-L/2+.3,-b*1.5,b*1.5,L/2-.3])B.box(x,y1+.28,.03,.46,ye-y1-.75,.16,ST,'stone').box(x,y1+.28,.05,.62,.35,.22,ST,'stone').box(x,ye-.95,.06,.64,.4,.24,ST,'stone').box(x,ye-.78,.19,.34,.08,.06,GOLD,'gold');
  // cartouche over the middle, balcony with gilded iron, signs
  B.box(0,y1+.2,.5,3.4,.2,1,ST,'stone');for(const x of[-1.3,1.3])B.box(x,y1-.25,.35,.24,.46,.7,ST,'stone');const r=[[-1.6,0],[-1.6,.92],[1.6,.92],[1.6,0]];for(let i=0;i<3;i++)B.tube([[r[i][0],y1+1.35,r[i][1]],[r[i+1][0],y1+1.35,r[i+1][1]]],.035,IRON,'matte',5).tube([[r[i][0],y1+.5,r[i][1]],[r[i+1][0],y1+.5,r[i+1][1]]],.02,IRON,'matte',5);for(let i=0;i<=16;i++)B.tube([[-1.6+i*.2,y1+.4,.92],[-1.6+i*.2,y1+1.35,.92]],.013,IRON,'matte',4);for(let i=0;i<4;i++)B.torus(-1.2+i*.8,y1+.92,.95,.2,.022,GOLD,'gold',14);
  sign(-5.95,y1+2.85,'crocus',1.3);sign(5.95,y1+2.85,'crocus',1.3);flag(-b*1.02-.98,y1+4.6,0);flag(b*1.02+.98,y1+4.6,0);name('ZUR SAFFRAN',4.1,y1+.13,.2,.27,'#5f3a0c');
  for(let i=0;i<5;i++)dormer((i-2)*2.5,16.1,-1.6,1.15,1.2,W)});
 for(const[a,b]of[[P[1],P[2]],[P[3],P[0]]])wall(a,b,L=>B.windows(0,y1+.8,0,4,3,2.6,2.75,1,1.6,{frame:ST}));
 for(const i of[0,1,2,3])wall(Q[i],Q[(i+1)%4],L=>B.windows(0,i===2?4:17.4,0,i%2?3:4,i===2?5:1,2.7,2.85,1,1.6,{frame:ST}));
 roof(P,ye,yr,3.4,3.4,'#74584a',{over:.6});roof([Q[3],Q[0],Q[1],Q[2]],21.2,25,.01,.01,'#705648',{over:.4});chimney(424,174,24)}
// ---------- Zunfthaus zur Haue: tall medieval gable to the river, green shutters, small oriel
{const P=[[410.4,183.1],[413.4,194.2],[428,189.2],[426.2,183.9],[424.9,178.4]],F=[P[0],P[1],P[2],P[4]],g=2.4,h=3.7,W='#d9c3a0',ST='#a99f8a',ye=16.2,yr=23,y1=g+h,s=3.05;
 laube(F,g,h,4,ST,W);B.prism(F,y1,ye-y1,W,'matte').prism([[425.4,178.3],[428,189.2],[433.3,187.4],[436.6,186.2],[432.7,175.8]],-1.5,17.5,'#d2c4a8','matte');course(F,y1-.02,.22,.12,ST);
 const G=(a,b,fn)=>gableEnd(a,b,ye,yr,W,fn),op={frame:ST,shutters:'#3f5b46'};
 wall(P[0],P[1],L=>{quoins(L,y1+.3,ye,ST);for(let j=0;j<3;j++)for(const x of j<2?[-4.3,-2.45,2.45,4.3]:[-4.2,-1.4,1.4,4.2])B.window(x,y1+.85+j*s,0,.86,1.6,op);
  B.at(0,0,0,0,()=>{for(let i=0;i<4;i++)B.box(0,y1-.3+i*.18,.1+i*.09,1.5+i*.22,.19,.4+i*.22,i%2?SAND2:ST,'stone');B.box(0,y1+.4,.42,2.2,s*2-.35,1,ST,'stone');for(const y of[y1+1.15,y1+1.15+s])for(const x of[-.5,.5])B.window(x,y,.92,.76,1.6,{frame:'#d5cbb2',depth:.09});B.box(0,y1+s+.3,.45,2.35,.18,1.1,SAND2,'stone').hip(0,y1+s*2+.04,.42,2.2,1,1,'#745343','tile',.22,1);B.at(0,y1+s+.8,.94,0,()=>emblem('hoe'),.42)});
  sign(-5.35,y1+2.75,'hoe',1.25);flag(1.75,y1+s*2+.3,0);name('ZUR HAUE',3.5,y1+.42,.05,.32,'#5f3a0c')});
 G(P[0],P[1],L=>{B.windows(0,ye+.75,0,3,1,2.4,1,.82,1.45,op).window(0,ye+3.6,0,.75,1.15,op);B.box(0,ye-.05,.04,L,.14,.12,ST,'stone').box(0,yr-1.35,.4,.16,.18,1.4,DARK).torus(0,yr-1.6,1,.14,.03,IRON,'matte',12)});G(P[2],P[4]);
 wall(P[1],P[2],()=>B.windows(0,y1+.85,0,5,3,2.7,s,.9,1.5,op));wall(P[4],P[0],()=>B.windows(0,y1+.85,0,5,3,2.7,s,.9,1.5,op));wall([436.6,186.2],[432.7,175.8],()=>B.windows(0,5,0,4,4,2.4,2.8,.95,1.5,{frame:ST}));wall([432.7,175.8],[425.4,178.3],()=>B.windows(0,5,0,3,4,2.4,2.8,.95,1.5,{frame:ST}));
 // ridge runs away from the river
 roof([F[3],F[0],F[1],F[2]],ye,yr,0,0,'#7a5645',{over:.55});roof([[425.4,178.3],[428,189.2],[436.6,186.2],[432.7,175.8]],16,20,2.5,2.5,'#705648',{over:.4});chimney(420,184.6,21.6)}
// ---------- Zunfthaus zur Meisen: rococo palace (David Morf, 1752-57), court of honour behind an iron gate, balcony to the Limmat
{const P=[[303.2,317],[303.2,327.6],[312,327.6],[311.6,339.4],[302.4,339.2],[302.4,347.2],[326,348],[327.1,317]],g=2.1,W='#e9e1cc',ST='#b8ae93',ye=14.9,yA=6.55,yB=11.15;
 B.prism(P,-2.5,ye+2.5,W,'matte').prism(grow(P,.14),-2.5,5.15,ST,'stone');course(P,yA,.26,.14,ST);course(P,yB,.18,.1,ST);course(P,ye-.5,.2,.16,ST);course(P,ye-.3,.2,.4,ST);course(P,ye-.11,.15,.57,ST);
 const E=grow(P,.55),M=grow(P,-1.9),N=grow(P,-3.85);loft(E,ye+.04,M,19,'#6f5546','tile');loft(M,19,N,21.2,'#775c4b','tile');B.prism(N,21,.2,'#775c4b','tile');
 const pil=(x,w=.62)=>{for(let y=g+.6,i=0;y<yA-.2;y+=.6,i++)B.box(x,y+.03,.06,w+.12,.54,.22,ST,'stone');B.box(x,yA+.26,.05,w,ye-yA-.95,.2,ST,'stone').box(x,yA+.26,.08,w+.16,.4,.26,ST,'stone').box(x,ye-.95,.09,w+.18,.42,.28,ST,'stone').box(x,ye-.85,.24,w*.6,.1,.05,GOLD,'gold')};
 const ax=(x,skip)=>{if(!skip)B.window(x,g+1.2,.0,1.2,2.45,{arch:'round',frame:ST,depth:.24});else door(x,g+.02,1.7,3,'#4c3423');B.window(x,yA+.85,0,1.25,2.7,{frame:ST,bars:1,depth:.16}).slab([[-.95,0],[.95,0],[.95,.12],[.5,.22],[0,.42],[-.5,.22],[-.95,.12]].map(p=>[p[0]+x,p[1]+yA+3.7]),.26,.28,ST,'stone').box(x,yA+.62,.08,1.65,.16,.3,ST,'stone').window(x,yB+.75,0,1.2,1.75,{frame:ST,depth:.16}).box(x,yB+.55,.06,1.55,.13,.24,ST,'stone');B.sphere(x,yA+3.86,.27,.11,ST,'stone',8);
  // little iron grille in front of the tall windows
  B.tube([[x-.62,yA+1.55,.24],[x+.62,yA+1.55,.24]],.022,IRON,'matte',5);for(let i=0;i<7;i++)B.tube([[x-.6+i*.2,yA+.78,.24],[x-.6+i*.2,yA+1.55,.24]],.011,IRON,'matte',4)};
 const balcony=(x,w,d=1.3)=>B.at(x,yA+.2,0,0,()=>{B.box(0,0,d/2,w,.24,d,ST,'stone');for(const s of[-1,-.34,.34,1])B.box(s*(w/2-.3),-.55,.3,.28,.56,.6,ST,'stone').box(s*(w/2-.3),-.25,.7,.26,.26,.7,ST,'stone');const q=[[-w/2+.05,.02],[-w/2+.05,d-.06],[w/2-.05,d-.06],[w/2-.05,.02]];for(let i=0;i<3;i++)for(const[y,r]of[[1.2,.04],[.36,.022]])B.tube([[q[i][0],y,q[i][1]],[q[i+1][0],y,q[i+1][1]]],r,IRON,'matte',5);const n=Math.round(w/.17);for(let i=0;i<=n;i++)B.tube([[-w/2+.05+i*(w-.1)/n,.24,d-.06],[-w/2+.05+i*(w-.1)/n,1.2,d-.06]],.012,IRON,'matte',4);for(let i=0;i<w-.5;i+=.9)B.torus(-w/2+.65+i,.78,d-.02,.24,.026,GOLD,'gold',16)});
 const ped=(w,y,z)=>B.slab([[-w/2,y],[w/2,y],[0,y+w*.24]],z,z+4,W,'matte').at(0,0,z,0,()=>{B.box(0,y-.12,.1,w+.5,.24,.5,ST,'stone');for(const s of[-1,1])B.face((p=>s>0?p:p.map(v=>[-v[0],v[1],v[2]]).reverse())([[w/2+.3,y+.02,.3],[w/2+.3,y+.02,-4],[0,y+w*.24+.2,-4],[0,y+w*.24+.2,.3]]),'#6f5546','tile').tube([[s*(w/2+.2),y+.05,.12],[0,y+w*.24+.1,.12]],.14,ST,'matte',6);B.torus(0,y+w*.09,.06,w*.065,.06,GOLD,'gold',20).at(0,y+w*.09,.05,0,()=>emblem('tit'),w*.085)});
 const facade=(i,n,o={})=>wall(P[i],P[(i+1)%8],L=>{pil(-L/2+.42);pil(L/2-.42);const b=(L-1.7)/n;for(let k=0;k<n;k++)ax((k-(n-1)/2)*b,o.door===k);if(o.mid){pil(-b*o.mid/2,.5);pil(b*o.mid/2,.5);ped(b*o.mid+.5,ye+.05,.25);balcony(0,b*o.mid-.6,o.deep??1.2)}for(const x of o.dorm??[])dormer(x,15.95,-.02,1.3,1.6,ST,'#6f5546');o.fn?.(L,b)});
 facade(0,3,{dorm:[-2.2,2.2]});facade(1,2);facade(2,5,{door:2,mid:1.6,deep:.9,fn:()=>{lamp(-1.45,g+2.2,.12);lamp(1.45,g+2.2,.12);B.steps(0,g-.1,.9,3,2,.1,.4,ST)}});facade(3,2);facade(4,2,{dorm:[0],fn:L=>sign(0,yA+2.55,'tit',1.2)});
 facade(5,7,{door:3,dorm:[-9,-6,-3,0,3,6,9],fn:(L,b)=>{lamp(-1.5,g+2.3,.12);lamp(1.5,g+2.3,.12);flag(-b*1.5,yB+.6,0,1.1,3);flag(b*1.5,yB+.6,0,1.1,3);name('ZUNFTHAUS ZUR MEISEN',0,yA-.32,.16,.42,'#4a2f0a')}});
 facade(6,9,{mid:3,deep:1.5,dorm:[-13,-10,-7,7,10,13]});facade(7,7,{dorm:[-8,-4,0,4,8]});
 // court: paving, low wall, vases, wrought-iron gate
 B.prism([[302.6,327.6],[302.6,339.2],[311.8,339.4],[312,327.6]],g-1.5,1.56,'#a9a292','stone');
 wall([302.8,327.7],[302.4,339.1],L=>{const pier=(x,h)=>B.box(x,g-1,0,.85,h+1,.85,ST,'stone').box(x,g,0,1,.4,1,SAND2,'stone').box(x,g+h,0,1.12,.22,1.12,SAND2,'stone').lathe(x,g+h+.22,0,[[.3,0],[.16,.12],[.13,.25],[.42,.55],[.46,.8],[.3,.95],[.36,1.02],[.12,1.2],[.05,1.4]],ST,'stone',12);
  for(const s of[-1,1]){pier(s*1.95,3.5);pier(s*(L/2-.45),2.9);const a=2.38,b=L/2-.88,w=b-a,c=s*(a+b)/2;B.box(c,g-1,0,w,1.65,.5,ST,'stone').box(c,g+.65,0,w,.12,.64,SAND2,'stone');for(let i=0;i<=11;i++){const x=c-w/2+.08+i*(w-.16)/11;B.tube([[x,g+.75,0],[x,g+2.55,0]],.02,IRON,'matte',5).cone(x,g+2.55,0,.045,.2,GOLD,'gold',5)}for(const y of[g+.95,g+2.35])B.box(c,y,0,w,.05,.05,IRON);for(let i=0;i<3;i++)B.torus(c+(i-1)*w/3.2,g+1.65,.0,.26,.022,GOLD,'gold',16);
   // gate leaf, standing ajar
   B.at(s*1.5,0,0,s*.95,()=>{const m=-s*.72;for(let i=0;i<=8;i++){const x=-s*i*.18,t=g+2.7+.35*Math.sin(i/8*Math.PI/2);B.tube([[x,g+.12,0],[x,t,0]],i%8?.018:.035,IRON,'matte',5).cone(x,t,0,.045,.2,GOLD,'gold',5)}for(const y of[g+.18,g+1.15,g+2.45])B.box(m,y,0,1.46,.06,.05,IRON);B.torus(m,g+1.8,0,.42,.026,GOLD,'gold',20).torus(m,g+1.8,0,.22,.02,IRON,'matte',14).torus(m,g+.66,0,.3,.022,IRON,'matte',16);for(const u of[-1,1])B.torus(m+u*.5,g+2.1,0,.16,.018,GOLD,'gold',12,4.5)})}
  // overthrow with scrolls and the titmouse
  B.tube([[-1.5,g+3.4,0],[-.9,g+3.75,0],[0,g+4,0],[.9,g+3.75,0],[1.5,g+3.4,0]],.04,IRON,'matte',6,true).tube([[-1.5,g+3.3,0],[1.5,g+3.3,0]],.03,IRON,'matte',6);for(const s of[-1,1])for(const[x,y,r]of[[.45,3.5,.16],[.95,3.5,.13],[.55,4.12,.2],[1.05,3.92,.15]])B.torus(s*x,g+y,0,r,.022,x>.9?GOLD:IRON,x>.9?'gold':'matte',14,5);B.at(0,g+4.45,0,0,()=>{B.torus(0,0,0,.42,.035,GOLD,'gold',22);emblem('tit')},.75)})}
});return B}};
