// Quaibrücke: the bridge of 1884 where the lake becomes the Limmat. Shallow iron arches on granite piers, cast railings, three-armed candelabra, canton flags.
// Built in the bridge's own frame: u runs from Bürkliplatz (-) to Bellevue (+), v towards the lake. Heights are metres above the lake.
const RY=.265,U0=-47,U1=75.2,IRON='#5c6b68',IRON2='#72827e',CAST='#3d4a48',GR='#aaa598',GR2='#918c80';
// Height of the engine's pavement at both ends: [Bürkliplatz, Bellevue]; HUMP = rise in the middle. Change here if the deck changes.
const N=[3.57,3.37],S=[3.71,3.68],HUMP=0,ROAD=[3.56,2.74];
const lev=(p,u)=>{const t=(u-U0)/(U1-U0);return p[0]+(p[1]-p[0])*t+HUMP*4*t*(1-t)};
const SPAN=(U1-U0)/5,PIERS=[1,2,3,4].map(i=>U0+i*SPAN);
const T=256,FLAGS=[
 g=>{r(g,'#1f6fb5');g.fillStyle='#f5f5f1';g.beginPath();g.moveTo(0,0);g.lineTo(T,0);g.lineTo(T,T);g.fill()},   // Zürich
 g=>{r(g,'#d8232a');g.save();g.rotate(Math.PI/4);const m=T*.707;g.fillStyle='#f7c51e';g.fillRect(-20,-46,T*1.5,92);g.translate(m,0);bear(g);g.restore()},   // Bern
 g=>{r(g,'#f5f5f1');g.fillStyle='#1f6fb5';g.fillRect(0,0,T/2,T)},   // Luzern
 g=>{r(g,'#f8cf1c');bull(g)},   // Uri
 g=>{r(g,'#d8232a');g.fillStyle='#fff';g.fillRect(49,20,16,74);g.fillRect(20,49,74,16)},   // Schwyz
 g=>{r(g,'#f5f5f1');g.fillStyle='#1f6fb5';g.fillRect(0,T/3,T,T/3)},   // Zug
 g=>{r(g,'#f5f5f1');g.fillStyle='#16181a';g.fillRect(0,0,T,T/2)},   // Freiburg
 g=>{r(g,'#f5f5f1');g.fillStyle='#d8232a';g.fillRect(0,0,T,T/2)},   // Solothurn
 g=>{r(g,'#d8232a');g.fillStyle='#fff';g.fillRect(104,49,48,158);g.fillRect(49,104,158,48)}];   // Schweiz
