// Sihlcity: the brick chimney and paper hall of the old Sihl paper mill, the mall around Kalanderplatz, and the Sihlhochstrasse on its piers in the river.
// Local frame: x east, z south of (-1088,1640); y 0 = Kalanderplatz, 13.84 m above the lake.
const X=-1088,Z=1640,Y=13.84;
const BR='#8b6350',BR2='#745040',BR3='#a27d62',SAND='#b9ab90',STEEL='#2f393b',CONC='#a9a69d',CONC2='#8f8d85';
const HALL=[[-48.9,21],[-32.8,18.5],[-2.9,29.3],[3.6,33],[5,40.8],[-44.4,48.6]];
const STORE=[[3.6,-147.1],[16.4,-149.2],[21.15,-129.7],[22.9,-109.7],[10,-107.6],[5.35,-127]];
// road centre lines of the two carriageways (official), world x,z and deck height
const EAST=[[-942.3,2068.8,16],[-949.5,1997.1,15.6],[-956.4,1929.4,15.3],[-963.9,1861.8,14.9],[-969.4,1818.1,14.7],[-976,1774.6,14.4],[-984.5,1727.3,14.2],[-993.3,1684.1,13.9],[-1003.6,1641.3,13.7],[-1014.9,1594.6,13.5],[-1025.4,1551.8,13.2],[-1035.9,1509.1,13],[-1046.5,1462.2,12.7],[-1054.3,1422.9,12.5],[-1063.5,1377.4,12.3],[-1072.4,1332.6,12]].reverse();
const WEST=[[-1085.7,1332.7,11.9],[-1077.9,1375.4,12.1],[-1068.8,1419.3,12.4],[-1059.6,1462.4,12.6],[-1050,1505.5,12.8],[-1039.5,1548.3,13],[-1028.9,1591.1,13.2],[-1018.3,1633.9,13.4],[-1008.3,1676.9,13.7],[-998.4,1724,13.9],[-990.9,1763.4,14.1],[-984.2,1807,14.3],[-977.5,1854.6,14.6],[-970.2,1918.4,14.9],[-963,1988.9,15.2],[-954.6,2070,15.65]];
const along=(L,z)=>{let i=1;while(i<L.length-1&&L[i][1]<z)i++;const a=L[i-1],b=L[i],t=(z-a[1])/(b[1]-a[1]);return{x:a[0]+(b[0]-a[0])*t-X,z:z-Z,y:a[2]+(b[2]-a[2])*t-Y,ry:Math.atan2(b[0]-a[0],b[1]-a[1])}};
/** outline pushed outwards by d (outlines run clockwise on the map) */
const grow=(P,d)=>P.map((p,i)=>{const a=P[(i+P.length-1)%P.length],c=P[(i+1)%P.length],n=(u,v)=>{const l=Math.hypot(v[0]-u[0],v[1]-u[1]);return[(v[1]-u[1])/l,-(v[0]-u[0])/l]},m=n(a,p),k=n(p,c),q=1+m[0]*k[0]+m[1]*k[1];return[p[0]+(m[0]+k[0])/q*d,p[1]+(m[1]+k[1])/q*d]});
/** work on the wall from a to b as if it faced +z, centred, fn(length) */
const wall=(b,p,q,off,fn,y=0)=>{const dx=q[0]-p[0],dz=q[1]-p[1],l=Math.hypot(dx,dz);b.at((p[0]+q[0])/2+dz/l*off,y,(p[1]+q[1])/2-dx/l*off,Math.atan2(dz,-dx),()=>fn(l))};
const edges=(P,fn)=>P.forEach((p,i)=>fn(p,P[(i+1)%P.length],i));

