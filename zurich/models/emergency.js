// Police estate, ambulance and fire engine. The estate and the high-roof van borrow the bodywork of models/cars.js and models/vans.js;
// the fire engine is built here. The livery is one picture per vehicle, projected onto the paint from both sides, front, back and top,
// so stripes and lettering follow every curve and read the right way round on either flank. Metres; the front looks towards -z.
import cars from './cars.js';
import vans from './vans.js';
const PI=Math.PI,F='"Helvetica Neue",Arial,sans-serif',DARK='#15181a',TRIM='#24272a',STEEL='#b9bfc4',BLUE='#1a4fff',NAVY='#17305f';
const mix=(a,b,t)=>a+(b-a)*t;
/** blue lights: a triple blink, left and right in turn; the same numbers run in the shader */
export const flash=(t,side)=>{const u=(t*1.7+(side>0?.5:0))%1;return u<.08||u>.13&&u<.21||u>.26&&u<.34?1:0};
/** where the lights sit, for the halos of systems/emergency.js */
export const LIGHTS={police:[[-.45,1.6,-.1],[.45,1.6,-.1],[-.28,.6,-2.5],[.28,.6,-2.5]],ambulance:[[-.55,2.7,-.5],[.55,2.7,-.5],[-.3,.9,-3],[.3,.9,-3],[-.72,2.66,2.62],[.72,2.66,2.62]],fire_engine:[[-.8,2.97,-3.05],[.8,2.97,-3.05],[-.62,.86,-4.12],[.62,.86,-4.12],[-1.02,3.2,3.75],[1.02,3.2,3.75]]};
let shared;
function common(kit){if(shared)return shared;const{THREE,patch}=kit,M=o=>new THREE.MeshStandardMaterial({vertexColors:true,...o});
 return shared={blue:patch(M({roughness:.18,metalness:.1}),{vhead:'varying float lx;\n',vert:'lx=position.x;',head:'varying float lx;\n',emit:'{float u=fract(uTime*1.7+(lx>0.?.5:0.));float f=step(u,.08)+step(.13,u)*step(u,.21)+step(.26,u)*step(u,.34);totalEmissiveRadiance+=vColor.rgb*.12+(vColor.rgb*5.+vec3(.12,.3,.5))*f;}'}),
  smoke:patch(M({roughness:.05,metalness:.35,transparent:true,opacity:.6,depthWrite:false}),{rough:'diffuseColor.a=mix(diffuseColor.a,.95,pow(1.-abs(dot(normalize(cameraPosition-wp),normalize(wn))),3.));'})}}
