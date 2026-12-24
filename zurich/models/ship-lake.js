// The two big ships of the lake: the paddle steamer Stadt Zürich (1909) and the motor ship Panta Rhei.
// Bow towards -z, y = 0 is the waterline. Variant 0 is for close by, variant 1 (no passengers, furniture or see-through glass) for far away.
import * as THREE from 'three';
import {MAT,patch,rng} from '../js/kit.js';
const PI=Math.PI,H=PI/2,W='#f4f2ea',CREAM='#efe6cd',TEAK='#a87848',VARN='#7d431c',GOLD='#d9a93a',RED='#9b2f27',BLUE='#1f5fa8',DARK='#2a2e31';
const mk=(o,p)=>patch(new THREE.MeshStandardMaterial({vertexColors:true,...o}),{vhead:'varying vec3 lp;\n',head:'varying vec3 lp;\n',...p,vert:'lp=position;'+(p.vert||'')});
let mats;const M=()=>mats??={
 hull:mk({roughness:.34},{color:'{float g=n3(lp*vec3(.7,.35,.7)),s=n3(vec3(lp.x*2.,lp.y*.4,lp.z*5.));diffuseColor.rgb*=.95+.06*g;float w=1.-smoothstep(.1,1.1,lp.y);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.8,.79,.7),w*s*.8);}'}),
 deck:mk({roughness:.72},{color:'{float x=lp.x/.13,f=abs(fract(x)-.5),far=clamp(1.-length(wp-cameraPosition)/35.,0.,1.);diffuseColor.rgb*=.84+.22*h31(vec3(floor(x),floor(lp.z/3.+h31(vec3(floor(x),1.,2.))*3.),3.));diffuseColor.rgb*=1.-.55*far*smoothstep(.42,.48,f)*step(.5,abs(wn.y));}'}),
 varn:mk({roughness:.25},{color:'diffuseColor.rgb*=.78+.4*n3(lp*vec3(11.,2.,11.));'}),
 inner:mk({roughness:.75},{emit:'totalEmissiveRadiance+=vColor.rgb*(.05+uNight*vec3(1.,.72,.42)*.75);'}),
 canvas:mk({roughness:.9,side:THREE.DoubleSide},{color:'diffuseColor.rgb*=.94+.08*n3(lp*6.);',emit:'totalEmissiveRadiance+=vColor.rgb*vec3(1.,.75,.45)*uNight*.16*step(wn.y,0.);'}),
 win:mk({roughness:.07,metalness:.5},{emit:'totalEmissiveRadiance+=vec3(1.,.72,.4)*uNight*(.45+.35*n3(lp*.8));'}),
 flag:mk({roughness:.85,side:THREE.DoubleSide},{vert:'{float a=1.-color.a;transformed.x+=(sin(uTime*4.6-position.z*2.6+position.y)*.17+sin(uTime*7.1-position.z*4.)*.05)*a;transformed.y-=a*a*.22;}'})};
const alias={paint:'hull'};
const parts=(b,signs)=>{const g=b.geometries(),m=M(),o=Object.entries(g).map(([k,geometry])=>({geometry,material:m[alias[k]||k]||MAT[k],mat:k}));if(signs?.length)o.push(lettering(signs));return{parts:o}};
/** all lettering of a ship on one picture */
function lettering(L){const c=document.createElement('canvas'),rh=128,g=c.getContext('2d');c.width=1024;c.height=rh*L.length;const P=[],N=[],T=[],I=[],v=new THREE.Vector3();
 const uniq=[];for(const e of L){let r=uniq.findIndex(u=>u.str===e.str&&u.color===e.color);if(r<0){r=uniq.push(e)-1;g.font=e.font||'700 84px Georgia,serif';g.textBaseline='middle';g.textAlign='center';g.fillStyle=e.color;let w=g.measureText(e.str).width;g.save();g.translate(512,rh*r+66);if(w>1000)g.scale(1000/w,1);if(e.edge){g.strokeStyle=e.edge;g.lineWidth=7;g.strokeText(e.str,0,0)}g.fillText(e.str,0,0);g.restore();e.w=Math.min(1000,w)+20}
  const s=e.size/62,w=uniq[r].w*s/2,h=54*s,u=uniq[r].w/2048,o=P.length/3,n=new THREE.Vector3(0,0,1).transformDirection(e.m);for(const[x,y]of[[-1,-1],[1,-1],[1,1],[-1,1]]){v.set(x*w,y*h,0).applyMatrix4(e.m);P.push(v.x,v.y,v.z);N.push(n.x,n.y,n.z);T.push(.5+x*u,1-(rh*r+64-y*54)/c.height)}I.push(o,o+1,o+2,o,o+2,o+3)}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(T,2));G.setIndex(I);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return{geometry:G,mat:'text',material:new THREE.MeshStandardMaterial({map:t,transparent:true,alphaTest:.3,roughness:.4,metalness:.1,emissiveMap:t,emissive:0xffffff,emissiveIntensity:.12,polygonOffset:true,polygonOffsetFactor:-2})}}
