// The steamer Stadt Zürich and the Panta Rhei on their round trips Bürkliplatz - Zürichhorn - Wollishofen. Their place depends only on a clock, so they never drift apart or meet.
// Berths follow the surveyed landing stages. ctx.sys['ship-lake'].ships[i] = {x,z,ry,v,docked,name}; event 'horn' {x,z,ship:'steam'|'motor'}.
import * as THREE from 'three';
const LEVEL=-.27,A=.11,B=.075;
// a leg: points, 'back' = astern, 'v' top speed, 'stay' = seconds alongside at its end, 'side' = where the landing stage is (-1 port, 1 starboard)
const ROUTES=[{model:'ship_paddle',ship:'steam',name:'Stadt Zürich',plank:-4.3,edge:5.75,legs:[
  {back:1,v:1.9,p:[[283.8,828],[290.3,841.5],[307,877],[321,920],[318,962],[291,1000]]},
  {v:6.2,stay:55,side:1,at:'Zürichhorn',p:[[291,1000],[303,984.5],[338,962],[390,966],[450,1010],[560,1250],[620,1500],[700,1750],[800,1950],[900,2150],[1000,2320],[1100,2430],[1165,2440],[1194,2385],[1199,2345],[1197.6,2309.4]]},
  {back:1,v:1.9,p:[[1197.6,2309.4],[1198.8,2340],[1207,2385],[1230,2420]]},
  {v:6.2,stay:55,side:-1,at:'Wollishofen',p:[[1230,2420],[1218,2403],[1180,2388],[1125,2430],[1050,2580],[900,2800],[640,3010],[370,3150],[180,3180],[85,3140],[46.5,3085],[35.3,3050.5]]},
  {v:6.2,stay:75,side:-1,at:'Bürkliplatz',p:[[35.3,3050.5],[24.2,3016],[32,2900],[85,2600],[160,2100],[260,1600],[375,1150],[356,979],[309.5,882],[283.8,828]]}]},
 {model:'ship_modern',ship:'motor',name:'Panta Rhei',plank:22.9,edge:5.3,legs:[
  {back:1,v:1.9,p:[[265.6,839],[272,852.5],[288,888],[300,930],[330,968],[372,985]]},
  {v:6.6,stay:55,side:1,at:'Wollishofen',p:[[372,985],[353,977.5],[300,975],[240,1020],[170,1160],[60,1600],[20,2100],[18,2580],[2,2850],[8.5,2970],[23.5,3016],[34.4,3050.5]]},
  {v:6.6,stay:55,side:1,at:'Zürichhorn',p:[[34.4,3050.5],[45.5,3085],[120,3180],[330,3210],[650,3110],[960,2900],[1160,2630],[1201,2440],[1200,2346],[1198.8,2318]]},
  {back:1,v:1.9,p:[[1198.8,2318],[1200,2346],[1208,2385],[1230,2420]]},
  {v:6.6,stay:75,side:1,at:'Bürkliplatz',p:[[1230,2420],[1218,2403],[1180,2385],[1090,2375],[920,2250],[810,2080],[710,1880],[620,1690],[545,1480],[490,1290],[420,1150],[368,1065],[317,947],[291.4,893],[265.6,839]]}]}];
