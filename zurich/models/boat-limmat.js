// Small craft of river and lake: the electric Limmat boats Fluvius, Navalis and Pontus (2023, 22.5 x 3.8 m, 60 seats, low enough for the bridges),
// pedalos, sailing boats, covered rowing boats, a small motor boat, mooring buoy and pile. Bow towards -z, y = 0 is the waterline.
import * as THREE from 'three';
import {MAT,patch,rng} from '../js/kit.js';
const PI=Math.PI,H=PI/2,W='#f5f5f0',BLUE='#1c5fa6',DARK='#25292c',STEEL='#c9d0d3',TEAK='#a67a4c';
const mk=(o,p={})=>patch(new THREE.MeshStandardMaterial({vertexColors:true,...o}),{vhead:'varying vec3 lp;\n',head:'varying vec3 lp;\n',...p,vert:'lp=position;'+(p.vert||'')});
const D2={side:THREE.DoubleSide};
let mats;const M=()=>mats??={
 // gel coat: a little weed and scum along the waterline
 hull:mk({roughness:.28,...D2},{color:'{float g=n3(lp*vec3(.8,.4,.8));diffuseColor.rgb*=.95+.06*g;float w=1.-smoothstep(.02,.3+.12*n3(vec3(lp.z*3.,1.,lp.x)),lp.y);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.66,.68,.56),w*.7);}'}),
 inner:mk({roughness:.75,...D2},{emit:'totalEmissiveRadiance+=vColor.rgb*(.03+uNight*vec3(1.,.78,.5)*1.25);'}),
 clear:mk({roughness:.04,metalness:.1,transparent:true,depthWrite:false,...D2},{color:'{float f=1.-abs(dot(normalize(cameraPosition-wp),normalize(wn)));diffuseColor.a=.17+.6*f*f*f;}'}),
 teak:mk({roughness:.75},{color:'{float x=lp.x/.11,n=clamp(1.-length(wp-cameraPosition)/25.,0.,1.);diffuseColor.rgb*=.84+.25*h31(vec3(floor(x),floor(lp.z/2.),3.));diffuseColor.rgb*=1.-.55*n*smoothstep(.41,.47,abs(fract(x)-.5))*step(.5,abs(wn.y));}'}),
 wetwood:mk({roughness:.7,...D2},{color:'diffuseColor.rgb*=.72+.45*n3(lp*vec3(16.,9.,1.3));diffuseColor.rgb*=.55+.45*smoothstep(-.1,.35,lp.y);'}),
 cloth:mk({roughness:.92,...D2},{color:'diffuseColor.rgb*=.8+.28*n3(lp*vec3(5.,3.,2.1))+.05*n3(lp*40.);'}),
 sail:mk({roughness:.8,...D2},{vert:'transformed.x+=sin(uTime*3.1+position.y*1.7+position.z*2.)*.02;',color:'{float s=abs(fract(lp.y*.8+lp.z*.12)-.5);diffuseColor.rgb*=.97-.13*smoothstep(.475,.49,s);}',emit:'totalEmissiveRadiance+=vColor.rgb*.13*(1.-uNight);'}),
 flag:mk({roughness:.85,...D2},{vert:'{float a=clamp((position.z-FZ)*1.2,0.,1.);transformed.x+=sin(uTime*5.-position.z*5.)*.07*a;}'.replace('FZ','10.7')})};