/** paint that carries a picture. o: L length, H height, B width of the front and back pictures, base colour, side/rear/front/top(draw tools) */
function livery(kit,o){const{THREE,patch}=kit,{L,H,B}=o,CW=1536,S=CW/L,CH=Math.ceil((3*H+B)*S),c=document.createElement('canvas');c.width=CW;c.height=CH;const g=c.getContext('2d');g.fillStyle=o.base;g.fillRect(0,0,CW,CH);g.textBaseline='middle';g.textAlign='center';
 const tools=(X,Y)=>{const k={g,S,X,Y,poly(p,col){g.fillStyle=col;g.beginPath();p.forEach(([a,b],i)=>i?g.lineTo(X(a),Y(b)):g.moveTo(X(a),Y(b)));g.closePath();g.fill()},rect(a,b,y0,y1,col){k.poly([[a,y0],[b,y0],[b,y1],[a,y1]],col)},
  text(s,a,y,h,col,{w=800,it='',max,mirror}={}){g.save();g.translate(X(a),Y(y));if(mirror)g.scale(-1,1);g.font=`${it} ${w} ${h/.72*S}px ${F}`;g.fillStyle=col;max?g.fillText(s,0,h*.05*S,max*S):g.fillText(s,0,h*.05*S);g.restore()},
  /** arms of Zurich: silver over blue, parted slantwise */
  shield(a,y,w){const x=X(a)-w*S/2,t=Y(y)-w*.6*S,W=w*S,h=w*1.2*S;g.save();g.beginPath();g.moveTo(x,t);g.lineTo(x+W,t);g.lineTo(x+W,t+h*.55);g.quadraticCurveTo(x+W,t+h*.86,x+W/2,t+h);g.quadraticCurveTo(x,t+h*.86,x,t+h*.55);g.closePath();g.save();g.clip();g.fillStyle='#fff';g.fillRect(x,t,W,h);g.fillStyle='#1d5fae';g.beginPath();g.moveTo(x,t);g.lineTo(x+W,t+h);g.lineTo(x,t+h);g.fill();g.restore();g.lineWidth=.008*S;g.strokeStyle='#1a1c20';g.stroke();g.restore()},
  star(a,y,r){g.save();g.translate(X(a),Y(y));g.scale(r*S,r*S);for(const[e,col]of[[.07,'#fff'],[0,'#1756a8']]){g.fillStyle=col;for(let i=0;i<3;i++){g.save();g.rotate(i*PI/3);g.fillRect(-.24-e,-.95-e,.48+2*e,1.9+2*e);g.restore()}}g.strokeStyle='#fff';g.lineWidth=.09;g.lineCap='round';g.beginPath();g.moveTo(0,-.72);g.lineTo(0,.74);g.stroke();g.lineWidth=.075;g.beginPath();for(let i=0;i<=40;i++){const q=i/40,x=Math.sin(q*PI*4)*.17*(1-.35*q),yy=-.55+1.1*q;i?g.lineTo(x,yy):g.moveTo(x,yy)}g.stroke();g.restore()},
  /** slanted warning stripes, falling outwards from the middle */
  chevron(a,b,y0,y1,c1,c2,st=.2){g.save();g.beginPath();g.rect(X(a),Y(y1),X(b)-X(a),Y(y0)-Y(y1));g.clip();k.rect(a,b,y0,y1,c1);const h=y1-y0;for(const s of[-1,1])for(let i=-6;i<16;i+=2)k.poly([[s*i*st,y1],[s*(i+1)*st,y1],[s*((i+1)*st+h),y0],[s*(i*st+h),y0]].map(p=>[s>0?Math.max(0,p[0]):Math.min(0,p[0]),p[1]]),c2);g.restore()},
  pane(a,b,y0,y1){k.rect(a,b,y0,y1,'#11151a');k.rect(a+.03,b-.03,y0+.03,y1-.03,'#27323a');k.rect(a+.03,b-.03,y0+.03,mix(y0,y1,.66),'#aeb9bd')},
  plate(a,y,n){g.fillStyle='#f4f4f0';g.fillRect(X(a)-.25*S,Y(y)-.06*S,.5*S,.12*S);k.text('ZH·'+n,a,y,.07,'#101214',{w:600,max:.44})}};return k};
 const put=(x,y,w,h,k,f)=>{if(!f)return;g.save();g.beginPath();g.rect(x*S,y*S,w*S,h*S);g.clip();f(k);g.restore()};
 for(const s of[1,-1]){const oy=s>0?0:H;put(0,oy,L,H,tools(z=>(s>0?L/2-z:z+L/2)*S,y=>(oy+H-y)*S),o.side)}
 put(0,2*H,B,H,tools(x=>(x+B/2)*S,y=>(3*H-y)*S),o.rear);put(B,2*H,B,H,tools(x=>(B*1.5-x)*S,y=>(3*H-y)*S),o.front);
 // seen from ahead: x across, distance from the tail upwards
 if(o.top){g.save();g.translate(0,3*H*S);g.beginPath();g.rect(0,0,CW,B*S);g.clip();g.transform(0,-1,-1,0,CW,B*S);o.top(tools(x=>(B/2-x)*S*-1+B*S,z=>(L/2-z)*S*1),g);g.restore()}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const n=v=>v.toFixed(5),l2=n(L/2),b=n(B),b2=n(B/2),h=n(H);
 return patch(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.26,metalness:.08}),{uniforms:{uLiv:{value:t}},vhead:'varying vec3 lp;varying vec3 ln;\n',vert:'lp=position;ln=normal;',head:'varying vec3 lp;varying vec3 ln;uniform sampler2D uLiv;\n',
  color:`{vec3 a=abs(ln);vec2 k=vec2(${n(S/CW)},${n(S/CH)});vec2 sd=vec2(ln.x>0.?${l2}-lp.z:lp.z+${l2},(ln.x>0.?${h}:2.*${h})-lp.y)*k,fr=vec2(ln.z>0.?lp.x+${b2}:${b}+${b2}-lp.x,3.*${h}-lp.y)*k,up=vec2(lp.z+${l2},3.*${h}+lp.x+${b2})*k;
   vec3 cs=texture2D(uLiv,vec2(sd.x,1.-sd.y)).rgb,cf=texture2D(uLiv,vec2(fr.x,1.-fr.y)).rgb,cu=texture2D(uLiv,vec2(up.x,1.-up.y)).rgb;diffuseColor.rgb*=ln.y>max(a.x,a.z)?cu:a.x>a.z*.8?cs:cf;}/*${o.id}*/`,emit:'totalEmissiveRadiance+=diffuseColor.rgb*uNight*.035;'})}

