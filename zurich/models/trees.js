// Trees and shrubs of Zurich. Every tree is one mesh: a branching trunk plus clumps of crossed cards whose normals bend outwards from the crown.
import {CELL,NX,NY,foliage} from './trees-atlas.js';
import {THREE,patch,rng} from '../js/kit.js';
const V=(x,y,z)=>new THREE.Vector3(x,y,z),{sin,cos,PI,sqrt,max,min,abs,hypot}=Math,UP=V(0,1,0),mix=(a,b,t)=>a+(b-a)*t,sm=(a,b,x)=>{x=min(1,max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
let MATL;const BARE={value:0};
function material(ctx){if(MATL)return MATL;const S=ctx?.quality?.name==='low'?256:512,isW=()=>ctx?.time?.season==='winter';
 const m=patch(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.86,side:THREE.DoubleSide,alphaTest:.42,alphaToCoverage:true,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.ZeroFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor, /* alpha only steers coverage, it must not reach the picture */ map:foliage(S,isW())}),{
  vhead:'attribute float aK;varying float vK;varying vec2 vI;varying vec3 vO;\n',
  vert:`vK=aK;vO=position;vI=vec2(0.);
#ifdef USE_INSTANCING
 vI=instanceMatrix[3].xz;
#endif
 {float ph=vI.x*.13+vI.y*.17,h=max(0.,position.y);transformed.xz+=(vec2(sin(uTime*1.1+ph),cos(uTime*.9+ph*1.3))*.0011*h*h+(aK<.5?.05*sin(uTime*vec2(2.7,3.1)+position.yx*1.7+position.z+ph):vec2(0.)))*uWind;}`,
  uniforms:{uBare:BARE},head:`uniform float uBare;varying float vK;varying vec2 vI;varying vec3 vO;const float TW=${S*NX}.;\n`,
  color:`float snowK=1.,lodT=max(0.,log2(max(length(dFdx(vMapUv)),length(dFdy(vMapUv)))*TW));
 if(vK<.5){if(vK<uBare*.15)discard;vec3 fv=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));   // some twigs go in winter; cards seen edge-on fade out
  diffuseColor.a*=(1.+mix(.24,.13,uBare)*lodT)*mix(1.,smoothstep(.04,.3,abs(dot(fv,normalize(vViewPosition)))),smoothstep(60.,25.,length(vViewPosition)));if(vK>.42)diffuseColor.rgb*=mix(vec3(1.),vec3(.72,.68,.72),uBare);
  float r1=h31(vec3(floor(vI*3.),1.)),r2=h31(vec3(floor(vI*3.),7.));diffuseColor.rgb*=vec3(.86+.3*r1,.88+.22*r2,.8+.3*r1);snowK=(vK>.42?.55:.3)*smoothstep(.45,.68,n3(vO*3.4+3.));diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.6,.1))),diffuseColor.rgb,mix(.8,vK>.42?.82:.62,uBare))*mix(.94,.85,uBare);if(vK<.42)diffuseColor.rgb*=mix(1.,1.2/max(.55,vColor.g*.5+.5),uBare);}
 else{diffuseColor=vec4(vColor.rgb,1.);snowK=.8;
  if(vK<1.5){float a=n3(vO*vec3(14.,2.6,14.)),b=n3(vO*vec3(38.,9.,38.));diffuseColor.rgb*=.55+.62*smoothstep(.25,.7,a)*(.6+.5*b);}
  else if(vK<2.5){float a=n3(vO*vec3(8.,4.6,8.)),b=n3(vO*vec3(9.,5.6,9.)+11.),c=n3(vO*30.);vec3 k=mix(vec3(.30,.29,.22),vec3(.62,.58,.42),smoothstep(.46,.52,a));k=mix(k,vec3(.40,.42,.27),smoothstep(.55,.6,b));diffuseColor.rgb=k*(.85+.25*c)*vColor.rgb;}
  else{float low=smoothstep(1.3,.1,vO.y+n3(vO*5.)*.6),d=smoothstep(.7,.76,n3(vO*vec3(4.5,24.,4.5)))*smoothstep(.35,.6,n3(vO*2.1+5.));diffuseColor.rgb=mix(vec3(.74,.72,.67),vec3(.08,.07,.065),max(d,low*.85))*(.86+.2*n3(vO*vec3(6.,40.,6.)))*vColor.rgb;}
 }`,
  emit:`
#if NUM_DIR_LIGHTS > 0
 if(vK<.5){float bk=max(0.,-dot(normalize(vNormal),directionalLights[0].direction));totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,1.05,.62)*directionalLights[0].color*(.03+.1*bk)*(1.-.9*uBare);if(vK<.42)totalEmissiveRadiance+=diffuseColor.rgb*vec3(.94,.97,1.1)*directionalLights[0].color*.045*uBare;}
#endif\n`});
 const f=m.onBeforeCompile,k=m.customProgramCacheKey;m.customProgramCacheKey=()=>'tree'+k();
 m.onBeforeCompile=s=>{f(s);s.fragmentShader=s.fragmentShader.replace('*uSnow;diffuseColor','*uSnow*snowK;diffuseColor').replace('#include <alphatest_fragment>',`if(vK<.5){float a=diffuseColor.a,w=max(fwidth(a),.02),far=smoothstep(.6,2.6,lodT);   // near: crisp leaf edges; far: the true share of twig and sky, as soft coverage
 a=mix(smoothstep(.42-w*.5,.42+w*.5,a),min(1.,a*mix(1.15,1.5,1.-uBare)),far);if(a<.06)discard;diffuseColor.a=a;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.06,1.05,1.06)+vec3(.012,.011,.011),far*uBare);}else diffuseColor.a=1.;`).replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nif(vK<.5){material.specularColor*=.35;material.specularF90=.25;}').replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);if(vK<.42)normal=normalize(mix(normal,normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz),.4*uBare));vec3 nonPerturbedNormal=normal;')}; // cards look the same from behind
 m.onBeforeRender=(_,s,cam,g,o)=>{const w=isW(),t=foliage(S,w);if(m.map!==t)m.map=t;BARE.value=w?1:0;const L=g.userData.lod,b=o?.boundingSphere;if(L){const d=b?hypot(b.center.x-cam.position.x,b.center.z-cam.position.z)-b.radius:0;g.setDrawRange(0,d>230?L.far:d>90?L.mid:L.near)}};   // the season may change while riding
 return MATL=m}
