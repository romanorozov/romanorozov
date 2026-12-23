// Chimneys, ridges, gutters, dormers, skylights, solar panels and terraces on the roofs near the camera. The work is done in roofs-worker.js.
import * as THREE from 'three';
export default{id:'roofs',order:40,
 init(ctx){this.jobs=new Map();this.n=1;this.busy=0;this.t=0;
  this.w=new Worker(new URL('./roofs-worker.js',import.meta.url),{type:'module'});this.w.onerror=e=>{console.error('roofs worker',e.message);this.busy=9};
  this.w.onmessage=({data:d})=>{this.busy--;const t=this.jobs.get(d.id);this.jobs.delete(d.id);if(!t||!t.walls||ctx.world.tiles.get(t.i+'_'+t.j)!==t)return;const g=t.walls.geometry;
   for(const[n,a]of[['wuv',d.uv],['wall',d.wall]]){g.attributes[n].array.set(a);g.attributes[n].needsUpdate=true}
   const mk=(o,cast)=>{if(!o.pos.length)return null;const e=new THREE.BufferGeometry(),A=(a,n,m)=>new THREE.BufferAttribute(a,n,m);e.setAttribute('position',A(o.pos,3));e.setAttribute('normal',A(o.nor,4,true));e.setAttribute('color',A(o.col,4,true));e.setAttribute('kin',A(o.kin,3));const m=new THREE.Mesh(e,this.mat);m.castShadow=cast;m.receiveShadow=true;m.matrixAutoUpdate=false;t.g.add(m);m.updateMatrixWorld(true);return m};
   t.roofs={big:mk(d.big,true),fine:mk(d.fine,false)};this.t=0};
  this.mat=ctx.kit.patch(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85,side:THREE.DoubleSide}),{vhead:'attribute vec3 kin;varying vec3 vK;\n',vert:'vK=kin;',head:`varying vec3 vK;
float rl(float x,float w){float f=abs(fract(x+.5)-.5),e=max(fwidth(x),.001);return mix(1.-smoothstep(w,w+e,f),w*2.,smoothstep(.3,.8,e));}\n`,
   color:`{vec3 c=diffuseColor.rgb*diffuseColor.rgb;float k=floor(vK.z+.5);
 if(k==1.||k==7.){float U=k==1.?1.05:1.75,V=k==1.?1.75:1.08;float f=max(rl(vK.x/U,.018),rl(vK.y/V,.014)),q=max(rl(vK.x/.17,.03),rl(vK.y/.17,.03));c=mix(c*(1.+1.2*q),k==1.?vec3(.05):vec3(.38),f);}
 else if(k==3.){float r=floor(vK.y/.08);c*=1.-.35*max(rl(vK.y/.08,.07),rl(vK.x/.25+mod(r,2.)*.5,.025));c*=.8+.4*n3(wp*5.);}
 else if(k==4.){c*=(.8+.35*h31(vec3(floor(vK.x/.14),3.,1.)))*(1.-.5*rl(vK.x/.14,.05));c*=.85+.3*n3(wp*2.);}
 else if(k==5.){float s=floor(vK.x/.36);c*=(.75+.5*h31(vec3(s,floor(wp.y),5.)))*(1.-.45*rl(vK.x/.36,.06));}
 else if(k==6.){c*=.75+.5*n3(wp*5.);}
 else if(k!=2.)c*=.84+.3*n3(wp*2.3);
 diffuseColor.rgb=c;}`,
   rough:'{float k=floor(vK.z+.5);if(k==1.||k==2.||k==7.)roughnessFactor=.14;}',
   emit:'if(floor(vK.z+.5)==2.)totalEmissiveRadiance+=vec3(1.,.62,.3)*uNight*.8*step(.55,h31(vec3(floor(vK.x*50.),2.,7.)));'})},
 update(dt,ctx){this.t-=dt;if(this.t>0)return;this.t=.25;const p=ctx.camera.position,low=ctx.quality.name==='low',R=low?420:900,r=low?130:260,y=Math.max(0,p.y-ctx.world.terrain(p.x,p.z)-20);let best=null,bd=R;
  for(const t of ctx.world.tiles.values()){if(t.state!==1||!t.walls)continue;const d=Math.hypot(Math.max(Math.abs((t.i+.5)*250-p.x)-125,0),Math.max(Math.abs((t.j+.5)*250-p.z)-125,0),y);if(t.roofs){if(t.roofs.big)t.roofs.big.visible=d<R*1.15;if(t.roofs.fine)t.roofs.fine.visible=d<r}else if(!t.roofJob&&d<bd){bd=d;best=t}}
  if(best&&this.busy<2){this.busy++;best.roofJob=true;const a=best.walls.geometry.attributes,id=this.n++;this.jobs.set(id,best);const c=[a.position,a.wuv,a.wall].map(x=>x.array.slice());const o=best.g.position,s=250/16,x=best.i*250,z=best.j*250,h=new Float32Array(289);for(let k=0;k<289;k++)h[k]=ctx.world.terrain(x+k%17*s,z+(k/17|0)*s);const streets=(best.streets||[]).map(e=>({w:e.w||5,p:Array.from(e.p,(v,n)=>v-(n&1?o.z:o.x))}));this.w.postMessage({id,pos:c[0],uv:c[1],wall:c[2],G:{x:x-o.x,z:z-o.z,s,h},streets},c.map(x=>x.buffer));this.t=0}}};