/** skin over stations along half the outline (nose middle to tail middle) and rows from bottom to top; cell(i,j) names the material */
function loft(B,THREE,P,cell,col='#ffffff',inner){const n=P.length,m=P[0].length,g=new THREE.BufferGeometry(),ix=[];g.setAttribute('position',new THREE.Float32BufferAttribute(P.flat(2),3));for(let i=0;i+1<n;i++)for(let j=0;j+1<m;j++){const a=i*m+j,b=a+m,c=b+1,d=a+1;ix.push(a,d,c,a,c,b)}g.setIndex(ix);g.computeVertexNormals();const N=g.attributes.normal;
 const by={};for(let i=0;i+1<n;i++)for(let j=0;j+1<m;j++){const k=cell(i,j);if(k)(by[k]??=[]).push(...ix.slice((i*(m-1)+j)*6,(i*(m-1)+j)*6+6))}
 const emit=(L,key,colr,s,inv)=>{const p=[],q=[];for(let t=0;t<L.length;t+=3)for(const e of (s<0)!==!!inv?[0,2,1]:[0,1,2]){const v=L[t+e],[x,y,z]=P[v/m|0][v%m],f=inv?-1:1,nx=x<1e-4?0:N.getX(v);p.push(s*(inv?x*.972:x),y,z+(inv?(z<-3?.03:-.03):0));q.push(s*nx*f,N.getY(v)*f,N.getZ(v)*f)}const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(p,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(q,3));B.geo(G,colr,key)};
 for(const k in by)for(const s of[1,-1]){emit(by[k],k,k==='smoke'?'#26323a':k==='matte'?DARK:col,s);if(inner&&k!=='smoke')emit(by[k],'matte','#33373b',s,true)}
 const R=P.map(q=>q[m-1]),mid=[0,R[0][1]+.02,(R[0][2]+R.at(-1)[2])/2];for(let i=0;i+1<n;i++){const a=R[i],b=R[i+1];B.face([a,mid,b],col,'liv');B.face([[-b[0],b[1],b[2]],mid,[-a[0],a[1],a[2]]],col,'liv')}}
/** outline with rounded corners: rows [y, nose z, half width], side stations {z,e: lowest height}, tail z */
const outline=(rows,side,back,r,bow=0,n=4)=>{const ST=[...[0,.36,.68].map(f=>({f})),...Array.from({length:n+1},(_,i)=>({a:i/n*PI/2})),...side,...Array.from({length:3},(_,i)=>({b:i/2*PI/2})),{m:1}];
 return{ST,P:ST.map(s=>rows.map(([y,z0,w])=>{const c=x=>bow*(x/w)**2;if(s.f!==undefined)return[s.f*w,y,z0+c(s.f*w)];if(s.a!==undefined){const x=w-r+r*Math.sin(s.a);return[x,y,z0+c(x)*Math.cos(s.a)+r*(1-Math.cos(s.a))]}if(s.b!==undefined)return[w-.06+.06*Math.cos(s.b),y,back-.06+.06*Math.sin(s.b)];if(s.m)return[0,y,back];return[w,Math.max(y,s.e||0),Math.max(s.z,z0+r)]}))}};
