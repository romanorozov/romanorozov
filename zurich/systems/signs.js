// Street name plates on the house corners, real house numbers, traffic signs, and the red, yellow, blue and white signposts.
import * as THREE from 'three';
import {patch} from '../js/kit.js';
const {min,max,abs,hypot,floor,atan2,sin,cos,PI}=Math,F='"Helvetica Neue",Helvetica,Arial,sans-serif',C=256,SW=2048,SH=1024,TW=2048,TH=1536,RH=64,CW=512,SLOTS=(TH/RH)*(TW/CW);
const BLUE='#17479a',hash=(x,z)=>{const h=sin(x*12.9898+z*78.233)*43758.5453;return h-floor(h)};
const CELL=['noentry','stop','give','prio','z30','z30end','park','oneway','ped','pedend','velo'];
const NUM='0123456789abcdefghijklmnopqrstuvwxyz',GW=46,GH=84,NY=512;
const STY=[{bg:'#b3202a',fg:'#fff',h:.17,icon:'bike'},{bg:'#fff',fg:'#111',h:.27},{bg:'#f6c400',fg:'#111',h:.15,icon:'walk'},{bg:'#0b56a4',fg:'#fff',h:.27}];
// ---- drawings ----
function bike(g,x,y,s,c){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle=c;g.lineWidth=.09;g.lineCap=g.lineJoin='round';g.beginPath();for(const q of[-.55,.55]){g.moveTo(q+.36,.2);g.arc(q,.2,.36,0,7)}g.moveTo(-.55,.2);g.lineTo(-.25,-.35);g.lineTo(.35,-.35);g.lineTo(0,.2);g.lineTo(-.55,.2);g.moveTo(0,.2);g.lineTo(-.3,-.5);g.moveTo(-.44,-.5);g.lineTo(-.16,-.5);g.moveTo(.55,.2);g.lineTo(.3,-.58);g.lineTo(.5,-.62);g.stroke();g.restore()}
function walker(g,x,y,s,c){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle=g.fillStyle=c;g.lineWidth=.17;g.lineCap=g.lineJoin='round';g.beginPath();g.arc(.06,-.76,.15,0,7);g.fill();g.beginPath();g.moveTo(.02,-.48);g.lineTo(-.04,.1);g.lineTo(.26,.42);g.lineTo(.3,.86);g.moveTo(-.04,.1);g.lineTo(-.16,.5);g.lineTo(-.42,.84);g.moveTo(.02,-.42);g.lineTo(.3,-.12);g.lineTo(.5,-.16);g.moveTo(0,-.42);g.lineTo(-.28,-.2);g.lineTo(-.34,.08);g.stroke();g.restore()}
function drawStatic(){const c=document.createElement('canvas');c.width=SW;c.height=SH;const g=c.getContext('2d');g.fillStyle='#8f9498';g.fillRect(0,0,SW,SH);
 const T=(s,x,y,z,col='#111',w=700,W)=>{g.font=`${w} ${z}px ${F}`;g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y,W)},circ=(r,col,x=128,y=128)=>{g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill()},poly=(p,col)=>{g.fillStyle=col;g.beginPath();p.forEach(q=>g.lineTo(...q));g.fill()};
 const zone=(top,end)=>{g.fillStyle='#fff';g.fillRect(24,0,208,256);g.strokeStyle='#111';g.lineWidth=3;g.strokeRect(31,7,194,242);const k=end?'#8a8d90':'#d0121b';if(top===30){circ(78,k,128,96);circ(58,'#fff',128,96);T('30',128,99,78,end?'#8a8d90':'#111')}else{circ(78,end?'#8a8d90':'#0b56a4',128,96);walker(g,104,98,50,'#fff');g.save();g.translate(158,112);g.scale(.72,.72);walker(g,0,0,50,'#fff');g.restore()}T('ZONE',128,213,46,end?'#8a8d90':'#111');if(end){g.lineWidth=7;g.strokeStyle='#111';g.beginPath();for(const o of[-14,0,14]){g.moveTo(44+o,240);g.lineTo(212+o,16)}g.stroke()}};
 const D={noentry(){circ(130,'#fff');circ(120,'#d0121b');g.fillStyle='#fff';g.fillRect(34,104,188,48)},
  stop(){g.fillStyle='#fff';g.fillRect(0,0,C,C);poly(Array.from({length:8},(_,i)=>[128+cos(PI/8+i*PI/4)*128,128+sin(PI/8+i*PI/4)*128]),'#c8141c');T('STOP',128,133,88,'#fff',700,196)},
  give(){g.fillStyle='#d0121b';g.fillRect(0,0,C,C);poly([[46,44],[210,44],[128,186]],'#fff')},
  prio(){g.fillStyle='#fff';g.fillRect(0,0,C,C);g.strokeStyle='#111';g.lineWidth=5;g.beginPath();[[128,8],[248,128],[128,248],[8,128]].forEach(q=>g.lineTo(...q));g.closePath();g.stroke();poly([[128,52],[204,128],[128,204],[52,128]],'#f8b800')},
  z30(){zone(30)},z30end(){zone(30,1)},ped(){zone(0)},pedend(){zone(0,1)},
  park(){g.fillStyle='#fff';g.fillRect(0,0,C,C);g.fillStyle='#0b56a4';g.fillRect(8,8,240,240);T('P',96,118,190,'#fff');g.fillStyle='#fff';g.fillRect(156,142,76,88);g.fillStyle='#0b56a4';g.fillRect(162,148,64,76);g.fillStyle='#fff';g.beginPath();g.arc(194,206,27,PI,0);g.fill();T('8',194,166,24,'#fff')},
  oneway(){g.fillStyle='#fff';g.fillRect(0,0,C,C);g.fillStyle='#0b56a4';g.fillRect(8,8,240,240);poly([[128,30],[196,112],[150,112],[150,226],[106,226],[106,112],[60,112]],'#fff')},
  velo(){g.fillStyle='#fff';g.fillRect(0,64,C,128);g.strokeStyle='#111';g.lineWidth=4;g.strokeRect(7,71,242,114);T('ausgenommen',128,94,30);bike(g,128,142,42,'#111')}};
 CELL.forEach((n,i)=>{g.save();g.translate((i%8)*C,(i>>3)*C);g.beginPath();g.rect(0,0,C,C);g.clip();D[n]();g.restore()});
 // house number glyphs, each on its own piece of blue; a plate is a row of them between two plain ends
 g.fillStyle=BLUE;g.fillRect(0,NY,SW,GH*2+8);[...NUM].forEach((s,i)=>T(s,(i+.5)*GW,NY+GH*.54,i>9?54:66,'#f6f6f2',700,GW-4));return c}