const sign=(S,b,str,x,y,z,ry,size,color,font,edge)=>S.push({str,size,color,font,edge,m:b.m.clone().multiply(new THREE.Matrix4().makeRotationY(ry).setPosition(x,y,z))});
/** smooth skin over a grid; the front is on the side of (du x dv) */
function grid(b,nu,nv,f,col,mat,flip){const P=[],I=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++)P.push(...f(i/nu,j/nv));for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,c=a+nv+1;flip?I.push(a,a+1,c,c,a+1,c+1):I.push(a,c,a+1,c,c+1,a+1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();b.geo(g,col,mat)}
/** hull form: shell(z,y) gives half width and the shift of stem and stern */
const hullForm=({bow,stern,hb,dy,rake,cntr,low,pow})=>(z,y)=>{const t=Math.max(0,(y+1)/(dy(z)+1)),k=1-Math.min(1,t),nb=Math.max(0,1-(z-bow)/9),ns=Math.max(0,1-(stern-z)/9);return[hb(z)*(low+(1-low)*Math.pow(t,pow)),y,z+k*rake*nb-k*cntr*ns*ns]};
const skin=(b,F,z0,z1,y0,y1,col,mat='hull',o=0,nz=40,ny=4,inside=false)=>{const f=q=>typeof q==='function'?q:()=>q;y0=f(y0);y1=f(y1);for(const s of[-1,1])grid(b,nz,ny,(u,v)=>{const z=z0+(z1-z0)*u,p=F(z,y0(z)+(y1(z)-y0(z))*v);return[s*Math.max(0,p[0]+o),p[1],p[2]]},col,mat,(s>0)!==inside)};
const strip=(b,z0,z1,w,y,col,mat,n=24,cam=0,nx=cam?6:1,flip=false)=>grid(b,n,nx,(u,v)=>{const z=z0+(z1-z0)*u,x=(v*2-1);return[x*w(z),(typeof y==='function'?y(z):y)+cam*(1-x*x),z]},col,mat,flip);
const ring=(z0,z1,w,n=30)=>{const r=[],l=[];for(let i=0;i<=n;i++){const z=z0+(z1-z0)*i/n;r.push([w(z),z]);l.unshift([-w(z),z])}return[...r,...l].reverse()};
const bar=(b,p,q,r,col,mat='hull')=>{const d=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],l=Math.hypot(...d);if(l<.01)return;const m=new THREE.Matrix4().compose(new THREE.Vector3((p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2),new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(...d).normalize()),new THREE.Vector3(1,1,1));b.geo(new THREE.CylinderGeometry(r,r,l,5,1,true),col,mat,m)};
/** railing: posts, thin bars and a wooden handrail */
const rail=(b,P,D,{h=1.05,col=W,top=VARN,bars=3,step=1.5,tm='varn'}={})=>{for(let i=1;i<P.length;i++){const a=P[i-1],c=P[i],l=Math.hypot(c[0]-a[0],c[2]-a[2]),n=Math.max(1,Math.round(l/(D?step:step*2)));for(let k=0;k<n;k++){const t=k/n,q=a.map((v,e)=>v+(c[e]-v)*t);bar(b,q,[q[0],q[1]+h,q[2]],.022,col)}
  const up=(p,y)=>[p[0],p[1]+y,p[2]];bar(b,up(a,h),up(c,h),.036,top,tm);if(D)for(let k=1;k<=bars;k++)bar(b,up(a,h*k/(bars+1)),up(c,h*k/(bars+1)),.011,col)}};
const edge=(z0,z1,w,y,s,n)=>Array.from({length:n+1},(_,i)=>{const z=z0+(z1-z0)*i/n;return[s*w(z),y,z]});
/** wall panel with one window, from p to q (seen from outside, left to right) */
function bay(b,p,q,y0,h,D,{sill=.8,head=.3,pad=.16,col=W,frame=VARN,arch=.16,door=false,back='#d9c39a',sash=1}={}){const l=Math.hypot(q[0]-p[0],q[1]-p[1]);b.at((p[0]+q[0])/2,y0,(p[1]+q[1])/2,Math.atan2(-(q[1]-p[1]),q[0]-p[0]),()=>{const w=l/2-pad,a=door?.04:sill,t=h-head,c=arch,k=[[-w,a],[w,a],[w,t-c],[w-c*.35,t-c*.35],[w-c,t],[-w+c,t],[-w+c*.35,t-c*.35],[-w,t-c]];
  b.slab([[-l/2,0],[l/2,0],[l/2,h],[-l/2,h]],0,.07,door?VARN:col,door?'varn':'hull',[k.slice().reverse()]);const gy=door?1:a;if(door)b.box(0,a,-.05,w*2,.96,.04,VARN,'varn').sphere(w-.12,1.05,0,.045,GOLD,'gold',6);
  b.box(0,gy,-.035,w*2,t-gy,.012,D?'#b9cfd2':'#26343b',D?'pane':'win');if(D){for(const s of[-1,1])b.box(s*(w-.025),gy,-.02,.05,t-gy-.05,.05,frame,'varn');b.box(0,gy,-.02,w*2,.05,.06,frame,'varn').box(0,t-.05,-.02,w*2-.2,.05,.05,frame,'varn');if(sash&&l>1.2)b.box(0,t-.48,-.02,w*2,.035,.04,frame,'varn')}})}
/** a passenger, about 260 triangles */
const SKIN=['#e6b995','#d8a07a','#a87350','#f0cbae'],TOP=['#b5383a','#2f5e92','#e9e4d6','#3c6b4c','#d9a441','#6f7a83','#263040','#c9778a','#8bb0c9'],LEG=['#2b3444','#4a4a48','#8b7b60','#23262b'],HAIR=['#3a2a1e','#191512','#a8834d','#c9c4ba','#6b4526'];
function person(b,x,y,z,ry,r,sit){const p=a=>a[r()*a.length|0],s=.93+r()*.12,t=p(TOP),l=p(LEG),k=p(SKIN),h=p(HAIR);b.at(x,y-(sit?.0:0),z,ry,()=>{const o=sit?.46:.84;if(sit){for(const e of[-1,1])b.box(e*.1,.42,.2,.15,.15,.46,l,'matte2').box(e*.1,0,.4,.12,.45,.13,l,'matte2')}else for(const e of[-1,1])b.cyl(e*.1,0,0,.07,.09,.86,l,'matte2',6);
  b.geo(new THREE.CylinderGeometry(.2,.15,.58,8),t,'matte2',new THREE.Matrix4().makeScale(1,1,.62).setPosition(0,o+.28,0));for(const e of[-1,1]){const f=r()<.4?.34:.1;b.tube([[e*.21,o+.52,0],[e*.26,o+.24,.05],[e*(f>.2?.12:.24),o+(f>.2?.3:.02),f]],.045,t,'matte2',5).sphere(e*(f>.2?.12:.24),o+(f>.2?.3:.0),f,.05,k,'matte2',5)}
  b.cyl(0,o+.55,0,.055,.05,.12,k,'matte2',6).sphere(0,o+.76,.01,.115,k,'matte2',8).geo(new THREE.SphereGeometry(.128,8,5,0,7,0,PI*.55),h,'matte2',new THREE.Matrix4().makeRotationX(-.35).setPosition(0,o+.775,-.012));if(r()<.25)b.cyl(0,o+.82,0,.2,.19,.02,CREAM,'matte2',10).cyl(0,o+.83,0,.12,.1,.09,CREAM,'matte2',8)},s)}