const crew=(B,x,y,z,o={})=>{const{coat='#1d2740',hair='#3b2a1e',helmet,cap}=o;B.at(x,y,z,0,()=>{B.geo(new B.T.SphereGeometry(1,9,6),coat,'matte',new B.T.Matrix4().makeScale(.23,.33,.15));B.sphere(0,.44,-.02,.105,'#c99a7c','matte',9);if(helmet)B.dome(0,.45,-.02,.15,helmet,'paint',10,.95).cyl(0,.44,-.03,.165,.15,.03,helmet,'paint',10);else B.dome(0,.46,0,.118,cap||hair,'matte',9,.95);if(o.vest)B.box(0,.02,-.02,.4,.07,.3,o.vest,'matte')})};
/** roof bar with blue modules at both ends */
const bar=(B,x,y,z,w,d,h,mid='#e8eaec')=>{B.at(x,y,z,0,()=>{B.box(0,-.05,0,w*.8,.06,d*.6,DARK,'matte').box(0,0,0,w,.03,d,'#1b1e21','paint');const e=w*.36;for(const s of[-1,1]){B.box(s*(w-e)/2,.03,0,e,h,d*.86,BLUE,'blue').box(s*(w/2-.012),.03,0,.03,h+.004,d*.9,'#1b1e21','paint').box(s*(w/2-e*.5),.03,0,.014,h+.003,d*.88,'#1b1e21','paint')}B.box(0,.03,0,w-2*e-.02,h*.9,d*.84,mid,'paint').box(0,.03+h,0,w,.018,d,'#1b1e21','paint')})};
const lamp=(B,x,y,z,w=.15,h=.06)=>B.box(x,y-.012,z+.012,w+.03,h+.024,.03,DARK,'paint').box(x,y,z,w,h,.034,BLUE,'blue');

