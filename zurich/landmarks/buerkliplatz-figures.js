// Bürkliplatz: Hermann Hubacher's bronze Ganymed with the eagle (on the Bürkliterrasse since 1952), and the flags.
import {THREE} from '../js/kit.js';
const V=p=>new THREE.Vector3(...p),UP=new THREE.Vector3(0,1,0);
/** tapered limb with round ends */
export function limb(b,a,c,r0,r1,col,mat='copper',seg=10){const p=V(a),q=V(c),d=q.clone().sub(p),l=d.length();
 b.geo(new THREE.CylinderGeometry(r1,r0,l,seg,1,true),col,mat,new THREE.Matrix4().compose(p.clone().add(q).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(UP,d.normalize()),new THREE.Vector3(1,1,1)));b.sphere(...a,r0,col,mat,seg).sphere(...c,r1,col,mat,seg)}
const egg=(b,x,y,z,sx,sy,sz,col,rx=0,ry=0,rz=0,seg=12)=>b.at(x,y,z,ry,()=>b.sphere(0,0,0,1,col,'copper',seg),[sx,sy,sz],rx,rz);
/** life-size youth, front +z: right arm stretched to the sky, face lifted, weight on the right leg; the eagle waits at his left */
export function ganymed(b){const c='#5a6d5f',d='#4b5c50';
 // legs (his right is -x)
 limb(b,[-.1,.93,0],[-.115,.5,.03],.088,.06,c);limb(b,[-.115,.5,.03],[-.12,.09,-.02],.058,.036,c);egg(b,-.117,.36,-.022,.055,.13,.055,c);egg(b,-.125,.035,.05,.045,.035,.125,c);
 limb(b,[.1,.92,.01],[.165,.51,.13],.086,.058,c);limb(b,[.165,.51,.13],[.2,.1,.02],.056,.035,c);egg(b,.18,.37,.05,.052,.12,.054,c);egg(b,.215,.035,.09,.045,.033,.125,c,0,.3);
 // trunk
 egg(b,0,.96,0,.155,.12,.115,c,0,0,.06);for(const s of[-1,1])egg(b,s*.068,.92,-.062,.082,.09,.075,c);
 egg(b,.004,1.12,.005,.128,.16,.095,c);egg(b,0,1.31,.005,.168,.175,.112,c,-.08);for(const s of[-1,1]){egg(b,s*.075,1.355,.083,.082,.058,.04,c);egg(b,s*.09,1.33,-.075,.075,.11,.04,c)}
 egg(b,0,1.44,-.01,.17,.05,.075,c,0,0,-.16);limb(b,[0,1.44,0],[-.01,1.57,.012],.052,.047,c);
 // head thrown back a little, looking after the raised hand
 egg(b,-.015,1.66,.02,.076,.108,.092,c,-.5,0,.12,14);egg(b,-.018,1.685,-.018,.084,.09,.092,d,-.5,0,.1,10);egg(b,-.02,1.685,.115,.013,.024,.018,c,-.5);egg(b,-.012,1.6,.1,.03,.02,.02,c);
 // right arm up, open hand
 limb(b,[-.185,1.45,0],[-.275,1.73,.05],.058,.043,c);limb(b,[-.275,1.73,.05],[-.3,2,.09],.042,.027,c);egg(b,-.305,2.065,.1,.034,.052,.018,c,.2);for(let i=0;i<4;i++)limb(b,[-.33+i*.016,2.09,.105],[-.345+i*.026,2.17-Math.abs(i-1.5)*.008,.115],.0095,.007,c,'copper',5);limb(b,[-.278,2.055,.105],[-.25,2.1,.12],.01,.008,c,'copper',5);
 // left arm hangs, the hand reaches towards the bird
 limb(b,[.185,1.4,0],[.275,1.14,-.03],.054,.041,c);limb(b,[.275,1.14,-.03],[.36,.93,.08],.039,.026,c);egg(b,.385,.875,.1,.028,.05,.018,c,.2,0,.4);
 // eagle: folded wings, chest out, beak lifted to the boy
 b.at(.62,0,-.02,-.35,()=>{egg(b,0,.5,0,.15,.3,.16,d,.28);egg(b,0,.6,.07,.115,.17,.09,c,.1);for(const s of[-1,1]){egg(b,s*.13,.47,-.06,.05,.36,.13,c,.22,0,s*.08);for(let i=0;i<5;i++)limb(b,[s*(.15-.012*i),.62-.07*i,-.06-.02*i],[s*(.1-.012*i),.2-.03*i,-.2-.018*i],.03,.012,i%2?c:d,'copper',5);limb(b,[s*.07,.27,.02],[s*.075,.1,.05],.06,.032,d,'copper',8);for(let i=-1;i<2;i++)limb(b,[s*.075,.05,.06],[s*.075+i*.045,.015,.15],.02,.01,c,'copper',5)}
  for(let i=-2;i<3;i++)limb(b,[i*.02,.3,-.14],[i*.045,.03,-.3],.035,.022,i%2?c:d,'copper',5);
  limb(b,[0,.74,.05],[-.02,.88,.06],.085,.058,c);egg(b,-.025,.925,.075,.06,.058,.075,c,-.5);b.at(-.03,.955,.14,0,()=>b.cone(0,0,0,.026,.085,d,'copper',8),1,1.05,0);limb(b,[-.032,.995,.2],[-.034,.98,.222],.012,.005,d,'copper',5)});
}
/** flag on a pole, cloth 1.5 m, hanging out to +x; kind: 'zh' (blue and white, divided slantwise) or 'ch' */
export function flag(b,x,y,z,h,kind,ry=0,s=1.6){b.at(x,y,z,ry,()=>{b.cyl(0,-.6,0,.055,.035,h+.6,'#d9dcdc','paint',8).sphere(0,h+.03,0,.07,'#c9a24a','paint',8);
 const g=kind==='ch'?[0,6,13,19,26,32].map(v=>v/32):[0,.17,.34,.5,.67,.84,1],W='#f2f3f0',P=(u,v)=>[.05+u*s*.93,h-.12-v*s-u*u*.22,Math.sin(u*6.5+v*1.4)*.11*u*s],two=(t,c)=>b.face(t,c).face([...t].reverse(),c);
 for(let i=0;i+1<g.length;i++)for(let j=0;j+1<g.length;j++){const A=P(g[i],g[j]),B=P(g[i+1],g[j]),C=P(g[i+1],g[j+1]),D=P(g[i],g[j+1]);const up=[A,C,B],lo=[A,D,C];
  if(kind==='ch'){const w=(i===2&&j>0&&j<4)||(j===2&&i>0&&i<4)?W:'#d0202a';two(up,w);two(lo,w)}else{two(up,i>=j?W:'#1f6fb5');two(lo,i>j?W:'#1f6fb5')}}})}
