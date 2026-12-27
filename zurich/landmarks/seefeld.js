// Chinagarten Zürich (1993, a gift from the partner city of Kunming): red walls, glazed yellow roofs, gate with lions, pond with the round pavilion,
// water palace, gallery and the pavilion on the hill. Plan read off the federal aerial photo. The whole garden is square to one axis,
// so everything is built in its own frame: u along the south wall (east), v towards the lake (south). Heights are metres above the lake.
const O=[1129.2,2021.5],ROT=.5,CA=Math.cos(ROT),SA=Math.sin(ROT),PI=Math.PI;
const W=(u,v)=>[O[0]+u*CA+v*SA,O[1]-u*SA+v*CA],L=(x,z)=>[(x-O[0])*CA-(z-O[1])*SA,(x-O[0])*SA+(z-O[1])*CA];
const RED='#742818',POST='#7a2016',DARK='#5c1f17',GLAZE='#d69a1e',RIDGE='#e0ab35',GREEN='#2f6f5c',BLUE='#2f5688',STONE='#b9b3a5',CREAM='#f3dfb4';
const px=a=>a.map(([x,y])=>L(1070+x*90/1100,1955+y*90/1100));
const POND=px([[500,560],[545,525],[610,495],[680,512],[722,555],[728,640],[704,700],[660,735],[600,790],[572,832],[522,836],[500,760],[478,690],[452,618],[470,570]]);
const UPPER=px([[238,522],[262,470],[305,432],[388,408],[450,428],[478,440],[560,398],[592,450],[572,476],[500,506],[440,500],[380,478],[318,506]]);
const RND=L(1113.9,2000),HEX=L(1121.7,1973.2),GV=-16.8;
const WALLS=[[-27.5,-55.5,24.2,-55.5],[24.2,-55.5,24.2,8.4],[24.2,8.4,-27.5,8.4],[-27.5,8.4,-27.5,-12],[-27.5,-21.6,-27.5,-55.5]];
/** curved Chinese roof over w by d, eaves at y, ridge along x of length r, h high; corners rise by lift */
function roof(b,x,y,z,ry,w,d,h,r,lift=.8,out=.35){const N=10,M=4,top=[],a=w/2,e=d/2;
 const P=(side,i,j)=>{const t=j/M,s=i/N*2-1,c=Math.abs(s)**5*(1-t)**2,p=c*out,A=a+(r/2-a)*t,E=e*(1-t),Y=h*t**1.5+c*lift;return side===0?[s*(A+p),Y,E+p]:side===1?[A+p,Y,-s*(E+p)]:side===2?[-s*(A+p),Y,-E-p]:[-A-p,Y,s*(E+p)]};
 const under=[];for(let q=0;q<4;q++)for(let i=0;i<N;i++)for(let j=0;j<M;j++){const A=P(q,i,j),B=P(q,i+1,j),C=P(q,i+1,j+1),D=P(q,i,j+1);top.push(A,B,C,A,C,D);if(j<3){const n=v=>[v[0],v[1]-.13,v[2]];under.push(n(A),n(C),n(B),n(A),n(D),n(C))}}
 b.at(x,y,z,ry,()=>{b.face(top,GLAZE,'glaze').face(under,DARK,'wood');
  for(let q=0;q<4;q++){b.tube(Array.from({length:N+1},(_,i)=>{const p=P(q,i,0);return[p[0],p[1]-.05,p[2]]}),.09,RIDGE,'paint',3);b.tube(Array.from({length:M+1},(_,j)=>{const p=P(q,N,j);return[p[0],p[1]+.07,p[2]]}),.1,RIDGE,'paint',4);const c=P(q,N,0);b.at(c[0],c[1]+.1,c[2],0,()=>b.sphere(0,.08,0,.12,RIDGE,'paint',6))}
  if(r>.6){b.box(0,h-.06,0,r+.1,.3,.2,RIDGE,'paint');for(const s of[-1,1])b.tube([[s*(r/2-.1),h+.2,0],[s*(r/2+.12),h+.38,0],[s*(r/2+.02),h+.66,0]],.1,RIDGE,'paint',6)}else b.lathe(0,h-.1,0,[[.2,0],[.26,.15],[.1,.35],[.2,.55],[.02,.95]],RIDGE,'paint',10)})}