export default{id:'signs',order:46,
async init(ctx){this.ctx=ctx;const w=this.w=ctx.world,q=ctx.registry.models;for(const n of['stop','give_way'])q.delete(n); // the map has them in the middle of the road: they go to the roadside here
 this.x=this.z=1e9;this.dirty=true;this.t=0;this.cache=new Map();this.house=new Map();this.slots=new Map();
 const tex=c=>{const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.flipY=false;return t},mat=t=>patch(new THREE.MeshStandardMaterial({map:t,roughness:.68,envMapIntensity:.5}),{emit:'totalEmissiveRadiance+=diffuseColor.rgb*uNight*.16;'});
 const c=this.cv=document.createElement('canvas');c.width=TW;c.height=TH;this.g=c.getContext('2d');this.tex=tex(c);
 this.still=new THREE.Mesh(new THREE.BufferGeometry(),mat(tex(drawStatic())));this.names=new THREE.Mesh(new THREE.BufferGeometry(),mat(this.tex));this.still.castShadow=true;
 for(const m of[this.still,this.names]){m.frustumCulled=false;m.visible=false;m.receiveShadow=true;ctx.scene.add(m)}
 // the street net: arms at every junction
 const K=w.city,N=K.nodes,A=this.arm=new Map();for(const e of K.edges){const nm=K.names[e[5]]||'',cl=e[2];if(cl<2||cl>9&&!nm)continue;const P=[...N[e[0]],...e[6],...N[e[1]]],add=(i,p,o)=>{let x=p[2],z=p[3];for(let k=2;k<p.length;k+=2){x=p[k];z=p[k+1];if(hypot(x-p[0],z-p[1])>9)break}const l=hypot(x-p[0],z-p[1])||1;let L=A.get(i);L||A.set(i,L=[]);L.push({dx:(x-p[0])/l,dz:(z-p[1])/l,a:atan2(x-p[0],z-p[1]),nm,c:cl,w:e[3],one:e[4]&2?o:0,br:e[4]&1,p,len:0})};
  let l=0;for(let k=2;k<P.length;k+=2)l+=hypot(P[k]-P[k-2],P[k+1]-P[k-1]);const R=[];for(let k=P.length-2;k>=0;k-=2)R.push(P[k],P[k+1]);add(e[0],P,1);add(e[1],R,-1);for(const i of[e[0],e[1]])A.get(i).at(-1).len=l}
 const G=this.grid=new Map(),put=(x,z,o)=>{const k=floor(x/100)+'_'+floor(z/100);let L=G.get(k);L||G.set(k,L={n:[],h:[],p:[]});return L[o]};
 for(const[i,L]of A)if(L.length>1||L[0].len>70)put(...N[i],'n').push(i);
 w.onTile(()=>{this.dirty=true});this.adr=fetch(new URL('./signs-data.bin',import.meta.url)).then(async r=>JSON.parse(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).text())).then(d=>{for(const[s,L]of d.adr){let x=0,z=0;for(let i=0;i<L.length;i+=3){x+=L[i];z+=L[i+1];put(x/10,z/10,'h').push({x:x/10,z:z/10,s,n:String(L[i+2])})}}for(const p of d.posts)put(p[1],p[2],'p').push(p);this.dirty=true}).catch(e=>console.error('signs data',e))},
