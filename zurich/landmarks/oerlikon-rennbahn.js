// Offene Rennbahn Oerlikon (1912): the 333 m concrete track with its steep bends, surveyed from the federal terrain model.
// You can ride on it: come in over the outer edge on the west side, between the grandstand and the north bend.
import {shape,drape,G0} from './oerlikon-lib.js';
import {TRACK,SHAPES} from './oerlikon-data.js';
const X=985,Z=-4070,N=TRACK.length,GATE=[95,101],DX=1004-X,DZ=-4277-Z;
const smooth=(a,k)=>{for(;k--;)a=a.map((v,i)=>.25*a[(i+N-1)%N]+.5*v+.25*a[(i+1)%N]);return a};
const yi=smooth(TRACK.map(t=>t[5]),6),yr=smooth(TRACK.map((t,i)=>yi[i]+2*(t[7]-yi[i])),3).map((v,i)=>i>=GATE[0]-2&&i<=GATE[1]+2?Math.max(v,26.9):v);
/** point on the track: i along (fraction allowed), f = 0 inside edge .. 1 rim; world x,z and height, slope angle, outward normal */
const O={};const on=(s,f)=>{s=(s%N+N)%N;const i=Math.floor(s),t=s-i,j=(i+1)%N,a=TRACK[i],b=TRACK[j],m=k=>a[k]*(1-t)+b[k]*t;O.nx=m(2);O.nz=m(3);O.w=m(4);O.x=m(0)+O.nx*O.w*f;O.z=m(1)+O.nz*O.w*f;const lo=yi[i]*(1-t)+yi[j]*t,hi=yr[i]*(1-t)+yr[j]*t;O.y=lo+(hi-lo)*f+.12;O.a=Math.atan2(hi-lo,O.w);return O};
const P=(s,f,l=0)=>{on(s,f);return[O.x-X,O.y+l,O.z-Z]};
const gate=i=>i>=GATE[0]&&i<GATE[1];
const solid=[];for(let i=0;i<N;i+=2){if(gate(i)||gate(i+1))continue;const a=P(i,1.03),b=P(i+2,1.03);solid.push([a[0]+X,a[2]+Z,b[0]+X,b[2]+Z,.12])}
// ground to ride on, 1 m grid
const GX=70,GZ=78,GW=GX*2+1;let grid=null;
function fill(lift,F){const g=new Float32Array(GW*(GZ*2+1)).fill(NaN);const tri=(a,b,d)=>{const D=(b[0]-a[0])*(d[2]-a[2])-(d[0]-a[0])*(b[2]-a[2]);if(Math.abs(D)<1e-6)return;
  for(let j=Math.max(-GZ,Math.ceil(Math.min(a[2],b[2],d[2])));j<=Math.min(GZ,Math.max(a[2],b[2],d[2]));j++)for(let i=Math.max(-GX,Math.ceil(Math.min(a[0],b[0],d[0])));i<=Math.min(GX,Math.max(a[0],b[0],d[0]));i++){
   const u=((i-a[0])*(d[2]-a[2])-(d[0]-a[0])*(j-a[2]))/D,v=((b[0]-a[0])*(j-a[2])-(i-a[0])*(b[2]-a[2]))/D;if(u<-1e-3||v<-1e-3||u+v>1.002)continue;g[(j+GZ)*GW+i+GX]=a[1]+(b[1]-a[1])*u+(d[1]-a[1])*v}};
 for(let i=0;i<N;i++){const n=(i+1)%N,a=P(i,0),b=P(n,0);for(let k=1;k<F.length;k++){const p=lift(i,F[k-1]),q=lift(n,F[k-1]),c=lift(n,F[k]),d=lift(i,F[k]);tri(p,q,c);tri(p,c,d)}if(gate(i))tri(P(i,1),P(n,1),P(n,1.15)),tri(P(i,1),P(n,1.15),P(i,1.15));tri([0,24.98,0],a,b)}return g}
