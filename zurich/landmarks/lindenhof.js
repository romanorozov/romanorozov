// Lindenhof: gravel terrace, the Hedwig fountain, two giant chessboards where famous games are really played, boules, the door of the lodge.
import * as P from '../models/fountains-parts.js';
import {Crowd} from '../models/pedestrians.js';
const {sin,cos,PI,hypot,atan2,min,max,floor}=Math,X=242,Z=9,S='#b9b2a0',S2='#a49c89';
const ell=(b,T,x,y,z,rx,ry,rz,c,m='stone',s=10)=>b.geo(new T.SphereGeometry(1,s,Math.ceil(s*.7)),c,m,new T.Matrix4().makeScale(rx,ry,rz).setPosition(x,y,z));
// ---- ground: the terrain's own triangles cut to a convex outline (clockwise on the map)
const TERRACE=[[-2,-32],[5.7,-34.4],[16.6,-30.9],[30.4,-26.2],[41.9,-9.9],[43.6,-2.1],[45.5,8.8],[47.2,20.3],[48.1,28.6],[42,32],[31,32.3],[8.9,33.2],[3,33.4],[.5,20]];
const PITCH=[[18.6,24.2],[31.4,24.2],[31.4,27.8],[18.6,27.8]];
function gravel(b,Y,poly,up,col){const q=2.5,xs=poly.map(p=>p[0]+X),zs=poly.map(p=>p[1]+Z);
 for(let x=floor(min(...xs)/q)*q;x<max(...xs);x+=q)for(let z=floor(min(...zs)/q)*q;z<max(...zs);z+=q){const v=(a,c)=>[x+a-X,Y(x+a-X,z+c-Z)+up,z+c-Z];
  for(let t of[[v(0,0),v(0,q),v(q,0)],[v(q,0),v(0,q),v(q,q)]]){for(let i=0;i<poly.length&&t.length;i++){const A=poly[i],B=poly[(i+1)%poly.length],d=p=>(B[0]-A[0])*(p[2]-A[1])-(B[1]-A[1])*(p[0]-A[0]),o=[];
    t.forEach((p,k)=>{const n=t[(k+1)%t.length],e=d(p),f=d(n);if(e>=0)o.push(p);if(e>=0!==f>=0){const s=e/(e-f);o.push(p.map((c,j)=>c+(n[j]-c)*s))}});t=o}
   for(let i=1;i<t.length-1;i++)b.face([t[0],t[i],t[i+1]],col,'gravel')}}}
