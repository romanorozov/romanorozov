// Schiffbau (hall of 1892 with the riveting tower), the gate of the Giessereihalle in Puls 5, and Turbinenplatz.
// Everything is laid out in the hall's own axes: u along the hall (0..121.7), v across it (-19.9..0, the street is at 0).
import {DECKS,FRAMES} from './schiffbau-data.js';
const A=Math.atan2(52,109.3),CA=Math.cos(A),SA=Math.sin(A),X0=-58.7,Z0=30.6;
const L=121.7,D=19.9,EAVE=13,RISE=2.1;
const BUFF='#b9a184',RED='#80493a',STONE='#b9b1a0',STEEL='#39423f',ZINC='#777d7e',RUST='#6e4335',LARCH='#a87c55';
const roofY=z=>EAVE+RISE*(1-((z+D/2)/(D/2))**2);
/** outline with a shallow arched head */
const arched=(x,y0,y1,w,r)=>{const p=[[x-w/2,y0],[x+w/2,y0]];for(let i=0;i<=8;i++){const t=1-i/4;p.push([x+t*w/2,y1-r+r*(1-t*t)])}return p};
const rect=(x,y0,y1,w)=>[[x-w/2,y0],[x+w/2,y0],[x+w/2,y1],[x-w/2,y1]];
/** iron window with many small panes, set back in a wall whose face is z=0 */
function iron(b,x,y0,y1,w,r,o={}){const{px=.62,py=.8,sill=true,head=true}=o;
 b.slab(rect(x,y0-.1,y1+.1,w+.2),-.36,.04,'#444d4f','glass');
 const n=Math.max(2,Math.round(w/px)),m=Math.max(2,Math.round((y1-y0)/py));
 for(let i=0;i<=n;i++)b.box(x-w/2+w*i/n,y0,-.33,i%3?.035:.08,y1-y0,.06,STEEL,'paint');
 for(let j=0;j<=m;j++)b.box(x,y0+(y1-y0)*j/m-.02,-.325,w,j%3?.035:.08,.06,STEEL,'paint');
 if(sill)b.box(x,y0-.2,-.02,w+.3,.2,.5,STONE,'stone');
 if(head){const q=arched(x,y1-r-.02,y1+.34,w+.7,r),h=arched(x,y1-r-.02,y1,w,r);b.slab(q,.05,.1,RED,'brick',[h.map(p=>[p[0],Math.max(p[1],y1-r)]).slice(2).concat([[x-w/2+.001,y1-r],[x+w/2-.001,y1-r]])])}}
function bay(b,w,o={}){const{low=true}=o,ww=w-2;const H=[];if(low)H.push(arched(0,1.1,6.4,ww,.55));const u0=low?7.7:9.4,u1=low?11.4:11.8;H.push(arched(0,u0,u1,ww,.4));
 b.slab([[-w/2,-1.5],[w/2,-1.5],[w/2,EAVE],[-w/2,EAVE]],0,.42,BUFF,'brick',H);
 if(low)iron(b,0,1.1,6.4,ww,.55);iron(b,0,u0,u1,ww,.4);
 b.box(-w/2,-1.5,.08,.85,13.6,.4,RED,'brick');b.box(-w/2,12.05,.1,1.05,.22,.5,STONE,'stone');
 if(low){b.box(0,6.85,.03,w,.22,.12,RED,'brick');b.box(0,-1.5,.09,w,2.25,.28,STONE,'stone')}
 const n=Math.round(w/.62);for(let i=0;i<n;i++)b.box(-w/2+(i+.5)*w/n,12.3,.1,.26,.32,.24,RED,'brick');
 b.box(0,12.62,.12,w,.2,.36,RED,'brick');b.box(0,12.82,.2,w,.16,.55,STONE,'stone')}
