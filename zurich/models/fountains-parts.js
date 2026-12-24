// Shared pieces for all fountains: living water, jets, stone basins, figures, flowers. Used by models/fountains.js and landmarks/fountains.js.
import * as THREE from 'three';
import {patch,MAT} from '../js/kit.js';
const {sin,cos,PI,sqrt,hypot,max}=Math;
// ---- water ---- vertex colour of a surface: r,g = where the jet lands (local x,z, -3..3 m), b = 0 one jet, .5 mirrored, 1 four jets
const surface=ice=>patch(new THREE.MeshStandardMaterial({vertexColors:true,roughness:ice?.22:.05,envMapIntensity:1.2}),{vhead:'varying vec3 lp;\n',vert:'lp=position;',
 head:`varying vec3 lp;vec3 gV;
float fH(vec2 p,vec2 c,float t){float d=distance(p,c),r=sin(d*34.-t*11.)*exp(-d*3.)*.0075+sin(d*19.-t*7.+n3(vec3(p*5.,t))*2.)*exp(-d*1.4)*.004;return r+(n3(vec3(p*7.,t*1.1))*.010+n3(vec3(p*17.,t*1.9))*.004);}
vec2 fP(){vec2 p=lp.xz;if(gV.b>.25)p=abs(p);if(gV.b>.75&&p.y>p.x)p=p.yx;return p;}
vec2 fC(){return gV.rg*6.-3.;}`,
 color:`gV=vColor.rgb;{vec2 p=fP(),c=fC();float d=distance(p,c),t=uTime;vec2 q=lp.xz+(n3(vec3(lp.xz*6.,t*.9))-.5)*.09;
 float ca=1.-abs(n3(vec3(q*6.5,t*.55))-n3(vec3(q*6.5+9.,t*.5+4.)))*3.;ca=pow(clamp(ca,0.,1.),5.);
 vec3 k=mix(vec3(.085,.125,.105),vec3(.17,.20,.155),n3(vec3(q*2.2,3.)));k+=vec3(.13,.15,.12)*ca*(1.-.8*uNight);
 float f=smoothstep(.13,.0,d+.05*n3(vec3(p*38.,t*9.)))+.55*smoothstep(.62,.8,n3(vec3(p*52.,t*7.)))*exp(-d*d*28.);
 k=mix(k,vec3(.82,.88,.88),clamp(f,0.,1.)*.8);${ice?'float fr=smoothstep(.28,.62,d+.3*n3(vec3(p*4.,1.)));k=mix(k,mix(vec3(.55,.64,.68),vec3(.80,.86,.88),n3(vec3(lp.xz*9.,2.))),fr*.85);':''}
 diffuseColor.rgb=k;}`,
 emit:`{vec2 p=fP(),c=fC();float e=.012,t=uTime,far=clamp(1.-length(wp-cameraPosition)/40.,0.,1.)${ice?'*(1.-smoothstep(.28,.62,distance(p,c)+.15))':''};float h=fH(p,c,t);vec2 g=vec2(fH(p+vec2(e,0.),c,t)-h,fH(p+vec2(0.,e),c,t)-h)/e*far;
 normal=normalize(normal+(viewMatrix*vec4(-g.x,0.,-g.y,0.)).xyz*1.3);}`});
// colour of a jet: r = way along it, g = around it
const jetMat=patch(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.04,transparent:true,depthWrite:false,envMapIntensity:1.8}),{vert:'transformed.xz+=color.r*.007*vec2(sin(uTime*23.+color.r*19.),cos(uTime*19.+color.r*15.));transformed+=normal*.003*sin(color.r*55.-uTime*38.);',
 color:`{float a=vColor.r,b=vColor.g,s=n3(vec3(b*7.,a*15.-uTime*7.,1.)),w=n3(vec3(b*3.+5.,a*42.-uTime*17.,2.));diffuseColor.rgb=mix(vec3(.55,.66,.70),vec3(1.),s);diffuseColor.a=clamp(.30+.5*smoothstep(.4,.75,s)+.35*a*w,0.,.92);}`,
 emit:`{float w=n3(vec3(vColor.g*9.,vColor.r*36.-uTime*15.,7.));totalEmissiveRadiance+=vec3(.95,1.,1.)*(smoothstep(.7,.86,w)*.5+.06)*(1.-.85*uNight);}`});