// ---- mesh being grown ----
class Grow{
 constructor(seed){this.R=rng(seed);this.p=[];this.n=[];this.u=[];this.c=[];this.k=[];this.i=[];this.mid=[];this.late=[]}   // mid and late: triangles left out at a distance
 r(a,b){return a+(b-a)*this.R()}
 v(p,n,u,v,c,k){this.p.push(p.x,p.y,p.z);this.n.push(n.x,n.y,n.z);this.u.push(u,v);this.c.push(...c);this.k.push(k);return this.k.length-1}
 /** tapering limb through points */
 limb(P,rad,sides,col,kind,I=this.i){let prev;const s=new THREE.Vector3(),t=new THREE.Vector3();for(let j=0;j<P.length;j++){const d=P[min(j+1,P.length-1)].clone().sub(P[max(j-1,0)]).normalize();s.crossVectors(abs(d.y)>.9?V(1,0,0):UP,d).normalize();t.crossVectors(d,s);const row=[];for(let e=0;e<sides;e++){const a=e/sides*PI*2,n=s.clone().multiplyScalar(cos(a)).addScaledVector(t,sin(a));row.push(this.v(P[j].clone().addScaledVector(n,rad[j]),n,3.5/NX,2.5/NY,col,kind))}if(prev)for(let e=0;e<sides;e++){const f=(e+1)%sides;I.push(prev[e],prev[f],row[f],prev[e],row[f],row[e])}prev=row}return this}
 /** one card: centre, half axes; shade(point) gives [normal,colour] */
 card(c,x,y,cell,shade,I=this.i){let u0=0,u1=1;const k=EVER.has(cell)?.45:this.R()*.4;const X=cell%NX,Y=cell/NX|0,e=.012,q=[];if(this.R()<.5)[u0,u1]=[1,0];for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const p=c.clone().addScaledVector(x,a).addScaledVector(y,b),[n,col]=shade(p),u=mix(e,1-e,a<0?u0:u1);q.push(this.v(p,n,(X+u)/NX,(Y+mix(1-e,e,(b+1)/2))/NY,col,k))}I.push(q[0],q[1],q[2],q[0],q[2],q[3])}
 out(ctx){const g=new THREE.BufferGeometry(),A=(n,a,s)=>g.setAttribute(n,new THREE.BufferAttribute(new Float32Array(a),s));A('position',this.p,3);A('normal',this.n,3);A('uv',this.u,2);A('color',this.c,3);A('aK',this.k,1);const far=this.i.length,mid=far+this.mid.length;g.setIndex([...this.i,...this.mid,...this.late]);g.userData.lod={near:mid+this.late.length,mid,far};return{parts:[{geometry:g,material:material(ctx),mat:'leaf'}]}}}
