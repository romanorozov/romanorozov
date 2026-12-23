// Pieces of the share bike "Limmi", used by the parked model (few triangles) and by the player's own bike (many).
// Bike frame of reference: ground at y=0, front towards -z, wheels touch at z=-0.55 and z=0.55, right is +x.
export const BLUE='#0f5fae',DEEP='#0b3f7d',WHITE='#f3f5f6',RUBBER='#17191b',STEEL='#b9bfc4',GREY='#4a5056';
export const R=.345,TILT=.27,PIV=[0,R,-.5],BB=[0,.31,.06],CRANK=.17,BAR=.8; // BAR: height of the handlebar clamp along the steering axis
export const BARS=[0,R+BAR*Math.cos(TILT),-.5+BAR*Math.sin(TILT)];          // the same point on the upright bike
export const GRIP={x:.272,y:.045,z:.062,ry:-.36};
/** swept body through sections [x,y,z,rx,ry]; rx is measured along `up` (made square to the path). Round ends. */
export function loft(kit,b,S,col,mat='matte',seg=10,{sub=0,up=[1,0,0],cap=true,rib=0}={}){
 const V=(...a)=>new kit.THREE.Vector3(...a);
 if(sub){const o=[],n=S.length,f=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);for(let i=0;i<n-1;i++)for(let k=0;k<sub;k++){const q=[S[Math.max(0,i-1)],S[i],S[i+1],S[Math.min(n-1,i+2)]];o.push([0,1,2,3,4].map(j=>f(q[0][j],q[1][j],q[2][j],q[3][j],k/sub)))}o.push(S[n-1]);S=o}
 const n=S.length,rings=[],T=S.map((s,i)=>{const a=S[Math.max(0,i-1)],c=S[Math.min(n-1,i+1)];return V(c[0]-a[0],c[1]-a[1],c[2]-a[2]).normalize()});
 const add=(s,t,k,off)=>{let u=V(...up);u.addScaledVector(t,-u.dot(t));if(u.lengthSq()<1e-6)u.set(0,0,1).addScaledVector(t,-t.z);u.normalize();rings.push({c:V(s[0],s[1],s[2]).addScaledVector(t,off),u,v:t.clone().cross(u),x:s[3]*k,y:s[4]*k})};
 const E=[[.05,.95],[.5,.85],[.85,.5]];
 if(cap)for(const[k,o]of E)add(S[0],T[0],k,-o*Math.min(S[0][3],S[0][4]));
 S.forEach((s,i)=>add(s,T[i],rib&&i%2?1+rib:1,0));
 if(cap)for(const[k,o]of[...E].reverse())add(S[n-1],T[n-1],k,o*Math.min(S[n-1][3],S[n-1][4]));
 const P=[],I=[];for(const r of rings)for(let j=0;j<seg;j++){const a=j/seg*Math.PI*2,q=r.c.clone().addScaledVector(r.u,Math.cos(a)*r.x).addScaledVector(r.v,Math.sin(a)*r.y);P.push(q.x,q.y,q.z)}
 for(let i=0;i<rings.length-1;i++)for(let j=0;j<seg;j++){const k=(j+1)%seg,a=i*seg+j,c=i*seg+k;I.push(a,c,c+seg,a,c+seg,a+seg)}
 const g=new kit.THREE.BufferGeometry();g.setAttribute('position',new kit.THREE.BufferAttribute(new Float32Array(P),3));g.setIndex(I);g.computeVertexNormals();return b.geo(g,col,mat)}
const ring=(kit,b,r,t,col,mat,n,m)=>b.geo(new kit.THREE.TorusGeometry(r,t,m,n),col,mat,new kit.THREE.Matrix4().makeRotationY(Math.PI/2));
const arc=(r,a0,a1,n,rx,ry)=>Array.from({length:n+1},(_,i)=>{const a=a0+(a1-a0)*i/n;return[0,Math.sin(a)*r,-Math.cos(a)*r,rx,ry]});
/** wheel round the x axis, centre at the origin */
export function wheel(kit,b,hi,hub=.03){
 ring(kit,b,R-.021,.021,RUBBER,'matte',hi?56:18,hi?12:5);
 if(hi){ring(kit,b,R-.048,.0095,STEEL,'metal',56,8);ring(kit,b,R-.036,.0125,'#2b2f33','matte',56,8)}
 b.at(0,0,0,0,()=>b.cyl(0,-.045,0,hub,hub,.09,STEEL,'metal',hi?20:7),1,0,Math.PI/2);
 const n=hi?28:12;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,k=a+(i%2?.42:-.42)*(hi?1:.4),s=i%4<2?1:-1,p=[s*.032,Math.sin(k)*hub,Math.cos(k)*hub],q=[0,Math.sin(a)*(R-.05),Math.cos(a)*(R-.05)];
  const v=new kit.THREE.Vector3(q[0]-p[0],q[1]-p[1],q[2]-p[2]),l=v.length();b.geo(new kit.THREE.CylinderGeometry(hi?.0012:.0022,hi?.0012:.0022,l,hi?4:3,1,true),'#ccd1d5','metal',new kit.THREE.Matrix4().compose(new kit.THREE.Vector3((p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2),new kit.THREE.Quaternion().setFromUnitVectors(new kit.THREE.Vector3(0,1,0),v.normalize()),new kit.THREE.Vector3(1,1,1)))}
 if(hi)for(const s of[0,1])b.at(0,0,0,0,()=>b.box(.008,R-.055,0,.003,.02,.07,'#ff9d1e','glow'),1,s*Math.PI)}
