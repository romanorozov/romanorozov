// Zurich goes swimming. Summer: Oberer Letten (drifting down the canal with dry bags, jumping from the Kornhausbrücke and the 2 m board, lying on the decks),
// Seebad Enge, Utoquai, Blatterwiese, paddle boards. Winter: ice bathers in woolly hats at Utoquai, sauna guests on the deck of the Seebad Enge.
// Everybody moving follows a closed track (walk, jump, swim, climb out), so nobody appears from nowhere.
import * as THREE from 'three';
import {Bathers,FOLK} from '../models/river-swimmers.js';
const PI=Math.PI,G=9.81,{sin,cos,hypot,min,max,abs}=Math,SH=1.42;
const SUIT=['#c8322c','#1f4e8c','#1d2126','#e0a52a','#2d8a78','#7a2f5c','#e8622c','#3a7fc0','#d8547c','#4a6b3a'],BAG=['#e8622c','#f0c537','#2f7fb8','#d8327a','#3f9d5c','#e23b2e'];
const frame=(o,r)=>{const c=cos(r),s=sin(r);return(x,z)=>[o[0]+x*c+z*s,o[1]-x*s+z*c]};
const LO=[-254.2,-1441.3],LR=-.766,let_=frame(LO,LR),EO=[-64,1279.3],ER=.8357,enge=frame(EO,ER),UO=[716,1203],UR=.3,uto=frame(UO,UR);
//                 shL shR spL spR elL elR hiL hiR knL knR leg head waist turn inward -
const p=(...a)=>{const q=new Float32Array(16);q.set(a);return q};
const REST={
 stand:p(.05,.05,.08,.08,.15,.15,0,0,0,0,.05,0,0,0,0), hug:p(.75,.6,.05,.05,1.75,1.85,.03,-.03,0,0,0,-.08,.06,0,.75), hips:p(-.35,.1,.55,.1,1.2,.1,.05,-.05,0,0,.08,0,0,.4,0),
 back:p(.1,.1,.25,.25,.1,.2,.05,.05,-.05,-.05,.09,-.05,0,0,0), knee:p(2.9,.2,.35,.25,1.9,.3,.75,.02,-1.45,0,.05,-.15,0,.2,0), front:p(2.5,2.5,.55,.55,1.7,1.7,0,0,.06,.02,.08,.1,0,1.2,0),
 read:p(2,2,.12,.12,1.35,1.35,0,0,-.9,-1.3,.05,.35,-.5,0,.1), sit:p(-.6,-.6,.25,.25,.05,.05,1.45,1.3,-.25,-.7,.08,0,-.1,.3,0), knees:p(1.2,1.2,.05,.05,.7,.7,2.05,2.05,-2.1,-2.1,.05,.1,.25,-.3,.45), bench:p(.55,.55,.05,.05,.65,.65,1.45,1.45,-1.35,-1.35,.1,.05,.18,.4,.2)};
const T=new Float32Array(16),put=(...a)=>{T.fill(0);T.set(a)};
// how each way of moving looks: fills T, returns [tilt of the body, height of the shoulders over the water]
const LOOK={
 walk(h){const k=q=>-.05-.85*max(0,cos(q+.35))**1.4,s=sin(h);put(-.4*s,.4*s,.08,.08,.3,.3,.05+.41*s,.05-.41*s,k(h),k(h+PI));return[0,0]},
 stand(h){put(.05,.05,.1,.1,.2,.2,0,0,0,0,.06,0,0,.4*sin(h*.09));return[0,0]},
 ready(h){put(.9+.2*sin(h*.6),.9+.2*sin(h*.6),.35,.35,.3,.3,.25,.25,-.5,-.5,.06,-.35,.2);return[0,0]},
 jump(h,a){a%3===1?put(1.3,1.3,.05,.05,1.1,1.1,2,2,-2.2,-2.2,.1,-.2,.3,0,.4):put(.3,.3,2.2+.35*sin(h*2.4),2.4-.35*sin(h*2.4),.2,.2,.2,-.15,-.35,-.1,.1);return[a%3===2?-.12:.06,0]},
 under(){put(.1,.1,1.4,1.4,.3,.3,.2,-.1,-.4,-.2,.1,.2);return[0,0]},
 climb(h){const s=sin(h*.8);put(1.7+.5*s,1.7-.5*s,.1,.1,.8,.8,.5+.5*s,.5-.5*s,-.7-.5*s,-.7+.5*s,.05,.1,.1);return[-.08,0]},
 breast(h){const k=.5+.5*cos(h*.55),q=1-k;put(.35,.35,1.3+1.65*k,1.3+1.65*k,1.1*q,1.1*q,.5*q,.5*q,-1.3*q,-1.3*q,.4*q,.85+.12*q);return[-1.2,.03+.05*q]},
 crawl(h){const a=-h*.62;put(a,a+PI,.12,.12,.35,.35,.16*sin(h*2),-.16*sin(h*2),-.1,-.1,.03,.12,0,.9*max(0,sin(h*.62)));return[-1.5,.04]},
 bag(h){put(2.45,2.45,.05,.05,.35,.35,.14*sin(h*1.2),-.14*sin(h*1.2),-.25,-.25,.06,.75,0,.35*sin(h*.11),.12);return[-1.22,.05]},
 float(h){put(.95,.95,.02,.02,1.15,1.15,.3+.06*sin(h*.3),.24,-.2,-.25,.08,-.55,.12,.3*sin(h*.13),.45);return[1.24,.05]},
 tread(h){put(.9,.9,.75+.4*sin(h*.5),.75+.4*sin(h*.5),.4,.4,.5,.3,-.8,-.9,.2,.05,0,.6*sin(h*.1));return[-.12,.0]},
 cold(h){put(.85,.75,.05,.05,1.7,1.8,.1,.1,-.1,-.1,.05,-.05,.05,.35*sin(h*.12),.75);return[0,-.16+.015*sin(h*.5)]}};