/** Broadleaved tree. env(t,a)= crown radius at height share t (0..1) and azimuth a. */
function broad(ctx,seed,o){const G=new Grow(seed),{h,y0,r,env,tr,n,s,q=3,limbs=6,twigs=20,cell,bark=1,wood=[.16,.13,.1],hang=0,lean=.25,fork=y0,inner=.55,shell=0,tone=1}=o;
 const at=(t,a,k)=>V(sin(a)*env(t,a)*r*k,mix(y0,h,t),cos(a)*env(t,a)*r*k),cy=mix(y0,h,.42),half=(h-y0)/2;
 // crown points, evenly spread, most of them near the outside
 const C=[];for(let i=0;i<n;i++){let best,bd=-1;for(let k=0;k<12;k++){const t=G.r(.02,.97),p=at(t,G.r(0,PI*2),mix(inner,1,sqrt(G.R())));if(shell&&G.R()<.5)p.y=h-G.r(0,.5);let d=1e9;for(const c of C)d=min(d,c.distanceToSquared(p));if(d>bd){bd=d;best=p}}C.push(best)}
 // trunk
 const bend=G.r(-lean,lean),bz=G.r(-lean,lean),T=t=>V(bend*sin(t*2.6),mix(-.3,mix(fork,h,.62),t),bz*sin(t*2.1)),tk=[0,.05,.28,.55,.8,1],top=mix(fork,h,.62)+.3,rt=y=>tr*max(.16,1-.12*sm(0,fork,y)-.72*sm(fork*.85,top,y))+tr*.45*sm(.6,-.3,y);
 G.limb(tk.map(T),tk.map(t=>rt(T(t).y)),o.sides||7,wood,bark);
 // main limbs reach into the crown, thinner ones go on to the clumps
 const nodes=[];for(let i=0;i<limbs;i++){const a=i*2.399+G.r(-.3,.3),t=(i+.5)/limbs,st=mix(fork*.92-.3,top*.8,t)+.3,b=T(min(1,st/top)),e=at(mix(.3,.86,t),a,G.r(.62,.76));const m1=b.clone().lerp(e,.38);m1.y+=(e.y-b.y)*(.02)-(hang?-.5:.12*b.distanceTo(e)*(o.sag??.6));const m2=b.clone().lerp(e,.72);m2.y-=.04*b.distanceTo(e);const w=rt(b.y)*mix(.62,.5,t);G.limb([b,m1,m2,e],[w,w*.72,w*.45,w*.18],o.ls||4,wood,bark,G.mid);nodes.push(m1,m2,e,m1.clone().lerp(m2,.5),m2.clone().lerp(e,.5))}
 nodes.push(T(.8),T(1));
 const near=p=>{let b,bd=1e9;for(const q of nodes){const d=q.distanceTo(p)+(q.y>p.y&&!hang?(q.y-p.y)*.8:0);if(d<bd){bd=d;b=q}}return[b,bd]},L=C.map(c=>[c,...near(c)]);
 [...L].sort((a,b)=>b[2]-a[2]).slice(0,twigs).forEach(([c,b])=>{const w=tr*.1+.012;G.limb([b,c.clone().lerp(b,.12)],[w,w*.35],3,wood,bark,G.late)});
 const cc=V(0,cy,0),tmp=V(0,0,0);
 for(const[c,b]of L){const sz=s*G.r(.82,1.18)/2,ax=c.clone().sub(b);if(ax.lengthSq()<.05)ax.set(c.x,1,c.z);ax.normalize();const out=c.clone().sub(cc);out.y*=.8;out.normalize();ax.lerp(out,.45);ax.y+=hang?-1.5*hang:.25;ax.normalize();const br=G.r(.86,1.12)*tone;
  const shade=p=>{const n=p.clone().sub(cc);const d=hypot(n.x/r,n.y/half/1.05,n.z/r);n.y=n.y*.9+half*.25;n.normalize().addScaledVector(tmp.copy(p).sub(c).divideScalar(sz),.42).normalize();const ao=mix(.42,1,sm(.25,1,d))*mix(.72,1.04,sm(y0-.5,h,p.y))*br;return[n,[ao*mix(1.02,.98,ao),ao,ao*.98]]};
  // first card faces outwards, the others stand across it along the twig
  const f=out.clone().add(V(G.r(-.45,.45),G.r(-.3,.45),G.r(-.45,.45))).normalize(),y=ax.clone().addScaledVector(f,-ax.dot(f));if(y.lengthSq()<.03)y.set(-f.y,f.x,.1);if(o.flat)y.copy(UP).addScaledVector(f,-f.y);y.normalize();const x=V(0,0,0).crossVectors(y,f).normalize();G.card(c.clone(),x.clone().multiplyScalar(sz),y.clone().multiplyScalar(sz),cell,shade);
  const p0=V(0,0,0).crossVectors(ax,abs(ax.y)>.9?V(1,0,0):UP).normalize(),a0=G.r(0,PI);for(let j=1;j<q;j++){const p=p0.clone().applyAxisAngle(ax,a0+j*PI/max(1,q-1)+G.r(-.25,.25));G.card(c.clone().addScaledVector(ax,sz*.12),p.multiplyScalar(sz),ax.clone().multiplyScalar(sz),cell,shade,j>1?G.late:G.mid)}}
 return G.out(ctx)}