/** pointed roof over n corners at radius R; corners swing out and up */
function star(b,x,y,z,ry,n,R,h,lift){const N=n>12?1:8,M=n>12?6:5,top=[],un=[],C=k=>{const a=k/n*PI*2;return[Math.sin(a)*R,Math.cos(a)*R]};
 const P=(k,i,j)=>{const t=j/M,s=i/N,A=C(k),B=C(k+1),q=n>12?0:Math.abs(2*s-1)**4,f=(1-t)*(.86+.14*q+.1*q*(1-t)),w=(1-t)**2;return[(A[0]*(1-s)+B[0]*s)*f,h*t**1.6+lift*q*w,(A[1]*(1-s)+B[1]*s)*f]};
 for(let k=0;k<n;k++)for(let i=0;i<N;i++)for(let j=0;j<M;j++){const A=P(k,i,j),B=P(k,i+1,j),D=P(k,i,j+1),E=P(k,i+1,j+1);top.push(A,B,E,A,E,D);if(j<3){const m=v=>[v[0],v[1]-.12,v[2]];un.push(m(A),m(E),m(B),m(A),m(D),m(E))}}
 b.at(x,y,z,ry,()=>{b.face(top,GLAZE,n>12?'paint':'glaze').face(un,DARK,'wood');for(let k=0;k<n;k++){b.tube(Array.from({length:M+1},(_,j)=>{const p=P(k,0,j);return[p[0],p[1]+.05,p[2]]}),n>12?.05:.09,RIDGE,'paint',n>12?3:4);b.tube(Array.from({length:N+1},(_,i)=>{const p=P(k,i,0);return[p[0],p[1]-.04,p[2]]}),.08,RIDGE,'paint',3)}
  b.lathe(0,h-.12,0,[[.24,0],[.3,.12],[.12,.3],[.26,.55],[.24,.72],[.02,1.25]],RIDGE,'gold',12)})}