const leg=l=>{const c=new THREE.CatmullRomCurve3(l.p.map(p=>new THREE.Vector3(p[0],0,p[1])),false,'centripetal');c.arcLengthDivisions=400;const L=c.getLength(),v=Math.min(l.v,Math.sqrt(2*L*A*B/(A+B)));const ta=v/A,tb=v/B,tc=(L-v*v/2/A-v*v/2/B)/v;return{...l,c,L,v,ta,tb,tc,T:ta+tb+tc,stay:l.stay||4}};
const run=(l,t)=>t<=0?[0,0]:t<l.ta?[A*t*t/2,A*t]:t<l.ta+l.tc?[l.v*l.v/2/A+(t-l.ta)*l.v,l.v]:t<l.T?[l.L-B*(l.T-t)**2/2,B*(l.T-t)]:[l.L,0];
export function plan(){const R=ROUTES.map(r=>({...r,legs:r.legs.map(leg)})),T=R.map(r=>r.legs.reduce((s,l)=>s+l.T+l.stay,0)),P=Math.max(...T);R.forEach((r,i)=>{r.legs.at(-1).stay+=P-T[i];r.period=P});return R}
const V=new THREE.Vector3();
export function where(r,t){t=((t%r.period)+r.period)%r.period;for(let i=0;i<r.legs.length;i++){const l=r.legs[i];if(t<l.T+l.stay){const[s,v]=run(l,t),u=s/l.L;l.c.getPointAt(u,V);const x=V.x,z=V.z;l.c.getTangentAt(u,V);const k=l.back?-1:1;return{x,z,ry:Math.atan2(-V.x*k,-V.z*k),v:v*k,docked:t>=l.T&&!!l.side,leg:i,left:l.T+l.stay-t,into:t}}t-=l.T+l.stay}}
export default{id:'ship-lake',order:40,
 async init(ctx){this.ctx=ctx;const R=plan(),g=ctx.registry;this.ships=[];const kit=ctx.kit;
  // the steamer casts off half a minute after the ride begins, the Panta Rhei is half a trip away
  const P=R[0].period;this.clock=0;
  const snd=t=>{const c=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d'),d=q.createRadialGradient(32,32,2,32,32,31);d.addColorStop(0,'rgba(255,255,255,.8)');d.addColorStop(.5,'rgba(255,255,255,.35)');d.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=d;q.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)};this.puffT=snd();
  for(let i=0;i<R.length;i++){const r=R[i];if(!g.has(r.model))continue;const G=new THREE.Group();G.rotation.order='YXZ';const near=await g.object(r.model,0),far=await g.object(r.model,1);far.visible=false;G.add(near,far);let wheel=null;if(r.ship==='steam'){wheel=await g.object('ship_paddle_wheel');wheel.position.y=1.25;wheel.position.z=.5;G.add(wheel)}
   const f=this.wash(kit,r.ship==='steam');G.add(f.mesh);const b=new kit.Builder();b.box(0,-.05,0,1.5,.07,1,'#8d6a45','wood');for(const s of[-1,1])b.box(s*.72,.02,0,.04,.1,1,'#d8dbdc','metal').box(s*.72,.95,0,.04,.04,1,'#d8dbdc','metal').box(s*.72,0,.45,.04,.95,.04,'#d8dbdc','metal').box(s*.72,0,-.45,.04,.95,.04,'#d8dbdc','metal');const plank=b.build();plank.visible=false;ctx.scene.add(plank);
   ctx.scene.add(G);const S={r,name:r.name,G,near,far,wheel,f,plank,x:0,z:0,ry:0,v:0,t0:ctx.cfg?.ships?.[i]??(i?P*.41:-32),turn:0,wk:0,puffs:[],pt:0,blow:0};
   if(r.ship==='steam')for(let k=0;k<20;k++){const p=new THREE.Sprite(new THREE.SpriteMaterial({map:this.puffT,transparent:true,depthWrite:false,opacity:0,color:0x8d8a86}));p.visible=false;p.userData.a=99;ctx.scene.add(p);S.puffs.push(p)}
   this.ships.push(S)}},
 /** foam and wash behind the ship, bent along its turn */
 wash(kit,steam){const u={uBend:{value:0},uSpeed:{value:0}},g=new THREE.PlaneGeometry(34,150,12,40);g.rotateX(-Math.PI/2);g.translate(0,.07,51);g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(1),3));
  const m=kit.patch(new THREE.MeshStandardMaterial({vertexColors:true,transparent:true,depthWrite:false,roughness:1}),{uniforms:u,vhead:'varying vec3 lp;uniform float uBend;\n',vert:'lp=position;{float d=max(0.,position.z);transformed.x+=uBend*d*d*.5;}',head:`varying vec3 lp;uniform float uSpeed;\n#define STEAM ${steam?1:0}\n`,
   color:`{float z=lp.z,x=abs(lp.x),S=clamp(abs(uSpeed)/6.,0.,1.);float q=n3(vec3(lp.x*1.6,uTime*.5,z*.9-uTime*uSpeed*.9)),e=n3(vec3(lp.x*4.7,uTime*1.1,z*3.1-uTime*uSpeed*3.1));float f=q*.6+e*.5,a=0.;
    float bz=z+27.5,arm=1.2+bz*.32;a+=step(0.,bz)*smoothstep(1.5+bz*.012,0.,abs(x-arm))*exp(-bz*.034)*1.15;                                  // bow wave
    float sz=z-(STEAM==1?25.:26.);a+=smoothstep(-2.,3.,sz)*smoothstep(3.6+sz*.05,1.2,x)*exp(-max(sz,0.)*.026)*1.05;                         // stern
    if(STEAM==1){float wz=uSpeed<0.?-(z-.5):z-.5;a+=smoothstep(.8,3.,wz)*smoothstep(2.+wz*.025,.7,abs(x-5.1-max(wz,0.)*.03))*exp(-max(wz,0.)*.03)*1.5;}  // wheels
    float al=smoothstep(.62-a*.42,1.02-a*.3,f*.75+a*.35)*min(1.,a*1.7)*S;diffuseColor=vec4(vec3(.86,.92,.93),al*.85*smoothstep(125.,80.,z)*smoothstep(17.,14.,x));}`});
  const mesh=new THREE.Mesh(g,m);mesh.renderOrder=2;mesh.frustumCulled=false;mesh.receiveShadow=true;return{mesh,u}},
 horn(S,n=1){S.blow=1.6;this.ctx.emit('horn',{x:S.x,z:S.z,ship:S.r.ship,n})},
 update(dt,ctx){if(!this.ships)return;this.clock+=dt;const p=ctx.camera.position,W=ctx.sys.water;for(const S of this.ships){const q=where(S.r,this.clock+S.t0),G=S.G;const turn=dt>0&&!this.jump?Math.atan2(Math.sin(q.ry-S.ry),Math.cos(q.ry-S.ry))/dt:0;S.turn+=(Math.max(-.1,Math.min(.1,turn))-S.turn)*Math.min(1,dt*1.5);
   const cast=S.docked&&!q.docked,soon=q.docked&&q.left<4&&!S.rang;Object.assign(S,{x:q.x,z:q.z,ry:q.ry,v:q.v,docked:q.docked});if(soon){S.rang=true;this.horn(S,1)}if(cast)S.rang=false;
   const t=this.clock,d=Math.hypot(q.x-p.x,q.z-p.z);G.position.set(q.x,LEVEL+Math.sin(t*.9+S.t0)*.035,q.z);G.rotation.set(Math.sin(t*.62)*.0025,q.ry,Math.sin(t*.8)*.004-S.turn*q.v*.1);
   const near=d<(ctx.quality.name==='low'?130:260);S.near.visible=near;S.far.visible=!near;if(S.wheel){S.wheel.rotation.x-=q.v/1.6*dt;S.wheel.visible=d<500}
   S.f.u.uSpeed.value=q.v;S.f.u.uBend.value=Math.abs(q.v)>.8?Math.max(-.012,Math.min(.012,S.turn/q.v)):0;S.f.mesh.visible=Math.abs(q.v)>.25&&d<1200;
   const sn=Math.sin(q.ry),cs=Math.cos(q.ry),at=(x,z)=>[q.x+x*cs+z*sn,q.z-x*sn+z*cs];
   S.wk-=dt;if(S.wk<=0&&Math.abs(q.v)>.7&&d<170&&W?.wake){S.wk=1.3;const s=Math.min(1,.35+Math.abs(q.v)/8);for(const[x,z]of q.v>0?[[-3.6,-19],[3.6,-19],[0,31]]:[[0,-30],[0,31]]){const w=at(x,z);W.wake(w[0],w[1],s)}}
   this.gang(S,q,at,d);if(S.puffs.length)this.smoke(S,q,at,dt,d)}},
 /** gangway laid out while the ship lies at the stage */
 gang(S,q,at,d){const l=S.r.legs[q.leg],on=q.docked&&q.left>7&&d<400&&q.into>l.T+3;if(!on){S.plank.visible=false;S.g0=null;return}if(S.g0===q.leg)return;S.g0=q.leg;const w=this.ctx.world,a=at(l.side*S.r.edge,S.r.plank),ya=LEVEL+1.36;let b=null;
  for(let e=.6;e<7;e+=.3){const c=at(l.side*(S.r.edge+e),S.r.plank),y=w.ground(c[0],c[1]);if(y>LEVEL+.35){b=[...at(l.side*(S.r.edge+e+.7),S.r.plank),y+.06];break}}b??=[...at(l.side*(S.r.edge+3.1),S.r.plank),(this.stageY??LEVEL+.06)+.06];   // the stages are only drawn on the water for now
  
  const L=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-ya);S.plank.position.set((a[0]+b[0])/2,(ya+b[2])/2,(a[1]+b[1])/2);S.plank.lookAt(b[0],b[2],b[1]);S.plank.scale.set(1,1,L);S.plank.visible=true},
 smoke(S,q,at,dt,d){S.blow=Math.max(0,S.blow-dt);S.pt-=dt;const w=.6+this.ctx.kit.U.wind.value*1.6,white=S.blow>0;if(S.pt<=0&&d<900){S.pt=white?.09:q.docked?1.1:.42;const p=S.puffs.find(p=>p.userData.a>p.userData.l||p.userData.a===99);if(p){const c=white?at(0,.6):at(0,1.8);p.position.set(c[0],LEVEL+(white?9.7:11.1),c[1]);Object.assign(p.userData,{a:0,l:white?1.8:7,w:white});p.visible=true}}
  const day=.25+.75*(this.ctx.day??1);for(const p of S.puffs){const u=p.userData;if(!p.visible)continue;u.a+=dt;const k=u.a/u.l;if(k>=1){p.visible=false;u.a=99;continue}p.position.x+=dt*w;p.position.z-=dt*w*.35;p.position.y+=dt*(u.w?1.9:1.3)*(1-k*.6);p.scale.setScalar((u.w?.5:.9)+k*(u.w?2.2:4.2));p.material.opacity=(u.w?.75:.2)*(1-k)*Math.min(1,k*8);p.material.color.setScalar((u.w?1:.42)*day)}}};