near(o,r){const L=[],{x,z}=this,a=floor((x-r)/100),b=floor((x+r)/100),c=floor((z-r)/100),d=floor((z+r)/100);for(let i=a;i<=b;i++)for(let j=c;j<=d;j++){const g=this.grid.get(i+'_'+j);if(g)L.push(...g[o])}return L},
loaded(x,z,r=30){for(const a of[-r,r])for(const b of[-r,r])if(this.w.tiles.get(floor((x+a)/250)+'_'+floor((z+b)/250))?.state!==1)return false;return true},
// a free spot for a pole beside an arm: s metres along it, side 1 = right of someone leaving the junction
spot(a,s,side){const w=this.w,p=a.p;for(let t=0;t<4;t++,s+=2.6){let k=0,i=2,x,z,dx,dz,l;for(;i<p.length;i+=2){dx=p[i]-p[i-2];dz=p[i+1]-p[i-1];l=hypot(dx,dz)||1;if(k+l>=s)break;k+=l}if(i>=p.length)return null;dx/=l;dz/=l;const o=a.w/2+.45;x=p[i-2]+dx*(s-k)-dz*o*side;z=p[i-1]+dz*(s-k)+dx*o*side;const q={x,z};if(w.collide(q,.3)){x=q.x;z=q.z}
   const st=w.street(x,z,9,e=>e.c<=8||e.c===10);if(st&&st.d<st.w/2+.18)continue;if(w.wall(x,z,.2))continue;return{x,z,y:w.ground(x,z),dx,dz}}return null},