const WET={breast:1,crawl:1,bag:1,float:1,tread:1,cold:1},SPEED={walk:1.15,breast:.62,crawl:1.05,bag:.85,float:.8};
/** steps: ['walk'|swimming, x,z,y] at the usual speed, ['stand'.., seconds], ['jump', x,z], ['under', x,z], ['climb', x,z,y] */
function track(L,start,steps,at){let[x,z,y]=start,t=0;const S=[];for(const[m,...a]of steps){const s={m,t0:t,x0:x,z0:z,y0:y};if(a.length>1){[x,z]=a;y=m==='jump'||m==='under'||WET[m]?L:a[2]}s.x=x;s.z=z;s.y=y;const d=hypot(x-s.x0,z-s.z0);
  if(a.length===1)s.d=a[0];else if(m==='jump'){s.v=2.3;const h=s.y0-L+SH;s.d=(s.v+Math.sqrt(s.v*s.v+2*G*h))/G}else s.d=m==='under'?1.5:m==='climb'?2.6:d/SPEED[m];
  [s.wx0,s.wz0]=at(s.x0,s.z0);[s.wx,s.wz]=at(x,z);if(d>.05)s.ry=Math.atan2(s.wx0-s.wx,s.wz0-s.wz);t+=s.d;S.push(s)}let r=S.find(s=>s.ry!==undefined).ry;for(let k=0;k<2;k++)for(const s of S)r=s.ry??=r;return{S,T:t,L}}
