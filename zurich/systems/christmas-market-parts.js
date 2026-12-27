// The pieces of the Christmas market: huts, firs, singers, the stage tree, stars and Advent windows.
import * as THREE from 'three';
import * as kit from '../js/kit.js';
const {sin,cos,PI,hypot,floor,max,min,atan2}=Math;
const FIR=['#1f4429','#2a5633','#17361f'],WARM='#ffb648',BALL=['#b3201f','#c99a2e','#a51c2c','#d8d4c8'];
const oct=(b,x,y,z,r,col,mat='glow',sy=1)=>b.geo(new THREE.OctahedronGeometry(r),col,mat,new THREE.Matrix4().makeScale(1,sy,1).setPosition(x,y,z));
/** collects needle sprays, then adds them in one go */
export class Needles{constructor(r){this.r=r;this.L=[[],[],[]]}
 spray(x,y,z,a,l,drop,w=.3){const L=this.L[this.r()*3|0],s=sin(a),c=cos(a),W=l*w,m=.45,mx=x+s*l*m,mz=z+c*l*m,my=y+drop*l*.2,t=[x+s*l,y+drop*l,z+c*l],A=[mx+c*W,my-W*.35,mz-s*W],B=[mx-c*W,my-W*.35,mz+s*W],M=[mx,my+W*.25,mz],O=[x,y,z];L.push(O,A,M,A,t,M,O,M,B,B,M,t);return t}
 done(b){this.L.forEach((l,i)=>l.length&&b.face(l,FIR[i],'leaf'))}}
/** fir garland with warm bulbs along points */
export function garland(b,r,pts,{step=.13,len=.17,bulb=.022,every=2}={}){const N=new Needles(r);let k=0;for(let i=1;i<pts.length;i++){const p=pts[i-1],q=pts[i],l=hypot(q[0]-p[0],q[1]-p[1],q[2]-p[2]),n=max(1,Math.round(l/step)),a=atan2(q[0]-p[0],q[2]-p[2]);for(let j=0;j<n;j++){const t=j/n,x=p[0]+(q[0]-p[0])*t,y=p[1]+(q[1]-p[1])*t,z=p[2]+(q[2]-p[2])*t;for(const s of[-1,1])N.spray(x,y,z,a+s*(.7+r()*.7),len*(.8+r()*.6),-.5+r()*.7,.35);N.spray(x,y,z,a+r()*.5,len*1.2,-.3,.35);if(++k%every===0)oct(b,x+(r()-.5)*.06,y-.03+r()*.07,z+(r()-.5)*.06,bulb,WARM)}}N.done(b)}
/** a real-looking fir of height h; tips gets the ends of the branches */
export function fir(b,r,h,R,n,tips=[]){const N=new Needles(r);b.cyl(0,-.4,0,R*.07,.03,h*.97+.4,'#4a3626','wood',8).cone(0,h*.09,0,R*.62,h*.86,'#12291a','matte',12);
 for(let i=0;i<n;i++){const t=1-Math.sqrt(1-(i+.5)/n*.985),y=h*(.07+.92*t),a=i*2.39996,l=(R*(1-t)+.12)*(.86+r()*.22),x=sin(a)*l*.25,z=cos(a)*l*.25,d=-.28+t*.45;const e=N.spray(x,y,z,a,l*.75,d,.2);N.spray(x+sin(a)*l*.2,y,z+cos(a)*l*.2,a+.5,l*.42,d,.25);N.spray(x+sin(a)*l*.2,y,z+cos(a)*l*.2,a-.5,l*.42,d,.25);tips.push(e)}N.done(b);return tips}