let WAT=[];const water=ice=>WAT[ice?1:0]||=surface(ice);
const raw=(B,key,P,C,N)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));const c=new Uint8Array(C.length/3*4);for(let i=0;i<C.length/3;i++){for(let k=0;k<3;k++)c[i*4+k]=Math.round(C[i*3+k]*255);c[i*4+3]=255}g.setAttribute('color',new THREE.BufferAttribute(c,4,true));if(N)g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(N),3));else g.computeVertexNormals();g.applyMatrix4(B.m);(B.wet||={});(B.wet[key]||=[]).push(g)};
/** still water filling an outline; land = [x,z] of the splash */
export function pool(B,pts,y,land=[0,0],mode=0){const c=[land[0]/6+.5,land[1]/6+.5,mode],P=[],C=[],n=pts.length;let mx=0,mz=0;for(const p of pts){mx+=p[0]/n;mz+=p[1]/n}
 for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n];P.push(mx,y,mz,a[0],y,a[1],b[0],y,b[1]);C.push(...c,...c,...c)}raw(B,'water',P,C)}
/** water leaving x,y,z towards angle a with speed v (and vy upwards), falling to height y1; returns where it lands */
export function jet(B,x,y,z,a,v,y1,r=.012,vy=0){const T=(vy+sqrt(vy*vy+19.62*(y-y1)))/9.81,n=12,S=6,P=[],C=[],N=[],sa=sin(a),ca=cos(a),R=[];
 for(let i=0;i<=n;i++){const t=T*i/n,d=v*t,h=y+vy*t-4.905*t*t,u=vy-9.81*t,l=hypot(v,u)||1,q=r*(1-.25*i/n+.5*(i/n)**4),L=[];for(let k=0;k<=S;k++){const w=k/S*2*PI,cx=cos(w),cy=sin(w),f=-u/l*cy,g=v/l*cy;const nx=ca*cx+sa*f,nz=-sa*cx+ca*f;L.push([x+sa*d+nx*q,h+g*q,z+ca*d+nz*q,nx,g,nz,i/n,k===S?0:k/S])}R.push(L)}
 for(let i=0;i<n;i++)for(let k=0;k<S;k++)for(const e of[R[i][k],R[i][k+1],R[i+1][k+1],R[i][k],R[i+1][k+1],R[i+1][k]]){P.push(e[0],e[1],e[2]);N.push(e[3],e[4],e[5]);C.push(e[6],e[7],0)}
 raw(B,'jet',P,C,N);return[x+sa*v*T,z+ca*v*T]}
/** finish a builder as model parts */
export function parts(B,winter){const g=B.geometries(),L=Object.entries(g).map(([k,geometry])=>({geometry,material:MAT[k]||MAT.matte,mat:k}));for(const k in B.wet||{}){const W=B.wet[k],n=W.reduce((s,q)=>s+q.attributes.position.count,0),G=new THREE.BufferGeometry();
  for(const[a,s,T]of[['position',3,Float32Array],['normal',3,Float32Array],['color',4,Uint8Array]]){const d=new T(n*s);let o=0;for(const q of W){d.set(q.attributes[a].array,o);o+=q.attributes[a].array.length}G.setAttribute(a,new THREE.BufferAttribute(d,s,a==='color'))}
  L.push({geometry:G,material:k==='jet'?jetMat:water(winter),mat:'pane'})}return{parts:L}}