const ang=a=>Math.atan2(sin(a),cos(a));
export default{id:'river-swimmers',order:46,
 async init(ctx){this.ctx=ctx;this.B=new Bathers(ctx.scene);const f=(n,v,m,far=260)=>ctx.registry.fleet(n,v,m,{far});this.clock=0;
  this.bag=await f('swim_bag',0,24);this.board=[await f('sup_board',0,6,700),await f('sup_board',1,6,700)];this.pad=await f('sup_paddle',0,12,400);this.tow=[];for(let i=0;i<3;i++)this.tow.push(await f('bath_towel',i,24));
  const g=new THREE.IcosahedronGeometry(1,0),m=new THREE.MeshStandardMaterial({color:'#e8f2f4',roughness:.25,transparent:true,opacity:.85});this.drop=new THREE.InstancedMesh(g,m,240);this.drop.frustumCulled=false;this.drop.visible=false;ctx.scene.add(this.drop);this.dr=Array.from({length:240},()=>({a:9}));this.dn=0;
  const c=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d'),d=q.createRadialGradient(32,32,1,32,32,31);d.addColorStop(0,'rgba(255,255,255,.7)');d.addColorStop(.5,'rgba(255,255,255,.28)');d.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=d;q.fillRect(0,0,64,64);const map=new THREE.CanvasTexture(c);
  this.puffs=Array.from({length:46},()=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map,transparent:true,depthWrite:false,opacity:0}));s.visible=false;s.userData.a=9;ctx.scene.add(s);return s});
  this.sites=[{id:'letten',x:LO[0]+25,z:LO[1]+25,r:330},{id:'enge',x:-50,z:1280,r:300},{id:'uto',x:716,z:1210,r:300},{id:'blatter',x:910,z:1895,r:300}];this.fix=this.wood(ctx.kit);this.cur=null;this.ready=true},
 // ---- timber: the sun deck in front of the Seebad Enge with its winter sauna cabins, the bathing raft at Utoquai
 wood(kit){const PL=['#b08a5e','#a68158','#ba966b','#9c7a55'],R=kit.rng('floss'),planks=(b,x0,x1,z0,z1,y)=>{const n=Math.round((z1-z0)/.3),d=(z1-z0)/n;for(let j=0;j<n;j++)for(let x=x0;x<x1-.1;x+=5){const w=min(5,x1-x);b.box(x+w/2,y-.06,z0+d*(j+.5),w-.02,.06,d-.025,PL[R()*4|0],'wood')}b.box((x0+x1)/2,y-.32,(z0+z1)/2,x1-x0-.1,.25,z1-z0-.1,'#5d4a35','wood')};
  const ladder=(b,x,y,z,ry)=>b.at(x,y,z,ry,()=>{for(const s of[-.24,.24])b.tube([[s,0,-.4],[s,.85,-.35],[s,.95,-.12],[s,.8,.08],[s,-1.2,.08]],.022,'#cfd5d6','metal',6);for(let i=0;i<4;i++)b.box(0,-.12-i*.25,.08,.48,.03,.07,'#cfd5d6','metal')});
  const E=new kit.Builder();planks(E,-5,18,-5.5,-.15,.55);planks(E,-5,-.15,-.15,18.6,.55);for(const[x,z]of[[-4.7,-5.2],[1,-5.2],[7,-5.2],[13,-5.2],[17.7,-5.2],[-4.7,5],[-4.7,12],[-4.7,18.2]])E.cyl(x,-2,z,.13,.13,3.1,'#6b563c','wood',10).cyl(x,1.1,z,.14,.14,.04,'#d9d5c9','paint',10);
  ladder(E,2.5,.55,-5.5,PI);ladder(E,14.5,.55,-5.5,PI);ladder(E,-5,.55,9,-PI/2);
  const W=new kit.Builder(); // three sauna cabins, windows glowing
  for(let i=0;i<3;i++)W.at(4.6+i*4.6,.55,-1.65,PI,()=>{W.box(0,0,0,3.7,2.35,2.5,'#7c5a3a','wood');for(let k=0;k<11;k++)W.box(-1.8+k*.36,.02,1.26,.03,2.3,.03,'#5f432a','wood');W.box(0,2.35,.15,4.1,.12,3.1,'#4a4f52','metal').box(0,2.47,.15,4,.05,3,'#eaf0f4','matte');W.box(-1.05,.06,1.27,.86,1.95,.06,'#a67a4c','wood').box(-1.05,1.05,1.31,.4,.7,.02,'#ffc477','light').box(-.74,.95,1.33,.04,.3,.05,'#2c2620','wood');W.box(.75,.85,1.27,1.75,1.05,.05,'#4b3726','wood').box(.75,.92,1.305,1.6,.9,.02,'#ffb765','light');W.cyl(1.25,2.4,-.5,.09,.09,1.15,'#33383a','metal',10).cone(1.25,3.6,-.5,.16,.14,'#33383a','metal',10)});
  W.at(9.2,3.05,-3.42,PI,()=>W.text('SAUNA AM SEE',0,.2,.06,{size:.24,color:'#f4f1e6',bg:'#23464a'}));for(const x of[2.1,6.9,11.5])W.box(x,1.5,-3.05,.5,.05,.05,'#4b3726','wood').box(x,1.02,-3.1,.42,.5,.03,['#d8452f','#f4f1e6','#2f7fb8'][x/4|0],'matte');
  W.at(16.4,.55,-1.4,()=>W.lathe(0,0,0,[[0,.03],[.5,.03],[.6,.7],[.64,.7],[.54,0],[0,0]].reverse(),'#9c6d3b','wood',18).cyl(0,.6,0,.58,.58,.02,'#7fb0bd','glass',18));
  const U=new kit.Builder();planks(U,-3.2,3.2,-2.1,2.1,.1);for(const x of[-2.7,0,2.7])U.at(x,-.36,0,()=>U.geo?.(new THREE.CylinderGeometry(.22,.22,4,10).rotateX(PI/2),'#3f7fae','paint'));ladder(U,3.2,.1,0,PI/2);
  const mk=(b,o,r)=>{const g=b.build();g.position.set(o[0],0,o[1]);g.rotation.y=r;g.visible=false;this.ctx.scene.add(g);return g};return{E:mk(E,EO,ER),W:mk(W,EO,ER),U:mk(U,UO,UR)}},
 // ---- who is where
 people(id,win){const ctx=this.ctx,kit=ctx.kit,R=kit.rng(id+win),B=this.B,w=ctx.world,A=[],pick=()=>SUIT[R()*SUIT.length|0],V=()=>R()*8|0;this.agents=A;this.sups=[];this.steam=[];const TT=[[],[],[]];B.begin(true);
  // head towards -z of a towel turned by ry
  const lie=(x,y,z,ry,v=V(),k=R())=>{const h=y+.025,s=FOLK[v].size;if(k<.24)B.add(v,x,h+.115*s,z,ry+PI,PI/2,0,.88,0,REST.back,pick());else if(k<.46)B.add(v,x,h+.115*s,z,ry+PI,PI/2,0,.88,0,REST.knee,pick());else if(k<.62)B.add(v,x,h+.115*s,z,ry,-PI/2,0,.88,0,REST.front,pick());else if(k<.78)B.add(v,x,h+.115*s,z,ry,-PI/2,0,.88,0,REST.read,pick());else B.add(v,x+sin(ry)*-.25,h+.12*s,z-cos(ry)*.25,ry+PI,k<.9?-.12:.06,0,.92,0,k<.9?REST.sit:REST.knees,pick())};
  const towel=(x,y,z,ry)=>TT[R()*3|0].push([x,y,z,ry,SUIT[R()*SUIT.length|0]]);
  const go=(tr,n,vs,o={})=>{for(let i=0;i<n;i++)A.push({tr,u:tr.T*(i+(o.j??.6)*R())/n,v:vs[i%vs.length],suit:pick(),i,bag:o.bag?BAG[i%6]:null,off:o.off?(R()-.5)*o.off:0,ph:R()*6,P:new Float32Array(16),rx:0,ry:null,dy:0})};
  if(id==='letten'){const L=-.47,D=2.6,Q=kit.rng('sommer'); // the towels of landmarks/letten.js, in the same order
   const on=(x,y,z,ry)=>{const c=let_(x,z);if(R()<.62)lie(c[0],y,c[1],LR+ry)};
   for(let x=21.4;x<127;x+=1.75){const j=x+Q()*.5,bar=abs(x-66);if(!(abs(x-47)<3.4||bar<8)){if(Q()<.8){const z=-5.6-Q()*.6,r=(Q()-.5)*.35;on(j,D,z,r)}if(Q()<.6){const z=-8.6-Q()*.7,r=PI+(Q()-.5)*.5;on(j,D,z,r)}}else if(bar>1&&Q()<.5){const r=(Q()-.5)*.3;on(j,D,-5.3,r)}}
   for(let k=0;k<7;k++){const x=18+k*5.2+Q(),r=(Q()-.5)*.3+PI/2;on(x,.05,26,r)}
   for(let k=0;k<13;k++){const x=22+k*8+R()*4,c=let_(x,-4.12);if(abs(x-47)<2)continue;B.add(V(),c[0],D+.11,c[1],LR+PI+(R()-.5)*.5,-.05,0,.92,0,REST.bench,pick());if(R()<.5){const e=let_(x+.62,-4.12);B.add(V(),e[0],D+.11,e[1],LR+PI+.35,-.05,0,.92,0,REST.bench,pick())}}
   for(const[x,z]of[[67.2,8.25],[68.3,8.25],[74.6,8.25],[33.5,8.25],[27.6,8.25],[110.5,8.25]]){const c=let_(x,z);B.add(V(),c[0],.15,c[1],LR+PI,-.05,0,.92,0,REST.bench,pick())}
   for(const[x,z,r]of[[61.5,-6.4,.6],[62.6,-6.9,-2.2],[70.6,-6.2,1.2],[70,-7.2,-.4],[39,-6.6,2],[72.3,5.3,2.8]]){const c=let_(x,z),v=V();B.add(v,c[0],z>0?.04:D,c[1],LR+r,0,0,0,0,R()<.5?REST.hips:REST.stand,pick())}
   // down the canal and back along the towpath
   const J=.04,gy=(x,z)=>w.terrain(...let_(x,z)),y1=gy(28,1.5),y2=gy(106,1.5);
   go(track(L,[106.5,6.2,J],[['ready',2.5],['jump',106,10.6],['under',104.5,11.4],['breast',99,12.6],['bag',62,13.4],['float',36,12.2],['breast',26.7,9.6],['climb',26.5,8,J],['stand',4],['walk',27,4.8,J],['climb',27,3.4,y1],['walk',28.5,1.5,y1],['walk',106,1.5,y2],['walk',106.5,3.4,y2],['climb',106.5,4.8,J],['walk',106.5,8,J]],let_),15,[0,1,2,6,7,4,3,5],{bag:1,off:1.7});
   go(track(L,[80,14],[['crawl',-18,15.4],['crawl',-20,17.4],['breast',78,18.6],['breast',80,14]],let_),6,[5,0,1,4,6,2],{off:1});
   // the Kornhausbrücke: over the parapet, 8 m down, out again behind the bridge
   const bd=w.ground(...let_(-43.6,14)),yb=bd>5?bd:9.2,gx=gy(-62,1.5);this.yb=yb;
   for(let k=0;k<3;k++){const z=11.6+k*2.3;go(track(L,[-34.75+z*.0313,z,yb+.02],[['stand',5],['ready',2],['jump',-31.6,z],['under',-32.5,z],['breast',-62,10.5],['breast',-66,5.2],['climb',-66,3,gy(-66,3)],['stand',3],['walk',-62,1.5,gx],['walk',-46,1.2,gy(-46,1.2)],['stand',2],['lift',-34.75+z*.0313,z,yb+.02]],let_),3,[[0,3,1],[6,7,0],[2,6,4]][k],{j:.9})}
   for(let k=0;k<4;k++){const c=let_(-34.85+.4,9.3+k*2.4+R());B.add([0,2,6,7][k],c[0],yb+.02,c[1],LR-PI/2+(R()-.5)*.8,0,0,0,0,k%2?REST.hips:REST.stand,pick())}
   // 2 m board at the bath house
   go(track(L,[56.5,25.9,2],[['walk',56.5,21.5,2.06],['ready',1.6],['jump',56.5,19.2],['under',56,18.4],['breast',47.2,21.2],['climb',47,23.3,.05],['walk',49,25,.05],['walk',56.5,27.3,.05],['stand',3],['climb',56.5,25.9,2]],let_),4,[3,0,3,7],{})}
  else if(id==='enge'){const L=-.29,Y=.55;
   if(!win){for(const[x,z,r]of[[1,-3.4,0],[2.6,-3.2,.15],[4.4,-3.5,-.1],[7.6,-3.3,.1],[9.4,-3.4,0],[11,-3.2,-.12],[13,-3.4,.08],[16.4,-3.3,0],[-2.6,2,PI/2],[-2.5,3.8,PI/2],[-2.7,5.6,1.7],[-2.5,11,1.5],[-2.6,12.8,PI/2],[-2.5,15.6,1.62],[-2.6,17.2,PI/2],[-2.6,-3,.7]]){const c=enge(x,z);towel(c[0],Y,c[1],ER+r);if(R()<.85)lie(c[0],Y,c[1],ER+r)}
    for(const[x,z,r]of[[5.4,-5.32,0],[6.5,-5.32,0],[10.4,-5.32,.2],[-4.82,1.5,PI/2],[-4.82,2.6,PI/2],[-4.82,14,PI/2]]){const c=enge(x,z);B.add(V(),c[0],Y+.11,c[1],ER+r,-.05,0,.92,0,REST.bench,pick())}
    for(const[x,z,r,v]of[[15,-1.4,2.5,4],[15.8,-1,-1.4,5],[-1.2,-.9,.4,6]]){const c=enge(x,z);B.add(v,c[0],Y,c[1],ER+r,0,0,0,0,v===6?REST.hips:REST.stand,pick())}
    go(track(L,[8.6,-1.2,Y],[['walk',8.6,-5.1,Y],['ready',1.5],['jump',8.6,-7.8],['under',8.6,-9],['breast',4,-11.5],['breast',2.6,-7],['climb',2.5,-5,Y],['stand',4],['walk',2.8,-1.2,Y],['walk',8.6,-1.2,Y]],enge),4,[3,0,2,3]);go(track(L,[-9,-6],[['breast',-10,16],['crawl',-14,20],['crawl',-13,-8],['breast',-9,-6]],enge),4,[1,5,4,6]);
    this.sups.push([-22,1318,24,10,.2,.9,0,0,1],[-22,1318,24,10,.2,.8,2.6,1,0],[25,1292,14,16,0,.7,1,0,2])}
   else{for(const[x,z,r,v]of[[2.2,-4.1,-.5,10],[3.1,-4.4,1.5,11],[11.4,-4,.3,11],[15.3,-3.4,-2.6,10],[-2.6,1.6,1.2,10]]){const c=enge(x,z);B.add(v,c[0],Y,c[1],ER+r,0,0,0,0,x>11?REST.stand:REST.hug,pick());this.steam.push([c[0],1.9,c[1],1.1,.35])}
    for(let i=0;i<3;i++){const c=enge(3.35+i*4.6,-1.15);this.steam.push([c[0],4.3,c[1],3,.9]);const e=enge(5.6+i*4.6,-3.1);this.steam.push([e[0],2.5,e[1],1.4,.6])}const t=enge(16.4,-1.4);this.steam.push([t[0],1.3,t[1],2.4,.7]);
    go(track(L,[4.2,-3.4,Y],[['stand',5],['walk',2.5,-4.2,Y],['walk',2.5,-5.2,Y],['climb',2.5,-6.1,L-SH+.1],['cold',11],['tread',2.5,-7.4],['tread',9],['climb',2.5,-5,Y],['stand',3],['walk',4.2,-3.4,Y]],enge),2,[8,9],{st:1})}}
  else if(id==='uto'){const L=-.28;
   if(!win){for(const[x,z,r]of[[-2,-.4,.05],[-.6,-.5,-.1],[.9,.2,3.2]]){const c=uto(x,z);towel(c[0],.1,c[1],UR+r);lie(c[0],.1,c[1],UR+r)}for(const[x,r]of[[-2.2,PI],[-.9,PI],[2,PI]]){const c=uto(x,1.95);B.add(V(),c[0],.21,c[1],UR+r,-.05,0,.92,0,REST.bench,pick())}
    go(track(L,[2.4,-.6,.1],[['walk',1.4,-1.8,.1],['ready',1.6],['jump',1.2,-4],['under',1.8,-5],['breast',6,-4],['breast',5,0],['climb',2.7,0,.1],['stand',5],['walk',2.4,-.6,.1]],uto),4,[0,3,7,6]);go(track(L,[-6,-8],[['breast',8,-9],['breast',10,2],['crawl',-7,6],['crawl',-6,-8]],uto),5,[1,4,5,2,6]);
    this.sups.push([694,1186,8,22,.1,.9,0,0,0],[694,1186,8,22,.1,.85,1.1,1,2],[694,1186,8,22,.1,.95,3.9,0,1])}
   else{const q=this.quay=this.edge(735,1207,-1);const at=frame([q[0],q[1]],q[2]);const Y=w.ground(...at(0,-1.2)); // +z = towards the water
    const c=at(-1.7,-1);B.add(10,c[0],w.ground(...c),c[1],q[2]+PI+.5,0,0,0,0,REST.hug,pick());go(track(L,[1.6,2.6],[['cold',14],['tread',.2,4.6],['tread',8],['tread',1.6,2.6]],at),1,[9],{st:1});go(track(L,[-1.2,3.2],[['cold',20],['tread',-.6,3.6],['tread',4],['tread',-1.2,3.2]],at),1,[8],{st:1});
    go(track(L,[.2,-1.1,Y],[['stand',6],['walk',.2,-.4,Y],['climb',.2,.6,L-SH+.1],['cold',16],['climb',.2,-.4,Y],['stand',5],['walk',.2,-1.1,Y]],at),1,[8],{st:1});const t=at(-2.8,-1.2),y=w.ground(...t);TT[1].push([t[0],y,t[1],.4,'#c8322c'])}}
  else{for(let k=0,n=0;k<90&&n<24;k++){const x=905+R()*45,z=1858+R()*80;if(w.terrain(x,z)<.45||w.terrain(x-4,z+3)<.2||w.street(x,z,2.4)||w.wall?.(x,z,3))continue;if(this.seen?.some(s=>hypot(s[0]-x,s[1]-z)<3))continue;(this.seen??=[]).push([x,z]);n++;const r=R()<.7?.9+R()*.8:R()*6.3,m=1+(R()<.45);for(let i=0;i<m;i++){const X=x+cos(r)*i*1.3,Z=z-sin(r)*i*1.3,y=w.ground(X,Z)+.03;towel(X,y,Z,r);if(R()<.88)lie(X,y,Z,r)}}this.seen=null;
   this.sups.push([886,1893,4.5,20,.12,.8,0,0,3],[886,1893,4.5,20,.12,.75,2.2,1,0])}
  B.keep();TT.forEach((L,i)=>{const f=this.tow[i];if(!f)return;L.slice(0,24).forEach((t,k)=>{f.set(k,t[0],t[1],t[2],t[3]);f.color(k,t[4])});f.commit(min(24,L.length))})},
 /** the quay edge near x,z when walking towards the lake (west): [x, z, heading of the water] */
 edge(x,z,dx){const w=this.ctx.world;let k=0;while(k<30&&w.terrain(x,z)<0){x-=dx*.25;k++}while(k++<120&&w.terrain(x,z)>.1)x+=dx*.1;return[x-dx*.15,z,dx*PI/2+.18]},
 splash(x,y,z,big){this.ctx.sys.water?.wake?.(x,z,big);for(let i=0;i<(big>.7?46:22);i++){const d=this.dr[this.dn++%240],a=i*2.4,r=.4+.9*((i*.618)%1);Object.assign(d,{a:0,x:x+sin(a)*.2,y,z:z+cos(a)*.2,vx:sin(a)*r*1.7*big,vz:cos(a)*r*1.7*big,vy:(1.6+3.6*((i*.377)%1))*Math.sqrt(big),L:y,s:.018+.035*((i*.71)%1)})}this.dl=true},
 update(dt,ctx){if(!this.ready)return;this.clock+=dt;const c=ctx.camera.position,win=ctx.time.season==='winter',h=ctx.time.hour,open=h>8&&h<(win?21.5:20.7)&&!(ctx.weather?.rain>.35&&!win);let S=null;
  if(open)for(const s of this.sites)if(!(win&&(s.id==='letten'||s.id==='blatter'))){const d=hypot(s.x-c.x,s.z-c.z);if(d<s.r)S=s}
  const F=this.fix;F.E.visible=hypot(c.x+50,c.z-1280)<900;F.W.visible=win&&F.E.visible;F.U.visible=!win&&hypot(c.x-716,c.z-1203)<700;
  const key=S?S.id+win:null;if(key!==this.cur){if(S&&!ctx.world.ground)return;this.cur=key;if(S)this.people(S.id,win);else{this.agents=[];this.sups=[];this.steam=[];this.B.begin(true);this.B.keep();this.B.end();for(const f of[this.bag,this.pad,...this.board,...this.tow])f?.commit(0)}}
  if(S)this.move(dt,ctx);this.drops(dt);this.vapour(dt,ctx)},
 move(dt,ctx){const B=this.B,t=this.clock,W=ctx.sys.water,cam=ctx.camera.position,e=1-Math.exp(-dt*7);let nb=0;B.begin(false);
  for(const a of this.agents){const tr=a.tr;a.u=(a.u+dt)%tr.T;const s=tr.S.find(s=>a.u<s.t0+s.d)||tr.S[tr.S.length-1],k=min(1,(a.u-s.t0)/s.d),first=a.ry===null;if(s.m==='lift')continue;
   const size=FOLK[a.v].size,wet=WET[s.m],env=wet&&a.off?a.off*sin(PI*min(1,max(0,(a.u-tr.S[2].t0)/60))):0;let x=s.wx0+(s.wx-s.wx0)*k,z=s.wz0+(s.wz-s.wz0)*k,y;if(env){x+=cos(s.ry)*env;z-=sin(s.ry)*env}
   a.ph+=dt*(s.m==='walk'?7.2/size:s.m==='jump'?9:5);const look=LOOK[s.m](a.ph,a.i);
   if(wet)y=tr.L+look[1]+.025*sin(t*1.5+a.i*2);else if(s.m==='jump'){const q=k*s.d,f=s.y0+s.v*q-G*q*q/2;y=f+SH*size;if(a.f>tr.L&&f<=tr.L)this.splash(x,tr.L,z,a.v===3?.7:1);a.f=f}else if(s.m==='under')y=tr.L+(1-size)*0-1.1*sin(PI*k)+(k<.1?0:0);else{let y0=s.y0,y1=s.y;if(y0===undefined||y0<=tr.L+.01&&s.m==='climb')y0=tr.L-SH*size;y=y0+(y1-y0)*k+SH*size;if(s.m==='walk')y-=.02*abs(sin(a.ph))}
   if(s.m!=='jump')a.f=99;if(a.m!==s.m){a.m=s.m;for(let i=0;i<2;i++)a.P[i]=ang(a.P[i]);if(s.m==='climb'&&s.y>0&&!first)this.splash(x,tr.L,z,.25)}
   const E=first?1:e;for(let i=0;i<16;i++)a.P[i]+=(T[i]-a.P[i])*(s.m==='crawl'&&i<2&&!first?min(1,E*3):E);a.rx=first?look[0]:a.rx+(look[0]-a.rx)*E*.6;const r=s.ry+(s.m==='climb'&&s.y<s.y0?PI:0);a.ry=first?r:a.ry+ang(r-a.ry)*E*.6;
   // on the back the feet go first
   const rx=a.rx,ry=a.ry;B.add(a.v,x,y,z,ry,rx,wet?.05*sin(t*.9+a.i):0,SH,0,a.P,a.suit);
   if(a.bag&&this.bag&&nb<24){const near=hypot(x-cam.x,z-cam.z)<220;if(near){const f=s.m==='bag'?.62:s.m==='float'?.34:s.m==='breast'?-.95:0,sx=-sin(ry),sz=-cos(ry);if(wet)this.bag.set(nb,x+sx*f+cos(ry)*(f<0?.35:0),tr.L+.05+(s.m==='float'?.1:0)+.02*sin(t*1.7+a.i),z+sz*f-sin(ry)*(f<0?.35:0),ry+.2*sin(t*.5+a.i),1,.06*sin(t*1.3+a.i),.1*sin(t+a.i));
      else if(s.m==='under')this.bag.set(nb,x,tr.L+.05,z,ry,1,0,0);else this.bag.set(nb,x+cos(ry)*.02-sx*.24,y-.26,z-sin(ry)*.02-sz*.24,ry,.9,PI/2,0);this.bag.color(nb,a.bag);nb++}}
   if(wet&&s.m!=='float'&&W?.wake){a.w=(a.w??a.i*.3)-dt;if(a.w<0&&hypot(x-cam.x,z-cam.z)<90){a.w=1.3;W.wake(x,z,s.m==='crawl'?.22:.12)}}}
  // paddle boards: two strokes a side
  const nB=[0,0];this.sups.forEach((q,i)=>{const[cx,cz,rx,rz,tl,v,a0,kind,who]=q;q.a=(q.a??a0);const cs=cos(tl),sn=sin(tl),u=rx*cos(q.a),w=rz*sin(q.a),du=-rx*sin(q.a),dw=rz*cos(q.a),dx=du*cs+dw*sn,dz=-du*sn+dw*cs,l=hypot(dx,dz)||1;q.a+=dt*v/l;const x=cx+u*cs+w*sn,z=cz-u*sn+w*cs,ry=Math.atan2(-dx,-dz),L=-.27+.02*sin(t*1.2+i),st=t*2.1+i*2,k=sin(st),lift=max(0,cos(st));this.board[kind]?.set(nB[kind],x,L+.06,z,ry,1,.015*sin(t*1.1+i),.03*k);this.board[kind]?.color(nB[kind]++,['#f4f1e6','#4fb0b8','#f0c537'][i%3]);
   const side=sin(t*.26+i*2)>0?1:-1,s=FOLK[who].size;const top=[-side*.04,1.42*s,-.42],bl=[side*.5,-.3+.42*lift,-.42+.5*k],d=[top[0]-bl[0],top[1]-bl[1],top[2]-bl[2]],n=hypot(...d),at=(a,b)=>[x+a*cos(ry)+b*sin(ry),z-a*sin(ry)+b*cos(ry)];
   put(1.45+.1*k,1.45+.1*k,.05,.05,.35,.35,.14,.1,-.28,-.24,.12,-.08,.16-.1*k,side*.15);const lo=side>0?1:0;T[lo]=.95-.25*k;T[4+lo]=.35;T[14]=.25;B.add(who,x,L+.135,z,ry,0,.02*k,0,0,T,SUIT[(i*3+1)%10]);
   const ln=1.98,b=[top[0]-d[0]/n*ln,top[1]-d[1]/n*ln,top[2]-d[2]/n*ln],P=at(b[0],b[2]);this.pad?.set(i,P[0],L+.135+b[1],P[1],ry,1,Math.atan2(d[2],d[1]),Math.asin(-d[0]/n));q.w=(q.w??0)-dt;if(q.w<0){q.w=1;W?.wake?.(x-sin(ry)*-1.4,z+cos(ry)*1.4,.25)}});
  this.board.forEach((f,i)=>f?.commit(nB[i]));this.pad?.commit(this.sups.length);this.bag?.commit(nb);B.end()},
 drops(dt){if(!this.dl)return;const O=this.O??=new THREE.Object3D();let n=0;for(const d of this.dr){if(d.a>3)continue;d.a+=dt;d.vy-=G*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.z+=d.vz*dt;if(d.y<d.L-.03){d.a=9;continue}O.position.set(d.x,d.y,d.z);O.scale.set(d.s,d.s*(1+min(1.6,abs(d.vy)*.3)),d.s);O.updateMatrix();this.drop.setMatrixAt(n++,O.matrix)}this.drop.count=n;this.drop.visible=n>0;this.dl=n>0;this.drop.instanceMatrix.needsUpdate=true},
 vapour(dt,ctx){const wd=.15+ctx.kit.U.wind.value*.5,day=.3+.7*(ctx.day??1);if(this.steam)for(const s of this.steam){s.t=(s.t??Math.abs(sin(s[0]*7))*1.5)-dt;if(s.t<0){s.t=3.2/s[3]/2;const q=this.puffs.find(q=>q.userData.a>1);if(q){q.position.set(s[0]+.1*sin(this.clock*9),s[1],s[2]+.1*cos(this.clock*7));q.userData.a=0;q.userData.s=s[4];q.visible=true}}}
  for(const q of this.puffs){const u=q.userData;if(u.a>1)continue;u.a+=dt/3.4;if(u.a>1){q.visible=false;continue}q.position.x+=dt*wd;q.position.z-=dt*wd*.4;q.position.y+=dt*.55*(1-u.a*.5);q.scale.setScalar(u.s*(.7+2.6*u.a));q.material.opacity=.85*(1-u.a)*min(1,u.a*7);q.material.color.setScalar(day)}}};