/** a person looking to +z. bust: only what shows above a parapet */
export function figure(b,{skin='#e3b592',coat='#2f4058',hat='#b81f24',scarf='#1f7a3d',hair='#5b3d25',bust,book,mug,cap,legs='#2b2d33'}={}){
 if(!bust){for(const s of[-1,1])b.cyl(s*.1,.08,0,.065,.085,.78,legs,'matte',7).box(s*.1,0,.04,.11,.1,.27,'#2a211c')}
 b.lathe(0,.78,0,[[.19,0],[.2,.25],[.215,.5],[.17,.62],[.07,.68]],coat,'matte',10);
 b.geo(new THREE.TorusGeometry(.1,.042,5,10),scarf,'matte',new THREE.Matrix4().makeRotationX(PI/2).setPosition(0,1.45,.01)).box(.06,1.13,.185,.085,.31,.03,scarf);
 b.sphere(0,1.6,0,.115,skin,'matte',10).sphere(0,1.615,-.025,.121,hair,'matte',8);
 for(const s of[-1,1])b.sphere(s*.042,1.62,.103,.013,'#201a18','matte',5).sphere(s*.065,1.575,.082,.026,'#d98a74','matte',5);b.box(-.011,1.585,.105,.022,.03,.025,skin);
 if(bust)b.sphere(0,1.545,.1,.021,'#5a1a1a','matte',6);else b.box(-.0,1.543,.1,.05,.01,.014,'#a0524a');
 b.cyl(0,1.655,-.005,.128,.126,.055,cap?hat:'#f1efe8','matte',10);
 if(cap)b.dome(0,1.7,-.005,.125,hat,'matte',10,.95).sphere(0,1.84,0,.04,scarf,'matte',6);
 else{b.cyl(0,1.705,-.005,.122,.07,.12,hat,'matte',9);b.at(0,1.82,-.005,0,()=>b.cone(0,-.01,0,.072,.2,hat,'matte',8),1,-.5,.6);b.sphere(-.1,1.955,-.08,.036,'#f1efe8','matte',6)}
 const arm=(s,x,y,z)=>b.tube([[s*.2,1.36,0],[s*.25,1.12,.07],[x,y,z]],.05,coat,'matte',6).sphere(x,y,z,.045,'#7a2226','matte',6);
 if(book){arm(-1,-.11,1.2,.27);arm(1,.11,1.2,.27);b.at(0,1.2,.3,0,()=>{b.box(-.085,0,0,.165,.22,.012,'#f3eedd').box(.085,0,0,.165,.22,.012,'#ece5d0').box(0,-.01,.014,.36,.24,.008,'#7a1b20')},1,.45)}
 else if(mug){arm(-1,-.23,.86,.05);arm(1,.09,1.24,.27);b.cyl(.09,1.2,.31,.036,.04,.1,'#b3201f','paint',8)}else{arm(-1,-.23,.86,.05);arm(1,.23,.86,.05)}return b}
const SK=['#e8bd9b','#d9a37c','#9a6644','#f0cdb0','#6d452f'],CO=['#2f4058','#6b2f3a','#3c4a38','#54483d','#7d6a52','#34343c','#8a4a2c'],HR=['#5b3d25','#2a1d16','#a87b45','#8c8780','#6e3a1e'];
export const pick=(r,L)=>L[r()*L.length|0];
export const people=r=>({skin:pick(r,SK),coat:pick(r,CO),hair:pick(r,HR),hat:pick(r,['#8f3038','#365c73','#c9bfae','#3b4a3b','#b88a3c']),scarf:pick(r,['#c8a13c','#b9473d','#dcd4c4','#3e6f63']),cap:1});
export const singer=v=>figure(new kit.Builder(),{bust:1,book:1,skin:SK[v%5],coat:['#3b3f4a','#54333a','#2f4a55','#4b443a','#2e3036'][v%5],hair:HR[(v*3+1)%5],hat:'#c3181f',scarf:'#1f8a42'});
/** round table with a lantern and mugs of mulled wine */
export function table(b,r){b.cyl(0,0,0,.3,.28,.05,'#33302c','metal',14).cyl(0,.05,0,.04,.04,1,'#33302c','metal',8).lathe(0,.62,0,[[.42,0],[.39,.2],[.415,.42],[.41,.46],[0,.465]],'#a3202a','matte',18);
 for(let i=0;i<3;i++){const a=i*2.1+r();b.cyl(sin(a)*.27,1.085,cos(a)*.27,.036,.041,.1,pick(r,['#1f5e3a','#b3201f','#23456b']),'paint',9).cyl(sin(a)*.27,1.17,cos(a)*.27,.034,.034,.017,'#4a0f18','matte',8)}
 b.box(0,1.085,0,.16,.02,.16,'#3a2a20','metal').cyl(0,1.105,0,.03,.03,.12,'#f0e6cf','matte',8);oct(b,0,1.255,0,.022,'#ffb648','light',1.7);for(const x of[-1,1])for(const z of[-1,1])b.box(x*.07,1.1,z*.07,.012,.22,.012,'#3a2a20');b.spire(0,1.32,0,.13,.1,'#3a2a20','metal',4)}