const JERSEY=['#d4281f','#1d5fb0','#f3c21d','#f4f4f0','#1f8a4c','#e8731c','#6b2f8a','#1e1f22','#38a7c9'];
function floor(x,z){if(!grid)return;const u=x-X+GX,v=z-Z+GZ,i=Math.floor(u),j=Math.floor(v);if(i<0||j<0||i>=GW-1||j>=GZ*2)return;const k=j*GW+i,f=u-i,h=v-j,q=(grid[k]*(1-f)+grid[k+1]*f)*(1-h)+(grid[k+GW]*(1-f)+grid[k+GW+1]*f)*h;return q===q?q:undefined}
function move(dt,ctx,g){const d=g.userData,dry=!(ctx.weather?.rain>.1||ctx.weather?.snow>.1);d.race.visible=d.crowd.visible=dry;if(!dry||Math.hypot(ctx.focus.x-X,ctx.focus.z-Z)>450)return;
  d.s-=dt*13.6*N/333;d.k+=dt*11.5;const{m,m2,a,b,u,q,up,one}=d,leg=(k,p0,p1)=>{a.set(...p0);b.set(...p1);u.subVectors(b,a);const l=u.length();q.setFromUnitVectors(up,u.divideScalar(l));m2.compose(a.add(b).multiplyScalar(.5),q,one.set(1,l,1)).premultiply(m);d.L.setMatrixAt(k,m2)};
  for(let i=0;i<9;i++){const w=d.k*.13+i*1.7,s=d.s+(i<6?i*.72:i*.72+6)+Math.sin(w*.5)*.12,f=.16+.1*(i%3===2)+.07*Math.sin(w)+(i===5?.32+.12*Math.sin(w*.7):0);on(s,f);
   const x=O.x-X,y=Math.max(O.y,floor(O.x,O.z)??0)+.03-d.root,z=O.z-Z,nx=O.nx,nz=O.nz,ca=Math.cos(O.a),sa=Math.sin(O.a),l=Math.hypot(nx,nz);
   // outward along the slope = the rider's right; forward runs against the survey order (anticlockwise)
   const rx=nx/l*ca,ry=sa,rz=nz/l*ca,fx=nz/l,fz=-nx/l;m.set(rx,-nx/l*sa,-fx,x,ry,ca,0,y,rz,-nz/l*sa,-fz,z,0,0,0,1);d.D.setMatrixAt(i,m);d.E.setMatrixAt(i,m);
   for(let e=0;e<2;e++){const t=-d.k+i+e*Math.PI,sx=e?.1:-.1,fy=.32+Math.sin(t)*.165,fz2=.06+Math.cos(t)*.165,hy=.93,hz=.16,dy=fy-hy,dz=fz2-hz,L0=Math.hypot(dy,dz),c=Math.min(L0/2,.43),hh=Math.sqrt(.44*.44-c*c),ky=(hy+fy)/2+dz/L0*-hh*-1*(-1),kz=(hz+fz2)/2-Math.abs(dy)/L0*hh;leg(i*4+e*2,[sx,hy,hz],[sx,ky,kz]);leg(i*4+e*2+1,[sx,ky,kz],[sx,fy,fz2])}}
  d.D.instanceMatrix.needsUpdate=d.E.instanceMatrix.needsUpdate=d.L.instanceMatrix.needsUpdate=true}