/** the same as a group of meshes, texts included */
export function group(B,winter){const G=B.build();for(const p of parts(B,winter).parts)if(p.mat==='pane'){const m=new THREE.Mesh(p.geometry,p.material);m.receiveShadow=p.material!==jetMat;if(p.material===jetMat)m.renderOrder=2;G.add(m)}return G}
// ---- outlines run from the front (+z) to the right (+x)
export const ngon=(n,r,a0=PI/n)=>Array.from({length:n},(_,i)=>[sin(a0-2*PI/n+i/n*2*PI)*r,cos(a0-2*PI/n+i/n*2*PI)*r]);
export const rect=(w,d,c=0)=>{const a=w/2,b=d/2;return c?[[-a+c,b],[a-c,b],[a,b-c],[a,-b+c],[a-c,-b],[-a+c,-b],[-a,-b+c],[-a,b-c]]:[[-a,b],[a,b],[a,-b],[-a,-b]]};
export function inset(P,o){const n=P.length,E=P.map((p,i)=>{const q=P[(i+1)%n],dx=q[0]-p[0],dz=q[1]-p[1],l=hypot(dx,dz);return[-dz/l,dx/l]});return P.map((p,i)=>{const a=E[(i+n-1)%n],b=E[i],k=1+a[0]*b[0]+a[1]*b[1];return[p[0]-(a[0]+b[0])/k*o,p[1]-(a[1]+b[1])/k*o]})}
/** wall following an outline: prof = [[inset,height],...] from the outside foot over the rim to the inside */
export function loft(B,P,prof,col,mat='stone'){const R=prof.map(([o,h])=>inset(P,o).map(p=>[p[0],h,p[1]])),n=P.length;for(let j=1;j<R.length;j++){const c=Array.isArray(col)?col[j-1]:col;for(let i=0;i<n;i++){const k=(i+1)%n;B.face([R[j-1][i],R[j-1][k],R[j][k],R[j][i]],c,mat)}}}
export function cap(B,P,y,col,mat='stone'){const q=[];for(let i=1;i<P.length-1;i++)q.push([P[0][0],y,P[0][1]],[P[i][0],y,P[i][1]],[P[i+1][0],y,P[i+1][1]]);B.face(q,col,mat)}
/** stone basin with water; h = rim, t = wall thickness; bulge = old, swelling shape */
export function basin(B,P,h,t,col,o={}){const{bulge=0,wet='#59604e',foot=-.6,lvl=h-.12,mat='stone'}=o;
 const out=bulge?[[bulge,foot],[bulge,.07],[bulge*.86,.12],[bulge*.35,h*.4],[.02,h*.66],[0,h*.74],[-.045,h*.79],[-.045,h-.03],[-.02,h]]:[[.03,foot],[.03,.06],[0,.09],[0,h-.03],[.03,h]];
 const inn=[[t-.03,h],[t,h-.03],[t,lvl+.045],[t,lvl-.06]];const cols=[...out.slice(1).map(()=>col),col,col,wet,wet];cols[0]=cols[1]=bulge?'#8c897c':col;loft(B,P,[...out,...inn],cols.slice(0,out.length+inn.length-1),mat);return inset(P,t-.01)}
