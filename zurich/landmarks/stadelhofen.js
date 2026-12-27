// Bahnhof Stadelhofen: the station house of 1894 and Santiago Calatrava's rebuilding of 1990: the third track dug into the hill under a concrete
// box beam on slanting steel columns, the promenade with its planted pergola on top, the curved glass roof on the square side.
// Curve, heights and outlines follow the official survey; js/levels.js opens the hill for the third track.
import{at as A,near,LEN}from'./stadelhofen-curve.js';
const X=834,Z=712,Y0=5.39,PI=Math.PI;
const lerp=T=>s=>{let i=1;while(i<T.length-1&&s>T[i][0])i++;const a=T[i-1],b=T[i],t=Math.max(0,Math.min(1,(s-a[0])/(b[0]-a[0])));return a[1]+(b[1]-a[1])*t};
const every=(L,k)=>lerp(L.map((v,i)=>[i*k,v]));
const bed=lerp([[0,-2.72],[30,-2.28],[66,-1.98],[120,-1.83],[262,-1.63]]);
const pf=lerp([[0,-1.65],[30,-1.35],[60,-1.05],[72,-.84],[90,-.96],[110,-.93],[130,-.74],[162,-.88],[215,-.84],[262,-.6]]);
const top=lerp([[0,5.52],[44,5.36],[52,6],[66,6.2],[85,6.42],[120,6.6],[262,6.72]]);
const h16=every([9.6,9.5,9.9,10,10,10,10.1,10.1,10.1,10.1,9.4,6.5,6.35,6.45,9.2,9.9,10.4,10.3,10.3,10.4,10.6,10.5,10.3,10.3,10.4,10.2,10,10.4,11.2,11.2,11.1,11.1,11.2,11.1,11.1,11.1,11.1,11.6,11.8,12,12,11.9,11.8,11.5],6);
const h19=every([10,10,10.6,10.6,10.4,10.2,10.1,10.1,9.8,8.9,6.9,6.5,6.35,6.45,7,8.8,10,10.4,10.4,10.5,10.5,10.4,10.4,10.4,10.4,10.5,10.2,10.8,11.3,11.6,11.9,11.9,12.1,12.2,12,11.9,12,13.6,14,14.1,14.2,13.9,14,13.9],6);
const h22=every([10.2,10.2,11,10.9,10.4,9.9,9.9,9.4,8.6,7.5,6.8,6.5,6.35,6.45,6.6,6.9,8.3,9.6,10.4,10.4,10.4,10.4,10.4,10.4,10.4,10.4,10.3,10.9,11.2,11.6,12,12.1,12.2,12.4,12.7,12.4,12.4,14.3,14.9,15.1,15,14.9,14.9,14.8],6);
const G1=[66.5,81],G2=[154.6,160.6],inG=(s,g,m=0)=>s>g[0]-m&&s<g[1]+m;            // where Schanzengasse and Falkenweg cross
const S0=2,S1=LEN-2,CON='#b9b6ae',CON2='#aaa79f',CON3='#c8c5bd',STEEL='#59646a',STEEL2='#77838a',PAVE='#9b9993',GREEN=['#3f6b2c','#54823a','#6b9447','#2f5626'];
const P=(s,d,y)=>{const f=A(s);return[f.x+f.nx*d,y,f.z+f.nz*d]};
export default{id:'stadelhofen',name:'Bahnhof Stadelhofen',x:X,z:Z,y:Y0,radius:900,
hide:[{id:'2934C478'},{id:'B32E8653'},{id:'E26B3B1B'},{id:'4450AEB5'}],clear:[{x:847.3,z:698.2,r:2},{x:867.7,z:723.0,r:2},{x:867.2,z:726.0,r:2},{x:863.8,z:723.2,r:2},{x:844.0,z:689.7,r:2},{x:840.9,z:686.9,r:2},{x:838.0,z:683.7,r:2},{x:832.0,z:676.6,r:2},{x:825.3,z:669.4,r:2},{x:820.8,z:675.4,r:2},{x:787.3,z:623.2,r:2},{x:795.9,z:640.1,r:2}],
build(ctx,kit){const{THREE}=kit,b=new kit.Builder(),R=kit.rng('stadelhofen');
 // closed profile [[d,y]..] (counter-clockwise, d to the right) drawn along the curve; yf gives the height it hangs on
 const sweep=(q,s0,s1,yf,col,mat='stone',step=4,B=b)=>{const n=Math.max(1,Math.round((s1-s0)/step)),T=[],ring=s=>q.map(p=>P(s,p[0],(typeof p[1]==='function'?p[1](s):yf(s)+p[1])));let a=ring(s0);const cap=(r,e)=>{for(let i=1;i<r.length-1;i++)e?T.push(r[0],r[i+1],r[i]):T.push(r[0],r[i],r[i+1])};
  const first=a;for(let k=1;k<=n;k++){const c=ring(s0+(s1-s0)*k/n);for(let i=0;i<q.length;i++){const j=(i+1)%q.length;T.push(a[i],a[j],c[j],a[i],c[j],c[i])}a=c}cap(first,0);cap(a,1);B.face(T,col,mat)};
 const rect=(d0,d1,y0,y1)=>[[d0,y0],[d1,y0],[d1,y1],[d0,y1]];
 const across=(s,fn)=>{const f=A(s);b.at(f.x,0,f.z,Math.atan2(-f.nz,f.nx),fn)};          // local x = towards the hill, z = along the track
 const along=(s,d,y,fn)=>{const p=P(s,d,y),f=A(s);b.at(...p,Math.atan2(-f.nx,-f.nz),fn)}; // local x = along the track, +z = towards the square
 const bar=(p,q,r0,r1,col,mat='paint',seg=6,B=b)=>{const u=new THREE.Vector3(...p),v=new THREE.Vector3(...q),d=v.clone().sub(u),l=d.length();B.geo(new THREE.CylinderGeometry(r1,r0,l,seg,1,true),col,mat,new THREE.Matrix4().compose(u.add(v).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize()),new THREE.Vector3(1,1,1)))};
 const wire=(d,yf,s0,s1,col=STEEL2,w=.018,step=4)=>sweep([[d-w,-w],[d+w,-w],[d,w]],s0,s1,yf,col,'paint',step);

 // ---------- tracks and platforms
 for(const d of[1.6,5.7,13.05])for(const e of[-.74,.74])sweep([[d+e-.05,-.1],[d+e+.05,-.1],[d+e+.035,.2],[d+e-.035,.2]],S0,S1,bed,'#77706a','metal',5);
 sweep(rect(11.2,14.8,-.5,.03),S0,S1,bed,'#6f665c');
 for(let s=S0+1;s<S1;s+=.75)along(s,13.05,bed(s)+.02,()=>b.face([[-.12,.06,1.2],[.12,.06,1.2],[.12,.06,-1.2],[-.12,.06,-1.2]],'#5f574e'));
 const plat=(d0,d1,s0,s1)=>{sweep(rect(d0,d1,-3.6,0),s0,s1,pf,PAVE,'stone',5)};
 plat(-4.7,.05,S0,S1);plat(7.3,11.4,S0,S1);
 for(const[a,c]of[[-.3,.02],[7.33,7.65],[11.05,11.37]])sweep(rect(a,c,0,.025),S0,S1,pf,'#c9c6bd','stone',5);
 for(const d of[-1.05,8.3,10.35])sweep(rect(d-.06,d+.06,0,.03),S0,S1,pf,'#eceae2','matte',5);
 // glass bricks that light the shopping passage below
 for(let s=20;s<S1-16;s+=3.2)for(const d of[-2.35,9.3])along(s,d,pf(s),()=>{b.box(0,.005,0,1.9,.025,.95,'#6d7674','stone');const q=[];for(let i=0;i<4;i++)for(let j=0;j<2;j++){const x=-.69+i*.46,z=-.22+j*.44,u=[x-.18,.045,z+.17],v=[x+.18,.045,z-.17];q.push(u,[v[0],.045,u[2]],v,u,v,[u[0],.045,v[2]])}b.face(q,'#7d9490','glow')});

 // ---------- the hill side: anchored wall, ribs, box beam with its rounded belly, slanting columns that split in three
 sweep([[14.7,s=>bed(s)-1],[15.3,s=>bed(s)-1],[15.3,s=>h16(s)-.1],[14.95,s=>h16(s)+.22],[14.7,s=>h16(s)+.22]],S0,S1,top,CON2,'stone',4);
 sweep([[14.95,s=>h16(s)-.6],[16.4,s=>h16(s)-.6],[22.2,s=>h22(s)-.8],[22.2,s=>h22(s)+.03],[18.9,s=>h19(s)+.06],[16.4,s=>h16(s)+.08],[14.95,s=>h16(s)+.08]],S0,G1[0],top,'#5c6b3a','matte',4);
 sweep([[14.95,s=>h16(s)-.6],[16.4,s=>h16(s)-.6],[22.2,s=>h22(s)-.8],[22.2,s=>h22(s)+.03],[18.9,s=>h19(s)+.06],[16.4,s=>h16(s)+.08],[14.95,s=>h16(s)+.08]],G1[1],S1,top,'#5c6b3a','matte',4);
 sweep([[10.2,-.75],[14.9,-.75],[22.4,s=>h22(s)-.5],[22.4,s=>h22(s)+.03],[19,s=>h19(s)+.03],[14.9,.18],[10.2,.02]],G1[0],G1[1],()=>5.98,'#7b7b7b','stone',3);
 const beam=[[7.4,-.34],[8.3,-.72],[9.6,-1.08],[11.2,-1.28],[13,-1.22],[14.75,-.9],[14.75,0],[7.4,0]];
 sweep(beam,S0,G1[0],top,CON,'stone',3);sweep(beam,G1[1],S1,top,CON,'stone',3);
 sweep([[10.2,-1.08],[11.2,-1.22],[13,-1.22],[14.75,-.9],[14.75,-.2],[10.2,-.2]],G1[0],G1[1],()=>5.9,CON,'stone',3);
 for(const g of[[S0,G1[0]],[G1[1],S1]]){sweep(rect(7.7,14.6,0,.05),...g,top,'#a8a498','stone',4);sweep(rect(7.28,7.62,-.3,.16),...g,top,CON3,'stone',3);sweep(rect(13.9,14.7,0,.5),...g,top,CON3,'stone',4)}
 const rib=[];{const lo=[[6.95,-.22],[8.2,-.98],[9.6,-1.45],[11.2,-1.72],[12.9,-1.75],[13.9,-2.3],[14.35,-3.6],[14.5,-5.4],[14.55,-7.4]];rib.push(...lo,[14.8,-7.4],[14.8,-.8],[11.2,-1.1],[8.6,-.6],[7.3,-.1])}
 for(let s=S0+1.5;s<S1-.5;s+=2){if(inG(s,G1,.3))continue;across(s,()=>b.slab(rib.map(p=>[p[0],top(s)+p[1]]),.17,.34,CON3,'stone'))}
 for(let s=G1[0]+1;s<G1[1];s+=2)across(s,()=>b.slab([[13.6,4.6],[14.2,3.4],[14.5,1],[14.55,-1.6],[14.8,-1.6],[14.8,4.9]],.17,.34,CON3,'stone'));
 for(let s=S0+4.5;s<S1-3;s+=6){if(inG(s,G1,1))continue;const y=pf(s),t=top(s),f=P(s,10.05,y),k=P(s,8.95,t-3.1);b.at(...f,()=>b.cyl(0,0,0,.3,.22,.12,STEEL,'paint',12));
  bar(f,P(s,9.45,y+(t-3.1-y)*.55),.11,.21,STEEL,'paint',8);bar(P(s,9.45,y+(t-3.1-y)*.55),k,.21,.15,STEEL,'paint',8);b.sphere(...k,.18,STEEL,'paint',7);
  for(const e of[-2,0,2])bar(k,P(s+e,e?8.7:10.6,t-(e?1.02:1.5)),.13,.055,STEEL,'paint',5)}
 for(let s=S0+2.5;s<S1;s+=4){if(inG(s,G1))continue;along(s,9.9,top(s)-1.24,()=>b.box(0,0,0,1.5,.07,.14,'#fff0d2','glow'));}

 // ---------- promenade: leaning railing, pergola of paired steel arms with cables
 const segs=[[S0+1,G1[0]-.4],[G1[1]+.4,S1-1]];
 for(const g of segs){for(const[h,o]of[[.35,.05],[.6,.11],[.85,.18]])wire(7.45-o,s=>top(s)+h,...g,'#a9b1b4',.014,6);sweep(rect(7.12,7.24,1.06,1.12),...g,top,STEEL2,'paint',3);
  for(let s=g[0];s<=g[1];s+=1.5)bar(P(s,7.46,top(s)-.05),P(s,7.18,top(s)+1.08),.045,.022,STEEL,'paint',4)}
 const arc=[[14.3,.45],[14.25,1.7],[13.5,2.75],[12.1,3.25],[10.4,3.3],[8.9,3.02],[7.5,2.45]],wid=[.1,.16,.2,.17,.13,.09,.03],up=[],dn=[];
 arc.forEach((p,i)=>{const a=arc[Math.max(0,i-1)],c=arc[Math.min(6,i+1)],l=Math.hypot(c[0]-a[0],c[1]-a[1]),nx=-(c[1]-a[1])/l,ny=(c[0]-a[0])/l;up.push([p[0]-nx*wid[i],p[1]-ny*wid[i]]);dn.push([p[0]+nx*wid[i],p[1]+ny*wid[i]])});
 const arm=[...up,...dn.reverse()];const area=arm.reduce((q,p,i)=>{const n=arm[(i+1)%arm.length];return q+p[0]*n[1]-n[0]*p[1]},0);if(area<0)arm.reverse();
 const pg=[[S0+3,G1[0]-2],[G1[1]+2,G2[0]],[G2[1],S1-3]];
 for(const g of pg){for(let s=g[0];s<=g[1];s+=3)across(s,()=>b.slab(arm.map(p=>[p[0],top(s)+p[1]]),.05,.1,STEEL2,'paint'));for(const p of arc.slice(1))wire(p[0],s=>top(s)+p[1]+.12,g[0],g[1],'#8c9698',.016,6)}
 // climbing plants: green in summer, bare stems and a little ivy in winter
 const green=new kit.Builder(),ivy=new kit.Builder(),card=(B,p,r,flat,col)=>{const T=[];for(let n=0;n<4;n++){const o=[p[0]+(R()-.5)*r*2.6,p[1]+(R()-.5)*r*(flat?.9:2.4),p[2]+(R()-.5)*r*2.6],a=R()*6.3,k=r*(.42+R()*.3),t=(R()-.5)*1.5,u=[Math.cos(a)*k,t*k*.6,Math.sin(a)*k],v=flat?[-Math.sin(a)*k*.7,(R()-.5)*k,Math.cos(a)*k*.7]:[(R()-.5)*k*.6,-k,(R()-.5)*k*.6];T.push([o[0]-u[0],o[1]-u[1],o[2]-u[2]],[o[0]+v[0],o[1]+v[1],o[2]+v[2]],[o[0]+u[0],o[1]+u[1],o[2]+u[2]])}B.face(T,col,'leaf')};
 for(const g of pg)for(let s=g[0];s<g[1];s+=.05){const q=.5+.5*Math.sin(s*.33)+.4*Math.sin(s*.117+1);if(R()>.35+q*.55)continue;const k=R()**.75*5.4,i=5-Math.min(5,Math.floor(k)),t=k%1,a=arc[i],c=arc[Math.min(6,i+1)];card(green,P(s,a[0]+(c[0]-a[0])*t,top(s)+a[1]+(c[1]-a[1])*t+.16-R()*.22),.24+R()*.24,true,GREEN[R()*4|0]);
  if(R()<.16)card(green,P(s,7.7+R()*.5,top(s)+2.3-R()*.5),.2+R()*.15,false,GREEN[R()*3|0])}
 for(const g of pg)for(let s=g[0];s<g[1]-4;s+=2.6)b.tube([.3,1.3,2.4,3.6].map((o,i)=>P(s+o,[14.1,13.3,11.2,8.6+R()*1.5][i]-R()*.3,top(s)+[.4,2.8,3.4,3.1][i])),.022,'#5d4c3a','wood',3);
 for(let s=S0+2;s<S1-2;s+=.16){if(inG(s,G1,1))continue;const h=h16(s),t=top(s)+.5;if(h-t<1)continue;const q=.55+.45*Math.sin(s*.21+2)*Math.sin(s*.077);const y=h+.25-R()**1.5*(h-t)*q*1.1;card(ivy,P(s,14.55+R()*.1,y),.22+R()*.2,false,['#39572a','#47682f','#2d4a23'][R()*3|0]);if(R()<.4)card(ivy,P(s,15.1+R()*2.6,h+.35),.3+R()*.35,true,['#45662f','#567a38','#35552a'][R()*3|0])}

 // ---------- square side: glass roof on leaning Y columns
 const cg=[[S0+3,G1[0]-1],[G1[1]+3,G2[0]-.5],[G2[1]+.8,S1-4]],tb=s=>pf(s)+3.35;
 const cr=[[-4.5,.02],[-3.6,.1],[-2.7,-.2],[-1.7,.2],[-.05,1.02],[-.05,1.1],[-1.7,.42],[-2.7,.24],[-3.6,.26],[-4.5,.12]];
 const milk='#d5e6e2';
 for(const g of cg){sweep([0,1,2,3,4,5,6,7].map(i=>[-2.7+Math.cos(i*PI/4)*.17,Math.sin(i*PI/4)*.17]),g[0],g[1],tb,STEEL,'paint',3);
  for(let s=g[0]+.4;s<g[1];s+=1.5)across(s,()=>b.slab(cr.map(p=>[p[0],tb(s)+p[1]]),.035,.07,STEEL2,'paint'));
  sweep([[-4.55,.2],[-3.6,.33],[-2.7,.32],[-1.7,.5],[0,1.18],[0,1.21],[-1.7,.53],[-2.7,.35],[-3.6,.36],[-4.55,.23]],g[0],g[1],tb,milk,'pane',3);
  for(const p of[[-4.55,.16],[0,1.12]])wire(p[0],s=>tb(s)+p[1],g[0],g[1],STEEL2,.045,3);
  for(let s=g[0]+3;s<g[1]-1.5;s+=6){const y=pf(s),f=P(s,-3.75,y),k=P(s,-3.25,y+1.75);b.at(...f,()=>b.cyl(0,0,0,.24,.18,.1,STEEL,'paint',10));bar(f,k,.075,.14,STEEL,'paint',9);for(const e of[-1.35,1.35])bar(k,P(s+e,-2.75,y+3.25),.11,.05,STEEL,'paint',5);bar(P(s,-3.25,y+1.75),P(s,-3.9,y+3.42),.05,.03,STEEL,'paint',5)
   along(s+3,-2.35,tb(s)-.22,()=>b.box(0,0,0,2.8,.06,.1,'#fff0d2','glow'))}}

 // ---------- tunnel mouths
 for(const[s,e]of[[S0,1],[S1,-1]])across(s,()=>{const t=top(s)+1.1,lo=bed(s)-1.5,arch=(a,c,h)=>{const o=[[a,lo+.1],[c,lo+.1]],r=(c-a)/2,m=(a+c)/2;for(let i=0;i<=12;i++){const q=i/12*PI;o.push([m+Math.cos(q)*r,h-1.5+Math.sin(q)*1.5])}return o};
  const H=[arch(-.6,7.1,4.3),arch(11.5,14.4,4.2)];b.slab([[-6,lo],[15.2,lo],[15.2,t],[-6,t]],.35,.7,CON2,'stone',H.map(h=>h.slice().reverse()));b.box(4.6,lo,-e*.7,21,t-lo-.3,.1,'#0b0c0d','matte');b.box(4.6,t,0,21.4,.18,1,CON3,'stone');
  });

 // ---------- footbridges: a tapering steel spine with struts under Falkenweg, lift towers where the upper bridges reach the promenade
 {const a=[24.3,1.5,26],c=[39.4,7.8,7.6],at=(t,o,y)=>{const dx=c[0]-a[0],dz=c[2]-a[2],l=Math.hypot(dx,dz);return[a[0]+dx*t-dz/l*o,a[1]+(c[1]-a[1])*t+y,a[2]+dz*t+dx/l*o]};
  const n=9;for(let i=0;i<n;i++){const u=i/n,v=(i+1)/n,q=t=>-.45-.75*Math.sin(t*PI);bar(at(u,0,q(u)),at(v,0,q(v)),.13,.13,STEEL,'paint',8);for(const o of[-1.05,1.05])bar(at(v,0,q(v)),at(v,o,-.3),.06,.035,STEEL,'paint',5)}
  for(const o of[-1.22,1.22]){for(let i=0;i<=14;i++)bar(at(i/14,o,-.1),at(i/14,o*1.12,1.08),.035,.02,STEEL,'paint',4);for(const h of[.4,.7,1.08])bar(at(0,o*(1+.12*h),h),at(1,o*(1+.12*h),h),h>1?.032:.012,h>1?.032:.012,STEEL2,'paint',5)}}
 for(const s of[190.5,239.6])along(s,8.9,top(s),()=>{b.box(0,0,0,1.7,.15,1.7,CON3,'stone').box(0,.15,0,1.5,4.9,1.5,milk,'pane').box(0,5.05,0,1.8,.12,1.8,STEEL,'paint');for(const i of[-1,1])for(const j of[-1,1])b.box(i*.78,.1,j*.78,.08,5,.08,STEEL,'paint')});

 // ---------- signs, clocks, timetables, benches
 const NAVY='#1f2f7a';
 const sign=(s,d,y,n)=>along(s,d,y,()=>{for(const r of[0,PI])b.at(0,0,0,r,()=>{b.text('Zürich Stadelhofen',0,0,.05,{size:.24,color:'#fff',bg:NAVY})});b.box(0,-.27,0,3.3,.54,.07,NAVY,'paint');for(const e of[-1.3,1.3])b.box(e,.27,0,.04,.75,.04,STEEL,'paint')});
 for(const s of[34,58,100,128,150,184,214])sign(s,-1.75,pf(s)+2.72);
 for(const s of[40,94,136,176,226])sign(s,9.3,pf(s)+3.7);
 for(const[s,d,n]of[[92,-1.6,'1'],[140,-1.6,'1'],[107,9.3,'2   3'],[165,9.3,'2   3']])across(s,()=>{const y=pf(s)+2.9;b.box(d,y-.25,0,n==='1'?.55:1.35,.5,.1,NAVY,'paint');for(const r of[0,PI])b.at(d,y,0,r,()=>b.text(n,0,0,.07,{size:.32,color:'#fff'}));b.box(d,y+.25,0,.04,d<0?.35:2.5,.04,STEEL,'paint')});
 for(const[s,d]of[[88,-1.5],[132,-1.5],[116,9.3]])across(s,()=>{const y=pf(s)+3.05;b.at(d,y,0,()=>{b.cyl(0,.42,0,.03,.03,d<0?.3:2.2,STEEL,'paint',6);b.geo(new THREE.CylinderGeometry(.46,.46,.16,28).rotateX(PI/2),'#33393c','paint');for(const r of[0,PI])b.at(0,0,0,r,()=>b.clock(0,0,.1,.42,{face:'#f7f7f4',mark:'#15171a',hand:'#15171a',roman:false}))})});
 for(const[s,d]of[[84.5,-4.1],[146,-4.1],[122,9.9],[172,9.9]])along(s,d,pf(s),()=>{for(const e of[-.95,.95])b.box(e,0,0,.07,2.05,.07,STEEL,'paint');b.box(0,.75,0,1.8,1.25,.08,'#e8e6df','paint');b.box(-.45,.82,.045,.8,1.1,.02,'#f3c51d','matte').box(.45,.82,.045,.8,1.1,.02,'#fbfaf5','matte');b.text('Abfahrt',-.45,1.79,.065,{size:.09,color:'#111'}).text('Ankunft',.45,1.79,.065,{size:.09,color:'#111'});for(let i=0;i<8;i++)for(const e of[-.45,.45])b.box(e,.9+i*.1,.056,.66,.025,.004,'#5a564a','matte')});
 for(let s=22;s<S1-20;s+=12)if(!inG(s,G1,2))for(const d of[-3.9,10.1])along(s+1.5,d,pf(s),()=>{for(const e of[-.8,.8])b.slab([[-.03,0],[.03,0],[.03,.42],[-.03,.42]],.2,.4,STEEL,'paint'),b.box(e,0,0,.06,.42,.4,STEEL,'paint');for(let i=0;i<4;i++)b.box(0,.42,-.2+i*.13,2,.04,.1,'#9a7449','wood')});

 // ---------- the gaping stair mouths down to the passage
 for(const[x,z]of[[-10.2,-16.3],[13.25,9.4]])b.at(x,-1.15,z,-.833,()=>{b.box(0,-1.2,0,8.9,1.32,3.5,'#15171a','matte');for(let i=0;i<14;i++)b.box(-3.9+i*.42,.12,0,.3,.012+(13-i)*.0022,2.8,`hsl(40,6%,${Math.round(56-i*3.6)}%)`,'stone');
  for(const e of[-1.65,1.65])b.box(0,-1.2,e,8.9,2.15,.28,CON,'stone');b.box(4.4,-1.2,0,.28,2.15,3.3,CON,'stone');for(const e of[-1.65,1.65])b.box(0,.95,e,9,.06,.36,CON3,'stone');
  for(let i=0;i<9;i++){const u=i/8,q=4.35-u*6.2,h=1.05+u*1.75;b.at(q,0,0,PI/2,()=>b.slab([[-1.72,.9],[-1.55,.9],[-1.2,h-.25],[0,h-.12],[1.2,h-.25],[1.55,.9],[1.72,.9],[1.32,h-.08],[0,h+.05],[-1.32,h-.08]],.05,.1,STEEL,'paint'))}
  b.face([[4.35,1.02,1.3],[-1.85,2.77,1.3],[-1.85,2.88,0],[4.35,1.13,0]].reverse(),'#7e8a8e','metal').face([[4.35,1.13,0],[-1.85,2.88,0],[-1.85,2.77,-1.3],[4.35,1.02,-1.3]].reverse(),'#7e8a8e','metal').face([[4.35,1.0,1.3],[-1.85,2.75,1.3],[-1.85,2.75,-1.3],[4.35,1.0,-1.3]],'#4a5357','metal');
  b.box(1,.8,0,3.6,.05,.2,'#ffe9c4','glow');b.at(-1.98,2.6,0,-PI/2,()=>b.box(0,-.2,-.03,2.2,.4,.06,NAVY,'paint').text('Gleis 1 2 3',0,0,.02,{size:.2,color:'#fff'}))});

 // ---------- station house of 1894: tall middle block between two single-storey wings
 b.at(-6.5,-1.05,3.9,-.833,()=>{const W='#e3d3a9',ST='#c6bb9f',ST2='#d5cbb2',RF='#69503f',fr={frame:'#efeadd',sill:ST2},door=(x,z,w,h)=>{b.window(x,.12,z,w,h,{arch:'round',frame:ST2,sill:false,bars:0,glass:'#3a4a50'});b.box(x,.12,z+.05,.06,h-.02,.05,ST2);b.box(x,.12,z+.05,w,.75,.07,'#5b4332','wood')};
  // wings
  for(const e of[-1,1])b.at(e*14.45,0,0,()=>{b.box(0,-2.5,0,16.5,3.1,14.6,ST,'stone').box(0,.6,0,16.4,4.1,14.4,W,'matte').box(0,4.35,0,16.75,.3,14.75,ST2,'stone').box(0,4.65,0,16.6,.4,14.6,W,'matte').box(0,5.05,0,17.2,.22,15.2,ST2,'stone');b.hip(0,5.27,0,16.6,1.55,14.6,RF,'tile',.35);
   for(const f of[0,PI])b.at(0,0,0,f,()=>{for(let i=0;i<4;i++){const x=-5.85+i*3.9;if(i===1||i===2)door(x,7.22,1.9,3.35);else b.window(x,1.15,7.22,1.7,2.5,{arch:'round',...fr,bars:0});b.box(x,3.55,7.26,.34,.5,.2,ST2,'stone')}for(let i=0;i<5;i++)b.box(-7.8+i*3.9,.6,7.24,.5,3.75,.12,ST2,'stone')});
   b.at(e*8.2,0,0,e*PI/2,()=>{for(let i=-1;i<2;i++)b.window(i*4,1.15,.02,1.6,2.5,{arch:'round',...fr,bars:0})})});
  // middle
  b.box(0,-2.5,0,12.6,3.1,15.1,ST,'stone').box(0,.6,0,12.4,12.4,14.9,W,'matte').box(0,4.75,0,12.75,.35,15.25,ST2,'stone').box(0,8.95,0,12.65,.22,15.15,ST2,'stone').box(0,12.55,0,12.9,.3,15.4,ST2,'stone').box(0,12.85,0,13.5,.3,16,ST2,'stone');b.at(0,13.15,0,PI/2,()=>b.hip(0,0,0,14.9,1.95,12.4,RF,'tile',.6));
  for(const e of[-1,1])for(const f of[-1,1])for(let i=0;i<22;i++)b.box(e*6.0,.65+i*.54,f*7.24,i%2?.62:.95,.46,.62,ST2,'stone');
  for(const f of[0,PI])b.at(0,0,0,f,()=>{for(let i=-1;i<2;i++){const x=i*3.7;door(x,7.47,2.1,3.7);b.window(x,6.05,7.47,1.35,2.2,{...fr,bars:1});b.box(x,8.4,7.5,1.95,.14,.34,ST2,'stone');b.face([[x-1,8.54,7.66],[x+1,8.54,7.66],[x,8.92,7.66]],ST2,'stone');b.window(x,9.75,7.47,1.3,2,{...fr,bars:1});b.box(x,11.95,7.48,1.7,.16,.2,ST2,'stone')}
   for(const x of[-1.85,1.85])b.box(x,5.95,7.47,.1,6.6,.06,ST2,'stone')});
  for(const e of[-1,1])b.at(e*6.21,0,0,e*PI/2,()=>{for(let i=-1;i<2;i++){b.window(i*4,7.2,0,1.2,1.5,fr);b.window(i*4,9.75,0,1.2,2,fr)}});
  for(const[x,z]of[[-3.4,-3],[3.4,2.6]])b.box(x,12.9,z,.8,2.9,1.1,'#a58a6d','brick').box(x,15.8,z,1,.15,1.3,ST,'stone');
  // iron and glass roof over the entrance, low hall towards the platform
  b.face([[-6.2,4.35,7.55],[-6.2,4.05,11.4],[6.2,4.05,11.4],[6.2,4.35,7.55]],'#cfe0dc','pane');for(let i=0;i<=6;i++){const x=-6.2+i*12.4/6;b.slab([[x-.03,4.2],[x+.03,4.2],[x+.03,4.32],[x-.03,4.32]],11.4,3.9,STEEL,'paint')}b.box(0,3.93,11.4,12.6,.2,.1,STEEL,'paint');
  for(const x of[-6,-2,2,6]){b.cyl(x,-.6,11.15,.09,.07,4.6,STEEL,'paint',10);b.tube([[x,3.2,11.15],[x,3.8,10.6],[x,4.1,9.6]],.035,STEEL,'paint',5)}
  b.box(0,-2,-10.2,11.4,5.6,5.2,W,'matte').box(0,3.6,-10.2,11.9,.22,5.7,ST2,'stone');b.at(0,0,-12.8,PI,()=>{for(let i=-1;i<2;i++)door(i*3.5,.02,2,2.9)});
  b.text('Bahnhof Stadelhofen',0,5.42,7.52,{size:.42,color:'#4a3f2f',font:'Georgia,serif'});
  for(const x of[-3.85,3.85])b.sphere(x,3.75,9.6,.16,'#ffe2b0','glow',10)});

 const G=b.build();for(const[k,B]of[['green',green],['ivy',ivy]]){const m=B.build();m.name=k;G.add(m);G.userData[k]=m}
 // the new levels can be ridden on: promenade, island platform, the wall's top and Schanzengasse behind the bridge
 const line=(d,w,yf,s0,s1,name)=>{const p=[],y=[];for(let s=s0;;s=Math.min(s1,s+5)){const q=P(s,d,0);p.push(q[0]+X,q[2]+Z);y.push(yf(s)+Y0);if(s===s1)break}const xs=p.filter((v,i)=>!(i&1)),zs=p.filter((v,i)=>i&1);return{c:11,w,p,y,name,sta:1,x0:Math.min(...xs)-w,x1:Math.max(...xs)+w,z0:Math.min(...zs)-w,z1:Math.max(...zs)+w}};
 G.userData.decks=[line(11.1,7.2,s=>top(s)+.05,S0+1,G1[0],'Promenade'),line(11.1,7.2,s=>top(s)+.05,G1[1],S1-1,'Promenade'),line(9.35,4.1,pf,S0+1,S1-1,'Perron'),line(16.9,4,s=>Math.max(h16(s),h19(s))+.08,S0,G1[0],''),line(16.9,4,s=>Math.max(h16(s),h19(s))+.08,G1[1],S1,''),line(16.5,12,()=>6.35,G1[0],G1[1],'Schanzengasse')];
 return G},
update(dt,ctx,o){const u=o.userData;u.tick?.();if(u.green)u.green.visible=ctx.time.season!=='winter';
 u.w=(u.w||0)-dt;if(u.w>0)return;u.w=1;const t=this.home?.(ctx);if(t?.decks&&!t.decks.some(d=>d.sta))t.decks.push(...u.decks)},
home(ctx){return ctx.world.tiles.get('3_2')}};