let GM;const gravelMat=kit=>GM??=kit.patch(new kit.THREE.MeshStandardMaterial({vertexColors:true,roughness:1,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),{color:'{float f=clamp(1.3-length(fwidth(wp.xz))*20.,0.,1.);diffuseColor.rgb*=.84+.2*n3(wp*.5)+f*(.44*n3(wp*42.)-.22)+.1*n3(wp*6.);float lf=smoothstep(.8,.84,n3(vec3(wp.xz*17.,3.)))*smoothstep(.45,.75,n3(vec3(wp.xz*.6,9.)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.22,.07),lf*.75*f);diffuseColor.rgb*=1.-.3*uWet;}'});
// ---- the fountain
function hedwig(b,T){const A=S,B2='#aca592';
 const O=(p,q,r0,r1,c=A,s=10)=>{const a=new T.Vector3(...p),e=new T.Vector3(...q),d=e.clone().sub(a);b.geo(new T.CylinderGeometry(r1,r0,d.length(),s),c,'stone',new T.Matrix4().compose(a.add(e).multiplyScalar(.5),new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize()),new T.Vector3(1,1,1)));b.sphere(...q,r1,c,'stone',8)};
 // long skirt with folds, weight on one leg
 b.lathe(0,0,0,[[.31,0],[.29,.1],[.25,.45],[.215,.8],[.17,1.02]],A,'stone',20);for(let i=0;i<14;i++){const a=i/14*2*PI+.1,k=i%3?0:.02;O([sin(a)*(.31+k),.01,cos(a)*(.3+k)],[sin(a)*.18,.96,cos(a)*.17],.038,.016,i%2?A:B2,6)}
 ell(b,T,.1,.62,.17,.1,.16,.1,A);for(const s of[-1,1])ell(b,T,s*.1,.035,.31,.05,.04,.1,B2);
 // cuirass, belt, shoulder plates
 b.lathe(0,.94,0,[[.2,0],[.215,.05],[.17,.16],[.165,.24],[.205,.4],[.195,.5],[.09,.57],[.07,.68]],A,'stone',18);b.lathe(0,.97,0,[[.2,0],[.225,.03],[.2,.06]],B2,'stone',18);for(let i=0;i<10;i++)b.at(sin(i*.628)*.2,.8,cos(i*.628)*.2,i*.628,()=>b.box(0,0,0,.11,.17,.02,i%2?A:B2,'stone'));
 for(const s of[-1,1]){ell(b,T,s*.075,1.3,.13,.075,.07,.065,A);ell(b,T,s*.235,1.4,0,.105,.09,.105,B2)}
 // right hand on the lance, left on the shield
 O([-.25,1.38,0],[-.42,1.16,.08],.066,.054);O([-.42,1.16,.08],[-.43,1.42,.27],.054,.042);ell(b,T,-.43,1.44,.28,.055,.05,.055,A);
 b.cyl(-.43,0,.28,.02,.018,2.45,'#6d685c','stone',8);b.spire(-.43,2.45,.28,.045,.26,'#7d8478','metal',4);
 O([.25,1.38,0],[.4,1.12,.02],.066,.054);O([.4,1.12,.02],[.35,.98,.23],.054,.042);ell(b,T,.35,.97,.25,.055,.04,.055,A);b.at(.36,.52,.3,.12,()=>{const o=[[-.27,.32],[-.27,-.06],[-.18,-.25],[0,-.38],[.18,-.25],[.27,-.06],[.27,.32]];b.slab(o.map(p=>[p[0]*1.12,p[1]*1.1]),0,.05,B2,'stone').slab(o,.012,.03,'#c3bcaa','stone').slab([o[0],o[1],o[2],o[3]],.03,.03,'#979080','stone')});
 // head, plait, helmet with crest
 ell(b,T,0,1.7,.01,.092,.122,.105,A,'stone',14);ell(b,T,0,1.69,.115,.016,.028,.022,A);for(const s of[-1,1]){ell(b,T,s*.036,1.725,.1,.014,.008,.01,'#7a7465');b.tube([[s*.07,1.7,-.05],[s*.12,1.52,.04],[s*.1,1.3,.15]],.028,B2,'stone',7,true)}ell(b,T,0,1.643,.103,.026,.009,.012,'#8f8776');
 b.dome(0,1.755,-.005,.125,B2,'stone',18,1.05);b.cyl(0,1.735,-.005,.15,.128,.035,B2,'stone',18);b.tube([[0,1.8,.12],[0,1.92,.05],[0,1.91,-.07],[0,1.74,-.15],[0,1.6,-.17]],.032,A,'stone',7,true);
 b.lathe(0,-.09,0,[[.42,0],[.42,.09],[.0,.095]],B2,'stone',20)}
