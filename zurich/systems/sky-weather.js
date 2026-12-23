// Sun, moon, stars, clouds, haze and weather. Sun times are those of Zurich in mid July (summer time) and early January.
import * as THREE from 'three';
import {A,patchChunks,cloudTexture,domeVert,domeFrag,starVert,starFrag,fallVert,fallFrag} from './sky-weather-shaders.js';
import {Post} from './sky-weather-post.js';
const RAD=Math.PI/180,LAT=47.37*RAD,ss=THREE.MathUtils.smoothstep,lerp=(a,b,t)=>a+(b-a)*t;
// sun height in degrees: zenith, horizon, glow round the sun, sunlight, pink band opposite, exposure (linear light)
const KEYS=[
[-18,[.0022,.0038,.0105],[.010,.012,.021],[0,0,0],[0,0,0],[0,0,0],1.35],
[-10,[.005,.010,.034],[.022,.029,.058],[.06,.034,.022],[0,0,0],[0,0,0],1.45],
[-6,[.013,.03,.09],[.06,.075,.135],[.42,.17,.07],[0,0,0],[.02,.008,.012],1.6],
[-3,[.03,.065,.175],[.15,.16,.25],[1.35,.5,.14],[0,0,0],[.12,.04,.055],1.55],
[0,[.045,.1,.26],[.28,.275,.36],[1.9,.72,.2],[1.2,.34,.08],[.24,.08,.085],1.6],
[4,[.052,.125,.33],[.37,.41,.5],[1.3,.68,.27],[4.3,2.45,1.12],[.1,.035,.025],1.45],
[10,[.052,.138,.38],[.40,.52,.68],[.85,.62,.38],[5.7,4.25,2.85],[0,0,0],1.22],
[25,[.047,.138,.40],[.37,.545,.78],[.42,.38,.31],[6.2,5.35,4.3],[0,0,0],1.06],
[66,[.04,.125,.38],[.33,.52,.78],[.25,.25,.23],[6.6,6.1,5.4],[0,0,0],1.02]];
const KIND={// cover of heaps, cirrus, closed deck, its light, its relief, sunlight, haze per metre, rain, snow, high fog, wind
 clear:  {cov:.29,cir:.45,over:0,  lum:1,  rough:.3, sun:1,  fog:.000034,rain:0,snow:0,hf:0,wind:.3},
 cloudy: {cov:.55,cir:.2, over:.8, lum:.95,rough:.75,sun:.22,fog:.00007, rain:0,snow:0,hf:0,wind:.5},
 highfog:{cov:.1, cir:.5, over:1,  lum:1.1,rough:.14,sun:0,  fog:.00035, rain:0,snow:0,hf:1,wind:.08},
 rain:   {cov:.3, cir:0,  over:1,  lum:.62,rough:.6, sun:0,  fog:.0006,  rain:1,snow:0,hf:0,wind:.75},
 snow:   {cov:.3, cir:0,  over:1,  lum:1.15,rough:.2, sun:0,  fog:.0022,  rain:0,snow:1,hf:0,wind:.35}};KIND.fog=KIND.highfog;
