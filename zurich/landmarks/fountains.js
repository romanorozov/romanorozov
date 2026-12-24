// The Stüssibrunnen on the Stüssihofstatt: painted Renaissance fountain of the 1570s with a banner-bearer, basin on the surveyed outline.
import * as P from '../models/fountains-parts.js';
import {rng} from '../js/kit.js';
const {sin,cos,PI}=Math,L='#bdb59d',RED='#83392f',BLUE='#3c5f8c',GOLD='#b8913f',GREEN='#4c6a50';
export default{id:'fountains',name:'Stüssibrunnen',x:462.9,z:61.1,radius:420,hide:[],clear:[{x:462.9,z:61.1,r:3.4}],
build(ctx,kit){const B=new kit.Builder(),R=rng('stuessi'),s=ctx.time?.season!=='winter';
 // four long sides look to the corners of the compass, short ones between
 const o=[];for(let i=0;i<4;i++){const a=PI/4+i*PI/2,t=[cos(a),-sin(a)],n=[sin(a),cos(a)];for(const e of[-1.22,1.22])o.push([n[0]*2.12+t[0]*e,n[1]*2.12+t[1]*e])}
 P.loft(B,P.inset(o,-.42),[[0,-1.6],[0,.12],[.03,.15],[1,.15]],'#8d897c');P.loft(B,P.inset(o,-.78),[[0,-1.6],[0,-.19],[.03,-.16],[.6,-.16]],'#858275');
 B.at(0,.15,0,()=>{const q=P.basin(B,o,.92,.2,L,{bulge:.3,foot:-.2});P.pool(B,q,.79,[1.03,0],1);
  // square block with four masks, one towards each side of the square
  B.box(0,0,0,.86,1.3,.86,L,'stone').box(0,1.3,0,.98,.07,.98,RED,'matte').box(0,1.37,0,1.08,.09,1.08,L,'stone').box(0,1.46,0,.8,.06,.8,GOLD,'gold');
  for(let i=0;i<4;i++){const a=i*PI/2;B.at(0,0,0,a,()=>{P.mask(B,0,1.1,.44,0,.14,GOLD,'gold');P.spout(B,0,1.06,.53,0,.32,.06,'#6b5531',.024);P.jet(B,0,1.0,.85,0,.88,.79,.016);P.grate(B,0,.9,1.16,1.5);if(!s)P.icicles(B,0,1.03,.68,.18,5,R)})}
  // column: painted foot, garland, capital
  B.lathe(0,1.52,0,[[.34,0],[.36,.06],[.3,.13],[.27,.16]],RED,'matte',20).lathe(0,1.68,0,[[.27,0],[.29,.04],[.27,.08]],GOLD,'gold',20).lathe(0,1.76,0,[[.25,0],[.3,.2],[.31,.42],[.26,.6]],BLUE,'matte',20).lathe(0,2.36,0,[[.26,0],[.29,.04],[.25,.08]],GOLD,'gold',20).lathe(0,2.44,0,[[.225,0],[.2,1.0]],'#96503f','matte',20).lathe(0,3.44,0,[[.2,0],[.235,.04],[.2,.08]],GOLD,'gold',20).lathe(0,3.52,0,[[.2,0],[.23,.14],[.34,.3]],GREEN,'matte',20);
  for(let k=0;k<2;k++)B.ring(8,.225+k*.06,()=>B.geo(new kit.THREE.SphereGeometry(.07,7,6).scale(.75,1.5,.55),GOLD,'gold',new kit.THREE.Matrix4().makeTranslation(0,3.62+k*.13,0)),k*PI/8);
  B.ring(6,.305,i=>{B.geo(new kit.THREE.SphereGeometry(.05,7,5),i%2?RED:GOLD,i%2?'matte':'gold',new kit.THREE.Matrix4().makeTranslation(0,2.1,0));B.sphere(0,1.98,-.01,.035,GREEN,'matte',6)});
  for(let i=0;i<4;i++)B.at(0,0,0,i*PI/2,()=>P.shield(B,0,2.86,.215,.24));
  B.box(0,3.82,0,.74,.08,.74,L,'stone').box(0,3.9,0,.66,.05,.66,GOLD,'gold');
  B.at(0,3.95,0,PI*1.5,()=>P.bearer(B,{steel:'#aeb4b8',gold:GOLD,hose:RED,skin:'#d9a27e',beard:'#5a3b24',hat:RED,blue:'#1f5fae',white:'#efece2',scab:'#2b2622'}),1.02);
  if(s)B.ring(4,.62,()=>P.flowers(B,0,1.4,0,.2,R,undefined,12),PI/4)});
 return P.group(B,!s)}};
