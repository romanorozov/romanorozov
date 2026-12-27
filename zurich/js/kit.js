// The modelling kit. Everything built by hand goes through Builder, so all models share a few materials and draw fast.
import * as THREE from 'three';
import {mergeGeometries} from '../vendor/BufferGeometryUtils.js';
export const U={night:{value:0},time:{value:0},wet:{value:0},snow:{value:0},wind:{value:.3}};   // shared by every shader
const NOISE=`float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
export const GLSL_NOISE=NOISE;
/** patch a standard material: `color` runs after vertex colours with vec3 wp (world position) and wn (world normal) in reach; `emit` adds to totalEmissiveRadiance; `vert` can move `transformed`. */
export function patch(m,{color='',emit='',vert='',rough='',head='',vhead='',uniforms={}}={}){
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uNight:U.night,uTime:U.time,uWet:U.wet,uSnow:U.snow,uWind:U.wind},uniforms);
  s.vertexShader='varying vec3 wp;varying vec3 wn;uniform float uTime,uWind;\n'+vhead+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+vert).replace('#include <project_vertex>',`#include <project_vertex>
   {vec4 q=vec4(transformed,1.);vec3 nn=normal;\n#ifdef USE_INSTANCING\n q=instanceMatrix*q;nn=mat3(instanceMatrix)*nn;\n#endif\n wp=(modelMatrix*q).xyz;wn=normalize(mat3(modelMatrix)*nn);}`);
  const hd=head.includes('vColor')?'#include <color_pars_fragment>\n'+head:head;if(hd!==head)s.fragmentShader=s.fragmentShader.replace('#include <color_pars_fragment>','');
  s.fragmentShader='varying vec3 wp;varying vec3 wn;uniform float uNight,uTime,uWet,uSnow;\n'+NOISE+'\n'+hd+'\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+color+`\n{float sn=smoothstep(.55,.8,wn.y+n3(wp*1.3)*.25-.12)*uSnow;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.9,.96),sn);}`).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n'+rough).replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+emit)};
 m.customProgramCacheKey=()=>color+emit+vert+rough+head+vhead;m.userData.snip={color,emit};return m}