/** everything that does not move */
export function frame(kit,b,hi){const s=hi?18:6,L=(S,c,m,g=s,o)=>loft(kit,b,S,c,m,g,{sub:hi?6:1,...o,cap:o?.cap??hi});
 L([[0,.80,-.365,.024,.03],[0,.66,-.29,.030,.046],[0,.47,-.17,.032,.052],[0,.35,-.04,.034,.05],[0,.31,.07,.038,.05]],WHITE,'paint');
 L([[0,.72,-.396,.029,.029],[0,.955,-.331,.029,.029]],BLUE,'paint');
 L([[0,.31,.06,.03,.034],[0,.76,.205,.024,.026]],WHITE,'paint');
 b.tube([[0,.74,.198],[0,.935,.262]],.0145,STEEL,'metal',hi?16:5);
 for(const x of[-1,1]){b.tube([[x*.045,.315,.09],[x*.06,R,.55]],.011,WHITE,'paint',hi?10:4);b.tube([[x*.02,.67,.18],[x*.06,R,.55]],.009,WHITE,'paint',hi?10:4);
  if(hi)b.at(x*.066,R,.55,0,()=>b.cyl(0,-.008,0,.014,.014,.016,GREY,'metal',6),1,0,Math.PI/2)}
 // rear mudguard, with side panels that keep coats out of the spokes
 b.at(0,R,.55,0,()=>{loft(kit,b,arc(.368,-.35,2.75,hi?28:7,.031,.0045),BLUE,'paint',hi?10:4,{cap:false});
  const o=[];for(let i=0;i<=(hi?24:6);i++){const a=.42+i/(hi?24:6)*1.95;o.push([Math.cos(a)*.362,Math.sin(a)*.362])}for(let i=0;i<=(hi?10:2);i++){const a=2.37-i/(hi?10:2)*1.95;o.push([Math.cos(a)*.13,Math.sin(a)*.13])}
  for(const x of[-1,1])b.at(x*.036,0,0,Math.PI/2,()=>b.slab(o,.0025,.005,BLUE,'paint'));
  b.box(0,.06,.372,.05,.045,.022,'#8d0f12',hi?'paint':'glow');if(hi)b.box(0,.066,.3835,.04,.032,.004,'#ff1a14','light')});
 // chain case, bottom bracket, lock box on the seat tube
 b.at(.062,0,0,Math.PI/2,()=>{const o=[],n=hi?14:4;for(let i=0;i<=n;i++){const a=-Math.PI/2+i/n*Math.PI;o.push([-.06+Math.cos(a)*.09,BB[1]+Math.sin(a)*.09])}for(let i=0;i<=n;i++){const a=Math.PI/2+i/n*Math.PI;o.push([-.55+Math.cos(a)*.052,R+Math.sin(a)*.052])}b.slab(o,.008,.016,WHITE,'paint')});
 b.at(BB[0],BB[1],BB[2],0,()=>b.cyl(0,-.07,0,.026,.026,.14,GREY,'metal',hi?18:6),1,0,Math.PI/2);
 b.at(0,.53,.165,0,()=>b.box(0,0,.02,.07,.12,.05,DEEP,'paint'),1,-.31);
 if(hi){b.box(.0355,.575,.18,.003,.03,.03,'#39d07a','light');b.tube([[-.05,.30,.12],[-.082,.285,.20],[-.088,.275,.42]],.008,GREY,'metal',10,true)}
 // saddle
 const m=hi?18:6;loft(kit,b,[[0,.962,.125,.018,.012],[0,.965,.19,.028,.018],[0,.966,.28,.062,.024],[0,.972,.35,.078,.026],[0,.976,.385,.066,.018]],'#1d2126','matte',m,{sub:hi?6:1});
 if(hi)for(const x of[-1,1])b.tube([[x*.012,.95,.16],[x*.022,.93,.26],[x*.03,.95,.36]],.0035,STEEL,'metal',8,true)}