/** flag flying aft from a staff at x,y,z (y = lower edge); paint(u,v) gives the colour */
function flag(b,x,y,z,w,h,paint,n=24){const P=[],C=[],N=[],m=Math.round(n*h/w),c=new THREE.Color();for(let i=0;i<n;i++)for(let j=0;j<m;j++){c.set(paint((i+.5)/n,(j+.5)/m));for(const[a,e]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){const u=(i+a)/n;P.push(x,y+(j+e)/m*h,z+u*w);N.push(-1,0,0);C.push(c.r,c.g,c.b,1-u)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));b.geo(g,'#fff','flag');const a=g.attributes.color;for(let i=0;i<C.length;i++)a.array[i]=C[i]*255}
const SWISS=(u,v)=>{const x=Math.abs(u-.5),y=Math.abs(v-.5);return(x<.094&&y<.3125)||(y<.094&&x<.3125)?'#ffffff':'#d4161f'},ZURI=(u,v)=>v>u?'#ffffff':'#0f6cb5';
/** arms of the town: silver above, blue below, parted from lower left to upper right */
const arms=(b,x,y,z,ry,s)=>b.at(x,y,z,ry,()=>{const o=[[-.42,.5],[-.42,-.02],[-.3,-.32],[0,-.55],[.3,-.32],[.42,-.02],[.42,.5]].map(p=>[p[0]*s,p[1]*s]);b.slab(o.map(p=>[p[0]*1.16,p[1]*1.13]).reverse(),.02,.04,GOLD,'gold').slab(o.slice().reverse(),.035,.03,'#ffffff','hull');b.face([[-.42*s,-.02*s,.045],[-.3*s,-.32*s,.045],[.42*s,.5*s,.045],[-.3*s,-.32*s,.045],[0,-.55*s,.045],[.42*s,.5*s,.045],[0,-.55*s,.045],[.3*s,-.32*s,.045],[.42*s,.5*s,.045],[.3*s,-.32*s,.045],[.42*s,-.02*s,.045],[.42*s,.5*s,.045]],'#0f6cb5','hull')});
const buoy=(b,x,y,z,ry)=>b.at(x,y,z,ry,()=>{for(let i=0;i<8;i++)b.geo(new THREE.TorusGeometry(.3,.065,6,3,PI/4),i%2?'#f7f5ee':'#cf2a23','hull',new THREE.Matrix4().makeRotationZ(i*PI/4))});
const bench=(b,x,y,z,ry,l)=>b.at(x,y,z,ry,()=>{for(let i=0;i<3;i++)b.box(0,.43,-.14+i*.15,l,.03,.12,TEAK,'varn');for(let i=0;i<2;i++)b.box(0,.62+i*.17,-.27-i*.03,l,.11,.03,TEAK,'varn');for(const s of[-1,1])b.box(s*(l/2-.15),0,0,.05,.43,.36,W,'hull').box(s*(l/2-.15),.43,-.25,.05,.45,.04,W,'hull')});
const table=(b,x,y,z,cloth='#fbfaf4',m='inner')=>b.cyl(x,y,z,.05,.05,.7,DARK,m,6).box(x,y+.7,z,.85,.04,.85,cloth,m).cyl(x,y+.74,z,.05,.04,.14,'#e8b050',m,6);
const chair=(b,x,y,z,ry,c,m='inner')=>b.at(x,y,z,ry,()=>b.box(0,.4,0,.44,.08,.44,c,m).box(0,.48,-.2,.44,.45,.05,c,m).box(-.17,0,0,.04,.4,.38,DARK,m).box(.17,0,0,.04,.4,.38,DARK,m));
const bulbs=(b,p,q,sag,D)=>{const l=Math.hypot(q[1]-p[1],q[2]-p[2]),n=Math.round(l/(D?.9:1.8));let o=p;for(let i=1;i<=n;i++){const t=i/n,c=p.map((v,k)=>v+(q[k]-v)*t);c[1]-=sag*4*t*(1-t);bar(b,o,c,.012,DARK);if(i<n)b.sphere(c[0],c[1]-.06,c[2],D?.055:.09,'#ffd796','glow',5);o=c}};
const lamp=(b,x,y,z,c)=>b.box(x,y,z,.26,.3,.3,DARK,'hull').sphere(x+Math.sign(x)*.12,y+.15,z-.05,.11,c,'glow',8);

