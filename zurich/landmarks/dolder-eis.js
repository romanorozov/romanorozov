// Dolder Kunsteisbahn: open-air ice between its three long buildings. Skaters in winter, a dry floor in summer.
const X0=2954.2,Z0=-274.8,{PI,sin,cos,atan2,max,min,hypot}=Math,A=50,C=30,RR=17;
const ring=(k,n=9)=>{const p=[];for(const[cx,cz,a0]of[[A-RR,C-RR,0],[A-RR,-C+RR,PI/2],[-A+RR,-C+RR,PI],[-A+RR,C-RR,PI*1.5]])for(let i=0;i<=n;i++){const a=a0+i/n*PI/2;p.push([cx+sin(a)*(RR+k),cz+cos(a)*(RR+k)])}return p};
const COL=['#c8322f','#2f5d9b','#e8b230','#3d7a4d','#7a3f77','#e7e2d6','#2c3440','#e57a32'];
export default {id:'dolder-eis',name:'Kunsteisbahn Dolder',x:X0,z:Z0,rot:.354,radius:700,clear:[{x:X0,z:Z0,r:34}],
 build(ctx,kit){const{THREE}=kit,b=new kit.Builder(),floor=(col,mat)=>{const f=new kit.Builder();f.prism(ring(-.05),-.3,.42,col,mat);return f};
  b.prism(ring(3.2),-1.5,1.58,'#a9a79f','stone');
  // boards with a yellow kick strip and a red top rail
  const O=ring(.12);O.push(O[0]);for(let i=1;i<O.length;i++){const[a,c]=O[i-1],[d,e]=O[i],l=hypot(d-a,e-c);if(l<.05)continue;b.at((a+d)/2,.08,(c+e)/2,atan2(-(e-c),d-a),()=>b.box(0,0,0,l+.06,1.05,.09,'#f2f3f1','paint').box(0,.03,0,l+.06,.2,.11,'#e9c13a','paint').box(0,1.05,0,l+.06,.07,.13,'#c3272b','paint'))}
  // floodlight masts
  for(const[x,z]of[[-34,-C-1.6],[0,-C-1.6],[34,-C-1.6],[-34,C+1.6],[0,C+1.6],[34,C+1.6]])b.at(x,0,z,z>0?PI:0,()=>{b.cyl(0,0,0,.16,.09,11,'#8d9496','metal',10).box(0,10.8,.2,2.4,.1,.12,'#8d9496','metal');for(const s of[-.8,0,.8])b.at(s,10.9,.35,0,()=>b.box(0,-.2,0,.6,.42,.2,'#4a5052','metal').box(0,-.16,.11,.52,.34,.03,'#fff6e0','glow'),1,.6)});
  b.at(-A-2.9,0,0,PI/2,()=>{for(const s of[-1,1])b.box(s*2.6,0,0,.12,3.2,.12,'#4a5052','metal');b.box(0,2.5,0,5.6,.75,.1,'#1c3f94','paint').text('KUNSTEISBAHN DOLDER',0,2.87,.06,{size:.32,color:'#fff'})});
  for(const x of[-20,-7,7,20])b.at(x,.08,C+2,PI,()=>b.box(0,.42,0,3,.07,.42,'#9a7448','wood').box(-1.2,0,0,.08,.42,.36,'#55595a','metal').box(1.2,0,0,.08,.42,.36,'#55595a','metal'));
  const o=b.build(),win=floor('#e4eff4','paint'),sum=floor('#8f9a9c','stone');
  // ice: circles and lines under the surface, scratches from the skates
  const r=kit.rng('ice');for(let i=0;i<220;i++){const a=r()*6.3,x=(r()-.5)*82,z=(r()-.5)*48,l=1+r()*3.5;win.at(x,.122+i*.00002,z,a,()=>win.face([[-l,0,.012],[l,0,.012],[l,0,-.012],[-l,0,-.012]],'#ffffff','matte'))}
  for(const[x,col]of[[-18,'#3b6fb8'],[0,'#c83a3a'],[18,'#3b6fb8']])win.box(x,.112,0,.3,.016,C*2-1,col,'matte');win.at(0,.128,0,0,()=>win.torus(0,0,0,4.5,.05,'#3b6fb8','matte',40),1,PI/2);
  const Wg=win.build(),Sg=sum.build();Wg.children.forEach(m=>m.castShadow=false);
  // skaters: two poses (gliding on either foot), white where the jacket takes its colour
  const sk=k=>{const p=new kit.Builder(),s=k?1:-1,tr='#2b3140',sk='#d9a583';p.tube([[s*.09,.12,0],[s*.1,.5,-.12],[s*.08,.9,.02]],.075,tr,'matte',6).tube([[-s*.1,.32,.62],[-s*.12,.55,.24],[-s*.08,.9,.04]],.075,tr,'matte',6);p.box(s*.09,.05,-.04,.09,.12,.27,'#f0f0ee','matte').box(s*.09,.0,-.04,.015,.05,.34,'#9aa2a6','metal').at(-s*.1,.26,.7,0,()=>p.box(0,0,0,.09,.12,.27,'#f0f0ee','matte'),1,.9);
   const j=new kit.Builder();j.at(0,.86,.03,0,()=>j.lathe(0,0,0,[[.15,0],[.19,.2],[.21,.42],[.09,.56]],'#ffffff','matte',9).tube([[.19,.44,0],[.36,.24,-.08*s],[.44,.12,-.26*s]],.055,'#ffffff','matte',5).tube([[-.19,.44,0],[-.36,.24,.08*s],[-.44,.12,.26*s]],.055,'#ffffff','matte',5),1,-.28);
   p.at(0,1.5,-.17,0,()=>p.sphere(0,.06,0,.105,sk,'matte',8).dome(0,.09,0,.118,k?'#b5342e':'#2f4f7a','matte',9,1.1).sphere(0,.23,0,.04,'#f2ede0','matte',6).cyl(0,-.1,0,.1,.09,.09,k?'#e8b230':'#b5342e','matte',8));for(const h of[-.45,.45])p.sphere(h,.97,h<0?.1*s:-.42*s*.7,.05,sk,'matte',5);
   const G=new THREE.Group();for(const[q,tint]of[[j,1],[p,0]]){const g=q.geometries();for(const m in g){const I=new THREE.InstancedMesh(g[m],kit.MAT[m],26);I.frustumCulled=false;I.castShadow=true;I.userData.tint=tint;G.add(I)}}return G};
  const P=[sk(0),sk(1)],S=Array.from({length:44},(_,i)=>({r:.25+.68*Math.sqrt(r()),a:r()*6.28,v:1.8+r()*3.4,p:r()*9,s:i%7<2?.68+r()*.12:.92+r()*.14,c:COL[i%COL.length]}));
  const crowd=new THREE.Group();crowd.add(...P);o.add(Wg,Sg,crowd);o.userData.eis={Wg,Sg,P,S,crowd,M:new THREE.Matrix4(),q:new THREE.Quaternion(),e:new THREE.Euler(0,0,0,'YXZ'),v:new THREE.Vector3(),k:new THREE.Vector3(),c:new THREE.Color()};this.update(0,ctx,o);return o},
 update(dt,ctx,o){const u=o.userData.eis;if(!u)return;const w=ctx.time.season==='winter',h=ctx.time.hour;u.Wg.visible=w;u.Sg.visible=!w;const go=w&&h>=9&&h<22;u.crowd.visible=go;if(!go||hypot(ctx.focus.x-X0,ctx.focus.z-Z0)>420)return;
  const n=[0,0];for(const s of u.S){const L=s.r*70;s.a+=dt*s.v/L*2;const px=cos(s.a),pz=-sin(s.a),k=s.p+ctx.time.elapsed*2.2,sway=sin(k)*.22,R=s.r+sway/40,x=px*(A-2)*R,z=pz*(C-2)*R,dx=-sin(s.a)*A,dz=-cos(s.a)*C,left=sin(k)>0?0:1;
   u.e.set(0,atan2(-dx,-dz)+sin(k)*.22,.12+sin(k)*.08);u.q.setFromEuler(u.e);u.M.compose(u.v.set(x,.13,z),u.q,u.k.setScalar(s.s));const i=n[left]++;if(i>=26)continue;for(const m of u.P[left].children){m.setMatrixAt(i,u.M);if(m.userData.tint)m.setColorAt(i,u.c.set(s.c))}}
  u.P.forEach((G,j)=>{for(const m of G.children){m.count=min(26,n[j]);m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}})}};