/** Spruce and fir: whorls of roof-shaped boughs that sag and lift again at the tip. */
function conifer(ctx,seed,o){const G=new Grow(seed),{h,y0,r,levels,per,tr,droop=.35,tone=1}=o,tk=[0,.04,.4,.75,1];G.limb(tk.map(t=>V(0,mix(-.3,h*.97,t),0)),tk.map(t=>tr*(1-t*.93)+(t===0?tr*.4:0)),6,[.15,.1,.07],1);
 const shade=(p,ao)=>{const n=V(p.x,hypot(p.x,p.z)*.55+.25,p.z).normalize();return[n,[ao,ao,ao*1.02]]};
 for(let i=0;i<levels;i++){const t=i/(levels-1),y=mix(y0,h*.955,Math.pow(t,.88)),R=r*Math.pow(1-t,.8)*(1-.28*sm(.16,0,t))+.32,n=t>.85?per-2:per;for(let j=0;j<n;j++){const a=j/n*PI*2+i*1.9+G.r(-.22,.22),L=R*G.r(.8,1.14),dr=droop*mix(1.15,-.5,t)+G.r(-.1,.1),Y=y+G.r(-.42,.42)*(1-t*.6),d=V(sin(a),0,cos(a)),sd=V(cos(a),0,-sin(a)),w=min(L*.6,1.5)*G.r(.8,1.15),fall=w*G.r(.7,1.25);
   const A=V(0,Y,0),B=d.clone().multiplyScalar(L);B.y=Y-dr*L;const br=G.r(.85,1.12)*tone*mix(.75,1.08,t),X=CELL.spruce%NX,YY=CELL.spruce/NX|0;const q=(p,u,v,ao)=>{const[N,c]=shade(p,ao*br);return G.v(p,N,(X+mix(.012,.988,u))/NX,(YY+mix(.988,.012,v))/NY,c,.45)};
   const a0=q(A,.5,0,.38),b0=q(B,.5,1,1.1);for(const s of[-1,1]){const e=(P,k)=>{const z=P.clone().addScaledVector(sd,s*w*k);z.y-=fall*k;return z};const u=s<0?0:1,a1=q(e(A,.9),u,0,.36),b1=q(e(B,.75),u,1,.92);(j%2?G.mid:G.i).push(a0,b0,b1,a0,b1,a1)}}}
 // leader
 for(let j=0;j<2;j++){const a=j*PI/2,sh=p=>shade(p.clone().add(V(sin(a),0,cos(a)).multiplyScalar(.2)),tone);G.card(V(0,h-.75,0),V(sin(a)*.42,0,cos(a)*.42),V(0,.8,0),CELL.spruce,sh)}
 return G.out(ctx)}
