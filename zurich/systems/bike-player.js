// The player's own bike "Limmi" and its rider. 'bars': hands on the handlebar, display, bell, basket; 'behind': the whole rider.
// Reads ctx.player only; other modules may use ctx.sys['bike-player'].lamp (Object3D: head lamp, shining towards its -z) and .rig (the bike).
import * as THREE from 'three';
import * as P from '../models/bike-player-parts.js';
import {hand,body,LEN} from './bike-player-rider.js';
const {sin,cos,min,max,abs,PI,hypot}=Math,V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),clamp=(v,a,b)=>max(a,min(b,v)),ease=(k,dt)=>1-Math.exp(-k*dt),num=v=>Number.isFinite(v)?v:0;
const EYE=V(0,1.50,.37);          // where the rider's eye sits over the bike in the bars view: a little closer than life so that the bars stay in the picture
const X=V(1,0,0),Y=V(0,1,0),NAME='Limmi';
export default{id:'bike-player',order:60,
 init(ctx){this.ctx=ctx;const kit=this.kit=ctx.kit,U=this.U={probe:{value:V()}};
  // Shadows are 14 cm coarse: the whole bike takes the light of one point above the rider, so it goes softly in and out of the shade
  const own=m=>{m.onBeforeCompile=s=>{s.uniforms.uProbe=U.probe;s.uniforms.uNight=kit.U.night;s.vertexShader='uniform vec3 uProbe;varying vec3 vOp;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvOp=position;').replace('#include <shadowmap_vertex>',`#include <shadowmap_vertex>
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
 for(int i=0;i<NUM_DIR_LIGHT_SHADOWS;i++)vDirectionalShadowCoord[i]=directionalShadowMatrix[i]*vec4(uProbe,1.);
#endif`);s.fragmentShader='uniform float uNight;varying vec3 vOp;\n'+kit.GLSL_NOISE+'\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+(m.userData.tex||'')).replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+(m.userData.plain?'':'{float g=dot(diffuseColor.rgb,vec3(.3,.6,.1));totalEmissiveRadiance+=(mix(vec3(g),diffuseColor.rgb,.7)*vec3(.075,.08,.095)+.0025)*uNight;}'))} /* a little stray lamplight */;m.customProgramCacheKey=()=>'bp'+(m.userData.tex||'')+!!m.userData.plain;return m};this.own=own;
  const M=(o,tex)=>{const m=new THREE.MeshPhysicalMaterial({vertexColors:true,...o});m.userData.tex=tex;return own(m)};
  this.M={paint:M({roughness:.38,clearcoat:.8,clearcoatRoughness:.08}),metal:M({roughness:.3,metalness:.9}),gold:M({roughness:.2,metalness:1}),matte:M({roughness:.72}),
   skin:M({roughness:.55,sheen:.35,sheenRoughness:.5,sheenColor:new THREE.Color('#ff9a78')},'diffuseColor.rgb*=.93+.10*n3(vOp*55.)+.05*n3(vOp*420.);diffuseColor.r*=1.+.05*n3(vOp*32.);'),
   cloth:M({roughness:.93,sheen:.25,sheenRoughness:.7},'diffuseColor.rgb*=.86+.16*n3(vOp*28.)+.07*n3(vOp*600.);'),
   knit:M({roughness:1,sheen:.5,sheenRoughness:.8},'{vec2 q=vOp.xy*0.+vec2(atan(vOp.x,vOp.y)*0.+vOp.x,vOp.z+vOp.y*.6)*420.;float w=abs(sin(q.x+.6*sin(q.y)))*.6+abs(sin(q.y))*.4;float far=clamp(1.-length(vViewPosition)/2.5,0.,1.);diffuseColor.rgb*=mix(1.,.62+.6*w,far);}'),
   glow:kit.MAT.glow,light:kit.MAT.light};
  this.ghost=new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false});
  // metal, gold and matte parts of one piece are drawn together: the attribute rm brings their roughness and metalness
  const hard=this.M.hard=new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:1,metalness:1});own(hard);{const f=hard.onBeforeCompile;hard.onBeforeCompile=s=>{f(s);s.vertexShader='attribute vec2 rm;varying vec2 vRm;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvRm=rm;');s.fragmentShader='varying vec2 vRm;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>','float roughnessFactor=vRm.x;').replace('#include <metalnessmap_fragment>','float metalnessFactor=vRm.y;')};hard.customProgramCacheKey=()=>'bp-hard'}
  const join=g=>{const K=['metal','gold','matte'].filter(k=>g[k]);if(K.length<2)return g;const L=K.map(k=>g[k].index?g[k].toNonIndexed():g[k]),n=L.reduce((s,e)=>s+e.attributes.position.count,0),o=new THREE.BufferGeometry();
   for(const a of['position','normal','color']){const A=new Float32Array(n*3);let i=0;for(const e of L){const q=e.attributes[a];for(let v=0;v<q.count;v++){A[i++]=q.getX(v);A[i++]=q.getY(v);A[i++]=q.getZ(v)}}o.setAttribute(a,new THREE.BufferAttribute(A,3))}
   const R=new Float32Array(n*2);let i=0;L.forEach((e,k)=>{const m=this.M[K[k]];for(let v=0;v<e.attributes.position.count;v++){R[i++]=m.roughness;R[i++]=m.metalness}});o.setAttribute('rm',new THREE.BufferAttribute(R,2));const r={...g,hard:o};for(const k of K)delete r[k];return r};
  const pack=this.pack=b=>{const G=new THREE.Group(),g=join(b.geometries());for(const k in g){const m=new THREE.Mesh(g[k],this.M[k]||this.M.matte);m.castShadow=k!=='light'&&k!=='glow';m.receiveShadow=true;m.frustumCulled=false;G.add(m)}for(const e of b.extra)if(e.type==='text'){const t=kit.textMesh(e.str,e);own(t.material);t.receiveShadow=true;e.m.decompose(t.position,t.quaternion,t.scale);G.add(t)}return ctx.batches?.oneShadow(G)||G};
  const make=fn=>{const b=new kit.Builder();fn(b);return pack(b)},grp=(p,...c)=>{const g=new THREE.Group();g.add(...c);p.add(g);return g};
  const rig=this.rig=new THREE.Group();rig.rotation.order='YXZ';rig.name='player-bike';ctx.scene.add(rig);
  rig.add(make(b=>{P.frame(kit,b,true);const f={size:.085,color:'#fff',font:'"Avenir Next","Helvetica Neue",Arial,sans-serif',weight:800};b.at(.0402,.605,.50,PI/2,()=>b.text(NAME,0,0,0,f));b.at(-.0402,.605,.50,-PI/2,()=>b.text(NAME,0,0,0,f));
   for(const s of[-1,1])b.at(s*.0345,.545,-.215,s*PI/2,()=>b.at(0,0,0,0,()=>b.text(NAME,0,0,0,{...f,size:.042,color:P.BLUE}),1,0,s*.98))}));
  this.rear=grp(rig,make(b=>P.wheel(kit,b,true,.042)));this.rear.position.set(0,P.R,.55);
  this.crank=grp(rig,make(b=>{P.crank(kit,b,1,true);b.at(0,0,0,0,()=>P.crank(kit,b,-1,true),1,PI)}));this.crank.position.set(...P.BB);
  this.pedals=[-1,1].map(s=>{const g=make(b=>P.pedal(kit,b,s,true));rig.add(g);return g});
  const tilt=grp(rig,new THREE.Group());tilt.position.set(...P.PIV);tilt.rotation.x=P.TILT;const st=this.steer=grp(tilt,make(b=>{P.front(kit,b,true);this.bars(b)}));
  this.fw=grp(st,make(b=>P.wheel(kit,b,true,.032)));this.fw.position.z=-.05;
  const top=this.top=grp(st,new THREE.Group());top.position.y=P.BAR;top.rotation.x=-P.TILT;
  this.lamp=new THREE.Object3D();this.lamp.position.set(0,P.BK.bot-.02,P.BK.z-.18);top.add(this.lamp);
  this.levers=[-1,1].map(s=>{const G=P.GRIP,h=grp(top,new THREE.Group());h.position.set(s*G.x,G.y,G.z);h.rotation.y=s*G.ry;const l=make(b=>b.at(0,0,0,0,()=>{P.loft(kit,b,[[0,0,0,.007,.006],[.018,-.002,-.020,.0045,.007],[.060,-.005,-.030,.004,.0075],[.115,-.008,-.029,.0045,.0075],[.150,-.008,-.022,.006,.007]],'#d2d6d9','metal',12,{sub:5,up:[0,0,1]})},[s,1,1]));l.position.set(s*-.088,-.004,-.034);h.add(l);this['anchor'+s]=h;return l});
  this.bellArm=make(b=>b.box(0,-.006,.016,.005,.003,.030,'#8a6420','gold').sphere(0,-.005,.034,.0048,'#d9a63c','gold',12));this.bellArm.position.set(-.150,.062,-.004);top.add(this.bellArm);
  this.screen(top);this.hands={};this.bodies={};this.rider=grp(rig,new THREE.Group());this._ring=9;this._foot=0;this._nh=0;this._fp=null;ctx.on('bell',()=>this._ring=0);this.dress(ctx.time.season==='winter')},
 /** what sits on the handlebar and in the basket, in the level frame of the bar clamp */
 bars(b){const kit=this.kit,G=P.GRIP;b.at(0,P.BAR,0,0,()=>{
  for(const s of[-1,1])b.at(s*G.x,G.y,G.z,s*G.ry,()=>b.at(0,0,0,0,()=>{ // grip along x
    const S=[];for(let i=0;i<=26;i++)S.push([-.062+i*.0052,0,0,.0162,.0162]);P.loft(kit,b,S,'#24282c','matte',18,{up:[0,0,1],rib:.045});P.loft(kit,b,[[.074,0,0,.0185,.0185],[.080,0,0,.0185,.0185]],P.BLUE,'paint',18,{up:[0,0,1]});
    P.loft(kit,b,[[-.094,0,0,.0185,.0185],[-.080,0,0,.0185,.0185]],'#23282d','metal',18,{up:[0,0,1]});P.loft(kit,b,[[-.088,-.001,-.008,.010,.009],[-.088,-.004,-.036,.0085,.008]],'#23282d','metal',12);
    if(s>0)P.loft(kit,b,Array.from({length:9},(_,i)=>[-.075+i*.0014,0,0,.0205,.0205]),'#3a4147','matte',20,{up:[0,0,1],rib:.03})},[s,1,1]));
  for(const s of[-1,1]){b.tube([[s*.188,.040,-.006],[s*.160,.036,-.075],[s*.105,.020,-.128],[s*.045,-.02,-.120],[s*.014,-.10,-.060],[s*.012,-.2,.045]],.0026,'#15181a','matte',8,true)}
  b.tube([[.192,.034,.012],[.165,.022,-.045],[.11,.0,-.092],[.05,-.04,-.085],[.02,-.12,-.03]],.0026,P.BLUE,'matte',8,true);b.tube([[0,.02,-.05],[-.012,-.02,-.10],[-.016,-.07,-.12],[-.01,-.095,-.17]],.002,'#15181a','matte',6,true);
  const K=P.BK;b.at(0,K.bot+.035,K.z-(K.d0+(K.d1-K.d0)*.16)-.012,0,()=>b.at(0,.08,-.0062,PI,()=>b.text(NAME,0,0,0,{size:.07,color:'#fff',font:'"Avenir Next","Helvetica Neue",Arial,sans-serif',weight:800})),1,-.185);
  // brass bell
  b.at(-.150,.040,-.004,0,()=>b.cyl(0,-.018,0,.008,.007,.022,'#8a6420','gold',14).lathe(0,.002,0,[[.027,0],[.0285,.002],[.0275,.008],[.0235,.0165],[.015,.0225],[.006,.0248],[0,.0252]],'#e0ae45','gold',36).lathe(0,.001,0,[[0,0],[.026,.0]],'#4b3512','gold',24).sphere(0,.0275,0,.0045,'#b98527','gold',12),1,0,.12);
  // display housing on the stem
  b.at(0,.020,-.012,0,()=>{P.loft(kit,b,[[-.05,0,0,.030,.008],[-.044,0,0,.041,.0105],[.044,0,0,.041,.0105],[.05,0,0,.030,.008]],'#14171a','matte',28,{up:[0,0,1]});b.box(0,-.028,0,.03,.025,.03,'#14171a','matte')},1,.62);
  // shopping: paper bag with a loaf, leeks, a folded town map
  const y=P.BK.bot+.004,z=P.BK.z;b.at(-.065,y,z+.01,.16,()=>{b.prism([[-.085,-.055],[.085,-.055],[.085,.055],[-.085,.055]],0,.262,'#b98d5c','cloth');b.box(0,.2625,0,.155,.002,.095,'#5e4429','cloth');P.loft(kit,b,[[-.03,.12,0,.030,.028],[-.036,.26,.004,.034,.031],[-.05,.35,.01,.030,.027],[-.058,.385,.013,.018,.017]],'#b5702f','cloth',18,{sub:4});for(let i=0;i<4;i++)b.at(-.037-.006*i,.275+i*.028,-.022+i*.004,.0,()=>b.sphere(0,0,0,.012,'#e2b36f','cloth',10),[1.5,.4,.9],0,.5);
    for(const[k,X2]of[[0,.03],[1,.05]]){P.loft(kit,b,[[X2,.10,.01,.010,.010],[X2+.004,.27,.012,.0095,.0095],[X2+.010,.33,.012,.012,.008]],'#dfe8c4','matte',12);for(const q of[-1,0,1])P.loft(kit,b,[[X2+.010,.32,.012,.011,.004],[X2+.012+q*.014,.38,.012+k*.01,.012,.003],[X2+.014+q*.034,.43-abs(q)*.02,.014+k*.02,.006,.002]],q?'#3f7a35':'#58923f','matte',8,{sub:4})}},1,0,.04);
  b.at(.105,y+.01,z+.0,-.12,()=>{b.box(0,0,0,.085,.215,.016,'#f4f3ee','cloth').box(0,.006,.0095,.079,.13,.002,'#cfe3ef','cloth').box(0,.15,.0095,.079,.05,.002,P.BLUE,'cloth')},1,-.16,-.08)},1,-P.TILT)},
 screen(top){const c=document.createElement('canvas');c.width=384;c.height=256;this.cv=c.getContext('2d');const t=this.tex=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
  const m=this.scr=new THREE.MeshStandardMaterial({color:'#222',map:t,emissive:'#fff',emissiveMap:t,emissiveIntensity:.9,roughness:.4});m.userData.plain=1;this.own(m);const q=new THREE.Mesh(new THREE.PlaneGeometry(.092,.0613),m);q.receiveShadow=true;const g=new THREE.Group();g.position.set(0,.020,-.012);g.rotation.x=.62;q.position.y=.0112;q.rotation.x=-PI/2;g.add(q);top.add(g);this._scr=''},
 draw(p){const{ctx,cv:g}=this,h=ctx.time.hour,v=Math.round(abs(num(p.v))*3.6),H=Math.floor(h)%24,mi=Math.floor(h%1*60),help=p.pedalling>.1?p.pitch>.03?3:p.sprint?2:1:0,k=[v,H,mi,help,ctx.time.season].join();if(k===this._scr)return;this._scr=k;
  g.fillStyle='#07131f';g.fillRect(0,0,384,256);g.fillStyle='#fff';g.textBaseline='alphabetic';g.textAlign='right';g.font='700 190px "Helvetica Neue",Arial,sans-serif';g.fillText(v,250,186);g.textAlign='left';g.font='600 48px "Helvetica Neue",Arial,sans-serif';g.fillStyle='#9fc3ea';g.fillText('km/h',260,186);
  g.font='600 46px "Helvetica Neue",Arial,sans-serif';g.fillStyle='#fff';g.fillText(`${H}:${String(mi).padStart(2,'0')}`,258,64);g.fillStyle='#2f8be0';g.fillRect(0,212,384,44);g.fillStyle='#fff';g.font='800 32px "Helvetica Neue",Arial,sans-serif';g.fillText(NAME,18,245);for(let i=0;i<3;i++){g.globalAlpha=i<help?1:.3;g.fillRect(256+i*38,224,30,20)}g.globalAlpha=1;this.tex.needsUpdate=true},
 /** summer or winter clothes; both are kept once made */
 dress(w){const k=w?'w':'s';if(this.B===this.bodies[k]&&this.B)return;if(this.B)this.B.all.visible=false;let B=this.bodies[k];
  if(!B){B=this.bodies[k]={all:new THREE.Group()};this.rider.add(B.all);const q=body(this.kit,w,this.pack),two=o=>[o,o.clone()];B.torso=q.torso;B.head=q.head;B.fore=q.fore;for(const n of['upper','thigh','shin','shoe'])B[n]=two(q[n]);
   B.hand=[-1,1].map(s=>{const g=new THREE.Group();for(const o of[false,true]){const b=new this.kit.Builder();b.at(0,0,0,0,()=>hand(this.kit,b,w,o),[s,1,1]);g.add(this.pack(b))}return g});
   for(const n in B)if(n!=='all')for(const o of[B[n]].flat()){B.all.add(o)}
   B.hide=[B.torso,B.head].flatMap(o=>{const r=[];o.traverse(m=>m.isMesh&&r.push([m,m.material]));return r})}
  B.all.visible=true;this.B=B;this._fp=null},
 /** put a limb part at a with its length along a→b; side = roughly where its x axis points */
 aim(o,a,b,side){const y=this._y??=V(),x=this._x??=V(),z=this._z??=V(),m=this._m??=new THREE.Matrix4();y.copy(b).sub(a).normalize();x.copy(side).addScaledVector(y,-side.dot(y)).normalize();z.crossVectors(x,y);m.makeBasis(x,y,z);o.quaternion.setFromRotationMatrix(m);o.position.copy(a)},
 joint(a,b,l1,l2,pole,out){const d=out.copy(b).sub(a),L=clamp(d.length(),.05,l1+l2-.002);d.normalize();const k=clamp((l1*l1+L*L-l2*l2)/(2*L),-l1,l1),h=Math.sqrt(max(0,l1*l1-k*k)),q=(this._q??=V()).copy(pole).addScaledVector(d,-pole.dot(d)).normalize();return out.multiplyScalar(k).add(a).addScaledVector(q,h)},
 update(dt,ctx){const p=ctx.player;if(!p?.pos)return;const rig=this.rig,cam=ctx.camera.position,v=num(p.v),t=ctx.time.elapsed;
  this.dress(ctx.time.season==='winter');const fp=p.view==='bars'&&!ctx.cfg.cam&&!ctx.cameraOwner&&hypot(cam.x-p.pos.x,cam.y-p.pos.y-1.62,cam.z-p.pos.z)<1.2;
  if(fp!==this._fp){this._fp=fp;for(const[m,mat]of this.B.hide)m.material=fp?this.ghost:mat}
  const lean=num(p.lean),wh=num(p.wheelie),sp=num(p.stoppie),stand=num(p.stand),cr=num(p.crank),nh=num(p.nohands),dist=num(p.dist),rum=num(p.rumble),go=min(1,abs(v)/3),still=abs(v)<.25&&!p.pedalling&&!p.air;this._foot+=((still?1:0)-this._foot)*ease(6,dt);const foot=this._foot;
  const rock=sin(cr)*stand*.10*(p.pedalling?1:0),jit=sin(dist*37)*.0025*rum;
  // where the bike is
  if(fp){const L=p.pos.y+1.62+wh*.16+sp*.2;rig.rotation.set(num(p.pitch)*.80+wh*.78-sp*.68,p.yaw,lean*.78+rock*.5);const o=(this._o??=V()).copy(EYE);o.y+=clamp((cam.y-L)*.55,-.07,.07)-jit;o.z+=num(p.pedalling)*sin(cr*2)*.003;o.applyEuler(rig.rotation);rig.position.copy(cam).sub(o)}
  else{rig.rotation.set(num(p.pitch)+wh-sp,p.yaw,lean+rock+foot*.055);const s=wh>=sp?.55:-.55,a=V(0,P.R,s).applyEuler(new THREE.Euler(num(p.pitch),p.yaw,0,'YXZ')),b=V(0,P.R,s).applyEuler(new THREE.Euler(rig.rotation.x,p.yaw,0,'YXZ'));/* a trick turns about the axle, a lean about the tyre */rig.position.copy(p.pos).add(a).sub(b);rig.position.y+=jit*2}
  U:{const S=ctx.sunDir;this.U.probe.value.copy(p.pos);this.U.probe.value.y+=1.2;if(S)this.U.probe.value.addScaledVector(S,1.6)}
  // moving parts of the bike
  this.rear.rotation.x=-dist/P.R%(PI*2);this.fw.rotation.x=-(dist+(wh>.05?t*3:0))/P.R%(PI*2);this.crank.rotation.x=-cr%(PI*2);
  const wobble=sin(t*2.1)*.02*nh,ang=clamp(num(p.steer)*.5,-.55,.55)+(foot*-.10)+wobble+rock*-.3;this._st=(this._st||0)+(ang-(this._st||0))*ease(16,dt);this.steer.rotation.y=this._st;
  this._br=(this._br||0)+((p.braking?1:0)-(this._br||0))*ease(14,dt);[-1,1].forEach((s,i)=>this.levers[i].rotation.y=-s*this._br*.13);
  this._ring+=dt;const rg=this._ring;this.bellArm.rotation.y=rg<.5?sin(min(rg,.25)*25)*.8*Math.exp(-rg*5)+.9:.9;
  this.draw(p);this.scr.emissiveIntensity=.95-.45*this.kit.U.night.value;
  // the body, in the frame of the bike
  const B=this.B,T=this._T??={hip:V(),sh:V(),w:V(),e:V(),a:V(),k:V(),q:new THREE.Quaternion(),q2:new THREE.Quaternion(),m:new THREE.Matrix4(),pl:V(),sd:V(),z:V(1,1,1),e3:new THREE.Euler()};
  const back=clamp(num(p._back)*PI+num(p.look?.x)*.35,-1.25,1.25),row=p.pedalling?go:0,bend=.25+stand*.42+(p.sprint?.10:0)*row-nh*.17-wh*.45+sp*.15,hx=sin(cr)*.012*row+rock*-.35,hy=1.0+stand*.13+sin(cr*2)*.012*stand*row,hz=.265-stand*.20+wh*.12+sp*.10;
  T.hip.set(hx-.05*foot,hy-.115*foot,hz-.19*foot)/* at a stop: off the saddle, one foot down */;B.torso.position.copy(T.hip);B.torso.rotation.set(-bend,back*.32,-lean*.25-rock*.8+sin(cr)*.025*row,'YXZ');
  T.q2.setFromEuler(B.torso.rotation);T.a.set(0,.515,-.008).applyQuaternion(T.q2).add(T.hip);B.head.position.copy(T.a);B.head.rotation.set(-.02-num(p.pitch)*.3+wh*-.3,back,-lean*.55-rock,'YXZ');
  rig.updateMatrix();this.steer.parent.updateMatrix();this.steer.updateMatrix();this.top.updateMatrix();const inv=T.m;this._nh=nh;
  [-1,1].forEach((s,i)=>{ // arms
   const H=B.hand[i],A=this['anchor'+s];A.updateMatrix();inv.copy(this.steer.parent.matrix).multiply(this.steer.matrix).multiply(this.top.matrix).multiply(A.matrix).decompose(H.position,H.quaternion,T.z);T.pl.set(0,0,0);
   const f=nh*nh*(3-2*nh);if(f>.001){const sw=sin(t*1.9+s)*.02;if(fp)T.pl.set(s*(.36+sw),1.27+sw,-.30);else T.pl.set(s*.66,1.36+sw*2-lean*s*.3,.06);T.q.setFromEuler(T.e3.set(fp?.45:.25,s*(fp?-.25:-1.05),s*(fp?-.25:-.12),'YXZ'));H.position.lerp(T.pl,f);H.quaternion.slerp(T.q,f)}
   H.children[0].visible=nh<.3;H.children[1].visible=nh>=.3;
   T.w.set(0,.0125,.103).applyQuaternion(H.quaternion).add(H.position);const free=nh>.3;
   if(fp)T.sh.set(s*.20,1.22,.42);else T.sh.set(s*.172,.405,0).applyQuaternion(T.q2).add(T.hip);
   const ua=fp?.36:LEN.ua,fa=LEN.fa;T.pl.set(s*(free?.25:.55),-1,.35);this.joint(T.sh,T.w,ua,fa,T.pl,T.e);T.sd.set(1,0,0).applyQuaternion(H.quaternion);
   this.aim(B.fore[i],T.e,T.w,T.sd);this.aim(B.upper[i],T.sh,T.e,X);B.upper[i].scale.y=ua/LEN.ua;const gap=T.e.distanceTo(T.w)/fa;B.fore[i].scale.y=clamp(gap,.9,1.25)});
  [-1,1].forEach((s,i)=>{ // legs: left pedal is half a turn behind
   const a=cr+(s>0?0:PI),py=P.BB[1]+cos(a)*P.CRANK,pz=P.BB[2]-sin(a)*P.CRANK,pd=this.pedals[i],fp0=-.10-.20*sin(a+.6)*row;pd.position.set(0,py,pz);pd.rotation.x=fp0;const S=B.shoe[i];let tip=fp0;
   T.a.set(s*.143,.097,.085).applyAxisAngle(X,tip);T.a.x=s*.143;T.a.y+=py;T.a.z+=pz;
   if(s<0&&foot>.01){const f=foot*foot*(3-2*foot);T.pl.set(-.25,.10,.06);T.a.lerp(T.pl,f);tip*=1-f}
   S.position.copy(T.a);S.rotation.set(tip,-s*.10,0,'YXZ');T.pl.set(s*.085,-.01,0).applyQuaternion(T.q2.setFromEuler(T.e3.set(-bend*.3,0,-lean*.1,'YXZ'))).add(T.hip);if(fp){T.pl.z+=.10;T.pl.y-=.03}
   T.sd.set(s*.12,.25,-1);this.joint(T.pl,T.a,LEN.th,LEN.sh,T.sd,T.k);this.aim(B.thigh[i],T.pl,T.k,X);this.aim(B.shin[i],T.k,T.a,X)});
  if(rig.parent!==ctx.scene)ctx.scene.add(rig)}};