free(x,z){return!(this.ctx.scatter?.skip||[]).some(s=>hypot(s.x-x,s.z-z)<s.r)},
pts(k,x,z,r){const w=this.w;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const P=w.tiles.get((floor(x/250)+a)+'_'+(floor(z/250)+b))?.pts;if(P)for(let i=0;i<P.length;i+=6)if(P[i]===k&&hypot(P[i+1]-x,P[i+3]-z)<r)return true}return false},
// ---- what belongs to one junction; worked out once ----
junction(i){const w=this.w,A=this.arm.get(i),[jx,jz]=w.city.nodes[i],O=[],rd=A.filter(a=>a.c<=9&&!(a.c===8&&!a.nm)),names=[...new Set(A.filter(a=>a.nm&&!a.br&&a.c<14).map(a=>a.nm))];
 const pole=(s,ry,list)=>{if(s)O.push({k:'t',x:s.x,y:s.y,z:s.z,ry,s:list})};
 if(names.length>1){const done={};for(const a of A){if(!a.nm||a.br||a.c>13||a.len<9)continue;const big=max(...A.filter(b=>b!==a&&abs(b.dx*a.dz-b.dz*a.dx)>.5).map(b=>b.w),4);
   for(const sd of[1,-1]){if((done[a.nm]||0)>1)break;const nx=-a.dz*sd,nz=a.dx*sd,s=big/2+4.5,px=jx+a.dx*s,pz=jz+a.dz*s,h=w.wall(px+nx*(a.w/2+1),pz+nz*(a.w/2+1),8.5,{x:px,z:pz});if(!h||abs(h.nx*a.dx+h.nz*a.dz)>.45||h.nx*nx+h.nz*nz>0)continue;
    const W=min(2,a.nm.length*.125+.3),m=W/2+.22;if(h.width<W+.8)continue;const ux=(h.bx-h.ax)/h.width,uz=(h.bz-h.az)/h.width,t=max(m,min(h.width-m,(jx-h.ax)*ux+(jz-h.az)*uz)),x=h.ax+ux*t,z=h.az+uz*t;if(hypot(x-jx,z-jz)>21)continue;
    done[a.nm]=(done[a.nm]||0)+1;O.push({k:'n',x:x+h.nx*.05,z:z+h.nz*.05,y:w.ground(x+h.nx*.5,z+h.nz*.5)+3.12,ry:h.ry,nm:a.nm})}}
  // no house at the corner: the names go on a pole
  const rest=[...new Set(rd.filter(a=>a.nm&&!a.br&&!done[a.nm]&&a.len>16).map(a=>a.nm))].slice(0,2);if(rest.length){const a=rd.find(a=>a.nm===rest[0]),s=this.spot(a,max(...rd.map(b=>b.w))/2+1.2,-1);if(s)O.push({k:'p',x:s.x,y:s.y,z:s.z,L:rest.map(n=>[n,rd.find(b=>b.nm===n).a])})}}
 const main=rd.filter(a=>a.c<=4),big=max(...rd.map(a=>a.w),0),lights=main.length>1&&this.pts(9,jx,jz,20);
 for(const a of rd){if(a.br)continue;const back=atan2(-a.dx,-a.dz),R=big/2+2.6;
  if(a.c>=5&&a.c<=7&&a.len>9){
   if(main.length>1){if(a.one>=0){const s=this.spot(a,R+1,1);if(s)pole(s,back,a.one===1&&rd.length>2?['z30','oneway']:['z30'])}
    if(a.one<=0&&!lights&&!this.pts(19,jx,jz,18)){const s=this.spot(a,R,-1);if(s)pole(s,a.a,['give'])}}
   else if(a.one===1&&rd.length>2&&hash(jx,jz)<.5)pole(this.spot(a,R,1),back,['oneway']);
   if(a.one===-1&&rd.length>2&&rd.some(b=>b!==a&&b.one<=0)&&!this.twin(a)){const s=this.spot(a,R-1,1);if(s)pole(s,back,a.c>5?['noentry','velo']:['noentry'])}
   if(a.len>42&&a.c>5&&a.p[0]+a.p[1]<a.p.at(-2)+a.p.at(-1)&&hash(a.p[0],a.p.at(-1))<.55&&!(jx>40&&jx<640&&jz>-600&&jz<520)){const s=this.spot(a,a.len*.5,1);if(s)pole(s,atan2(-s.dx,-s.dz),['park'])}}
  if(a.c===9&&a.nm&&a.len>9&&rd.some(b=>b.c<=7)){const s=this.spot(a,R-1,1);if(s)pole(s,back,['ped'])}
  if(a.c<=3&&a.one>=0&&rd.some(b=>b.c>4)&&main.length>1&&a.len>30&&hash(jx,jz)<.3)pole(this.spot(a,R+3,1),back,['prio'])}
 return O},