/** a brick factory wall: piers between the bays, steel windows under brick lintels */
function factory(b,P,y0,eaves,rows,{bay=4.1,skip=()=>false}={}){
 b.prism(P,y0-3,eaves+3,BR,'brick').prism(grow(P,.16),y0-3,3.75,CONC2,'stone');
 b.prism(grow(P,.24),y0+eaves-.95,.3,BR2,'brick').prism(grow(P,.36),y0+eaves-.65,.35,BR3,'brick').prism(grow(P,.5),y0+eaves-.3,.34,SAND,'stone');
 edges(P,(p,q,e)=>wall(b,p,q,0,l=>{const n=Math.max(1,Math.round(l/bay)),s=l/n;
  for(let i=0;i<=n;i++)b.box(-l/2+s*i,.75,.02,.62,eaves-1.7,.4,BR,'brick');
  for(let i=0;i<n;i++){const x=-l/2+s*(i+.5),w=Math.min(2.7,s-1.15);
   rows.forEach(([y,h,arch],j)=>{if(skip(e,i,j))return;
    b.window(x,y,.02,w,h,{arch:arch?'round':undefined,frame:STEEL,sill:SAND,bars:3,glass:'#39474c'});
    if(arch){const r=w/2+.12;b.slab(Array.from({length:19},(_,k)=>{const a=(k<10?k:18-k)/9*Math.PI,R=k<10?r+.3:r;return[x+Math.cos(a)*R,y+h-w/2+Math.sin(a)*R]}),.16,.14,BR3,'brick')}
    else{b.box(x,y+h+.1,.05,w+.5,.34,.14,BR3,'brick');for(const k of[.33])b.box(x,y+h*k,.05,w,.05,.05,STEEL)}
   })}
 },y0));
}
function chimney(b){b.at(-26.1,0,21.5,()=>{
 b.cyl(0,-3,0,2.75,2.75,3.5,CONC2,'stone',8).cyl(0,.5,0,2.5,2.5,5.2,BR,'brick',8).cyl(0,5.7,0,2.7,2.7,.35,BR3,'brick',8).cyl(0,6.05,0,2.7,2.15,.5,SAND,'stone',8);
 const r=y=>2.05-(y-6)*.0118;b.lathe(0,0,0,[[r(6),6],[r(20),20],[r(38),38],[r(55.4),55.4]],BR,'brick',32);
 // crown: corbelled rings, then the lip
 b.lathe(0,0,0,[[r(55.4),55.4],[1.62,55.7],[1.62,56.1],[1.74,56.3],[1.74,57.5],[1.9,57.75],[1.9,58.3]],BR2,'brick',32).lathe(0,0,0,[[1.9,58.3],[1.98,58.35],[1.98,58.75],[1.75,59.1],[1.2,59.1],[1.2,57]],SAND,'stone',32).cyl(0,57.5,0,1.25,1.25,.1,'#1b1816','matte',20);
 for(const y of[52.2,53,53.8])b.lathe(0,0,0,[[r(y),y],[r(y)+.09,y+.05],[r(y)+.09,y+.35],[r(y),y+.4]],BR3,'brick',32);
 for(let y=10;y<52;y+=4.2)b.lathe(0,0,0,[[r(y),y],[r(y)+.045,y+.01],[r(y)+.045,y+.13],[r(y),y+.14]],STEEL,'metal',32);
 // climbing irons on the east side and the lightning conductor
 for(let y=7;y<58;y+=.6)b.box(r(Math.min(y,55))+.16,y,0,.05,.05,.42,STEEL,'metal');
 for(const z of[-.21,.21])b.tube([[r(7)+.16,7,z],[r(55)+.16,55,z],[2.02,58.6,z]],.025,STEEL,'metal',4);
 for(let i=0;i<4;i++){const a=i*Math.PI/2+.8;b.tube([[Math.cos(a)*1.8,58.9,Math.sin(a)*1.8],[Math.cos(a)*1.8,60.6,Math.sin(a)*1.8]],.03,STEEL,'metal',4)}
})}
function hall(b){
 factory(b,HALL,0,13,[[1.35,3.9,true],[6.2,2.3],[9.3,2.1]],{skip:(e,i,j)=>j===0&&(e===2||(e===1&&i===6))});
 b.prism([[-48.2,21.7],[-37.4,20],[-35.2,33.6],[-46.2,35.4]],12.9,2.8,BR,'brick').prism(grow([[-48.2,21.7],[-37.4,20],[-35.2,33.6],[-46.2,35.4]],.3),15.6,.3,SAND,'stone');
 // big door of the Papiersaal on the square
 wall(b,HALL[2],HALL[3],.02,l=>{b.box(0,.05,.1,3.9,4,.2,STEEL,'matte');for(const s of[-1,1]){b.box(s*.93,.2,.22,1.7,2.7,.06,'#40565a','glass').box(s*.12,1.1,.3,.05,.9,.06,'#c9c6bd','metal')}b.box(0,3.05,.22,3.56,.8,.06,'#40565a','glass').box(0,4.3,.9,5,.14,1.9,STEEL,'metal').box(0,4.24,.9,4.4,.05,1.3,'#ffd9a0','glow');b.box(0,-.3,.9,4.6,.36,1.8,CONC,'stone');b.text('PAPIERSAAL',0,5.3,.26,{size:.62,color:'#ece6d8',weight:600})});
}
function mall(b,R){
 const WARM=['#a8997f','#b3a68c','#9a9488','#a58f74'],GOODS=['#7d2f2c','#2f4f63','#d8c9a8','#3d4a3a','#c08a3a','#e4e0d6','#2a2c30','#8a5a6a'];
 const N0=[-29.5,52.7],N1=[18.8,45.1],E1=[54,35.4];
 const front=(l,n,x0=-l/2,x1=l/2)=>{const s=(x1-x0)/n;b.box((x0+x1)/2,3.5,.12,x1-x0,.75,.3,'#30363a','metal').box((x0+x1)/2,-1,.1,x1-x0,1.3,.28,CONC2,'stone');for(let i=0;i<n;i++){const c=x0+s*(i+.5),w=s-.16,m=Math.max(1,Math.round(w/1.7)),shop=R()<.62;
   b.box(c,3.4,.3,s-.5,.06,.12,'#ffe2b4','glow').box(c,2.72,.2,w,.07,.1,'#30363a','metal');for(let k=1;k<m;k++)b.box(c-w/2+w*k/m,.3,.2,.06,3.2,.1,'#30363a','metal');
   if(!shop){b.box(c,.3,.08,w,3.2,.1,'#46555b','glass');continue}
   // a lit window display behind the pane
   b.box(c,.3,.02,w,3.2,.06,WARM[R()*4|0],'glow').box(c,.3,.09,w,.34,.12,'#6d5e4c','matte').box(c,.3,.275,w,3.2,.012,'#5d6f76','pane');
   const kind=R()*3|0;for(let k=0;k<m;k++){const x=c-w/2+w*(k+.5)/m,t=GOODS[R()*GOODS.length|0];
    if(kind===0){for(let j=0;j<3;j++){b.box(x,.98+j*.55,.1,w/m-.3,.04,.14,'#e8e2d4','matte');for(let q=0;q<4;q++)b.box(x-.45+q*.28,1.02+j*.55,.1,.12+R()*.1,.18+R()*.2,.1,GOODS[R()*GOODS.length|0],'matte')}}   // shelves
    else if(kind===1){b.cyl(x,.64,.13,.09,.05,.12,'#d9d4c8','matte',8);b.at(x,.76,.14,0,()=>b.lathe(0,0,0,[[.1,.5],[.21,.62],[.15,.95],[.23,1.24],[.07,1.36],[.06,1.44],[.1,1.52],[.09,1.66],[.01,1.72]],t,'matte',10).lathe(0,0,0,[[.24,0],[.2,.55],[.1,.62]],GOODS[R()*GOODS.length|0],'matte',10),[1,1,.45])}   // dressmaker's figures
    else{b.box(x,.64,.12,.85,.45,.14,'#d9d4c8','matte').box(x-.15,1.09,.12,.3,.42,.12,t,'matte').box(x+.22,1.09,.12,.26,.24,.12,GOODS[R()*GOODS.length|0],'matte').box(x,1.85,.08,1,.62,.03,GOODS[R()*GOODS.length|0],'matte')}   // plinths and a picture
   }}for(let i=0;i<=n;i++)b.box(x0+s*i,.3,.14,.13,3.2,.24,'#30363a','metal')};
 // north front on the square: portal in the bay that faces the Kalandergasse
 wall(b,N0,N1,.02,l=>{front(l,10,-l/2+13);const x=-l/2+6.5;
  b.box(x,-.6,.25,12.4,9.2,.5,'#353c40','metal');b.box(x,.05,.52,10.6,4.4,.08,'#4a5c62','glass').box(x,5,.52,10.6,2.9,.08,'#4a5c62','glass');
  for(let i=0;i<=7;i++)b.box(x-5.3+i*10.6/7,.05,.6,.09,7.85,.12,'#c4c7c5','metal');
  b.box(x,4.55,2,13,.22,3.6,'#c4c7c5','metal').box(x,4.49,2,12,.05,2.6,'#fff0cf','glow');for(const s of[-1,1])b.tube([[x+s*5.6,4.7,3.6],[x+s*5.6,8,.5]],.05,'#c4c7c5','metal',6);
  b.box(x,8.6,.35,12.4,1.9,.5,'#353c40','metal').text('SIHLCITY',x,9.55,.63,{size:1.15,color:'#ffffff',weight:700,glow:.7});
 });
 wall(b,[21,45],E1,.02,l=>front(l,8));
 // the arcade side of the eastern building and both sides of the Kalandergasse
 wall(b,[34.5,36.3],[29.3,3.4],.02,l=>front(l,8));
 wall(b,[20.8,4.7],[8.4,-73],.02,l=>front(l,18));
 wall(b,[2.4,-72],[14.6,6.4],.02,l=>front(l,18));
 // cinema on the south face towards the chimney
 wall(b,[14.6,6.4],[-22.7,12.3],.02,l=>{front(l,5,-l/2,l/2-15.4);const x=l/2-7.7;
  b.box(x,-1,.1,15.2,6.6,.28,'#23272b','metal').box(x,.1,.27,7,3,.06,'#4a5c62','glass');for(let i=0;i<=4;i++)b.box(x-3.5+i*1.75,.1,.32,.08,3,.1,'#c9a24a','metal');
  b.box(x,3.7,1.1,14,.9,2,'#8c1f2b','metal').box(x,3.64,1.1,13.4,.06,1.7,'#fff0cf','glow');for(let i=0;i<28;i++)for(const y of[3.8,4.5])b.box(x-6.75+i*.5,y,2.13,.1,.1,.06,'#ffd58a','glow');
  b.text('KINO',x,5.75,.5,{size:1.5,color:'#fff3d6',weight:800,glow:1.3});
  const C=[['#2f6b7a','#f0c25a'],['#a33a2c','#f2e6cf'],['#3b3f73','#e58a5a'],['#e0b040','#37424a']];C.forEach(([a,c],i)=>{const px=x+(i<2?-6.7+i*1.75:3.2+(i-1)*1.75-.05);b.box(px,.75,.3,1.45,2.1,.1,'#c9a24a','metal').box(px,.83,.36,1.28,1.94,.04,a,'glow').box(px,1.05,.4,.9,.3,.02,c,'matte').cyl(px,0,0,0,0,0,c,'matte',3);b.at(px,1.95,.385,0,()=>b.slab(Array.from({length:16},(_,k)=>[Math.cos(k/8*Math.PI)*.38,Math.sin(k/8*Math.PI)*.38]),.02,.02,c,'matte'))});
 });
 // blue street sign on the paper hall
 wall(b,HALL[3],HALL[4],.02,()=>b.text('Kalanderplatz',-2.6,3.6,.3,{size:.17,color:'#fff',bg:'#1f4fa0',weight:600}));
}
const TREES=[[18.5,27.5],[10.5,34],[16,37.5],[21.3,34]];
function square(b){for(const[x,z]of TREES)b.at(x,0,z,()=>{b.lathe(0,0,0,[[1.45,-.4],[1.45,.36],[1.4,.42],[.95,.42],[.95,.2]],CONC,'stone',20).cyl(0,-.4,0,.96,.96,.66,'#4c3d2f','matte',16);b.ring(16,1.18,()=>b.box(0,.42,0,.4,.05,.46,'#9b7348','matte'))})}
/** piers, crossheads and girders under both carriageways */
function viaduct(b,ground){
 for(const L of[EAST,WEST]){let last=null;const side=L===EAST?-1:1;
  for(let z=1346;z<2062;z+=26.5){const p=along(L,z),u=p.y-.88,g=ground(p.x,p.z);
   b.at(p.x,0,p.z,p.ry,()=>{
    b.box(0,u-1.15,0,11.6,1.15,1.7,CONC,'stone').box(0,u-1.45,0,7.6,.32,1.5,CONC2,'stone');
    const h=u-1.4-g;if(h>.6){b.at(0,g,0,0,()=>{
      b.lathe(0,0,0,[[1,-2.5],[1,Math.max(.2,h-2.2)],[1.12,Math.max(.3,h-1)],[1.45,h]],CONC,'stone',18);
      b.lathe(0,0,0,[[1.22,-2.5],[1.22,.1],[1.14,.22],[1,.26]],CONC2,'stone',18);b.lathe(0,0,0,[[1.012,.3],[1.012,1.02],[1,1.05]],'#6d7058','stone',18)
     },[1.05,1,1.75])}
    b.box(0,u-.03,0,13.9,.05,.16,'#3a3a38','matte');                                   // joint across the slab
    b.tube([[side*5.5,u,.95],[side*5.5,u-1.7,.95],[side*1.5,u-2.4,1.5],[side*1.5,g+.9,1.9]],.09,'#6f7474','metal',6);  // drain
   });
   if(last)for(const s of[-3.1,3.1]){const o=q=>[q.x+Math.cos(q.ry)*s,q.z-Math.sin(q.ry)*s],A=o(last),B=o(p),l=Math.hypot(B[0]-A[0],B[1]-A[1]),dy=p.y-last.y;
    b.at((A[0]+B[0])/2,(last.y+p.y)/2-.86,(A[1]+B[1])/2,Math.atan2(B[0]-A[0],B[1]-A[1]),()=>b.box(0,-.75,0,1.9,.75,l,CONC,'stone'),1,-Math.asin(dy/l))}
   if(last){const e=side*-7.02,o=q=>[q.x+Math.cos(q.ry)*e,q.z-Math.sin(q.ry)*e],A=o(last),B=o(p),l=Math.hypot(B[0]-A[0],B[1]-A[1]),k=side*-.02;b.at((A[0]+B[0])/2,(last.y+p.y)/2,(A[1]+B[1])/2,Math.atan2(B[0]-A[0],B[1]-A[1]),()=>{b.box(k,-1.02,0,.34,1.75,l,CONC,'stone').box(k,.73,0,.44,.12,l,CONC2,'stone').tube([[k,1.12,-l/2],[k,1.12,l/2]],.045,'#8b9294','metal',6);for(let i=0;i<13;i++)b.box(k,.8,-l/2+(i+.5)*l/13,.06,.34,.06,'#8b9294','metal')},1,-Math.asin((p.y-last.y)/l))}
   last=p}}
}
function heron(b,x,y,z,ry,bend=0){b.at(x,y,z,ry,()=>{const G='#8b959c',W='#e6e6e0',K='#23272b',L='#8d7a52';
 for(const s of[-1,1])b.tube([[s*.05,0,.02],[s*.05,.27,-.03],[s*.05,.52,.02]],.011,L,'matte',5).tube([[s*.05,.01,.02],[s*.07,.01,.13]],.01,L,'matte',4);
 b.at(0,.66,0,0,()=>b.sphere(0,0,0,.13,G,'matte',12),[.85,.95,1.95],-.35);b.at(0,.6,-.24,0,()=>b.sphere(0,0,0,.08,K,'matte',8),[.8,.6,2],-.45);
 const n=bend?[[0,.72,.2],[0,.86,.33],[0,.8,.43],[0,.78,.52]]:[[0,.72,.2],[0,.9,.3],[0,1.02,.2],[0,1.18,.22]];b.tube(n,.034,W,'matte',7,true);const[,hy,hz]=n[3];
 b.at(0,hy+.02,hz+.02,0,()=>{b.at(0,0,0,0,()=>b.sphere(0,0,0,.048,W,'matte',9),[.8,.8,1.5]);b.box(0,.022,-.03,.055,.022,.13,K).tube([[0,.03,-.08],[0,-.03,-.24]],.008,K,'matte',4);b.at(0,-.005,.05,0,()=>b.cone(0,0,0,.02,.17,'#d9a035','matte',6),1,Math.PI/2)},1,bend?.7:.08)})}