const post=(b,x,y,z,h,r=.13)=>b.cyl(x,y,z,r*1.7,r*1.5,.18,STONE,'stone',8,true).cyl(x,y+.18,z,r,r,h-.18,POST,'paint',9,true);
/** painted beam with blue-green fields between two posts, along x */
const beam=(b,x,y,z,l)=>{b.box(x,y,z,l,.3,.14,GREEN,'paint').box(x,y+.32,z,l,.14,.18,POST,'paint');for(const s of[-1,1])b.box(x,y+.05,z+s*.075,l*.42,.2,.02,BLUE,'paint').box(x,y+.12,z+s*.09,l*.3,.05,.02,'#d9b454','gold');for(const s of[-1,1])b.at(x+s*(l/2-.22),y-.24,z,0,()=>b.box(0,0,0,.44,.12,.08,GREEN,'paint'))};
/** lattice panel facing +z */
function lattice(b,x,y,z,w,h,door){b.at(x,y,z,0,()=>{const k=door?h*.32:.12;b.box(0,k,-.03,w-.1,h-k-.06,.02,CREAM,'lamp');for(const s of[-1,1])b.box(s*(w/2-.05),0,0,.1,h,.1,DARK,'wood');b.box(0,0,0,w,k,.08,DARK,'wood').box(0,h-.1,0,w,.1,.1,DARK,'wood');const n=Math.max(2,Math.round(w/.27)),m=Math.round((h-k)/.34);for(let i=1;i<n;i++)b.box(-w/2+i*w/n,k,0,.028,h-k,.03,DARK,'wood');for(let j=1;j<m;j++)b.box(0,k+j*(h-k)/m,.005,w,.028,.03,DARK,'wood');if(door)b.box(0,k*.25,.045,w*.7,k*.5,.02,'#8a3324','wood')})}
const rail=(b,x,y,z,l)=>{b.box(x,y+.42,z,l,.07,.3,POST,'wood').box(x,y+.1,z,l,.05,.05,GREEN,'wood');const n=Math.round(l/.42);for(let i=0;i<=n;i++)b.box(x-l/2+i*l/n,y,z,.05,.42,.05,GREEN,'wood')};
const lantern=(b,x,y,z,s=1)=>b.at(x,y,z,0,()=>b.lathe(0,-.5,0,[[.1,0],[.22,.08],[.27,.22],[.22,.36],[.1,.44]],'#d8301c','lamp',12).cyl(0,-.06,0,.1,.1,.05,'#d9b454','gold',8).cyl(0,-.55,0,.09,.09,.05,'#d9b454','gold',8).cyl(0,-.85,0,.045,.02,.3,'#d9b454','matte',6).cyl(0,-.02,0,.01,.01,.3,'#222','matte',4),s);
/** stone guardian lion facing +z; ball: the male with the globe, else the female with the cub */
function lion(b,x,y,z,ball){const c='#cfcabd',S=(X,Y,Z,rx,ry,rz,n=8)=>b.at(X,Y,Z,0,()=>b.sphere(0,0,0,1,c,'stone',n),[rx,ry,rz]);b.at(x,y,z,0,()=>{b.box(0,-.6,0,1,.75,1.35,'#a9a497','stone').box(0,.15,0,1.1,.1,1.45,c,'stone').box(0,.25,0,.84,.38,1.15,'#a9a497','stone').box(0,.63,0,1,.1,1.3,c,'stone');
  b.at(0,.73,0,0,()=>{S(0,.36,-.3,.32,.36,.34);S(0,.62,-.02,.29,.46,.28);S(0,.75,.14,.23,.24,.2);for(const s of[-1,1]){S(s*.27,.2,-.16,.14,.24,.26);b.cyl(s*.17,.06,.25,.085,.1,.6,c,'stone',8);S(s*.17,.06,.33,.11,.075,.16,8);S(s*.25,.07,.06,.1,.07,.17,8);S(s*.24,1.34,.0,.07,.1,.05,6);S(s*.09,1.2,.29,.05,.045,.04,6)}
   S(0,1.12,.07,.27,.27,.26,12);S(0,1.03,.28,.17,.12,.13);S(0,1.1,.38,.075,.05,.05,6);b.box(0,.93,.31,.2,.045,.16,'#6d5a50','matte');
   for(let j=0;j<4;j++)for(let i=0;i<9;i++){const a=.95+i/8*(PI*2-1.9),r=.27-.03*j,Y=1.32-j*.17;S(Math.sin(a)*r,Y,Math.cos(a)*r+.02,.075,.075,.075,5)}
   for(let i=0;i<3;i++)S(0,.45+i*.2,-.58+i*.03,.11,.15,.09,6);
   if(ball)S(.2,.14,.42,.15,.15,.15,10);else{S(-.2,.12,.42,.12,.1,.16,8);S(-.2,.23,.52,.075,.075,.075,8)}})})}
