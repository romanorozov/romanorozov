// "Lucy", the Christmas lights of Bahnhofstrasse: 11 550 crystals on threads under 175 ropes from house to house. Winter only.
import * as THREE from 'three';
import SPANS from './lucy-spans.js';
const X0=84,Z0=67,THREADS=11,PER=6,NEAR=22;   // NEAR ropes around the rider get solid crystals
const uni={uTime:{value:0},uNight:{value:0},uH:{value:540},uFog:{value:0},uWet:{value:0},uSun:{value:new THREE.Vector3(0,1,0)}};
// How bright a crystal is now. d = along the street (m), thread number, height 0..1, own random number.
const SHOW=`uniform float uTime,uNight,uFog;
float hs(float n){return fract(sin(n*12.9898)*43758.5453);}
float show(vec4 d){float t=uTime,c=t/15.;
 float tw=pow(.5+.5*sin(t*(1.1+2.4*d.w)+d.w*91.),5.);
 float fall=fract(d.z*.8+t*(.17+.09*hs(d.y))+hs(d.y+3.));fall=pow(fall,7.)*1.5;
 float drift=pow(.5+.5*sin(d.x*.085-t*.75+sin(d.y*1.7)*.5),4.);
 float rain=pow(fract(d.z*.55+d.x*.021+t*.21),5.)*1.3;
 float k=mod(c,3.),f=smoothstep(.75,1.,fract(c));
 float a=k<1.?fall:k<2.?drift:rain,b=k<1.?drift:k<2.?rain:fall;
 return .13+.45*tw+1.45*mix(a,b,f);}
vec3 tint(vec4 d){float w=.5+.5*sin(d.x*.03+uTime*.11+d.w*2.2);return mix(vec3(1.,.74,.45),vec3(.72,.86,1.),w);}
vec3 sway(vec3 p,vec4 d){float l=1.-d.z;p.x+=sin(uTime*.9+d.y*2.1)*.09*l;p.z+=cos(uTime*.7+d.y*1.3)*.09*l;return p;}
`;
const glow=()=>new THREE.ShaderMaterial({uniforms:uni,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
 vertexShader:SHOW+`attribute vec4 aD;uniform float uH;varying vec3 vC;varying float vP;
void main(){vec4 m=modelViewMatrix*vec4(sway(position,aD),1.);gl_Position=projectionMatrix*m;float r=length(m.xyz),k=projectionMatrix[1][1]*uH*.5/max(r,1.);
 float b=show(aD),w=mix(.16,.62*(.65+.35*min(b,1.6)),uNight),px=w*2.*k;vP=max(px,2.6);
 gl_PointSize=min(vP,90.);float day=.1*pow(.5+.5*sin(uTime*1.3*(1.+aD.w)+aD.w*70.+r*.4),12.);
 vC=tint(aD)*mix(day,b*1.5,uNight)*pow(min(1.,px/vP),1.35)*exp(-pow(r*uFog,2.))*mix(.45,1.,smoothstep(2.,14.,r))*mix(1.,.2,smoothstep(50.,330.,r));}`,
 fragmentShader:`varying vec3 vC;varying float vP;
void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(p);if(r>1.)discard;float e=1.-r;
 float far=smoothstep(14.,4.,vP);
 float core=exp(-r*r*70.)*3.,halo=e*e*e*.16;
 float ray=(exp(-abs(p.x)*42.)*pow(max(0.,1.-abs(p.y)),3.)+.6*exp(-abs(p.y)*42.)*pow(max(0.,1.-abs(p.x)*1.4),3.))*.55;
 gl_FragColor=vec4(vC*mix(core+halo+ray,exp(-r*r*3.5)*1.25*e,far),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`});
