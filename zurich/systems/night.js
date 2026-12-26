// The city after dark. Adds to every lit material, without a single extra lamp or draw call: floodlit churches and public buildings,
// the cones of the player's bicycle lamp and of the nearest cars, a little light on the bike itself, and a glimmer on bronze.
// Four draw calls of its own: light in front of shops, glowing points (vehicles, cyclists, red lamps on towers), haze over the city.
import * as THREE from 'three';
import {FLOOD,RED} from './night-places.js';
const {min,max,hypot,sin,cos,exp}=Math,NF=8,NB=5,TONE='\n#include <tonemapping_fragment>\n#include <colorspace_fragment>';
const clamp=(v,a=0,b=1)=>max(a,min(b,v));
// Typed arrays: three.js keeps these by reference, so all materials share them
const A={nS:new Float32Array(4),nFa:new Float32Array(NF*4),nFb:new Float32Array(NF*4),nFc:new Float32Array(NF*4),nLp:new Float32Array(NB*4),nLd:new Float32Array(NB*4),nBike:new Float32Array(4),nDash:new Float32Array(4)};
const PARS=`
#if defined(STANDARD)&&defined(USE_FOG)
uniform vec4 nS,nFa[${NF}],nFb[${NF}],nFc[${NF}],nLp[${NB}],nLd[${NB}],nBike,nDash; // nS: night, floodlights, beams, light on metal
vec3 zhNight(vec3 p,vec3 n,vec3 base,float metal){vec3 L=vec3(0.);
 for(int i=0;i<${NF};i++){if(float(i)>=nS.y)break;vec2 q=p.xz-nFa[i].xy;q=vec2(q.x*nFb[i].x+q.y*nFb[i].y,-q.x*nFb[i].y+q.y*nFb[i].x);vec2 o=abs(q)-nFa[i].zw;float e=max(o.x,o.y);if(e>2.5)continue;
  float h=p.y-nFb[i].z;if(h<-4.||h>nFb[i].w+6.)continue;vec2 m=vec2(n.x*nFb[i].x+n.z*nFb[i].y,-n.x*nFb[i].y+n.z*nFb[i].x);float t=abs(m.x)>abs(m.y)?q.y:q.x;
  float k=1.-max(n.y,0.);k*=k*(1.-smoothstep(0.,2.5,e))*mix(1.,.42,clamp(h/nFb[i].w,0.,1.));           // lamps stand on the ground and shine up
  k*=(.74+.26*dot(m,vec2(.55,.83)))*(1.+.45*exp(-max(h,0.)*.16)*cos(t*.85));                              // one side a little brighter; each lamp's own cone near the foot
  L+=nFc[i].rgb*k;}
 for(int i=0;i<${NB};i++){if(float(i)>=nS.z)break;vec3 v=p-nLp[i].xyz;float d=length(v);if(d>42.||d<.05)continue;v/=d;float c=dot(v,nLd[i].xyz);if(c<nLd[i].w)continue;
  float s=smoothstep(nLd[i].w,mix(nLd[i].w,1.,.75),c)*(1.-.9*smoothstep(-.01,.07,v.y));s*=s*pow(max(dot(n,-v),0.),.55)*(1.-d/42.)/(1.+d*d*.018);L+=vec3(1.,.87,.68)*s*nLp[i].w;}
 {float d=distance(p,nBike.xyz);L+=vec3(1.,.8,.58)*nBike.w*(1.-smoothstep(.7,1.5,d))*(.6+.4*n.y);}
 {vec3 v=nDash.xyz-p;float d=length(v)+1e-3;L+=vec3(.4,.68,1.)*nDash.w*max(.25+.75*dot(n,v/d),0.)*(1.-smoothstep(.2,.7,d))/(1.+d*d*30.);}
 return base*L*nS.x+(base+.035)*metal*nS.w*vec3(1.,.8,.58)*(.55+.45*n.y);}
#endif
`;
function chunks(){const C=THREE.ShaderChunk;if(C.zhNight)return;C.zhNight='';C.fog_pars_fragment+=PARS;
 C.lights_fragment_end+='\n#if defined(STANDARD)&&defined(USE_FOG)\nif(nS.x>.001)reflectedLight.indirectDiffuse+=zhNight(vFogP*mat3(viewMatrix)+cameraPosition,normalize(normal*mat3(viewMatrix)),diffuseColor.rgb,metalnessFactor);\n#endif';
 for(const u of[THREE.UniformsLib.fog,THREE.ShaderLib.standard.uniforms,THREE.ShaderLib.physical.uniforms])for(const k in A)u[k]={value:A[k]}}