/** a bank of loose gravel: half a unit ball with every corner nudged, in four greys */
function gravel(b,kit,R){const g=new kit.THREE.IcosahedronGeometry(1,10),a=g.attributes.position.array,h=(x,y,z,k)=>{const v=Math.sin(Math.round(x*400)*12.99+Math.round(y*400)*78.23+Math.round(z*400)*37.7+k)*43758.5;return v-Math.floor(v)-.5},P=[[],[],[],[]];
 for(let i=0;i<a.length;i+=9){if(a[i+1]+a[i+4]+a[i+7]<-.1)continue;const q=[];for(let k=0;k<9;k+=3){const x=a[i+k],y=a[i+k+1],z=a[i+k+2];q.push([x+h(x,y,z,1)*.09,y*(.9+h(x,y,z,2)*.32),z+h(x,y,z,3)*.05])}P[R()*4|0].push(...q)}
 P.forEach((q,i)=>b.face(q,['#a39c8b','#969083','#aea797','#8d877b'][i],'stone'))}
function river(b,kit,ground){const R=kit.rng('sihl'),S=['#a8a294','#8f8b80','#bdb6a6','#7d7b74'],spots={};
 const shore=(z,s)=>{const c=(along(EAST,z).x+along(WEST,z).x)/2;let bed=99;for(let d=-8;d<=8;d+=4)bed=Math.min(bed,ground(c+d,z-Z));let d=0;while(d<26&&ground(c+s*d,z-Z)<bed+.35)d+=.5;return[c+s*d,bed]};
 // boulders along the foot of both banks
 for(const s of[-1,1])for(let z=1430;z<1860;z+=1.5){const[x,y]=shore(z,s),r=.45+R()*.55;b.at(x-s*(.2+R()*.9),y-r*.35,z-Z+R(),R()*3,()=>b.geo(new kit.THREE.IcosahedronGeometry(r,0),S[R()*4|0],'stone'),[1.25,.7,.95],R(),R()*.4)}
 // gravel bars, longer than wide, along the inside of the bends
 for(const[z,s,len,w]of[[1492,1,17,3.6],[1578,-1,15,3.4],[1652,-1,19,4.2],[1716,-1,14,3.2],[1762,1,18,3.8],[1826,-1,15,3.4]]){const[x,y]=shore(z,s),ry=along(WEST,z).ry,cx=x-s*w*.75;
  b.at(cx,y-.25,z-Z,ry,()=>gravel(b,kit,R),[w,.62,len*.62]);
  for(let i=0;i<95;i++){const a=R()*6.3,q=Math.sqrt(R())*1.02,u=Math.cos(a)*q*w,v=Math.sin(a)*q*len*.62,r=.06+R()*R()*.3,h=.62*Math.sqrt(Math.max(0,1-q*q));b.at(cx+Math.cos(ry)*u+Math.sin(ry)*v,y-.25+h+r*.15,z-Z-Math.sin(ry)*u+Math.cos(ry)*v,R()*3,()=>b.geo(new kit.THREE.IcosahedronGeometry(r,0),S[R()*4|0],'stone'),[1.3,.6,1])}
  spots[z]=[cx,y,ry,w,s]}
 // a stranded trunk on the bar below the mall
 {const[x,y,ry]=spots[1652];b.at(x,y+.42,18,ry+.5,()=>{b.tube([[0,-.1,-2.6],[.1,.12,-.6],[0,.2,1.2],[.25,.55,2.5]],.13,'#8a7d69','matte',7,true).tube([[.05,.2,.9],[-.5,.7,1.6]],.05,'#8a7d69','matte',5)})}
 const H=[];for(const[z,dz,ry,bend]of[[1652,-6,2.2,0],[1716,3,1.2,1],[1578,2,.4,0]]){const[x,y,,w,s]=spots[z];H.push([x-s*w*.25,y+.3,z+dz-Z,ry]);heron(b,...H.at(-1),bend)}
 return spots}