const W=3,D=2.2;
/** what is sold: fills shelves (y from the floor) and the counter at 1.13 */
const GOODS={
 wine(b,r){for(const s of[-.95,-.4]){b.lathe(s,1.13,1.02,[[.16,0],[.21,.08],[.22,.26],[.2,.3]],'#b56a3a','copper',14).cyl(s,1.42,1.02,.19,.19,.01,'#4a0a14','matte',14)}
  for(let i=0;i<14;i++)b.cyl(.2+i%7*.15,1.13+floor(i/7)*.105,1.12,.04,.045,.1,i%3?'#a3202a':'#1f5e3a','paint',8);for(let i=0;i<3;i++)b.at(-.9+i*.85,1.95,-.75,0,()=>b.cyl(0,-.24,0,.24,.24,.5,'#7a4a24','glow',12),1,PI/2)},
 candles(b,r){for(let i=0;i<22;i++)b.cyl(-1.3+i*.124,1.13,1+r()*.2,.03,.028,.12+r()*.2,pick(r,['#e2c05a','#b3302a','#e8dfc8','#3d6b4a','#d98a3a']),'matte',7);for(let i=0;i<20;i++)b.cyl(-1.2+i*.126,1.5,-.6,.022,.01,.3+r()*.12,pick(r,['#c79a34','#8f221f','#b7ad92']),'glow',6);for(let i=0;i<4;i++)oct(b,-1.05+i*.7,1.5,1.13,.025,'#ffb648','light',1.8)},
 toys(b,r){for(let i=0;i<9;i++){const x=-1.25+i*.31,c=pick(r,['#b3302a','#2f6d8f','#d9a02e','#4d8a4a']);if(i%3===0)b.box(x,1.18,1.08,.2,.07,.1,c).box(x+.05,1.25,1.08,.09,.09,.09,'#e8d6b0').cyl(x-.06,1.13,1.08,.035,.035,.05,'#33241a','wood',8).cyl(x+.06,1.13,1.08,.035,.035,.05,'#33241a','wood',8);else if(i%3===1)b.cone(x,1.13,1.08,.08,.28,'#4d8a4a','matte',7);else b.cyl(x,1.13,1.08,.045,.04,.17,c,'paint',8).sphere(x,1.34,1.08,.045,'#e3b592','matte',7).cyl(x,1.37,1.08,.045,.04,.08,'#26262a','matte',8)}
  for(let i=0;i<10;i++)b.box(-1.2+i*.26,1.5+(i%2)*.4,-.7,.15,.14+r()*.14,.14,pick(r,['#8f2a24','#2a5a74','#a87820','#3d6e3c']),'glow')},
 balls(b,r){for(let i=0;i<30;i++)b.sphere(-1.3+(i%15)*.185,1.19+(i>14?.1:0),1.02+(i>14?.05:.14),.062,pick(r,BALL),i%2?'gold':'paint',8);for(let i=0;i<30;i++)b.sphere(-1.2+(i%10)*.266,1.45+floor(i/10)*.27,-.65,.075,pick(r,['#8a1c1c','#a07820','#8d8a80','#1f5a44']),'glow',8)},
 biscuits(b,r){for(let i=0;i<8;i++){const x=-1.2+i*.34;b.box(x,1.13,1.08,.27,.06,.3,'#a9835a','wood');for(let k=0;k<6;k++)b.cyl(x-.08+k%3*.08,1.19,1+floor(k/3)*.14,.036,.036,.03,pick(r,['#c98d4a','#8a4f28','#e3c48c','#a8323a']),'matte',7)}
  for(let i=0;i<8;i++){const x=-1.12+i*.32;b.slab([[0,-.12],[.13,.03],[.07,.11],[0,.06],[-.07,.11],[-.13,.03]].map(([u,v])=>[x+u,1.86+v-(i%2)*.08]),.55,.03,'#6e3517','glow').slab([[0,-.07],[.075,.02],[0,.035],[-.075,.02]].map(([u,v])=>[x+u,1.86+v-(i%2)*.08]),.575,.01,'#c8b8a0','glow')}},
 wool(b,r){for(let i=0;i<9;i++)b.dome(-1.22+i*.305,1.13,1.06,.11,pick(r,['#b3473d','#3a6a80','#d9cdb4','#c08a34','#55704f']),'matte',9,1.25).sphere(-1.22+i*.305,1.29,1.06,.04,'#eee7d6','matte',6);for(let i=0;i<9;i++)b.box(-1.2+i*.3,1.35,-.75,.2,.75+r()*.15,.05,pick(r,['#7c2a28','#284e60','#8d846e','#8a6020','#3c5238']),'glow')},
 raclette(b,r){for(const x of[-.85,.1])b.cyl(x,1.13,1.02,.2,.2,.11,'#e6c25a','matte',18).cyl(x,1.24,1.02,.18,.18,.01,'#f3d98a','matte',18).tube([[x+.27,1.13,1],[x+.27,1.5,1],[x-.1,1.5,1]],.014,'#3a3a3a','metal',5).box(x-.02,1.44,1,.34,.03,.16,'#ff5a1c','light');for(let i=0;i<6;i++)b.cyl(.55+i%3*.24,1.13+floor(i/3)*.02,1.08,.1,.11,.015,'#efeadd','paint',12);for(let i=0;i<8;i++)b.cyl(-1.15+i*.33,1.5,-.7,.14,.14,.09,'#9c7424','glow',14)},
};
export function hut(b,r,{g,name,col='#7f664c',bg='#23402c'}){const Q=['#6b5540','#7f664c','#756049'],br='#6a3b14';
 b.box(0,-.7,0,W,.82,D,'#4a3526','wood');for(let i=0;i<15;i++)b.box(-W/2+.1+i*.2,.1,D/2-.06,.19,.97,.06,i%3?col:Q[i%3],'wood');b.box(0,1.07,D/2+.02,W+.12,.06,.56,'#8a6038','wood');
 b.box(0,.12,-D/2+.05,W,2.3,.08,col,'wood').box(0,.9,-D/2+.11,W-.18,1.48,.02,br,'glow');for(const s of[-1,1])b.box(s*(W/2-.04),.12,0,.08,2.3,D-.12,Q[1],'wood').box(s*(W/2-.1),1.1,-.1,.02,1.25,D-.5,'#54300f','glow').box(s*(W/2-.05),.1,D/2-.04,.12,2.32,.12,'#4f3520','wood').at(s*(W/2-.12),1.95,D/2-.04,0,()=>b.box(0,0,0,.07,.5,.07,'#4f3520','wood'),1,0,s*-.75);
 b.box(0,2.24,D/2-.04,W,.18,.12,'#4f3520','wood').box(0,2.33,0,W-.2,.05,.24,'#ffca82','light').box(0,1.44,-.75,W-.2,.035,.4,'#5b3818','glow').box(0,1.82,-.86,W-.2,.03,.25,'#5b3818','glow');
 for(let i=0;i<11;i++)b.box(-W/2+.12+i*.276,.1,-D/2-.005,.045,2.3,.05,Q[0],'wood');b.at(0,1.55,-D/2-.05,PI,()=>garland(b,r,Array.from({length:13},(_,i)=>[sin(i/6*PI)*.3,cos(i/6*PI)*.3,0]),{len:.16})).box(0,1.2,-D/2-.12,.14,.1,.06,'#b3201f');
 b.gable(0,2.42,0,W,.8,D,'#54402f','wood',.36,col);b.box(0,3.2,0,W+.74,.05,.12,'#3f2f22','wood');
 GOODS[g](b,r);b.at((r()-.5)*1.2,.12,-.15,(r()-.5)*.4,()=>figure(b,{...people(r),bust:0}));
 const e=2.42-.36*.8/(D/2)-.02,z=D/2+.37;garland(b,r,[[-W/2-.36,e,z],[W/2+.36,e,z]]);for(const s of[-1,1])garland(b,r,[[s*(W/2+.36),e,z],[s*(W/2+.36),3.2,0]],{every:3});
 b.at(0,e+.13,z-.02,0,()=>{b.box(0,0,-.03,2.4,.4,.05,'#3b2a1c','wood').text(name,0,.2,.01,{size:.2,color:'#fbe9c4',bg,font:'Georgia,serif',glow:.28})});b.at(0,3.5,0,0,()=>star3(b,.24))}