export default{id:'oerlikon-rennbahn',name:'Offene Rennbahn Oerlikon',x:X,z:Z,radius:1000,floorR:80,solid,
 hide:['3E43DA5A','14263E5B','97846D5B','DA4DC512','E2EA1EE2'].map(id=>({id})),clear:[{x:968,z:-4090,r:42},{x:985,z:-4060,r:46},{x:996,z:-4042,r:42}],
 floor,
 build(ctx,kit){const{THREE,Builder,MAT}=kit,b=new Builder(),W=ctx.world,h=(x,z)=>W.terrain(x+X,z+Z);
  const F=[0,.07,.16,.28,.4,.52,.64,.76,.88,1];const lift=(i,f)=>{const p=P(i,f);if(f>.05&&f<.97)for(const[j,e]of[[0,0],[.5,0],[-.5,0],[0,.06],[0,-.06],[.5,.05],[-.5,.05]]){const q=P(i+j,f+e);p[1]=Math.max(p[1],p[1]+h(q[0],q[2])+.1-q[1])};return p};grid=fill(lift,F);
  const G=new THREE.Group(),root=ctx.world.terrain(X,Z);
  b.at(0,-root,0,()=>{
   // track: ten strips across, joints between the concrete slabs, painted lines
   const band=(f0,f1,l,col,mat,skip)=>{const T=[];for(let i=0;i<N;i++){if(skip?.(i))continue;const q=[P(i,f0,l),P(i,f1,l),P(i+1,f1,l),P(i+1,f0,l)];T.push(q[0],q[2],q[1],q[0],q[3],q[2])}b.face(T,col,mat)};
   const tone=['#aaa598','#a29d90','#b2ada0'];
   for(let c=0;c<3;c++){const T=[];for(let i=c;i<N;i+=3){if(i>=N)break;for(let k=1;k<F.length;k++){const q=[lift(i,F[k-1]),lift(i,F[k]),lift((i+1)%N,F[k]),lift((i+1)%N,F[k-1])];T.push(q[0],q[2],q[1],q[0],q[3],q[2])}}b.face(T,tone[c],'stone')}
   band(-.02,.065,.06,'#6f9ccb','matte');band(.095,.101,.07,'#23262a');band(.19,.197,.07,'#c5281c');band(.44,.448,.07,'#2a5fa8');
   for(let i=0;i<N;i++)b.face([P(i,.065,.065),P(i+.012,.065,.065),P(i+.012,1,.065),P(i,1,.065)],'#7d786c');
   for(const[s,w]of[[88,.12],[33,.05]])b.face([P(s,.07,.08),P(s+w,.07,.08),P(s+w,1,.08),P(s,1,.08)],'#f3f1ea');
   // rim: white kerb and rail; the concrete wall down to the ground outside
   for(let i=0;i<N;i++){const a=P(i,1),c=P(i+1,1),oa=P(i,1.035),oc=P(i+1,1.035),g=(p)=>[p[0],Math.min(p[1]-.5,h(p[0],p[2])-1.2),p[2]];if(gate(i)){{const v=[1,1.12,1.24,1.36],e=(j,f)=>{const p=P(j,f);p[1]=f===1?p[1]:h(p[0],p[2])+(f>1.3?.04:.13);return p};for(let k=0;k<3;k++)b.face([e(i,v[k]),e(i+1,v[k]),e(i+1,v[k+1]),e(i,v[k+1])],'#a29d90','stone')};continue}
    const up=(p,d)=>[p[0],p[1]+d,p[2]],K='#dedbd0';b.face([a,up(a,.9),up(c,.9),c].reverse(),K,'matte').face([a,up(a,.9),up(c,.9),c],K,'matte').face([up(a,.9),up(oa,.9),up(oc,.9),up(c,.9)].reverse(),K).face([up(oa,.9),g(oa),g(oc),up(oc,.9)].reverse(),'#969184','stone').face([up(oa,.9),g(oa),g(oc),up(oc,.9)],'#969184','stone');
    if(i%2===0)b.tube([up(oa,.8),up(oa,1.75)],.03,'#4a5054','metal',4);b.tube([up(oa,1.75),up(oc,1.75)],.035,'#4a5054','metal',4)}
   // infield: grass and the asphalt pitch
   drape(b,TRACK.map((t,i)=>[t[0]-X,t[1]-Z]).filter((_,i)=>i%2===0),(x,z)=>Math.max(h(x,z),24.8),.05,'#5d7a37','matte',9);
   const px=q=>q.map(([u,v])=>[905+u/6-X,v/6-4175-Z]);
   drape(b,px([[215,552],[330,478],[440,406],[470,440],[570,592],[675,752],[690,800],[680,870],[630,945],[560,968],[500,955],[430,900],[380,830],[300,690]]),(x,z)=>Math.max(h(x,z),24.8),.13,'#74716e','matte',8);
   for(let i=0;i<7;i++){const[[x,z]]=px([[330+i*18,508-i*11.5]]);b.at(x,24.9,z,.57,()=>b.box(0,0,0,.18,1.1,4,'#c4c0b4').box(1.4,0,1.6,2.4,.45,.4,'#8a6a45','wood'))}   // riders' boxes
   {const[[x,z]]=px([[262,440]]);b.at(x,24.8,z,.57,()=>b.box(0,0,0,5,2.7,4,'#e4e0d2').box(0,2.7,0,5.8,.2,4.8,'#55585a').window(0,1,2.02,1.6,1.1,{}))}
   // stands of 1912 on the north bend and the big terrace on the east side
   b.at(DX,G0,DZ,()=>{for(const n of['nord','nordwest','nordaussen'])shape(b,n,()=>['#9b968a','stone'],()=>['#a7a295','stone']);shape(b,'ost',()=>['#8f8a7e','stone'],()=>['#97938a','stone'])});
   const S=SHAPES.ost,yo=(x,z)=>{x-=DX;z-=DZ;let y;for(let i=0;i<S.length;i+=9){const D=(S[i+3]-S[i])*(S[i+8]-S[i+2])-(S[i+6]-S[i])*(S[i+5]-S[i+2]);if(Math.abs(D)<.05)continue;const u=((x-S[i])*(S[i+8]-S[i+2])-(S[i+6]-S[i])*(z-S[i+2]))/D,v=((S[i+3]-S[i])*(z-S[i+2])-(x-S[i])*(S[i+5]-S[i+2]))/D;if(u<0||v<0||u+v>1)continue;const q=S[i+1]+(S[i+4]-S[i+1])*u+(S[i+7]-S[i+1])*v+G0;if(!(y>q))y=q}return y};
   const crowd=new Builder(),R=kit.rng('rennbahn'),seat=[];
   for(let i=18;i<62;i++)for(let k=0;k<22;k++){const at=(j,d)=>{on(j,1);return[O.x-X+O.nx*d,O.z-Z+O.nz*d]},d=.7+k*.9,p=[at(i,d),at(i+1,d),at(i+1,d+.9),at(i,d+.9)],y=p.map(q=>yo(...q));if(y.some(v=>v===undefined))continue;const t=Math.max(...y,...p.map(q=>h(...q)+.06))+.03,lo=Math.min(...y)-.1,v=(q,e)=>[q[0],e,q[1]];
    b.face([v(p[0],t),v(p[1],t),v(p[2],t),v(p[3],t)],k%2?'#aaa699':'#a39f92','stone').face([v(p[0],lo),v(p[1],lo),v(p[1],t),v(p[0],t)],'#78746a','stone').face([v(p[0],lo),v(p[1],lo),v(p[1],t),v(p[0],t)].reverse(),'#78746a','stone');
    if(R()<.42)seat.push([(p[0][0]+p[1][0])/2+(R()-.5)*1.4,t,(p[0][1]+p[1][1])/2+(R()-.5)*1.4,i])}
   crowd.at(0,-root,0,()=>{for(const[x,y,z,i]of seat.slice(0,150)){on(i,1);crowd.at(x+O.nx*.45,y,z+O.nz*.45,Math.atan2(-O.nx,-O.nz),()=>{const c=JERSEY[Math.floor(R()*9)],sk=['#d9a884','#c58f69','#8a5a3c','#e5bd9c'][Math.floor(R()*4)];crowd.cyl(0,.35,0,.17,.2,.58,c,'matte',6).sphere(0,1.1,0,.12,sk,'matte',6).box(0,.32,.24,.36,.16,.5,'#39424e').box(0,0,.46,.3,.36,.14,'#39424e');crowd.tube([[-.22,.86,0],[-.27,.6,.12],[-.12,.52,.36]],.05,c,'matte',4).tube([[.22,.86,0],[.27,.6,.12],[.12,.52,.36]],.05,c,'matte',4);if(R()<.4)crowd.cyl(0,1.13,0,.13,.12,.1,R()<.5?'#f0ede4':c,'matte',6)})}});
   // main grandstand of 1946 beside the finishing straight
   b.at(-48.6,26.6,31.4,Math.atan2(.836,-.548),()=>{b.box(0,-2,-6.9,42,9.6,.3,'#d9d4c4');for(const s of[-1,1])b.box(s*20.9,-2,-3.4,.25,8.2,6.8,'#d9d4c4');
    for(let k=0;k<13;k++)b.box(0,-2,5.4-k*.92,41.4,2.25+k*.36,.9,'#97938a','stone').box(0,.55+k*.36,5.3-k*.92,41,.07,.36,'#4a3d33','wood');
    b.box(0,7.9,-3.1,43,.35,8.6,'#6b6a66').box(0,7.62,1,43,.6,.25,'#e2dfd4');for(let i=0;i<8;i++)b.box(-20.3+i*5.8,2,-1.6,.22,5.9,.22,'#4d5558','metal').tube([[-20.3+i*5.8,6.2,-1.6],[-20.3+i*5.8,7.8,.9]],.08,'#4d5558','metal',5);
    b.text('OFFENE RENNBAHN OERLIKON',0,7.92,1.16,{size:.42,color:'#24292c'})});
   b.at(...P(98,1.28,0),Math.atan2(-.84,.54),()=>{for(const s of[-1,1])b.box(s*7.2,-1.5,0,.5,5.6,.5,'#dedbd0','stone');b.box(0,3.6,0,14.9,.95,.3,'#22518f');b.text('Offene Rennbahn · 1912',0,4.07,.18,{size:.55,color:'#fff'}).at(0,0,0,Math.PI,()=>b.text('Hopp Schwiiz!',0,4.07,.18,{size:.55,color:'#fff'}))});
   // scoreboard over the north bend, light masts
   {on(15,1);b.at(O.x-X+O.nx*2.4,O.y,O.z-Z+O.nz*2.4,Math.atan2(-O.nx,-O.nz),()=>{for(const s of[-3,3])b.box(s,-6,0,.25,10.6,.25,'#4d5558','metal');b.box(0,2,0,8,2.8,.3,'#1d2a24').text('RUNDEN  24\nSPITZE  7 · 3 · 11',0,3.4,.18,{size:.72,color:'#f3efd9'})})}
   for(const[x,z]of[[918.5,-4059],[951.5,-4007.5]]){const g=h(x-X,z-Z);b.at(x-X,g,z-Z,Math.atan2(X-x,-4066-z),()=>{b.cyl(0,-1,0,.42,.2,30,'#8f979a','metal',10).box(0,28,.15,4.4,.2,.3,'#6d7578','metal');for(let i=0;i<4;i++)for(let k=0;k<3;k++)b.box((i-1.5)*1.1,28.2+k*.95,.2,.8,.7,.35,'#50585b','metal').box((i-1.5)*1.1,28.26+k*.95,.39,.7,.58,.03,'#fff3d6','glow')})}
   G.add(b.build());const c=crowd.build();G.add(c);G.userData.crowd=c});
  // racers: bike and body in one piece, legs moved every frame
  const r=new Builder();{const K='#1b1d20',SK='#d2a07c';for(const z of[-.49,.49])r.at(0,.335,z,Math.PI/2,()=>r.torus(0,0,0,.32,.016,K,'matte',18).cyl(0,-.3,0,.001,.001,.001,K).box(0,-.31,0,.012,.62,.012,'#8d9396').box(0,-.006,0,.62,.012,.012,'#8d9396'));
   r.tube([[0,.335,.49],[0,.29,.06],[0,.86,.17],[0,.335,.49]],.017,'#f2f2f2','paint',5).tube([[0,.29,.06],[0,.8,-.37],[0,.86,.17]],.02,'#f2f2f2','paint',5).tube([[0,.86,-.36],[0,.335,-.49]],.016,'#f2f2f2','paint',5).box(0,.9,.2,.13,.05,.26,K).tube([[-.2,.78,-.52],[-.19,.88,-.44],[.19,.88,-.44],[.2,.78,-.52]],.014,K,'matte',5);
   r.at(0,.95,.18,0,()=>r.geo(new THREE.CapsuleGeometry(.15,.42,3,8),'#ffffff','matte',new THREE.Matrix4().makeRotationX(-1.12).setPosition(0,.2,-.26)));
   r.tube([[-.17,1.28,-.27],[-.21,1.02,-.36],[-.2,.82,-.5]],.042,SK,'matte',6).tube([[.17,1.28,-.27],[.21,1.02,-.36],[.2,.82,-.5]],.042,SK,'matte',6).sphere(0,1.4,-.46,.1,SK,'matte',8);r.at(0,1.44,-.45,0,()=>r.dome(0,0,0,.13,'#f4f4f4','paint',10,.9),[.9,1,1.3])}
  const parts=r.geometries(),n=9,D=new THREE.InstancedMesh(parts.matte,MAT.matte,n),E=new THREE.InstancedMesh(parts.paint,MAT.paint,n),q=new Builder();q.cyl(0,-.5,0,.052,.07,1,'#c4936f','matte',7);const L=new THREE.InstancedMesh(q.geometries().matte,MAT.matte,n*4),c=new THREE.Color();
  // only the jersey (pure white in the model) takes the rider's colour: bake it per rider by tinting lightly
  for(let i=0;i<n;i++){D.setColorAt(i,c.set(JERSEY[i]).lerp(new THREE.Color('#ffffff'),.12));E.setColorAt(i,c.set(JERSEY[(i*4+1)%9]))}
  const race=new THREE.Group();for(const m of[D,E,L]){m.frustumCulled=false;m.castShadow=true;race.add(m)}G.add(race);
  Object.assign(G.userData,{race,D,E,L,root,s:40,k:0,T:THREE,m:new THREE.Matrix4(),m2:new THREE.Matrix4(),a:new THREE.Vector3(),b:new THREE.Vector3(),u:new THREE.Vector3(),q:new THREE.Quaternion(),up:new THREE.Vector3(0,1,0),one:new THREE.Vector3(1,1,1)});
  move(.01,ctx,G);return G},
 update:move};