const HEAD={car:[.66,.62],taxi:[.66,.62],van:[.78,.78],truck:[.95,.85],bus:[.95,.72],tram:[.72,.85],train:[.9,1.25]}; // half the distance between the lamps, their height

export default{id:'night',order:75,
init(ctx){this.ctx=ctx;chunks();const add={transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false};this.g={value:0};this.t=0;this.cars=[];this.riders=[];this.shopKey='';this.v=new THREE.Vector3();this.q=new THREE.Vector3();this.last=new THREE.Vector3(1e9,0,0);this.st=0;
 this.flood=FLOOD.map(f=>({f,x:f[0],z:f[1],d:0}));
 // glowing points
 const N=this.N=360,g=this.pg=new THREE.BufferGeometry();for(const[k,n]of[['position',3],['tint',3],['sz',1]]){const a=new THREE.BufferAttribute(new Float32Array(N*n),n);a.setUsage(THREE.DynamicDrawUsage);g.setAttribute(k,a)}g.setDrawRange(0,0);
 this.pm=new THREE.ShaderMaterial({...add,uniforms:{g:this.g,px:{value:500},mist:{value:0}},
  vertexShader:'attribute vec3 tint;attribute float sz;uniform float px,mist;varying vec3 c;void main(){vec4 p=modelViewMatrix*vec4(position,1.);float d=length(p.xyz);p.xyz*=1.-min(.4,.35/d);gl_Position=projectionMatrix*p;float s=sz*(1.+mist)*px/max(.5,-p.z);gl_PointSize=clamp(s,2.5,260.);c=tint*min(1.,.25+s/3.)*exp(-d*mist*.004);}',
  fragmentShader:`uniform float g;varying vec3 c;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float k=1.-r;gl_FragColor=vec4(c*(k*k*k*.3+pow(k,8.)*1.6)*g,1.);${TONE}}`});
 this.pts=new THREE.Points(g,this.pm);this.pts.frustumCulled=false;this.pts.renderOrder=7;this.pts.visible=false;ctx.scene.add(this.pts);
 // light falling out of shop windows on to the pavement
 this.sm=new THREE.ShaderMaterial({...add,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3,side:THREE.DoubleSide,uniforms:{g:this.g,late:{value:1}},vertexShader:'attribute vec3 quv;varying vec3 q;varying float d;void main(){q=quv;vec4 p=modelViewMatrix*vec4(position,1.);d=length(p.xyz);gl_Position=projectionMatrix*p;}',
  fragmentShader:`uniform float g,late;varying vec3 q;varying float d;void main(){float y=q.y,x=abs(q.x);float k=(1.-smoothstep(.45-.1*y,.62+.38*y,x))*exp(-y*2.6)*(1.-smoothstep(.55,1.,y))*smoothstep(0.,.06,y);k*=(1.-smoothstep(80.,120.,d));gl_FragColor=vec4(mix(vec3(1.,.72,.42),vec3(1.,.88,.7),q.z)*k*.2*g*late,1.);${TONE}}`});
 this.spill=new THREE.Mesh(new THREE.BufferGeometry(),this.sm);this.spill.frustumCulled=false;this.spill.renderOrder=3;this.spill.visible=false;ctx.scene.add(this.spill);
 // haze lit from below: how far a line of sight runs through a flat dome of lit air over the city
 this.hm=new THREE.ShaderMaterial({...add,uniforms:{g:this.g,o:{value:new THREE.Vector3()},r:{value:new THREE.Vector3(5200,330,5600)},amt:{value:1}},vertexShader:'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
  fragmentShader:`uniform vec3 o,r;uniform float g,amt;varying vec3 w;void main(){vec3 v=normalize(w-cameraPosition),a=(cameraPosition-o)/r,b=v/r;float A=dot(b,b),B=dot(a,b),D=B*B-A*(dot(a,a)-1.);if(D<=0.)discard;D=sqrt(D);float far=(-B+D)/A;if(v.y<-1e-3)far=min(far,max(0.,cameraPosition.y-15.)/-v.y);float l=max(0.,far-max(0.,(-B-D)/A));float k=1.-exp(-l/5200.);gl_FragColor=vec4(vec3(1.,.62,.36)*k*.13*amt*g,1.);${TONE}}`});
 this.haze=new THREE.Mesh(new THREE.SphereGeometry(1,48,24),this.hm);this.haze.position.set(0,0,-700);this.hm.uniforms.o.value.copy(this.haze.position);this.haze.scale.copy(this.hm.uniforms.r.value);this.haze.frustumCulled=false;this.haze.renderOrder=2;this.haze.visible=false;ctx.scene.add(this.haze)},
/** soft patches on the ground in front of the shop signs that hang nearby */
shops(){const c=this.ctx,f=c.focus,L=[];for(const Q of c.quarters.on.values())for(const o of Q.objs){const s=o.userData.src;if(s?.[1][0]!=='s')continue;const d=hypot(o.position.x-f.x,o.position.z-f.z);if(d<125)L.push([d,o,s[2]])}L.sort((a,b)=>a[0]-b[0]);L.length=min(L.length,36);
 const k=L.map(l=>l[1].id).sort().join();if(k===this.shopKey)return;this.shopKey=k;const P=[],U=[],I=[],nx=4,ny=3;for(const[,o,s]of L){const a=o.rotation.y,w=max(3,(s.width||4)*.5+1.4),D=4.6,tone=(o.id%5)/4,n=P.length/3;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const u=i/nx*2-1,v=j/ny,x=o.position.x+cos(a)*u*w+sin(a)*(.1+v*D),z=o.position.z-sin(a)*u*w+cos(a)*(.1+v*D);P.push(x,c.world.ground(x,z,o.position.y+1)+.035,z);U.push(u,v,tone);if(i<nx&&j<ny){const e=n+j*(nx+1)+i;I.push(e,e+nx+1,e+1,e+1,e+nx+1,e+nx+2)}}}
 this.spill.geometry.dispose();const g=this.spill.geometry=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('quv',new THREE.Float32BufferAttribute(U,3));g.setIndex(I);this.has=I.length>0},
