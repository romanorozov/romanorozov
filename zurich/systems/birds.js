// Bird life: swans, mallards and coots along the shores, gulls wheeling at the Quaibrücke, pigeons on the squares, red kites over the wooded hills.
// ctx.sys.birds.scare(x,z,r) sends pigeons up. Emits 'birds' {kind:'pigeons',x,z,n} when a flock bursts up (for the sound).
import * as THREE from 'three';
import {KINDS,birdGeometry,birdMaterial,birdDepth} from '../models/birds.js';
const {sin,cos,PI,min,max,abs,hypot,atan2,floor}=Math,cl=v=>max(0,min(1,v)),ss=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)},turn=(a,b)=>atan2(sin(b-a),cos(b-a));
const CAP={swan:48,duck:110,coot:50,gull:80,pigeon:130,red_kite:20},FAR={swan:300,duck:140,coot:120,gull:420,pigeon:130,red_kite:1300};
const LAKE=-.31;
// where the swans wait to be fed, and other well-known gatherings: x, z, swans, ducks, coots
const HOT=[[238,814,7,5,3],[318,796,4,4,5],[533,806,5,4,3],[566,905,3,4,4],[365,215,3,4,0],[398,432,3,3,0],[345,45,2,5,0],[74,948,3,4,5]];
const SQUARES=[[150,-398,18],[107,372,12],[250,690,14],[583,655,12],[650,790,20],[235,350,14],[275,20,8],[364,144,12],[470,345,8],[841,262,10],[-465,-1270,14],[-1735,-88,12],[-1648,-705,10],[-656,-2257,10],[-1507,-1890,10],[-2074,-544,9],[1736,520,7]];
const GULLS=[[430,712,16,26,8.5],[270,832,14,22,4],[538,830,8,18,4.5],[356,215,4,12,9]];   // x,z,number,radius,lowest height
const KITES=[[2150,-1380,3],[1750,-950,2],[2450,-720,2],[2850,-250,2],[-1450,-3150,2],[-3400,2600,3]];
export default{id:'birds',order:62,
 init(ctx){this.ctx=ctx;this.R=ctx.kit.rng('birds');this.t=0;this.scan=0;this.wk=0;this.live=new Map();this.pp={x:0,z:0,v:0};this.O=new THREE.Object3D();this.O.rotation.order='YXZ';this.D=new THREE.Vector3();
  this.F={};for(const k of KINDS){const g=birdGeometry(k).clone(),c=CAP[k],m=new THREE.InstancedMesh(g,birdMaterial(k),c);m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);const a=new THREE.InstancedBufferAttribute(new Float32Array(c*4),4),b=new THREE.InstancedBufferAttribute(new Float32Array(c),1);a.setUsage(THREE.DynamicDrawUsage);b.setUsage(THREE.DynamicDrawUsage);g.setAttribute('bw',a);g.setAttribute('bv',b);m.count=0;m.visible=false;m.frustumCulled=false;m.matrixAutoUpdate=false;m.castShadow=k==='pigeon'||k==='swan';m.receiveShadow=k!=='gull'&&k!=='red_kite';m.customDepthMaterial=birdDepth();ctx.scene.add(m);this.F[k]={m,a,b,n:0,far:FAR[k],cap:c}}
  this.water=ctx.world.city.water.map(p=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;const o=p[0];for(let i=0;i<o.length;i+=2){a=min(a,o[i]);c=max(c,o[i]);b=min(b,o[i+1]);d=max(d,o[i+1])}return{p,a,b,c,d}});
  this.homes=this.shores();ctx.on('bell',()=>this.scare(this.pp.x,this.pp.z,9));ctx.on('place',()=>{this.scan=0})},
 wet(x,z){x*=10;z*=10;for(const q of this.water){if(x<q.a||x>q.c||z<q.b||z>q.d)continue;let o=false;for(const g of q.p)for(let i=0,j=g.length-2;i<g.length;j=i,i+=2)if(g[i+1]>z!==g[j+1]>z&&x<(g[j]-g[i])*(z-g[i+1])/(g[j+1]-g[i+1])+g[i])o=!o;if(o)return true}return false},
 /** open water with room for a bird: no bank, no landing stage, no bridge pier */
 open(x,z,r=1.3){if(!this.wet(x,z))return false;for(let k=0;k<4;k++)if(!this.wet(x+[r,-r,0,0][k],z+[0,0,r,-r][k]))return false;const w=this.ctx.world,y=w.terrain(x,z);if(abs(w.ground(x,z)-y)>.12)return false;return abs(w.terrain(x+r,z)-y)<.12&&abs(w.terrain(x-r,z)-y)<.12&&abs(w.terrain(x,z+r)-y)<.12&&abs(w.terrain(x,z-r)-y)<.12},
 /** one possible family every 30 m or so along every bank in town */
 shores(){const R=this.R,L=HOT.map(h=>({x:h[0],z:h[1],n:h.slice(2),hot:true}));for(const w of this.water)for(const o of w.p){let go=12;for(let i=0;i+3<o.length;i+=2){const x=o[i]/10,z=o[i+1]/10,dx=o[i+2]/10-x,dz=o[i+3]/10-z,l=hypot(dx,dz);if(abs(x)>6000||abs(z)>6000){continue}if(l<.05)continue;for(;go<l;go+=22+R()*26){const d=3.5+R()*6,s=R();for(const e of[1,-1]){const X=x+dx/l*go-dz/l*d*e,Z=z+dz/l*go+dx/l*d*e;if(!this.wet(X,Z))continue;const lake=Z>690&&w.d>2e4,lim=!lake&&X>-1500&&X<520&&Z>-2600&&Z<700,big=(w.c-w.a)*(w.d-w.b)>4e6;
     const n=lake?[s<.3?1+floor(R()*3):0,s>.2?1+floor(R()*4):0,s>.45?1+floor(R()*4):0]:lim?[s<.14?2:0,s>.35?1+floor(R()*4):0,s>.8?1:0]:[0,s<(big?.35:.7)?2+floor(R()*2):0,0];if(n[0]+n[1]+n[2])L.push({x:X,z:Z,n,lake});break}}go-=l}}return L},
 day(){const h=this.ctx.time.hour,w=this.ctx.time.season==='winter';return h>(w?7.6:5.8)&&h<(w?17.2:20.8)},
 // ---- on the water
 swimmers(h){const R=this.R,life=.45+.65*this.ctx.quality.life,win=this.ctx.time.season==='winter',L=[];const spot=()=>{for(let i=0;i<14;i++){const a=R()*6.28,r=(h.hot?11:6)*Math.sqrt(R())+i*.7,x=h.x+cos(a)*r,z=h.z+sin(a)*r;if(this.open(x,z)&&!L.some(b=>hypot(b.x-x,b.z-z)<1.1))return[x,z]}};
  ['swan','duck','coot'].forEach((k,j)=>{let c=Math.round(h.n[j]*life*(win&&(h.lake||h.hot)&&j?1.6:1));if(h.n[j]&&!c)c=1;for(let i=0;i<c;i++){const p=spot();if(!p)continue;L.push({k,x:p[0],z:p[1],y:this.ctx.world.terrain(...p),ry:R()*6.28,v:0,s:.93+R()*.12,ph:R()*9,pl:k==='duck'?+(i%5>2||c===2&&i===1):0,w:R()*4,fd:0,wk:R()})}});
  // a family of grey cygnets behind a swan in summer
  const mum=L.find(b=>b.k==='swan');if(mum&&!win&&h.x*7.3%1<.45)for(let i=0;i<4;i++)L.push({k:'swan',x:mum.x+.5+i*.4,z:mum.z+.6,y:mum.y,ry:mum.ry,v:0,s:.5+.03*(i%2),ph:R()*9,pl:1,w:0,fd:0,wk:1,mum,i:i+1});return{h,L,tick:this.swim}},
 swim(g,dt){const R=this.R,p=this.pp,near=hypot(g.h.x-p.x,g.h.z-p.z),feed=p.v<.7&&near<34,W=this.ctx.sys.water,w=this.ctx.world,day=this.day();
  for(const b of g.L){b.w-=dt;const sw=b.k==='swan',vm=sw?.55:b.k==='coot'?.5:.42;
   if(b.mum){const m=b.mum,a=m.ry,d=.75+b.i*.48;b.tx=m.x+sin(a)*d+cos(a)*sin(b.i*2.4)*.22;b.tz=m.z+cos(a)*d-sin(a)*sin(b.i*2.4)*.22}
   else if(b.w<=0){b.w=3+R()*8;b.go=false;b.eat=0;b.y=w.terrain(b.x,b.z);const r=R();if(!day&&r<.8)b.w*=2;else if(feed&&b.k!=='coot'&&r<.85){ // they come to whoever stops at the bank
      const dx=p.x-b.x,dz=p.z-b.z,l=hypot(dx,dz)||1;let q=0;const o=(R()-.5)*3.4;for(let s=.7;s<min(l-1.2,16);s+=.7){if(!this.open(b.x+dx/l*s-dz/l*o*min(1,s/3),b.z+dz/l*s+dx/l*o*min(1,s/3),.8))break;q=s}if(q>1.4){const f=min(1,q/3);b.tx=b.x+dx/l*q-dz/l*o*f;b.tz=b.z+dz/l*q+dx/l*o*f;if(!g.L.some(c=>c!==b&&hypot(c.x-b.tx,c.z-b.tz)<.9)){b.go=true;b.w=min(14,q/vm+1)}}else b.face=atan2(-dx,-dz)}
     else if(r<.62)for(let i=0;i<5;i++){const a=R()*6.28,q=(g.h.hot?12:8)*Math.sqrt(R()),x=g.h.x+cos(a)*q,z=g.h.z+sin(a)*q;if(this.open(x,z)&&this.open((x+b.x)/2,(z+b.z)/2,.6)&&!g.L.some(c=>c!==b&&!c.mum&&hypot((c.tx??c.x)-x,(c.tz??c.z)-z)<1.3)){b.tx=x;b.tz=z;b.go=true;b.w=hypot(x-b.x,z-b.z)/vm+1+R()*3;break}}
     else if(r<.86){b.eat=1;b.w=2.5+R()*3.5}}
   let tv=0;const tx=(b.tx??b.x)-b.x,tz=(b.tz??b.z)-b.z,d=hypot(tx,tz);if(b.mum?d>.12:b.go&&d>.25){const a=turn(b.ry,atan2(-tx,-tz));b.ry+=max(-1.1*dt,min(1.1*dt,a*2*dt));tv=(b.mum?min(.75,d*1.2):vm)*max(.15,cos(a))}else{b.go=false;if(b.face!=null){const a=turn(b.ry,b.face);b.ry+=a*min(1,dt*1.2);if(abs(a)<.05)b.face=null}}
   b.v+=(tv-b.v)*min(1,dt*1.6);const nx=b.x-sin(b.ry)*b.v*dt,nz=b.z-cos(b.ry)*b.v*dt;if(b.v>.02&&!this.wet(nx-sin(b.ry)*.5,nz-cos(b.ry)*.5)){b.go=false;b.v=0;b.face=b.ry+PI*.7}else{b.x=nx;b.z=nz}
   b.fd+=((b.eat||0)-b.fd)*min(1,dt*2.2);b.wk-=dt;if(b.v>.15&&b.wk<0&&hypot(b.x-p.x,b.z-p.z)<45){b.wk=1.3+R()*.5;W?.wake?.(b.x,b.z,sw?.2:.1)}
   const tip=b.k==='duck'&&b.fd>.5&&b.ph%1<.4?ss(.5,1,b.fd):0; // some ducks up-end, tail in the air
   this.draw(b.k,b.x,b.y+sin(this.t*1.7+b.ph)*.012-tip*.03,b.z,b.ry,b.s,-tip*1.25,sin(this.t*1.3+b.ph)*.02,0,0,0,b.fd,b.pl)}},
 // ---- circling: gulls and kites
 wheel(g,dt){const t=this.t,day=this.day(),kite=g.k==='red_kite',win=this.ctx.time.season==='winter';
  for(const b of g.L){b.w-=dt;if(b.w<0){b.w=18+this.R()*40;b.up=this.R()<.72}const up=kite?(day?1:0):(b.up&&day&&this.ctx.weather.rain<.7?1:0);b.air+=max(-dt/4.5,min(dt/4.5,up-b.air));if(kite&&b.air<=0)continue;
   b.a+=b.dir*b.sp/b.r*dt;const at=(a,o)=>{const r=b.r*(1+.32*sin(a*.37+b.ph)),e=ss(0,1,b.air),dr=kite?18:7;o[0]=g.x+cos(a)*r+sin(t*.05+b.ph)*dr;o[2]=g.z+sin(a)*r*(kite?.85:.7)+cos(t*.043+b.ph)*dr;o[1]=g.y+b.h+sin(a*.61+b.ph*2)*(kite?7:2.2);if(!kite&&e<1&&b.sit){o[0]+=(b.sit[0]-o[0])*(1-e);o[2]+=(b.sit[1]-o[2])*(1-e);const y=LAKE-.075;o[1]=y+(o[1]-y)*e}return o};
   const p=at(b.a,b.p),q=at(b.a+b.dir*.05,b.q),dx=q[0]-p[0],dz=q[2]-p[2];let ry=atan2(-dx,-dz);if(b.air<.02)ry=b.ry0;else if(b.air<.15)ry=b.ry0+turn(b.ry0,ry)*ss(.02,.15,b.air);else b.ry0=ry;
   const e=ss(0,.12,b.air),bank=-b.dir*(kite?.3:.42)*(b.sp*b.sp/b.r/9.8/.3)*e*.8,lift=ss(-.1,.5,sin(t*.62+b.ph*3)+(b.air<1?1:0)),amp=kite?.28*ss(.93,1,sin(t*.4+b.ph*2)):.1+.5*lift;b.f+=dt*(kite?9:lift>.05?17:6);
   this.draw(g.k,p[0],p[1]+(e<1?sin(t*1.8+b.ph)*.012:0),p[2],ry,b.s,(kite?0:-.05)*e,max(-.75,min(.75,bank)),b.f,amp*e,e,0,kite?0:win?0:1)}},
 ring(k,x,z,n,r,h){const R=this.R,kite=k==='red_kite',L=[],y=kite?this.ctx.world.terrain(x,z):LAKE;if(!kite)n=Math.round(n*(this.ctx.time.season==='winter'?1.5:.8)*(.5+.6*this.ctx.quality.life));
  for(let i=0;i<n;i++){const sp=kite?8+R()*2:6.5+R()*2;let sit=null;if(!kite)for(let j=0;j<20&&!sit;j++){const X=x+(R()-.5)*60,Z=z<600?z+(R()-.5)*50:max(z,735)+10+R()*40;if(this.open(X,Z,2))sit=[X,Z]}const up=kite||!sit||R()<.72;L.push({a:R()*6.28,dir:R()<(kite?.7:.6)?1:-1,sp,r:kite?32+R()*38:r*(.45+R()*.8),h:kite?38+R()*42:h+R()*9,ph:R()*6.28,s:.94+R()*.12,w:R()*40,up,air:up&&this.day()?1:0,sit,f:R()*6,ry0:R()*6.28,p:[0,0,0],q:[0,0,0]})}return{k,x,z,y,L,tick:this.wheel}},
 // ---- pigeons
 flock(s){const R=this.ctx.kit.rng('p'+s[0]),w=this.ctx.world,S=[];for(let i=0;i<150&&S.length<34;i++){const a=R()*6.28,r=24*Math.sqrt(R()),x=s[0]+cos(a)*r,z=s[1]+sin(a)*r,o={x,z};if(this.wet(x,z)||w.wall(x,z,2.2)||w.collide(o,1))continue;const st=w.street(x,z,9,q=>q.c<8||q.c===15);if(st&&st.d<(st.w||3)/2+.8)continue;S.push([x,z])}
  const L=[],n=Math.round(s[2]*(.5+.6*this.ctx.quality.life)),c=S[0];if(!c)return{L,tick(){}};for(let i=0;i<n;i++){let x=c[0],z=c[1];for(let j=0;j<8;j++){const a=R()*6.28,r=.6+4.2*Math.sqrt(R()),X=c[0]+cos(a)*r,Z=c[1]+sin(a)*r;if(!this.wet(X,Z)&&!w.wall(X,Z,.6)){x=X;z=Z;break}}L.push({x,z,y:w.ground(x,z),ry:R()*6.28,ph:R()*9,s:.94+R()*.12,pl:R()<.3?1:0,w:R()*3,v:0,fd:0,fly:0,wait:-1,f:0})}return{S,L,s,tick:this.strut}},
 rise(g){const R=this.R,p=this.pp;let B=null,bs=-1;for(const q of g.S){const d=hypot(q[0]-p.x,q[1]-p.z),k=min(d,26)+R()*7;if(k>bs){bs=k;B=q}}g.to=B;const dir=R()<.5?1:-1;g.k={a:p.a==null?R()*6.28:p.a-dir*1.3,dir,r:8+R()*5,h:9+R()*5,T:6.5+R()*2.5};this.ctx.emit('birds',{kind:'pigeons',x:g.L[0].x,z:g.L[0].z,n:g.L.length})},
 startle(g,x,z){if(!g.to||!g.L.some(b=>b.fly||b.wait>=0))this.rise(g);for(const b of g.L)if(!b.fly&&b.wait<0)b.wait=hypot(b.x-x,b.z-z)*.07+this.R()*.28},
 scare(x,z,r=6){for(const g of this.live.values())if(g.tick===this.strut)for(const b of g.L)if(!b.fly&&hypot(b.x-x,b.z-z)<r){this.startle(g,x,z);break}},
 strut(g,dt){const R=this.R,p=this.pp,w=this.ctx.world,t=this.t;for(const b of g.L){
   if(b.fly){const k=g.k&&b.k||g.k;b.fly+=dt/b.T;const u=min(1,b.fly),e=ss(.12,.95,u),env=sin(PI*u)**1.2,a=k.a+b.o+k.dir*u*9,P=u=>0;const x=b.x0+(b.x1-b.x0)*e+cos(a)*k.r*env,z=b.z0+(b.z1-b.z0)*e+sin(a)*k.r*env,y=b.y0+(b.y1-b.y0)*e+(k.h+b.dh)*min(1,ss(0,.42,u)*1.05)*ss(1,.66,u),dx=x-b.x,dz=z-b.z,vy=(y-b.y)/max(dt,.001);
    if(dt>.002){if(hypot(dx,dz)>.01){const n=atan2(-dx,-dz),c=turn(b.ry,n);b.roll+=(max(-.7,min(.7,c/dt*.35))-b.roll)*min(1,dt*5);b.ry+=c*min(1,dt*9)}b.pt+=(max(-.5,min(.9,vy*.13))-b.pt)*min(1,dt*6);b.x=x;b.z=z;b.y=y}b.f+=dt*(u<.3?46:u>.85?42:30);const s=ss(0,.03,u)*ss(1,.975,u),am=u<.3||u>.82?1.05:.45+.35*ss(-.3,.4,sin(t*1.3+b.o*9));
    if(b.fly>=1){b.fly=0;b.y=b.y1;b.w=.5+R()*2;b.v=0}this.draw('pigeon',b.x,b.y,b.z,b.ry,b.s,b.pt*s,b.roll*s,b.f,am*s,s,0,b.pl);continue}
   const d=hypot(b.x-p.x,b.z-p.z);if(b.wait>=0){b.wait-=dt;if(b.wait<0){b.fly=1e-4;b.k=g.k;b.T=g.k.T*(.92+R()*.16);b.o=(R()-.5)*.8;b.dh=(R()-.5)*3;b.x0=b.x;b.z0=b.z;b.y0=b.y;const a=R()*6.28,r=4.5*Math.sqrt(R());b.x1=g.to[0]+cos(a)*r;b.z1=g.to[1]+sin(a)*r;if(this.wet(b.x1,b.z1)||w.wall(b.x1,b.z1,.6)){b.x1=g.to[0];b.z1=g.to[1]}b.y1=w.ground(b.x1,b.z1);b.roll=b.pt=0;b.f=R()*6}}
   else if(p.v>1.1&&d<2.6+min(5,p.v*.6))this.startle(g,b.x,b.z);
   b.w-=dt;const flee=d<2.2;if(b.w<0||flee&&!b.go){b.w=.7+R()*2.6;const r=R();b.go=r<.5||flee;b.eat=!b.go&&r<.92;if(b.go){const c=g.L[0];b.want=flee?atan2(-(b.x-p.x),-(b.z-p.z)):hypot(b.x-c.x,b.z-c.z)>5.5?atan2(b.x-c.x,b.z-c.z):b.ry+(R()-.5)*2.4}}
   const v=b.go?(flee?.85:.32):0;b.v+=(v-b.v)*min(1,dt*6);if(b.go){b.ry+=turn(b.ry,b.want)*min(1,dt*4);const x=b.x-sin(b.ry)*b.v*dt,z=b.z-cos(b.ry)*b.v*dt;b.look=(b.look||0)-dt;if(b.look<0){b.look=.35;if(this.wet(x-sin(b.ry)*.8,z-cos(b.ry)*.8)||w.wall(x,z,.5)){b.want=b.ry+PI;b.go=false}b.y=w.ground(b.x,b.z,b.y+.4)}if(b.go){b.x=x;b.z=z}}
   const pk=b.eat?ss(-.2,.5,sin(t*5.2+b.ph)):b.v>.1?.09+.09*sin(t*13+b.ph):0;b.fd+=(pk-b.fd)*min(1,dt*14);this.draw('pigeon',b.x,b.y,b.z,b.ry,b.s,0,b.v>.1?sin(t*13+b.ph)*.035:0,0,0,0,b.fd,b.pl)}},
 // ---- two swans flying low over the lake
 pair(g,dt){if(!this.day())return;g.a+=dt*14/520;for(let i=0;i<2;i++){const a=g.a-i*.0055,x=760+cos(a)*(330+i*3.2),z=1560+sin(a)*690;this.draw('swan',x,LAKE+6+i*.7+sin(a*5)*1.5,z,atan2(sin(a)*330,-cos(a)*690),1,0,-.06,this.t*13+i*1.1,.5,1,0,0)}},
 draw(k,x,y,z,ry,s,rx,rz,ph,amp,fly,feed,pl){const f=this.F[k],c=this.cam,dx=x-c.x,dy=y-c.y,dz=z-c.z,d=hypot(dx,dy,dz);if(d>f.far||f.n>=f.cap||d>9&&dx*this.D.x+dy*this.D.y+dz*this.D.z<d*.38)return;const O=this.O,i=f.n++;O.position.set(x,y,z);O.rotation.set(rx,ry,rz);O.scale.setScalar(s);O.updateMatrix();O.matrix.toArray(f.m.instanceMatrix.array,i*16);const a=f.a.array;a[i*4]=ph%6.2831853;a[i*4+1]=amp;a[i*4+2]=fly;a[i*4+3]=feed;f.b.array[i]=pl},
 /** swimmers keep their distance, also from neighbouring families */
 apart(dt){const p=this.pp,A=[];for(const g of this.live.values())if(g.tick===this.swim)for(const b of g.L)if(abs(b.x-p.x)<70&&abs(b.z-p.z)<70)A.push(b);
  for(let i=0;i<A.length;i++)for(let j=0;j<i;j++){const a=A[i],b=A[j],dx=a.x-b.x,dz=a.z-b.z,r=(a.k==='swan'?.62*a.s:.3)+(b.k==='swan'?.62*b.s:.3);if(abs(dx)>r||abs(dz)>r||a.mum||b.mum)continue;const d=hypot(dx,dz)||.01;if(d<r){const q=min(.4*dt,(r-d)/2)/d;for(const[o,e]of[[a,q],[b,-q]]){const x=o.x+dx*e,z=o.z+dz*e;if(this.wet(x+dx*e/q*.6,z+dz*e/q*.6)){o.x=x;o.z=z}}}}},
 /** wake up what is near, forget what is far */
 around(){const p=this.pp,L=this.live,w=this.ctx.world,want=(key,x,z,r,make)=>{const d=hypot(x-p.x,z-p.z),on=L.has(key);if(on&&d>r*1.3)L.delete(key);else if(!on&&d<r&&(r>450||w.tiles?.get(floor(x/250)+'_'+floor(z/250))?.state))L.set(key,make())};
  this.homes.forEach((h,i)=>want('w'+i,h.x,h.z,h.hot?230:150,()=>this.swimmers(h)));SQUARES.forEach((s,i)=>{if(this.day())want('p'+i,s[0],s[1],140,()=>this.flock(s));else L.delete('p'+i)});
  GULLS.forEach((g,i)=>want('g'+i,g[0],g[1],440,()=>this.ring('gull',...g)));KITES.forEach((g,i)=>want('k'+i,g[0],g[1],1500,()=>this.ring('red_kite',...g)));want('pair',760,1560,1500,()=>({a:3.6,L:[],tick:this.pair}))},
 update(dt,ctx){this.t+=dt;const C=ctx.camera,q=ctx.cfg.cam?C.position:ctx.player.pos,p=this.pp;this.cam=C.position;C.getWorldDirection(this.D);
  if(dt>.004){if(hypot(q.x-p.x,q.z-p.z)>.01)p.a=atan2(q.z-p.z,q.x-p.x);const v=hypot(q.x-p.x,q.z-p.z)/dt;p.v+=((v>30?0:v)-p.v)*min(1,dt*8)}p.x=q.x;p.z=q.z;const s=ctx.time.season+ctx.quality.name;if(s!==this.key){this.key=s;this.live.clear();this.scan=0}
  this.scan-=dt;if(this.scan<=0){this.scan=.8;this.around()}
  this.apart(dt);for(const k in this.F)this.F[k].n=0;for(const g of this.live.values())g.tick.call(this,g,dt);
  for(const k in this.F){const f=this.F[k],m=f.m;m.count=f.n;m.visible=f.n>0;if(f.n)for(const[a,e]of[[m.instanceMatrix,16],[f.a,4],[f.b,1]]){a.clearUpdateRanges();a.addUpdateRange(0,f.n*e);a.needsUpdate=true}}}
};