function paddle(b,D){const S=[],r=rng('stadt-zuerich'),ZC=.5;
 const hb=z=>z<-2?3.55*(1-Math.pow((-2-z)/27.5,2.2)):z>10?3.55*Math.sqrt(Math.max(0,1-Math.pow((z-10)/19.5,2.8))):3.55;
 const dy=z=>1.25+(z<-10?((-10-z)/19.5)**2*1.1:z>12?((z-12)/17.5)**2*.45:0),F=hullForm({bow:-29.5,stern:29.5,hb,dy,rake:1.1,cntr:3.4,low:.62,pow:.45});
 const gw=z=>{const d=Math.abs(z-ZC);return d<2.75?6.75:d<11.5?hb(z)+(6.75-hb(z))*(.5+.5*Math.cos((d-2.75)/8.75*PI)):hb(z)};
 // hull: dark below the waterline, white above, gilded lines
 skin(b,F,-29.5,29.5,-1,.14,'#5d2620','hull',0,48,3);skin(b,F,-29.5,29.5,.14,dy,W,'hull',0,48,4);skin(b,F,-29.5,29.5,.14,.22,DARK,'hull',.012,48,1);
 skin(b,F,-29.4,-11,z=>dy(z)-.24,z=>dy(z)-.17,GOLD,'gold',.015,24,1);skin(b,F,12,29.3,z=>dy(z)-.24,z=>dy(z)-.17,GOLD,'gold',.015,24,1);
 const bw=z=>dy(z)+.85;for(const[a,c]of[[-29.5,-14],[23,29.5]]){const G=(z,y)=>[hb(z),y,z];skin(b,G,a,c,dy,bw,W,'hull',0,24,1);skin(b,G,a,c,dy,bw,CREAM,'hull',-.07,24,1,true);for(const s of[-1,1]){const p=Array.from({length:21},(_,i)=>{const z=a+(c-a)*i/20;return[s*Math.max(0,hb(z)-.03),bw(z)+.02,z]});for(let i=1;i<21;i++)bar(b,p[i-1],p[i],.055,VARN,'varn')}}
 strip(b,-29.4,29.4,z=>Math.max(0,hb(z)-.02),z=>dy(z)+.01,TEAK,'deck',40);
 // the guard that carries the wheels
 b.prism(ring(-11,12,z=>gw(z)+.02,46),.92,.33,W,'hull');strip(b,-11,12,gw,1.275,TEAK,'deck',46);for(const s of[-1,1]){const p=edge(-10.5,11.5,z=>gw(z)+.03,1.08,s,44);for(let i=1;i<p.length;i++)bar(b,p[i-1],p[i],.05,GOLD,'gold');for(const z of[-6.5,-4.6,-2.6,3.6,5.6,7.5])bar(b,[s*3.1,.2,z],[s*(gw(z)-.25),.95,z],.07,W)}
 // portholes
 for(const s of[-1,1])for(const z of[-17,-15,-13.2,13.2,15,17,19,21]){const p=F(z,.72);b.at(s*(p[0]+.02),.72,p[2],s*H,()=>b.torus(0,0,.0,.19,.035,GOLD,'gold',12).geo(new THREE.CircleGeometry(.18,12),'#26343b','win'))}
 // main deck saloons, flush with the hull
 const h=2.42,wall=(z0,z1,n,o)=>{for(let i=0;i<n;i++){const a=z0+(z1-z0)*i/n,c=z0+(z1-z0)*(i+1)/n,y=Math.min(dy(a),dy(c))-.02;const q=typeof o==='function'?o(i):o||{};bay(b,[hb(c)-.02,c],[hb(a)-.02,a],y,3.62-y,D,{sill:.72+1.25-y,...q});bay(b,[-hb(a)+.02,a],[-hb(c)+.02,c],y,3.62-y,D,{sill:.72+1.25-y,...q})}};
 wall(-14,-6,5);wall(-6,-2.1,3,i=>({door:i===1,sill:1}));wall(3.1,7,3,i=>({door:i===1,sill:1}));wall(7,23,9);
 for(const[z,s]of[[-14,-1],[23,1]]){const w=hb(z)-.02,k=w*2/3;for(let i=0;i<3;i++){const x=-w+k*i;bay(b,s>0?[x,z]:[x+k,z],s>0?[x+k,z]:[x,z],dy(z)-.02,3.62-dy(z)+.02,D,{door:i===1,sill:.8})}}
 if(D){strip(b,-13.9,22.9,z=>hb(z)-.12,3.55,CREAM,'inner',16,0,1,true);strip(b,-13.9,22.9,z=>hb(z)-.1,z=>dy(z)+.03,'#6b2a26','inner',16);for(const z of[-6,7])b.box(0,1.27,z,6.6,2.3,.08,'#8a5528','inner');
  for(const z of[-12.4,-10.3,-8.2,9,11.1,13.2,15.3,17.4,19.5,21.4])for(const s of[-1,1]){const x=s*(hb(z)-1.25);table(b,x,dy(z)+.03,z);for(const e of[-1,1])b.box(x,dy(z)+.03,z+e*.8,1.3,.45,.45,'#a5322d','inner').box(x,dy(z)+.48,z+e*1.0,1.3,.5,.08,'#a5322d','inner');if(r()<.6)person(b,x+.2*s,dy(z)+.05,z+.75,PI,r,true)}for(let z=-12;z<22;z+=3.4)if(Math.abs(z)>6)b.sphere(0,3.4,z,.14,'#ffe2ad','inner',8)}
 // paddle boxes: fan of slots round the arms of the town
 for(const s of[-1,1]){const R=2.35,cy=1.25;grid(b,18,1,(u,v)=>{const a=PI*u;return[s*(3.45+3.27*v),cy+Math.sin(a)*R,ZC-Math.cos(a)*R]},W,'hull',s<0);for(const e of[-1,1])b.box(s*5.1,.42,ZC+e*R,3.3,.85,.05,W,'hull');
  b.at(s*6.74,cy,ZC,s*H,()=>{const o=[[-R,-.8],[R,-.8],[R,0]],holes=[];for(let i=1;i<=20;i++)o.push([Math.cos(i/20*PI)*R,Math.sin(i/20*PI)*R]);const n=11;for(let i=0;i<n;i++){const a=PI*(i+.17)/n,c=PI*(i+.83)/n,q=(t,k)=>[Math.cos(t)*k,Math.sin(t)*k];holes.push([q(a,1.12),q(a,2.0),q((a+c)/2,2.1),q(c,2.0),q(c,1.12)].reverse())}
    for(let i=0;i<6;i++){const x=-1.95+i*.69;holes.push([[x,-.62],[x+.45,-.62],[x+.45,-.12],[x,-.12]].reverse())}
    b.slab(o,.04,.08,W,'hull',holes).torus(0,0,.05,2.27,.05,GOLD,'gold',30,PI).torus(0,0,.05,1.05,.04,GOLD,'gold',24,PI).box(0,-.08,.05,4.6,.08,.05,GOLD,'gold');for(let i=0;i<n+1;i++){const a=PI*i/n;bar(b,[Math.cos(a)*1.1,Math.sin(a)*1.1,.05],[Math.cos(a)*2.2,Math.sin(a)*2.2,.05],.018,GOLD,'gold')}});arms(b,s*6.8,cy+.5,ZC,s*H,.88)}
 // upper deck
 const U=3.75,ub=z=>hb(z)+.1;b.prism(ring(-17,25,ub,40),3.6,.14,W,'hull').box(0,3.61,ZC,13.6,.14,4.5,W,'hull');strip(b,-16.95,24.95,z=>ub(z)-.05,U+.012,TEAK,'deck',30);b.box(0,3.74,ZC,13.5,.028,4.4,TEAK,'deck');
 for(const s of[-1,1]){for(const[a,c,n]of[[-17,ZC-2.25,9],[ZC+2.25,25,13]]){const p=edge(a,c,ub,3.68,s,24);for(let i=1;i<p.length;i++)bar(b,p[i-1],p[i],.03,GOLD,'gold');rail(b,edge(a,c,z=>ub(z)-.06,U,s,n),D)}
  rail(b,[[s*(ub(0)-.06),U,ZC-2.2],[s*6.72,U,ZC-2.2]],D);rail(b,[[s*(ub(0)-.06),U,ZC+2.2],[s*6.72,U,ZC+2.2]],D);b.box(s*6.74,U+.02,ZC,.07,.86,4.5,'#143f74','hull').box(s*6.74,U+.88,ZC,.12,.06,4.56,VARN,'varn');for(const y of[.09,.78])b.box(s*6.785,U+y,ZC,.02,.03,4.3,GOLD,'gold');sign(S,b,'STADT ZÜRICH',s*6.79,U+.46,ZC,s*H,.4,'#f3c95a','700 84px Georgia,"Times New Roman",serif');
  for(const z of[-11,8,17])buoy(b,s*(ub(z)+.02),U+.52,z,s*H);
  // rails on the guard before and behind the wheel, with a gap for the gangway
  rail(b,edge(-10.5,-5.2,z=>gw(z)-.08,1.27,s,4),D);rail(b,edge(-3.4,-1.9,z=>gw(z)-.08,1.27,s,1),D);rail(b,edge(2.9,4.4,z=>gw(z)-.08,1.27,s,1),D);rail(b,edge(6.2,11.5,z=>gw(z)-.08,1.27,s,4),D);
  sign(S,b,'STADT ZÜRICH',s*(hb(-21.5)+.03),dy(-21.5)+.42,-21.5,s*(H+.21),.34,'#c08d24','700 84px Georgia,"Times New Roman",serif');
  // gilded scroll at the bow
  const q=[[-28.6,.62],[-27.6,.45],[-26.5,.6],[-25.6,.42],[-25.1,.55],[-25.4,.66]].map(([z,y])=>[s*(hb(z)+.03),dy(z)+y,z]);b.tube(q,.035,GOLD,'gold',5,true);b.tube(q.map((p,i)=>[p[0]+s*.01,p[1]-.12-i*.02,p[2]+.3]),.022,GOLD,'gold',5,true)}
 for(const[z,n]of[[-17,3],[25,3]])rail(b,[[-ub(z),U,z],[ub(z),U,z]],D);sign(S,b,'STADT ZÜRICH',0,dy(29)+.0,29.62,0,.01,'#c08d24');
 // upper deck houses
 const house=(z0,z1,w,y,hh,nz,nx,o={})=>{const k=(z1-z0)/nz,j=w*2/nx;for(let i=0;i<nz;i++){const a=z0+k*i;bay(b,[w,a+k],[w,a],y,hh,D,{...o,door:i===o.dr});bay(b,[-w,a],[-w,a+k],y,hh,D,{...o,door:i===o.dr})}for(let i=0;i<nx;i++){const x=-w+j*i;bay(b,[x+j,z0],[x,z0],y,hh,D,o);bay(b,[x,z1],[x+j,z1],y,hh,D,o)}};
 house(5,14,2,U,2.15,6,3,{col:'#8c4f24',sill:.85,dr:0});house(-8,-3.4,1.6,U,2.15,3,2,{sill:.95,dr:2});if(D){b.box(0,U+.03,9.5,3.8,.04,8.8,'#6b2a26','inner').box(0,U+2.08,9.5,3.8,.04,8.8,CREAM,'inner');for(const z of[7.4,9.6,11.8])table(b,0,U+.05,z),chair(b,-.8,U+.05,z,H,'#a5322d'),chair(b,.8,U+.05,z,-H,'#a5322d')}
 // bridge with wheelhouse
 const B=5.92;b.box(0,B-.02,-5.7,7,.12,5,W,'hull').box(0,B+.1,-5.7,6.9,.02,4.9,TEAK,'deck');house(-7.4,-4.9,1.35,B+.12,2.1,2,3,{col:'#8c4f24',sill:.92,pad:.09,arch:.05,sash:0,dr:1});strip(b,-7.8,-4.5,()=>1.65,B+2.24,W,'canvas',2,.16);b.box(0,B+2.17,-6.15,3.3,.09,3.3,W,'hull');b.torus(0,B+1.15,-6.55,.48,.03,VARN,'varn',18).box(0,B+.12,-6.75,.3,1,.25,VARN,'varn').cyl(.85,B+.12,-6.6,.1,.1,1,GOLD,'gold',10).sphere(.85,B+1.2,-6.6,.17,GOLD,'gold',10);
 for(const s of[-1,1]){rail(b,[[s*1.4,B+.1,-8.15],[s*3.42,B+.1,-8.15],[s*3.42,B+.1,-3.25],[s*.5,B+.1,-3.25]],D);for(const z of[-8,-3.4])bar(b,[s*3.35,U,z],[s*3.35,B,z],.05,W);lamp(b,s*3.5,B+.5,-7.2,s<0?'#ff2a1c':'#18e05a')}
 // awnings with a valance
 for(const[a,c]of[[-16.6,-8.4],[3.6,24.6]]){const y=6.05,w=z=>ub(z)-.12;strip(b,a,c,w,y,CREAM,'canvas',16,.3);for(const s of[-1,1]){const n=Math.round((c-a)/.5);for(let i=0;i<n;i++){const z=a+(c-a)*i/n,z2=a+(c-a)*(i+1)/n,m=(z+z2)/2,x=s*w(z),x2=s*w(z2);b.face([[x,y,z],[x,y-.2,z],[(x+x2)/2,y-.3,m],[x,y,z],[(x+x2)/2,y-.3,m],[x2,y-.2,z2],[x,y,z],[x2,y-.2,z2],[x2,y,z2]],i%2?CREAM:'#2d6eb4','canvas')}
   const k=Math.round((c-a)/2.6);for(let i=0;i<=k;i++){const z=a+.1+(c-a-.2)*i/k;bar(b,[s*(w(z)-.02),U,z],[s*(w(z)-.02),y,z],.03,W);if(i%2)b.sphere(s*(w(z)-.5),y-.02,z,.09,'#ffe0a8','glow',6)}}}
 // funnel, raked a little, with whistle and ventilators
 b.at(0,U,1.3,0,()=>{b.cyl(0,0,0,1.05,.95,.5,DARK,'hull',24).cyl(0,.45,0,.8,.76,5.9,'#e5b437','hull',28).cyl(0,6.3,0,.775,.775,.85,'#1b1c1d','hull',28);for(const y of[.6,2.6,4.6,6.28])b.geo(new THREE.TorusGeometry(.8-.006*y,.03,6,28),y>6?'#1b1c1d':'#c99a28','hull',new THREE.Matrix4().makeRotationX(H).setPosition(0,y,0));b.cyl(0,7.1,0,.83,.83,.07,'#1b1c1d','hull',28).cyl(0,7.171,0,.68,.68,.01,'#050505','hull',20);
  b.cyl(0,.4,-.95,.045,.045,5.1,GOLD,'gold',8).cyl(0,5.5,-.95,.1,.1,.36,GOLD,'gold',10).dome(0,5.86,-.95,.1,GOLD,'gold',10).cyl(.24,.4,-.92,.035,.035,4.6,GOLD,'gold',8);for(let i=0;i<14;i++)b.box(0,.7+i*.42,.9,.36,.025,.03,DARK,'hull');for(const s of[-1,1])b.box(s*.18,.6,.9,.03,6,.03,DARK,'hull')},1,.06);
 for(const[x,z]of[[-1.5,-1.6],[1.5,-1.6],[-1.5,3.4],[1.5,3.4]])b.cyl(x,U,z,.19,.17,1.7,W,'hull',12).geo(new THREE.SphereGeometry(.34,12,8),W,'hull',new THREE.Matrix4().makeTranslation(x,U+1.8,z)).geo(new THREE.CircleGeometry(.27,14),RED,'hull',new THREE.Matrix4().makeRotationY(PI).setPosition(x,U+1.8,z-.345));
 for(const s of[-1,1])for(const e of[-3.4,-1.9,3])bar(b,[0,U+6.2,1.6],[s*3.3,U,1.3+e*1.2],.014,DARK);
 // masts, light chain, flags
 const mast=(z,t)=>{b.cyl(0,U,z,.11,.05,t-U,VARN,'varn',10).sphere(0,t+.06,z,.1,GOLD,'gold',8)};mast(-14.6,12.6);mast(19.2,11.8);b.sphere(0,10.6,-14.8,.12,'#fff2d8','glow',8);b.cyl(0,dy(-28.6)+.8,-28.6,.04,.025,2.6,VARN,'varn',8);b.at(0,dy(28.9)+.6,28.9,0,()=>b.cyl(0,0,0,.045,.03,3.5,VARN,'varn',8).sphere(0,3.52,0,.07,GOLD,'gold',8),1,.16);
 bulbs(b,[0,dy(-28.6)+3.3,-28.6],[0,12.5,-14.6],.5,D);bulbs(b,[0,12.5,-14.6],[0,10.9,1.4],.7,D);bulbs(b,[0,10.9,1.8],[0,11.7,19.2],.8,D);bulbs(b,[0,11.7,19.2],[0,5.2,29.3],.4,D);
 flag(b,0,dy(28.9)+2.2,29.3,1.9,1.9,SWISS,D?32:16);flag(b,0,dy(-28.6)+2.3,-28.56,1.05,1.05,ZURI,D?20:10);flag(b,0,10.4,19.3,1.7,1.1,(u,v)=>Math.abs(v-.5)>.5-u*.32?'#0f6cb5':v>.5?'#ffffff':'#0f6cb5',D?24:12);
 // foredeck: bell, windlass, anchor; dinghy on the aft roof
 b.box(0,dy(-24),-24,.9,.35,.6,DARK,'hull').at(0,dy(-24)+.5,-24,0,()=>b.geo(new THREE.CylinderGeometry(.2,.2,1.1,12),'#3b4146','metal',new THREE.Matrix4().makeRotationZ(H)));b.cyl(0,dy(-17)+.0,-16.2,.05,.05,1.5,GOLD,'gold',8).lathe(0,dy(-17)+1.2,-16.2,[[.2,0],[.14,.1],[.11,.24],[.03,.3]],GOLD,'gold',14);
 for(const s of[-1,1]){b.cyl(s*1.25,dy(-21),-21,.12,.12,.45,DARK,'hull',10).cyl(s*1.25,dy(-21)+.45,-21,.17,.17,.06,DARK,'hull',10).cyl(s*1.5,dy(26),26,.12,.12,.45,DARK,'hull',10);const p=F(-26.6,1.35);b.box(s*(p[0]+.08),1.0,p[2],.08,.85,.1,DARK,'hull').box(s*(p[0]+.1),1.0,p[2],.08,.1,.7,DARK,'hull')}

 if(D){for(const z of[-15,-12.6,-10.2])for(const s of[-1,1]){bench(b,s*1.1,U+.02,z,0,1.7);if(r()<.8)person(b,s*(.6+r()*.9),U+.02,z+.03,0,r,true)}
  for(const z of[15.6,17.6,20.6,22.6])for(const s of[-1,1]){bench(b,s*1.35,U+.02,z,0,1.8);for(const e of[.4,-.45])if(r()<.7)person(b,s*1.35+e,U+.02,z+.03,0,r,true)}
  for(const s of[-1,1])for(const z of[-14,-9.4,-1,1.6,6,8.4,11,13.6,18.8,24])if(r()<.72){const x=Math.abs(z-ZC)<2?6.35:ub(z)-.42;person(b,s*x,U+.02,z,s*H+(r()-.5)*.6,r)}person(b,0,dy(-19)+.02,-19.5,PI,r);person(b,.9,dy(-18.5)+.02,-18.6,PI-.6,r);person(b,.05,B+.12,-5.85,PI,r);person(b,5.6,1.29,-4.2,H,r);person(b,-5.6,1.29,-4.2,-H,r);person(b,.3,dy(26)+.02,26.4,.3,r)}
 return parts(b,S.filter(s=>s.size>.05))}