function shrub(ctx,seed,o){const G=new Grow(seed),{h,r,n,s,cell,q=3,box=0,wood=[.14,.1,.07],tone=1,hang=0}=o,c0=V(0,h*.3,0);
 for(let i=0;i<7;i++){const a=i*2.4,e=V(sin(a)*r*.6,h*G.r(.55,.85),cos(a)*r*.6);G.limb([V(sin(a)*.1,-.15,cos(a)*.1),e],[.03,.01],3,wood,1)}
 const C=[];for(let i=0;i<n;i++){let best,bd=-1;for(let k=0;k<10;k++){const a=G.r(0,PI*2),t=G.r(.1,.93),w=box?1:sqrt(max(0,1-Math.pow(max(0,t*1.05-.18),2.4))),k2=mix(.6,1,sqrt(G.R()));const p=V(sin(a)*r*w*k2,t*h,cos(a)*r*w*k2);let d=1e9;for(const c of C)d=min(d,c.distanceToSquared(p));if(d>bd){bd=d;best=p}}C.push(best)}
 for(const c of C){const sz=s*G.r(.85,1.2)/2;if(c.y<sz*.75)c.y=sz*.75;const out=c.clone().sub(c0).normalize(),ax=out.clone().addScaledVector(UP,hang?-.4:.7).normalize(),br=G.r(.84,1.12)*tone,shade=p=>{const n=p.clone().sub(c0);n.y+=.25;n.normalize().addScaledVector(p.clone().sub(c).divideScalar(sz),.35).normalize();const ao=mix(.4,1.03,sm(0,h*.9,p.y))*mix(.65,1,sm(.2,1,hypot(p.x,p.z)/r+p.y/h*.5))*br;return[n,[ao,ao,ao]]};
  const f=out.clone().add(V(G.r(-.4,.4),G.r(-.2,.4),G.r(-.4,.4))).normalize(),y=UP.clone().addScaledVector(f,-f.y);if(y.lengthSq()<.03)y.set(-f.y,f.x,.1);y.normalize();G.card(c,V(0,0,0).crossVectors(y,f).multiplyScalar(sz),y.multiplyScalar(sz),cell,shade);const p0=V(0,0,0).crossVectors(ax,abs(ax.y)>.9?V(1,0,0):UP).normalize(),a0=G.r(0,PI);for(let j=1;j<q;j++)G.card(c,p0.clone().applyAxisAngle(ax,a0+j*PI/max(1,q-1)).multiplyScalar(sz),ax.clone().multiplyScalar(sz),cell,shade)}
 return G.out(ctx)}