function hall(b){
 const long=(z,ry,low)=>{const put=(x,w)=>b.at(x,0,z,ry,()=>bay(b,w,{low}));
  if(low)for(let i=0;i<15;i++)put((i+.5)*85.1/15,85.1/15);else for(let i=0;i<4;i++)put(61+(i+.5)*6.02,6.02);
  for(let i=0;i<5;i++)put(91.9+(i+.5)*5.96,5.96)};
 long(0,0,true);long(-D,Math.PI,false);b.box(30.5,-1.5,-D+.2,61,14.5,.4,BUFF,'brick');
 // roof: a shallow bow over the whole width
 const arc=(e,t0,t1)=>{const p=[];for(let i=0;i<=16;i++){const z=e-i/16*(D+2*e);p.push([-z,roofY(z)+t1])}for(let i=16;i>=0;i--){const z=e-i/16*(D+2*e);p.push([-z,roofY(z)+t0])}return p};
 b.at(0,0,0,Math.PI/2,()=>{b.slab(arc(.55,-.02,.2),L-.45,L-.9,ZINC,'matte');for(let x=2.5;x<L-1;x+=2.38)if(x<84.6||x>92.4)b.slab(arc(.5,.19,.26),x,.07,'#666c6d','matte')});
 b.box(42,14.95,-D/2,78,.75,2.6,'#5e6566','paint');b.at(42,0,-D/2,0,()=>{for(const s of[-1,1])b.at(0,0,s*.75,0,()=>b.box(0,15.72,0,77.6,.08,1.45,'#54666e','glass'),1)});
 for(let x=4;x<82;x+=2.2)b.box(x,15.78,-D/2,.07,.08,2.9,STEEL,'paint');
 b.box(L/2,12.86,.68,L,.13,.16,'#5c5148','metal');for(const x of[17.02,45.39,73.75,103.8])b.cyl(x+.6,-.5,.42,.06,.06,13.4,'#5c5148','metal',8);
 // gables
 const gable=()=>{const o=[[D/2,-1.5]];for(let i=0;i<=20;i++){const z=-i/20*D;o.push([D/2-i/20*D,roofY(z)+.65])}o.push([-D/2,-1.5]);return o};
 b.at(L,0,-D/2,Math.PI/2,()=>{
  const H=[arched(0,5.6,13.2,7.6,1.2),arched(-6.9,1.1,6.4,3,.5),arched(6.9,1.1,6.4,3,.5),arched(-6.9,7.7,11.2,3,.4),arched(6.9,7.7,11.2,3,.4),rect(0,-.05,4.1,6.6)];
  b.slab(gable(),.02,.5,BUFF,'brick',H);iron(b,0,5.6,13.2,7.6,1.2,{px:.76});for(const s of[-1,1]){iron(b,s*6.9,1.1,6.4,3,.5);iron(b,s*6.9,7.7,11.2,3,.4)}
  for(const x of[-9.5,-4.6,4.6,9.5]){b.box(x,-1.5,.12,.9,13.6,.36,RED,'brick');b.box(x,12.1,.14,1.1,.22,.44,STONE,'stone')}
  for(const x of[-6.95,6.95])b.box(x,-1.5,.13,3.95,2.25,.25,STONE,'stone');
  const cp=[];for(let i=0;i<=20;i++){const z=.12-i/20*(D+.24);cp.push([D/2+.12-i/20*(D+.24),roofY(Math.min(0,Math.max(-D,z)))+.87])}for(let i=20;i>=0;i--)cp.push([cp[i][0],cp[i][1]-.24]);b.slab(cp,.2,.8,STONE,'stone');
  // way in: glass doors under a steel canopy
  b.box(0,-.1,-.4,6.6,4.2,.05,'#6d8a90','pane');b.box(0,-.1,-2.6,6.6,4.2,.05,'#e8b06a','glow');
  for(const x of[-3.2,-1.6,0,1.6,3.2])b.box(x,0,-.34,.09,4.1,.12,STEEL,'paint');b.box(0,2.6,-.34,6.5,.1,.12,STEEL,'paint');for(const x of[-1.75,-1.45,1.45,1.75])b.cyl(x,.9,-.22,.02,.02,1,'#c9ccc8','metal',6);
  b.box(0,4.22,.95,8,.2,2,STEEL,'paint');b.box(0,4.17,.95,7.2,.05,1.2,'#ffd9a0','glow');for(const x of[-3.6,3.6])b.tube([[x,4.4,1.8],[x,6.4,.15]],.035,STEEL,'metal');
  b.text('SCHIFFBAU',0,4.86,1.9,{size:.72,color:'#f4f1e6',glow:.6});for(let i=-4;i<=4;i++)b.box(i*.62,4.4,1.84,.05,.2,.05,STEEL,'paint');
  for(const s of[-1,1])b.at(s*4.6,9.1,.36,0,()=>b.text('SCHAUSPIELHAUS ZÜRICH',0,0,0,{size:.31,color:'#ffffff',bg:'#b3231d',pad:.55}),1,0,Math.PI/2);
  b.text('SCHIFFBAU\nGebaut 1892 als Werkhalle\nder Maschinenfabrik Escher Wyss',4.6,1.75,.33,{size:.085,color:'#2a2a28',bg:'#d3cfc2',weight:600})});
 b.at(0,0,-D/2,-Math.PI/2,()=>b.slab(gable(),0,.5,BUFF,'brick',[]));
 // low wing on the north-east side
 b.prism([[60.6,-D],[60.6,-37.4],[86.5,-37.5],[L-.6,-32.1],[L-.6,-D]],-1.5,10.1,'#a9a498','stone');b.prism([[60.4,-D-.1],[60.4,-37.6],[86.5,-37.7],[L-.4,-32.3],[L-.4,-D-.1]],8.6,.35,ZINC,'matte');
 b.at(L-.6,0,-26,Math.PI/2,()=>{b.box(0,0,.02,11,7.4,.1,'#424c4e','glass');for(let i=0;i<=8;i++)b.box(-5.5+i*1.375,0,.1,.08,7.4,.14,STEEL,'paint');for(const y of[0,2.7,5,7.36])b.box(0,y,.1,11,.1,.14,STEEL,'paint')});
 b.at(73.5,0,-37.42,Math.PI,()=>{for(let i=0;i<5;i++)b.window((i-2)*5,1.2,0,3.6,4.6,{frame:STEEL,sill:STONE,bars:4})});
 b.at(104,0,-34.8,Math.PI-Math.atan2(5.4,34.6),()=>{for(let i=0;i<6;i++)b.window((i-2.5)*5.2,1.2,.02,3.6,4.6,{frame:STEEL,sill:STONE,bars:4})});
 // the riveting tower (Nietturm): brick shaft in the wall, steel and glass above the roof
 const W=6.8,TOP=21.3;b.at(88.5,0,0,0,()=>{
  b.slab([[-W/2,-1.5],[W/2,-1.5],[W/2,13.1],[-W/2,13.1]],.3,.72,RED,'brick',[rect(0,-.05,4.6,3.8),arched(0,5.6,12,3.8,.6)]);
  b.at(0,0,.3,0,()=>iron(b,0,5.6,12,3.8,.6,{head:false}));
  b.box(0,-.05,-.1,3.8,4.65,.08,'#4a5b5a','paint');for(let i=0;i<=6;i++)b.box(-1.9+i*3.8/6,0,-.03,.06,4.6,.08,STEEL,'paint');for(const y of[.1,1.5,3,4.45])b.box(0,y,-.02,3.8,.1,.1,STEEL,'paint');
  b.box(0,4.62,.35,4.5,.3,.3,STONE,'stone');b.box(0,13.1,-D/2,W+.5,.3,D+.9,STEEL,'paint');
  b.box(0,13.4,-D/2,W-.3,TOP-13.4,D-.1,'#53686d','glass');
  const mull=(w,n)=>{for(let i=0;i<=n;i++)b.box(-w/2+w*i/n,13.4,0,i%n?.09:.3,TOP-13.4,i%n?.12:.3,STEEL,'paint');for(let j=1;j<6;j++)b.box(0,13.4+j*(TOP-13.4)/6,0,w,j===3?.26:.08,.12,STEEL,'paint')};
  for(const[z,r]of[[.02,0],[-D-.02,Math.PI]])b.at(0,0,z,r,()=>{mull(W,5);for(const y of[13.5,17.45])for(const s of[-1,1])b.tube([[-s*W/2,y,.1],[s*W/2,y+3.7,.1]],.045,STEEL,'metal',5)});
  for(const s of[-1,1])b.at(s*(W/2-.08),0,-D/2,s*Math.PI/2,()=>mull(D,14));
  b.box(0,TOP,-D/2,W+.7,.35,D+1.1,STEEL,'paint');b.box(0,TOP-.12,-D/2,W+.3,.1,D+.6,'#ffc98a','glow');b.box(0,TOP+.35,-D/2,2.2,1.1,4,ZINC,'matte');
  b.text('NIETTURM',0,TOP-1.15,.3,{size:.62,color:'#f2efe6',glow:.6})})}