const r=(g,c)=>{g.fillStyle=c;g.fillRect(0,0,T,T)};
const poly=(g,c,p)=>{g.fillStyle=c;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
// the bear walks up the bend towards the pole
function bear(g){const K='#17181a';g.fillStyle=K;g.beginPath();g.ellipse(6,-6,62,22,0,0,7);g.ellipse(-56,-16,24,17,-.25,0,7);g.fill();poly(g,K,[[-70,-26],[-100,-12],[-98,-4],[-60,2]]);
 for(const[x,y]of[[-48,-34],[-38,-32]]){g.beginPath();g.arc(x,y,6,0,7);g.fill()}for(const[x,k]of[[-46,-14],[-22,6],[30,-8],[56,8]])poly(g,K,[[x-10,4],[x+11,4],[x+8+k,38],[x-14+k,38]]);
 poly(g,'#d8232a',[[-98,-5],[-112,1],[-96,1]])}
function bull(g){const K='#17181a';g.lineCap='round';for(const s of[-1,1]){g.strokeStyle=K;g.lineWidth=17;g.beginPath();g.moveTo(128+s*34,84);g.bezierCurveTo(128+s*96,92,128+s*100,50,128+s*74,22);g.stroke();poly(g,K,[[128+s*42,96],[128+s*92,104],[128+s*78,126],[128+s*42,120]])}
 poly(g,'#d8232a',[[116,206],[140,206],[137,236],[128,243],[119,236]]);poly(g,K,[[82,78],[106,68],[150,68],[174,78],[172,124],[156,164],[160,192],[146,212],[110,212],[96,192],[100,164],[84,124]]);
 for(const s of[-1,1]){g.fillStyle='#fff';g.beginPath();g.ellipse(128+s*27,112,9,6,s*.3,0,7);g.fill();g.fillStyle=K;g.beginPath();g.arc(128+s*26,112,3.5,0,7);g.fill()}
 g.strokeStyle='#d8232a';g.lineWidth=8;g.beginPath();g.arc(128,206,20,0,7);g.stroke()}

export default{id:'quaibruecke',name:'Quaibrücke',x:418,y:0,z:696,radius:900,
build(ctx,kit){const{THREE,patch}=kit,b=new kit.Builder(),G=new THREE.Group();
 const sides=[{p:N,v:-21,s:-1},{p:S,v:6.98,s:1}];
 const ring=(x,y,R,t)=>b.geo(new THREE.TorusGeometry(R,t,3,12),CAST,'paint',b._t(x,y,0));
 const strip=(p,v,w,up,dn,col,mat,u0=U0-.6,u1=U1+.6)=>b.slab([[u0,lev(p,u0)-dn],[u1,lev(p,u1)-dn],[u1,lev(p,u1)+up],[u0,lev(p,u0)+up]],v+w/2,w,col,mat);
 const FP=[],FD=[],FU=[],FI=[],V=new THREE.Vector3();
 const flag=(k,ph)=>{const A=1.5,nx=10,ny=6,q0=FP.length/3;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const u=i/nx,v=j/ny;V.set(.05+u*A,5.5-v*A-u*u*.16,0).applyMatrix4(b.m);FP.push(V.x,V.y,V.z);FD.push(u,v,ph);FU.push((k%5+.01+u*.98)/5,1-((k/5|0)+.01+v*.98)/2)}
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=q0+j*(nx+1)+i,c=a+nx+1;FI.push(a,c,a+1,a+1,c,c+1)}};
 const LP=[],LA=[];const pool=(u,v,p,R)=>{for(let i=0;i<20;i++)for(const[a,q]of[[0,0],[i+1,1],[i,1]]){const x=Math.sin(a/20*Math.PI*2)*q*R,z=Math.cos(a/20*Math.PI*2)*q*1.2;V.set(u+x,lev(p,u+x)+.05,v+z).applyMatrix4(b.m);LP.push(V.x,V.y,V.z);LA.push(...(q?[0,0,0]:[1,.62,.3]))}};
 const lamp=()=>{   // cast candelabrum, 4.6 m, three globes
  b.lathe(0,0,0,[[.24,0],[.25,.12],[.17,.2],[.2,.45],[.12,.72],[.15,.8],[.075,.95],[.062,2.9],[.12,2.98],[.07,3.1],[.05,3.9],[.13,4]],CAST,'paint',10);
  for(const s of[-1,1]){b.tube([[0,3.05,0],[s*.4,2.98,0],[s*.66,3.45,0]],.03,CAST,'paint',4,true).cyl(s*.66,3.42,0,.05,.14,.1,CAST,'paint',8).sphere(s*.66,3.7,0,.21,'#fff0d2','glow',10);b.geo(new THREE.TorusGeometry(.16,.018,3,10),CAST,'paint',b._t(s*.27,3.25,0))}
  b.sphere(0,4.21,0,.25,'#fff0d2','glow',10).cone(0,4.44,0,.07,.16,'#b9913f','gold',6)};
 b.at(0,0,0,RY,()=>{
  for(const{p,v,s}of sides){
   // stone edge, cornice and rail bed
   strip(p,v,.78,.12,.2,GR,'stone');strip(p,v+s*.3,.36,.02,.32,IRON2,'paint');
   for(let k=0;k<5;k++){const a=U0+k*SPAN+(k?1.1:.3),c=U0+(k+1)*SPAN-(k<4?1.1:.3),n=18,lo=1.05,bot=u=>{const t=Math.abs((u-a)/(c-a)*2-1);return lo+(lev(p,(a+c)/2)-.68-lo)*(1-t**2.2)};
    const X=Array.from({length:n+1},(_,i)=>a+(c-a)*i/n),under=X.map(u=>[u,Math.min(bot(u),lev(p,u)-.5)]);
    b.slab([...under,[c,lev(p,c)-.28],[a,lev(p,a)-.28]],v+s*.28+.07,.14,IRON,'paint');   // web
    b.slab([...under,...under.map(q=>[q[0],q[1]+.1]).reverse()],v+s*.32+.17,.34,IRON2,'paint');   // lower flange
    for(let i=1;i<n;i++)if(lev(p,X[i])-.3-under[i][1]>.2)b.box(X[i],under[i][1]+.05,v+s*.4,.07,lev(p,X[i])-.33-under[i][1],.13,IRON2,'paint');
   }
   // cast railing between the pedestals
   for(let k=0;k<5;k++){const a=U0+k*SPAN+.42,c=U0+(k+1)*SPAN-.42,n=10,w=(c-a)/n,sl=Math.atan((lev(p,c)-lev(p,a))/(c-a));
    for(let i=0;i<n;i++){const u=a+(i+.5)*w;b.at(u,lev(p,u)+.12,v,0,()=>{
     b.box(0,.94,0,w+.01,.06,.13,CAST,'paint').box(0,.78,0,w,.03,.05,CAST,'paint').box(0,.09,0,w,.045,.06,CAST,'paint');
     for(let j=1;j<11;j++)if(j<4||j>7)b.cyl(-w/2+w*j/11,.13,0,.016,.016,.65,CAST,'paint',4,true);
     ring(0,.455,.31,.02);ring(0,.455,.14,.018);for(const e of[-1,1])b.at(0,.455,0,0,()=>b.box(0,-.31,0,.022,.62,.022,CAST,'paint'),1,0,e*Math.PI/4);
     b.geo(new THREE.TorusGeometry(.055,.014,3,8),CAST,'paint',b._t(0,.86,0));
     if(i)b.box(-w/2,0,0,.09,1.02,.09,CAST,'paint').sphere(-w/2,1.05,0,.065,CAST,'paint',5)},1,0,sl)}}
   // pedestals with candelabra over the piers and at both ends
   for(let k=0;k<6;k++){const u=U0+k*SPAN,y=lev(p,u);b.box(u,y-.3,v,.84,1.32,.74,GR,'stone').box(u,y+1.02,v,.96,.12,.86,GR2,'stone').box(u,y+.1,v,.94,.14,.84,GR2,'stone');b.at(u,y+1.14,v,0,lamp);pool(u,v-s*1.75,p,5)}
   // flags, two over every arch, all pointing down the wind
   for(let k=0;k<10;k++){const u=U0+(k+.5)*SPAN/2+(k%2?-1:1)*SPAN*.09,f=k===9?0:k;b.at(u,lev(p,u)+.12,v+s*.16,0,()=>{b.cyl(0,-.1,0,.05,.034,5.75,'#e4e5e1','paint',8).sphere(0,5.7,0,.075,'#c9a24a','gold',8).box(0,.9,-s*.05,.13,.1,.22,CAST,'paint');flag(f,k*1.7+s)})}
  }
  // granite piers with pointed cutwaters on both sides; iron ribs and the road's underside between them
  for(const u of PIERS){const top=1.2,tn=1.2,w=1.05;
   b.prism([[u-w,7.4],[u-w,-21.4],[u+w,-21.4],[u+w,7.4]],-3.5,5.4,GR2,'stone');
   for(const[e,z,t]of[[1,7.38,top],[-1,-21.38,tn]]){const o=[[u-w-.05,z],[u-w*.8,z+e*.8],[u,z+e*1.75],[u+w*.8,z+e*.8],[u+w+.05,z]];if(e<0)o.reverse();b.prism(o,-3.5,3.4+t,GR,'stone');const O=o.map(q=>[u+(q[0]-u)*1.08,z+(q[1]-z)*1.05]);b.prism(O,t-.12,.14,GR2,'stone');b.prism(O,-.3,.42,'#6f7061','stone')}
   for(const{p,v,s}of sides){b.box(u,1.1,v-s*.05,2*w,lev(p,u)-1.35,.95,GR,'stone').box(u,lev(p,u)-.75,v,2*w+.16,.16,1.12,GR2,'stone')}}
  for(const u of[U0-.7,U1+.7]){b.box(u,-3,-7,1.5,5.2,29.4,GR2,'stone');for(const{p,v}of sides)b.box(u,-3,v,1.5,lev(p,u)+2.9,1.1,GR,'stone')}
  for(let k=0;k<5;k++)for(const v of[-16.5,-12.5,-8.5,-4.5,-.5,3.5]){const a=U0+k*SPAN+1,c=a+SPAN-2,h=u=>v>-5?lev(ROAD,u)-.5:2.95,P=Array.from({length:9},(_,i)=>{const u=a+(c-a)*i/8,t=Math.abs(i/4-1);return[u,Math.min(1.05+1.6*(1-t**2.2),h(u)-.1)]});b.slab([...P,[c,h(c)],[a,h(a)]],v+.12,.24,'#4b5755','paint')}
  // kerbs that close the steps between pavement and cycle lane
  strip([3.58,3.7],-17.92,.3,.03,.8,GR,'stone',U0,U1);
  for(const[z,y0,y1]of[[2.42,3.63,3.65],[-3.86,3.64,3.68]])b.slab([[U0,3.1],[U1,2.3],[U1,y1],[U0,y0]],z,.16,GR,'stone');
  for(const[u,v,a]of[[U0,-21,.0],[U1,6.98,Math.PI]])b.at(u,lev(v<0?N:S,u)+.62,v,a,()=>b.text('Quaibrücke\n1884',0,0,.4,{size:.1,color:'#38342c',weight:600,font:'Georgia,serif'}));
 });
 G.add(b.build());
 // one sheet for all flags; they move in the wind of the game
 const cv=document.createElement('canvas');cv.width=T*5;cv.height=T*2;const g=cv.getContext('2d');FLAGS.forEach((f,i)=>{g.save();g.translate(i%5*T,(i/5|0)*T);g.beginPath();g.rect(0,0,T,T);g.clip();f(g);g.restore()});
 const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
 const fg=new THREE.BufferGeometry(),A=(a,n)=>new THREE.BufferAttribute(new Float32Array(a),n);fg.setAttribute('position',A(FP,3));fg.setAttribute('uv',A(FU,2));fg.setAttribute('fl',A(FD,3));fg.setAttribute('normal',A(FP.map((_,i)=>[Math.sin(RY),0,Math.cos(RY)][i%3]),3));fg.setIndex(FI);
 const fm=patch(new THREE.MeshStandardMaterial({map:tex,side:THREE.DoubleSide,roughness:.85}),{vhead:'attribute vec3 fl;varying float vF;\n',vert:`{float q=fl.x*7.5+fl.y*1.6-uTime*(4.+3.*uWind)+fl.z;float k=fl.x*(.1+.12*uWind);transformed+=vec3(${Math.sin(RY).toFixed(4)},0.,${Math.cos(RY).toFixed(4)})*sin(q)*k;transformed.y-=fl.x*fl.x*.3*(1.-min(1.,uWind*2.));vF=cos(q)*min(1.,fl.x*2.5);}`,head:'varying float vF;\n',color:'diffuseColor.rgb*=.9+.16*vF;'});
 const F=new THREE.Mesh(fg,fm);F.castShadow=true;F.receiveShadow=true;F.frustumCulled=false;G.add(F);
 const lg=new THREE.BufferGeometry();lg.setAttribute('position',A(LP,3));lg.setAttribute('color',A(LA,3));const L=new THREE.Mesh(lg,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:0,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2}));L.visible=false;L.name='pools';G.add(L);G.userData.pools=L;
 G.userData.night=kit.U.night;return G},
update(dt,ctx,o){const L=o.userData.pools,v=o.userData.night?.value||0;if(L&&L.material.opacity!==v*.5){L.material.opacity=v*.5;L.visible=v>.02}}};
