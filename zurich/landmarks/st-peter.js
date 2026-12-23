// St. Peter, Zürich. Local axes follow the church: +x east along the nave, +z south, y 0 = St. Peterhofstatt.
// Outline, eaves, ridge, dormers, tower and gable heights come from the official 3D model.
const ROT=.2076,CA=Math.cos(ROT),SA=Math.sin(ROT),X0=239,Z0=220,PI=Math.PI;
const PL='#e6e1d3',PT='#dedacd',S='#aaa695',S2='#8f8c7e',TILE='#80594a',SH='#6e5648',OAK='#5a3d27',GOLD='#eebb45',DARK='#23282a',GL='#3d4a50';
const world=(x,z)=>[X0+x*CA+z*SA,Z0-x*SA+z*CA],[LX,LZ]=[13.8,-28.1],[lwx,lwz]=world(LX,LZ);
export default{id:'st-peter',name:'St. Peter',x:X0,z:Z0,y:13.75,rot:ROT,radius:1800,hide:[{id:'4CECFDE3'},{id:'9A1A9DBA'}],clear:[{x:lwx,z:lwz,r:3.4}],
async build(ctx,kit){const{THREE}=kit,b=new kit.Builder();
 const base=13.75,gy=(x,z)=>{const[a,c]=world(x,z),h=ctx.world.terrain(a,c)-base;return Number.isFinite(h)&&Math.abs(h)<12?h:0};
 // outline of an opening, y = sill, grown by g
 const out=(x,y,w,h,k,g=0)=>{const W=w/2+g,p=[[x-W,y-g],[x+W,y-g]];if(k==='o'){const q=[];for(let i=0;i<20;i++){const a=i/10*PI;q.push([x+Math.cos(a)*W,y+h/2+Math.sin(a)*(h/2+g)])}return q}
  const rise=k==='r'?w/2:k==='s'?w*.16:0;if(!rise)p.push([x+W,y+h+g],[x-W,y+h+g]);else for(let i=0;i<=12;i++){const a=i/12*PI;p.push([x+Math.cos(a)*W,y+h-rise+Math.sin(a)*(rise+g)])}return p};
 // wall facing +z with openings cut through it: [x,y,w,h,kind,type]
 const wall=(poly,ops,col=PL,d=.5)=>{b.slab(poly,0,d,col,'matte',ops.map(o=>out(...o.slice(0,5))));for(const[x,y,w,h,k,t='win']of ops){
   b.slab(out(x,y,w,h,k,t==='slit'?.12:.2),.07,.16,S,'stone',[out(x,y,w,h,k)]);
   if(t==='door'){b.slab(out(x,y,w,h,k,.03),-.28,.08,OAK,'wood');for(const s of[-1,1])for(const[q,H]of[[.12,.3],[.5,.38]])b.box(x+s*w*.25,y+h*q,-.27,w*.34,h*H*.92,.07,'#6d4b30','wood');b.box(x,y,-.25,.05,h*.93,.07,'#3f2a1a').sphere(x+.14,y+1.05,-.2,.05,GOLD,'gold',8);continue}
   if(t==='bell'){b.slab(out(x,y,w,h,k,.03),-.46,.04,DARK);for(let q=y+.15;q<y+h-.25;q+=.36){const over=Math.max(0,q-(y+h-w/2)),ww=2*Math.sqrt(Math.max(.02,w*w/4-over*over));b.at(x,q,-.26,0,()=>b.box(0,0,0,ww,.05,.34,'#7b6a57','wood'),1,.6)}continue}
   b.slab(out(x,y,w,h,k,.03),-.26,.05,GL,'glass');if(t==='slit')continue;
   if(k==='o'){b.box(x,y,-.2,.06,h,.06,'#efece2').box(x,y+h/2,-.2,w,.06,.06,'#efece2');continue}
   for(const s of[-1,0,1])b.box(x+s*w/4,y,-.2,s?.04:.08,h-(k==='r'?s?w*.07:0:.05),.06,'#efece2');const top=h-(k==='r'?w/2:.3);for(let q=.62;q<=top+.05;q+=.62)b.box(x,y+q,-.2,w,.04,.05,'#efece2');
   b.box(x,y-.32,.06,w+.6,.16,.34,S,'stone')}};
 const rect=(x0,x1,y0,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
 const quoins=(x,y0,y1,s,p=.05)=>{let i=0;for(let y=y0;y<y1-.3;y+=.62,i++){const L=i%2?.95:.55;b.box(x-s*(L/2-p),y,p-.2,L,.58,.4,i%3?S:'#a09c8a','stone')}};

 // ---- nave: baroque preaching hall of 1705/06
 const BAY=[-15.3,-8.9,-2.5,3.9,10.3],E1=14.9,W1=-19.2,CX=(E1+W1)/2;
 for(const side of[-1,1]){const f=x=>side>0?x-CX:CX-x,L=(E1-W1)/2;
  b.at(CX,0,side*10.35,side>0?0:PI,()=>{const ops=[];BAY.forEach((x,i)=>{if(i!==1)ops.push([f(x),6.1,1.9,4,'r']);if(i===0||i===3)ops.push([f(x),1.5,1.9,2.9,'s'])});
   if(side>0)ops.push([f(10.3),0,1.7,3.1,'s','door']);
   ops.push([f(-15.3),-2.6,1.3,1.1,'s','slit']);wall(rect(-L,L,-11,11),ops);
   for(const x of[-18.75,-12.1,-5.7,.7,7.1,14.45]){b.box(f(x),-11,.06,.72,21,.24,S,'stone').box(f(x),9.7,.1,.95,.35,.36,S,'stone').box(f(x),-.3,.1,.95,.9,.36,S2,'stone')}
   b.box(0,-11,.05,2*L+.1,11.2,.14,S2,'stone').box(0,10.12,.12,2*L+.2,.3,.44,S,'stone').box(0,10.42,.24,2*L+.5,.18,.75,'#c9c4b3','stone');
   b.tube([[-L-.4,10.42,.72],[L+.4,10.42,.72]],.085,'#7d5a42','copper',8);for(const x of[-18.1,.2])b.tube([[f(x),10.4,.7],[f(x),9.9,.3],[f(x),-.4,.3]],.055,'#7d5a42','copper',7);
   // Lavater's grave slab beside the door
   if(side<0){const x=f(1.92);b.box(x,.35,.12,1.2,2.2,.16,'#77776f','stone').box(x,.42,.17,1.05,2.05,.12,'#c7c2b4','stone').box(x,2.55,.15,1.36,.16,.34,'#77776f','stone').box(x,.18,.15,1.36,.17,.34,'#77776f','stone').text('JOHANN\nCASPAR\nLAVATER\n1741 – 1801',x,1.5,.27,{size:.135,color:'#2b2822',bg:'#c7c2b4',pad:.1,font:'Georgia,serif',weight:600})}})}
 // gable ends with the half hip
 const end=(L)=>[[-L,-11],[L,-11],[L,10.9],[4.7,15.45],[-4.7,15.45],[-L,10.9]];
 b.at(W1,0,0,-PI/2,()=>{wall(end(10.3),[[-6.3,6.1,1.9,4,'r'],[0,6.1,1.9,4,'r'],[6.3,6.1,1.9,4,'r'],[-6.3,1.5,1.9,2.9,'s'],[0,1.5,1.9,2.9,'s'],[6.3,1.5,1.9,2.9,'s'],[-6.3,-3,1.3,1.1,'s','slit'],[0,-3,1.3,1.1,'s','slit'],[6.3,-3,1.3,1.1,'s','slit'],[-2.2,12.1,1.1,1.7,'r'],[2.2,12.1,1.1,1.7,'r']]);
  for(const x of[-9.95,-3.15,3.15,9.95])b.box(x,-11,.06,.72,21.1,.24,S,'stone').box(x,9.7,.1,.95,.35,.36,S,'stone');b.box(0,-11,.05,20.8,11.2,.14,S2,'stone').box(0,10.35,.12,20.9,.35,.5,S,'stone')});
 b.at(E1,0,0,PI/2,()=>b.slab([[-10.3,-11],[10.3,-11],[10.3,10.9],[0,19.2],[-10.3,10.9]],0,.4,PL,'matte'));
 {const w=W1-.55,e=E1+.35,y=z=>19.4-z*.815,z1=11.05;for(const s of[-1,1]){const P=[[w,y(z1),s*z1],[e,y(z1),s*z1],[e,19.4,0],[-13.1,19.4,0],[w,y(4.8),s*4.8]];for(let i=1;i<4;i++){const t=[P[0],P[i],P[i+1]];b.face(s>0?t:[t[0],t[2],t[1]],TILE,'tile');b.face((s>0?[t[0],t[2],t[1]]:t).map(p=>[p[0],p[1]-.16,p[2]]),'#5b4636')}
   b.tube([[-13.1,19.45,0],[w,y(4.8)+.04,s*4.8]],.13,'#7c4836','matte',6);b.tube([[w,y(4.8)-.08,s*4.8],[w,y(z1)-.08,s*z1]],.1,'#6a5140','wood',5);
   for(const x of[-9.4,-1.65,7.25]){const f=5.6,yb=y(f)-.15,yt=15.75;b.box(x,yb,s*(f-.5),1.9,yt-yb,1,'#7a5140','wood');b.at(x,yb+.22,s*f,s>0?0:PI,()=>b.box(0,0,.02,1.35,.62,.06,GL,'glass').box(0,0,.05,.06,.62,.08,PL).box(0,-.06,.05,1.5,.07,.12,PL));const q=[[x-1.15,yt-.08,s*(f+.3)],[x+1.15,yt-.08,s*(f+.3)],[x+1.15,17.62,s*2.2],[x-1.15,17.62,s*2.2]];b.face(s>0?q:q.reverse(),TILE,'tile');b.box(x,yt-.2,s*(f+.24),2.3,.1,.1,'#6a5140','wood')}}
  b.face([[w,y(4.8),-4.8],[w,y(4.8),4.8],[-13.1,19.4,0]],TILE,'tile').box(w+.15,y(4.8)-.24,0,.4,.16,9.6,'#6a5140','wood').tube([[-13.1,19.47,0],[e,19.47,0]],.15,'#7c4836','matte',6);b.lathe(-13.1,19.4,0,[[.2,0],[.09,.3],[.22,.6],[.05,.85],[.02,1.5]],GOLD,'gold',10)}

 // ---- side buildings. c = centre x, w, zf = front z (outwards), eave, ridge
 const annex=(side,x0,x1,zf,eave,ridge,ops)=>{const c=(x0+x1)/2,w=x1-x0,d=zf-10.2;b.at(c,0,side*zf,side>0?0:PI,()=>{wall([[-w/2,-9],[w/2,-9],[w/2,eave],[0,ridge-.1],[-w/2,eave]],ops,PL,.35);b.box(0,-9,.04,w+.1,9.3,.14,S2,'stone');for(const s of[-1,1]){b.box(s*(w/2-.17),-9,-d/2,.34,eave+9,d-.02,PL);quoins(s*w/2,.35,eave-.3,s)}
   b.at(0,eave,-d/2,PI/2,()=>b.gable(0,0,0,d,ridge-eave,w,TILE,'tile',.3))})};
 annex(-1,-12,-5.15,14.4,7.75,10.1,[[0,3.9,1.5,2.7,'r'],[-2,.9,1,1.8,'s'],[2,.9,1,1.8,'s']]);annex(1,-12.6,-5.2,14.35,7.9,10.4,[[0,3.9,1.5,2.7,'r'],[-2,.9,1,1.8,'s'],[2,.9,1,1.8,'s']]);
 // three porches with sandstone portals
 const porch=(side,x0,x1,zf)=>{const c=(x0+x1)/2,w=x1-x0,d=zf-10.2,g=Math.max(-1,Math.min(.3,gy(c,side*(zf+.8))));b.at(c,0,side*zf,side>0?0:PI,()=>{wall(rect(-w/2,w/2,-9,4.45),[[0,.12,1.9,3.05,'s','door']],PL,.35);for(const s of[-1,1])b.box(s*(w/2-.17),-9,-d/2,.34,13.45,d-.02,PL);b.box(0,-9,-.02,w+.08,8.98,.2,S2,'stone');
   for(const s of[-1,1])b.box(s*1.42,.02,.16,.44,3.35,.3,S,'stone').box(s*1.42,.02,.2,.58,.42,.42,S2,'stone').box(s*1.42,3.2,.2,.56,.2,.42,S,'stone');
   b.box(0,3.42,.2,3.6,.34,.42,S,'stone').box(0,3.76,.26,3.9,.14,.6,'#c9c4b3','stone').slab([[-1.9,3.9],[1.9,3.9],[0,4.85]],.42,.4,S,'stone').slab([[-1.35,3.98],[1.35,3.98],[0,4.66]],.46,.05,'#c9c4b3','stone');
   b.box(0,-1.2,.75,2.9,1.22,1.5,S,'stone').box(0,-1.2,1.05,3.5,Math.max(.1,1.2+g*.5-.02),1.7,'#b3ad9c','stone');
   b.at(0,4.45,-d/2,0,()=>{const a=w/2+.25,e=d/2+.25;b.box(0,0,0,w+.3,.14,d+.3,S,'stone').face([[-a,.12,e],[a,.12,e],[a-.6,1.35,-d/2],[-a+.6,1.35,-d/2]],TILE,'tile').face([[a,.12,e],[a,.12,-d/2],[a-.6,1.35,-d/2]],TILE,'tile').face([[-a,.12,-d/2],[-a,.12,e],[-a+.6,1.35,-d/2]],TILE,'tile')});
   for(const s of[-1,1])b.tube([[s*(w/2-.25),3.3,0],[s*(w/2-.25),3.3,.45]],.03,'#2d3234','metal',5).cyl(s*(w/2-.25),2.75,.45,.09,.15,.42,'#ffd9a0','glow',6).cone(s*(w/2-.25),3.17,.45,.2,.2,'#2d3234','metal',6)})};
 porch(-1,-5.05,-.9,14.5);porch(-1,9,13.3,14);porch(1,-5.1,-.7,14.5);

 // ---- tower, 10.5 m square; the four gables carry the helm
 const TX=19.05,TZ=.95,H=5.25,EA=35.7,PK=39.15,CY=33.1;
 b.at(TX,0,TZ,()=>{for(let i=0;i<4;i++)b.at(0,0,0,i*PI/2,()=>b.at(0,0,H,()=>{ // 0 south, 1 east, 2 north, 3 west
   const ops=[[-1.25,20.2,1.55,5.6,'r','bell'],[1.25,20.2,1.55,5.6,'r','bell'],[0,14.2,.7,1.9,'r','slit']];if(i<2)ops.push([0,7.6,.7,1.9,'r','slit'],[0,1.6,.7,1.7,'r','slit']);if(i===2)ops.push([-2.6,8.6,.6,1.7,'r','slit']);
   wall([[-H,-10],[H,-10],[H,EA],[0,PK],[-H,EA]],ops,PT,.6);
   b.cyl(0,20.2,.02,.13,.13,4.7,S,'stone',8);for(const s of[-1,1])quoins(s*H,.8,EA-.6,s,.06);
   b.box(0,-10,.05,2*H+.3,10.6,.2,S2,'stone').box(0,.6,.03,2*H+.2,.18,.2,S,'stone');for(const y of[11.6,18.7,27.55])b.box(0,y,.1,2*H+.4,.3,.36,S,'stone').box(0,y-.14,.05,2*H+.2,.14,.24,S2,'stone');
   for(const s of[-1,1])b.at(s*H/2,(EA+PK)/2,.1,0,()=>b.box(0,-.1,0,Math.hypot(H,PK-EA)+.1,.3,.42,S,'stone'),1,0,-s*Math.atan2(PK-EA,H));
   b.lathe(0,PK+.3,.62,[[.26,0],[.14,.35],[.1,.75],[.24,1],[.24,1.2],[.02,1.65]],S,'stone',10);
   b.torus(0,CY,.12,4.36,.13,GOLD,'gold',72);
   b.at(0,CY,0,0,()=>b.cyl(0,.0,0,4.4,4.4,.1,'#1a2748','paint',64),1,PI/2)}));
  // helm: larch shingles, eight faces between corners and gable tops
  const o=H+.42,ya=58.6,A=[0,ya,0];for(let i=0;i<4;i++)b.at(0,0,0,i*PI/2,()=>{const ce=EA-.12,m=[0,PK+.18,o],n=5;for(const s of[-1,1]){const c=[s*o,ce,o];for(let k=0;k<n;k++){const u=k/n,v=(k+1)/n,L=(p,t)=>[0,1,2].map(j=>p[j]+(A[j]-p[j])*t),q=[L(c,u),L(m,u),L(m,v),L(c,v)];if(s>0)q.reverse();k<n-1?b.face(q,k%2?SH:'#6a5346','tile'):b.face(s>0?[L(m,u),L(c,u),A]:[L(c,u),L(m,u),A],SH,'tile')}
    const t=[c,m,[0,ce,0]].map(p=>[p[0],p[1]-.1,p[2]]);b.face(s>0?t:[t[1],t[0],t[2]],'#3f342c','wood');b.tube([[c[0],c[1]+.03,c[2]],[0,ya,0]],.09,'#5b493d','wood',5)}});
  b.lathe(0,ya-.7,0,[[.32,0],[.2,.7],[.12,1.1],[.13,1.4]],'#6b8f7c','copper',10).sphere(0,ya+1.05,0,.42,GOLD,'gold',16).cyl(0,ya+1.3,0,.05,.03,2.6,'#3a3a36','metal',6).box(0,ya+2.6,0,1.1,.07,.07,GOLD,'gold');
  b.at(0,ya+3.3,0,.7,()=>b.slab([[-.75,0],[.35,.02],[.62,.3],[.5,.62],[.36,.5],[.2,.2],[-.3,.22],[-.7,.75],[-1,.6]],.03,.06,GOLD,'gold'))});
 // stair annex on the tower's north side, with the door to the tower
 b.at(17.95,0,-6.25,PI,()=>{wall(rect(-2.45,2.45,-9,14.4),[[0,.15,1.3,2.5,'r','door'],[0,5.2,.6,1.5,'r','slit'],[0,9.6,.6,1.5,'r','slit']],PT,.4);b.box(0,-9,.04,5,9.1,.14,S2,'stone').box(0,-.6,.6,1.9,.72,1.1,S,'stone');for(const s of[-1,1]){b.at(s*2.45,0,0,s*PI/2,()=>b.slab(s>0?[[0,-9],[2.1,-9],[2.1,16.1],[0,14.4]]:[[-2.1,-9],[0,-9],[0,14.4],[-2.1,16.1]],0,.3,PT,'matte'));quoins(s*2.45,.4,14,s)}
  b.face([[-2.75,14.3,.35],[2.75,14.3,.35],[2.75,16.35,-2.1],[-2.75,16.35,-2.1]],TILE,'tile').box(0,14.12,.22,5.4,.16,.3,S,'stone')});

 // ---- St. Peterhofstatt: the old lime with its round bench
 const g=gy(LX,LZ);
 b.at(LX,g+.1,LZ,()=>{b.ring(20,2.05,()=>b.box(0,-.4,0,.62,.52,.22,'#a5a294','stone'));b.cyl(0,-.4,0,1.98,1.98,.46,'#5c4c3b','matte',24);
  b.ring(10,1.42,()=>{for(let k=0;k<4;k++)b.box(0,.5,-.2+k*.13,.8+k*.085,.05,.1,'#8a6240','wood');b.box(0,.04,-.12,.07,.46,.07,'#2f3436','metal').box(0,.04,.18,.07,.46,.07,'#2f3436','metal')});});

 // ---- the clock: one dial texture on four faces, and two sets of hands that keep the player's time
 const O=b.build();
 // after dark: floodlights wash the walls from below, warm lamps behind whole windows
 {const mats=kit.MAT,wash=(q)=>`totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.8,.55)*uNight*${q}*mix(.3,1.,smoothstep(22.,40.,wp.y))*(.35+.65*smoothstep(-.1,.0,.3-abs(wn.y)));`,own={
   matte:kit.patch(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.88}),{color:'diffuseColor.rgb*=.93+.1*n3(wp*2.3);',emit:wash('.3')}),
   stone:kit.patch(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.92}),{color:'diffuseColor.rgb*=.84+.2*n3(wp*vec3(.9,1.7,.9))+.08*n3(wp*7.);',emit:wash('.3')}),
   tile:kit.patch(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85}),{color:'{float r=wp.y*7.;float far=clamp(1.-length(wp-cameraPosition)/90.,0.,1.);diffuseColor.rgb*=.86+.22*h31(vec3(floor(r),floor((wp.x+wp.z)*4.+step(1.,mod(r,2.))*.5),1.));diffuseColor.rgb*=1.-.35*far*smoothstep(.8,1.,fract(r));}',emit:'totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.8,.55)*uNight*.16*smoothstep(36.,44.,wp.y);'}),
   glass:kit.patch(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.06,metalness:.55}),{emit:'totalEmissiveRadiance+=vec3(1.,.6,.24)*uNight*(.62+.3*n3(wp*.8))*(1.-step(27.,wp.y));'})};
  let n=0;O.traverse(m=>{if(m.isMesh)for(const q in own)if(m.material===mats[q]){m.material=own[q];n++}});if(!n)console.warn('st-peter: night materials not applied')}
 if(ctx.registry?.has('tree')){const t=await ctx.registry.object('tree',10);t.position.set(LX,g-.05,LZ);t.scale.setScalar(1.3);O.add(t)}
 const c=document.createElement('canvas'),Q=1024;c.width=c.height=Q;const x=c.getContext('2d');x.translate(Q/2,Q/2);const k=Q/2/4.3,disc=(r,f)=>{x.fillStyle=f;x.beginPath();x.arc(0,0,r*k,0,7);x.fill()},line=(r,w)=>{x.strokeStyle=GOLD;x.lineWidth=w*k;x.beginPath();x.arc(0,0,r*k,0,7);x.stroke()};
 x.fillStyle='#1b2a55';x.fillRect(-Q,-Q,2*Q,2*Q);disc(4.3,'#1b2a55');disc(2.72,'#20326a');line(4.2,.07);line(3.78,.05);line(2.72,.07);x.fillStyle=GOLD;x.textAlign='center';x.textBaseline='middle';
 const NUM=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'];for(let i=0;i<60;i++){x.save();x.rotate(i*PI/30);const five=i%5===0;if(five){x.beginPath();x.moveTo(0,-4.16*k);x.lineTo(.13*k,-3.98*k);x.lineTo(0,-3.8*k);x.lineTo(-.13*k,-3.98*k);x.fill();x.save();x.translate(0,-3.24*k);x.scale(NUM[i/5].length>3?.78:.95,1);x.font=`700 ${1.12*k}px Georgia,"Times New Roman",serif`;x.fillText(NUM[i/5],0,.04*k);x.restore()}else x.fillRect(-.03*k,-4.12*k,.06*k,.28*k);x.restore()}
 for(let i=0;i<24;i++){x.save();x.rotate(i*PI/12);x.beginPath();x.moveTo(-.1*k,-.45*k);x.lineTo(0,-(i%2?.75:1.0)*k);x.lineTo(.1*k,-.45*k);x.fill();x.restore()}disc(.5,GOLD);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=16;
 const lit='totalEmissiveRadiance+=diffuseColor.rgb*uNight*.55;',dm=kit.patch(new THREE.MeshStandardMaterial({map:t,roughness:.55}),{emit:lit}),hm=kit.patch(new THREE.MeshStandardMaterial({color:'#f6c650',metalness:.35,roughness:.35}),{emit:lit});
 const inst=(geo,mat,z)=>{const m=new THREE.InstancedMesh(geo,mat,4);m.userData.z=z;m.frustumCulled=false;O.add(m);return m},T=new THREE.Matrix4(),Rz=new THREE.Matrix4();
 const set=(m,a)=>{for(let i=0;i<4;i++){T.makeRotationY(i*PI/2).setPosition(TX,CY,TZ);T.multiply(Rz.makeRotationZ(a).setPosition(0,0,H+m.userData.z));m.setMatrixAt(i,T)}m.instanceMatrix.needsUpdate=true};
 const hand=pts=>new THREE.ExtrudeGeometry(new THREE.Shape([...pts,...pts.slice(1,-1).reverse().map(p=>[-p[0],p[1]])].map(p=>new THREE.Vector2(...p))),{depth:.06,bevelEnabled:false});
 // real hands: 5.73 m and 5.07 m long, counterweights included
 const face=inst(new THREE.CircleGeometry(4.3,72),dm,.13),hour=inst(hand([[0,-1.95],[.3,-1.75],[.13,-1.2],[.16,0],[.15,1.7],[.42,2.1],[.2,2.55],[0,3.12]]),hm,.24),min=inst(hand([[0,-1.65],[.24,-1.5],[.09,-1],[.12,0],[.1,2.9],[.17,3.1],[0,4.08]]),hm,.36),boss=inst(new THREE.SphereGeometry(.24,14,10),hm,.4);
 set(face,0);set(boss,0);O.userData.tick=()=>{const d=globalThis.__cfg?.clock?new Date(globalThis.__cfg.clock):new Date(),m=d.getMinutes()+d.getSeconds()/60;set(min,-m*PI/30);set(hour,-(d.getHours()%12+m/60)*PI/6)};O.userData.tick();return O}};