const parts=(b,L)=>{const g=b.geometries(),m=M(),o=Object.entries(g).map(([k,geometry])=>({geometry,material:m[k]||MAT[k],mat:k==='clear'?'pane':k}));if(L?.length)o.push(letters(L));return{parts:o}};
/** all lettering of a boat on one picture: [{s,x,y,z,ry,h,c,f,rx}] */
function letters(L){const c=document.createElement('canvas'),R=96,g=c.getContext('2d');c.width=1024;c.height=R*L.length;const P=[],N=[],T=[],I=[],v=new THREE.Vector3(),q=new THREE.Quaternion(),e=new THREE.Euler();
 L.forEach((l,r)=>{g.font=`${l.f||'700'} 64px "Helvetica Neue",Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=l.c;const w=Math.min(1000,g.measureText(l.s).width+16);g.fillText(l.s,512,R*r+R/2,1000);const k=l.h/46,o=P.length/3;q.setFromEuler(e.set(l.rx||0,l.ry,0,'YXZ'));const n=new THREE.Vector3(0,0,1).applyQuaternion(q);
  for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){v.set(a*w*k/2,b*R*k*.48,0).applyQuaternion(q);P.push(v.x+l.x,v.y+l.y,v.z+l.z);N.push(n.x,n.y,n.z);T.push(.5+a*w/2048,1-(r+.5-b*.48)/L.length)}I.push(o,o+1,o+2,o,o+2,o+3)});
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(T,2));G.setIndex(I);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
 return{geometry:G,mat:'light',material:new THREE.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:.5,polygonOffset:true,polygonOffsetFactor:-2})}}
/** skin over sections: S[i] = [[x,y,z],...]; smooth shading */
function skin(b,S,col,mat){const n=S[0].length,p=[],ix=[];for(const s of S)for(const q of s)p.push(...q);for(let i=0;i<S.length-1;i++)for(let j=0;j<n-1;j++){const a=i*n+j;ix.push(a,a+1,a+n,a+1,a+n+1,a+n)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return b.geo(g,col,mat)}
const span=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n);
/** someone sitting: seat height y, facing -z when ry=0 */
const SKIN=['#e3b894','#c98f68','#8a5a3c','#f0cba8'],HAIR=['#3a2a1e','#7a5230','#1c1a19','#c9a45c','#8d8a86'],TOP=['#b23a35','#2f5d86','#e2c04c','#4c7a55','#e9e6dc','#5a4a72','#d9793a','#30363c'];
function sit(b,x,y,z,ry,r,o={}){const p=a=>a[r()*a.length|0],t=o.top||p(TOP),s=p(SKIN),l=p(['#2c3644','#6b6255','#394a63']),mat=o.mat||'matte',k=.94+r()*.1;b.at(x,y,z,ry,()=>{b.cyl(0,0,.02,.17,.2,.5,t,mat,7).cyl(0,.48,.02,.055,.055,.12,s,mat,5).sphere(0,.7,0,.115,s,mat,7).dome(0,.71,.02,.128,p(HAIR),mat,7,1);
  for(const e of[-1,1]){b.tube([[e*.2,.44,.02],[e*.25,.2,-.1],o.arms?[e*.16,.26,-.42]:[e*.12,.12,-.24]],.045,t,mat,5);b.tube([[e*.09,.06,0],[e*.1,.09,-.42],o.pedal?[e*.1,-.12+e*.09,-.72]:[e*.1,-.36,-.44]],.07,l,mat,5)}},k)}
// ---- the Limmat boat ----
const hb=z=>{const t=(z+11.25)/22.5;return t<.27?1.9*Math.pow(Math.sin(Math.min(1,t/.27)*H),.72):t>.93?1.9-1.6*(t-.93)*(t-.93)/.0049*.1:1.9},sheer=z=>.68+.3*Math.pow(Math.max(0,(-z-5)/6.25),2);
const Z0=-6.9,Z1=8.3;   // glass cabin
const cab=(z,d=0)=>{const w=Math.min(1.72,hb(z)-.13);return[[-w,.7],[-w*.9,1.4],[-w*.62,1.63],[0,1.72],[w*.62,1.63],[w*.9,1.4],[w,.7]].map(([x,y])=>[x*(1-d),y-d])};
function limmat(b,v){const name=['Fluvius','Navalis','Pontus'][v],r=rng('limmat'+v),L=[];
 const zs=[...span(-11.25,-5.2,14),...span(-4,10,7),...span(10.4,11.25,3)];
 for(const s of[-1,1]){const S=(y0,y1,o0,o1,col,mat='hull')=>{const q=zs.map(z=>[[s*(hb(z)*o0(z)),y0(z),z+(o0(z)<.95&&z<-10?.5*(1-o0(z)):0)],[s*(hb(z)*o1(z)),y1(z),z]]);skin(b,s>0?q:q.map(p=>p.reverse()),col,mat)},one=()=>1;
  S(()=>-.5,()=>.12,z=>.8-.25*Math.max(0,(-z-5)/6.25),z=>.94-.1*Math.max(0,(-z-5)/6.25),'#22405e');                                       // underwater body and boot top
  S(()=>.12,z=>sheer(z)-.27,z=>.94-.1*Math.max(0,(-z-5)/6.25),one,W);S(z=>sheer(z)-.27,z=>sheer(z)-.15,one,()=>1.004,BLUE);S(z=>sheer(z)-.15,z=>sheer(z)+.03,()=>1.004,one,W);
  b.tube(zs.filter((z,i)=>i%2===0||z<-8).map(z=>[s*(hb(z)+.015),sheer(z)-.29,z]),.045,DARK,'matte',6)}                                      // rubbing strake
 b.face([[-1.74,-.4,11.25],[1.74,-.4,11.25],[1.74,.71,11.25],[-1.74,.71,11.25]],W,'hull').box(0,.36,11.26,3.46,.12,.03,BLUE,'hull');
 const deck=(a,e,n,y,col,mat,k=.985)=>{const z=span(a,e,n);skin(b,z.map(q=>[[-hb(q)*k,y(q),q],[hb(q)*k,y(q),q]]),col,mat)};
 deck(-11.2,Z0+.1,10,z=>sheer(z)-.03,'#b9c0c1','hull');deck(8.2,11.25,3,()=>.4,TEAK,'teak',.97);for(const s of[-1,1])skin(b,span(Z0,Z1,8).map(z=>[[s*1.6,.69,z],[s*1.885,.67,z]]),'#cfd5d5','hull');
 deck(Z0,Z1,4,()=>.09,'#4b555c','inner',.9);
 // cabin: glass sides and glass roof between slim white frames
 const n=11,cz=span(Z0+.0,Z1,n);skin(b,cz.map(z=>cab(z)),'#a9c4cb','clear');
 for(let i=0;i<=n;i++)b.tube(cab(cz[i]).map(p=>[p[0],p[1],cz[i]]),i===0||i===n?.045:.028,i===0||i===n?W:'#e4e8e8','paint',5);
 for(const j of[0,1,5,6]){b.tube(cz.map(z=>{const p=cab(z)[j];return[p[0],p[1],z]}),j%6?.035:.04,j%6?W:'#dfe4e4','paint',5)}
 for(const j of[2,4])b.tube([cz[0],cz[n]].map(z=>{const p=cab(z)[j];return[p[0],p[1],z]}),.022,'#e4e8e8','paint',5);
 b.box(0,1.68,(Z0+Z1)/2,.3,.06,Z1-Z0,W,'paint');for(const z of span(Z0+1,Z1-1,8))b.box(0,1.655,z,.16,.02,.8,'#ffe3b4','glow');
 b.box(0,1.745,4.9,.24,.035,5.6,'#1b2430','glass').box(0,1.745,-1.5,.24,.035,5.6,'#1b2430','glass');                                               // solar cells along the spine
 // raked windscreen and bow dome
 {const a=cab(Z0),f=a.map(([x,y])=>[x*.86,.72+(y-.7)*.1,Z0-1.35]),q=[a.map(p=>[p[0],p[1],Z0]),f].reverse();skin(b,q,'#a9c4cb','clear');b.tube(f,.035,W,'paint',5);for(const j of[1,3,5])b.tube([[a[j][0],a[j][1],Z0],f[j]],.028,W,'paint',5);b.tube([[-.5,.9,Z0-1.08],[-.15,1.32,Z0-.58]],.012,DARK,'matte',4)}
 // rear bulkhead with door
 b.box(-1.18,.4,Z1,.86,1.0,.05,W,'hull').box(1.18,.4,Z1,.86,1.0,.05,W,'hull').box(0,.36,Z1+.02,1.4,.1,.1,STEEL,'metal');b.face([[-.75,.42,Z1],[.75,.42,Z1],[.75,1.66,Z1],[-.75,1.66,Z1]],'#a9c4cb','clear');for(const x of[-.75,0,.75])b.box(x,.4,Z1,.04,1.26,.06,W,'paint');b.box(.1,.95,Z1+.06,.03,.3,.04,STEEL,'metal');
 // seats 2 + 2 in blue cloth, people on some
 for(let i=0;i<13;i++){const z=-4.7+i*.96;for(const x of[-1.13,-.65,.65,1.13]){b.box(x,.09,z+.05,.07,.34,.3,'#8b9398','inner').box(x,.41,z,.43,.08,.44,'#2a62a4','inner');b.at(x,.45,z+.23,0,()=>b.box(0,0,0,.43,.56,.06,'#2f6cb3','inner').box(0,.45,.005,.4,.12,.08,'#e9ecec','inner'),1,.12);if(r()<.42)sit(b,x,.5,z,0,r,{mat:'inner'})}}
 // helm
 b.box(-.45,.09,-6.65,1.35,.72,.5,'#d7dcdd','inner').box(-.45,.8,-6.6,1.2,.05,.3,DARK,'inner').box(-.75,.86,-6.62,.34,.2,.03,'#7fc1d8','light').at(-.35,.92,-6.3,0,()=>b.torus(0,0,0,.16,.018,DARK,'inner',14),1,-.5);b.box(-.4,.09,-5.75,.12,.36,.12,DARK,'inner').box(-.4,.44,-5.75,.5,.08,.46,DARK,'inner').box(-.4,.5,-5.5,.48,.6,.08,DARK,'inner');sit(b,-.4,.5,-5.75,0,rng('kapitaen'+v),{top:'#f2f4f4',mat:'inner',arms:1});
 // rails, bitts, lights, life ring
 const rail=(p,h)=>{b.tube(p.map(q=>[q[0],q[1]+h,q[2]]),.022,STEEL,'metal',6);b.tube(p.map(q=>[q[0],q[1]+h*.5,q[2]]),.012,STEEL,'metal',5);for(const q of p)b.tube([q,[q[0],q[1]+h,q[2]]],.018,STEEL,'metal',5)};
 for(const s of[-1,1]){rail([[s*1.72,.68,10.1],[s*1.7,.68,11.1],[s*.75,.68,11.13]],.75);rail([-10.9,-10.3,-9.6,-8.9].map(z=>[s*(hb(z)-.08),sheer(z),z]),.42);for(const z of[-9.4,10.6]){const y=z<0?sheer(z)-.02:.42;b.cyl(s*(hb(z)-.32),y,z,.06,.06,.2,DARK,'metal',8).box(s*(hb(z)-.32),y+.15,z,.26,.05,.07,DARK,'metal')}
  for(const z of[-3.5,1.5,6.5])b.cyl(s*1.99,.08,z,.085,.085,.42,DARK,'matte',8);                                                          // fenders
  const zl=-7.6;b.box(s*(hb(zl)-.1),sheer(zl),zl,.1,.12,.2,s<0?'#ff2a1c':'#17e06a','glow');
  const yaw=(z)=>s*H+s*Math.atan((hb(z+.3)-hb(z-.3))/.6)*1,z=-8.15;L.push({s:name.toUpperCase(),x:s*(hb(z)*.985+.02),y:sheer(z)-.42,z,ry:yaw(z),h:.17,c:'#174f8d'});
  L.push({s:'ZSG',x:s*1.925,y:.27,z:7.5,ry:s*H,h:.2,c:'#174f8d'},{s:'Zürichsee-Schifffahrt',x:s*1.925,y:.27,z:4.6,ry:s*H,h:.15,c:'#174f8d',f:'500'},{s:'100 % elektrisch',x:s*1.925,y:.27,z:-2,ry:s*H,h:.13,c:'#3b8f4c',f:'500'})}
 L.push({s:name.toUpperCase(),x:0,y:.58,z:11.27,ry:0,h:.13,c:'#174f8d'},{s:'ZÜRICH',x:0,y:.23,z:11.27,ry:0,h:.11,c:'#174f8d'});
 b.at(.95,1.02,Z1+.09,0,()=>b.torus(0,0,0,.24,.06,'#f0642c','matte',18).torus(0,0,0,.24,.063,W,'matte',4,.5));b.sphere(0,1.79,Z0+.1,.05,'#ffffff','glow',7).sphere(0,.76,11.2,.045,'#ffffff','glow',7).cyl(0,sheer(-10.95),-10.75,.02,.015,.62,STEEL,'metal',6);
 b.cyl(0,.68,10.95,.018,.014,.95,W,'metal',6);const F=[10.97,11.2,11.4,11.6];for(let i=0;i<3;i++)b.face([[0,1.16,F[i]],[0,1.16,F[i+1]],[0,1.6,F[i+1]],[0,1.6,F[i]]],'#d8232a','flag');b.face([[.012,1.35,11.12],[.012,1.35,11.44],[.012,1.42,11.44],[.012,1.42,11.12]],'#fff','flag').face([[.012,1.22,11.25],[.012,1.22,11.32],[.012,1.54,11.32],[.012,1.54,11.25]],'#fff','flag').face([[-.012,1.35,11.12],[-.012,1.35,11.44],[-.012,1.42,11.44],[-.012,1.42,11.12]],'#fff','flag').face([[-.012,1.22,11.25],[-.012,1.22,11.32],[-.012,1.54,11.32],[-.012,1.54,11.25]],'#fff','flag');
 b.cyl(.8,.4,9.6,.2,.2,.5,'#e8ebeb','paint',10);sit(b,-.9,.62,9.3,0,r);b.box(-.9,.4,9.35,1.3,.2,.45,'#2a62a4','matte');return parts(b,L)}
/** open hull of a small boat: l long, w wide, freeboard f; bow at -l/2 */
const shell=(l,w,f,tr=.72,rise=.18)=>{const hw=t=>w/2*(t<.55?Math.pow(Math.sin(t/.55*H),.75):1-(1-tr)*((t-.55)/.45)**2),top=t=>f+rise*(1-t)**2*(t<1?1:0),z=t=>-l/2+l*t;return{hw,top,z,draw(b,out,inn,mat='hull',n=10){for(const s of[-1,1]){const q=span(0,1,n).map(t=>[[0,-.22,z(t)+(1-t)**4*.5],[s*hw(t)*.72,-.16,z(t)+(1-t)**4*.35],[s*hw(t)*.93,top(t)*.4,z(t)+(1-t)**4*.15],[s*hw(t),top(t),z(t)]]);skin(b,s>0?q:q.map(p=>p.reverse()),out,mat);if(inn)skin(b,span(0,1,n).map(t=>[[s*Math.max(0,hw(t)-.05),top(t),z(t)+.05],[s*hw(t)*.66,.05,z(t)+.14]]),inn,mat);b.tube(span(0,1,n).map(t=>[s*hw(t),top(t),z(t)]),.03,out===W?BLUE:'#6b4526','wood',5)}
  if(inn)skin(b,span(.04,1,6).map(t=>[[-hw(t)*.68,.05,z(t)],[hw(t)*.68,.05,z(t)]]),inn,mat);b.face([[-hw(1)*.8,-.16,l/2],[hw(1)*.8,-.16,l/2],[hw(1),f,l/2],[-hw(1),f,l/2]],out,mat)}}};
function row(b,v){const h=shell(5.2,1.62,.42),blue=v===1?'#24457a':'#2a68b0';h.draw(b,['#7c4f2b',W,'#8a5a33','#2f5b4a'][v],v>1?'#9c6d42':null,v===1?'hull':'wetwood');
 if(v<2){// cover pulled over a ridge pole, hanging down at the edge, lashed with a white line
  const S=span(.015,1.005,14).map((t,i)=>{const w=h.hw(Math.min(1,t))+.045,y=h.top(t),r=.3*Math.sin(Math.min(1,t*1.15+.06)*PI*.8)+(i%4===2?.03:-.012),z=h.z(t);return[[-w-.01,y-.17-(i%2)*.025,z],[-w,y+.03,z],[-w*.55,y+r*.52,z],[0,y+r,z],[w*.55,y+r*.52,z],[w,y+.03,z],[w+.01,y-.17-(i%2)*.025,z]].reverse()});skin(b,S,blue,'cloth');const e=S[14].map(p=>p);for(let i=0;i<5;i++)b.face([e[i],e[i+1],e[6]],blue,'cloth');
  for(const s of[-1,1])b.tube(span(.03,1,16).map((t,i)=>[s*(h.hw(t)+.066),h.top(t)-.1+(i%2)*.075,h.z(t)]),.009,'#e8e4d6','matte',4)}
 else{for(const z of[-1.2,.1,1.5])b.box(0,.27,z,1.3-Math.max(0,-z-.6)*.35,.035,.26,TEAK,'wetwood');for(const s of[-1,1]){b.tube([[s*.3,.34,-1.75],[s*.36,.36,1.25]],.024,'#c79a62','wood',6);b.box(s*.37,.35,1.5,.13,.02,.6,'#c79a62','wood');b.cyl(s*.78,.42,.05,.02,.02,.1,STEEL,'metal',5)}}
 b.tube([[0,.52,-2.5],[.1,.2,-3],[.15,-.1,-3.4]],.014,'#d8d0b8','matte',4);return parts(b)}
function motor(b){const h=shell(6,2.15,.68,.86,.2);h.draw(b,W,null);skin(b,span(.02,.45,6).map(t=>[[-h.hw(t)*.97,h.top(t)-.01,h.z(t)],[0,h.top(t)+.07,h.z(t)],[h.hw(t)*.97,h.top(t)-.01,h.z(t)]].reverse()),'#e9ebe6','hull');
 const S=span(.42,1,9).map((t,i)=>{const w=h.hw(t)*1.02,y=h.top(t),r=.5*Math.sin((t-.36)/.7*PI)**.7+(i%3===1?.03:0);return[[-w,y-.08,h.z(t)],[-w*.8,y+r*.7,h.z(t)],[0,y+r,h.z(t)],[w*.8,y+r*.7,h.z(t)],[w,y-.08,h.z(t)]].reverse()});skin(b,S,'#1f3f72','cloth');b.box(0,.05,3.15,.34,.75,.36,DARK,'paint').box(0,-.4,3.2,.12,.5,.2,DARK,'paint');for(const s of[-1,1])b.tube([[s*.75,.75,-1.9],[s*.6,1.02,-2.2],[0,1.1,-2.75]],.016,STEEL,'metal',5);b.tube([[0,.8,-2.9],[0,.3,-3.4],[0,-.1,-3.9]],.014,'#d8d0b8','matte',4);return parts(b)}
/** pedal boat: two floats, two seats side by side, paddle wheel box behind; first part white so that every boat gets its colour */
function pedalo(b,v){const r=rng('ped'+v);
 for(const s of[-1,1]){skin(b,span(0,1,9).map(t=>{const z=-1.65+3.3*t,w=.27*Math.pow(Math.sin(Math.min(1,t/.28)*H),.6)*(t>.9?.92:1)+.01,k=t<.3?(1-t/.3)**2:0;return[[0,-.18+k*.3,z],[-w,-.05+k*.25,z],[-w,.26+k*.1,z],[-w*.7,.34+k*.07,z],[w*.7,.34+k*.07,z],[w,.26+k*.1,z],[w,-.05+k*.25,z],[0,-.18+k*.3,z]].map(p=>[p[0]+s*.56,p[1],p[2]]).reverse()}),'#fff','paint');b.box(s*.56,-.02,1.62,.5,.34,.05,'#fff','paint')}
 b.box(0,.27,.0,.7,.06,2.7,'#dfe3e3','matte').box(0,.3,-1.0,.62,.3,.5,'#fff','paint');b.at(0,.3,1.05,0,()=>b.geo(new THREE.CylinderGeometry(.42,.42,.56,14,1,false,0,PI),'#fff','paint',new THREE.Matrix4().makeRotationZ(H)));
 for(const s of[-1,1]){b.box(s*.37,.33,.35,.56,.16,.5,'#33485a','matte');b.at(s*.37,.45,.6,0,()=>b.box(0,0,0,.56,.5,.07,'#33485a','matte'),1,.25);b.tube([[s*.37-.12,.36,-.62],[s*.37+.12,.42,-.68]],.03,DARK,'metal',5);b.tube([[s*.8,.34,.55],[s*.8,.62,.45],[s*.8,.62,.05]],.02,STEEL,'metal',5)}
 b.tube([[0,.34,.2],[0,.72,.02]],.018,STEEL,'metal',5);b.sphere(0,.74,.02,.04,DARK,'matte',6);
 if(v===1){const p=span(0,1,9).map(t=>[0,1.62-1.38*t+.13*Math.sin(t*PI*2)*-1,.75+1.25*t]);skin(b,p.map(q=>[[-.27,q[1]+.14,q[2]],[-.24,q[1],q[2]],[.24,q[1],q[2]],[.27,q[1]+.14,q[2]]].reverse()),'#f2c21c','hull');for(const s of[-1,1]){b.tube([[s*.24,.35,.72],[s*.25,1.62,.72],[s*.25,2.0,.78]],.022,STEEL,'metal',5)}for(let i=0;i<4;i++)b.box(0,.6+i*.27,.71,.48,.03,.07,STEEL,'metal')}
 if(v<2){sit(b,-.37,.49,.35,0,r,{pedal:1});sit(b,.37,.49,.35,0,r,{pedal:1,arms:r()<.5})}b.text;return parts(b)}
/** sailing boat of 8 m: v 0/1 under sail on either tack, 2 at its mooring, 3 a small dinghy with one person */
function sail(b,v){const din=v===3,l=din?4.2:8,w=din?1.4:2.4,f=din?.32:.72,h=shell(l,w,f,.66,din?.08:.22),s=v===1?-1:1,y=din?.3:.85,mz=din?-1.05:-.9,T=din?5.6:10.6,r=rng('sail'+v);h.draw(b,W,din?'#dfe4e4':null);
 if(!din){// deck, cabin with ports, cockpit
  const dk=(a,e,n)=>skin(b,span(a,e,n).map(t=>[[-h.hw(t)*.98,h.top(t)-.01,h.z(t)],[0,h.top(t)+.04,h.z(t)],[h.hw(t)*.98,h.top(t)-.01,h.z(t)]].reverse()),TEAK,'teak');dk(.02,.6,7);dk(.94,1,1);for(const e of[-1,1])skin(b,span(.6,.94,3).map(t=>[[e*h.hw(t)*.62,f+.02,h.z(t)],[e*h.hw(t)*.98,h.top(t),h.z(t)]]),TEAK,'teak');b.box(0,.3,2.15,1.5,.04,2.7,TEAK,'teak').box(-.72,.32,2.15,.06,.42,2.7,W,'hull').box(.72,.32,2.15,.06,.42,2.7,W,'hull');
  skin(b,[[-2.2,.02],[-1.6,.3],[.75,.42],[.8,.0]].map(([z,k])=>{const q=.72*Math.min(1,(z+3.6)/2);return[[-q,.74,z],[-q*.9,.74+k*.8,z],[0,.74+k,z],[q*.9,.74+k*.8,z],[q,.74,z]].reverse()}),W,'hull');for(const e of[-1,1])for(const z of[-1.1,-.2])b.box(e*.655,.88,z,.05,.13,.6,'#1f2b33','glass');b.box(0,.72,.82,.6,.4,.04,'#7a4a26','wood');b.tube([[0,.72,3.75],[.12,.86,2.7]],.025,'#a8743e','wood',5);
  for(const e of[-1,1]){b.tube([-3.6,-2.5,-1,.6,2,3.5].map(z=>[e*(h.hw((z+4)/8)-.05),1.3,z]),.008,STEEL,'metal',4);for(const z of[-2.5,-1,.6,2,3.5])b.cyl(e*(h.hw((z+4)/8)-.05),.72,z,.012,.012,.6,STEEL,'metal',4)}b.tube([[-.5,.95,-3.5],[-.3,1.35,-3.8],[.3,1.35,-3.8],[.5,.95,-3.5]],.018,STEEL,'metal',5)}
 b.cyl(0,din?.05:.72,mz,.065,.035,T,'#d9dcdc','metal',8);const mt=T+(din?.05:.72);
 if(!din){for(const e of[-1,1]){b.tube([[e*1.1,.78,mz+.15],[e*.55,mt*.55,mz+.05],[0,mt-.6,mz]],.008,STEEL,'metal',4)}b.box(0,mt*.55,mz+.03,1.1,.03,.05,'#d9dcdc','metal');b.tube([[0,.95,-3.85],[0,mt-1.1,mz]],.009,STEEL,'metal',4).tube([[0,.8,3.95],[0,mt,mz]],.007,STEEL,'metal',4);b.sphere(0,mt+.03,mz,.04,'#fff','glow',6)}
 const bl=din?2.5:3.7,A=v===2?0:s*.32,by=y+(din?.35:.72),bx=t=>Math.sin(A)*bl*t,bz=t=>mz+.08+Math.cos(A)*bl*t;b.tube([[0,by,mz],[bx(1),by,bz(1)]],din?.03:.045,'#d9dcdc','metal',7);
 if(v===2){skin(b,span(0,1,8).map((t,i)=>{const k=.2*(1-t*.55)+(i%2)*.02;return[[0,by-.1,bz(t)],[-k*.8,by+.02,bz(t)],[-k*.6,by+k*1.4,bz(t)],[0,by+k*2,bz(t)],[k*.6,by+k*1.4,bz(t)],[k*.8,by+.02,bz(t)],[0,by-.1,bz(t)]].reverse()}),'#1f4f94','cloth')}
 else{// main sail with roach and belly, foresail
  const H1=mt-by-.25,S=span(0,1,12).map(q=>{const c=(1-q)**.82*.97+.03,tw=A+s*.22*q;return span(0,1,6).map(t=>{const d=bl*c*t,be=s*Math.sin(t**.8*PI)*bl*c*.1;return[Math.sin(tw)*d+be*Math.cos(tw),by+.08+H1*q,mz+.07+Math.cos(tw)*d]})});skin(b,S,din?'#f7f7f2':'#f4f1e6','sail');
  if(!din){const J=span(0,1,10).map(q=>{const k=1-q,tz=-3.85+(mz+3.85)*q*.92,ty=1.0+(mt-2.2)*q,c=2.95*k+.02;return span(0,1,5).map(t=>{const d=c*t,a=s*(.3+.2*q);return[Math.sin(a)*d+s*Math.sin(t**.8*PI)*c*.12,ty+.1*t,tz+Math.cos(a)*d]})});skin(b,J,'#f4f1e6','sail');b.tube([[bx(.85),by,bz(.85)],[0,.8,2.6]],.012,'#c33b33','matte',4)}
  if(din)sit(b,-s*.52,.34,.75,-s*H*.8,r,{arms:1});else{sit(b,-s*.8,.78,2.6,s*-H,r,{arms:1});sit(b,-s*.8,.78,1.6,s*-H,r)}}
 return parts(b,din?null:[-1,1].map(e=>({s:'ZH '+(4021+v*317),x:e*(h.hw(.2)*.97+.03),y:.62,z:h.z(.2),ry:e*(H+.42),h:.13,c:'#26384c'})))}
export default{id:'boat-limmat',provides:['boat_limmat','boat_pedalo','boat_sail','boat_row','boat_motor','boat_buoy','boat_pile'],variants:{boat_limmat:3,boat_pedalo:3,boat_sail:4,boat_row:4,boat_motor:1,boat_buoy:1,boat_pile:1},
 make(kit,name,v){const b=new kit.Builder();switch(name){case'boat_limmat':return limmat(b,v);case'boat_pedalo':return pedalo(b,v);case'boat_sail':return sail(b,v);case'boat_row':return row(b,v);case'boat_motor':return motor(b);
  case'boat_buoy':b.sphere(0,.12,0,.32,'#f2f0e6','hull',12).cyl(0,.1,0,.327,.327,.08,'#e2571e','hull',14).torus(0,.5,0,.06,.015,STEEL,'metal',8);return parts(b);
  default:b.cyl(0,-2,0,.13,.12,3.7,'#6f5a42','wetwood',9).cone(0,1.7,0,.15,.12,'#8d9599',"metal",9);return parts(b)}}};
