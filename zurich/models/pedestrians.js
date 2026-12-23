// People of Zurich: 24 variants, one mesh each, under 700 triangles. They walk in the vertex shader. Front looks to -z.
// Use `Crowd` (below) for moving people; plain copies through registry.fleet('person') simply stand there.
import * as THREE from 'three';
import * as K from '../js/kit.js';
const POSE=`attribute vec4 limb;attribute vec4 gait;   // limb: kind (0 body,±1 leg,±2 arm,3 head,4 skirt), weights at the two joints, body size. gait: phase, stride (1 walk, 1.7 run), talking, 1-sitting
void bendX(inout vec3 p,inout vec3 n,float y,float z,float a){float c=cos(a),s=sin(a);p.yz=vec2(y,z)+mat2(c,s,-s,c)*(p.yz-vec2(y,z));n.yz=mat2(c,s,-s,c)*n.yz;}
void turnY(inout vec3 p,inout vec3 n,float a){float c=cos(a),s=sin(a);p.xz=mat2(c,-s,s,c)*p.xz;n.xz=mat2(c,-s,s,c)*n.xz;}
float hipA(float ph,float A){return A*(.05+.41*sin(ph));}
void pose(inout vec3 p,inout vec3 n){float S=limb.w,A=gait.y,sit=1.-gait.w,k=limb.x,w=gait.x,run=smoothstep(1.2,1.6,A),t=uTime+gait.x*3.;
 if(abs(k)==1.){float ph=w+(k>0.?0.:3.14159);bendX(p,n,.5*S,0.,limb.z*mix(-A*(.1+.85*pow(max(0.,cos(ph+.35)),1.4)),-1.5,sit));bendX(p,n,.92*S,0.,limb.y*mix(hipA(ph,A),1.5,sit));}
 else if(abs(k)==2.){float s=sin(w+(k>0.?3.14159:0.)),g=k>0.?gait.z:gait.z*.35;bendX(p,n,1.13*S,0.,limb.z*(.14+.16*A+run*1.1+.2*A*max(0.,s)+g*(1.45+.35*sin(t*2.6)*sin(t*.9))+sit*.7));bendX(p,n,1.4*S,0.,limb.y*(s*.36*A+g*(.25+.15*sin(t*1.7))+sit*.55));}
 else if(k==4.){float a=hipA(w,A),b=hipA(w+3.14159,A),q=mix(b,a,smoothstep(-.1,.1,p.x/S)),e=p.z<0.?max(a,b):min(a,b);bendX(p,n,.95*S,0.,limb.y*mix(mix(q,e,.55)*.9,1.4,sit));}
 else if(k==3.){turnY(p,n,(1.-min(A,1.))*.35*sin(t*.31)*sin(t*.17+2.));bendX(p,n,1.5*S,0.,-.05*A+gait.z*.07*sin(t*2.1));}
 float tw=k==0.?limb.y:abs(k)==2.?1.:0.;turnY(p,n,-tw*.13*A*sin(w));
 bendX(p,n,.9*S,0.,-run*.12*step(.0,1.5-abs(k)*step(abs(k),1.5)*1.6));
 p.y-=S*(.045*A*pow(sin(w),2.)+sit*.44);p.x+=sin(t*.6)*.009*(1.-min(A,1.))*p.y*gait.w;}
`;
const VH=POSE+'attribute vec4 tint;attribute float vary;varying vec4 vT;varying vec3 vO;varying float vV;vec3 posed;\n';
export const skin=K.patch(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.86,envMapIntensity:.8}),{vhead:VH,vert:'transformed=posed;vT=tint;vO=position/limb.w;vV=vary;',head:'varying vec4 vT;varying vec3 vO;varying float vV;float shoe=0.;',
 color:`{int st=int(vT.w*255.+.5);vec3 c=diffuseColor.rgb,t=vT.rgb*vT.rgb;vec3 o=vO;float px=max(length(fwidth(o)),.0004),ax=abs(o.x),front=smoothstep(.01,-.02,o.z);
 #define L(d) (1.-smoothstep(0.,px,d))
 float r1=fract(vV*3.71),r2=fract(vV*17.3),r3=fract(vV*7.13);
 if(st!=1&&st!=2&&st!=9&&vV>0.){float g=dot(c,vec3(.3,.6,.1));vec3 q=st==3?c*(.55+r1*1.1):mix(mix(vec3(g),c,.45+.8*r2),c.brg,r3*r3*.45)*(.65+.75*r1);c=q;}
 if(st==1||st==2){float dk=vV>0.?smoothstep(.74,1.,r2):0.;c*=mix(vec3(1.),vec3(.34,.25,.2),dk);}
 if(st==2&&o.z<-.02){float y=o.y;vec3 base=c;
  c*=1.-.22*exp(-pow((ax-.031)/.02,2.)-pow((y-1.645)/.014,2.));                                   // eye hollows
  c=mix(c,c*vec3(1.08,.8,.76),.5*exp(-pow((ax-.045)/.018,2.)-pow((y-1.598)/.018,2.)));             // cheeks
  float e=length(vec2((ax-.031)/.0135,(y-1.643)/.0066));c=mix(c,vec3(.72,.7,.67),L((e-1.)*.007));
  c=mix(c,vec3(.05,.04,.035),L(max(length(vec2(ax-.031,y-1.6435))-.0062,(e-1.)*.007)));
  c=mix(c,base*.3,L(max(abs(y-1.6505+(ax-.031)*(ax-.031)*14.)-.0016,abs(ax-.031)-.0145)));
  c=mix(c,t*.6+base*.12,.85*L(max(abs(y-1.667+(ax-.034)*(ax-.034)*16.)-.0034,abs(ax-.034)-.0185)));
  c=mix(c,base*vec3(.72,.4,.38),.9*L(max(abs(y-1.578-ax*ax*4.)-.0045,ax-.023)));c=mix(c,base*.3,.8*L(max(abs(y-1.5785-ax*ax*5.)-.0009,ax-.023)));
  c*=1.-.3*L(max(abs(y-1.606)-.002,ax-.011));}
 else if(st==3)c*=.7+.6*n3(vec3(atan(o.x,o.z)*13.,o.y*9.,1.))*n3(o*90.)+.15;
 else if(st==4||st==5){float b=1.13,v=(o.y-b)*.24;float in_=front*L(ax-v)*step(b,o.y);vec3 sh=t;if(st==5)sh=mix(sh,vec3(.09,.02,.03),L(ax-.016-(1.46-o.y)*.03));c=mix(c,sh,in_);c*=1.-.45*front*L(abs(ax-v-.004)-.003)*step(b,o.y);c*=1.-.35*front*L(abs(ax-v-.055+(max(0.,1.3-o.y))*.35)-.0025)*step(1.17,o.y);c*=1.-.5*front*L(ax-.003)*step(o.y,b);}
 else if(st==6){c*=1.-.45*front*L(abs(o.x-.035)-.0028);float by=fract((o.y+.02)/.14);if(o.y<1.38&&o.y>.8)c*=1.-.6*front*L(length(vec2(o.x,(by-.5)*.14))-.011);c*=1.-.3*front*L(abs(ax-.05-(o.y-1.3)*.5)-.003)*step(1.26,o.y);}
 else if(st==7){float q=fract(o.y/.085);c*=.62+.45*sqrt(sin(q*3.1416));c*=1.-.5*front*L(ax-.005);c*=.9+.2*n3(o*26.);}
 else if(st==8){c*=.8+.35*n3(o*vec3(9.,5.,9.));c*=1.+.25*exp(-pow((o.y-.62)/.16,2.))*front;c*=.93+.14*n3(o*160.);}
 else if(st==9){c=mix(c,t,step(o.y,.028));}
 else if(st==10)c=mix(c,t,smoothstep(.5-px*18.,.5+px*18.,abs(fract(o.y/.055)*2.-1.)));
 else if(st==11){float a=step(.5,fract(o.y/.075)),b=step(.5,fract(atan(o.x,-o.z)*2.2));c=mix(c,t,.5*a+.5*b);c*=1.-.4*front*L(ax-.004);}
 else if(st==12)c=mix(c,t,step(.6,fract(o.y/.04+atan(o.x,o.z)*.3)));
 else if(st==13){c=mix(c,t,step(1.27,o.y));c*=1.-.6*front*L(ax-.004);c*=1.-.4*front*L(abs(o.y-1.02-ax*.3)-.003)*step(.05,ax);}
 if(st!=1&&st!=2&&st!=3&&st!=9){c*=.8+.32*n3(o*vec3(8.,5.,8.)+vV*9.);c*=.94+.12*n3(o*110.);}
 diffuseColor.rgb=c;}`,rough:'if(int(vT.w*255.+.5)<3)roughnessFactor=.62;'});
{const f=skin.onBeforeCompile;skin.onBeforeCompile=s=>{f(s);s.vertexShader=s.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nposed=position;pose(posed,objectNormal);')};skin.customProgramCacheKey=()=>'pedestrian'}
export const shade=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking});
shade.onBeforeCompile=s=>{s.uniforms.uTime=K.U.time;s.vertexShader='uniform float uTime;\n'+POSE+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n{vec3 nn=vec3(0.,1.,0.);pose(transformed,nn);}')};shade.customProgramCacheKey=()=>'pedestrian-shade';
// ---------------------------------------------------------------------------------------------------- the body
const C=new THREE.Color();
class Body{
 constructor(s,head){this.S=s;this.hs=head;this.P=[];this.N=[];this.c=[];this.t=[];this.l=[];this.I=[]}
 v(x,y,z,o,k){const S=this.S,i=this.P.length/3;this.P.push(x*S,y*S,z*S);this.N.push(0,0,0);C.set(o.c);this.c.push(C.r*255,C.g*255,C.b*255,255);C.set(o.t||'#ffffff');this.t.push(Math.sqrt(C.r)*255,Math.sqrt(C.g)*255,Math.sqrt(C.b)*255,o.s||0);this.l.push(k[0],k[1]||0,k[2]||0,S);return i}
 tri(a,b,c){this.I.push(a,b,c)}
 /** skin over rings from bottom to top. ring: [y,rx,rz,x,z,w1,w2,frontLift]; o: {c colour,t second colour,s style}, kind of limb */
 loft(R,n,o,kind=0,{bot=0,top=0,arc=0}={}){const base=this.P.length/3,q=[];for(const[y,rx,rz=rx,x=0,z=0,w1=0,w2=0,up=0]of R)for(let i=0;i<n;i++){const a=i/n*6.28318,f=Math.max(0,Math.cos(a));this.v(x+Math.sin(a)*rx,y+up*f*f,z-Math.cos(a)*rz,o,[kind,w1,w2])}
  for(let r=0;r+1<R.length;r++)for(let i=0;i<n;i++){const a=base+r*n+i,b=base+r*n+(i+1)%n;this.tri(a,a+n,b);this.tri(b,a+n,b+n)}
  const cap=(r,h,up)=>{const[y,,,x=0,z=0,w1=0,w2=0]=R[r],c=this.v(x,y+h,z,o,[kind,w1,w2]);for(let i=0;i<n;i++){const a=base+r*n+i,b=base+r*n+(i+1)%n;up?this.tri(a,c,b):this.tri(b,c,a)}};if(top)cap(R.length-1,top===true?0:top,1);if(bot)cap(0,bot===true?0:-bot,0);return this}
 /** box with sharp edges, tilted by rx (nose up/down) and rz */
 /** only its front */
 strap(...a){this.one=1;this.box(...a);this.one=0;return this}
 box(x,y,z,w,h,d,o,k=[0,0,0],rx=0,rz=0){const e=new THREE.Euler(rx,0,rz),V=new THREE.Vector3();for(const[u,v,s]of[[[1,0,0],[0,1,0],[0,0,1]],[[-1,0,0],[0,1,0],[0,0,-1]],[[0,0,-1],[0,1,0],[1,0,0]],[[0,0,1],[0,1,0],[-1,0,0]],[[1,0,0],[0,0,-1],[0,1,0]],[[1,0,0],[0,0,1],[0,-1,0]]].slice(this.one?1:0,this.one?2:6)){const q=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>{V.set((u[0]*a+v[0]*b+s[0])*w/2,(u[1]*a+v[1]*b+s[1])*h/2,(u[2]*a+v[2]*b+s[2])*d/2).applyEuler(e);return this.v(x+V.x,y+V.y,z+V.z,o,k)});this.tri(q[0],q[1],q[2]);this.tri(q[0],q[2],q[3])}return this}
 geometry(){const g=new THREE.BufferGeometry(),A=(n,a,k,T=Float32Array,nm=false)=>g.setAttribute(n,new THREE.BufferAttribute(new T(a),k,nm));A('position',this.P,3);A('color',this.c,4,Uint8Array,true);A('tint',this.t,4,Uint8Array,true);A('limb',this.l,4);g.setIndex(this.I);g.computeVertexNormals();return g}}
