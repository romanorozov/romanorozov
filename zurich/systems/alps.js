// The horizon beyond the town: Zürichsee, Albis, Pfannenstiel and the Alps from Säntis over Glärnisch and Tödi to Titlis, from real elevation (terrarium tiles).
// data/alps.bin (gzip): u32 columns, rings, blocks across, blocks out; f32 ring distances; heights above the lake in 2 m steps, predicted from three
// neighbours (low bytes, high bytes); flags (bits 0-2 how built-up, bit 3 water); 4x4 blocks nobody in town can see (drawn as one flat piece).
// The grid is polar and drawn from the far rings to the near ones, so it needs no depth of its own and may lie far behind the camera's far plane.
import * as THREE from 'three';
const RAD=Math.PI/180,ss=THREE.MathUtils.smoothstep,CX=-500,CZ=-500,SEC=20;
const VERT=`attribute vec4 nrm;attribute vec2 kind;varying vec3 vN,vW;varying vec2 vK;varying float vD;
#include <common>
#include <fog_pars_vertex>
void main(){vec3 transformed=position;vec2 q=position.xz-cameraPosition.xz;float d=length(q);
 transformed.y-=max(0.,d*d-6.4e7)*6.8e-8; // the earth is round (less 13 % for the bending of light)
 vN=nrm.xyz;vW=position;vK=kind;vD=d;vec4 mvPosition=viewMatrix*vec4(transformed,1.);gl_Position=projectionMatrix*mvPosition;gl_Position.z=gl_Position.w*.9999995;
 mvPosition.xyz*=HAZE;
#include <fog_vertex>
}`;
const LIGHT=`uniform vec3 sunC,sunD,amb,zen,hor,alp;uniform vec4 alpS;uniform float over,win,lay;
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
#include <common>
#include <fog_pars_fragment>
vec3 lit(vec3 c,vec3 n,float y){float l=max(dot(n,sunD),0.);vec3 a=amb*(.62+.38*n.y);
 return c*(sunC*.33*l+a*.8+alp*max(dot(n,alpS.xyz)*.8+.25,0.)*smoothstep(alpS.w,alpS.w+450.,y));}
float veil(float y){return 1.-over*smoothstep(620.,1050.,y+90.*sin(vFogP.x*.0011)+60.*sin(vFogP.x*.0037));}`;
const FRAG=`varying vec3 vN,vW;varying vec2 vK;varying float vD;
${LIGHT}
void main(){vec3 n=normalize(vN);vec2 p=vW.xz;float y=vW.y,px=vD*.0016;
 float a=n2(p/1500.),b=n2(p/520.+7.),c=mix(.5,n2(p/170.),smoothstep(170.,60.,px)),steep=1.-n.y;
 // gullies and ribs in the high rock
 float hi=smoothstep(700.,1500.,y),e=130.;vec2 g=vec2(n2((p+vec2(e,0.))/330.),n2((p+vec2(0.,e))/330.))-n2(p/330.);vec2 g2=vec2(n2((p+vec2(300.,0.))/900.),n2((p+vec2(0.,300.))/900.))-n2(p/900.);
 vec3 nn=normalize(n-vec3(g.x*.75+g2.x*.6,0.,g.y*.75+g2.y*.6)*hi);
 vec3 meadow=mix(vec3(.075,.112,.036),vec3(.13,.13,.055),smoothstep(.45,.75,b)*(1.-smoothstep(250.,500.,y)));
 meadow=mix(meadow,vec3(.115,.125,.055),smoothstep(1000.,1700.,y));
 float wood=smoothstep(.5,.62,a*.45+b*.25+c*.2+min(steep*4.,.42)+smoothstep(120.,420.,y)*.07)*(1.-smoothstep(1150.,1450.,y+c*200.))*(1.-min(vK.x*1.3,1.));
 vec3 col=mix(meadow,mix(vec3(.026,.046,.018),vec3(.04,.042,.032),win),wood);
 col=mix(col,vec3(.17,.16,.14),vK.x*.42*(.6+.8*c));
 float r=smoothstep(.16,.34,1.-nn.y+(c-.5)*.12)*smoothstep(500.,1100.,y);
 col=mix(col,vec3(.17,.165,.158)*(.75+.5*b),max(r,smoothstep(1750.,2050.,y+b*200.)));
 // snow: in July the high cirques and glaciers, in January everything above the valleys
 float line=mix(1980.,330.,win)+(b-.5)*mix(620.,240.,win)+(a-.5)*300.-nn.z*-160.;
 float s=smoothstep(line-60.,line+mix(420.,260.,win),y)*(1.-smoothstep(mix(.3,.42,win),mix(.46,.62,win),1.-nn.y+(c-.5)*.14));
 s*=1.-wood*.72*(1.-.35*smoothstep(500.,1100.,y)*win);col=mix(col,vec3(.8,.84,.9),s);
 vec3 L=lit(col,nn,y);
 if(vK.y>.01){vec3 v=normalize(vW-cameraPosition);float f=.04+.96*pow(1.-clamp(abs(v.y)+.05,0.,1.),4.);vec3 R=mix(hor,zen,.42);
  vec3 h=normalize(sunD-v);float gl=pow(max(h.y,0.),1400.)*2.;vec3 wa=mix(lit(vec3(.028,.125,.15),vec3(0.,1.,0.),0.),R,f*.55)*(.93+.14*n2(p/vec2(900.,260.)))+sunC*gl*.12;L=mix(L,wa,smoothstep(.35,.65,vK.y));}
 gl_FragColor=vec4(L,veil(y));
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
}`;
const PV=`attribute vec4 tone;varying vec4 vT;varying float vA,vY;uniform float px,night;
#include <common>
#include <fog_pars_vertex>
void main(){vec3 transformed=position;float d=distance(position.xz,cameraPosition.xz);transformed.y-=max(0.,d*d-6.4e7)*6.8e-8;vY=position.y;vT=tone;
 vec4 mvPosition=viewMatrix*vec4(transformed,1.);gl_Position=projectionMatrix*mvPosition;gl_Position.z=gl_Position.w*.9999994;
 float s=px*mix(15.,11.,night)/d;gl_PointSize=max(s,1.3);vA=min(s*s/1.69,1.);vA=mix(vA*.6,min(1.,vA*1.6)*step(.3,tone.a),night);mvPosition.xyz*=HAZE;
#include <fog_vertex>
}`;
const PF=`varying vec4 vT;varying float vA,vY;uniform float night;
${LIGHT}
void main(){vec3 L=lit(vT.rgb*.42,normalize(vec3(sunD.x,.9,sunD.z)),vY)*vec3(1.1,1.,.85)+mix(vec3(1.,.45,.12),vec3(1.,.68,.34),fract(vT.a*7.))*night*night*.5*(.5+vT.a);gl_FragColor=vec4(L,vA*veil(vY));
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
}`;
export default{id:'alps',order:8,
 async init(ctx){const buf=await new Response((await fetch(new URL('../data/alps.bin',import.meta.url))).body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const[NA,NR,BA,BR]=new Uint32Array(buf,0,4),f=new Float32Array(buf,16,NR),N=NA*NR;let o=16+NR*4;const take=n=>new Uint8Array(buf,(o+=n)-n,n),lo=take(N),hi=take(N),fl=take(N),hid=take(BA*BR);
  const Q=new Int32Array(N),P=new Float32Array((N+NA)*3),R=new Float32Array(N),D=new Float32Array(NA*2);
  for(let j=0;j<NA;j++){const a=(j<1120?95+j*.125:235+(j-1120)*.6875)*RAD;D[j*2]=Math.sin(a);D[j*2+1]=-Math.cos(a)}
  for(let i=0,q=0;i<NR;i++)for(let j=0;j<NA;j++,q++){const z=lo[q]|hi[q]<<8,r=(z>>>1)^-(z&1);Q[q]=r+(j?Q[q-1]:0)+(i?Q[q-NA]:0)-(i&&j?Q[q-NA-1]:0)}
  // where the town's own ground ends, the land takes over at exactly its height
  const c=ctx.world.city,edge=(x,z)=>{const u=Math.max(0,Math.min(c.n-1.001,(x-c.x0)/50)),v=Math.max(0,Math.min(c.n-1.001,(z-c.z0)/50)),i=u|0,j=v|0,a=u-i,b=v-j,t=(p,q)=>c.t[(j+q)*c.n+i+p]/20-.8;return(t(0,0)*(1-a)+t(1,0)*a)*(1-b)+(t(0,1)*(1-a)+t(1,1)*a)*b},off=new Float32Array(NA);
  for(let i=0,q=0;i<NR;i++){let t=Math.min(1,Math.max(0,(f[i]-6000)/9000));t=t*t*(3-2*t);for(let j=0;j<NA;j++,q++){const s=D[j*2],k=D[j*2+1],sq=5500/Math.max(Math.abs(s),Math.abs(k)),r=Math.max(i?R[q-NA]:0,(1-t)*sq*f[i]/6000+t*f[i]);R[q]=r;const x=CX+s*r,z=CZ+k*r;let y=Q[q]*2;if(!i)off[j]=edge(x,z)-y;y+=off[j]*(1-ss(i,0,fl[q]&8?3:12));P[q*3]=x;P[q*3+1]=y;P[q*3+2]=z}}
  // a skirt under the seam
  for(let j=0;j<NA;j++){const q=N+j;P[q*3]=P[j*3]-D[j*2]*150;P[q*3+1]=P[j*3+1]-14;P[q*3+2]=P[j*3+2]-D[j*2+1]*150}
  const M=new Int8Array((N+NA)*4),K=new Uint8Array((N+NA)*2);
  for(let i=0,q=0;i<NR;i++)for(let j=0;j<NA;j++,q++){const a=q+(j?-1:NA-1),b=q+(j<NA-1?1:1-NA),d=i?q-NA:q,e=i<NR-1?q+NA:q,ux=P[b*3]-P[a*3],uy=P[b*3+1]-P[a*3+1],uz=P[b*3+2]-P[a*3+2],vx=P[e*3]-P[d*3],vy=P[e*3+1]-P[d*3+1],vz=P[e*3+2]-P[d*3+2];const x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx,l=127/(Math.hypot(x,y,z)||1);M[q*4]=x*l;M[q*4+1]=y*l;M[q*4+2]=z*l;K[q*2]=(fl[q]&7)*36;K[q*2+1]=fl[q]&8?255:0}
  for(let j=0;j<NA;j++){for(let k=0;k<3;k++)M[(N+j)*4+k]=M[j*4+k];K[(N+j)*2]=K[j*2];K[(N+j)*2+1]=K[j*2+1]}
  const pos=new THREE.BufferAttribute(P,3),nrm=new THREE.BufferAttribute(M,4,true),kind=new THREE.BufferAttribute(K,2,true),V=()=>({value:new THREE.Vector3()}),n=v=>({value:v});
  this.U={sunC:V(),sunD:V(),amb:V(),zen:V(),hor:V(),alp:V(),alpS:n(new THREE.Vector4()),over:n(0),win:n(0),lay:n(0),px:n(500),night:n(0)};
  const mat=(v,fr)=>{const m=new THREE.ShaderMaterial({vertexShader:v,fragmentShader:fr,defines:{HAZE:'.5'},fog:true,uniforms:{...THREE.UniformsUtils.clone(THREE.UniformsLib.fog),...this.U},depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.SrcAlphaFactor,blendDst:THREE.OneMinusSrcAlphaFactor});return m};
  const m=mat(VERT,FRAG);this.mesh=[];this.root=new THREE.Group();this.root.name='alps';
  const index=(b0,st)=>{const I=[],quad=(a,b,c,d)=>I.push(a,b,c,b,d,c);for(let i=BR-1;i>=0;i--)for(let r=3;r>=0;r-=st){const i0=i*4+r-st+1;for(let b=b0;b<b0+SEC;b++){const h=hid[i*BA+b];if(h&&r<3)continue;const w=h?4:st,t=h?i*4:i0;for(let u=0;u<4;u+=w){const j=b*4+u,k=(j+w)%NA;quad(t*NA+j,t*NA+k,(t+w)*NA+j,(t+w)*NA+k)}}}for(let j=b0*4;j<(b0+SEC)*4;j++){const k=(j+1)%NA;quad(N+j,N+k,j,k)}return new THREE.BufferAttribute(new Uint32Array(I),1)};
  for(let b=0;b<BA;b+=SEC){const g=new THREE.BufferGeometry();g.setAttribute('position',pos);g.setAttribute('nrm',nrm);g.setAttribute('kind',kind);const bx=new THREE.Box3(),v=new THREE.Vector3();for(let j=b*4;j<=(b+SEC)*4;j+=8)for(const i of[0,40,90,150,210,NR-1])bx.expandByPoint(v.fromArray(P,(i*NA+j%NA)*3).setY(-900)),bx.expandByPoint(v.setY(3300));g.boundingBox=bx;g.boundingSphere=bx.getBoundingSphere(new THREE.Sphere());const o=new THREE.Mesh(g,m);o.frustumCulled=false;o.matrixAutoUpdate=false;o.renderOrder=1001;o.userData.b=b;const deg=k=>k*4<=1120?95+k*.5:235+(k*4-1120)*.6875;o.userData.c=[deg(b),deg(b+SEC)];this.mesh.push(o);this.root.add(o)}
  const q=()=>{const st=ctx.quality.name==='low'?2:1;if(st===this.st)return;this.st=st;for(const o of this.mesh){o.geometry.dispose();o.geometry.setIndex(index(o.userData.b,st))}};q();ctx.on('quality',q);
  // houses along the lake and in the valleys: pale specks by day, lights by night
  {const r=ctx.kit.rng(1291),X=[],T=[],walls=[[.36,.33,.28],[.42,.4,.36],[.28,.25,.21],[.2,.1,.07],[.23,.12,.085]];for(let i=109;i>=0;i--)for(let j=0;j<NA;j++){const q=i*NA+j,b=(fl[q]&7)/7;if(!b||hid[(i>>2)*BA+(j>>2)])continue;const k=(j+1)%NA,p=q-j+k,ar=(R[q+NA]-R[q])*R[q]*(j<1120?.125:.6875)*RAD/1e6;let n=ar*b*b*110;n=Math.floor(n)+(r()<n%1?1:0);while(n-->0&&X.length<78000){const u=r(),v=r(),L=a=>(P[q*3+a]*(1-u)+P[p*3+a]*u)*(1-v)+(P[(q+NA)*3+a]*(1-u)+P[(p+NA)*3+a]*u)*v;X.push(L(0),L(1)+5,L(2));T.push(...walls[r()*5|0],r())}}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(X,3));g.setAttribute('tone',new THREE.Float32BufferAttribute(T,4));const p=this.dots=new THREE.Points(g,mat(PV,PF));p.frustumCulled=false;p.renderOrder=1002;this.root.add(p)}
  ctx.scene.add(this.root);this.fr=new THREE.Frustum();this.pm=new THREE.Matrix4()},
 update(dt,ctx){const U=this.U,S=ctx.sys['sky-weather']?.U,sun=ctx.sun,cam=ctx.camera,d=ctx.sunDir,alt=Math.asin(d.y)/RAD;
  if(sun){U.sunC.value.set(sun.color.r,sun.color.g,sun.color.b).multiplyScalar(sun.intensity);U.sunD.value.copy(sun.position).sub(sun.target.position).normalize()}
  if(S){U.amb.value.copy(S.cAmb.value).lerp(S.grey.value,S.over.value);U.zen.value.copy(S.zen.value).lerp(S.grey.value,S.over.value*.9);U.hor.value.copy(S.hor.value);U.over.value=S.over.value}else{U.amb.value.set(.3,.4,.55);U.zen.value.set(.05,.14,.4);U.hor.value.set(.4,.55,.78)}
  // the peaks keep the sun after the town has lost it, and turn pink
  const g=ss(alt,-4.5,-1.5)*(1-ss(alt,2,6))*(1-U.over.value);U.alp.value.set(1.15,.4,.3).multiplyScalar(g);U.alpS.value.set(d.x,.12,d.z,0);const l=Math.hypot(d.x,.12,d.z)||1;U.alpS.value.multiplyScalar(1/l);U.alpS.value.w=THREE.MathUtils.lerp(2300,300,ss(alt,-4,.5));
  U.win.value=ctx.time.season==='summer'?0:1;U.night.value=ctx.kit.U.night.value;U.px.value=ctx.renderer.domElement.height/(2*Math.tan(cam.fov*RAD/2));
  // the camera's far plane is nearer than the Alps: cull by the four sides only
  // a line of sight crosses the sectors turning away from the camera's own bearing: draw the sectors farthest from that bearing first
  {const t=Math.atan2(cam.position.x-CX,CZ-cam.position.z)/RAD;for(const o of this.mesh){const c=o.userData.c,e=Math.abs(((c[0]+c[1])/2-t)%360+720)%360,h=(c[1]-c[0])/2;o.renderOrder=1001-Math.max(0,Math.min(e,360-e)-h)/200}}
  cam.updateMatrixWorld();this.fr.setFromProjectionMatrix(this.pm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));for(const o of this.mesh){let v=true;const b=o.geometry.boundingBox;for(let i=0;i<4&&v;i++){const p=this.fr.planes[i],n=p.normal;v=n.x*(n.x>0?b.max.x:b.min.x)+n.y*(n.y>0?b.max.y:b.min.y)+n.z*(n.z>0?b.max.z:b.min.z)+p.constant>-2500}o.visible=v||!!ctx.cfg.shot&&!this.seen}this.seen=true}};