/** iron bars across the basin to stand a bucket on */
export const grate=(B,x,y,z,l,ry=0)=>B.at(x,y,z,ry,()=>{for(const s of[-.075,.075])B.box(s,0,0,.028,.022,l,'#2f3230','metal')});
/** bent spout: comes out of a wall facing +z at 0,0,0; returns nothing, mouth at [0,-drop,len] */
export const spout=(B,x,y,z,ry,len=.3,drop=.05,col='#5d4f35',r=.02)=>B.at(x,y,z,ry,()=>{B.geo(new THREE.CylinderGeometry(r*2.1,r*2.4,.025,10),col,'metal',new THREE.Matrix4().makeRotationX(PI/2).setPosition(0,0,.012));B.tube([[0,0,0],[0,.015,len*.55],[0,0,len*.88],[0,-drop,len]],r,col,'metal',7,true)});
/** lion mask that holds a spout */
export const mask=(B,x,y,z,ry,s=.11,col='#8f8a7c',mat='stone')=>B.at(x,y,z,ry,()=>{B.geo(new THREE.SphereGeometry(s*1.25,10,7).scale(1,1.05,.42),col,mat);B.geo(new THREE.SphereGeometry(s*.62,8,6).scale(1,.75,1),col,mat,new THREE.Matrix4().makeTranslation(0,-s*.25,s*.55));for(const k of[-1,1]){B.sphere(k*s*.42,s*.32,s*.5,s*.2,col,mat,6);B.sphere(k*s*.95,s*.85,.01,s*.26,col,mat,6)}});
/** a bush of geraniums, red and pink over dark leaves */
export function flowers(B,x,y,z,r,R,cols=['#d3202c','#e2375a','#c9182a','#f08fa8'],n=22){for(let i=0;i<7;i++){const a=i*2.4,d=r*.62*sqrt(i/7),s=r*(.42+R()*.16);B.geo(new THREE.IcosahedronGeometry(s,1).scale(1,.75,1),R()<.5?'#3f6a2c':'#4f7d34','leaf',new THREE.Matrix4().makeTranslation(x+sin(a)*d,y+s*.45,z+cos(a)*d))}
 for(let i=0;i<n;i++){const a=i*2.399,q=sqrt((i+.5)/n),d=r*.98*q,h=r*(.72-.55*q*q)+R()*.03;B.geo(new THREE.IcosahedronGeometry(r*(.1+R()*.07),0),cols[R()*cols.length|0],'leaf',new THREE.Matrix4().makeTranslation(x+sin(a)*d,y+h,z+cos(a)*d))}}