twin(a){const p=a.p,m=(p.length>>2)*2,x=(p[m]+p[m-2])/2,z=(p[m+1]+p[m-1])/2,s=this.w.street(x,z,20,e=>{if(e.name!==a.nm||!(e.f&2))return false;const q=e.p;for(let i=0;i+3<q.length;i+=2){const dx=q[i+2]-q[i],dz=q[i+3]-q[i+1],t=max(0,min(1,((x-q[i])*dx+(z-q[i+1])*dz)/(dx*dx+dz*dz||1)));if(hypot(q[i]+dx*t-x,q[i+1]+dz*t-z)<1.5)return false}return true});return!!s},
// a stop or give way sign the map knows: from the road to its right edge, facing those who drive to the junction
mapped(k,x,z){const s=this.w.street(x,z,12,e=>e.c<=8);if(!s)return[];let b=null,bd=45;for(const i of this.near('n',290)){const n=this.w.city.nodes[i],d=hypot(n[0]-x,n[1]-z);if(d<bd&&this.arm.get(i).length>2){bd=d;b=n}}let{dx,dz}=s;if(b&&(b[0]-x)*dx+(b[1]-z)*dz<0){dx=-dx;dz=-dz}const o=s.w/2+.45,q={x:s.x-dz*o,z:s.z+dx*o};this.w.collide(q,.3);const st=this.w.street(q.x,q.z,9,e=>e.c<=8);if(st&&st.d<st.w/2+.1)return[];return[{k:'t',x:q.x,z:q.z,y:this.w.ground(q.x,q.z),ry:atan2(-dx,-dz),s:[k===19?'stop':'give']}]},
number(h){const w=this.w,st=w.street(h.x,h.z,60,e=>e.name===h.s)||w.street(h.x,h.z,25);if(!st)return[];const q=w.wall(h.x,h.z,16,st);if(!q||q.width<1.6||(q.nx*(st.x-q.x)+q.nz*(st.z-q.z))<.6*hypot(st.x-q.x,st.z-q.z))return[]; // not on a side wall
 if(!q||q.width<1.6)return[];const W=(h.n.length+.7)*.115,t=max(W/2+.25,min(q.width-W/2-.25,q.q*q.width+.95)),ux=(q.bx-q.ax)/q.width,uz=(q.bz-q.az)/q.width,x=q.ax+ux*t,z=q.az+uz*t;return[{k:'h',x:x+q.nx*.045,z:z+q.nz*.045,y:w.ground(x+q.nx*.5,z+q.nz*.5)+2.3,ry:q.ry,n:h.n,s:h.s}]},
// signposts stand at the corner with the most room
post(p){const i=this.near('n',290).map(i=>[hypot(this.w.city.nodes[i][0]-p[1],this.w.city.nodes[i][1]-p[2]),i]).sort((a,b)=>a[0]-b[0])[0];if(!i||i[0]>2)return[];const A=this.arm.get(i[1]);let s=null;const big=max(...A.map(a=>a.w));for(const a of[...A].sort((a,b)=>b.w-a.w))for(const sd of[1,-1])s=s||(a.br?null:this.spot(a,big/2+1.6,sd));return s?[{k:'w',x:s.x,y:s.y,z:s.z,t:p[0],B:p[3]}]:[]},
// ---- text slots ----
slot(txt,st){const k=st+'|'+txt;let s=this.slots.get(k);if(s){s.use=this.run;return s}let i=this.slots.size;if(i>=SLOTS){let o=null;for(const[q,v]of this.slots)if(v.use<this.run-1&&(!o||v.use<o[1].use))o=[q,v];if(!o)return null;this.slots.delete(o[0]);i=o[1].i}
 const g=this.g,x=(i%(TW/CW))*CW,y=floor(i/(TW/CW))*RH,S=st<0?{bg:BLUE,fg:'#f7f7f3'}:STY[st],[a,b]=txt.split('|'),ic=S.icon?56:0,sz=st<0?42:40;g.save();g.beginPath();g.rect(x,y,CW,RH);g.clip();g.fillStyle=S.bg;g.fillRect(x,y,CW,RH);g.font=`${st===2?600:700} ${sz}px ${F}`;g.textBaseline='middle';g.textAlign='left';
 const full=b?a+'   '+b:a,pad=st<0?22:44,tw=min(g.measureText(full).width,CW-pad*2-ic),W=max(st<0?0:st===2?430:S.icon?360:300,tw+pad*2+ic),x0=x+(W-tw-ic)/2;g.fillStyle=S.fg;g.fillText(full,x0+ic,y+RH/2+2,tw+1);if(S.icon==='bike')bike(g,x0+20,y+33,22,S.fg);if(S.icon==='walk')walker(g,x0+16,y+33,25,S.fg);
 if(st===1||st===3){g.fillStyle=S.fg;g.fillRect(x,y+2,CW,2.5);g.fillRect(x,y+RH-4.5,CW,2.5)}g.restore();this.fresh=true;s={i,x,y,W,use:this.run};this.slots.set(k,s);return s},
