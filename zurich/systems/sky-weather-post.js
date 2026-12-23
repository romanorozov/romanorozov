// Soft glow around bright things and a slight darkening of the corners. Only used at high quality.
import * as THREE from 'three';
const V='varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}';
const mk=(f,uni,tone=false)=>new THREE.ShaderMaterial({vertexShader:V,fragmentShader:'varying vec2 u;'+f,uniforms:uni,depthTest:false,depthWrite:false,toneMapped:tone});
export class Post{
 constructor(ctx){this.ctx=ctx;this.scene=new THREE.Scene();this.cam=new THREE.Camera();const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));this.quad=new THREE.Mesh(g);this.quad.frustumCulled=false;this.scene.add(this.quad);
  const o={type:THREE.HalfFloatType,depthBuffer:false};this.main=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:4});this.dn=[0,1,2,3,4].map(()=>new THREE.WebGLRenderTarget(4,4,o));this.up=[0,1,2,3].map(()=>new THREE.WebGLRenderTarget(4,4,o));
  this.down=mk('uniform sampler2D m;uniform vec2 px;uniform float first;vec3 g(float x,float y){vec3 c=min(texture2D(m,u+px*vec2(x,y)).rgb,vec3(24.));if(first>.5){float l=max(c.r,max(c.g,c.b));c*=smoothstep(.9,2.6,l)/(1.+l*.12);}return c;}void main(){gl_FragColor=vec4(g(0.,0.)*.25+(g(-1.,-1.)+g(1.,-1.)+g(-1.,1.)+g(1.,1.))*.125+(g(-2.,0.)+g(2.,0.)+g(0.,-2.)+g(0.,2.))*.0625,1.);}',{m:{value:null},px:{value:new THREE.Vector2()},first:{value:0}});
  this.upm=mk('uniform sampler2D m,b;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)c+=texture2D(m,u+px*vec2(i,j)).rgb*(i==0?2.:1.)*(j==0?2.:1.);gl_FragColor=vec4(texture2D(b,u).rgb+c/16.*.85,1.);}',{m:{value:null},b:{value:null},px:{value:new THREE.Vector2()}});
  this.end=mk('uniform sampler2D m,b;uniform float gain;void main(){vec3 c=texture2D(m,u).rgb+texture2D(b,u).rgb*gain;vec2 q=u-.5;c*=1.-.42*smoothstep(.1,.62,dot(q,q)*1.5);gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\ngl_FragColor.rgb+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;}',{m:{value:null},b:{value:null},gain:{value:.12}},true);this.v=new THREE.Vector2()}
 pass(mat,to){this.quad.material=mat;this.ctx.renderer.setRenderTarget(to);this.ctx.renderer.render(this.scene,this.cam)}
 render(){const{renderer:r,scene,camera}=this.ctx,s=r.getDrawingBufferSize(this.v);if(this.main.width!==s.x||this.main.height!==s.y){this.main.setSize(s.x,s.y);this.dn.forEach((t,i)=>t.setSize(Math.max(2,s.x>>i+1),Math.max(2,s.y>>i+1)));this.up.forEach((t,i)=>t.setSize(this.dn[i].width,this.dn[i].height))}
  const ar=r.info.autoReset;r.info.autoReset=false;r.info.reset();r.setRenderTarget(this.main);r.render(scene,camera);const sh=r.shadowMap.autoUpdate;r.shadowMap.autoUpdate=false;
  let src=this.main;const D=this.down.uniforms;this.dn.forEach((t,i)=>{D.m.value=src.texture;D.px.value.set(1/src.width,1/src.height);D.first.value=i?0:1;this.pass(this.down,t);src=t});
  const W=this.upm.uniforms;for(let i=3;i>=0;i--){W.m.value=src.texture;W.b.value=this.dn[i].texture;W.px.value.set(1/src.width,1/src.height);this.pass(this.upm,this.up[i]);src=this.up[i]}
  this.end.uniforms.m.value=this.main.texture;this.end.uniforms.b.value=src.texture;this.pass(this.end,null);r.shadowMap.autoUpdate=sh;r.info.autoReset=ar}
 dispose(){for(const t of[this.main,...this.dn,...this.up])t.dispose()}
}
