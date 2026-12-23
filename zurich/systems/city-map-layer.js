// What the far town needs to be read from above: the shadows of all its houses, pale streets, rails, and street light at night.
// Painted once in small slices while the camera climbs. Red = shadow, green = street, blue = rails.
import * as THREE from 'three';
import {patch} from '../js/kit.js';
export const layer={mesh:null,job:null,ready:false,u:{cmFade:{value:0},cmDay:{value:1}},
 open(ctx){if(!this.mesh)this.make(ctx);this.mesh.visible=true;if(this.drawn==null||Math.abs(this.drawn-ctx.time.hour)>.7&&(ctx.day??1)>.1){this.drawn=ctx.time.hour;this.job=this.paint(ctx)}},
 close(){if(this.mesh)this.mesh.visible=false},
 update(ctx,f){if(this.job){const t=performance.now();while(performance.now()-t<5)if(this.job.next().done){this.job=null;break}}const go=this.ready?f:0;this.f=(this.f||0)+(go-(this.f||0))*.12;this.u.cmFade.value=Math.min(this.f,go);this.u.cmDay.value=ctx.day??1},
 make(ctx){const S=this.S=ctx.quality.name==='low'?2048:4096,cv=this.cv=document.createElement('canvas');cv.width=cv.height=S;this.g=cv.getContext('2d',{willReadFrequently:true});const tx=this.tx=new THREE.CanvasTexture(cv);tx.flipY=false;tx.anisotropy=8;tx.colorSpace=THREE.NoColorSpace;
  const m=patch(new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),{uniforms:{...this.u,cmMap:{value:tx},cmMask:{value:ctx.world.mask}},head:'uniform sampler2D cmMap,cmMask;uniform float cmFade,cmDay;\n',color:`{vec2 q=(wp.xz+6000.)/11000.;if(q.x<0.||q.y<0.||q.x>1.||q.y>1.||texture2D(cmMask,(floor(wp.xz/250.)+24.5)/44.).r>.5)discard;vec3 k=texture2D(cmMap,q).rgb;
   float st=k.g*mix(.95,.55,cmDay),ra=k.b*.75,sh=k.r*.5*cmDay*(1.-.35*k.g);vec3 c=mix(vec3(1.,.55,.2)*.9,vec3(.62,.6,.55),cmDay);c=mix(c,vec3(.1,.085,.08)*cmDay,ra);float a=1.-(1.-st)*(1.-ra);
   float A=1.-(1.-a)*(1.-sh);diffuseColor=vec4(mix(c,vec3(.02,.03,.06),sh/(sh+a*(1.-sh)+1e-4)),A*cmFade);}`});
  this.mesh=new THREE.Mesh(ctx.world.far.children[0].geometry,m);this.mesh.position.y=.5;this.mesh.renderOrder=2;ctx.scene.add(this.mesh)},
 *paint(ctx){const c=ctx.world.city,g=this.g,k=this.S/11000;g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.fillStyle='#000';g.fillRect(0,0,this.S,this.S);g.setTransform(k,0,0,k,6000*k,6000*k);g.globalCompositeOperation='lighter';
  g.lineCap='round';let n=0;g.strokeStyle='#0f0';for(const e of c.edges){const a=c.nodes[e[0]],b=c.nodes[e[1]];if(/tunnel/i.test(c.names[e[5]]||''))continue;g.lineWidth=Math.max(5,e[3]*(e[2]<5?1.5:1.1));g.strokeStyle=e[2]<5?'#0f0':'#0a0';g.beginPath();g.moveTo(...a);for(let i=0;i<e[6].length;i+=2)g.lineTo(e[6][i],e[6][i+1]);g.lineTo(...b);g.stroke();if(!(++n%150))yield}
  for(const r of c.rails){if(r[1]&2||r[0]===15)continue;g.strokeStyle='#00f';g.lineWidth=5;g.beginPath();const p=r[2];g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke();if(!(++n%150))yield}
  // the sun throws each house's outline along the ground; no longer than 90 m
  const d=ctx.sunDir||{x:.4,y:.6,z:.5},y=Math.max(d.y,.2),sx=-d.x/y,sz=-d.z/y,bb=c.bb;g.fillStyle='#f00';
  for(let i=0;i<bb.length;i+=8){const x=bb[i]/4,z=bb[i+1]/4,h=Math.min(bb[i+3]/10*.85,45),w=bb[i+4]/20,e=bb[i+5]/20,a=bb[i+6]/32000*Math.PI,C=Math.cos(a),S=Math.sin(a),q=[[-w,-e],[w,-e],[w,e],[-w,e]].map(([u,v])=>[x+u*C-v*S,z+u*S+v*C]),ox=sx*h,oz=sz*h;
   g.beginPath();for(let j=0;j<4;j++){const A=q[j],B=q[(j+1)%4],f=(B[0]-A[0])*oz-(B[1]-A[1])*ox;const L=[A,B,[B[0]+ox,B[1]+oz],[A[0]+ox,A[1]+oz]];if(f<0)L.reverse();L.forEach((t,m)=>g[m?'lineTo':'moveTo'](...t));g.closePath()}g.fill();if(!(++n%200))yield}
  g.globalCompositeOperation='source-over';this.tx.needsUpdate=true;this.ready=true}};
