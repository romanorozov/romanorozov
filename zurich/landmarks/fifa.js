// Home of FIFA (Tilla Theus, 2006) on the Zürichberg. Outline, roof heights and the two pitch terraces follow the official model and terrain.
// Known: recessed ground floor, glass box behind a diagonal metal mesh of 312 strips, planted gardens for six continents. Position of flags, door and name wall is an estimate.
import {FLAGS,flagAtlas} from './fifa-flags.js';
const X=2812,Z=-985.2,ROT=-2.512,C=Math.cos(ROT),S=Math.sin(ROT);
// own axes: +x towards FIFA-Strasse (south-west), +z towards the hill garden (north-west)
const W=(x,z)=>[X+x*C+z*S,Z-x*S+z*C],L=(x,z)=>[(x-X)*C-(z-Z)*S,(x-X)*S+(z-Z)*C];
const w4=(a,b,c,d,t=.2)=>[...W(a,b),...W(c,d),t],cl=(x,z,r)=>{const p=W(x,z);return{x:p[0],z:p[1],r}};
const HX=67.8,HZ=21.5,Y0=4.3,Y1=13.9,NF=32,PIT=[73.4,82.8,-10.6,14.6];
const flagX=i=>-60+i*3.9,FZ=-29.5;
const PITCH=[{x:0,z:-70,l:50,w:32},{x:-14,z:97,l:43,w:25.5}];
const PATHS=[[[-55.3,.7],[-48.9,-7.7],[-33.7,-7.9],[-28.2,-9.9],[-15.4,-19],[3.7,-32.5],[6.2,-40.3]],[[-50.7,-15],[-53,-25],[-49.8,-31.7],[-37.3,-38.5],[-29.3,-37.1],[-22,-44],[-4.1,-37.8],[6.2,-40.3],[12.6,-48.5]],[[-108.4,22.9],[-92.1,8.3],[-83.8,-.5],[-68.8,3.1],[-55.3,.7],[-56.8,9.6],[-68.4,18.4]],[[61.4,-71.3],[33.9,-52.6]],[[-48.9,-7.7],[-51.6,-19]]].map(p=>p.map(q=>L(q[0]+2808,q[1]-983)));
const offPath=(x,z)=>{let m=99;for(const p of PATHS)for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz)));m=Math.min(m,Math.hypot(a[0]+dx*t-x,a[1]+dz*t-z))}return m};
const f=v=>`(${v.toFixed(5)})`;
// world position to own axes, in GLSL
const LOC=`vec2 lp=vec2((wp.x-${f(X)})*${f(C)}-(wp.z-${f(Z)})*${f(S)},(wp.x-${f(X)})*${f(S)}+(wp.z-${f(Z)})*${f(C)});`;
const MESH=`{${LOC}
 vec3 ln=vec3(wn.x*${f(C)}-wn.z*${f(S)},wn.y,wn.x*${f(S)}+wn.z*${f(C)});float s=abs(ln.x)>.5?lp.y:lp.x;vec2 q=vec2(s,wp.y);
 float u=(q.x+q.y*.85)/.13,v=(q.x-q.y*.85)/.13,wu=fwidth(u),wv=fwidth(v);
 float a=(1.-smoothstep(.17-wu,.17+wu,abs(fract(u)-.5))),b=(1.-smoothstep(.1-wv,.1+wv,abs(fract(v)-.5)));
 float near=1.-(1.-a)*(1.-b),cv=mix(near,.47,smoothstep(.35,.9,max(wu,wv)));
 float k=(q.x+q.y*.85)/2.28,band=smoothstep(.1,.45,abs(fract(k)-.5));              // broad diagonal folds
 cv=mix(cv*.72,min(1.,cv*1.35),band);
 float pn=q.x/1.14,pw=fwidth(pn),seam=(1.-smoothstep(.03,.03+pw,min(fract(pn),1.-fract(pn))))*clamp(.06/max(pw,.001),0.,1.);
 float g=max(.12,abs(dot(normalize(wn),normalize(cameraPosition-wp))));
 cv=1.-pow(max(0.,1.-cv),1./g);cv=max(cv,seam);
 diffuseColor.rgb*=(.78+.3*band)*(.9+.2*h31(vec3(floor(pn),3.,abs(ln.x)>.5?1.:2.)))*(1.-.35*seam);diffuseColor.a=clamp(cv,0.,.97);}`;