function fountain(B,kit,winter){const T=kit.THREE,R=kit.rng('hedwig'),o=P.ngon(8,2.25);
 P.loft(B,P.inset(o,-.5),[[0,-.7],[0,.1],[.03,.13],[1,.13]],'#968f7f');
 B.at(0,.13,0,()=>{const q=P.basin(B,o,.82,.2,S,{foot:-.1});P.pool(B,q,.7,[0,1.02],1);
  B.box(0,0,0,.98,.95,.98,S2,'stone').box(0,.95,0,1.1,.1,1.1,S,'stone');B.box(0,1.05,0,.74,1.5,.74,S,'stone').box(0,2.55,0,.86,.07,.86,S2,'stone').box(0,2.62,0,.98,.12,.98,S,'stone');
  for(let i=0;i<4;i++)B.at(0,0,0,i*PI/2,()=>{B.box(0,1.2,.372,.5,1.2,.025,S2,'stone');if(i%2===0){P.mask(B,0,.8,.5,0,.12,'#8f8a7c');P.spout(B,0,.76,.58,0,.3,.05);P.jet(B,0,.71,.88,0,.75,.7,.015);P.grate(B,0,.83,1.4,1.3);if(winter)P.icicles(B,0,.72,.7,.2,6,R)}});
  B.at(0,1.86,.39,()=>P.shield(B,0,0,0,.36));
  B.at(0,2.83,0,()=>hedwig(B,T),1.08)})}
// ---- chess
const Q=.56,GAMES=['e2e4 e7e5 g1f3 d7d6 d2d4 c8g4 d4e5 g4f3 d1f3 d6e5 f1c4 g8f6 f3b3 d8e7 b1c3 c7c6 c1g5 b7b5 c3b5 c6b5 c4b5 b8d7 e1c1a1d1 a8d8 d1d7 d8d7 h1d1 e7e6 b5d7 f6d7 b3b8 d7b8 d1d8', // Morphy, Paris opera 1858
 'e2e4 e7e5 f2f4 e5f4 f1c4 d8h4 e1f1 b7b5 c4b5 g8f6 g1f3 h4h6 d2d3 f6h5 f3h4 h6g5 h4f5 c7c6 g2g4 h5f6 h1g1 c6b5 h2h4 g5g6 h4h5 g6g5 d1f3 f6g8 c1f4 g5f6 b1c3 f8c5 c3d5 f6b2 f4d6 c5g1 e4e5 b2a1 f1e2 b8a6 f5g7 e8d8 f3f6 g8f6 d6e7'].map(s=>s.split(' ')); // Anderssen, London 1851
const BOARDS=[{x:10.4,z:-5.2,ry:.1,who:[13,21],watch:[7,14]},{x:9.8,z:5.6,ry:-.06,who:[2,23],watch:[3,12]}];
const sq=s=>[(s.charCodeAt(0)-97-3.5)*Q,(3.5-(+s[1]-1))*Q];
function piece(kit,t){const b=new kit.Builder(),W='#ffffff',L=p=>b.lathe(0,0,0,p,W,'paint',12),foot=[[0,0],[.19,0],[.19,.05],[.16,.09],[.165,.12]];
 if(t==='p'){L([...foot,[.09,.18],[.065,.29],[.11,.32],[.06,.34],[0,.35]]);b.sphere(0,.4,0,.098,W,'paint',10)}
 if(t==='r'){L([...foot,[.115,.2],[.1,.4],[.15,.44],[.15,.5],[.1,.5],[0,.47]]);b.ring(6,.125,()=>b.box(0,.49,0,.08,.065,.05,W,'paint'))}
 if(t==='b'){L([...foot,[.1,.2],[.065,.42],[.12,.45],[.06,.48],[.095,.56],[.06,.66],[0,.71]]);b.sphere(0,.72,0,.03,W,'paint',8)}
 if(t==='q'){L([...foot,[.11,.22],[.07,.5],[.13,.54],[.07,.57],[.13,.73],[.09,.71],[0,.74]]);b.ring(8,.115,()=>b.sphere(0,.735,0,.022,W,'paint',6));b.sphere(0,.77,0,.04,W,'paint',10)}
 if(t==='k'){L([...foot,[.115,.22],[.078,.54],[.14,.58],[.075,.61],[.125,.77],[.1,.8],[0,.83]]);b.box(0,.82,0,.032,.14,.032,W,'paint').box(0,.872,0,.1,.032,.034,W,'paint')}
 if(t==='n'){L([...foot,[.13,.17],[.12,.2],[0,.21]]);b.at(0,0,0,PI/2,()=>{b.slab([[-.12,.19],[.12,.19],[.1,.3],[.045,.37],[.12,.35],[.19,.36],[.205,.42],[.12,.52],[.05,.59],[.02,.65],[-.02,.59],[-.1,.52],[-.14,.38]],.05,.1,W,'paint');b.slab([[-.1,.2],[.09,.2],[.03,.36],[.1,.42],[.03,.53],[-.07,.48],[-.11,.36]],.075,.15,W,'paint')})}
 return b.geometries().paint}