const std=o=>new THREE.MeshStandardMaterial({vertexColors:true,...o});
export const MAT={
 matte:patch(std({roughness:.88}),{color:'diffuseColor.rgb*=.93+.1*n3(wp*2.3);'}),
 stone:patch(std({roughness:.92}),{color:'diffuseColor.rgb*=.84+.2*n3(wp*vec3(.9,1.7,.9))+.08*n3(wp*7.);'}),
 brick:patch(std({roughness:.9}),{color:`{vec2 q=vec2(abs(wn.x)>abs(wn.z)?wp.z:wp.x,wp.y)*vec2(4.,13.);q.x+=step(1.,mod(q.y,2.))*.5;vec2 f=abs(fract(q)-.5);vec3 dp=fwidth(wp);vec2 px=max(vec2(max(dp.x,dp.z)*4.,dp.y*13.),vec2(.001));float far=1.-smoothstep(.3,1.1,max(px.x,px.y));diffuseColor.rgb*=mix(.98,.86+.24*h31(vec3(floor(q),1.)),far);vec2 mo=smoothstep(vec2(.47,.42)-px*.5,vec2(.47,.42)+px*.5,f);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.66,.62,.56),mix(.13,max(mo.x,mo.y)*.6,far));}`}),
 tile:patch(std({roughness:.85}),{color:`{float far=clamp(1.-length(wp-cameraPosition)/90.,0.,1.);float r=wp.y*7.;diffuseColor.rgb*=.86+.22*h31(vec3(floor(r),floor((wp.x+wp.z)*4.+step(1.,mod(r,2.))*.5),1.));diffuseColor.rgb*=1.-.35*far*smoothstep(.8,1.,fract(r));}`}),
 wood:patch(std({roughness:.8}),{color:'diffuseColor.rgb*=.82+.3*n3(wp*vec3(9.,1.2,9.));'}),
 metal:patch(std({roughness:.38,metalness:.75}),{}),
 paint:patch(std({roughness:.32,metalness:.05}),{}),                       // car and tram bodies
 gold:patch(std({roughness:.28,metalness:1}),{}),
 copper:patch(std({roughness:.7,metalness:.15}),{color:'diffuseColor.rgb*=.8+.35*n3(wp*vec3(1.3,.4,1.3));'}), // green patina: give it a green colour
 glass:patch(std({roughness:.06,metalness:.55}),{emit:'totalEmissiveRadiance+=diffuseColor.rgb*0.+vec3(1.,.74,.42)*uNight*.55*step(.45,h31(vec3(floor(wp*vec3(.45,.33,.45)))));'}),
 pane:patch(std({roughness:.05,metalness:.1,transparent:true,opacity:.32,depthWrite:false,side:THREE.DoubleSide}),{}),   // see-through glass
 glow:patch(std({roughness:.6}),{emit:'totalEmissiveRadiance+=vColor.rgb*uNight*2.6;'}),  // lights up after dark
 light:patch(std({roughness:.6}),{emit:'totalEmissiveRadiance+=vColor.rgb*1.3;'}),         // always on
 leaf:patch(std({roughness:.9,side:THREE.DoubleSide}),{vert:'transformed.xz+=sin(uTime*1.7+position.yx*1.3+position.zz)*.035*uWind*max(0.,position.y);',color:'diffuseColor.rgb*=.75+.5*n3(wp*1.9);'}),
};
const M4=()=>new THREE.Matrix4(),C=new THREE.Color();
export class Builder{
 constructor(){this.p={};this.m=M4();this.st=[];this.extra=[]}
 /** run fn with the origin moved to x,y,z and turned by ry (radians, counter-clockwise from above); optional scale */
 at(x,y,z,ry,fn,s=1,rx=0,rz=0){if(typeof ry==='function'){fn=ry;ry=0}this.st.push(this.m);this.m=this.m.clone().multiply(M4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,'YXZ')),new THREE.Vector3().setScalar(1).multiplyScalar(typeof s==='number'?s:1)));if(typeof s!=='number')this.m.scale(new THREE.Vector3(...s));fn(this);this.m=this.st.pop();return this}
 /** repeat fn n times along a line (dx,dy,dz per step) */
 row(n,dx,dy,dz,fn){for(let i=0;i<n;i++)this.at(dx*i,dy*i,dz*i,0,()=>fn(i,this));return this}
 ring(n,r,fn,a0=0){for(let i=0;i<n;i++){const a=a0+i/n*Math.PI*2;this.at(Math.sin(a)*r,0,Math.cos(a)*r,a,()=>fn(i,this))}return this}
 geo(g,col,mat='matte',local){g=g.index?g.toNonIndexed():g;for(const k in g.attributes)if(k!=='position'&&k!=='normal')g.deleteAttribute(k);if(local)g.applyMatrix4(local);g.applyMatrix4(this.m);if(!g.attributes.normal)g.computeVertexNormals();
  if(this.m.determinant()<0){for(const k of['position','normal']){const a=g.attributes[k].array;for(let i=0;i<a.length;i+=9)for(let e=0;e<3;e++){const t=a[i+3+e];a[i+3+e]=a[i+6+e];a[i+6+e]=t}}}
  C.set(col);const n=g.attributes.position.count,c=new Uint8Array(n*4),r=C.r**(1)*255,gg=C.g*255,b=C.b*255;for(let i=0;i<n;i++){c[i*4]=r;c[i*4+1]=gg;c[i*4+2]=b;c[i*4+3]=255}g.setAttribute('color',new THREE.BufferAttribute(c,4,true));(this.p[mat]??=[]).push(g);return this}
 _t(x,y,z){return M4().makeTranslation(x,y,z)}
 /** all solids: x,z = centre, y = underside */
 box(x,y,z,w,h,d,col,mat){return this.geo(new THREE.BoxGeometry(w,h,d),col,mat,this._t(x,y+h/2,z))}
 cyl(x,y,z,r0,r1,h,col,mat,seg=16,open=false){return this.geo(new THREE.CylinderGeometry(r1,r0,h,seg,1,open),col,mat,this._t(x,y+h/2,z))}
 cone(x,y,z,r,h,col,mat,seg=16){return this.cyl(x,y,z,r,0.001,h,col,mat,seg)}
 sphere(x,y,z,r,col,mat,seg=14){return this.geo(new THREE.SphereGeometry(r,seg,Math.ceil(seg*.7)),col,mat,this._t(x,y,z))}
 dome(x,y,z,r,col,mat,seg=24,sy=1){return this.geo(new THREE.SphereGeometry(r,seg,Math.ceil(seg/3),0,7,0,Math.PI/2),col,mat,M4().makeScale(1,sy,1).setPosition(x,y,z))}
 /** turned profile [[radius,height],...] from bottom to top */
 lathe(x,y,z,prof,col,mat,seg=20){return this.geo(new THREE.LatheGeometry(prof.map(p=>new THREE.Vector2(Math.max(p[0],1e-4),p[1])),seg),col,mat,this._t(x,y,z))}
 torus(x,y,z,r,t,col,mat,seg=24,arc=Math.PI*2){return this.geo(new THREE.TorusGeometry(r,t,8,seg,arc),col,mat,this._t(x,y,z))}
 /** vertical prism over a ground outline [[x,z],...], holes optional */
 prism(pts,y,h,col,mat,holes=[]){const s=new THREE.Shape(pts.map(p=>new THREE.Vector2(p[0],-p[1])));s.holes=holes.map(H=>new THREE.Path(H.map(p=>new THREE.Vector2(p[0],-p[1]))));return this.geo(new THREE.ExtrudeGeometry(s,{depth:h,bevelEnabled:false}),col,mat,M4().makeRotationX(-Math.PI/2).setPosition(0,y,0))}
 /** upright slab: outline [[x,y],...] seen from the front (+z), extruded back by d from z=0 */
 slab(pts,z,d,col,mat,holes=[]){const V=p=>new THREE.Vector2(p[0],p[1]),s=new THREE.Shape(pts.map(V));s.holes=holes.map(H=>new THREE.Path(H.map(V)));return this.geo(new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}),col,mat,this._t(0,0,z-d))}
 /** pipe through points [[x,y,z],...]; smooth=true rounds the corners */
 tube(pts,r,col,mat,seg=6,smooth=false){const v=pts.map(p=>new THREE.Vector3(...p));if(smooth)return this.geo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(v),Math.max(8,pts.length*6),r,seg),col,mat);for(let i=1;i<v.length;i++){const a=v[i-1],b=v[i],d=b.clone().sub(a),l=d.length();if(l<1e-4)continue;const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());this.geo(new THREE.CylinderGeometry(r,r,l,seg),col,mat,M4().compose(a.clone().add(b).multiplyScalar(.5),q,new THREE.Vector3(1,1,1)))}return this}
 /** triangles or quads given as [[x,y,z] x3 or x4], counter-clockwise from outside */
 face(q,col,mat){const p=q.length===4?[q[0],q[1],q[2],q[0],q[2],q[3]]:q;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(p.flat()),3));g.computeVertexNormals();return this.geo(g,col,mat)}
 /** roofs over a w (x) by d (z) rectangle, eaves at y; ridge runs along x */
 gable(x,y,z,w,h,d,col,mat='tile',over=.4,endCol){const a=w/2+over,e=d/2+over,k=-over*h/(d/2);return this.at(x,y,z,0,()=>{this.face([[-a,k,e],[a,k,e],[a,h,0],[-a,h,0]],col,mat).face([[a,k,-e],[-a,k,-e],[-a,h,0],[a,h,0]],col,mat).face([[a,k-.02,e],[-a,k-.02,e],[-a,h-.12,0],[a,h-.12,0]],'#4a3b30').face([[-a,k-.02,-e],[a,k-.02,-e],[a,h-.12,0],[-a,h-.12,0]],'#4a3b30');if(endCol)for(const s of[-1,1])this.face(s>0?[[w/2,0,d/2],[w/2,0,-d/2],[w/2,h,0]]:[[-w/2,0,-d/2],[-w/2,0,d/2],[-w/2,h,0]],endCol)})}
 hip(x,y,z,w,h,d,col,mat='tile',over=.4,ridge=Math.max(0,w-d)){const a=w/2+over,e=d/2+over,r=ridge/2;return this.at(x,y,z,0,()=>{this.face([[-a,0,e],[a,0,e],[r,h,0],[-r,h,0]],col,mat).face([[a,0,-e],[-a,0,-e],[-r,h,0],[r,h,0]],col,mat).face([[a,0,e],[a,0,-e],[r,h,0]],col,mat).face([[-a,0,-e],[-a,0,e],[-r,h,0]],col,mat)})}
 /** n-sided spire */
 spire(x,y,z,r,h,col,mat='copper',n=8){return this.geo(new THREE.ConeGeometry(r,h,n),col,mat,M4().makeRotationY(Math.PI/n).setPosition(x,y+h/2,z))}
 /** window on a wall facing +z. x = centre, y = sill, z = wall face. o: arch ('round'|'gothic'), frame, sill, shutters, bars, depth, glass */
 window(x,y,z,w,h,o={}){const{arch,frame='#e9e5da',sill=frame,shutters,bars=1,glass='#33434d',depth=.12,mat='glass'}=o;const out=(q,k)=>{const W=w/2+k,p=[[-W,-k],[W,-k]];if(arch==='round')for(let i=0;i<=10;i++){const a=i/10*Math.PI;p.push([Math.cos(a)*W,h-w/2+Math.sin(a)*W])}else if(arch==='gothic')for(let i=0;i<=6;i++){const a=i/6*Math.PI/3;p.push([-W+Math.cos(a)*2*W,h-w*.8+Math.sin(a)*2*W])}else p.push([W,h+k],[-W,h+k]);if(arch==='gothic')for(let i=5;i>=0;i--){const a=i/6*Math.PI/3;p.push([W-Math.cos(a)*2*W,h-w*.8+Math.sin(a)*2*W])}return p};
  return this.at(x,y,z,0,()=>{this.slab(out(0,.1),depth,depth,frame,'matte',[out(0,0).reverse()]);this.slab(out(0,0),.03,.02,glass,mat);for(let i=1;i<=bars;i++)this.box(-w/2+w*i/(bars+1),0,.05,.05,arch?h*.88:h,.05,frame);if(h>1.1)this.box(0,h*.62,.05,w,.05,.05,frame);if(sill)this.box(0,-.2,.1,w+.3,.1,.28,sill,'stone');if(shutters)for(const s of[-1,1])this.box(s*(w/2+.1+w*.26),0,.05,w*.5,h,.06,shutters)})}
 /** grid of windows: nx by ny, spacing sx,sy, first centred so the grid is centred on x */
 windows(x,y,z,nx,ny,sx,sy,w,h,o){for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)this.window(x+(i-(nx-1)/2)*sx,y+j*sy,z,w,h,o);return this}
 /** open arch wall of n bays facing +z */
 arcade(x,y,z,n,bay,h,d,col,mat='stone',pier=.28){const W=n*bay,o=[[-W/2,0],[W/2,0],[W/2,h],[-W/2,h]],H=[];for(let i=0;i<n;i++){const c=-W/2+bay*(i+.5),r=bay*(1-pier)/2,q=[[c+r,.01],[c-r,.01]];const top=Math.min(h-r-.25,h*.62);for(let k=0;k<=10;k++){const a=Math.PI-k/10*Math.PI;q.push([c+Math.cos(a)*r,top+Math.sin(a)*r])}H.push(q)}return this.at(x,y,z,0,()=>this.slab(o,0,d,col,mat,H))}
 column(x,y,z,r,h,col='#d8d1c0',mat='stone'){return this.box(x,y,z,r*2.7,r*.6,r*2.7,col,mat).cyl(x,y+r*.6,z,r,r*.86,h-r*1.4,col,mat,14).lathe(x,y+h-r*.8,z,[[r*.86,0],[r*1.3,r*.45],[r*1.3,r*.8]],col,mat,14)}
 balustrade(x,y,z,l,h=.95,col='#cfc8b6',step=.35){this.box(x,y,z,l,h*.14,.28,col,'stone').box(x,y+h*.86,z,l,h*.14,.32,col,'stone');const n=Math.floor(l/step);for(let i=0;i<n;i++)this.lathe(x-l/2+(i+.5)*l/n,y+h*.14,z,[[.06,0],[.1,h*.2],[.05,h*.5],[.08,h*.72]],col,'stone',7);return this}
 railing(pts,h=1.05,col='#3a4348',step=1.8,bars=2){for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],l=Math.hypot(b[0]-a[0],b[2]-a[2]),n=Math.max(1,Math.round(l/step));for(let k=0;k<=n;k++){const t=k/n;this.tube([[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t],[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t+h,a[2]+(b[2]-a[2])*t]],.025,col,'metal',5)}for(let k=0;k<=bars;k++){const y=h*(1-k/(bars+1));this.tube([[a[0],a[1]+y,a[2]],[b[0],b[1]+y,b[2]]],k?.014:.03,col,'metal',5)}}return this}
 /** stairs rising towards -z */
 steps(x,y,z,w,n,rise,run,col='#bdb6a6'){for(let i=0;i<n;i++)this.box(x,y,z-i*run-run*(n-i)/2,w,rise*(i+1),run*(n-i),col,'stone');return this}
 /** clock face looking to +z; shows the player's real time and moves (call the returned group's userData.tick) */
 clock(x,y,z,r,o={}){this.extra.push({type:'clock',m:this.m.clone().multiply(this._t(x,y,z)),r,...o});return this}
 /** lettering on a board facing +z. o: size (letter height m), color, bg (omit for none), font, weight, glow, pad */
 text(str,x,y,z,o={}){this.extra.push({type:'text',str:String(str),m:this.m.clone().multiply(this._t(x,y,z)),...o});return this}
 /** one merged geometry per material: {matKey:geometry} */
 geometries(){const r={};for(const k in this.p)r[k]=mergeGeometries(this.p[k]);return r}
 build(){const G=new THREE.Group(),g=this.geometries();for(const k in g){const m=new THREE.Mesh(g[k],MAT[k]||MAT.matte);m.castShadow=k!=='pane'&&k!=='light';m.receiveShadow=k!=='pane';G.add(m)}
  const clocks=[];for(const e of this.extra){const o=e.type==='text'?textMesh(e.str,e):clockMesh(e);if(e.type==='text')o.traverse(m=>{if(m.isMesh)m.receiveShadow=true});e.m.decompose(o.position,o.quaternion,o.scale);if(e.type==='clock')clocks.push(o);G.add(o)}
  if(clocks.length)G.userData.tick=()=>clocks.forEach(c=>c.userData.tick());return G}}