*rebuild(){const w=this.w,{x:fx,z:fz}=this,O=[],R=230,run=++this.run;const get=(k,x,z,f)=>{let o=this.cache.get(k);if(!o){if(!this.loaded(x,z))return null;this.cache.set(k,o=f())}return o};
 let miss=0;for(const i of this.near('n',R)){const[x,z]=w.city.nodes[i];if(hypot(x-fx,z-fz)>R)continue;const o=get('n'+i,x,z,()=>this.junction(i));o?O.push(...o):miss++;yield}
 for(const t of w.tiles.values()){const P=t.pts;if(!P)continue;for(let i=0;i<P.length;i+=6)if((P[i]===19||P[i]===20)&&hypot(P[i+1]-fx,P[i+3]-fz)<R){const o=get('m'+P[i+1]+','+P[i+3],P[i+1],P[i+3],()=>this.mapped(P[i],P[i+1],P[i+3]));o&&O.push(...o);yield}}
 for(const p of this.near('p',R)){const o=get('p'+p[0]+p[1]+p[2],p[1],p[2],()=>this.post(p));o&&O.push(...o);yield}
 for(const h of this.near('h',85)){if(hypot(h.x-fx,h.z-fz)>85)continue;const o=get('h'+h.x+','+h.z+h.n,h.x,h.z,()=>this.number(h));o&&O.push(...o);yield}
 // nearest first; things that would sit on each other or repeat themselves are left out
 for(const o of O)o.d=hypot(o.x-fx,o.z-fz)*(o.k==='w'?.5:1);const rank={w:0,t:1,n:2,p:3,h:4};O.sort((a,b)=>rank[a.k]-rank[b.k]||a.x-b.x||a.z-b.z);const keep=[],G=new Map();for(const o of O){if(!this.free(o.x,o.z)&&o.k!=='n'&&o.k!=='h')continue;let ok=true;const gx=floor(o.x/30),gz=floor(o.z/30);for(let a=-1;a<=1&&ok;a++)for(let b=-1;b<=1&&ok;b++)for(const q of G.get((gx+a)+'_'+(gz+b))||[]){const d=hypot(q.x-o.x,q.z-o.z);if(o.k==='h'?q.k==='h'&&d<(q.n===o.n&&q.s===o.s?12:.7):q.k==='h'?false:o.k==='n'?q.k==='n'&&(d<1.9&&abs(q.y-o.y)<.5&&cos(q.ry-o.ry)>.5||q.nm===o.nm&&d<15):o.k==='p'?q.k==='p'&&d<22||q.k==='n'&&d<14&&o.L.some(l=>l[0]===q.nm)||d<1&&q.k!=='n':q.k!=='n'&&(d<1.5||o.k==='t'&&q.k==='t'&&o.s[0]===q.s[0]&&(d<9&&cos(q.ry-o.ry)>.3||o.s[0]==='ped'&&d<28))){ok=false;break}}if(!ok)continue;keep.push(o);const k=gx+'_'+gz;let L=G.get(k);L||G.set(k,L=[]);L.push(o)}yield;
 keep.sort((a,b)=>a.d-b.d);
 const buf=()=>({p:[],n:[],u:[]}),S=buf(),T=buf();
 // a flat shape: outline in metres (counter-clockwise), uv per corner; local x to the right, y up, facing ry
 const shape=(B,o,ry,P,uv,z=0,bulge=0)=>{const c=cos(ry),s=sin(ry),v=P.map(([x,y])=>[o.x+x*c+z*s,o.y+y,o.z-x*s+z*c]);let mx=0,my=0;for(const q of P){mx+=q[0]/P.length;my+=q[1]/P.length}const n=P.map(([x,y])=>{const a=(x>mx?1:-1)*bulge,b=(y>my?1:-1)*bulge,l=hypot(a,b,1);return[(a*c+s)/l,b/l,(-a*s+c)/l]});for(let i=1;i+1<P.length;i++)for(const k of[0,i,i+1]){B.p.push(...v[k]);B.n.push(...n[k]);B.u.push(...uv[k])}},
 rect=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]],ruv=(a,b,c,d,w,h)=>[[a/w,d/h],[c/w,d/h],[c/w,b/h],[a/w,b/h]],GREY=[1800/SW,900/SH],grey=n=>Array(n).fill(GREY),
 edge=(B,o,ry,P,t,uv)=>{const c=cos(ry),s=sin(ry),at=([x,y],z)=>[o.x+x*c+z*s,o.y+y,o.z-x*s+z*c];P.forEach((a,i)=>{const b=P[(i+1)%P.length],nx=b[1]-a[1],ny=a[0]-b[0],l=hypot(nx,ny)||1,n=[nx/l*c,ny/l,-nx/l*s],q=[at(a,0),at(a,-t),at(b,-t),at(b,0)];for(const k of[0,1,2,0,2,3]){B.p.push(...q[k]);B.n.push(...n);B.u.push(...uv)}})},
 post=(o,h,r=.032)=>{for(let i=0;i<8;i++){const a=i*PI/4,b=a+PI/4,q=[[a,-.3],[b,-.3],[b,h],[a,h]].map(([e,y])=>[o.x+sin(e)*r,o.y+y,o.z+cos(e)*r,sin(e),cos(e)]);for(const k of[0,1,2,0,2,3]){S.p.push(q[k][0],q[k][1],q[k][2]);S.n.push(q[k][3],0,q[k][4]);S.u.push(...GREY)}S.p.push(o.x,o.y+h+.015,o.z,q[3][0],q[3][1],q[3][2],q[2][0],q[2][1],q[2][2]);S.n.push(0,1,0,0,1,0,0,1,0);S.u.push(...GREY,...GREY,...GREY)}};
 const plate=(o,ry,nm,y,dbl)=>{const s=this.slot(nm,-1);if(!s)return;const H=.235,W=s.W/RH*H,P=rect(-W/2,y-H/2,W/2,y+H/2),uv=ruv(s.x+1,s.y+1,s.x+s.W-1,s.y+RH-1,TW,TH),b=[(s.x+5)/TW,(s.y+5)/TH];shape(T,o,ry,P,uv,dbl?.045:0,.07);if(dbl){shape(T,o,ry+PI,P,uv,.045,.07);const e={x:o.x+sin(ry)*.045,y:o.y,z:o.z+cos(ry)*.045};edge(T,e,ry,P,.09,b)}else edge(T,o,ry,P,.03,b)};
 const RND=n=>Array.from({length:n},(_,i)=>{const a=(i+.5)*2*PI/n;return[-sin(a),cos(a)]}),DISC=RND(20),OCT=RND(8),FORM={noentry:[DISC,.3],stop:[OCT,.31/cos(PI/8)*.96],give:[[[0,-.9],[1,.82],[-1,.82]],.36],prio:[[[0,-1],[1,0],[0,1],[-1,0]],.35],z30:[rect(-.81,-1,.81,1),.38],ped:[rect(-.81,-1,.81,1),.38],park:[rect(-1,-1,1,1),.24],oneway:[rect(-1,-1,1,1),.24],velo:[rect(-1,-.5,1,.5),.24]};
 const sign=(o,n,y)=>{const[sh,r]=FORM[n],put=(n,ry,f)=>{const i=CELL.indexOf(n),cx=(i%8+.5)*C,cy=((i>>3)+.5)*C,k=C/2-1.5,uv=sh.map(([a,b])=>[(cx+a*k)/SW,(cy-b*k)/SH]),P=sh.map(([a,b])=>[a*r,y+b*r]);shape(S,o,ry,P,uv,f)};put(n,o.ry,.05);const P=sh.map(([a,b])=>[a*r,y+b*r]),e={x:o.x+sin(o.ry)*.05,y:o.y,z:o.z+cos(o.ry)*.05};edge(S,e,o.ry,P,.016,GREY);
  const M=sh.map(([a,b])=>[-a,b]).reverse();if(n==='z30'||n==='ped')shape(S,o,o.ry+PI,M.map(([a,b])=>[a*r,y+b*r]),M.map(([a,b])=>{const i=CELL.indexOf(n+'end');return[((i%8+.5)*C+a*126)/SW,(((i>>3)+.5)*C-b*126)/SH]}),.04);else shape(S,o,o.ry+PI,M.map(([a,b])=>[a*r,y+b*r]),grey(M.length),-.034);return r*(sh===DISC||sh===OCT?1:max(...sh.map(q=>q[1])))};
 let c=0;for(const o of keep){if(++c%12===0)yield;
  if(o.k==='n')plate(o,o.ry,o.nm,0);
  else if(o.k==='h'){const H=.2,g=.112,L=[...o.n],W=g*L.length,e=.045,y=NY,q=(x0,x1,a,b)=>shape(S,o,o.ry,rect(x0,-H/2,x1,H/2),ruv(a,y+2,b,y+GH-2,SW,SH),0,.05);const X=1950;q(-W/2-e,-W/2,X,X+8);q(W/2,W/2+e,X,X+8);L.forEach((s,i)=>{const k=NUM.indexOf(s);q(-W/2+i*g,-W/2+(i+1)*g,k*GW+1,(k+1)*GW-1)});edge(S,o,o.ry,rect(-W/2-e,-H/2,W/2+e,H/2),.03,[X/SW,(y+20)/SH])}
  else if(o.k==='p'){post(o,2.3+o.L.length*.27);o.L.forEach(([n,a],i)=>plate(o,a+PI/2,n,2.42+i*.27,1))}
  else if(o.k==='t'){const big=o.s[0],h=big==='park'||big==='oneway'?2.35:2.45,r=sign(o,big,h+.05);let y=h+.05-FORM[big][1]*(big==='give'?.9:1);for(const n of o.s.slice(1)){const q=FORM[n][1]*(n==='velo'?.5:1);y-=q+.03;sign(o,n,y);y-=q}post(o,h+.05+r-.02)}
  else if(o.k==='w'){let y=o.t===2?2.5:2.75;const L=[...o.B].sort((a,b)=>b[2]-a[2]);const H0=L.map(b=>STY[b[2]?3:o.t].h+.035);post(o,y+H0.reduce((a,b)=>a+b,0)-.02,o.t===1?.045:.032);L.slice().reverse().forEach(b=>{const st=b[2]?3:o.t,s=this.slot(b[0].join('|').replace('.',','),st);if(!s)return;const H=STY[st].h,W=s.W/RH*H,tip=H*.5/W,c=y+H/2,tilt=b[1]-PI/2;
    // the board starts behind the post and points down its street; both sides can be read
    const f=.06,X=[0,1-tip,1,1-tip,0],Y=[-.5,-.5,0,.5,.5],P=X.map((x,i)=>[x*W-f*2,c+Y[i]*H]),uv=X.map((x,i)=>[(s.x+1+x*(s.W-2))/TW,(s.y+RH/2-Y[i]*(RH-2))/TH]),M=P.map(([x,y])=>[-x,y]).reverse(),uw=X.map((x,i)=>[(s.x+1+(1-x)*(s.W-2))/TW,(s.y+RH/2-Y[i]*(RH-2))/TH]).reverse();shape(T,o,tilt,P,uv,.05);shape(T,o,tilt+PI,M,uw,.05);edge(T,{x:o.x+sin(tilt)*.05,y:o.y,z:o.z+cos(tilt)*.05},tilt,P,.1,[(s.x+3)/TW,(s.y+10)/TH]);y+=H+.035})}}
 yield;for(const[m,B]of[[this.still,S],[this.names,T]]){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(B.p),3));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(B.n),3));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(B.u),2));m.geometry.dispose();m.geometry=g;m.visible=B.p.length>0;yield}
 if(this.fresh){this.fresh=false;this.tex.needsUpdate=true}this.list=keep;if(miss)this.dirty=true},
run:0,
update(dt,ctx){this.t+=dt;if(this.job){const t=performance.now();do{if(this.job.next().done){this.job=null;break}}while(performance.now()-t<(ctx.cfg?.shot?12:1.6));return}
 const f=ctx.focus,d=hypot(f.x-this.x,f.z-this.z);if(d>32||this.dirty&&this.t>.6){this.t=0;this.dirty=false;this.x=f.x;this.z=f.z;this.job=this.rebuild()}}};