const crag=(T,r,d=1)=>{const g=new T.IcosahedronGeometry(1,d),p=g.attributes.position,k=r()*9;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),f=.84+.2*Math.sin(x*4.1+k)*Math.cos(z*3.7+k)+.12*Math.sin(y*6+k);p.setXYZ(i,x*f,y*f,z*f)}g.deleteAttribute('normal');return g};
const rock=(b,r,x,y,z,s)=>{for(let i=0;i<4;i++){const q=s*(.55+r()*.5);b.at(x+(r()-.5)*s,y+i*s*.42,z+(r()-.5)*s*.8,r()*6,()=>b.geo(crag(b.T,r),i%2?'#9b978d':'#87847c','stone'),[q*.75,q*.6,q*.6])}};
const bamboo=(b,r,x,y,z,n)=>{for(let i=0;i<n;i++){const X=x+(r()-.5)*2.4,Z=z+(r()-.5)*2.4,h=3.5+r()*2.4,lx=(r()-.5)*1.1,lz=(r()-.5)*1.1;b.tube([[X,y-.3,Z],[X+lx*.3,y+h*.6,Z+lz*.3],[X+lx,y+h,Z+lz]],.028,'#7d9a3e','matte',4);const f=[];for(let k=0;k<26;k++){const t=.3+.7*r(),a=r()*6.3,cx=X+lx*t*t,cz=Z+lz*t*t,cy=y+h*t,l=.38+r()*.3,dx=Math.cos(a),dz=Math.sin(a);f.push([cx,cy,cz],[cx+dx*l*.5-dz*.05,cy-.03,cz+dz*l*.5+dx*.05],[cx+dx*l,cy-.26,cz+dz*l])}b.face(f,i%3?'#6f9a3c':'#89a94a','leaf')}};
const worldPts=P=>P.map(p=>W(...p));
const inside=(P,x,z)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++)if(P[i][1]>z!==P[j][1]>z&&x<(P[j][0]-P[i][0])*(z-P[i][1])/(P[j][1]-P[i][1])+P[i][0])c=!c;return c};
const seg=(a,b)=>[...W(...a),...W(...b),.25];
export default{id:'seefeld',name:'Chinagarten',x:O[0],z:O[1],y:0,rot:ROT,radius:700,
 hide:[{id:'EAC71246'},{id:'505299E1'},{id:'9BE9A80D'},{id:'B8373279'}],
 clear:[{x:W(-27.5,GV)[0],z:W(-27.5,GV)[1],r:4},{x:1113.9,z:2000,r:3.2},{x:1136.5,z:2005,r:4.5},{x:1129.5,z:2021,r:6},{x:1141,z:2014,r:2.5}],
 open:[[...W(-32,GV),...W(-17,GV),1.5]],
 solid:[...WALLS.map(([a,b,c,d])=>seg([a,b],[c,d])),seg([-27.5,-18.6],[-19.8,-18.6]),seg([-27.5,-15],[-19.8,-15]),
  ...[POND,UPPER].flatMap(P=>P.map((p,i)=>[...W(...p),...W(...P[(i+1)%P.length]),0])),seg([-4.6,-4],[4.6,-4]),seg([4.6,-4],[4.6,4]),seg([4.6,4],[-4.6,4]),seg([-4.6,4],[-4.6,-4])],
 async build(ctx,kit){const w=ctx.world,T=kit.THREE,r=kit.rng('china'),b=new kit.Builder();b.T=T;await w.exact(1120,1980);await w.exact(...O);
  const G=(u,v)=>w.terrain(...W(u,v));
  // the wall: red plaster on a stone foot, stepping down with the ground under a coping of glazed tiles
  for(const[u1,v1,u2,v2]of WALLS){const l=Math.hypot(u2-u1,v2-v1),n=Math.round(l/4.3),ry=Math.atan2(v1-v2,u2-u1);for(let i=0;i<n;i++){const t=(i+.5)/n,u=u1+(u2-u1)*t,v=v1+(v2-v1)*t,g=G(u,v),du=(u2-u1)/l*2,dv=(v2-v1)/l*2,lo=Math.min(g,G(u+du,v+dv),G(u-du,v-dv)),y=Math.round((g+2.35)*2.5)/2.5,s=l/n;
    b.at(u,0,v,ry,()=>{b.box(0,lo-1,0,s,y-lo+1,.36,RED,'matte').box(0,lo-1,0,s+.02,1.32,.46,'#8d897f','stone').gable(0,y,0,s+.02,.34,.7,GLAZE,'glaze',.02,RIDGE).box(0,y+.26,0,s+.04,.16,.17,RIDGE,'paint').box(0,y-.1,0,s+.01,.1,.56,'#e9dfc8','matte')});
    if(u1===-27.5&&u2===-27.5&&i%2===1)for(const q of[-1,1])b.at(u+q*.19,y-1.55,v,q*PI/2,()=>{b.torus(0,.45,0,.5,.07,'#d8d2c2','stone',12);b.geo(new T.CircleGeometry(.48,20),'#2c3a30','matte',new T.Matrix4().makeTranslation(0,.45,.01));for(const k of[-.24,0,.24])b.box(k,.02,.03,.04,.86,.03,GREEN,'wood').box(0,.43+k,.03,.9,.04,.03,GREEN,'wood')})}}
  // gate house towards the Blatterwiese, open in the middle bay
  const g0=Math.max(G(-28,GV),2.3);b.at(-23.6,0,GV,-PI/2,()=>{ // front (+z) looks west to the meadow
   b.box(0,g0-1,0,9.2,1.06,7.6,'#a7a295','stone');const H=3.1,y=g0+.06;for(const z of[3.3,0,-3.3])for(const x of[-4,-1.75,1.75,4])post(b,x,y,z,H,.16);
   for(const z of[3.3,-3.3]){beam(b,0,y+H-.45,z,3.4);for(const s of[-1,1])beam(b,s*2.88,y+H-.45,z,2.2)}
   for(const s of[-1,1]){b.box(s*2.9,y,.1,2.1,H,.25,RED).box(s*4.02,y,0,.24,H,6.8,RED);b.box(s*2.9,y,3.15,2.1,.9,.18,RED);lattice(b,s*2.9,y+.9,3.15,2.1,1.7);lantern(b,s*1.0,y+H-.3,3.6,1.15);
    b.at(s*1.72,y,.05,s*1.25,()=>{b.box(-s*.75,0,0,1.5,2.75,.1,'#9c1f14','paint');for(let i=0;i<5;i++)for(let j=0;j<7;j++)b.box(-s*(.2+i*.27),.27+j*.36,0,.07,.07,.17,'#e2b13c','gold')});
    lion(b,s*2.9,g0-.02,5.3,s<0)}
   b.box(0,y+2.62,3.42,2.5,.0+.62,.1,'#1f3f63','paint').box(0,y+2.56,3.41,2.66,.74,.07,'#d9b454','gold');b.text('Chinagarten Zürich',0,y+2.93,3.5,{size:.2,color:'#f0cf6a',font:'Georgia,serif'});
   b.box(0,y+H-.02,0,8.4,.12,7.2,GREEN,'paint');b.box(0,y+H+.1,0,8.9,.22,7.7,POST,'paint');roof(b,0,y+H+.28,0,0,11.2,9.4,2.7,5.6,1.25,.55);
   for(let i=0;i<13;i++)for(const s of[-1,1])b.box(-4.5+i*.75,y+H+.1,s*3.95,.2,.2,.35,i%2?GREEN:BLUE,'paint')});
  // stone kiosk with the flat grey roof beside it
  b.at(-25.6,0,-25.2,0,()=>{const y=G(-26,-25);b.box(0,y-1,0,3,3.6,6.6,RED).box(0,y+2.6,0,3.7,.16,7.2,'#6f747a','stone');b.at(-1.52,y+.9,.6,-PI/2,()=>lattice(b,0,0,0,2.4,1.4))});
  // ponds: rim stones, dark water, lotus
  const pool=(P,y)=>{const n=P.length;for(let i=0;i<n;i++){const a=P[i],c=P[(i+1)%n],l=Math.hypot(c[0]-a[0],c[1]-a[1]),m=Math.max(1,Math.round(l/.75));for(let k=0;k<m;k++){const t=(k+r()*.6)/m,s=.38+r()*.4;b.at(a[0]+(c[0]-a[0])*t,y-.04+r()*.1,a[1]+(c[1]-a[1])*t,r()*6,()=>b.geo(crag(T,r,0),r()<.5?'#a19d92':'#8b887f','stone'),[s*1.15,s*.62,s*.8])}}
   b.prism(P,y-.5,.5,'#1d4a44','water');};
  pool(POND,3.0);pool(UPPER,3.12);
  const lily=(P,y,n)=>{let k=0,q=0;while(k<n&&q++<900){const u=P[0][0]+(r()-.5)*40,v=P[0][1]+(r()-.5)*40;if(!inside(P,u,v))continue;k++;for(let i=0;i<3;i++)b.cyl(u+(r()-.5)*1.6,y+.02+i*.004,v+(r()-.5)*1.6,.2,.24,.01,i%2?'#4f7f3a':'#6a9447','matte',7,false);if(k%3===0)b.cone(u,y+.04,v,.12,.2,'#f0b9c8','matte',7)}};lily(POND,3,9);lily(UPPER,3.12,7);
  // round pavilion on its stone island
  b.at(RND[0],0,RND[1],0,()=>{b.cyl(0,2.2,0,2.7,2.55,1.2,'#a7a295','stone',28).cyl(0,3.4,0,2.6,2.6,.08,'#c8c2b3','stone',28);const y=3.48,H=3.2;b.ring(8,2.05,i=>{post(b,0,y,0,H,.12);});b.ring(8,1.9,()=>beam(b,0,y+H-.45,0,1.5),PI/8);b.ring(8,1.9,i=>{if(i!==5&&i!==1)rail(b,0,y,0,1.4)},PI/8);star(b,0,y+H+.05,0,0,28,3.05,2,0);b.at(0,y,0,0,()=>b.cyl(0,0,0,.2,.28,.62,STONE,'stone',10).cyl(0,.62,0,.5,.5,.09,STONE,'stone',16));lantern(b,0,y+H-.1,0,1.2)});
  // stone bridges
  const bridge=(A,B,wd=1.7)=>{const a=L(...A),c=L(...B),l=Math.hypot(c[0]-a[0],c[1]-a[1]);b.at((a[0]+c[0])/2,0,(a[1]+c[1])/2,Math.atan2(a[1]-c[1],c[0]-a[0]),()=>{b.box(0,3.2,0,l,.22,wd,'#bdb7a8','stone');for(const s of[-1,1]){b.box(0,3.72,s*(wd/2-.08),l,.14,.14,'#cbc5b6','stone');const n=Math.max(2,Math.round(l/1.3));for(let i=0;i<=n;i++)b.at(-l/2+i*l/n,3.42,s*(wd/2-.08),0,()=>b.box(0,0,0,.16,.5,.16,'#cbc5b6','stone').sphere(0,.58,0,.1,'#cbc5b6','stone',7))}})};
  bridge([1115.6,1994.8],[1120.2,1992.5]);bridge([1100.4,2001.8],[1107,1999.4]);bridge([1088.6,1997],[1091.2,1994.6],1.5);
  // pavilion on the hill in the north
  {const y=G(...HEX);b.at(HEX[0],0,HEX[1],.12,()=>{b.cyl(0,y-1,0,3.6,3.2,1.6,'#a7a295','stone',6);for(let i=0;i<14;i++)b.at(Math.sin(i*.45)*3.6,y-.1,Math.cos(i*.45)*3.6,i,()=>b.geo(crag(T,r).scale(.7,.7,.7),'#8d897f','stone'));const f=y+.6,H=3.7;b.ring(6,2.55,()=>post(b,0,f,0,H,.14));b.ring(6,2.2,i=>{beam(b,0,f+H-.45,0,2.4);if(i!==2)rail(b,0,f,0,2.3)},PI/6);star(b,0,f+H+.1,0,0,6,3.9,2.7,1.35);lantern(b,0,f+H-.2,0,1.4)})}
  // small shelter on the north wall
  {const y=G(1.5,-53);b.at(1.5,0,-53.6,0,()=>{for(const x of[-1.5,1.5])for(const z of[-.9,.9])post(b,x,y,z,2.6,.1);beam(b,0,y+2.15,.95,3);roof(b,0,y+2.65,0,0,4.4,3.4,1.2,2,.5,.2)})}
  // the water palace: hall with terrace on the pond, side halls round a court
  const F=3.62;b.box(0,F-1.4,0,9.8,1.4,9,'#a7a295','stone').box(-.3,F-1.4,-6.6,8.4,1.36,4.4,'#b9b3a5','stone');
  for(let i=0;i<8;i++)b.at(-4.2+i*1.12,F,-8.7,0,()=>b.box(0,0,0,.16,.75,.16,'#cbc5b6','stone').sphere(0,.82,0,.1,'#cbc5b6','stone',7));b.box(-.3,F+.45,-8.7,8,.14,.12,'#cbc5b6','stone');
  const H=3.55;for(const z of[-4.1,4.1])for(const x of[-4.4,-1.5,1.5,4.4])post(b,x,F,z,H,.17);for(const z of[-1.4,1.4])for(const x of[-4.4,4.4])post(b,x,F,z,H,.17);
  for(const s of[0,PI])b.at(0,0,0,s,()=>{for(const x of[-2.95,0,2.95])beam(b,x,F+H-.45,4.15,2.8);for(let i=0;i<8;i++)lattice(b,-3.85+i*1.1,F,3.1,1.06,2.75,true);b.box(0,F+2.75,3.1,8.8,.8,.1,GREEN,'paint');for(const x of[-2.9,2.9])lantern(b,x,F+H-.25,3.75,1.3)});
  for(const s of[-1,1])b.at(0,0,0,s*PI/2,()=>{for(const x of[-2.75,0,2.75])beam(b,x,F+H-.45,4.45,2.6);b.box(0,F,4.1,6.2,H,.2,RED);lattice(b,0,F+1,4.22,2.2,1.5)});
  b.box(0,F+H,0,9.6,.35,9,POST,'paint');for(let i=0;i<14;i++)for(const s of[-1,1])b.box(-4.6+i*.71,F+H+.05,s*4.65,.2,.24,.4,i%2?GREEN:BLUE,'paint').box(s*4.95,F+H+.05,-4.4+i*.68,.4,.24,.2,i%2?GREEN:BLUE,'paint');roof(b,0,F+H+.35,0,0,12.2,11.4,3.9,5.2,1.35,.6);
  const gal=(u1,v1,u2,v2,wd,closed)=>{const l=Math.hypot(u2-u1,v2-v1),g=Math.max(G((u1+u2)/2,(v1+v2)/2),G(u1,v1),G(u2,v2))+.15,n=Math.max(1,Math.round(l/2.6)),h=2.75;b.at((u1+u2)/2,0,(v1+v2)/2,Math.atan2(v1-v2,u2-u1),()=>{b.box(0,g-1.6,0,l+.3,1.6,wd,'#a7a295','stone');for(let i=0;i<=n;i++)for(const s of[-1,1])post(b,-l/2+i*l/n,g,s*(wd/2-.25),h,.1);for(let i=0;i<n;i++)for(const s of[-1,1]){const x=-l/2+(i+.5)*l/n;beam(b,x,g+h-.42,s*(wd/2-.25),l/n-.2);if(closed&&s===closed){b.box(x,g,s*(wd/2-.35),l/n,h,.12,RED);b.at(x,g+.9,s*(wd/2-.35),s>0?PI:0,()=>lattice(b,0,0,.08,1.3,1.2))}else if(i%3!==1)rail(b,x,g,s*(wd/2-.25),l/n-.3)}roof(b,0,g+h+.05,0,0,l+1.6,wd+1.2,1.45,l-.6,.6,.3)})};
  gal(16.2,-11.6,16.2,-3.6,2.8);gal(14.8,-2.2,6.4,-2.2,2.8);gal(-6.4,-3.2,-10.6,-3.2,2.6);gal(-13.3,-5,-13.3,4,3.6,-1);gal(-22.6,6,-9.4,6,3.4,1);
  {const y=G(16.2,-14.6)+.2;b.at(16.2,0,-14.6,0,()=>{b.box(0,y-1.4,0,4.4,1.4,4.4,'#a7a295','stone');for(const x of[-1.8,1.8])for(const z of[-1.8,1.8])post(b,x,y,z,3.2,.14);for(let i=0;i<4;i++)b.at(0,0,0,i*PI/2,()=>{beam(b,0,y+2.75,1.8,3.4);if(i%2)rail(b,0,y,1.8,3.3)});star(b,0,y+3.25,0,PI/4,4,4.1,2.2,1.1);lantern(b,0,y+3,0,1.2)})}
  // planting: the three friends in winter are pine, bamboo and plum
  for(const[x,z,n]of[[1083,1988,9],[1093,1983,7],[1127,1966,9],[1143,2004,8],[1146,2014,9],[1107,2036,8],[1097,2003,5]]){const[u,v]=L(x,z);bamboo(b,r,u,G(u,v),v,n)}
  for(const[x,z,s]of[[1106,1981,1.2],[1109,1989.5,1.3],[1126,1997,1],[1101,2006,1.2],[1109.5,2013,1.6],[1130.8,2001,1.1],[1106,2027,1.1]]){const[u,v]=L(x,z);rock(b,r,u,G(u,v)-.1,v,s)}
  for(const[x,z]of[[1103,1998],[1108,2023]]){const[u,v]=L(x,z),y=G(u,v),win=ctx.time.season==='winter';for(let i=0;i<7;i++){const a=i*.9,q=1+r(),pts=[[u,y-.2,v],[u+.15,y+1.1,v],[u+Math.sin(a)*q*.6,y+1.9+r()*.4,v+Math.cos(a)*q*.6],[u+Math.sin(a+.4)*q*1.4,y+2.6+r()*.9,v+Math.cos(a+.4)*q*1.4]];b.tube(pts,.05,'#4a3a33','wood',5);for(let k=0;k<13;k++){const t=r(),c=pts[2],d=pts[3];b.at(c[0]+(d[0]-c[0])*t+(r()-.5)*.35,c[1]+(d[1]-c[1])*t+(r()-.5)*.35,c[2]+(d[2]-c[2])*t+(r()-.5)*.35,r()*6,()=>b.geo(new T.OctahedronGeometry(win?.055:.16),win?'#f0a5b8':r()<.5?'#5f8a3c':'#4d7834','leaf'))}}}
  const own={glaze:kit.patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.3,metalness:.08}),{color:`{vec2 u=vec2(${CA.toFixed(4)},${(-SA).toFixed(4)}),v=vec2(${SA.toFixed(4)},${CA.toFixed(4)});float a=abs(dot(wn.xz,u)),b=abs(dot(wn.xz,v)),c=a>b?dot(wp.xz,v):dot(wp.xz,u);float far=clamp(1.-length(wp-cameraPosition)/80.,0.,1.);float s=abs(fract(c/.27)-.5)*2.;diffuseColor.rgb*=mix(.86,.5+.62*smoothstep(.12,.6,s),far);diffuseColor.rgb*=.88+.22*h31(vec3(floor(c/.27),floor(wp.y*4.),2.));}`}),
   water:kit.patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.08,metalness:.25}),{color:'{float q=n3(vec3(wp.x*1.6+uTime*.25,wp.z*1.6,uTime*.3));diffuseColor.rgb*=.75+.5*q;}'}),
   lamp:kit.patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.8}),{emit:'totalEmissiveRadiance+=vColor.rgb*uNight*1.1;'})};
  const o=b.build(),ks=Object.keys(b.p);ks.forEach((k,i)=>{if(own[k]){o.children[i].material=own[k];if(k==='water')o.children[i].castShadow=false}});return o}};