/** mesh of lettering, facing +z, centred */
export function textMesh(str,{size=.4,color='#fff',bg,font='"Helvetica Neue",Arial,sans-serif',weight=700,glow=0,pad=.35}={}){const px=64,c=document.createElement('canvas'),g=c.getContext('2d'),f=`${weight} ${px}px ${font}`,L=str.split('\n');g.font=f;const w=Math.max(...L.map(l=>g.measureText(l).width)),P=px*pad;c.width=Math.min(2048,Math.ceil(w+P*2));c.height=Math.ceil(px*1.15*L.length+P*2*.6);if(bg){g.fillStyle=bg;g.fillRect(0,0,c.width,c.height)}g.font=f;g.fillStyle=color;g.textAlign='center';g.textBaseline='middle';L.forEach((l,i)=>g.fillText(l,c.width/2,P*.6+px*1.15*(i+.54),c.width));
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const m=new THREE.MeshStandardMaterial({map:t,transparent:!bg,alphaTest:bg?0:.35,roughness:.6,polygonOffset:true,polygonOffsetFactor:-2});if(glow){m.emissiveMap=t;m.emissive.set('#fff');m.onBeforeRender=()=>{};m.emissiveIntensity=glow;m.userData.glow=glow}
 const s=size/(px*.72);return new THREE.Mesh(new THREE.PlaneGeometry(c.width*s,c.height*s),m)}