/** both wheels on their axle (along x, through the origin): 12 blades each, 3.8 m across */
function wheels(b){for(const s of[-1,1]){for(const x of[3.95,6.2]){b.geo(new THREE.TorusGeometry(1.5,.05,4,28),RED,'hull',new THREE.Matrix4().makeRotationY(H).setPosition(s*x,0,0)).geo(new THREE.TorusGeometry(.85,.04,4,20),RED,'hull',new THREE.Matrix4().makeRotationY(H).setPosition(s*x,0,0))}
  for(let i=0;i<12;i++){const a=i/12*PI*2,c=Math.cos(a),d=Math.sin(a);for(const x of[3.95,6.2])bar(b,[s*x,0,0],[s*x,c*1.72,d*1.72],.045,RED);b.at(s*5.07,c*1.62,d*1.62,0,()=>b.box(0,-.27,0,2.5,.54,.06,'#7a5a3c','varn'),1,a)}b.geo(new THREE.CylinderGeometry(.2,.2,3,12),DARK,'hull',new THREE.Matrix4().makeRotationZ(H).setPosition(s*5,0,0))}return parts(b)}

function modern(b,D){const S=[],r=rng('panta-rhei'),G='#c6d4d8',GW='#22343f';
 const hb=z=>z<-10?5.3*Math.pow(Math.max(0,1-Math.pow((-10-z)/18.3,2.7)),.8):z>20?5.3-(z-20)*.05:5.3,dy=z=>1.35+(z<-12?((-12-z)/16.3)**2*.95:0),F=hullForm({bow:-28.3,stern:28.3,hb,dy,rake:2.6,cntr:.9,low:.7,pow:.5});
 skin(b,F,-28.3,28.3,-1,.16,'#173a5e','hull',0,48,3);skin(b,F,-28.3,28.3,.16,dy,'#f7f8f7','hull',0,48,4);
 // the blue wave along the side
 const wave=z=>.62+.3*Math.sin(z*.21+1)+.12*Math.sin(z*.5);skin(b,F,-26.5,28.2,.17,z=>Math.max(.2,wave(z)*.8),'#1d6fb0','hull',.014,64,2);skin(b,F,-24,28.2,z=>wave(z)*.8+.07,z=>wave(z)*.8+.14,'#6cb6dd','hull',.016,64,1);
 const tr=[];for(const y of[-1,.16,1.35])tr.push(F(28.3,y));for(let i=1;i<3;i++){const a=tr[i-1],c=tr[i];b.face([[-a[0],a[1],a[2]],[a[0],a[1],a[2]],[c[0],c[1],c[2]],[-c[0],c[1],c[2]]],i===1?'#173a5e':'#f7f8f7','hull')}
 strip(b,-28.2,28.3,z=>Math.max(0,hb(z)-.01),z=>dy(z)+.01,'#b48a5c','deck',36);
 // plan of a glazed deck: rounded nose, straight sides, flat or open end
 const plan=(z0,z1,w,L,n=14)=>{const p=[];for(let i=0;i<=n;i++){const a=i/n*H;p.push([w*Math.pow(Math.sin(a),.72),z0+L*(1-Math.pow(Math.cos(a),.72))])}const m=Math.round((z1-z0-L)/1.75);for(let i=1;i<=m;i++)p.push([w,z0+L+(z1-z0-L)*i/m]);return p};
 const wrap=(P,y0,y1,o0,o1,col,mat,inside)=>{for(const s of[-1,1])grid(b,P.length-1,1,(u,v)=>{const i=Math.round(u*(P.length-1)),a=P[Math.max(0,i-1)],c=P[Math.min(P.length-1,i+1)];let nx=c[1]-a[1],nz=-(c[0]-a[0]);const l=Math.hypot(nx,nz)||1,k=o0+(o1-o0)*v;nx/=l;nz/=l;if(i===0){nx=0;nz=-1}return[s*(P[i][0]+nx*k),y0+(y1-y0)*v,P[i][1]+nz*k]},col,mat,(s>0)!==!!inside)};
 const solid=(P,y,h,col,mat='hull',o=0)=>{const a=P.map(([x,z],i)=>i===0?[0,z-o]:[x+o,z]);b.prism([...a.slice(1),...a.slice(1).reverse().map(p=>[-p[0],p[1]]),a[0]].reverse(),y,h,col,mat)};
 const deckTop=(P,y,col,o=-.06,mat='deck')=>solid(P,y,.02,col,mat,o);
 const glazed=(P,y0,y1,lean,tail)=>{const g0=y0+.42,g1=y1-.16,W0='#f7f8f7',k=lean/(y1-y0);wrap(P,y0,g0,0,k*(g0-y0),W0,'hull');wrap(P,g1,y1,k*(g1-y0),lean,W0,'hull');wrap(P,g0,g1,k*(g0-y0)-.03,k*(g1-y0)-.03,D?G:GW,D?'pane':'win');
  P.forEach((p,i)=>{if(i%(D?1:3)&&i)return;const n=i&&P[Math.min(i+1,P.length-1)],a=P[Math.max(0,i-1)];let nx=n?n[1]-a[1]:0,nz=n?-(n[0]-a[0]):-1;const l=Math.hypot(nx,nz)||1;nx/=l;nz/=l;for(const s of i?[-1,1]:[1])bar(b,[s*(p[0]+nx*k*.42),g0,p[1]+nz*k*.42],[s*(p[0]+nx*k*(g1-y0)),g1,p[1]+nz*k*(g1-y0)],.03,'#dfe5e7','hull')});
  const z=P.at(-1)[1],w=P.at(-1)[0],n=5;for(let i=0;i<n;i++){const x=-w+w*2*i/n;bay(b,[x,z],[x+w*2/n,z],y0,y1-y0,D,{door:i===2,sill:.42,head:.16,pad:.05,arch:.02,sash:0,frame:'#dfe5e7'})}};
 const P1=plan(-23.5,22.5,4.95,8),P2=plan(-21.5,11.5,4.75,8),Y1=1.36,Y2=4.1,Y3=6.85;
 glazed(P1,Y1,Y2-.12,.12);const O2=plan(-23.9,27.4,5.25,8.6);solid(O2,Y2-.14,.24,'#f7f8f7','hull');deckTop(O2,Y2+.1,'#a9865e');wrap(O2,Y2-.06,Y2+.02,.012,.012,'#1d6fb0','hull');
 glazed(P2,Y2+.1,Y3-.12,.28);const O3=plan(-22.4,15.5,5.2,8.6);solid(O3,Y3-.14,.26,'#f7f8f7','hull');deckTop(O3,Y3+.12,'#a9865e',-.1);wrap(O3,Y3-.05,Y3+.03,.012,.012,'#1d6fb0','hull');
 // interiors
 if(D)for(const[P,y,h,n]of[[P1,Y1+.02,Y2-.2,20],[P2,Y2+.13,Y3-.2,12]]){solid(P,y,.02,'#7f8d94','inner',-.1);solid(P,h,.02,'#e9e6dc','inner',-.1);const z1=P.at(-1)[1],z0=P[0][1]+3.4;for(let z=z0;z<z1-1.4;z+=2.15)for(const x of[-3.3,-1.15,1.15,3.3]){if(z<z0+3&&Math.abs(x)>2)continue;if(Math.abs(x)<2&&z>2&&z<7)continue;table(b,x,y,z,'#d9c6a4');for(const e of[-1,1]){chair(b,x,y,z+e*.72,e>0?PI:0,'#2b6a9a');if(r()<.27)person(b,x,y+.02,z+e*.72,e>0?PI:0,r,true)}}b.box(0,y,4.5,3.2,2.3,4,'#c9a06c','inner');for(let z=z0-1;z<z1;z+=3)for(const x of[-2.2,2.2])b.box(x,h-.05,z,.9,.04,.14,'#fff0cf','glow')}
 // wheelhouse with forward-leaning windows and bridge wings
 const Pw=plan(-17.6,-12.4,2.5,1.6,6);glazed(Pw,Y3+.13,Y3+2.4,.3);const Or=plan(-18.3,-11.9,2.95,2,6);solid(Or,Y3+2.38,.16,'#f7f8f7','hull');if(D){solid(Pw,Y3+.15,.02,'#4a5258','inner',-.1);b.box(0,Y3+.15,-16.2,3.4,1.0,.6,'#39434a','inner').box(0,Y3+1.15,-16.1,2.4,.05,.3,'#7fb8d0','inner');person(b,.1,Y3+.16,-15.2,PI,r)}
 for(const s of[-1,1]){b.box(s*3.9,Y3+.12,-15,2.6,.05,1.2,'#f7f8f7','hull').box(s*3.9,Y3+.17,-15.6,2.6,.95,.05,'#f7f8f7','hull').box(s*5.18,Y3+.17,-15,.05,.95,1.2,'#f7f8f7','hull');lamp(b,s*5.25,Y3+.55,-15.3,s<0?'#ff2a1c':'#18e05a')}
 // radar mast, exhausts
 b.cyl(0,Y3+2.5,-13.6,.12,.07,2.6,'#f7f8f7','hull',10).box(0,Y3+4.2,-13.9,2,.12,.2,'#f7f8f7','hull').box(0,Y3+3.6,-13.6,1.6,.05,.08,W,'hull').sphere(0,Y3+5.15,-13.6,.12,'#fff2d8','glow',8).sphere(.7,Y3+3.75,-13.6,.16,W,'hull',8);b.box(0,Y3+.14,9.5,3.4,1.9,2.2,'#f7f8f7','hull').box(0,Y3+2.04,9.5,3.7,.1,2.5,'#1d6fb0','hull');for(const s of[-1,1])b.cyl(s*1.1,Y3+2.1,9.6,.2,.2,.75,'#8f979b','metal',12);
 // open decks
 const sd=(P,z0,y,o)=>s=>P.filter(p=>p[1]>z0).map(p=>[s*(p[0]-o),y,p[1]]);for(const s of[-1,1]){const st={col:'#cfd6d9',top:'#cfd6d9',tm:'metal'};let q=sd(O2,11.3,Y2+.1,.12)(s);rail(b,[...q,[0,Y2+.1,27.3]],D,st);q=sd(O3,-11.5,Y3+.13,.14)(s);rail(b,[[s*2.6,Y3+.13,-11.7],...q,[0,Y3+.13,15.4]],D,st);rail(b,[...edge(23,28.2,z=>hb(z)-.1,Y1,s,4),[0,Y1,28.2]],D,st);const bx=Array.from({length:9},(_,i)=>{const z=-28-(-5.4)*i/8;return[s*Math.max(0,hb(z)-.1),dy(z),z]});rail(b,bx,D,st);
  for(const z of[13,21,26])bar(b,[s*4.9,Y1,Math.max(z,23)],[s*4.9,Y2,Math.max(z,23)],.05,W);for(const z of[-6,3,14])buoy(b,s*5.12,Y3+.65,z,s*H);
  sign(S,b,'PANTA RHEI',s*(5.3+.05),1.12,15,s*H,.44,'#12406d','italic 700 88px "Helvetica Neue",Arial,sans-serif');const z=-22.6;sign(S,b,'PANTA RHEI',s*(hb(z)+.1),dy(z)-.33,z,s*(H+.47),.36,'#12406d','italic 700 88px "Helvetica Neue",Arial,sans-serif');sign(S,b,'ZSG',s*1.73,Y3+1.1,9.5,s*H,.6,'#1d6fb0','700 100px "Helvetica Neue",Arial,sans-serif');
  // stairs from the terrace to the sun deck
  if(s>0){for(let i=0;i<13;i++)b.box(3.6,Y2+.1+i*.205,20.2-i*.36,1,.05,.3,'#9aa3a7','metal');for(const x of[3.1,4.1]){bar(b,[x,Y2+.1,20.4],[x,Y3+.1,15.5],.05,'#cfd6d9','metal');bar(b,[x,Y2+1.1,20.4],[x,Y3+1.1,15.5],.03,'#cfd6d9','metal')}}arms(b,s*(hb(-25.3)*.93),dy(-25.3)-.5,-25.0,s*(H+.8),.5)}
 b.sphere(0,Y2-.4,27.2,.11,'#fff','glow',8);b.at(0,Y2+.1,27.35,0,()=>b.cyl(0,0,0,.04,.03,3,'#cfd6d9','metal',8),1,.18);flag(b,0,Y2+1.45,27.75,1.6,1.6,SWISS,D?32:16);b.cyl(0,dy(-27.6),-27.6,.04,.025,2.5,'#cfd6d9','metal',8);flag(b,0,dy(-27.6)+1.45,-27.55,1,1,ZURI,D?20:10);
 for(const s of[-1,1]){b.cyl(s*1.6,dy(-25),-25,.13,.13,.45,DARK,'hull',10);for(let z=-9;z<20;z+=4)b.box(s*5.33,.95,z,.12,.22,1.5,DARK,'hull')}
 for(const[a,z,y]of[[-1,0,0],[1,0,0]])for(let q=-10;q<15;q+=2.6)b.sphere(a*5.1,Y3-.2,q,.06,'#ffe2b0','glow',5);
 if(D){for(let i=0;i<5;i++)for(const s of[-1,1]){const z=-8.5+i*3.2,x=s*2.9;if(z>7)continue;table(b,x,Y3+.14,z,'#e8ecec','hull');chair(b,x,Y3+.14,z-.7,0,'#dfe3e4','hull');chair(b,x,Y3+.14,z+.7,PI,'#dfe3e4','hull');if(r()<.6)person(b,x,Y3+.17,z-.7,0,r,true);if(r()<.6)person(b,x,Y3+.17,z+.7,PI,r,true);if(i%2){b.cyl(x,Y3+.8,z,.03,.03,1.75,W,'hull',6);b.geo(new THREE.ConeGeometry(1.35,.45,8),i%4===1?'#1d6fb0':'#f6f2e4','canvas',new THREE.Matrix4().makeTranslation(x,Y3+2.6,z))}}
  for(const z of[14.2,17.4,20.6,23.8])for(const x of[-3.2,-.9,1.4]){table(b,x,Y2+.12,z,'#e8ecec','hull');for(const e of[-1,1]){chair(b,x,Y2+.12,z+e*.7,e>0?PI:0,'#dfe3e4','hull');if(r()<.5)person(b,x,Y2+.15,z+e*.7,e>0?PI:0,r,true)}}
  for(const s of[-1,1])for(const z of[-10,-3,5,12.5])if(r()<.7)person(b,s*4.7,Y3+.14,z,s*H,r);person(b,.8,Y2+.12,26.7,.1,r);person(b,-.2,Y2+.12,26.75,-.2,r);person(b,.9,dy(-25)+.02,-24.6,PI,r)}
 return parts(b,S)}
export default{id:'ship-lake',provides:['ship_paddle','ship_paddle_wheel','ship_modern'],variants:{ship_paddle:2,ship_paddle_wheel:1,ship_modern:2},
 make(kit,name,variant){M().matte2??=mk({roughness:.9},{});const b=new kit.Builder();return name==='ship_paddle_wheel'?wheels(b):name==='ship_modern'?modern(b,!variant):paddle(b,!variant)}};