const PITCHES=`{${LOC}
 bool up=lp.y>20.;vec2 q=lp-(up?vec2(${f(PITCH[1].x)},${f(PITCH[1].z)}):vec2(${f(PITCH[0].x)},${f(PITCH[0].z)})),e=abs(q);float H=up?${f(PITCH[1].l)}:${f(PITCH[0].l)},K=up?${f(PITCH[1].w)}:${f(PITCH[0].w)};
 vec2 fw=max(fwidth(lp),vec2(.001));float fm=max(fw.x,fw.y);
 // cx: distance to lines across the pitch, cy: to lines along it, cr: to arcs and spots; each with its own softness, so that thin lines stay whole far away
 float cx=9.,cy=9.,cr=9.;
 if(e.y<K+.06){cx=min(e.x,abs(e.x-H));if(e.y<20.22)cx=min(cx,abs(e.x-H+16.5));if(e.y<9.22)cx=min(cx,abs(e.x-H+5.5));}
 if(e.x<H+.06){cy=abs(e.y-K);if(e.x>H-16.56)cy=min(cy,abs(e.y-20.16));if(e.x>H-5.56)cy=min(cy,abs(e.y-9.16));}
 float sp=length(e-vec2(H-11.,0.));if(e.x<H&&e.y<K){cr=min(abs(length(q)-9.15),min(max(sp-.05,0.),max(length(q)-.1,0.)));if(e.x<H-16.5)cr=min(cr,abs(sp-9.15));cr=min(cr,abs(length(e-vec2(H,K))-1.));}
 #define LN(d,w) ((1.-smoothstep(.06,.06+(w),d))*clamp(.16/(w),.3,1.))
 float ln=max(LN(cx,fw.x),max(LN(cy,fw.y),LN(cr,fm)));
 float st=step(.5,fract(q.x*5./H+.0001)),far=clamp(1.-length(wp-cameraPosition)/50.,0.,1.);
 diffuseColor.rgb*=.86+.24*st+.16*(n3(wp*.5)-.5)+far*.5*(n3(vec3(wp.x*31.,wp.z*3.,wp.z*29.))-.5);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.88,.84),ln*.92);}`;