export function icicles(B,x,y,z,w,n,R){for(let i=0;i<n;i++){const l=.05+R()*.16;B.geo(new THREE.ConeGeometry(.009+R()*.009,l,5).rotateX(PI),'#dfeef4','paint',new THREE.Matrix4().makeTranslation(x+(i/(n-1||1)-.5)*w,y-l/2,z))}}
/** Zurich's banner, w long and h high from the hoist at x=0; white over blue, both sides */
export function banner(B,x,y,z,w,h,blue='#1f5fae',white='#efece2',mat='matte'){const n=8,F=(u,v)=>[x+u*w,y+v*h-.10*u*u*h,z+.075*sin(u*7.5+v*1.1)*(.25+u)];for(let i=0;i<n;i++)for(let j=0;j<n;j++){const a=F(i/n,j/n),b=F((i+1)/n,j/n),c=F((i+1)/n,(j+1)/n),d=F(i/n,(j+1)/n),up=i+j>=n,di=i+j===n-1;const f=(q,col)=>{B.face(q,col,mat);B.face(q.map(p=>[p[0],p[1],p[2]-.012]).reverse(),col,mat)};if(di){f([a,b,d],blue);f([b,c,d],white)}else f([a,b,c,d],up?white:blue)}}
/** shield with the arms of Zurich, facing +z */
export function shield(B,x,y,z,s,blue='#1f5fae',white='#efece2',mat='paint'){const o=[[-.5,.55],[-.5,-.1],[-.32,-.42],[0,-.62],[.32,-.42],[.5,-.1],[.5,.55]].map(p=>[p[0]*s,p[1]*s]);const O=o.map(p=>[p[0]*1.14,p[1]*1.12]);B.at(x,y,z,0,()=>{B.slab(O,0,.03,'#c79a35','gold');B.slab([o[0],o[1],o[2],o[3],o[4]],.031,.012,blue,mat);B.slab([o[0],o[4],o[5],o[6]],.031,.012,white,mat)})}
/** banner-bearer in armour, 1.75 m, facing +z. c = colours; without c he is all of one stone */
export function bearer(B,c,stone='#a39e8f'){const k=n=>c?c[n]:stone,m=(n,q)=>c?(q||'matte'):'stone',M4=(x,y,z)=>new THREE.Matrix4().makeTranslation(x,y,z);
 const limb=(p,q,r0,r1,col,mat,s=9)=>{const a=new THREE.Vector3(...p),b=new THREE.Vector3(...q),d=b.clone().sub(a),l=d.length();B.geo(new THREE.CylinderGeometry(r1,r0,l,s),col,mat,new THREE.Matrix4().compose(a.add(b).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize()),new THREE.Vector3(1,1,1)))};
 const A=k('steel'),am=m(0,'metal'),G=k('gold'),gm=m(0,'gold');
 for(const s of[-1,1]){const f=s<0?.1:-.03,x=s*.13;B.geo(new THREE.SphereGeometry(.085,9,6).scale(.8,.6,1.7),A,am,M4(x*1.15,.05,f+.07));limb([x*1.15,.06,f],[x*1.1,.46,f+.03],.062,.085,A,am);B.sphere(x*1.1,.48,f+.045,.082,G,gm,9);limb([x*1.1,.48,f+.03],[x*.8,.88,0],.085,.125,k('hose'),m())}
 B.lathe(0,.78,0,[[.235,0],[.25,.05],[.2,.2],[.172,.3],[.2,.42],[.225,.56],[.2,.67],[.09,.73],[.075,.8]],A,am,14);B.torus(0,0,0,0,0,A,am,3);
 for(let i=0;i<9;i++){const a=i/9*2*PI;B.at(sin(a)*.2,.72,cos(a)*.2,a,()=>B.box(0,0,0,.13,.2,.03,i%2?k('hose'):G,i%2?m():gm))}
 B.geo(new THREE.CylinderGeometry(.19,.2,.05,14),G,gm,M4(0,1.05,0));
 for(const s of[-1,1])B.geo(new THREE.SphereGeometry(.105,10,7).scale(1.05,.85,1.1),A,am,M4(s*.235,1.4,0));
 limb([-.25,1.38,0],[-.42,1.14,.1],.07,.058,A,am);limb([-.42,1.14,.1],[-.4,1.36,.27],.058,.046,A,am);B.sphere(-.4,1.38,.28,.058,k('skin'),m(),8); // right arm holds the pole
 limb([.25,1.38,0],[.38,1.1,-.02],.07,.058,A,am);limb([.38,1.1,-.02],[.25,.97,.18],.056,.045,A,am);B.sphere(.24,.97,.19,.055,k('skin'),m(),8);
 B.geo(new THREE.SphereGeometry(.112,12,9).scale(.9,1.12,1),k('skin'),m(),M4(0,1.68,.015));B.geo(new THREE.SphereGeometry(.085,10,7).scale(.95,1.15,.7),k('beard'),m(),M4(0,1.585,.07));B.sphere(0,1.675,.13,.02,k('skin'),m(),6);
 for(const s of[-1,1]){B.sphere(s*.04,1.71,.108,.013,c?'#22201e':stone,m(),5);B.box(s*.04,1.733,.108,.045,.01,.015,k('beard'),m())}
 B.geo(new THREE.CylinderGeometry(.17,.15,.045,14),k('hat'),m(),M4(0,1.785,-.01));B.geo(new THREE.SphereGeometry(.13,12,6).scale(1,.5,1),k('hat'),m(),M4(0,1.805,-.02));for(let i=0;i<4;i++)B.geo(new THREE.SphereGeometry(.055,7,5).scale(.7,.8,1.5),i%2?k('blue'):k('white'),m(),M4(.1-i*.035,1.87+.03*sin(i),-.03-i*.055));
 limb([.24,1.02,.2],[.31,.12,-.3],.018,.012,k('scab'),m(),7);limb([.16,1.04,.25],[.32,1.02,.17],.012,.012,G,gm,6);limb([.24,1.03,.2],[.225,1.16,.27],.016,.014,G,gm,6);B.sphere(.222,1.18,.28,.03,G,gm,7);
 limb([-.4,.0,.28],[-.4,2.72,.28],.02,.017,c?'#7c2a22':stone,m(),7);B.spire(-.4,2.72,.28,.035,.16,G,gm,4);
 banner(B,-.385,1.97,.28,.98,.72,k('blue'),k('white'),m())}