/** fork, mudguard, basket and bars in the frame of the steering axis (origin PIV, y along the axis). o.grips=false leaves the hand area to the caller */
export function front(kit,b,hi){
 for(const x of[-1,1])loft(kit,b,[[x*.047,.40,-.004,.013,.016],[x*.053,.2,-.012,.0125,.016],[x*.056,-.005,-.05,.009,.011]],WHITE,'paint',hi?14:5,{sub:hi?6:0});
 loft(kit,b,[[-.05,.405,-.004,.02,.016],[.05,.405,-.004,.02,.016]],WHITE,'paint',hi?14:5,{up:[0,0,1]});
 b.tube([[0,.38,0],[0,BAR,0]],.0155,hi?'#2a2f34':STEEL,'metal',hi?20:6);
 b.at(0,0,-.05,0,()=>loft(kit,b,arc(.368,.25,2.62,hi?28:7,.029,.0045),BLUE,'paint',hi?10:4,{cap:false}));
 b.at(0,BAR,0,0,()=>{ // level again from here on
  if(hi){loft(kit,b,[[0,-.04,.004,.021,.021],[0,0,-.006,.022,.022],[0,.006,-.03,.024,.021]],'#23282d','metal',18,{sub:5})}
  const bar=[[-.34,.045,.088],[-.205,.045,.037],[-.13,.03,-.012],[-.06,.004,-.03],[0,0,-.03],[.06,.004,-.03],[.13,.03,-.012],[.205,.045,.037],[.34,.045,.088]];
  b.tube(bar,.0112,hi?'#c4c9cd':STEEL,'metal',hi?16:4,hi);
  if(!hi)for(const x of[-1,1])b.tube([[x*.215,.045,.041],[x*.342,.045,.089]],.017,RUBBER,'matte',5);
  basket(kit,b,hi)},1,-TILT)}
const BK={top:-.085,bot:-.325,z:-.325,w0:.145,w1:.195,d0:.10,d1:.145};
function basket(kit,b,hi){const{top,bot,z,w0,w1,d0,d1}=BK,at=(k,s)=>{const w=w0+(w1-w0)*k,d=d0+(d1-d0)*k,y=bot+(top-bot)*k,r=.035,o=[];for(const[cx,cz,a0]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let i=0;i<=s;i++){const a=(a0+i/s)*Math.PI/2;o.push([cx*(w-r)+Math.cos(a)*r,y,z+cz*(d-r)+Math.sin(a)*r])}return o};
 const n=hi?5:1,wire='#30363c';
 const loop=(k,r,c,m)=>{const o=at(k,n);o.push(o[0]);b.tube(o,r,c,m,hi?8:4)};
 loop(1,.0055,hi?'#d5d9dc':STEEL,'metal');loop(0,.004,wire,'metal');
 if(hi)for(const k of[.2,.4,.6,.8])loop(k,.0019,wire,'metal');
 const T=at(1,1),B=at(0,1);const side=(i,j,m)=>{for(let k=0;k<=m;k++){const t=k/m,f=P=>[0,1,2].map(q=>P[i][q]+(P[j][q]-P[i][q])*t);b.geo(tubeG(kit,f(B),f(T),hi?.0019:.0026,hi?5:3),wire,'metal')}};
 side(1,2,hi?14:4);side(3,4,hi?10:3);side(5,6,hi?14:4);side(7,0,hi?10:3);
 b.box(0,bot-.006,z,w0*2-.03,.006,d0*2-.02,'#3a4046','matte');
 // front board with the lamp
 b.at(0,bot+.035,z-(d0+(d1-d0)*.16)-.012,0,()=>{b.box(0,0,0,.27,.16,.008,BLUE,'paint')},1,-.185);
 b.at(0,bot-.04,z-.11,0,()=>{b.cyl(0,0,0,.027,.031,.045,'#23282d','matte',hi?20:6);b.cyl(0,.0455,0,.026,.026,.004,'#fff6da',hi?'light':'glow',hi?20:6)},1,-Math.PI/2);
 for(const x of[-.05,.05])b.tube([[x,bot,z+.08],[x*.5,bot-.09,-.105]],.005,wire,'metal',hi?8:3);
 b.tube([[0,top+.0,z+d1],[0,-.045,-.02]],.006,wire,'metal',hi?8:3)}
const tubeG=(kit,p,q,r,s)=>{const T=kit.THREE,a=new T.Vector3(...p),c=new T.Vector3(...q),d=c.clone().sub(a),l=d.length();return new T.CylinderGeometry(r,r,l,s,1,true).applyMatrix4(new T.Matrix4().compose(a.add(c).multiplyScalar(.5),new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize()),new T.Vector3(1,1,1)))};
/** one crank arm pointing up from the bottom bracket, side x = -1 or 1 */
export function crank(kit,b,x,hi){loft(kit,b,[[x*.082,0,0,.007,.015],[x*.094,CRANK,0,.006,.011]],STEEL,'metal',hi?12:4);if(hi)b.at(x*.09,0,0,0,()=>b.cyl(0,-.004,0,.016,.016,.008,GREY,'metal',16),1,0,Math.PI/2)}
export function pedal(kit,b,x,hi){b.box(x*.148,-.012,0,.092,.024,.08,'#22262a','matte');if(hi)for(const z of[-.041,.041])b.box(x*.148,-.007,z,.06,.014,.004,'#ff9d1e','glow')}
export {BK};