/** riveted lattice post, front to +z */
function post(b,x,z,h,col,w=.55){for(const s of[-1,1])b.box(x+s*w/2,-.6,z,.1,h+.6,.3,col,'matte');const n=Math.round(h/.8);for(let i=0;i<n;i++){const y=h*i/n,e=h*(i+1)/n,s=i%2?1:-1;b.tube([[x-s*w/2,y,z+.1],[x+s*w/2,e,z+.1]],.035,col,'matte',4)}b.box(x,0,z,w+.45,.12,.6,col,'matte').box(x,h-.25,z,w+.3,.25,.45,col,'matte')}
function truss(b,x0,x1,y,h,z,col){const n=Math.max(4,Math.round((x1-x0)/1.15)),X=i=>x0+(x1-x0)*i/n;b.box((x0+x1)/2,y,z,x1-x0,.16,.26,col,'matte').box((x0+x1)/2,y+h,z,x1-x0,.16,.26,col,'matte');
 for(let i=0;i<n;i++){b.tube([[X(i),y+(i%2?h:0),z],[X(i+1),y+(i%2?0:h),z]],.05,col,'matte',4);b.box(X(i),y,z,.09,h,.1,col,'matte')}
 for(let i=0;i<n*3;i++)b.box(x0+(i+.5)*(x1-x0)/n/3,y+.04,z+.13,.05,.05,.05,col,'matte')}