/** many-pointed paper star of radius R */
export function star3(b,R,col='#ffb03e'){b.sphere(0,0,0,R*.36,col,'glow',8);const D=[];for(let i=0;i<18;i++){const y=1-2*(i+.5)/18,q=Math.sqrt(1-y*y),a=i*2.39996;D.push([sin(a)*q,y,cos(a)*q])}for(const d of D){const v=new THREE.Vector3(...d),M=new THREE.Matrix4().compose(v.clone().multiplyScalar(R*.62),new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),v),new THREE.Vector3(1,1,1));b.geo(new THREE.ConeGeometry(R*.15,R*.76,4),col,'glow',M)}}
/** flat five-pointed star with a tail of lights, facing +z */
export function comet(b,R){for(const[k,c]of[[1,'#ffc45e'],[.62,'#fff0cf']]){const p=[];for(let i=0;i<=10;i++){const a=i/10*2*PI,q=R*k*(i%2?.42:1);p.push([sin(a)*q,cos(a)*q,0])}b.tube(p,.022,c,'glow',5)}for(let j=0;j<4;j++)for(let i=1;i<10;i++){const t=i/10;oct(b,R*(.55+t*1.7),-R*(.25+t*(.25+j*.17))-t*t*R*.35,0,.035*(1.2-t*.6),'#ffd890')}}
/** string of lights from p to q hanging through s */
export function cable(b,p,s,q,bulbs=.45){const P=[],n=16;for(const[u,v]of[[p,s],[s,q]])for(let i=u===s?1:0;i<=n/2;i++){const t=i/(n/2);P.push([u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t-sin(t*PI)*.18,u[2]+(v[2]-u[2])*t])}b.tube(P,.012,'#22262a','matte',4);for(let i=1;i<P.length;i++){const a=P[i-1],c=P[i],l=hypot(c[0]-a[0],c[1]-a[1],c[2]-a[2]),m=max(1,Math.round(l/bulbs));for(let j=0;j<m;j++){const t=(j+.5)/m;oct(b,a[0]+(c[0]-a[0])*t,a[1]+(c[1]-a[1])*t-.05,a[2]+(c[2]-a[2])*t,.04,WARM)}}}
/** Advent window with a number and an arch of candles; wall at z=0 */
export function advent(b,r,n){const SH=pick(r,['#7d2323','#2d5540']);b.box(0,0,.02,1.2,1.5,.08,'#7a4412','glow');for(const s of[-1,1])b.box(s*.63,-.06,.05,.09,1.62,.16,'#ece4d2').box(s*.95,-.02,.06,.5,1.54,.05,SH,'wood');b.box(0,1.5,.05,1.35,.09,.18,'#ece4d2').box(0,-.12,.14,1.5,.09,.34,'#ece4d2').box(0,0,.11,.04,1.5,.03,'#d8ceb8').box(0,1.02,.11,1.2,.04,.03,'#d8ceb8');
 const P=[];for(let i=0;i<=8;i++){const a=PI*i/8;P.push([cos(a)*.42,.06+sin(a)*.3,.2])}b.tube(P,.018,'#c99a5a','wood',5);for(let i=1;i<8;i++){const p=P[i];b.cyl(p[0],p[1],.2,.014,.014,.14,'#f3ead2','matte',6);oct(b,p[0],p[1]+.175,.2,.02,'#ffb648','light',1.8)}
 garland(b,r,[[-.72,1.62,.16],[.72,1.62,.16]],{len:.2});garland(b,r,[[-.72,-.02,.3],[.72,-.02,.3]],{len:.14,every:3});b.text(n,.3,1.26,.13,{size:.3,color:'#fff3d0',font:'Georgia,serif',glow:.7})}