export default{id:'fifa',name:'Home of FIFA',x:X,z:Z,rot:ROT,radius:1100,hide:[{id:'3C6A07B2'}],
 clear:[cl(-45,0,32),cl(0,0,34),cl(45,0,32),cl(80,-5,17),cl(-35,-70,37),cl(0,-70,37),cl(35,-70,37),cl(-37,97,32),cl(5,97,32)],
 solid:[w4(PIT[0],PIT[2],PIT[1],PIT[2]),w4(PIT[1],PIT[2],PIT[1],PIT[3]),w4(PIT[1],PIT[3],PIT[0],PIT[3]),w4(PIT[0],PIT[3],PIT[0],PIT[2]),w4(86.2,-10.5,86.2,-2.5,.3),...Array.from({length:NF},(_,i)=>w4(flagX(i),FZ,flagX(i),FZ,.12))],
 async build(ctx,kit){
  const{THREE}=kit,b=new kit.Builder(),R=kit.rng('fifa'),G0=ctx.world.terrain(X,Z),gy=(x,z)=>{const p=W(x,z);return ctx.world.terrain(p[0],p[1])-G0};
  const base=gy(68,-16)-.05,winter=ctx.time.season==='winter',AL='#b9bdbf',DK='#2c3236',ST='#a9a69d';
  // ground draped over the terrain
  const drape=(x0,x1,z0,z1,st,lift,col,mat,B=b)=>{const nx=Math.ceil((x1-x0)/st),nz=Math.ceil((z1-z0)/st),t=[],P=(i,j)=>{const x=x0+(x1-x0)*i/nx,z=z0+(z1-z0)*j/nz;return[x,gy(x,z)+lift,z]};for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const a=P(i,j),c=P(i+1,j),d=P(i+1,j+1),e=P(i,j+1);t.push(a,e,d,a,d,c)}B.face(t,col,mat)};
  b.at(0,base,0,()=>{
   // recessed ground floor
   b.box(0,-3,0,HX*2-7,3.12,HZ*2-7,ST,'stone').box(0,.1,0,128.6,Y0-.1,36,'#46565d','glass');
   for(const s of[-1,1]){for(let i=0;i<=43;i++)b.box(-64.5+i*3,.1,s*18.1,.09,Y0-.1,.16,DK,'metal');for(let i=0;i<=12;i++)b.box(s*64.4,.1,-18+i*3,.16,Y0-.1,.09,DK,'metal');b.box(0,.1,s*18.1,129,.22,.2,DK,'metal').box(s*64.4,.1,0,.2,.22,36,DK,'metal')}
   // upper storeys: slabs, glass, mullions
   b.box(0,Y0,0,HX*2-.5,.4,HZ*2-.5,'#8d9294','matte');
   b.box(0,Y0+.4,0,HX*2-2.2,8.8,HZ*2-2.2,'#1d2930','glass').box(0,8.7,0,HX*2-1.3,.45,HZ*2-1.3,'#6d7376','matte').box(0,13.1,0,HX*2-.6,.55,HZ*2-.6,'#7c8285','matte');
   for(const s of[-1,1]){for(let i=0;i<=44;i++)b.box(-66+i*3,Y0+.4,s*(HZ-1),.1,8.8,.2,'#454c50','metal');for(let i=0;i<=13;i++)b.box(s*(HX-1),Y0+.4,-19.5+i*3,.2,8.8,.1,'#454c50','metal');
    // edge tubes that hold the mesh, and warm light under the overhang
    for(const y of[Y0-.12,Y1])b.box(0,y,s*HZ,HX*2+.12,.14,.16,AL,'metal').box(s*HX,y,0,.16,.14,HZ*2+.12,AL,'metal');
    b.box(0,Y0-.05,s*19.8,128,.05,.12,'#ffe2b0','glow').box(s*66,Y0-.05,0,.12,.05,38,'#ffe2b0','glow')}
   for(let i=0;i<22;i++)for(const s of[-1,1])b.cyl(-63+i*6,.1,s*17.2,.2,.2,Y0-.1,'#c9ccca','metal',10);
   // roof
   b.box(0,13.65,0,HX*2-1.4,.2,HZ*2-1.4,'#8b8d86','stone').box(19.5,13.85,0,16,2.6,15,'#767d80','metal').box(-20,13.85,0,42,.7,9,'#33444c','glass');
   for(let i=0;i<=14;i++)b.box(-41+i*3,13.85,0,.12,.8,9.2,AL,'metal');for(let i=0;i<4;i++)b.box(42+i*5,13.85,-3,3.2,1.3,6,'#9aa0a1','metal');
   // entrance at the FIFA-Strasse end
   b.at(64.6,.1,0,Math.PI/2,()=>{b.box(0,0,.35,8.6,3.3,.7,'#8f979a','metal').box(0,.05,.72,3.4,2.9,.06,'#ffd9a0','glow');for(let i=-2;i<=2;i++)b.box(i*1.7,0,.84,.08,3.05,.08,DK,'metal');b.box(0,3.05,1.7,9.4,.2,3.2,AL,'metal').box(0,3.0,1.7,8.6,.05,.1,'#ffe9c4','glow');b.text('Home of FIFA',0,3.62,.75,{size:.42,color:'#eef1f2',glow:.5})});
  });
  // forecourt, flag walk, garage ramp with its parapet
  drape(66.5,PIT[0],-24,20,2.5,.07,'#a7a49b','stone');drape(PIT[1],87,-24,16,2.1,.07,'#a7a49b','stone');drape(PIT[0],PIT[1],-24,PIT[2],2.5,.07,'#a7a49b','stone');drape(PIT[0],PIT[1],PIT[3],20,2.5,.07,'#a7a49b','stone');
  drape(-66,87,-32,-24,2.5,.08,'#b3ab97','stone');
  {const[a,c,d,e]=PIT,m=(a+c)/2,n=(d+e)/2;for(const x of[a,c])b.box(x,-7.6,n,.36,7.6+base+1.05,e-d+.36,'#9b9a94','stone').box(x,base+1.05,n,.46,.07,e-d+.46,AL,'metal');for(const z of[d,e])b.box(m,-7.6,z,c-a-.36,7.6+base+1.05,.36,'#9b9a94','stone').box(m,base+1.05,z,c-a-.46,.07,.46,AL,'metal')}
  b.at(86.2,gy(86.2,-6.5),-6.5,Math.PI/2,()=>{b.box(0,-1,0,8,2.5,.5,'#3a3d3f','stone').text('FIFA',-1.9,.85,.27,{size:.85,color:'#f4f5f5',glow:.6}).text('FIFA-Strasse 20',1.6,.8,.27,{size:.36,color:'#f0f1f1',weight:500,glow:.4}).box(0,-.02,.6,7.6,.1,.12,'#ffe9c4','glow')});
  // flags
  for(let i=0;i<NF;i++){const x=flagX(i),y=gy(x,FZ);b.cyl(x,y-.4,FZ,.17,.17,.55,ST,'stone',10).cyl(x,y,FZ,.06,.035,8.6,'#e3e6e6','metal',8).sphere(x,y+8.65,FZ,.075,'#e3e6e6','metal',8);if(i%2)b.cyl(x+1.95,y-.2,-24.6,.07,.07,.95,DK,'metal',8).cyl(x+1.95,y+.75,-24.6,.075,.075,.14,'#ffe2b0','glow',8)}
  for(const x of[-46,-15,16,47]){const y=gy(x,-31.6);b.box(x,y+.4,-31.4,2.4,.08,.5,'#8a6a48','wood');for(const s of[-.9,.9])b.box(x+s,y-.2,-31.4,.1,.6,.42,DK,'metal')}
  // goals
  const pole=(p,r=.06)=>b.tube(p,r,'#f6f6f4','matte',r>.02?8:3);
  for(const p of PITCH)for(const s of[-1,1])b.at(p.x+s*p.l,gy(p.x+s*p.l,p.z)+.05,p.z,s*Math.PI/2,()=>{const w=3.72,h=2.5;pole([[-w,-.2,0],[-w,h,0]]);pole([[w,-.2,0],[w,h,0]]);pole([[-w,h,0],[w,h,0]]);pole([[-w,h,0],[-w,h,.9],[-w,0,2],[w,0,2],[w,h,.9],[w,h,0]],.025);pole([[-w,h,.9],[w,h,.9]],.025);
   for(let i=1;i<20;i++){const x=-w+i*w/10;pole([[x,h,0],[x,h,.9],[x,0,2]],.007)}for(let k=0;k<8;k++){const t=k/8,z=.9+1.1*t,y=h*(1-t);pole([[-w,y,0],[-w,y,z],[w,y,z],[w,y,0]],.007)}});
  for(const p of PITCH)for(const s of[-1,1])for(const t of[-1,1]){const x=p.x+s*p.l,z=p.z+t*p.w,y=gy(x,z);b.cyl(x,y,z,.02,.02,1.6,'#f2d21c','matte',6).box(x+.2,y+1.25,z,.38,.3,.015,'#e2341d')}
  // six gardens for six continents on the slope behind the house
  const leaf=(x,y,z,r,c,sy=.85)=>b.at(x,y,z,R()*6,()=>b.geo(new THREE.IcosahedronGeometry(r,1),c,'leaf'),[1,sy,1]);
  const real={15:[],18:[]};let at=null;const broad=(v,sc)=>{if(real[v].length<10)real[v].push([...at,sc])};   // maples and birches come from the city's tree models
  const KIND=[
   ()=>{const h=8+R()*3;b.cyl(0,-.5,0,.2,.06,h,'#5b4331','wood',7);for(let i=0;i<6;i++)b.cone(0,1.4+i*h*.14,0,2.3-i*.34,h*.24,i%2?'#24452c':'#2b5034','leaf',9)},                       // North America: firs
   ()=>broad(15,.42+R()*.12),                                                                                                         // Asia: Japanese maple
   ()=>broad(18,.7+R()*.25),                                                                                                         // Europe: birch
   ()=>{const h=6+R()*2;b.cyl(0,-.5,0,.18,.08,h+.5,'#6b5a48','wood',7);for(let i=0;i<7;i++)b.ring(6,0,()=>b.tube([[0,h*.4+i*h*.09,0],[0,h*.36+i*h*.09,1.1-i*.09],[0,h*.42+i*h*.09,1.9-i*.2]],.12,'#2f5a33','leaf',3),i*.4)}, // South America: araucaria
   ()=>{const h=2.4+R();b.cyl(0,-.4,0,.18,.14,h+.4,'#4a382a','wood',7);b.ring(12,0,()=>{for(const w of[0])b.face([[0,h,0],[.32,h+.55,.9],[0,h+.62,.95],[0,h,0],[0,h+.62,.95],[-.32,h+.55,.9],[.32,h+.55,.9],[.05,h-.1,2.2],[0,h+.62,.95],[0,h+.62,.95],[.05,h-.1,2.2],[-.32,h+.55,.9]],'#4f8a3c','leaf')})},   // Oceania: tree ferns
   ()=>{for(let k=0;k<4;k++)b.at(R()*3-1.5,0,R()*3-1.5,()=>b.ring(7,0,()=>b.face([[-.05,0,0],[.05,0,0],[0,1.5+R()*.5,.5+R()*.3]],winter?'#b39d62':'#a9a24c','leaf'))) }];                    // Africa: tall grasses
  let n=0;for(let t=0;t<900&&n<84;t++){const x=-72+R()*144,z=25+R()*36,k=Math.min(5,Math.floor((x+72)/24));if(offPath(x,z)<2.6)continue;const near=KIND.used?.some(q=>Math.hypot(q[0]-x,q[1]-z)<(k===5?2.6:3.6));if(near||z>63)continue;(KIND.used??=[]).push([x,z]);n++;at=[x,gy(x,z)-.1,z];b.at(x,gy(x,z),z,R()*6,()=>KIND[k]())}
  KIND.used=null;
  for(let i=0;i<70;i++){const x=-70+R()*140,z=23.6+R()*36;if(offPath(x,z)<2)continue;const y=gy(x,z);if(i%3)leaf(x,y+.15,z,.5+R()*.5,['#4c6b35','#5d7a3a','#3f5f3b'][i%3],.7);else b.at(x,y+.05,z,R()*6,()=>b.geo(new THREE.DodecahedronGeometry(.4+R()*.5,0),'#8b8a83','stone'),[1.3,.7,1])}
  const O=b.build();
  for(const v in real)try{const t=await ctx.registry.object('tree',+v),M=new THREE.Matrix4(),q=new THREE.Quaternion(),UP=new THREE.Vector3(0,1,0);t.traverse(o=>{if(!o.isMesh)return;const I=new THREE.InstancedMesh(o.geometry.clone(),o.material,real[v].length);real[v].forEach((p,i)=>{M.compose(new THREE.Vector3(p[0],p[1],p[2]),q.setFromAxisAngle(UP,i*2.4),new THREE.Vector3().setScalar(p[3]));I.setMatrixAt(i,M)});I.castShadow=I.receiveShadow=true;O.add(I)})}catch(e){}
  // the mesh curtain
  const m=new kit.Builder();for(const s of[-1,1])m.at(0,base+Y0,0,s>0?0:Math.PI,()=>m.face([[-HX,0,HZ],[HX,0,HZ],[HX,Y1-Y0,HZ],[-HX,Y1-Y0,HZ]],'#c3c8ca','x')).at(0,base+Y0,0,s*Math.PI/2,()=>m.face([[-HZ,0,HX],[HZ,0,HX],[HZ,Y1-Y0,HX],[-HZ,Y1-Y0,HX]],'#c3c8ca','x'));
  const mm=new THREE.Mesh(m.geometries().x,kit.patch(new THREE.MeshStandardMaterial({vertexColors:true,transparent:true,roughness:.42,metalness:.55}),{color:MESH}));mm.receiveShadow=true;O.add(mm);
  // pitches
  const g=new kit.Builder();for(const p of PITCH)drape(p.x-p.l-3.5,p.x+p.l+3.5,p.z-p.w-2.5,p.z+p.w+2.5,2.5,.09,'#4f7d34','x',g);
  const pm=new THREE.Mesh(g.geometries().x,kit.patch(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95}),{color:PITCHES}));pm.receiveShadow=true;O.add(pm);
  // cloth of all flags in one mesh
  const pos=[],uv=[],fl=[],ix=[],N=20,M=4,a=.6,H=1.5;for(let i=0;i<NF;i++){const F=FLAGS[i],w=H*(F.square?1:1.5),o=pos.length/3,x0=flagX(i),y0=gy(x0,FZ)+8.4,cu=i%8,cv=i>>3;for(let k=0;k<=N;k++)for(let j=0;j<=M;j++){const d=w*k/N;pos.push(x0+.06+d*Math.cos(a),y0-H*j/M,FZ-d*Math.sin(a));uv.push((cu+.01+.98*k/N)/8,1-(cv+.01+.98*j/M)/4);fl.push(d,i*1.7);if(k<N&&j<M){const q=o+k*(M+1)+j;ix.push(q,q+1,q+M+1,q+1,q+M+2,q+M+1)}}}
  const fg=new THREE.BufferGeometry();fg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));fg.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));fg.setAttribute('fl',new THREE.Float32BufferAttribute(fl,2));fg.setIndex(ix);fg.computeVertexNormals();
  const wav=`{float d=fl.x,s=sin(d*3.1-uTime*(3.5+uWind*4.)+fl.y+position.y*.5)*.13*min(d,1.4);transformed.x+=s*${f(Math.sin(a))};transformed.z+=s*${f(Math.cos(a))};transformed.y-=d*d*.13*(1.-min(uWind,1.));}`;
  const fm=new THREE.Mesh(fg,kit.patch(new THREE.MeshStandardMaterial({map:flagAtlas(THREE),side:THREE.DoubleSide,roughness:.8,flatShading:true}),{vhead:'attribute vec2 fl;\n',vert:wav,emit:'totalEmissiveRadiance+=diffuseColor.rgb*(.12+uNight*.3);'}));fm.castShadow=true;O.add(fm);
  return O}};