const setup=()=>{const L=[];for(const[r,row]of[[0,'rnbqkbnr'],[1,'pppppppp'],[6,'pppppppp'],[7,'rnbqkbnr']])[...row].forEach((t,f)=>{const s=String.fromCharCode(97+f)+(r+1),[x,z]=sq(s);L.push({t,c:r>3?1:0,s,x,z,y:0,home:s,out:0})});return L};
/** walk list for a move: {to:[x,z]} walks, {to,take:piece} carries it there */
function plan(g){const m=GAMES[g.i][g.n],W=[],c=g.n%2,find=s=>g.P.find(p=>p.s===s&&!p.out),off=()=>{const k=g.lost[c]++;return[(c?1:-1)*(k<8?2.75:3.1),(c?-1:1)*(1.9-k%8*.45)]};
 const v=find(m.slice(2,4));if(v)W.push({p:v,to:off(),out:1});W.push({p:find(m.slice(0,2)),to:sq(m.slice(2,4)),s:m.slice(2,4)});if(m.length>4)W.push({p:find(m.slice(4,6)),to:sq(m.slice(6,8)),s:m.slice(6,8)});return W}
const drop=w=>{const p=w.p;[p.x,p.z]=w.to;p.y=0;if(w.out)p.out=1;else p.s=w.s};
const HOME=c=>[c?-.7:.7,c?-3:3];
function newGame(i,n){const g={i,n:0,P:setup(),lost:[0,0],W:null,wait:2.5,men:[0,1].map(c=>({x:HOME(c)[0],z:HOME(c)[1],a:c?PI:0,ph:0,v:0}))};while(g.n<n){plan(g).forEach(drop);g.n++}return g}
const turn=(m,a,dt)=>{let d=(a-m.a)%(2*PI);if(d>PI)d-=2*PI;if(d<-PI)d+=2*PI;m.a+=d*min(1,dt*7);return Math.abs(d)};
function go(m,to,dt,sp=1.05){const dx=to[0]-m.x,dz=to[1]-m.z,l=hypot(dx,dz),s=sp*dt;if(l<=s){m.x=to[0];m.z=to[1];return true}turn(m,atan2(-dx,-dz),dt);m.x+=dx/l*s;m.z+=dz/l*s;m.v=1;m.ph+=dt*sp*4.4;return false}
function play(g,dt){for(const m of g.men)m.v=0;const c=g.n%2,m=g.men[c],o=g.men[1-c],h=HOME(c);turn(o,1-c?PI:0,dt);
 if(g.over){g.wait-=dt;if(g.wait<4){for(const p of g.P){const q=sq(p.home),k=min(1,dt*1.6);p.x+=(q[0]-p.x)*k;p.z+=(q[1]-p.z)*k}}if(g.wait<0){const men=g.men;Object.assign(g,newGame(g.i,0),{men,over:0})}return}
 if(!g.W){turn(m,c?PI:0,dt);if((g.wait-=dt)>0)return;g.W=plan(g);g.k=0;g.st=0}
 const w=g.W[g.k];if(!w){if(go(m,h,dt)){g.W=null;g.n++;g.wait=2+g.n*7%5;if(g.n>=GAMES[g.i].length){g.over=1;g.wait=22}}return}
 const p=w.p,A=w.A??=[p.x,p.z],l=hypot(w.to[0]-A[0],w.to[1]-A[1])||1,d=[(w.to[0]-A[0])/l,(w.to[1]-A[1])/l],r=.4,stand=e=>[e[0]-d[0]*r,e[1]-d[1]*r];
 if(g.st===0){if(go(m,stand(A),dt))g.st=1}
 else if(g.st===1){if(turn(m,atan2(-d[0],-d[1]),dt)<.08){p.y=min(.34,p.y+dt*.8);if(p.y>=.34)g.st=2}}
 else if(g.st===2){const f=go(m,stand(w.to),dt,.85);p.x=m.x+d[0]*r;p.z=m.z+d[1]*r;if(f)g.st=3}
 else{p.y-=dt*.8;if(p.y<=0){drop(w);g.k++;g.st=0}}}