function clockMesh({r,face='#1d2b52',mark='#e4b84a',hand='#e4b84a',roman=true}){const G=new THREE.Group(),c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');g.translate(256,256);g.fillStyle=mark;g.beginPath();g.arc(0,0,254,0,7);g.fill();g.fillStyle=face;g.beginPath();g.arc(0,0,240,0,7);g.fill();g.fillStyle=mark;g.textAlign='center';g.textBaseline='middle';g.font='600 50px Georgia,serif';const R=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'];for(let i=0;i<60;i++){g.save();g.rotate(i*Math.PI/30);g.fillRect(-(i%5?2:5),-236,i%5?4:10,i%5?12:20);if(i%5===0&&roman)g.fillText(R[i/5],0,-186);g.restore()}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;G.add(new THREE.Mesh(new THREE.CircleGeometry(r,40),new THREE.MeshStandardMaterial({map:t,roughness:.5})));const H=(l,w)=>{const s=new THREE.Shape([[-w,-l*.18],[w,-l*.18],[w*1.6,l*.6],[0,l],[-w*1.6,l*.6]].map(p=>new THREE.Vector2(...p)));const m=new THREE.Mesh(new THREE.ShapeGeometry(s),new THREE.MeshStandardMaterial({color:hand,metalness:.7,roughness:.35}));m.position.z=r*.03;G.add(m);return m};const a=H(r*.58,r*.045),b=H(r*.86,r*.03);b.position.z=r*.05;
 G.userData.tick=()=>{const d=window.__cfg?.clock?new Date(window.__cfg.clock):new Date();a.rotation.z=-(d.getHours()%12+d.getMinutes()/60)*Math.PI/6;b.rotation.z=-(d.getMinutes()+d.getSeconds()/60)*Math.PI/30};G.userData.tick();return G}
/** repeatable random numbers from any seed */
export function rng(seed){let s=typeof seed==='string'?[...seed].reduce((h,c)=>Math.imul(h^c.charCodeAt(0),16777619)>>>0,2166136261):seed>>>0;return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export{THREE};
