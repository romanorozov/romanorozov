// Landesmuseum: Gustav Gull's castle of 1898 and the folded concrete wing by Christ & Gantenbein (2016).
// Walls and roofs are the city's own survey; everything a rider sees on them is worked out from its planes.
import {OLD,WING} from './landesmuseum-shell.js';
const X=188,Z=-686,WALL='#a29a8a',DRESS='#a19c89',DARK='#2a2f31',ROOF='#64463b',RIDGE='#523a31',CONC='#a89e8b',COPPER='#6f9584';
const tris=({V,I})=>{const T=[];for(let i=0;i<I.length;i+=3){const p=[0,1,2].map(e=>{const o=I[i+e]*3;return[V[o]/50,V[o+1]/50,V[o+2]/50]}),[a,b,c]=p,u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n);if(l>.002)T.push({p,a:l/2,n:n.map(e=>e/l)})}return T};
/** coplanar triangles together, each with its own flat frame: u along the wall, y up */
const planes=T=>{const L=[];for(const t of[...T].sort((a,b)=>b.a-a.a)){const c=L.find(c=>c.n[0]*t.n[0]+c.n[1]*t.n[1]+c.n[2]*t.n[2]>.996&&t.p.every(q=>Math.abs(q[0]*c.n[0]+q[1]*c.n[1]+q[2]*c.n[2]-c.d)<.16));if(c){c.t.push(t);c.a+=t.a}else L.push({n:t.n,d:t.p[0][0]*t.n[0]+t.p[0][1]*t.n[1]+t.p[0][2]*t.n[2],t:[t],a:t.a})}
 for(const c of L){const h=Math.hypot(c.n[0],c.n[2])||1;c.ry=Math.atan2(c.n[0],c.n[2]);c.U=[Math.cos(c.ry),-Math.sin(c.ry)];c.h=h;c.f=c.t.map(t=>t.p.map(q=>[q[0]*c.U[0]+q[2]*c.U[1],q[1]]));const y=c.f.flat().map(q=>q[1]),u=c.f.flat().map(q=>q[0]);c.y0=Math.min(...y);c.y1=Math.max(...y);c.u0=Math.min(...u);c.u1=Math.max(...u);
  c.at=(u,y)=>{const k=(c.d-c.n[1]*y)/h;return[c.U[0]*u+c.n[0]/h*k,y,c.U[1]*u+c.n[2]/h*k]}}return L};
const GATE=[[27.6,25.7,1.2],[14.05,20.5,1.2+Math.PI]],SIGN=[20.12,42.25];
/** where the shape is cut at height y (axis 1) or at u (axis 0): merged intervals */
const cut=(c,v,ax=1)=>{const S=[];for(const f of c.f){const h=[];for(let i=0;i<3;i++){const a=f[i],b=f[(i+1)%3];if((a[ax]<=v)!==(b[ax]<=v))h.push(a[1-ax]+(b[1-ax]-a[1-ax])*(v-a[ax])/(b[ax]-a[ax]))}if(h.length===2)S.push(h.sort((a,b)=>a-b))}S.sort((a,b)=>a[0]-b[0]);const o=[];for(const s of S)o.length&&s[0]<=o.at(-1)[1]+.05?o.at(-1)[1]=Math.max(o.at(-1)[1],s[1]):o.push([...s]);return o};
const inside=(c,u,y,w,h,m=.3)=>[y-m,y+h/2,y+h+m].every(v=>cut(c,v).some(s=>s[0]<=u-w/2-m&&s[1]>=u+w/2+m));
const NIGHT=(k,h)=>`totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.7,.4)*uNight*(${k}*exp(-max(0.,wp.y-1.8)/${h})+.05)*step(wn.y,.5);`;