const mk={
 police(kit,B){const L=4.93,OR='#f26a1b',BL='#1b4f9c';
  const m=livery(kit,{id:'police',L,H:1.6,B:2.3,base:'#f3f5f5',side(k){k.poly([[-2.5,.5],[2.5,.5],[2.5,.76],[-1.9,.76]],BL);k.poly([[-2.5,.43],[2.5,.43],[2.5,.475],[-2.5,.475]],OR);k.poly([[-1.75,.785],[2.5,.785],[2.5,.825],[-1.68,.825]],OR);
    k.text('POLIZEI',.1,.63,.19,'#ffffff',{it:'italic',max:1.7});k.text('Stadtpolizei Zürich',.55,.885,.058,BL,{w:700});k.text('117',1.98,.905,.085,BL,{it:'italic'});k.shield(-.86,.9,.085)},
   rear(k){k.rect(-1.15,1.15,.5,.76,BL);k.chevron(-1.15,1.15,.3,.44,OR,'#f3f5f5',.13);k.rect(-1.15,1.15,.785,.815,OR);k.text('POLIZEI',0,.885,.1,BL,{it:'italic'})},front(k){k.rect(-1.15,1.15,.3,.36,OR)},
   top(k){k.text('POLIZEI',0,-1.72,.2,BL,{it:'italic',max:1.15});k.rect(-1.1,1.1,-1.98,-1.94,OR)}});
  bar(B,0,1.5,-.08,1.16,.27,.09);for(const s of[-1,1])lamp(B,s*.28,.57,-2.475,.13,.05);B.box(0,1.545,.062,.2,.05,.01,OR,'glow');B.tube([[.3,1.45,1.5],[.3,1.85,1.68]],.006,DARK,'matte',4);
  crew(B,-.4,1.0,.0,{cap:'#1c2748',vest:'#e9f03a'});crew(B,.4,1.0,.02,{hair:'#6b4a2b',vest:'#e9f03a'});
  return{base:cars.make(kit,'car',4),liv:m}},
 ambulance(kit,B){const L=5.93,YE='#f6c400',RD='#d8291c';
  const m=livery(kit,{id:'ambulance',L,H:2.75,B:2.5,base:YE,side(k){k.rect(-3,3,.72,1.06,'#ffffff');k.rect(-3,3,.75,1.03,RD);for(let z=-2.9;z<3;z+=.5)k.poly([[z,.75],[z+.12,.75],[z+.4,1.03],[z+.28,1.03]],'#ffffff');
    k.rect(-.62,2.1,.75,1.03,RD);k.text('Schutz & Rettung Zürich',.76,.89,.125,'#ffffff',{w:700,max:2.55});
    k.pane(-.66,.3,1.3,1.86);k.pane(1.42,2.5,1.3,1.86);k.star(.86,1.58,.31);k.text('AMBULANZ',1.15,2.18,.26,RD,{max:2.7});k.rect(-1.55,-.86,.75,1.03,RD);k.text('144',-1.27,.885,.17,'#ffffff');k.shield(-1.35,1.115,.09)},
   rear(k){k.chevron(-1.25,1.25,.45,1.0,RD,YE,.17);for(const s of[-1,1])k.pane(s*.42-.31,s*.42+.31,1.34,1.92);k.text('AMBULANZ',0,2.2,.15,RD);k.star(-.45,1.17,.13);k.text('144',.42,1.17,.17,RD)},
   front(k){k.rect(-1.25,1.25,.44,.5,RD);k.text('AMBULANZ',0,2.2,.17,RD)},
   top(k){k.text('AMBULANZ',0,-2.56,.19,RD,{mirror:true,max:1.25});k.star(0,1.2,.6)}});
  bar(B,0,2.61,-.5,1.5,.3,.11,'#f7f7f2');for(const s of[-1,1]){lamp(B,s*.3,.87,-2.99,.16,.06);B.box(s*.72,2.6,2.62,.26,.03,.2,DARK,'paint').box(s*.72,2.63,2.62,.22,.09,.16,BLUE,'blue');B.box(s*.86,2.44,1.9,.05,.06,.3,'#eef0f0','glow')}
  B.box(0,2.62,1.2,.7,.12,.6,'#e6e8e8','paint');crew(B,-.46,1.42,-1.0,{coat:'#d8291c',vest:'#eef03c'});crew(B,.46,1.42,-1.0,{coat:'#d8291c',vest:'#eef03c',hair:'#a4773f'});
  return{base:vans.make(kit,'van',0),liv:m}},
 fire_engine(kit,B){const L=8.1,RE='#bf1418',YE='#e8ea2e',{THREE}=kit,W=1.25,c1=-2.62,c2=2.03,R=.48;
  const SH=[[-.55,.36],[.46,1.36],[1.5,2.56],[2.7,3.86]],lo=i=>i===2?1.2:.6;
  const m=livery(kit,{id:'fire',L,H:3.3,B:2.6,base:RE,side(k){k.rect(-4.1,4.1,1.12,1.4,'#ffffff');k.rect(-4.1,4.1,1.15,1.37,YE);
    SH.forEach(([a,b],i)=>{for(let y=lo(i);y<2.52;y+=.096){const v=y>1.1&&y<1.38;k.rect(a,b,y,y+.1,v?YE:'#b4babd');k.rect(a,b,y,y+.018,v?'#a9ab2a':'#6d7376');k.rect(a,b,y+.074,y+.09,v?'#f4f680':'#dde1e3')}});
    k.text('FEUERWEHR',1.65,2.785,.25,'#ffffff',{max:3.6});k.text('118',-1.35,1.255,.19,RE);k.text('Schutz & Rettung',-2.62,1.255,.085,RE,{w:800,max:1.0});k.text('Zürich',-1.36,.86,.12,'#ffffff',{w:700});k.shield(-1.36,.66,.12);k.rect(-4.1,4.1,.5,.545,'#ffffff')},
   rear(k){k.chevron(-1.3,1.3,.5,1.12,RE,YE,.24);k.text('FEUERWEHR',0,2.8,.2,'#ffffff');for(let y=1.2;y<2.5;y+=.096){k.rect(-.74,.74,y,y+.1,'#b4babd');k.rect(-.74,.74,y,y+.018,'#6d7376');k.rect(-.74,.74,y+.074,y+.09,'#dde1e3')}k.text('118',-1.0,1.42,.12,'#ffffff');k.shield(1.0,1.42,.17);k.plate(0,.62,'721 904')},
   front(k){k.rect(-1.3,1.3,.79,.85,'#ffffff');k.text('FEUERWEHR',0,1.25,.15,'#ffffff');k.rect(-1.3,1.3,.42,.5,'#ffffff');k.plate(0,.66,'721 904')}});
  // crew cab
  const arch=[0,.13,.3,.5,.7,.87,1].map(a=>({z:c1-.6*Math.cos(a*PI),e:.48+.6*Math.sin(a*PI)})),rows=[[.4,-3.97,1.2],[.48,-4.03,1.24],[.78,-4.03,W],[.98,-4.01,W],[1.36,-3.97,W],[1.45,-3.94,W],[1.9,-3.86,1.24],[2.3,-3.77,1.225],[2.46,-3.7,1.21],[2.64,-3.56,1.17],[2.74,-3.38,1.08],[2.79,-3.14,.94]];
  const o=outline(rows,[{z:-3.4},...arch,{z:-1.9},{z:-1.0}],-.74,.3,.07),i0=o.ST.findIndex(s=>s.z===-3.4),i1=o.ST.findIndex(s=>s.z===-1.9);
  loft(B,THREE,o.P,(i,j)=>{const g=j>=5&&j<7;if(g&&(i<5||i>=i0&&i<i1-1||i===i1))return'smoke';if(g&&(i===i1-1))return'matte';if(j===4&&i<6)return'matte';return j<1?'matte':'liv'},'#ffffff',true);
  B.box(0,1.12,-2.35,2.36,.06,3.1,'#25282b').box(0,1.18,-3.6,2.2,.3,.42,'#202326').box(0,.5,-2.35,1.72,.62,3.1,'#141617').torus(-.6,1.62,-3.3,.2,.018,DARK,'matte',14);
  for(const[x,z,k]of[[-.62,-2.75,'#e9ecec'],[.62,-2.75,'#f0d21c'],[-.62,-1.35,'#f0d21c'],[.62,-1.35,'#f0d21c']]){B.box(x,1.18,z+.05,.5,.28,.46,'#3a3f45').box(x,1.4,z+.27,.48,.75,.12,'#3a3f45');crew(B,x,1.68,z+.05,{coat:'#2a2c30',vest:'#e8ea2e',helmet:k})}
  for(const s of[-1,1])for(const[c,z]of[[c1,0],[c2,1]]){B.tube([.0,.13,.3,.5,.7,.87,1].map(a=>z?[s*1.24,.5+.6*Math.sin(a*PI),c-.61*Math.cos(a*PI)]:[s*1.25,.48+.61*Math.sin(a*PI),c-.61*Math.cos(a*PI)]),.028,TRIM,'matte',5);
   B.at(s*1.215,R,c,0,()=>{B.lathe(0,0,0,[[.3,-.3],[R-.03,-.3],[R,-.26],[R,-.05],[R-.03,-.005],[.31,0]],'#17181a','matte',22).lathe(0,0,0,[[.31,0],[.29,z?-.12:.015],[.17,z?-.13:.045],[.15,z?-.02:.075],[.001,z?-.01:.085]],STEEL,'metal',18);B.ring(8,.21,()=>B.cyl(0,z?-.13:.04,0,.018,.018,.03,'#6d7376','metal',5))},1,0,-s*PI/2)}
  // doors: gaps, handles, steps, mirrors
  for(const s of[-1,1]){const x=s*1.253;for(const[z,a,b]of[[-3.42,1.12,2.42],[-1.96,.55,2.42],[-.94,.55,2.42]])B.box(x,a,z,.008,b-a,.014,DARK);B.box(x,2.41,-2.18,.008,.012,2.48,DARK);for(const z of[-2.12,-1.78])B.box(s*1.265,1.44,z,.03,.035,.2,DARK,'paint');for(const z of[-3.42,-1.84,-1.04])B.tube([[s*1.29,1.5,z],[s*1.29,2.2,z]],.013,'#e9d52a','paint',5);
   B.box(s*1.16,.4,-1.42,.2,.07,.9,'#8b9297','metal');B.tube([[s*1.18,2.42,-3.62],[s*1.43,2.4,-3.9],[s*1.43,1.75,-3.9],[s*1.2,1.6,-3.72]],.016,DARK,'matte',5);B.box(s*1.44,1.86,-3.9,.21,.44,.12,DARK,'paint').box(s*1.44,1.89,-3.835,.17,.38,.01,'#93a5af','metal').box(s*1.44,1.6,-3.9,.2,.2,.11,DARK,'paint');
   // lamps, flashers, tail
   B.box(s*.93,.53,-4.0,.44,.23,.1,'#14181b','paint').box(s*1.0,.57,-4.03,.17,.14,.06,'#eef4f8','light').box(s*.8,.57,-4.03,.15,.12,.06,'#cfdbe2','glow').box(s*.93,.545,-4.04,.4,.012,.05,'#ffffff','light');lamp(B,s*.62,.86,-4.055,.18,.07);
   B.box(s*1.08,.62,4.02,.18,.42,.05,DARK,'paint').box(s*1.08,.88,4.03,.14,.12,.05,'#c01018','light').box(s*1.08,.76,4.03,.14,.1,.05,'#d97a14','paint').box(s*1.08,.65,4.03,.14,.09,.05,'#e4e2dc','paint');for(const z of[-.6,1.42,3.93])B.box(s*1.262,.95,z,.012,.05,.09,'#f09a20','glow');
   B.box(s*1.02,3.07,3.75,.22,.04,.22,DARK,'paint').cyl(s*1.02,3.11,3.75,.09,.08,.15,BLUE,'blue',12);
   // lockers with roller shutters
   SH.forEach(([a,b],i)=>{const z=(a+b)/2,w=b-a,y=lo(i);B.box(s*1.235,y-.03,z,.05,2.52-y+.06,w+.07,'#23272a','matte').box(s*1.24,y,z,.052,2.52-y,w,'#ffffff','liv').box(s*1.272,y+.05,z,.02,.03,w*.72,'#3a3f43','metal')});
   B.box(s*1.24,2.98,1.65,.05,.09,4.6,'#c4c9cc','metal')}
  B.box(0,.93,-4.0,1.05,.2,.07,DARK,'matte');for(let i=0;i<4;i++)B.box(0,.95+i*.045,-4.04,1.0,.012,.02,'#8b9297','metal');
  for(const x of[-.75,.15])B.tube([[x,1.44,-3.97],[x+.55,1.6,-3.925]],.012,DARK,'matte',4);
  // body
  const b=outline([[1.1,-.66,1.24],[1.14,-.66,1.245],[2.9,-.66,1.245],[2.98,-.65,1.23],[3.03,-.6,1.18]],[{z:1},{z:3}],4,.06);loft(B,THREE,b.P,()=>'liv');B.box(0,.5,.375,2.44,.62,2.07,'#ffffff','liv').box(0,.5,3.33,2.44,.62,1.34,'#ffffff','liv').box(0,.55,c2,1.7,.56,1.3,'#111314').box(0,.38,1.6,.9,.2,4.6,'#1a1c1e').box(0,.6,-.7,2.2,2,.1,'#1a1c1e');
  B.box(0,1.17,3.985,1.55,1.38,.04,'#23272a').box(0,1.2,3.99,1.48,1.32,.045,'#ffffff','liv').box(0,1.25,4.02,1.0,.03,.02,'#3a3f43','metal').box(0,.4,4.03,2.4,.1,.12,'#3a3f43','metal');
  // roof: ladder, suction hoses, monitor, hatch
  for(const k of[-.23,.23])B.box(.55+k,3.16,1.6,.04,.09,4.7,'#d3d7d9','metal');B.row(16,0,0,.29,i=>B.box(.55,3.19,-.6,.44,.03,.03,'#d3d7d9','metal'));for(const z of[-.1,1.6,3.3])B.box(.55,3.04,z,.7,.12,.06,'#3a3f43','metal');
  for(const x of[-.55,-.72])B.tube([[x,3.14,-.2],[x,3.14,2.4]],.065,'#23262a','matte',8);B.box(-.62,3.03,3.0,.5,.05,.5,'#8b9297','metal').cyl(-.62,3.08,3.0,.06,.05,.22,RE,'paint',10).tube([[-.62,3.3,3.05],[-.62,3.42,2.5]],.045,RE,'paint',8).cyl(-.1,2.79,-1.7,.26,.25,.05,'#2a2d30','matte',14);
  for(const s of[-1,1])bar(B,s*.68,2.83,-3.05,.86,.28,.12,'#1b4dff');B.tube([[0,2.78,-2.6],[0,3.5,-2.45]],.008,DARK,'matte',4);
  return{liv:m}}};
export default{id:'emergency',provides:['police','ambulance','fire_engine'],variants:{police:1,ambulance:1,fire_engine:1},
 make(kit,name){const B=new kit.Builder();B.T=kit.THREE;const r=mk[name](kit,B),C=common(kit),own={liv:r.liv,blue:C.blue,smoke:C.smoke},parts=[];
  for(const p of r.base?.parts||[])parts.push(p.mat==='paint'?{...p,material:r.liv}:p);
  for(const[k,g]of Object.entries(B.geometries()))parts.push({geometry:g,material:own[k]||kit.MAT[k],mat:k==='smoke'?'pane':k});
  return{parts}}};