function puls(b){b.at(-20.2,0,-57.6,-Math.PI/2,()=>{const W=14.4;
  b.box(0,-.6,.13,W,10.9,.12,'#4b5557','glass');
  for(let i=0;i<=12;i++)b.box(-W/2+i*1.2,0,.24,.07,10.2,.12,STEEL,'paint');for(const y of[2.7,4.4,6.1,7.8,9.4])b.box(0,y,.24,W,.07,.12,STEEL,'paint');
  for(const x of[-7.2,-2.4,2.4,7.2])post(b,x,.45,10.2,RUST,.5);
  truss(b,-7.5,7.5,10.2,.9,.45,RUST);b.slab([[-7.7,11.3],[7.7,11.3],[0,13.4]],.3,.2,'#4b5557','glass');
  for(const s of[-1,1]){b.tube([[s*7.8,11.3,.45],[0,13.5,.45]],.13,RUST,'matte',4);for(const f of[.33,.66])b.tube([[s*7.7*f,11.3,.45],[s*7.7*f,11.3+2.1*(1-f),.45]],.05,RUST,'matte',4)}
  b.box(0,3.1,1.5,5.4,.16,2.4,RUST,'matte').box(0,3.05,1.5,4.6,.05,1.7,'#ffe0b0','glow');
  for(const x of[-1.7,0,1.7])b.box(x,0,.34,.1,2.7,.12,'#c9ccc8','metal');
  b.text('PULS 5',0,8.5,.8,{size:1.35,color:'#f6f3ea',bg:'#33211c',glow:.7});b.text('GIESSEREIHALLE',0,3.75,2.5,{size:.52,color:'#f6f3ea',bg:'#33211c',glow:.6});b.box(0,3.26,2.5,5,.12,.06,RUST,'matte')})}