/** the floodlit places nearest to the rider; the last in the list fades, so nothing pops */
places(){const f=this.ctx.focus,L=this.flood;for(const p of L)p.d=hypot(p.x-f.x,p.z-f.z);L.sort((a,b)=>a.d-b.d);const lim=L[NF]?.d??1e9;for(let i=0;i<NF;i++){const p=L[i],[x,z,hx,hz,a,y,h,r,g,b]=p.f,w=clamp((lim-p.d)/90)*(1-.55*clamp((p.d-500)/900)),o=i*4;A.nFa.set([x,z,hx,hz],o);A.nFb.set([cos(a),sin(a),y,h],o);A.nFc.set([r*w,g*w,b*w,0],o)}A.nS[1]=min(NF,L.length)},
beam(i,x,y,z,dx,dy,dz,k,c){const l=hypot(dx,dy,dz)||1;A.nLp.set([x,y,z,k],i*4);A.nLd.set([dx/l,dy/l,dz/l,c],i*4)},
update(dt,ctx){const K=ctx.kit.U,n=K.night.value,map=ctx.mode==='map',on=n>.02,cam=ctx.camera.position,f=ctx.focus,W=ctx.weather,sun=ctx.sun;A.nS[0]=this.g.value=n;A.nS[3]=n*.3;
 this.pts.visible=on&&!map;this.haze.visible=on&&!map;this.spill.visible=on&&!map&&!!this.has;
 // the moon's shadows hardly move: drawing them now and then saves a pass over the whole neighbourhood in every other frame
 if(sun?.shadow&&n>.99&&sun.shadow.autoUpdate){sun.shadow.autoUpdate=false;this.st-=dt;if(this.st<=0||this.last.distanceToSquared(cam)>150){this.st=1.5;this.last.copy(cam);sun.shadow.needsUpdate=true}}
 if(!on)return;this.t-=dt;if(this.t<=0){this.t=.25;this.places();this.shops();this.cars=(ctx.sys['traffic-brain']?.near?.(f.x,f.z,320)||[]).filter(V=>!V.parked&&V.poses).slice(0,44);this.riders=(ctx.sys.cyclists?.near?.(f.x,f.z,160)||[]).slice(0,20)}
 const mist=clamp((W.fog||0)*.8+(W.rain||0)*.5+(W.snow||0)*.6);this.pm.uniforms.mist.value=mist;this.pm.uniforms.px.value=ctx.renderer.domElement.height*ctx.camera.projectionMatrix.elements[5]*.5;this.hm.uniforms.amt.value=1+mist*.8;const h=ctx.time.hour;this.sm.uniforms.late.value=h>22.5||h<5?.5:1;
 // lamps of everything that drives
 let c=0;const P=this.pg.attributes.position.array,T=this.pg.attributes.tint.array,Z=this.pg.attributes.sz.array,put=(x,y,z,s,r,g,b)=>{if(c>=this.N)return;const i=c*3;P[i]=x;P[i+1]=y;P[i+2]=z;T[i]=r;T[i+1]=g;T[i+2]=b;Z[c++]=s};
 const face=(x,z,dx,dz)=>{const X=cam.x-x,Z=cam.z-z;return(X*dx+Z*dz)/(hypot(X,Z)||1)};
 let nb=0;const p=ctx.player,bp=ctx.sys['bike-player'],ride=p?.pos&&!ctx.cfg.cam&&!map;
 if(ride&&bp?.lamp){const l=bp.lamp.getWorldPosition(this.v),d=p.dir||{x:-sin(p.yaw),z:-cos(p.yaw)};this.beam(nb++,l.x,l.y,l.z,d.x,-.1+(+p.pitch||0),d.z,1.5,.84);if(p.view!=='bars'){put(l.x,l.y,l.z,.5,...[1,.9,.72].map(v=>v*max(.12,face(l.x,l.z,d.x,d.z))*1.6));const x=p.pos.x-d.x*.95,z=p.pos.z-d.z*.95;put(x,p.pos.y+.72,z,.34,1.5*max(.1,face(x,z,-d.x,-d.z)),.05,.02)}}
 // the bike takes light from the nearest street lamp
 if(ride){let near=99;for(const l of ctx.sys['street-lamps']?.lamps||[]){const d=hypot(l.hx-p.pos.x,l.hz-p.pos.z);if(d<near)near=d}const k=.1+.2*clamp(1-near/16);this.bk=(this.bk??k)+(k-(this.bk??k))*min(1,dt*5);A.nBike.set([p.pos.x,p.pos.y+.85,p.pos.z,this.bk]);const s=bp?.scr&&bp.top?this.q.set(0,.1,.02).applyMatrix4(bp.top.matrixWorld):null;if(s)A.nDash.set([s.x,s.y,s.z,.32]);else A.nDash[3]=0}else A.nBike[3]=A.nDash[3]=0;
 const near=[];for(const V of this.cars){const H=HEAD[V.kind]||HEAD.car,a=V.poses[0],z=V.poses[V.poses.length-1];if(a&&!a.hid){const dx=-sin(a.ry),dz=-cos(a.ry),x=a.x+dx*a.len*.5,Zz=a.z+dz*a.len*.5,q=face(x,Zz,dx,dz);if(q>-.1){const k=.25+1.9*max(q,0)**3;for(const s of[-1,1])put(x-dz*s*H[0],a.y+H[1],Zz+dx*s*H[0],.62,k,k*.92,k*.76)}const d=hypot(x-cam.x,Zz-cam.z);if(d<48&&V.kind!=='train')near.push([d,x,a.y+H[1],Zz,dx,dz])}
  if(z&&!z.hid){const dx=-sin(z.ry),dz=-cos(z.ry),x=z.x-dx*z.len*.5,Zz=z.z-dz*z.len*.5,q=face(x,Zz,-dx,-dz);if(q>-.1){const k=(.25+.6*max(q,0))*(V.v<.4?1.7:1);for(const s of[-1,1])put(x-dz*s*H[0],z.y+H[1]+.12,Zz+dx*s*H[0],.4,k,k*.05,k*.02)}}}
 near.sort((a,b)=>a[0]-b[0]);const room=NB-nb,lim=min(48,near[room]?.[0]??48);for(let i=0;i<min(room,near.length);i++){const[d,x,y,z,dx,dz]=near[i];this.beam(nb++,x,y,z,dx,-.06,dz,1.5*clamp((lim-d)/8),.8)}A.nS[2]=nb;
 for(const R of this.riders){const q=face(R.x,R.z,R.dx,R.dz);if(q>0)put(R.x+R.dx*.75,R.y+.85,R.z+R.dz*.75,.36,.3+q,.28+q*.9,.22+q*.75);else put(R.x-R.dx*.85,R.y+.7,R.z-R.dz*.85,.26,.25-q*.9,.02,.01)}
 for(const[x,z,y]of RED)put(x,y+1.5,z,7,2.4,.1,.05);
 for(const k of['position','tint','sz'])this.pg.attributes[k].needsUpdate=true;this.pg.setDrawRange(0,c)}};