const SK={s:1,c:'#d9a88a'},skinOf=c=>({c,s:1});
/** one person. d: see WHO */
function person(d){const s=d.size||1,kid=s<.85,H=kid?1.22:1,b=new Body(s,H),f=d.f?1:0,K0=d.bulk||0,bel=d.belly||0,sk=skinOf(d.skin||'#dba98b'),top=d.top,leg=d.leg,sh={c:d.shoe||'#2a2422',t:d.sole||'#1c1a19',s:9};
 const long={hip:0,thigh:.2,knee:.42}[top.len||'hip'],bare=leg.kind==='shorts'||leg.kind==='skirt',slim=leg.slim?.86:1;
 for(const x of[-1,1]){const X=x*.085;   // legs and shoes
  b.loft([[0,.047,.128,X*1.05,-.045,1,1],[.05,.046,.122,X*1.05,-.043,1,1],[.115,.04,.05,X,.004,1,1]],6,sh,x);
  const lg=leg.kind==='trousers',c=lg?leg:leg.tights?{c:leg.tights}:sk,w=(lg?1.12:.92)*slim*(leg.wide?1.18:1);
  b.loft([[.085,.044*w*(leg.wide?1.5:1.05),.05*w*(leg.wide?1.4:1),X,.004,1,1],[.32,.056*w,.064*w,X,.014,1,1],[.5,.056*w,.062*w,X,-.004,1,.5],[.68,.073*w,.08*w,X,-.004,1,0],[.9,.074+K0*.3,.1+K0*.3,X*.9,.004,.55,0]],6,c,x);
  if(leg.kind==='shorts')b.loft([[.52,.082,.09,X,-.002,1,.35],[.9,.079,.106,X*.88,.004,.55,0]],6,leg,x)}
 if(leg.kind==='skirt')b.loft([[leg.to||.5,.19+(leg.flare||0),.17+(leg.flare||0),0,0,.95],[.75,.18,.15,0,.004,.55],[1,.14,.108]],10,leg,4);
 // trunk
 const W=.142+K0*.7-f*.014+bel*.35,B=.15+K0,hipR=.158+K0*.7+f*.008;const ty=top;
 b.loft([[.855,hipR+.02,.152+K0+bel*.3,0,.004,0],[.95,hipR+.004,.126+K0+bel*.6,0,.002-bel*.2,.1],[1.09,W,.1+K0+bel,0,-bel*.45,.35],[1.27,.166+K0*.8-f*.012,.112+K0+f*.014,0,-.004-f*.012,.8],[1.395,.17+K0*.6-f*.018,.088+K0*.7,0,.004,1],[1.452,.098,.068,0,.008,1],[1.492,.054,.057,0,.006,1]].slice(long?1:0),10,ty,0);
 if(long)b.loft([[.84-long,hipR+.035+(top.flare||0),.135+K0+(top.flare||0),0,.004,.95],[.9,hipR+.012,.128+K0+bel*.45,0,.002,.25],[1.04,W+.008,.106+K0+bel*.8,0,-bel*.35,0]],10,ty,4);
 // arms
 const slv=top.sleeve==='short',aw=1+K0*4,pose=(k,x)=>d['arm'+(x>0?'R':'L')]||null;
 for(const x of[-1,1]){const P=pose('',x),sx=x*(.181+K0*.5-f*.016);
  const seg=(R,o,k,opt)=>b.loft(R,6,o,k,opt);
  if(!P){seg([[slv?1.2:.875,(slv?.049:.034)*aw,(slv?.054:.038)*aw,sx+x*(slv?.02:.05),slv?0:-.006,1,slv?0:1],...(slv?[]:[[1.13,.043*aw,.047*aw,sx+x*.028,.004,1,.5]]),[1.36,.046*aw,.056*aw,sx+x*.002,.004,.9,0],[1.42,.034*aw,.044*aw,sx-x*.02,.006,.6,0]],top,x*2,{top:.012});
   if(slv)seg([[.87,.025,.029,sx+x*.05,-.004,1,1],[1.13,.036,.04,sx+x*.028,.004,1,.5],[1.24,.042,.045,sx+x*.018,.004,1,0]],sk,x*2);
   b.loft([[.735,.016,.03,sx+x*.045,-.022,1,1],[.8,.02,.046,sx+x*.052,-.016,1,1],[.885,.022,.028,sx+x*.05,-.006,1,1]],5,d.glove?{c:d.glove}:sk,x*2,{bot:.012})}
  else{ // arm fixed in a pose: elbow and hand given as [x,y,z]
   const S0=[sx,1.37,.004],E=P[0],Hn=P[1],o=slv?sk:top,tube=(A,B,r0,r1,oo,cap)=>{const a=new THREE.Vector3(...A),e=new THREE.Vector3(...B),dir=e.clone().sub(a).normalize(),u=new THREE.Vector3(Math.abs(dir.y)>.9?1:0,Math.abs(dir.y)>.9?0:1,0).cross(dir).normalize(),v=dir.clone().cross(u),base=b.P.length/3;for(const[q,r]of[[a,r0],[e,r1]])for(let i=0;i<6;i++){const t=i/6*6.2832;b.v(q.x+(u.x*Math.cos(t)+v.x*Math.sin(t))*r,q.y+(u.y*Math.cos(t)+v.y*Math.sin(t))*r,q.z+(u.z*Math.cos(t)+v.z*Math.sin(t))*r,oo,[0,1,0])}for(let i=0;i<6;i++){const p=base+i,n=base+(i+1)%6;b.tri(p,n,p+6);b.tri(n,n+6,p+6)}if(cap){const c=b.v(e.x+dir.x*r1,e.y+dir.y*r1,e.z+dir.z*r1,oo,[0,1,0]);for(let i=0;i<6;i++)b.tri(base+6+i,base+6+(i+1)%6,c)}};
   tube([S0[0]-x*.02,1.42,.004],E,.054*aw,.043*aw,top,true);tube(E,Hn,.043*aw,.032*aw,o);const D=new THREE.Vector3(...Hn).sub(new THREE.Vector3(...E)).normalize();tube(Hn,[Hn[0]+D.x*.085,Hn[1]+D.y*.085,Hn[2]+D.z*.085],.026,.03,d.glove?{c:d.glove}:sk,true)}}
 // head: the measures are for an adult and grow around the chin for children
 const h=(R)=>R.map(([y,rx,rz,x,z,a,c,up])=>[1.525+(y-1.525)*H,rx*H,(rz??rx)*H,(x||0)*H,(z||0)*H,0,0,(up||0)*H]);
 b.loft([[1.43,.052,.054,0,.012],[1.56,.048,.052,0,.012]],6,sk,3);
 b.loft(h([[1.527,.03,.036,0,-.05],[1.548,.052,.066,0,-.022],[1.59,.066,.086,0,-.006],[1.645,.0735,.094,0,0],[1.7,.072,.092,0,.002],[1.74,.045,.06,0,.006]]),10,{c:d.skin||'#dba98b',t:d.brow||d.hair?.c||'#3a2a20',s:kid?2:2},3,{bot:true});
 {const o=sk,y=q=>1.525+(q-1.525)*H,z=q=>q*H,k=[3,0,0],a=b.v(0,y(1.648),z(-.092),o,k),l=b.v(-.013*H,y(1.605),z(-.088),o,k),r=b.v(.013*H,y(1.605),z(-.088),o,k),t=b.v(0,y(1.61),z(-.116),o,k);b.tri(a,t,l);b.tri(a,r,t);b.tri(l,t,r)}
 for(const x of[-1,1])if(!d.hat?.ears&&d.hair?.k!=='long')b.box(x*.076*H,1.525+.1*H,.008,.014*H,.05*H,.032*H,sk,[3,0,0]);
 const hr=d.hair,ho=hr&&{c:hr.c,s:3};
 if(hr&&hr.k!=='bald'){const low=hr.k==='long'?1.43:hr.k==='bob'?1.535:1.6,wide=hr.k==='short'?.078:.088;
  if(!d.hat)b.loft(h([[low,wide*(hr.k==='long'?.95:1),hr.k==='short'?.088:.082,0,hr.k==='short'?.014:.028,0,0,1.7-low],[1.655,.081,.099,0,.01,0,0,.048],[1.712,.079,.099,0,.006],[1.752,.052,.068,0,.008]]),9,ho,3,{top:.012});
  else b.loft(h([[low,wide,.084,0,hr.k==='short'?.014:.026,0,0,1.69-low],[1.68,.079,.098,0,.008]]),9,ho,3);
  if(hr.k==='bun')b.loft(h([[1.69,.02,.02,0,.105],[1.715,.036,.036,0,.115],[1.75,.02,.02,0,.108]]),6,ho,3,{top:.008,bot:.008});
  if(hr.k==='tail')b.loft(h([[1.5,.012,.014,0,.12],[1.6,.026,.026,0,.13],[1.69,.02,.02,0,.1]]),6,ho,3,{top:.008,bot:.01})}
 if(hr?.k==='bald')b.loft(h([[1.6,.0775,.09,0,.012,0,0,.02],[1.665,.079,.092,0,.012,0,0,.03]]),9,ho,3);
 if(hr?.beard)b.loft(h([[1.522,.034,.04,0,-.05],[1.55,.056,.07,0,-.0225],[1.592,.0685,.088,0,-.0058,0,0,-.03]]),9,{c:hr.c,s:3},3);
 const hat=d.hat;if(hat?.k==='beanie')b.loft(h([[1.665,.086,.104,0,.006,0,0,.012],[1.7,.088,.106,0,.006,0,0,.006],[1.75,.075,.09,0,.008],[1.785,.035,.04,0,.01]]),9,hat,3,{top:hat.bobble?.05:.008});
 if(hat?.k==='cap')b.loft(h([[1.69,.0845,.102,0,.004],[1.74,.074,.09,0,.006],[1.768,.036,.044,0,.006]]),9,hat,3,{top:.005}).box(0,1.525+.172*H,-.135*H,.13*H,.008,.1*H,hat,[3,0,0],-.15);
 if(hat?.k==='brim')b.loft(h([[1.692,.15,.165,0,0],[1.7,.09,.108,0,.004],[1.775,.076,.092,0,.004]]),9,hat,3,{top:.004});
 if(hat?.k==='helmet')b.loft(h([[1.64,.094,.112,0,.01,0,0,.055],[1.72,.096,.114,0,.008],[1.78,.055,.066,0,.008]]),9,hat,3,{top:.01}).box(0,1.525+.18*H,-.105*H,.13*H,.05*H,.03,{c:'#20262c',s:0},[3,0,0]);
 if(d.glasses)for(const x of[-1,1])b.strap(x*.031*H,1.525+.118*H,-.0985*H,.042*H,.028*H,.004,{c:d.glasses},[3,0,0]);
 if(d.phones)b.box(0,1.525+.24*H,.01,.13*H,.014,.024,{c:'#26282c'},[3,0,0]).box(-.084*H,1.525+.11*H,.01,.026,.06,.05,{c:'#26282c'},[3,0,0]).box(.084*H,1.525+.11*H,.01,.026,.06,.05,{c:'#26282c'},[3,0,0]);
 if(d.scarf)b.loft([[1.425,.084,.082,0,-.004,1],[1.47,.092,.09,0,-.006,1],[1.515,.066,.068,0,-.006,1]],9,d.scarf,0).box(.045,1.31,-.134-K0,.06,.26,.02,d.scarf,[0,.9,0],.06);
 else if(d.collar)b.loft([[1.43,.088,.078,0,.008,1],[1.5,.076,.074,0,.012,1,0,-.03]],9,d.collar,0);
 // what they carry
 const hx=x=>x*(.242+K0*.5);
 for(const g of d.bags||[]){const x=g.x||1;
  if(g.k==='pack')b.loft([[.98,.13,.055,0,.185+K0,.4],[1.06,.145,.075,0,.195+K0,.5],[1.3,.14,.07,0,.185+K0,.9],[1.42,.09,.04,0,.16+K0,1]],6,g,0,{top:.01,bot:.01});for(const x of g.k==='pack'?[-.1,.1]:[])b.strap(x,1.255,-.119-K0,.034,.27,.014,g,[0,.8,0],.07).strap(x,1.416,-.079-K0,.034,.1,.014,g,[0,1,0],.8).strap(x,1.462,-.012,.034,.12,.014,g,[0,1,0],1.45);
  if(g.k==='shop')b.box(hx(x),.5,-.02,.12,.34,.27,g,[x*2,1,1]).box(hx(x),.71,-.02,.008,.1,.12,{c:g.t||g.c},[x*2,1,1]);
  if(g.k==='case')b.box(hx(x),.55,-.02,.08,.3,.4,g,[x*2,1,1]).box(hx(x),.72,-.02,.02,.04,.12,g,[x*2,1,1]);
  if(g.k==='hand')b.box(x*(.225+K0),.98,.02,.09,.2,.27,g,[0,.3,0]).strap(x*(.15+K0*.7),1.27,-.075-K0*.8,.018,.42,.012,g,[0,.7,0],.18,x*.3);
  if(g.k==='camera')b.box(0,1.1,-.145-K0-bel*1.4,.13,.085,.06,g,[0,.4,0]).box(0,1.1,-.19-K0-bel*1.4,.06,.06,.06,{c:'#15171a'},[0,.4,0]).strap(-.06,1.29,-.122-K0,.012,.32,.008,g,[0,.8,0],-.1,-.12).strap(.06,1.29,-.122-K0,.012,.32,.008,g,[0,.8,0],-.1,.12);
  if(g.k==='skis'){const o1={c:g.c},o2={c:g.t};b.box(.2,1.53,.12,.075,.02,1.72,o1,[0,1,0],-.42).box(.2,1.556,.13,.075,.02,1.72,o2,[0,1,0],-.42).box(.2,1.2,-.765,.07,.02,.23,o1,[0,1,0],.22).box(.2,1.565,.12,.08,.05,.28,{c:'#1d2024'},[0,1,0],-.42)}
  if(g.k==='phone')b.box(.1,1.31,-.34,.07,.14,.01,{c:'#14171c'},[0,1,0],-.6);
  if(g.k==='pram'){const m={c:'#33373c'},w={c:'#1d1e20'};b.box(0,.62,-.8,.36,.2,.68,g,[0,0,0]).loft([[.72,.18,.2,0,-.96],[.88,.17,.18,0,-.93],[.98,.1,.1,0,-.9]],8,g,0,{top:.01}).box(0,.98,-.42,.42,.025,.025,m).box(-.2,.72,-.52,.02,.6,.02,m,[0,0,0],.45).box(.2,.72,-.52,.02,.6,.02,m,[0,0,0],.45).box(0,.36,-.82,.34,.03,.6,m);for(const X of[-.22,.22])for(const Z of[-1.08,-.58]){const c=b.P.length/3;for(const q of[-.018,.018])for(let i=0;i<8;i++){const a=i/8*6.2832;b.v(X+q,.13+Math.cos(a)*.13,Z+Math.sin(a)*.13,w,[0,0,0])}for(let i=0;i<8;i++){const p=c+i,n=c+(i+1)%8;b.tri(p,p+8,n);b.tri(n,p+8,n+8)}for(let i=1;i<7;i++){b.tri(c,c+i,c+i+1);b.tri(c+8,c+9+i,c+8+i)}}}
 }
 return b.geometry()}