function square(b,g,strip,halos){
 DECKS.forEach(([u,v,l],i)=>{const mid=v+l/2,y=g(u,mid);b.at(u,y,mid,0,()=>{
  b.box(0,-.5,0,1.7,.72,l-.7,'#8f8f8a','stone');const n=Math.round(l/.3);for(let k=0;k<n;k++)b.box(0,.34,-l/2+(k+.5)*l/n,2.4,.09,l/n-.025,k%3?LARCH:'#b48a61','wood');for(const s of[-1,1])b.box(s*1.0,.22,0,.12,.12,l-.3,'#6b5140','wood');
  if(i%2===0)for(const z of[-l/2+1.6,l/2-3.2])b.at(-.75,.43,z,0,()=>{for(let k=0;k<5;k++)b.box(0,.06+k*.13,0,.05,.115,2.4,LARCH,'wood');for(const e of[-1,1])b.box(.02,0,e*.95,.05,.68,.07,'#6b5140','wood')},1,0,.32)});
  strip.at(u,y,mid,0,()=>{for(const s of[-1,1])strip.box(s*.9,.12,0,.07,.09,l-.6,'#fff');for(const s of[-1,1])strip.box(0,.12,s*(l/2-.32),1.8,.09,.07,'#fff')});halos.push([u,y+.05,mid,6.4,l+4])});
 if(FRAMES){const[u,v,n,sp]=FRAMES,H=6.6,y=g(u,v+(n-1)*sp/2);b.at(u,y,v,0,()=>{for(let i=0;i<n;i++){for(const s of[-1,1])post(b,s*4.5,i*sp,H,RUST);truss(b,-4.8,4.8,H,.8,i*sp,RUST);for(const s of[-1,1])b.tube([[s*4.3,H-1.5,i*sp],[s*3,H,i*sp]],.06,RUST,'matte',4)}
   for(const s of[-1,1]){b.box(s*4.5,H+.95,(n-1)*sp/2,.3,.45,(n-1)*sp+1.4,RUST,'matte');b.box(s*4.5,H+1.4,(n-1)*sp/2,.09,.1,(n-1)*sp+1.4,'#8b8984','metal')}});
  strip.at(u,y,v,0,()=>{for(let i=0;i<n;i++)for(const s of[-1,1])strip.box(s*4.5,.3,i*sp-.17,.08,H-.9,.05,'#fff')})}}
const HUE='.5+.5*cos(6.2832*(T*.022+P.x*.013+P.z*.009+vec3(0.,.33,.67)))';
export default {id:'schiffbau',name:'Schiffbau und Puls 5',x:-1459,z:-1780,radius:900,hide:[{id:'ECC7D96E'}],
 build(ctx,kit){const{THREE}=kit,b=new kit.Builder(),strip=new kit.Builder(),halos=[],w=ctx.world,y0=w.terrain(-1459,-1780);
  const g=(u,v)=>w.terrain(-1459+X0+u*CA-v*SA,-1780+Z0+u*SA+v*CA)-y0;
  b.at(X0,0,Z0,-A,()=>{hall(b);puls(b)});strip.at(X0,0,Z0,-A,()=>b.at(X0,0,Z0,-A,()=>square(b,g,strip,halos)));
  const G=b.build(),sm=kit.patch(new THREE.MeshStandardMaterial({color:'#d8dcdc',roughness:.4}),{emit:`{vec3 P=wp;float T=uTime;totalEmissiveRadiance+=(${HUE})*(.08+uNight*2.6);}`});
  for(const q of Object.values(strip.geometries()))G.add(new THREE.Mesh(q,sm));
  // coloured shine on the paving round each deck, only after dark
  const hm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-3,uniforms:{uNight:kit.U.night,uTime:kit.U.time},
   vertexShader:'attribute vec4 e;varying vec4 q;varying vec3 P;void main(){q=e;vec4 p=modelMatrix*vec4(position,1.);P=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
   fragmentShader:`uniform float uNight,uTime;varying vec4 q;varying vec3 P;void main(){float T=uTime;vec2 d=max(abs(q.xy)-q.zw+vec2(2.),0.);float k=max(0.,1.-length(d)/2.);gl_FragColor=vec4((${HUE})*k*k*.42*uNight,1.);}`});
  const pos=[],e=[];for(const[u,y,v,W,l]of halos)for(const[s,t]of[[-1,1],[1,1],[1,-1],[-1,1],[1,-1],[-1,-1]]){const U=u+s*W/2,V=v+t*l/2;pos.push(X0+U*CA-V*SA,y,Z0+U*SA+V*CA);e.push(s*W/2,t*l/2,W/2,l/2)}
  const hg=new THREE.BufferGeometry();hg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));hg.setAttribute('e',new THREE.Float32BufferAttribute(e,4));const hmesh=new THREE.Mesh(hg,hm);hmesh.renderOrder=2;G.add(hmesh);return G}};
