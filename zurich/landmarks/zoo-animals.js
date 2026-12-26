// The animals of Zoo Zürich. Each is drawn into a kit Builder, feet on y=0, looking to +z, true to size.
import * as THREE from 'three';
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
export const ell=(b,x,y,z,rx,ry,rz,col,mat='matte',tilt=0,seg=8)=>b.geo(new THREE.SphereGeometry(1,seg,Math.ceil(seg*.6)),col,mat,new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromAxisAngle(V(1,0,0),tilt),V(rx,ry,rz)));
export const limb=(b,p,q,r0,r1,col,mat='matte',seg=6)=>{const a=V(...p),c=V(...q),d=c.clone().sub(a),l=d.length();return b.geo(new THREE.CylinderGeometry(r1,r0,l,seg,1,true),col,mat,new THREE.Matrix4().compose(a.add(c).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()),V(1,1,1)))};
const chain=(b,P,R,col,mat,seg)=>{for(let i=1;i<P.length;i++){limb(b,P[i-1],P[i],R[i-1],R[i],col,mat,seg);if(i<P.length-1)ell(b,...P[i],R[i],R[i],R[i],col,mat,0,seg||8)}};
/** Asian elephant: domed forehead, small ears, highest at the back. sw = where the trunk swings, tusks for bulls */
export function elephant(b,{sw=0,tusk=false}={}){const c='#7d756c',d='#6a635c';
 ell(b,0,1.72,0,.72,.78,1.28,c,'matte',0,11);ell(b,0,1.95,-.15,.55,.68,.9,c);ell(b,0,1.75,-.85,.6,.7,.55,c);
 for(const[x,z,f]of[[.4,.85,.1],[-.4,.8,-.08],[.4,-.85,-.1],[-.4,-.9,.12]]){limb(b,[x,1.55,z],[x,.75,z+f*.4],.3,.21,c);limb(b,[x,.78,z+f*.4],[x,0,z+f],.21,.23,c);ell(b,x,.05,z+f+.14,.2,.07,.12,'#a79c8c','matte',0,5)}
 ell(b,0,2.08,1.42,.42,.55,.46,c);ell(b,.17,2.5,1.4,.22,.2,.27,c);ell(b,-.17,2.5,1.4,.22,.2,.27,c);
 for(const s of[1,-1]){ell(b,s*.5,2.02,1.18,.1,.42,.32,d,'matte',.25);ell(b,s*.37,2.16,1.66,.045,.045,.045,'#17120f','matte',0,5);if(tusk)chain(b,[[s*.2,1.75,1.75],[s*.26,1.4,2.08],[s*.22,1.32,2.45]],[.06,.05,.02],'#ece2c8')}
 chain(b,[[0,2,1.72],[sw*.1,1.55,1.98],[sw*.25,1,2.05],[sw*.5,.45,2.02],[sw*.75,.2,2.2]],[.27,.2,.15,.1,.07],c);
 limb(b,[0,1.95,-1.35],[.05,.95,-1.5],.05,.03,d);ell(b,.05,.88,-1.5,.05,.14,.05,'#2e2926','matte',0,5)}
/** reticulated giraffe of Lewa, 4.7 m; the net pattern comes from the coat material */
export function giraffe(b){const c='#a4562a',m='coat',w='#e7d9bb';
 ell(b,0,2.45,0,.4,.52,.9,c,m,-.22,11);ell(b,0,2.7,.55,.34,.5,.42,c,m,-.3);
 for(const[x,z,f]of[[.24,.6,.05],[-.24,.62,-.12],[.24,-.62,-.1],[-.24,-.6,.12]]){limb(b,[x,2.35,z],[x,1.15,z+f],.17,.085,c,m);limb(b,[x,1.17,z+f],[x,.12,z+f*.6],.08,.06,w);limb(b,[x,0,z+f*.6],[x,.14,z+f*.6],.09,.075,'#4a3a2c')}
 chain(b,[[0,2.75,.65],[0,3.55,1.08],[0,4.38,1.42]],[.3,.19,.13],c,m,8);limb(b,[0,3.05,.52],[0,4.45,1.28],.05,.05,'#7a3f1f');
 ell(b,0,4.5,1.6,.14,.16,.24,c,m);ell(b,0,4.42,1.86,.09,.1,.2,w);
 for(const s of[1,-1]){limb(b,[s*.07,4.6,1.5],[s*.08,4.82,1.45],.03,.03,c);ell(b,s*.08,4.83,1.45,.04,.04,.04,'#2a1c14','matte',0,5);ell(b,s*.22,4.58,1.45,.12,.05,.05,w);ell(b,s*.13,4.54,1.68,.03,.035,.035,'#120d0a','matte',0,5)}
 limb(b,[0,2.5,-.88],[0,1.6,-1.02],.035,.02,c);ell(b,0,1.42,-1.02,.05,.2,.05,'#2a1c14','matte',0,5)}
/** Grevy's zebra: narrow stripes, white belly, big round ears */
export function zebra(b,down){const c='#f3efe6',m='stripe';
 ell(b,0,1.08,0,.29,.33,.68,c,m,0,11);ell(b,0,.92,0,.22,.2,.5,c);
 for(const[x,z,f]of[[.15,.48,.05],[-.15,.5,-.06],[.15,-.5,-.06],[-.15,-.48,.05]]){limb(b,[x,1,z],[x,.5,z+f],.11,.055,c,m);limb(b,[x,.52,z+f],[x,.08,z+f],.052,.04,c,m);limb(b,[x,0,z+f],[x,.09,z+f],.06,.05,'#2a2624')}
 const h=down?[0,.5,1.25]:[0,1.72,1.02];chain(b,[[0,1.2,.5],down?[0,.85,.95]:[0,1.5,.8],h],[.22,.15,.11],c,m);
 limb(b,[0,1.42,.4],down?[0,.85,1.05]:[0,1.88,.86],.05,.05,'#26211f');const k=down?.9:.75;limb(b,h,[0,h[1]-.3*k,h[2]+.3],.12,.065,c,m);ell(b,0,h[1]-.3*k,h[2]+.31,.07,.07,.08,'#3a322e');
 for(const s of[1,-1])ell(b,s*.1,h[1]+.14,h[2]-.03,.05,.12,.03,'#4a433e','matte',0,5);limb(b,[0,1.25,-.64],[0,.6,-.78],.03,.05,'#4a433e')}