const crystal=()=>new THREE.ShaderMaterial({uniforms:uni,
 vertexShader:SHOW+`attribute vec4 aP,aD;varying vec3 vW,vC;varying float vB;
void main(){float a=aD.w*40.+uTime*.35*(aD.w-.5),c=cos(a),s=sin(a);vec3 q=position;q.xz=mat2(c,s,-s,c)*q.xz;q*=.62+.35*aD.w;
 vec4 w=modelMatrix*vec4(sway(aP.xyz,aD)+q,1.);vW=w.xyz;vB=show(aD);vC=tint(aD);gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:`uniform float uNight;uniform vec3 uSun;varying vec3 vW,vC;varying float vB;
void main(){vec3 n=normalize(cross(dFdx(vW),dFdy(vW))),v=normalize(cameraPosition-vW);vec3 r=reflect(-v,n);float f=pow(1.-abs(dot(n,v)),2.);
 vec3 day=mix(vec3(.3,.35,.4),vec3(.95,.99,1.05),.25+.55*f+.3*step(.2,r.y))+vec3(3.)*pow(max(dot(r,uSun),0.),24.);
 vec3 night=vC*(vB*(.35+1.1*abs(dot(n,v))+.6*f)+.05);
 gl_FragColor=vec4(mix(day,night,uNight),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`});
const wire=()=>new THREE.ShaderMaterial({uniforms:uni,transparent:true,depthWrite:false,
 vertexShader:`attribute float aW;varying float vA;void main(){vec4 m=modelViewMatrix*vec4(position,1.);vA=clamp(aW*26./length(m.xyz),0.,.9);gl_Position=projectionMatrix*m;}`,
 fragmentShader:`uniform float uNight;varying float vA;void main(){gl_FragColor=vec4(mix(vec3(.1,.11,.12),vec3(.05,.05,.055),uNight),vA*mix(1.,.6,uNight));
 #include <colorspace_fragment>
}`});
// the light that falls on the paving: soft moving patches, stronger on a wet street
const wash=()=>new THREE.ShaderMaterial({uniforms:uni,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-40,
 vertexShader:`attribute vec2 aU;varying vec2 vU;varying float vD;void main(){vU=aU;vec4 m=modelViewMatrix*vec4(position,1.);vD=length(m.xyz);gl_Position=projectionMatrix*m;}`,
 fragmentShader:`uniform float uTime,uNight,uFog,uWet;varying vec2 vU;varying float vD;
void main(){float t=uTime,a=vU.x,b=vU.y*9.;
 float w=.5+.5*sin(a*.085-t*.75),p=.5+.25*sin(a*.9+b*.7-t*.6)+.25*sin(a*.6-b*1.1+t*.45);p*=p;
 float k=pow(max(0.,1.-vU.y*vU.y),1.5)*(.35+.4*w*w+.5*p)*uNight*(.03+.07*uWet)*exp(-pow(vD*uFog,2.))*mix(1.,.3,smoothstep(40.,250.,vD));
 gl_FragColor=vec4(mix(vec3(1.,.78,.52),vec3(.74,.87,1.),.5+.5*sin(a*.03+t*.11))*k,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`});
export default{id:'lucy',name:'Lucy, the Christmas lights',x:X0,z:Z0,y:0,radius:1500,
build(ctx,kit){const R=kit.rng(11550),G=new THREE.Group(),pos=[],dat=[],L=[],W=[],ends=[[],[]],Q=[],QU=[],QI=[];
 const line=(a,b,w)=>{L.push(...a,...b);W.push(w,w)};
 let run=0;
 SPANS.forEach((s,i)=>{const[x,z,g,ry,wa,wb]=s,nx=Math.sin(ry),nz=Math.cos(ry),a=Math.abs(wa),b=Math.abs(wb),px=x-X0,pz=z-Z0;
  if(i)run+=Math.hypot(x-SPANS[i-1][0],z-SPANS[i-1][1]);
  const top=g+14.4,len=a+b,sag=len*.045,P=u=>{const f=(u+b)/len;return[px+nx*u,top-4*sag*f*(1-f),pz+nz*u]};
  ends[0].push([P(a),wa<0]);ends[1].push([P(-b),wb<0]);
  for(let k=0;k<9;k++){const f=k/4-1,u=(a-b)/2+f*(Math.min(len,26)/2-.6);Q.push(px+nx*u,g+s[6][k]/100+.16,pz+nz*u);QU.push(run,f);if(i&&k){const c=i*9+k;QI.push(c-10,c-9,c-1,c-9,c,c-1)}}
  for(let k=0;k<12;k++)line(P(-b+len*k/12),P(-b+len*(k+1)/12),1);
  const mid=(a-b)/2,half=Math.min(9.6,len/2-2.2);
  for(let t=0;t<THREADS;t++){const u=mid+((t+.5+(R()-.5)*.7)/THREADS*2-1)*half,q=P(u),low=g+7.3+R()*1.6,no=i*THREADS+t;
   line(q,[q[0],low,q[2]],.4);
   for(let k=0;k<PER;k++){const v=(k+.15+R()*.7)/PER,y=low+(q[1]-.35-low)*v;pos.push(q[0],y,q[2]);dat.push(run,no%997,v,R())}}});
 // where a side street or a square interrupts the houses, a rope along the street carries the cross ropes
 for(const E of ends)for(let i=1;i<E.length;i++)if(E[i][1]||E[i-1][1])line(E[i-1][0],E[i][0],1.3);
 const F=(a,n)=>new THREE.Float32BufferAttribute(a,n);
 const lg=new THREE.BufferGeometry();lg.setAttribute('position',F(L,3));lg.setAttribute('aW',F(W,1));const wires=new THREE.LineSegments(lg,wire());
 const pg=new THREE.BufferGeometry();pg.setAttribute('position',F(pos,3));pg.setAttribute('aD',F(dat,4));const pts=new THREE.Points(pg,glow());
 pts.onBeforeRender=r=>{const t=r.getRenderTarget();uni.uH.value=t?t.height:r.domElement.height};pts.renderOrder=6;wires.renderOrder=5;
 const base=new THREE.CylinderGeometry(.055,.075,.2,6,1,true).toNonIndexed(),tip=new THREE.ConeGeometry(.075,.12,6,1,true).rotateX(Math.PI).translate(0,-.16,0).toNonIndexed();
 const cg=new THREE.InstancedBufferGeometry();cg.setAttribute('position',F([...base.attributes.position.array,...tip.attributes.position.array],3));
 const n=NEAR*THREADS*PER,ip=new THREE.InstancedBufferAttribute(new Float32Array(n*4),4),id=new THREE.InstancedBufferAttribute(new Float32Array(n*4),4);cg.setAttribute('aP',ip);cg.setAttribute('aD',id);cg.instanceCount=n;
 const mesh=new THREE.Mesh(cg,crystal());
 const qg=new THREE.BufferGeometry();qg.setAttribute('position',F(Q,3));qg.setAttribute('aU',F(QU,2));qg.setIndex(QI);const floor=new THREE.Mesh(qg,wash());floor.renderOrder=2;
 for(const m of[wires,pts,mesh,floor]){m.frustumCulled=m!==mesh;m.userData.lod=1;m.castShadow=m.receiveShadow=false;G.add(m)}
 G.userData.lucy={pos,dat,ip,id,n,at:-1};return G},
update(dt,ctx,o){const on=ctx.time.season==='winter';if(o.visible!==on)o.visible=on;if(!on)return;
 const U=ctx.kit.U;uni.uTime.value=(U.time.value||0)%9000;uni.uNight.value=U.night.value;uni.uWet.value=U.wet.value;uni.uFog.value=ctx.scene.fog?.density||0;if(ctx.sunDir)uni.uSun.value.copy(ctx.sunDir);
 const D=o.userData.lucy,c=ctx.camera.position;let b=0,bd=1e9;for(let i=0;i<SPANS.length;i++){const s=SPANS[i],d=(s[0]-c.x)**2+(s[1]-c.z)**2;if(d<bd){bd=d;b=i}}
 b=Math.max(0,Math.min(SPANS.length-NEAR,b-NEAR/2));if(b===D.at)return;D.at=b;const s=b*THREADS*PER;
 for(let i=0;i<D.n;i++){const q=(s+i)*3;D.ip.setXYZW(i,D.pos[q],D.pos[q+1],D.pos[q+2],1);for(let k=0;k<4;k++)D.id.array[i*4+k]=D.dat[(s+i)*4+k]}
 D.ip.needsUpdate=D.id.needsUpdate=true}};