export default {id:'landesmuseum',name:'Landesmuseum',x:X,z:Z,radius:1500,hide:[{id:'305B53F2'},{id:'8FD96C09'}],open:[[207.5,-705,216,-738,8]],
build(ctx,kit){
 const b=new kit.Builder(),R=kit.rng('landesmuseum'),g0=ctx.world.terrain(X,Z),gr=(x,z)=>ctx.world.terrain(X+x,Z+z)-g0;
 const T=tris(OLD),W=T.filter(t=>Math.abs(t.n[1])<.06),RF=T.filter(t=>Math.abs(t.n[1])>=.06);
 const CONES=[[39.1,-.1,32.9,6],[-78.9,5.1,39.2,6],[-50.4,13.4,29.2,3.2],[-56.5,29.3,29.2,3.2],[-11,46.7,29.2,3.2],[-4.9,30.8,29.2,3.2],[11.5,25.8,27,3.4]];
 const mid=t=>[0,1,2].map(e=>(t.p[0][e]+t.p[1][e]+t.p[2][e])/3);
 const fancy=t=>{const m=mid(t);return t.n[1]>.1&&(m[1]>39.5||CONES.some(c=>Math.hypot(m[0]-c[0],m[2]-c[1])<c[3]&&m[1]>c[2]-15&&m[1]>18.6&&t.p.some(q=>Math.hypot(q[0]-c[0],q[2]-c[1])<.6)))};
 b.face(W.flatMap(t=>t.p),WALL,'lmWall').face(RF.filter(t=>!fancy(t)).flatMap(t=>t.p),ROOF,'tile').face(RF.filter(fancy).flatMap(t=>t.p),ROOF,'lmTile');
 const P=planes(W),RP=planes(RF.filter(t=>t.n[1]>.25&&t.n[1]<.93));
 // is something of the building right in front of this point?
 const blocked=(q,n,far=3)=>T.some(t=>{const k=t.n[0]*n[0]+t.n[2]*n[2];if(Math.abs(k)<.05)return false;const s=(t.n[0]*(t.p[0][0]-q[0])+t.n[1]*(t.p[0][1]-q[1])+t.n[2]*(t.p[0][2]-q[2]))/k;if(s<.25||s>far)return false;const h=[q[0]+n[0]*s,q[1],q[2]+n[2]*s];let pos=0,neg=0;for(let i=0;i<3;i++){const a=t.p[i],c=t.p[(i+1)%3],e=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],f=[h[0]-a[0],h[1]-a[1],h[2]-a[2]],d=(e[1]*f[2]-e[2]*f[1])*t.n[0]+(e[2]*f[0]-e[0]*f[2])*t.n[1]+(e[0]*f[1]-e[1]*f[0])*t.n[2];d>0?pos++:neg++}return!pos||!neg});
 // late Gothic window: n lights between stone posts, the middle one higher
 // stone bar without the faces nobody sees: s = also its two flanks, t = also its top and bottom; bars facing +z
 const bar=(x,y,z,w,h,sd,tb,col=DRESS,mat='lmDress')=>{const a=x-w/2,c=x+w/2,d=y+h,Q=(...q)=>b.face(q,col,mat);Q([a,y,z],[c,y,z],[c,d,z],[a,d,z]);if(sd){Q([a,y,0],[a,y,z],[a,d,z],[a,d,0]);Q([c,y,z],[c,y,0],[c,d,0],[c,d,z])}if(tb){Q([a,d,z],[c,d,z],[c,d,0],[a,d,0]);Q([a,y,0],[c,y,0],[c,y,z],[a,y,z])}};
 const win=(w,h,n,step)=>{const t=.16,lw=w/n;for(let i=0;i<n;i++){const x=-w/2+lw*(i+.5),H=h+(step&&i===(n-1)/2?.75:0);b.face([[x-lw/2,0,.03],[x+lw/2,0,.03],[x+lw/2,H,.03],[x-lw/2,H,.03]],'#39474e','glass');bar(x,H,.18,lw+t,.2,1,1);if(H>1.9)bar(x,H*.62,.11,lw,.1,0,1);bar(x,H*.31,.05,lw,.04,0,0,'#4a453d','matte');bar(x,0,.055,.04,H,0,0,'#4a453d','matte')}
  for(let i=0;i<=n;i++){const H=h+(step&&n===3&&(i===1||i===2)?.75:0);bar(-w/2+lw*i,0,.17,i%n?t*.8:t*1.3,H+.02,1,0)}bar(0,-.2,.3,w+.5,.2,1,1)};
 const HALL=c=>c.a>300&&Math.abs(c.n[2])>.9&&c.y1>19&&c.at((c.u0+c.u1)/2,0)[0]<-20&&c.at((c.u0+c.u1)/2,0)[2]>15;
 const TOWER=c=>c.y1>39&&c.y1<40&&c.a>200;
 const put=(c,u,y,fn,dz=0)=>{const q=c.at(u,y);b.at(q[0]+c.n[0]*dz,y,q[2]+c.n[2]*dz,c.ry,fn)};
 let count=0;
 for(const c of P){if(c.a<5||c.u1-c.u0<.9)continue;const hall=HALL(c),tow=TOWER(c);
  const rows=tow?[[8,2.4,2,0],[14.6,2.2,2,0],[21,2.2,2,0],[27.4,2.2,2,0],[33.6,3.2,3,1]]:hall?[[1.7,2.3,2,0],[7.4,8.6,0,0],[19.8,2.2,3,1],[24.2,1.8,2,0],[27.8,1.3,1,0]]:[[1.7,2.4,2,0],[6.7,2.9,3,1],[13.2,2,2,0],[16.6,1.6,1,0],[20,1.8,1,0],[24,1.8,1,0]];
  for(const[y,h,n,st]of rows){if(y+h>c.y1)continue;for(const s of cut(c,y+h/2)){const L=s[1]-s[0];if(L<1.15)continue;
    const slim=L<3.1,w=slim?.6:n?n*.82:2.7,H=slim&&n!==0?Math.min(h,1.7):h,k=slim?1:Math.max(1,Math.floor((L-.8)/(tow?4.6:n===0?4.4:4.1)));
    for(let i=0;i<k;i++){const u=s[0]+L*(i+.5)/k;if(!inside(c,u,y,w,H+(st&&!slim?.75:0),slim?.15:.3))continue;const q=c.at(u,y+H/2);if(y<gr(q[0],q[2])+.7||blocked(q,c.n)||tow&&y<9&&Math.abs(c.n[0])>.8)continue;count++;
     put(c,u,y,()=>{if(n===0&&!slim){b.window(0,0,0,w,H,{arch:'gothic',frame:DRESS,bars:2,glass:'#33424a',depth:.22});b.box(0,H*.32,.1,w,.12,.12,DRESS,'lmDress').geo(new kit.THREE.RingGeometry(.42,.56,14),DRESS,'lmDress',new kit.THREE.Matrix4().makeTranslation(0,H*.8,.1))
       if(i)b.at(-L/k/2,0,.45,0,()=>b.box(0,-9,0,.8,14,1,DRESS,'lmDress').box(0,5,-.12,.7,2.6,.7,DRESS,'lmDress').face([[-.4,5,.5],[.4,5,.5],[.35,6.2,.2],[-.35,6.2,.2]],DRESS,'lmDress'))}else win(w,H,slim?1:n,st&&!slim)})}}}
  // plinth and string courses follow the wall at their height
  if(c.a>18)for(const[y,h,d]of[[-4,4.75,.12],...(tow?[[12.6,.35,.18],[31.6,.4,.22],[38.9,.7,.42]]:[[5.6,.24,.12]])])for(const s of cut(c,y>0?y:.3)){if(s[1]-s[0]<.8)continue;const q=c.at((s[0]+s[1])/2,1);if(y>0&&blocked([q[0],y,q[2]],c.n,1))continue;put(c,(s[0]+s[1])/2,y,()=>b.box(0,0,d/2-.05,s[1]-s[0]+d*1.5,h,d+.1,y<0?WALL:DRESS,y<0?'lmWall':'stone'))}
  // stepped gables
  if(c.a>60&&!tow&&c.y1>14){const s=1.05,n=Math.round((c.u1-c.u0)/s),top=u=>cut(c,u,0).at(-1)?.[1]??-9;for(let i=0;i<n;i++){const u=c.u0+(i+.5)*(c.u1-c.u0)/n,a=top(u-s*.45),e=top(u+s*.45),lo=Math.min(a,e),hi=Math.max(a,e,top(u));if(lo<8||hi-lo<.45&&!(hi>c.y1-.8&&hi-lo>.1))continue;const q=c.at(u,lo-.4);if(blocked(q,c.n,2))continue;put(c,u,lo-.5,()=>{b.box(0,0,-.2,s+.02,hi-lo+1,.75,WALL,'lmWall').box(0,hi-lo+1,-.2,s+.14,.16,.95,DRESS,'lmDress')})}}}
 // eaves, ridges and hips from the edges of the survey
 const E=new Map(),K=q=>q.map(e=>Math.round(e*8)).join();for(const t of T)for(let i=0;i<3;i++){const a=t.p[i],c=t.p[(i+1)%3],k=[K(a),K(c)].sort().join('|');E.has(k)?E.get(k).push([t,a,c]):E.set(k,[[t,a,c]])}
 const big=new Set(planes(RF).filter(c=>c.a>14).flatMap(c=>c.t));
 for(const e of E.values()){if(e.length!==2)continue;const[[t,a,c],[s]]=e,l=Math.hypot(c[0]-a[0],c[1]-a[1],c[2]-a[2]);if(l<.7)continue;const m=mid(s),conv=(m[0]-a[0])*t.n[0]+(m[1]-a[1])*t.n[1]+(m[2]-a[2])*t.n[2]<-.05,r1=t.n[1]>.2,r2=s.n[1]>.2;if(!conv)continue;
  if(r1&&r2&&t.n[0]*s.n[0]+t.n[1]*s.n[1]+t.n[2]*s.n[2]<.93)b.tube([a,c],.13,RIDGE,'matte',5);
  else if(r1!==r2&&Math.abs(a[1]-c[1])<.15){const w=r1?s:t;if(!big.has(r1?t:s)||Math.abs(w.n[1])>.06)continue;b.at((a[0]+c[0])/2+w.n[0]*.18,a[1]-.32,(a[2]+c[2])/2+w.n[2]*.18,Math.atan2(w.n[0],w.n[2]),()=>b.box(0,0,0,l+.3,.3,.5,DRESS,'lmDress').box(0,.24,.27,l+.4,.13,.16,COPPER,'matte'))}}
 // dormers with steep little roofs
 for(const c of RP){if(c.a<60||c.n[1]>.82)continue;const y=c.y0+Math.min(3,(c.y1-c.y0)*.3),big=c.y0>30;for(const s of cut(c,y)){const L=s[1]-s[0];if(L<6)continue;const k=big?1:Math.max(1,Math.floor(L/6.5));for(let i=0;i<k;i++){const u=s[0]+L*(i+.5)/k;if(!cut(c,y+2).some(r=>r[0]<u-1&&r[1]>u+1))continue;const q=c.at(u,y),nn=[c.n[0]/c.h,0,c.n[2]/c.h];if(blocked([q[0],y+.8,q[2]],nn,4))continue;const d=1.6*c.n[1]/c.h+1.6;
   b.at(q[0],y,q[2],c.ry,()=>{b.box(0,-.6,-d/2+.3,1.25,1.9,d,'#8d7f6a','matte').face([[-.42,.25,.33],[.42,.25,.33],[.42,1.15,.33],[-.42,1.15,.33]],'#39474e','glass').box(0,.2,.33,.06,1,.06,DRESS).box(0,.1,.35,1.1,.12,.14,DRESS).at(0,1.3,-d/2+.3,Math.PI/2,()=>b.gable(0,0,0,d+.5,1.35,1.25,ROOF,'tile',.18,'#8d7f6a')).cone(0,2.6,.6,.07,.6,COPPER,'matte',5)})}}}
 // finials: gilded balls on the round towers and stair turrets, vanes on the gate tower
 const fin=(x,y,z,s)=>b.at(x,y-.25,z,0,()=>b.cone(0,0,0,.3,.9,COPPER,'matte',8).cyl(0,.5,0,.05,.03,1.9,'#4c4a42','matte',6).sphere(0,1.1,0,.2,'#d9a93c','gold',10),s);
 for(const c of CONES){let t=null;for(const f of T)for(const q of f.p)if(Math.hypot(q[0]-c[0],q[2]-c[1])<1.2&&(!t||q[1]>t[1]))t=q;fin(...t,c[3]>5?1.3:.9)}
 for(const[x,z,k]of[[21.9,26.2,1],[23.7,21.5,-1]]){fin(x,48.4,z,1.5);b.at(x,51,z,.9*k,()=>b.slab([[.05,0],[1.1,.1],[.85,.32],[1.1,.55],[.05,.6]],.02,.04,'#d9a93c','gold'))}
 // quoins of the gate tower
 const tc=[[20.15,16.45],[29.65,20.1],[25.3,31.35],[15.75,27.6]];for(const[x,z]of tc)for(let i=0;i<43;i++)b.at(x,-.6+i*.9,z,-.366,()=>b.box(0,0,0,i%2?1.05:.6,.8,i%2?.6:1.05,DRESS,'lmDress'));
 // the gate passage: an arch at each mouth, lantern and shields
 for(const[x,z,ry]of GATE)b.at(x,0,z,ry,()=>{const r=2.05,O=[[-3.1,-2.5],[3.1,-2.5],[3.1,5.2],[-3.1,5.2]],H=[[r,-2.45]];for(let i=0;i<=16;i++){const a=i/16*Math.PI;H.push([Math.cos(a)*r,1.95+Math.sin(a)*r])}H.push([-r,-2.45]);b.slab(O,.42,.9,DRESS,'lmDress',[H.reverse()]).box(0,5.2,.1,6.6,.25,.95,DRESS,'lmDress');for(let i=0;i<=12;i++){const a=i/12*Math.PI;b.at(Math.cos(a)*(r+.3),1.95+Math.sin(a)*(r+.3),.44,0,()=>b.box(0,-.22,0,.5,.44,.14,i%2?WALL:DRESS,'lmDress'),1,0,a)}
   for(const k of[-1,1])b.box(k*2.5,2.4,.75,.06,.06,.7,DARK,'matte').box(k*2.5,1.75,1.05,.3,.5,.3,'#ffcf87','glow').cone(k*2.5,2.25,1.05,.28,.25,DARK,'matte',4);
   const sh=(x,A,B)=>b.at(x,6.1,.2,0,()=>b.slab([[-.55,.1],[0,-.45],[.55,.1],[.55,1.1],[-.55,1.1]],.14,.2,A,'matte'));sh(-.8,'#c8201c');b.box(-.8,6.2,.36,.22,.85,.05,'#f4f1e8').box(-.8,6.52,.36,.8,.22,.05,'#f4f1e8');sh(.8,'#f2efe6');b.face([[.25,7.2,.36],[.8,5.65,.36],[1.35,6.2,.36],[1.35,7.2,.36]].slice(0,0).concat([[.25,6.2,.36],[1.35,7.2,.36],[.25,7.2,.36]]),'#f2efe6','matte').face([[.27,6.2,.37],[.8,5.67,.37],[1.33,6.2,.37],[1.33,7.18,.37]],'#1f5fae','matte')});
 // ---- the new wing
 const N=tris(WING),NW=N.filter(t=>Math.abs(t.n[1])<.06),NP=planes(NW);b.face(N.flatMap(t=>t.p),CONC,'lmConc');
 const hole=(k,y)=>{const c=k?28:20,h=9.5-4*Math.max(0,y)/8.5;return[c-h,c+h]},on=(k,x)=>k?[x,-38.8-(x-8)*14.2/30]:[x,-20.5-(x+1)*12.2/40.6];
 {const p=(k,s,y)=>{const x=hole(k,y)[s],q=on(k,x);return[q[0],y,q[1]]},A=[[0,0,-5],[0,0,0],[0,0,8.5],[0,1,8.5],[0,1,0],[0,1,-5]].map(([,s,y])=>[p(0,s,y),p(1,s,y)]);for(let i=0;i<5;i++)b.face([A[i][0],A[i][1],A[i+1][1],A[i+1][0]],i===2?'#968c7a':CONC,'lmConc').face([A[i][0],A[i+1][0],A[i+1][1],A[i][1]],i===2?'#968c7a':CONC,'lmConc');
  for(let i=0;i<4;i++)for(const s of[.35,.65]){const t=(i+.5)/4,x0=hole(0,8.5),x1=hole(1,8.5),a=on(0,x0[0]+(x0[1]-x0[0])*s),c=on(1,x1[0]+(x1[1]-x1[0])*s);b.cyl(a[0]+(c[0]-a[0])*t,8.4,a[1]+(c[1]-a[1])*t,.28,.28,.08,'#ffe2b5','glow',14)}}
 for(const c of NP){if(c.a<150)continue;const L=c.u1-c.u0,cx=c.u0+L*(.3+.4*R()),r=.52;for(let j=0;j<6;j++)for(let i=0;i<Math.floor(L/2.3);i++){const y=2.6+j*2.5,u=c.u0+1.6+i*2.3+(j%2)*1.15,q=c.at(u,y),e=Math.hypot((u-cx)/(L*.33),(y-9)/6.5);if(e>1||R()<.3+.35*e||!inside(c,u,y-r,2*r,2*r,.6)||y<gr(q[0],q[2])+1.6)continue;if(c.n[2]>.9||c.n[2]<-.85&&c.n[0]<0){const h=hole(c.n[2]<0?1:0,y-1);if(y<10.2&&q[0]>h[0]-1.2&&q[0]<h[1]+1.2)continue}if(T.some(t=>t.n[1]<.1&&t.p.some(p=>Math.hypot(p[0]-q[0],p[2]-q[2])<1.5)))continue;
   put(c,u,y,()=>b.geo(new kit.THREE.CircleGeometry(r,20),'#2c3a42','glass',new kit.THREE.Matrix4().makeTranslation(0,0,.03)).geo(new kit.THREE.RingGeometry(r,r+.13,20),'#5d574c','matte',new kit.THREE.Matrix4().makeTranslation(0,0,.04)))}}
 // the museum's name, beside the gate and on the new wing towards the park
 {const c=P.filter(c=>c.a>300&&c.n[0]>.9&&c.n[2]>.3&&Math.abs(c.n[0]*SIGN[0]+c.n[2]*SIGN[1]-c.d)<1.5)[0];if(c)put(c,SIGN[0]*c.U[0]+SIGN[1]*c.U[1],4.85,()=>b.text('Landesmuseum Zürich',0,0,0,{size:.5,color:'#2b2a27'}),.09)}
 {const q=on(1,13);b.at(q[0]-.03,3.2,q[1]-.06,Math.atan2(-.43,-.9),()=>b.text('Landesmuseum',0,0,0,{size:.6,color:'#2e2b26'}))}
 const keys=Object.keys(b.p),G=b.build(),std=o=>new kit.THREE.MeshStandardMaterial({vertexColors:true,...o});
 const mats={
  lmWall:kit.patch(std({roughness:.94}),{color:`if(abs(wn.y)<.5){vec2 q=vec2(dot(wp.xz,vec2(wn.z,-wn.x)),wp.y)/vec2(.62,.33);float r=floor(q.y);q.x+=h31(vec3(r,3.,7.))*3.;q.x*=.75+.5*h31(vec3(r,9.,2.));vec2 f=abs(fract(q)-.5);float far=clamp(1.-length(wp-cameraPosition)/75.,0.,1.);float k=h31(vec3(floor(q),5.));diffuseColor.rgb*=.86+.24*k;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.05,1.,.9),step(.72,k));diffuseColor.rgb*=1.-.3*far*max(smoothstep(.43,.5,f.y),smoothstep(.46,.5,f.x));}diffuseColor.rgb*=.86+.2*n3(wp*vec3(.35,.16,.35))+.1*n3(wp*5.);`,emit:NIGHT('.75','9.')}),
  lmDress:kit.patch(std({roughness:.92}),{color:'diffuseColor.rgb*=.84+.2*n3(wp*vec3(.9,1.7,.9))+.08*n3(wp*7.);',emit:NIGHT('.75','9.')}),
  lmTile:kit.patch(std({roughness:.42,side:2}),{color:`{float u=dot(wp.xz,normalize(vec2(wn.z,-wn.x)+1e-4)),v=wp.y;float r=floor(v*5.);vec2 c=vec2(floor(u*5.+mod(r,2.)*.5),r);float a=abs(fract(u/2.4)-.5)*2.,d=abs(fract(v/3.2)-.5)*2.;float z=abs(a+d-1.);vec3 g=vec3(.055,.13,.075),o=vec3(.55,.33,.07),br=vec3(.2,.055,.03);vec3 q=a+d<1.?g:br;q=mix(q,o,step(z,.2));diffuseColor.rgb=q*(.7+.6*h31(vec3(c,2.)));float far=clamp(1.-length(wp-cameraPosition)/90.,0.,1.);diffuseColor.rgb*=1.-.35*far*smoothstep(.8,1.,fract(v*5.));}`,emit:'totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.75,.5)*uNight*.22;'}),
  lmConc:kit.patch(std({roughness:.9}),{color:`{float X=wp.x-${X}.,Y=wp.y-${g0.toFixed(2)};if(abs(wn.y)<.03&&Y<8.46&&(wn.z>.9||(wn.z<-.85&&wn.x<-.3))){float c=wn.z>0.?20.:28.;if(abs(X-c)<9.45-4.*max(0.,Y)/8.5)discard;}float s=n3(wp*14.),m=n3(wp*31.);diffuseColor.rgb*=.8+.2*n3(wp*vec3(.25,.6,.25))+.14*n3(wp*3.);float nr=clamp(1.-length(wp-cameraPosition)/45.,0.,1.);diffuseColor.rgb*=1.+nr*(.3*smoothstep(.62,.8,s)-.28*smoothstep(.66,.85,m));diffuseColor.rgb*=1.-.13*smoothstep(.985,1.,fract(Y/2.5))*step(abs(wn.y),.5);}`,emit:NIGHT('.4','6.')})};
 keys.forEach((k,i)=>{if(mats[k])G.children[i].material=mats[k]});G.userData.count=count;return G}};