function board(b,Y,o){const y=max(...[[-2.4,-2.4],[2.4,-2.4],[2.4,2.4],[-2.4,2.4]].map(([x,z])=>Y(o.x+x,o.z+z)))+.05;o.y=y+.05;b.at(o.x,y,o.z,o.ry,()=>{b.box(0,-.6,0,8*Q+.4,.63,8*Q+.4,'#8f897b','stone');for(let f=0;f<8;f++)for(let r=0;r<8;r++)b.box((f-3.5)*Q,.0,(3.5-r)*Q,Q-.012,.05,Q-.012,(f+r)%2?'#d9d2c0':'#4b4a47','stone');
  for(const s of[-1,1])b.at(s*4.05,-.05,0,-s*PI/2,()=>{for(const e of[-1,1]){b.box(e*.75,-.3,0,.08,.72,.4,'#3a4440','metal');b.box(e*.75,.42,-.22,.05,.46,.05,'#3a4440','metal')}for(let i=0;i<4;i++)b.box(0,.42,-.165+i*.11,1.9,.04,.09,'#8a5a34','wood');for(let i=0;i<3;i++)b.box(0,.55+i*.125,-.185,1.9,.09,.03,'#8a5a34','wood')});
  // the chest the pieces sleep in
  b.at(-3.3,-.05,-3.1,.5,()=>{b.box(0,-.3,0,1.3,.85,.62,'#6b4a2e','wood').box(0,.56,0,1.38,.06,.7,'#7d5836','wood');for(const s of[-1,1])b.box(s*.45,-.3,.315,.06,.87,.02,'#34383a','metal');b.box(0,.42,.325,.1,.12,.03,'#b08d3c','metal')})})}
// ---- door of the lodge Modestia cum Libertate, facing the square
function portal(b,Y,T){const x=20.46,z=32.74;b.at(x,Y(x,z-1),z-.02,PI+.04,()=>{const D='#4a3324',G='#c9a03c';
 b.box(0,-1,.02,2.1,4.3,.2,S,'stone');for(const s of[-1,1]){b.box(s*.86,-1,.17,.3,3.95,.22,'#cbc4b2','stone').box(s*.86,.3,.19,.38,.18,.28,S,'stone').box(s*.86,2.8,.19,.38,.14,.28,S,'stone');b.box(s*.34,.32,.1,.66,2.2,.1,D,'wood');for(const y of[.45,1.2,1.85])b.box(s*.34,y,.155,.46,.55,.025,'#5c402d','wood');b.sphere(s*.07,1.35,.2,.035,G,'gold',8);
  b.at(s*1.32,2.0,.12,0,()=>{b.tube([[0,.35,-.1],[0,.45,.12],[0,.36,.16]],.015,'#2c2f30','metal',6,true);b.box(0,0,.16,.17,.28,.17,'#ffe0a6','glow').spire(0,.28,.16,.16,.14,'#2c2f30','metal',4).box(0,-.03,.16,.2,.03,.2,'#2c2f30','metal')})}
 b.box(0,2.56,.1,1.42,.34,.06,'#33434d','paint');b.box(0,2.94,.2,2.3,.36,.34,'#cbc4b2','stone').box(0,3.3,.24,2.5,.08,.46,S,'stone');b.text('MODESTIA CUM LIBERTATE',0,3.12,.385,{size:.1,color:'#5b4a22',font:'Georgia,serif'});
 b.slab([[-1.25,3.38],[1.25,3.38],[0,4.05]],.36,.36,'#cbc4b2','stone');for(const s of[-1,1])b.tube([[s*1.27,3.4,.4],[0,4.08,.4]],.045,S,'stone',6);
 // square and compasses
 for(const s of[-1,1]){b.tube([[0,3.86,.385],[s*.17,3.48,.385]],.017,G,'gold',6);b.tube([[0,3.45,.4],[s*.2,3.62,.4]],.02,G,'gold',6)}b.sphere(0,3.86,.39,.03,G,'gold',8);
 for(let i=0;i<2;i++)b.box(0,-1,.75-i*.17,2.5-i*.3,1.16+i*.16,1.0,'#b5ae9c','stone')})}