export default{id:'sihlcity',name:'Sihlcity',x:X,z:Z,y:Y,radius:1800,
 hide:[{id:'08A223DD'},{id:'726CEF07'},{id:'99808C5F'}],
 clear:TREES.map(([x,z])=>({x:X+x,z:Z+z,r:2.6})).concat([{x:X-26,z:Z+21.5,r:4}]),
 solid:TREES.map(([x,z])=>[X+x,Z+z,X+x,Z+z,1.45]),
 build(ctx,kit){const b=new kit.Builder(),ground=(x,z)=>ctx.world.terrain(x+X,z+Z)-Y;
  chimney(b);hall(b);mall(b,kit.rng('kalander'));square(b);
  const g=Math.min(...STORE.map(p=>ground(p[0],p[1])));
  factory(b,STORE,g,19.7-g,[0,1,2,3,4].map(i=>[1.3+i*(18-g)/5,2.35]),{bay:4});
  const top=grow(STORE,-3.2);b.prism(top,19.6,3.5,'#5b6468','metal').prism(grow(top,.35),23.1,.25,'#454c4f','metal');
  viaduct(b,ground);river(b,kit,ground);
  const G=b.build();
  TREES.forEach(([x,z],i)=>Promise.resolve(ctx.registry.has('tree')?ctx.registry.object('tree',15+i%3):null).then(o=>{if(!o)return;o.position.set(x,.2,z);o.rotation.y=i*1.7;o.scale.setScalar(.72+i*.05);G.add(o)}).catch(()=>{}));
  return G}};