// crown outlines: share of the full radius at height share t, gently lobed round the trunk
const lob=(a,k,p)=>1+k*sin(a*3+p)+k*.7*sin(a*5+p*2.3),dome=(t,lo=.35,e=.55)=>Math.pow(max(0,sin(PI*Math.pow(min(1,max(0,t*.97+.03)),lo+.3))),e);
const oval=(k,p,lo,e)=>(t,a)=>dome(t,lo,e)*lob(a+t*1.5,k,p);
// clipped crown: a rounded box
const boxy=(t,a)=>{const c=abs(cos(a)),s=abs(sin(a)),q=1/Math.pow(c**5+s**5,.2);return q*(1-.16*sm(.75,1,t)-.12*sm(.15,0,t))};
const EVER=new Set([CELL.spruce,CELL.pine,CELL.laurel,CELL.box]);
const W={grey:[.2,.17,.14],dark:[.12,.095,.075],lime:[.19,.165,.14],white:[1,1,1],cherry:[.17,.09,.07],pine:[.36,.17,.09]};
const TREES=[
 // 0-2 the common broadleaf, also what fills the woods: kept lean
 {h:12.6,y0:3.1,r:4.1,env:oval(.1,1),tr:.23,n:56,s:3,cell:CELL.oak,wood:W.grey,limbs:5,twigs:14,sides:6,ls:3},
 {h:13.8,y0:3.8,r:3.7,env:oval(.12,3,.45),tr:.21,n:56,s:2.9,cell:CELL.oak,wood:W.grey,limbs:5,twigs:14,sides:6,ls:3,tone:.93},
 {h:11.4,y0:2.7,r:4.3,env:oval(.13,5,.3),tr:.24,n:56,s:3,cell:CELL.lime,wood:W.dark,limbs:5,twigs:14,sides:6,ls:3},
 // 3-5 conifers
 {f:conifer,h:18.5,y0:2.4,r:3.3,levels:21,per:7,tr:.26,droop:.42},{f:conifer,h:15,y0:.9,r:3.7,levels:19,per:7,tr:.24,droop:.3,tone:1.1},
 {h:15.5,y0:7.6,r:3.5,env:oval(.2,2,.3,.6),tr:.24,n:44,s:2.5,cell:CELL.pine,wood:W.pine,limbs:7,twigs:14,sides:6,fork:8,lean:.5,flat:1,sag:.1},
 // 6-8 planes; the last is the lake promenade's cut-back form
 {h:13.2,y0:3.5,r:5.5,env:oval(.1,2,.38,.5),tr:.36,n:91,s:3,cell:CELL.plane,bark:2,wood:W.white,limbs:7,twigs:18},{h:12.2,y0:3.3,r:5.7,env:oval(.13,4,.3,.5),tr:.4,n:91,s:3,cell:CELL.plane,bark:2,wood:W.white,limbs:7,twigs:18,lean:.45},
 {h:8.6,y0:3.3,r:4.9,env:oval(.07,1,.2,.38),tr:.36,n:87,s:2.6,cell:CELL.plane,bark:2,wood:W.white,limbs:8,twigs:18,fork:3,shell:1,sag:.2},
 // 9-11 limes: two clipped as on Bahnhofstrasse, one grown freely
 {h:8.8,y0:3.2,r:2.25,env:boxy,tr:.17,n:93,s:1.75,cell:CELL.lime,wood:W.lime,limbs:7,twigs:16,shell:1,inner:.62,lean:.1},{h:9.4,y0:3.4,r:2.35,env:boxy,tr:.19,n:93,s:1.8,cell:CELL.lime,wood:W.lime,limbs:7,twigs:16,shell:1,inner:.62,lean:.12,tone:.94},
 {h:12.4,y0:2.9,r:3.9,env:oval(.07,3,.32,.62),tr:.25,n:91,s:2.6,cell:CELL.lime,wood:W.lime,limbs:7,twigs:18},
 // 12-14 horse chestnuts
 ...[[11.6,4.7,1],[12.6,4.8,3],[10.4,4.4,5]].map(([h,r,p],i)=>({h,y0:2.7,r,env:oval(.06,p,.34,.45),tr:.3,n:91,s:2.8,cell:CELL.chestnut,wood:W.dark,limbs:7,twigs:18,tone:.98-.04*i})),
 // 15-17 maples
 ...[[11.2,3.9,2],[12.4,3.8,4],[9.6,3.5,6]].map(([h,r,p],i)=>({h,y0:2.7,r,env:oval(.08,p,.4,.55),tr:.21,n:90,s:2.4,cell:CELL.maple,wood:W.grey,limbs:7,twigs:20,tone:1.04-.05*i})),
 // 18-20 birches
 ...[[12.6,2.7,1],[11.2,2.5,3],[13.8,2.9,5]].map(([h,r,p],i)=>({h,y0:2.5,r,env:oval(.13,p,.45,.75),tr:.14,n:88,s:2.1,cell:CELL.birch,bark:3,wood:W.white,limbs:8,twigs:18,hang:1,fork:3.2,lean:.35,inner:.35})),
 // 21-23 cherries
 ...[[7.4,3.4,2],[6.6,3.5,4],[8.2,3.3,6]].map(([h,r,p],i)=>({h,y0:2.2,r,env:oval(.1,p,.26,.55),tr:.17,n:88,s:2.1,cell:CELL.cherry,wood:W.cherry,limbs:7,twigs:20,fork:1.9,tone:1.02-.04*i})),
];
const SHRUBS=[{h:2.3,r:1.35,n:26,s:1.25,cell:CELL.oak},{h:1.7,r:1.1,n:32,s:.95,cell:CELL.laurel},{h:1.25,r:.95,n:30,s:.8,cell:CELL.flower},{h:1.05,r:.8,n:40,s:.6,cell:CELL.box,box:1},{h:2.1,r:1.15,n:32,s:1.05,cell:CELL.cherry,hang:1},{h:1.5,r:1.2,n:32,s:.95,cell:CELL.pine,tone:1.1}];
export default{id:'trees',provides:['tree','shrub'],variants:{tree:24,shrub:6},
 make(kit,name,v,ctx){if(name==='shrub')return shrub(ctx,'shrub'+v,SHRUBS[v]);const o=TREES[v];return(o.f||broad)(ctx,'tree'+v,o)}};