/** the Singing Christmas Tree: six rings of singers behind fir-covered parapets. Returns the places of the choir */
export function stage(b,r){const S=[],N=new Needles(r);b.cyl(0,-.6,0,3.75,3.75,1,'#3a2c20','wood',28).cyl(0,.4,0,3.6,2.9,.4,'#16331f','matte',28);
 for(let i=0;i<6;i++){const R=3.45-i*.53,f=.55+i*.93;b.cyl(0,f-.25,0,R+.16,R,1,'#17361f','matte',28).cyl(0,f-.5,0,R-.05,R-.05,.52,'#10241a','matte',24);
  const m=Math.round(R*26);for(let k=0;k<m;k++)for(let j=0;j<3;j++){const a=(k+r()*.8)/m*2*PI;N.spray(sin(a)*(R-.02+(2-j)*.05),f+.76-j*.32,cos(a)*(R-.02+(2-j)*.05),a+(r()-.5)*.7,.34+r()*.16,-.75-r()*.4,.3)}
  const q=Math.round(R*5.5);for(let k=0;k<q;k++){const a=(k+.5*(i%2))/q*2*PI,e=R+.24;if(k%2)b.sphere(sin(a)*e,f+.28,cos(a)*e,.085,BALL[(k>>1)%3],'paint',9);oct(b,sin(a)*(e-.02),f+.6,cos(a)*(e-.02),.035,WARM);oct(b,sin(a+.2)*(e+.08),f+.12,cos(a+.2)*(e+.08),.035,WARM)}
  const n=max(1,floor((R-.3)*2.75/.56));for(let k=0;k<n;k++){const a=n>1?-1.35+2.7*k/(n-1):0;S.push([sin(a)*(R-.27),f-.03,cos(a)*(R-.27),a,.84+r()*.13])}}
 N.done(b);b.at(0,6,0,0,()=>fir(b,r,2.2,.72,130));b.at(0,8.35,0,0,()=>star3(b,.42));
 b.box(0,.02,3.8,2.9,.42,.06,'#6e1b20').text('Singing Christmas Tree',0,.23,3.84,{size:.22,color:'#ffe9bd',font:'Georgia,serif',glow:.3});
 for(let i=0;i<9;i++){const a=.6+i*.09+(i%2)*.1,s=i%2?1:-1,h=.25+r()*.3,c=pick(r,['#a3202a','#c99a2e','#1f5e3a','#2f4f73']);b.at(sin(a*s)*4.1,0,cos(a*s)*4.1,r()*3,()=>b.box(0,0,0,.4,h,.36,c,'paint').box(0,-.01,0,.07,h+.03,.38,'#f0e2bd','paint'))}return S}