// ---------------------------------------------------------------------------------------------------- who is about
const T=(c,o={})=>({kind:'trousers',c,s:0,...o}),J=(c='#3d4d66',o={})=>({kind:'trousers',c,s:8,...o}),short=(c,k={})=>({k:'short',c,...k});
const PRAM=[[.27,1.12,-.06],[.17,1.0,-.34]],mir=([a,b])=>[[-a[0],a[1],a[2]],[-b[0],b[1],b[2]]],SKI=[[.31,1.2,-.2],[.23,1.4,-.33]],PHONE=[[.27,1.13,-.05],[.13,1.25,-.27]];
/** [everybody], summer clothes, winter clothes */
const WHO=[
 [{size:1.03,hair:short('#4a3525'),shoe:'#1b1613',bags:[{k:'case',c:'#3a2618'}]},{top:{c:'#27324a',t:'#f2f2f0',s:5},leg:T('#27324a')},{top:{c:'#2a2f3a',t:'#e8e8e8',s:6,len:'knee'},leg:T('#23262e'),bulk:.012,scarf:{c:'#6d7480',t:'#8b929e',s:12},glove:'#17181a'}],
 [{f:1,size:.97,hair:{k:'bob',c:'#7a5533'},shoe:'#1b1613',bags:[{k:'hand',c:'#6b2f2a',x:-1}]},{top:{c:'#3a3d45',t:'#f4f1ea',s:4},leg:{kind:'skirt',c:'#3a3d45',to:.52}},{top:{c:'#b08a5c',t:'#fff',s:6,len:'knee',flare:.02},leg:T('#26272b',{slim:1}),bulk:.008,scarf:{c:'#e6dfd2',t:'#cfc5b2',s:12}}],
 [{size:1.0,hair:{k:'bald',c:'#8d8a86'},belly:.03,glasses:'#22262b',shoe:'#1b1613'},{top:{c:'#5b6068',t:'#dfe7f2',s:5},leg:T('#5b6068')},{top:{c:'#53565c',t:'#fff',s:6,len:'knee'},leg:T('#383b41'),bulk:.012,scarf:{c:'#7c2f33',t:'#93464a',s:12},hat:{k:'brim',c:'#3d3f44'}}],
 [{size:1.02,hair:short('#2b1f18'),shoe:'#e9e7e2',sole:'#fff',bags:[{k:'pack',c:'#39424d'}]},{top:{c:'#7d8f6e',s:0,sleeve:'short'},leg:{kind:'shorts',c:'#b7a988'}},{top:{c:'#2f4a3c',s:7},leg:J('#2e3a4d'),bulk:.024,hat:{k:'beanie',c:'#c08a2e'},collar:{c:'#2f4a3c',s:7}}],
 [{f:1,size:.95,hair:{k:'long',c:'#c39a5c'},shoe:'#f0eee9',sole:'#fff',bags:[{k:'pack',c:'#a24a3a'}]},{top:{c:'#f0ede4',t:'#26344f',s:10,sleeve:'short'},leg:J('#7f97b5',{wide:1})},{top:{c:'#d9d3c6',s:7},leg:J('#51617a',{wide:1}),bulk:.024,scarf:{c:'#8d3f4a',t:'#b06a72',s:12}}],
 [{f:1,size:.94,skin:'#a9744f',hair:{k:'bun',c:'#1d1512'},armR:PHONE,shoe:'#e9e7e2',sole:'#fff',bags:[{k:'phone'},{k:'hand',c:'#d8cba9',x:-1}]},{top:{c:'#c9654e',s:0,sleeve:'short'},leg:T('#e8e2d4',{wide:1})},{top:{c:'#7a4b57',s:0,len:'thigh'},leg:J('#22262e',{slim:1}),bulk:.014,scarf:{c:'#d8cba9',t:'#c2b38d',s:12}}],
 [{f:1,size:.96,hair:{k:'long',c:'#5a3a26'},shoe:'#3a2a20',bags:[{k:'shop',c:'#f4f2ec',t:'#b5202c',x:1},{k:'shop',c:'#2f5d50',t:'#d8c690',x:-1}]},{top:{c:'#86a7c4',s:0,sleeve:'short'},leg:{kind:'skirt',c:'#86a7c4',to:.46,flare:.05}},{top:{c:'#8f2f3a',t:'#fff',s:6,len:'thigh',flare:.02},leg:J('#262b36',{slim:1}),bulk:.012,hat:{k:'beanie',c:'#e4ddd0',bobble:1}}],
 [{size:1.01,hair:short('#6b4a2c',{beard:1}),shoe:'#6b4527',bags:[{k:'shop',c:'#c9a36a',t:'#8f6b3a',x:1}]},{top:{c:'#e9eef2',t:'#6d8fb3',s:11},leg:J('#4b5c77')},{top:{c:'#8a3b2f',t:'#2e2a2a',s:11,len:'hip'},leg:J('#33405a'),bulk:.022,scarf:{c:'#454a52',t:'#5b616b',s:12}}],
 [{f:1,size:.94,hair:{k:'bob',c:'#2c2422'},bulk:.012,shoe:'#50382a',bags:[{k:'hand',c:'#2f3e5a',x:1},{k:'shop',c:'#d7dfe0',t:'#3c7a9a',x:-1}]},{top:{c:'#e3c878',s:0,sleeve:'short'},leg:T('#4a5870')},{top:{c:'#35506b',s:7,len:'thigh'},leg:T('#2a2b30',{slim:1}),bulk:.026,collar:{c:'#35506b',s:7}}],
 [{f:1,size:.96,hair:{k:'tail',c:'#8b6238'},armR:PRAM,armL:mir(PRAM),shoe:'#e9e7e2',sole:'#fff',bags:[{k:'pram',c:'#3d5a58'}]},{top:{c:'#f0e6da',s:0,sleeve:'short'},leg:J('#6681a3')},{top:{c:'#5b6f5a',s:7},leg:J('#2f3a4c'),bulk:.022}],
 [{size:1.03,hair:short('#8a6a42',{beard:1}),shoe:'#5c5650',sole:'#ddd'},{top:{c:'#52708a',s:0,sleeve:'short'},leg:{kind:'shorts',c:'#5a5d50'}},{top:{c:'#c0692a',t:'#2c3138',s:13},leg:J('#38445a'),bulk:.024,hat:{k:'beanie',c:'#30353d'}}],
 [{f:1,size:.68,hair:{k:'tail',c:'#c8a266'},shoe:'#d86a86',sole:'#fff'},{top:{c:'#f3c5cf',t:'#fff',s:10,sleeve:'short'},leg:{kind:'skirt',c:'#5f86b5',to:.52,flare:.05}},{top:{c:'#c94f78',s:7},leg:T('#4d3f66'),bulk:.026,hat:{k:'beanie',c:'#f0e7ea',bobble:1},glove:'#7a4aa0'}],
 [{size:.72,hair:short('#6a4a2e'),shoe:'#3f6fae',sole:'#fff',bags:[{k:'pack',c:'#d29a2c'}]},{top:{c:'#d8543c',t:'#f5efe0',s:10,sleeve:'short'},leg:{kind:'shorts',c:'#39465c'}},{top:{c:'#2d6fa8',t:'#e2b32f',s:13},leg:T('#2c313c'),bulk:.026,hat:{k:'beanie',c:'#d8543c'},glove:'#222'}],
 [{size:.98,hair:{k:'bald',c:'#d9d6d0'},brow:'#b9b4ac',belly:.035,skin:'#dfae94',glasses:'#6b6255',shoe:'#4a3626'},{top:{c:'#cdd8d0',t:'#8fa79a',s:11,sleeve:'short'},leg:T('#a49473'),hat:{k:'brim',c:'#d9caa2'}},{top:{c:'#5a5140',t:'#fff',s:6,len:'thigh'},leg:T('#4a4438'),bulk:.016,hat:{k:'cap',c:'#4d4a45'},scarf:{c:'#3c5a48',t:'#54755f',s:12}}],
 [{f:1,size:.92,hair:{k:'bob',c:'#dcd8d2'},brow:'#a39c93',skin:'#e0b299',bulk:.012,shoe:'#4a3a34',bags:[{k:'hand',c:'#4a3a34',x:1}]},{top:{c:'#b7a3c4',s:0},leg:T('#e4ddcf')},{top:{c:'#5c3e5a',t:'#fff',s:6,len:'knee',flare:.015},leg:T('#2c2a2e'),bulk:.022,scarf:{c:'#d5c7d8',t:'#b59fbb',s:12}}],
 [{size:1.02,hair:short('#94703f')},{top:{c:'#b5452f',t:'#33383d',s:13},leg:{kind:'shorts',c:'#6b6756'},shoe:'#6a5138',bags:[{k:'pack',c:'#2f6b7a'}],hat:{k:'cap',c:'#d9d2bf'}},{top:{c:'#1f6f9c',t:'#e6552c',s:13,len:'hip'},leg:T('#23272e',{wide:1}),bulk:.03,shoe:'#d8d9da',sole:'#333',hat:{k:'helmet',c:'#e9ebec'},glove:'#1b1d20',armR:SKI,bags:[{k:'skis',c:'#d8342c',t:'#1d1f24'}]}],
 [{f:1,size:.96,hair:{k:'tail',c:'#4f3524'}},{top:{c:'#4c8c86',s:0,sleeve:'short'},leg:{kind:'shorts',c:'#4b4a45'},shoe:'#7a5a3c',bags:[{k:'pack',c:'#d08a2e'}],hat:{k:'cap',c:'#7d3b45'}},{top:{c:'#e9e4dc',t:'#3d8f98',s:13},leg:T('#7b2f4a',{wide:1}),bulk:.028,shoe:'#e8e8ea',sole:'#333',hat:{k:'beanie',c:'#3d8f98',bobble:1},glove:'#e9e4dc',armR:SKI,bags:[{k:'skis',c:'#f0f0ee',t:'#28a0a8'}]}],
 [{size:1.02,hair:short('#33251c'),shoe:'#e2e94a',sole:'#fff'},{top:{c:'#2f7dc0',s:0,sleeve:'short'},leg:{kind:'shorts',c:'#1f2329'}},{top:{c:'#d8e23a',t:'#23272d',s:13},leg:T('#1f2329',{slim:1}),hat:{k:'beanie',c:'#23272d'},glove:'#23272d'}],
 [{f:1,size:.96,hair:{k:'tail',c:'#a87c48'},shoe:'#f07a5a',sole:'#fff'},{top:{c:'#e85a78',s:0,sleeve:'short'},leg:T('#22252c',{slim:1})},{top:{c:'#5b4a8c',t:'#e85a78',s:13},leg:T('#1f2228',{slim:1}),hat:{k:'cap',c:'#22252c'}}],
 [{size:1.0,skin:'#d8aa80',hair:short('#17130f'),belly:.02,glasses:'#1b1d20',shoe:'#d5d3cd',sole:'#fff',bags:[{k:'camera',c:'#24272b'}]},{top:{c:'#f0efe9',s:0,sleeve:'short'},leg:{kind:'shorts',c:'#8f8468'},hat:{k:'cap',c:'#a5322c'}},{top:{c:'#a5322c',s:7},leg:J('#3a4458'),bulk:.026,hat:{k:'beanie',c:'#e9e9e6'}}],
 [{f:1,size:.93,skin:'#dcb18a',hair:{k:'long',c:'#17130f'},shoe:'#efece6',sole:'#fff',bags:[{k:'hand',c:'#c8a05a',x:-1}]},{top:{c:'#f5f1e6',s:0,sleeve:'short'},leg:{kind:'skirt',c:'#d98f7d',to:.36,flare:.07},hat:{k:'brim',c:'#e6d6ab'}},{top:{c:'#e8dcc8',s:7,len:'thigh'},leg:T('#3a3c42',{slim:1}),bulk:.026,hat:{k:'beanie',c:'#b8474f'}}],
 [{size:1.05,skin:'#7a4d34',hair:short('#15100d'),shoe:'#efece6',sole:'#fff'},{top:{c:'#e0ddd2',s:0,sleeve:'short'},leg:J('#3c4f70')},{top:{c:'#3b3f36',s:7},leg:J('#20242c'),bulk:.026,collar:{c:'#3b3f36',s:7}}],
 [{f:1,size:.98,hair:{k:'bob',c:'#93402a'},shoe:'#2d2726'},{top:{c:'#33584a',s:0,sleeve:'short'},leg:T('#d9cfba',{wide:1})},{top:{c:'#7c8794',t:'#e9e2d4',s:4,len:'knee'},leg:J('#2b3342',{slim:1}),bulk:.014,scarf:{c:'#d2a03c',t:'#b9862a',s:12}}],
 [{size:.95,hair:short('#54402c'),phones:1,shoe:'#c8443a',sole:'#fff',bags:[{k:'pack',c:'#23262b'}]},{top:{c:'#33363d',s:0,sleeve:'short'},leg:J('#8ba0b8',{wide:1})},{top:{c:'#8b8f96',t:'#2b2e34',s:13},leg:T('#3d4038',{wide:1}),bulk:.02}]];