/** white rhinoceros grazing */
export function rhino(b){const c='#8d8578';ell(b,0,1.05,0,.62,.62,1.2,c,'matte',0,11);ell(b,0,1.35,.6,.45,.42,.5,c);
 for(const[x,z]of[[.36,.75],[-.36,.7],[.36,-.8],[-.36,-.75]]){limb(b,[x,.9,z],[x,0,z],.25,.18,c)}
 limb(b,[0,1.2,.9],[0,.75,1.6],.42,.27,c);limb(b,[0,.78,1.5],[0,.32,2.05],.29,.2,c);ell(b,0,.3,2.08,.21,.14,.13,'#7b7468');
 limb(b,[0,.62,2.02],[0,1.15,2.4],.11,.012,'#5f564b');limb(b,[0,.85,1.8],[0,1.1,1.92],.09,.015,'#5f564b');
 for(const s of[1,-1]){ell(b,s*.22,1.18,1.4,.07,.17,.05,c);ell(b,s*.25,.75,1.72,.035,.035,.035,'#17120f','matte',0,5)}limb(b,[0,1.2,-1.15],[0,.6,-1.25],.05,.025,c)}
export function flamingo(b,k){const c=['#f0a08c','#f4b3a0','#ec8d7c'][k%3],l='#d9a79c';
 ell(b,0,.92,0,.14,.15,.27,c,'matte',.2,7);limb(b,[.04,.85,0],[.04,0,.02],.016,.014,l,'matte',3);if(k%2)limb(b,[-.04,.85,0],[-.04,0,.05],.016,.014,l,'matte',3);else{limb(b,[-.04,.85,0],[-.04,.5,.12],.016,.014,l,'matte',3);limb(b,[-.04,.5,.12],[-.03,.72,-.1],.014,.012,l,'matte',3)}
 ell(b,0,.88,-.28,.06,.07,.14,'#c9453c','matte',.5,6);
 const P=k%4===1?[[0,1,.22],[0,.98,.46],[0,.62,.52],[0,.25,.5]]:k%4===3?[[0,1,.2],[0,1.12,.3],[0,1.05,.1],[0,1.06,-.08]]:[[0,1,.22],[0,1.08,.4],[0,1.3,.34],[0,1.5,.36],[0,1.55,.46]];chain(b,P,[.055,.04,.032,.03,.03],c,'matte',4);
 const h=P.at(-1),dn=k%4===1;ell(b,h[0],h[1],h[2]+.02,.04,.045,.06,c,'matte',0,6);limb(b,[0,h[1],h[2]+.05],[0,h[1]-.1,h[2]+(dn?-.02:.12)],.028,.01,'#2b2422','matte',4)}
/** king penguin, 95 cm */
export function penguin(b){const k='#2b3138';ell(b,0,.45,-.02,.165,.36,.155,'#76828c','matte',0,9);ell(b,0,.42,.035,.145,.33,.135,'#f4f1e8','matte',0,9);ell(b,0,.69,.075,.09,.08,.07,'#f0b23c','matte',0,6);
 ell(b,0,.8,0,.085,.12,.09,k);for(const s of[1,-1]){ell(b,s*.072,.81,-.01,.03,.06,.04,'#f08a1c','matte',0,5);ell(b,s*.18,.47,-.01,.022,.22,.07,k,'matte',.12,6);ell(b,s*.07,.03,.08,.05,.03,.09,'#23211f','matte',0,6)}
 limb(b,[0,.84,.06],[0,.86,.23],.024,.007,k,'matte',5);limb(b,[0,.825,.07],[0,.84,.19],.014,.005,'#e8842a','matte',4);limb(b,[0,.2,-.12],[0,.03,-.25],.06,.02,k,'matte',5)}
/** a keeper in the green work clothes who walks ahead */
export function keeper(b){limb(b,[.1,.9,0],[.1,.05,.08],.1,.07,'#4a4a3e');limb(b,[-.1,.9,0],[-.1,.05,-.08],.1,.07,'#4a4a3e');ell(b,.1,.05,.13,.06,.05,.14,'#2a2320','matte',0,5);ell(b,-.1,.05,-.03,.06,.05,.14,'#2a2320','matte',0,5);
 ell(b,0,1.17,0,.21,.34,.14,'#3f6a45');ell(b,0,.92,0,.18,.14,.13,'#4a4a3e');for(const s of[1,-1]){limb(b,[s*.21,1.38,0],[s*.28,1.08,.03],.065,.055,'#3f6a45');limb(b,[s*.28,1.08,.03],[s*.26,.85,.14],.05,.04,'#3f6a45');ell(b,s*.26,.82,.16,.04,.05,.04,'#c99a7c')}
 limb(b,[0,1.42,0],[0,1.55,.01],.055,.05,'#c99a7c');ell(b,0,1.64,.01,.09,.125,.105,'#c99a7c');ell(b,0,1.7,-.02,.1,.09,.11,'#3f6a45')}