/** the same paints and woods, standing in the light of the lanterns after dark */
const lit=(k,q,o={})=>kit.patch(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85,...o}),{color:kit.MAT[k].userData.snip.color,vert:k==='leaf'?'transformed.xz+=sin(uTime*1.7+position.yx*1.3+position.zz)*.02*uWind;':'',emit:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.8,.55)*uNight*${q.toFixed(2)};`});
export const LIT={matte:lit('matte',.28),paint:lit('paint',.5,{roughness:.35}),wood:lit('wood',.06),leaf:lit('leaf',.75,{side:THREE.DoubleSide})},SHOW=lit('matte',.8);
/** cut crystals that flash as one rides past */
export const CRYSTAL=kit.patch(new THREE.MeshStandardMaterial({roughness:.12,metalness:.35,vertexColors:true,flatShading:true}),{emit:'{vec3 V=normalize(cameraPosition-wp);float s=pow(abs(sin(dot(wn,V)*23.+h31(floor(wp*4.))*40.+uTime*.9)),18.);totalEmissiveRadiance+=mix(vec3(.75,.88,1.),vec3(1.,.8,.55),h31(floor(wp*4.)+7.))*(s*2.6+.1)*(.25+.75*uNight);}'});
export function crystalTree(b,r){const T=fir(b,r,13,3.7,760),c=new kit.Builder();T.forEach((p,i)=>{if(i%3===0){oct(c,p[0]*1.01,p[1]-.13,p[2]*1.01,.075,'#dfeaf5','paint',1.7);c.tube([[p[0]*1.01,p[1],p[2]*1.01],[p[0]*1.01,p[1]-.02,p[2]*1.01]],.004,'#ccd','paint',3)}else oct(b,p[0],p[1]+.02,p[2],.035,WARM)});b.at(0,13.3,0,0,()=>star3(b,.62,'#ffe6b0'));b.cyl(0,-.5,0,2.1,2.0,.95,'#8a8780','stone',20);garland(b,r,Array.from({length:25},(_,i)=>[sin(i/12*PI)*2.05,.48,cos(i/12*PI)*2.05]),{len:.24});
 const m=new THREE.Mesh(c.geometries().paint,CRYSTAL);return m}