// the brightest stars seen from Zurich: right ascension h, declination deg, magnitude, colour (b blue, w white, y yellow, o orange)
const STARS='6.752 -16.7 -1.46b,14.261 19.2 -.05o,18.616 38.8 .03w,5.278 46 .08y,5.242 -8.2 .13b,7.655 5.2 .34w,5.919 7.4 .5o,19.846 8.9 .77w,4.599 16.5 .85o,16.49 -26.4 .96o,13.42 -11.2 .97b,7.755 28 1.14y,22.961 -29.6 1.16w,20.69 45.3 1.25w,10.139 12 1.35b,7.577 31.9 1.58w,5.419 6.3 1.64b,5.438 28.6 1.65b,5.604 -1.2 1.69b,5.679 -1.9 1.77b,5.533 -.3 2.23b,5.796 -9.7 2.09b,12.9 56 1.77w,11.062 61.8 1.79y,13.792 49.3 1.86b,13.399 54.9 2.27w,11.897 53.7 2.44w,11.031 56.4 2.37w,12.257 57 3.31w,2.53 89.3 1.98y,14.845 74.2 2.08o,15.345 71.8 3.05w,.153 59.1 2.27w,.675 56.5 2.23o,.945 60.7 2.47b,1.43 60.2 2.68w,1.907 63.7 3.38b,3.405 49.9 1.79y,3.136 41 2.12b,.14 29.1 2.06b,1.162 35.6 2.05o,2.065 42.3 2.17o,2.12 23.5 2o,3.791 24.1 2.87b,3.82 24.05 3.6b,3.75 24.1 3.7b,3.763 24.37 3.9b,3.772 23.95 4.1b,20.371 40.3 2.2w,20.77 34 2.46o,19.75 45.1 2.87b,19.512 28 3.08y,21.736 9.9 2.4o,23.079 15.2 2.49b,23.063 28.1 2.42o,.22 15.2 2.83b,11.818 14.6 2.14w,10.333 19.8 2.08y,9.46 -8.7 1.98o,15.578 26.7 2.23w,17.582 12.6 2.08w,16.005 -22.6 2.32b,17.56 -37.1 1.63b,18.403 -34.4 1.85b,18.921 -26.3 2.05b,5.992 44.9 1.9w,5.995 37.2 2.62w,6.378 -18 1.98b,7.14 -26.4 1.84w,6.977 -29 1.5b,6.629 16.4 1.93w,17.943 51.5 2.23o,12.694 -1.4 2.74w,13.036 11 2.83y,.726 -18 2.02y';
export default{id:'sky-weather',order:5,replaces:['base-sky'],kinds:[['clear','Clear'],['cloudy','Cloudy'],['highfog','High fog'],['rain','Rain'],['snow','Snow']],
 init(ctx){const{scene,renderer,quality}=ctx;patchChunks();const V=()=>({value:new THREE.Vector3()}),N=v=>({value:v});
  const sun=this.sun=ctx.sun=new THREE.DirectionalLight('#fff',3),s=sun.shadow;sun.castShadow=true;s.mapSize.setScalar(quality.shadow);s.camera.near=1;s.camera.far=1500;s.bias=-.00016;s.normalBias=.07;scene.add(sun,sun.target);{const c=s.camera;c.left=c.bottom=-140;c.right=c.top=140;c.updateProjectionMatrix()}
  this.hemi=ctx.hemi=new THREE.HemisphereLight('#bcd4ee','#6d675c',.1);scene.add(this.hemi);scene.fog=new THREE.FogExp2('#b9c9d8',.00004);ctx.sunDir??=new THREE.Vector3(0,1,0);
  const U=this.U={sun:V(),moon:V(),hor:V(),zen:V(),glow:V(),pink:V(),sunC:V(),cAmb:V(),grey:V(),hazeC:V(),ground:V(),layC:V(),drift:N(new THREE.Vector2(2600,900)),cov:N(0),cir:N(0),over:N(0),rough:N(0),env:N(0),night:N(0),disc:N(1),above:N(0),time:N(0),noise:N(cloudTexture())};
  this.dome=new THREE.Mesh(new THREE.SphereGeometry(1,40,24),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:U,defines:{STEPS:this.steps(ctx)},vertexShader:domeVert,fragmentShader:domeFrag}));this.dome.frustumCulled=false;this.dome.renderOrder=1000;scene.add(this.dome); // drawn last: hidden sky costs nothing
  this.pm=new THREE.PMREMGenerator(renderer);this.es=new THREE.Scene();this.es.add(new THREE.Mesh(this.dome.geometry,this.dome.material));this.wait=0;this.R=renderer.render;
  {const L=STARS.split(',').map(q=>{const m=q.match(/^(\S+) (\S+) (\S+?)([bwyo])$/);return[+m[1],+m[2],+m[3],m[4]]}),r=ctx.kit.rng(47);for(let i=0;i<900;i++)L.push([r()*24,Math.asin(r()*2-1)/RAD,3.3+2*Math.sqrt(r()),'bwwy'[r()*4|0]]);const P=[],M=[],T=[],col={b:[.72,.83,1.15],w:[1,1,1],y:[1.1,1,.78],o:[1.25,.82,.52]};for(const[a,d,m,c]of L){const x=a*15*RAD,y=d*RAD;P.push(Math.cos(y)*Math.cos(x),Math.cos(y)*Math.sin(x),Math.sin(y));M.push(m);T.push(...col[c])}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('mag',new THREE.Float32BufferAttribute(M,1));g.setAttribute('tint',new THREE.Float32BufferAttribute(T,3));this.stars=new THREE.Points(g,new THREE.ShaderMaterial({uniforms:{px:N(1),gain:N(1)},vertexShader:starVert,fragmentShader:starFrag,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));this.stars.frustumCulled=false;this.stars.renderOrder=-9;this.stars.matrixAutoUpdate=false;scene.add(this.stars)}
  const fall=(n,flake,box,size,len)=>{const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));g.setIndex([0,1,2,0,2,3]);const r=ctx.kit.rng(flake?5:9),S=new Float32Array(n*4).map(()=>r());g.setAttribute('seed',new THREE.InstancedBufferAttribute(S,4));g.instanceCount=n;const m=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:{box:N(new THREE.Vector3(...box)),vel:V(),cv:V(),off:V(),t:N(0),amt:N(0),size:N(size),len:N(len),flake:N(flake),col:V(),op:N(flake?.95:.34)},vertexShader:fallVert,fragmentShader:fallFrag,transparent:true,depthWrite:false,side:THREE.DoubleSide}));m.frustumCulled=false;m.renderOrder=50;m.visible=false;m.userData.n=n;scene.add(m);return m};
  this.rain=fall(9000,0,[34,22,34],.0045,.02);this.flakes=fall(11000,1,[30,20,30],.026,0);
  this.prev=new THREE.Vector3();this.cv=new THREE.Vector3();this.a=new THREE.Vector3();this.b=new THREE.Vector3();this.c=new THREE.Vector3();this.dir=new THREE.Vector3();
  const q=()=>{const n=ctx.quality.shadow;if(s.mapSize.x!==n){s.mapSize.setScalar(n);s.map?.dispose();s.map=null}const d=this.dome.material,k=this.steps(ctx);if(d.defines.STEPS!==k){d.defines.STEPS=k;d.needsUpdate=true}
   if(ctx.quality.name==='high'){if(!ctx.render){this.post??=new Post(ctx);ctx.render=this.draw=()=>this.post.render()}}else if(this.draw&&ctx.render===this.draw){delete ctx.render;this.post.dispose();this.post=this.draw=null}};q();ctx.on('quality',q)},
 steps(ctx){return{low:14,medium:28,high:34}[ctx.quality.name]||24},
 /** direction in the sky from hour angle and declination: x east, y up, z south */
 at(H,dec,o){const c=Math.cos(dec),s=Math.sin(dec);return o.set(-c*Math.sin(H),Math.sin(LAT)*s+Math.cos(LAT)*c*Math.cos(H),-Math.cos(LAT)*s+Math.sin(LAT)*c*Math.cos(H))},
 update(dt,ctx){const U=this.U,W=ctx.weather,K=ctx.kit.U,su=ctx.time.season==='summer',cam=ctx.camera.position,map=ctx.mode==='map';
  // weather drifts from one kind to the next
  const to=KIND[W.kind]||KIND.clear,first=!this.s,S=this.s??={...to},snap=first||ctx.cfg.shot,f=snap?1:1-Math.exp(-dt/2.2);for(const k in to)S[k]+=(to[k]-S[k])*f;
  if(!snap){W.rain=S.rain<.01?0:S.rain;W.snow=S.snow<.01?0:S.snow}else{W.rain=to.rain;W.snow=to.snow}W.fog=S.hf;
  const ease=(u,v,up,dn)=>u.value=snap?v:u.value+(v-u.value)*(1-Math.exp(-dt/(v>u.value?up:dn)));ease(K.wet,Math.max(S.rain,S.snow*.35),7,50);ease(K.snow,S.snow*.92,22,40);K.wind.value=S.wind*(1+.35*Math.sin(ctx.time.elapsed*.31)*Math.sin(ctx.time.elapsed*.83));
  // where the sun stands: highest at 13:30 in July (summer time), 12:31 in January
  const dec=(su?21.6:-22.6)*RAD,H=(ctx.time.hour-(su?13.53:12.52))*15*RAD,d=this.at(H,dec,ctx.sunDir),alt=Math.asin(d.y)/RAD;const day=ctx.day=ss(alt,-5,9);K.night.value=1-ss(alt,-5,2.5);
  this.at(H+Math.PI*.88,-dec*.85,U.moon.value);const lst=(su?7.6:19.05)*15*RAD+H,cl=Math.cos(lst),sl=Math.sin(lst),cp=Math.cos(LAT),sp=Math.sin(LAT);this.stars.matrixWorld.set(-sl,cl,0,0,cp*cl,cp*sl,sp,0,sp*cl,sp*sl,-cp,0,0,0,0,1);this.stars.matrixWorldAutoUpdate=false;
  let i=0;while(i<KEYS.length-2&&alt>KEYS[i+1][0])i++;const k0=KEYS[i],k1=KEYS[i+1],t=THREE.MathUtils.clamp((alt-k0[0])/(k1[0]-k0[0]),0,1),mix=(n,o)=>o.value.set(...k0[n].map((v,j)=>lerp(v,k1[n][j],t)));
  mix(1,U.zen);mix(2,U.hor);mix(3,U.glow);mix(4,U.sunC);mix(5,U.pink);let ex=lerp(k0[6],k1[6],t);const sc=U.sunC.value,zen=U.zen.value,hor=U.hor.value,glow=U.glow.value;
  // above the high fog the sky is clear; on the map it is lifted away
  const lay=map?0:S.hf,above=S.hf*(map?1:ss(cam.y,300,345)),over=lerp(S.over,0,above)*(map?.3:1),sunK=lerp(S.sun,1,above),fogK=lerp(S.fog,KIND.clear.fog,above);
  const lum=.2126*hor.x+.7152*hor.y+.0722*hor.z,Ls=(sc.x*.25+sc.y*.65+sc.z*.1)*Math.max(d.y,.03),g=(lum*.55+Ls*.1+.012*K.night.value)*S.lum,nt=K.night.value;U.grey.value.set(g*lerp(.94,1.12,nt),g*lerp(1,.94,nt),g*lerp(1.09,.86,nt));
  const gr=U.grey.value;U.layC.value.set(gr.x,gr.y,gr.z).lerp(this.a.set(hor.x*.6+sc.x*.17,hor.y*.6+sc.y*.17,hor.z*.6+sc.z*.17),above);
  glow.multiplyScalar((1-over*.94)*sunK);U.pink.value.multiplyScalar(1-over);U.hazeC.value.copy(hor).multiplyScalar(.92).lerp(gr,over*.97);U.cAmb.value.copy(zen).lerp(hor,.62).multiplyScalar(1.05);if(over>0)hor.lerp(gr,over*.9);
  U.sun.value.copy(d);U.cov.value=S.cov;U.cir.value=S.cir;U.over.value=over;U.rough.value=S.rough;U.night.value=nt*(1-over);U.above.value=above;U.disc.value=ss(alt,-1.2,.3)*(1-ss(over,.3,.9));U.drift.value.x+=dt*(4+18*S.wind);U.drift.value.y+=dt*(1+5*S.wind);U.ground.value.copy(zen).lerp(hor,.5).multiplyScalar(.2).addScaledVector(sc,Math.max(d.y,0)*.05*sunK);if(over>.5)U.ground.value.copy(gr).multiplyScalar(.25);if(K.snow.value>.1)U.ground.value.lerp(gr,K.snow.value*.6);
  // the sun by day, the moon by night
  const moon=alt<-4.5,L=moon?U.moon.value:d,sun=this.sun;if(moon){const m=.22*ss(-alt,4.5,9)*ss(L.y,.02,.2)*(1-over);sun.color.setRGB(.62,.76,1);sun.intensity=m}else{const m=Math.max(sc.x,.001);sun.color.setRGB(1,sc.y/m,sc.z/m);sun.intensity=sc.x*1.4*sunK*ss(alt,-.8,1)}
  sun.shadow.autoUpdate=sun.intensity>.01;this.frame(sun,L,ctx);
  this.hemi.color.setRGB(lerp(.55,.95,over),lerp(.62,.8,over),lerp(.85,.7,over));this.hemi.groundColor.setRGB(1,.74,.46);this.hemi.intensity=.06+.34*nt; // street light bouncing between the houses at night
  ctx.renderer.toneMappingExposure=ex*(1+.32*over*(1-nt));
  const put=(o,v)=>{o.x=v.x;o.y=v.y;o.z=v.z};put(A.fogC,U.hazeC.value);put(A.fogSunC,glow);put(A.fogSunD,d);put(A.fogLayC,U.layC.value);A.fogLay.z=lay*.011;A.fogLay.w=su?0:.85;
  const fg=ctx.scene.fog;fg.density=fogK;fg.color.setRGB(A.fogC.x,A.fogC.y,A.fogC.z);this.dome.position.copy(cam);
  const sm=this.stars.material.uniforms;sm.gain.value=ss(-alt,5,12)*(1-over)*1.1;sm.px.value=ctx.renderer.getPixelRatio();this.stars.visible=sm.gain.value>.01;
  // falling rain and snow
  if(dt>0){this.c.copy(cam).sub(this.prev).divideScalar(Math.max(dt,1/120));if(this.c.length()>25)this.c.set(0,0,0);this.cv.lerp(this.c,Math.min(1,dt*8));this.prev.copy(cam)}
  for(const[m,a,vx,vy]of[[this.rain,S.rain,1.6,-8.5],[this.flakes,S.snow,.7,-1.15]]){const u=m.material.uniforms;m.visible=a>.02&&!map&&above<.9;if(!m.visible)continue;u.vel.value.set(vx*(.4+S.wind),vy,vx*.4);u.off.value.addScaledVector(u.vel.value,dt);u.cv.value.copy(this.cv);u.t.value=ctx.time.elapsed;u.amt.value=a;m.geometry.instanceCount=Math.round(m.userData.n*(ctx.quality.life||.7));
   const e=m===this.rain?1.15:1.55;u.col.value.set(gr.x*e+.05*nt,gr.y*e+.045*nt,gr.z*e+.04*nt)}
  // light from the whole sky and reflections, refreshed when they have changed
  this.wait-=dt;const key=[Math.round(alt*1.4),su,Math.round(over*12),Math.round(S.lum*20),Math.round(S.cov*10),Math.round(K.snow.value*5),Math.round(above*6),ctx.quality.name].join();if(key!==this.key&&(this.wait<=0||snap)&&ctx.renderer.render===this.R){this.key=key;this.wait=.8;U.env.value=1;const old=this.rt;this.rt=this.pm.fromScene(this.es,.015);U.env.value=0;old?.dispose();ctx.scene.environment=this.rt.texture;ctx.scene.environmentIntensity=.72}},
 /** the shadow box lies ahead of the rider and moves in whole texels, so edges don't crawl */
 frame(sun,L,ctx){const cam=ctx.camera,{a,b,c,dir}=this;cam.getWorldDirection(dir);dir.y=0;dir.normalize();const p=c.copy(cam.position).addScaledVector(dir,85);a.set(0,1,0).cross(L).normalize();b.copy(L).cross(a);const q=280/ctx.quality.shadow*4,x=Math.round(p.dot(a)/q)*q,y=Math.round(p.dot(b)/q)*q,z=p.dot(L);p.set(0,0,0).addScaledVector(a,x).addScaledVector(b,y).addScaledVector(L,z);sun.target.position.copy(p);sun.position.copy(p).addScaledVector(L,750)}};