// ---- boules
const JACK=[28.9,26.1],BALLS=[[.35,.2],[-.5,.45],[.15,-.55],[-.9,-.3],[.7,-.35],[-.2,.95]];
function boules(b,Y){const y=Y(25,26);gravel(b,Y,PITCH,.07,'#d0c19c');for(const s of[-1,1]){b.box(25,y-.3,26+s*1.86,13,.45,.12,'#7b5b3b','wood');b.box(25+s*6.44,y-.3,26,.12,.45,3.6,'#7b5b3b','wood')}
 b.sphere(JACK[0],Y(...JACK)+.09,JACK[1],.025,'#e8742a','paint',10);b.torus(0,0,0,.001,.001,'#e8742a','paint',3);b.at(19.6,Y(19.6,26)+.085,26,0,()=>b.torus(0,0,0,.25,.014,'#c23a2e','paint',22),1,PI/2)}
export default{id:'lindenhof',name:'Lindenhof',x:X,z:Z,radius:500,hide:[],clear:[{x:275.4,z:17.1,r:2.6},{x:252.4,z:3.8,r:4.6},{x:251.8,z:14.6,r:4.6},{x:267,z:35,r:2}],
build(ctx,kit){const T=kit.THREE,w=ctx.world,g0=w.terrain(X,Z),Y=(x,z)=>w.terrain(X+x,Z+z)-g0,winter=ctx.time.season==='winter',b=new kit.Builder();
 gravel(b,Y,TERRACE,.04,'#b3a68a');boules(b,Y);BOARDS.forEach(o=>board(b,Y,o));portal(b,Y,T);
 const geo=b.p.gravel;delete b.p.gravel;b.at(33.4,Y(33.4,8.1)+.03,8.1,-PI/2,()=>fountain(b,kit,winter));const G=P.group(b,winter);const gb=new kit.Builder();gb.p.gravel=geo;const gm=new T.Mesh(gb.geometries().gravel,gravelMat(kit));gm.receiveShadow=true;G.add(gm);
 const men={};for(const[t,n]of[['p',32],['r',8],['n',8],['b',8],['q',4],['k',4]]){const m=men[t]=new T.InstancedMesh(piece(kit,t),kit.MAT.paint,n);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;G.add(m)}
 const ball=new T.InstancedMesh(new T.SphereGeometry(.04,12,8),new T.MeshStandardMaterial({color:'#c3c8cb',metalness:.8,roughness:.3}),BALLS.length);ball.castShadow=true;ball.frustumCulled=false;G.add(ball);
 G.userData.L={men,ball,Y,games:[newGame(0,13),newGame(1,17)],O:new T.Object3D(),C:new T.Color(),bt:9,season:null,first:1};return G},
update(dt,ctx,obj){const L=obj.userData.L,F=ctx.focus,far=hypot(F.x-X-15,F.z-Z)>150;
 if(far&&!L.first){if(!L.hid&&L.crowd){L.crowd.begin();L.crowd.end()}L.hid=1;return}L.hid=0;
 if(L.season!==ctx.time.season){L.crowd?.dispose();L.season=ctx.time.season;L.crowd=new Crowd(ctx.scene,L.season,4)}
 const h=ctx.time.hour,here=h>=8&&h<23&&!(ctx.weather.rain>.3),{O,C}=L,n={},y0=obj.position.y,K=L.crowd,t=ctx.time.elapsed||0;dt=min(dt,.1);L.first=0;K.begin();
 const put=(v,x,y,z,a,ph=0,A=0,talk=0,sit=0)=>K.add(v,X+x,y0+y,Z+z,a,ph,A,talk,sit,.3);
 BOARDS.forEach((o,i)=>{const g=L.games[i],c=cos(o.ry),s=sin(o.ry),R=(x,z)=>[o.x+x*c+z*s,o.z-x*s+z*c];if(here)play(g,dt);
  for(const p of g.P){const k=n[p.t]=(n[p.t]??-1)+1,m=L.men[p.t],[x,z]=R(p.x,p.z),out=hypot(p.x,p.z)>2.6&&(Math.abs(p.x)>2.45);O.position.set(x,(out?L.Y(x,z)+.03:o.y)+p.y,z);O.rotation.set(0,o.ry+(p.c?0:PI),0);O.updateMatrix();m.setMatrixAt(k,O.matrix);m.setColorAt(k,C.set(p.c?'#2b2826':'#efe5cc'))}
  if(here){g.men.forEach((m,j)=>{const[x,z]=R(m.x,m.z),on=max(Math.abs(m.x),Math.abs(m.z))<2.45;put(o.who[j],x,on?o.y:L.Y(x,z)+.04,z,m.a+o.ry,m.ph,m.v)});
   o.watch.forEach((v,j)=>{const e=j?1:-1,[x,z]=R(e*3.3,e*1.75);put(v,x,L.Y(x,z)+.04,z,e*PI/2+o.ry,t*.4+j,0,j?.5:0)})}});
 for(const k in L.men){L.men[k].instanceMatrix.needsUpdate=true;L.men[k].instanceColor.needsUpdate=true}
 // boules: one ball every few seconds, a high lob, then it rolls out
 if(here)L.bt+=dt;const E=6.5,N=BALLS.length,cyc=L.bt%(E*(N+2));BALLS.forEach((q,i)=>{const u=cyc-i*E,e=[JACK[0]+q[0],JACK[1]+q[1]],m=[e[0]-1.6,26+(e[1]-26)*.8],a=[20,26.2];let x=19.2+i%3*.1,z=24.7+i*.05,y=.11;
  if(u>=0){if(u<1.15){const k=u/1.15;x=a[0]+(m[0]-a[0])*k;z=a[1]+(m[1]-a[1])*k;y=1.0*(1-k)+.11*k+4*1.75*k*(1-k)}else{const k=1-(1-min(1,(u-1.15)/1.5))**2;x=m[0]+(e[0]-m[0])*k;z=m[1]+(e[1]-m[1])*k}}
  O.position.set(x,L.Y(x,z)+y,z);O.rotation.set(0,0,-x*8);O.updateMatrix();L.ball.setMatrixAt(i,O.matrix)});L.ball.instanceMatrix.needsUpdate=true;
 if(here){const g=(v,x,z,a,k=0)=>put(v,x,L.Y(x,z)+.06,z,a,0,0,k);g(10,19.6,26,-PI/2,cyc%E<.8&&cyc<E*N?1:0);g(8,19.1,28.4,-1.2,.4);g(0,30.2,28.5,.9);
  g(19,44.1,2.6,-PI/2);g(20,44.3,3.4,-PI/2+.3,.5)}
 K.end()},
remove(ctx,obj){const L=obj.userData.L;L.crowd?.dispose();L.crowd=null;L.season=null}};