export const ROLE={banker:[0,1,2],student:[3,4,5,23],shopper:[6,7,8],pram:[9],father:[10],child:[11,12],old:[13,14],ski:[15,16],jog:[17,18],tourist:[19,20],casual:[21,22,7,5]};
export const SIZE=WHO.map(w=>w[0].size||1);
const made=new Map();
export function figure(i,season){const k=i+season;if(!made.has(k))made.set(k,person({...WHO[i][0],...WHO[i][season==='winter'?2:1]}));return made.get(k)}
/** Many walking people. begin(); add(variant,x,y,z,ry,phase,stride,talk,sit,vary); ...; end() */
export class Crowd{
 constructor(scene,season,cap=24){this.cap=cap;this.scene=scene;this.O=new THREE.Object3D();this.m=WHO.map((_,i)=>{const s=figure(i,season),g=new THREE.BufferGeometry();for(const k in s.attributes)g.setAttribute(k,s.attributes[k]);g.setIndex(s.index);const a=(n,z)=>{const q=new THREE.InstancedBufferAttribute(new Float32Array(cap*z),z);q.setUsage(THREE.DynamicDrawUsage);g.setAttribute(n,q)};a('gait',4);a('vary',1);const m=new THREE.InstancedMesh(g,skin,cap);m.count=0;m.visible=false;m.frustumCulled=false;m.castShadow=m.receiveShadow=true;m.customDepthMaterial=shade;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(m);return m})}
 begin(){for(const m of this.m)m.count=0}
 add(v,x,y,z,ry,ph=0,A=0,talk=0,sit=0,vary=0){const m=this.m[v],i=m.count;if(i>=this.cap)return;m.count++;const O=this.O;O.position.set(x,y,z);O.rotation.y=ry;O.updateMatrix();m.setMatrixAt(i,O.matrix);m.geometry.attributes.gait.setXYZW(i,ph,A,talk,1-sit);m.geometry.attributes.vary.setX(i,vary)}
 end(){for(const m of this.m){m.visible=m.count>0;if(m.visible){m.instanceMatrix.needsUpdate=true;m.geometry.attributes.gait.needsUpdate=true;m.geometry.attributes.vary.needsUpdate=true}}}
 dispose(){for(const m of this.m){this.scene.remove(m);m.geometry.dispose();m.dispose()}}}
export default{id:'pedestrians',provides:['person'],variants:{person:24},make(kit,name,v,ctx){return{parts:[{geometry:figure(v,ctx?.time?.season||'summer'),material:skin,mat:'cloth'}],height:1.75*SIZE[v]}}};
