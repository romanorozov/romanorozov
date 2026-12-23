// Kunsthaus Zürich and Heimplatz: Karl Moser's building of 1910 with its reliefs, the Pfister brothers' exhibition hall on stilts of 1958,
// David Chipperfield's extension opened in 2021, Rodin's Gates of Hell by the entrance and the front of the Schauspielhaus in the Pfauen.
// Outlines and heights follow the official models; the back of the old complex is the official shape in new materials (kunsthaus-shell.js).
import{V,I}from'./kunsthaus-shell.js';
const PI=Math.PI,LIME='#d9d1bd',LIME2='#cdc4ae',LIME3='#e2dbc9',MOS='#c9bfa6',MOS2='#d6cdb6',MOS3='#b3a88f',BRASS='#a98e62',BRASS2='#7b6645',DARK='#23282a',BRONZE='#7f7a62',BRONZE2='#4a4a3c',PF='#c4bfb2';
// run fn in the frame of a wall from p to q (left to right seen from outside), origin in the middle at ground level, +z outwards
const wall=(b,p,q,fn)=>{const dx=q[0]-p[0],dz=q[1]-p[1];b.at((p[0]+q[0])/2,0,(p[1]+q[1])/2,Math.atan2(-dz,dx),()=>fn(Math.hypot(dx,dz)))};
export default{id:'kunsthaus',name:'Kunsthaus Zürich',x:827,z:268,radius:1000,hide:[{id:'BFE365CF'},{id:'A4B314D1'}],
build(ctx,kit){const{THREE,MAT,patch}=kit,b=new kit.Builder(),R=kit.rng('kunsthaus');
 const std=o=>new THREE.MeshStandardMaterial({vertexColors:true,roughness:.92,...o});
 const U='vec3 kt=normalize(vec3(wn.z,0.,-wn.x)+1e-5);float ku=dot(wp,kt);float far=clamp(1.-length(wp-cameraPosition)/130.,.2,1.);';
 // dressed stone in courses; fine sawn limestone; precast panels; lit rooms behind glass; bronze with green runs
 MAT.khAshlar??=patch(std(),{color:`{${U}float r=wp.y/.62;float q=ku/1.35+step(1.,mod(floor(r),2.))*.5;float j=max(smoothstep(.93,.97,abs(fract(r)*2.-1.)),smoothstep(.965,.985,abs(fract(q)*2.-1.)))*step(abs(wn.y),.5);diffuseColor.rgb*=(.88+.13*h31(vec3(floor(r),floor(q),5.))+.08*n3(wp*4.))*(1.-.3*j*far);diffuseColor.rgb*=1.-.14*smoothstep(.5,.85,n3(wp*vec3(2.2,.2,2.2)));}`});
 MAT.khLime??=patch(std({roughness:.86}),{color:'diffuseColor.rgb*=.93+.07*n3(wp*vec3(1.4,.6,1.4))+.05*n3(wp*11.);'});
 MAT.khPanel??=patch(std(),{color:`{${U}float q=ku/1.25,r=(wp.y-17.27-4.5)/4.6;float j=max(smoothstep(.955,.98,abs(fract(q)*2.-1.)),smoothstep(.985,.993,abs(fract(r)*2.-1.)))*step(abs(wn.y),.5);diffuseColor.rgb*=(.92+.08*h31(vec3(floor(q),floor(r),2.))+.06*n3(wp*6.))*(1.-.4*j*far);diffuseColor.rgb*=1.-.16*smoothstep(.5,.85,n3(wp*vec3(2.5,.15,2.5)));}`});
 MAT.khRoom??=patch(std({roughness:.07,metalness:.5}),{emit:'{float l=.55+.6*n3(wp*vec3(.5,.7,.5));totalEmissiveRadiance+=vec3(1.,.66,.34)*uNight*l*.62;}'});
 MAT.khBronze??=patch(std({roughness:.5,metalness:.45}),{color:'diffuseColor.rgb=mix(diffuseColor.rgb*(.75+.5*n3(wp*5.)),vec3(.2,.29,.23),smoothstep(.55,.85,n3(wp*vec3(5.,.8,5.)))*.4+.22*max(0.,wn.y));'});
 const L='khLime',A='khAshlar',Z='khBronze';

 // ---------- Chipperfield extension: 61.8 x 60.8 m, three floors of fins between flat bands
 b.at(45,0,-55.4,-.5426,()=>{const W=61.8,D=60.8,T=[[.55,6.75],[7.3,13.6],[14.15,20.2]],set=.46;
  b.box(0,-3.4,0,W-2*set,24.3,D-2*set,LIME2,L);                                      // the wall behind the fins
  b.box(0,20.2,0,W+.1,.55,D+.1,LIME3,L).box(0,20.75,0,W-.16,.45,D-.16,LIME,L);          // cornice
  for(const y of[6.75,13.6])b.box(0,y,0,W+.06,.55,D+.06,LIME3,L);
  // roof lights over the top-floor galleries
  for(let i=0;i<7;i++)for(let k=0;k<7;k++)if(i!==3)b.box((i-3)*7.6,21.2,(k-3)*7.6,5.6,.5,5.6,'#9aa3a4','matte');
  // one fin: slender, with softened front edges. d = how far it stands out
  const fin=(x,y,h)=>{const w=.11,d=set-.02,c=.06,P=[[-w,-.02],[-w,d-c],[-w+c,d],[w-c,d],[w,d-c],[w,-.02]],q=[];for(let i=0;i<5;i++){const[a,e]=P[i],[f,g]=P[i+1];q.push([x+a,y,e],[x+f,y,g],[x+f,y+h,g],[x+a,y,e],[x+f,y+h,g],[x+a,y+h,e])}b.face(q,LIME,L)};
  // openings per side and floor: [from, to] in metres from the middle, seen from outside
  const O=[[[[-26,-9.5],[8.5,26]],[[-27,-12],[-3,5],[14,27]],[[-22,-5],[6,25]]],[[[-24,-14],[4,16]],[[-20,-2],[10,26]],[[-26,-12],[2,20]]],[[[-25,-5],[6,24]],[[-26,-8],[4,22]],[[-20,0],[10,26]]],[[[-18,-6],[12,24]],[[-25,-10],[0,18]],[[-14,4],[14,27]]]];
  const door=[4.2,2,3.4,1.5];
  for(let s=0;s<4;s++){const w=s%2?D:W,d=s%2?W:D;b.at(Math.sin(s*PI/2)*(d/2-set),0,Math.cos(s*PI/2)*(d/2-set),s*PI/2,()=>{
   const dw=s%2?0:door[s],n=Math.round((w-.5)/.76),st=(w-.5)/n;
   T.forEach(([y0,y1],f)=>{for(let i=0;i<=n;i++){const x=-(w-.5)/2+i*st;if(f===0&&Math.abs(x)<dw+.15)continue;fin(x,y0,y1-y0)}
    for(const[a,c]of O[s][f]){const l=c-a,x=(a+c)/2;b.box(x,y0+.25,.03,l,y1-y0-.5,.06,'#2c3233','khRoom');
     b.box(x,y0+.12,.06,l+.24,.13,.12,BRASS2,'metal').box(x,y1-.25,.06,l+.24,.13,.12,BRASS2,'metal');for(let i=0;i<=Math.round(l/3.04);i++)b.box(a+i*l/Math.round(l/3.04),y0+.2,.05,.09,y1-y0-.4,.1,BRASS2,'metal')}});
   b.box(0,-3.4,.23,w-.1,3.95,.46,LIME2,L);                                           // plinth
   if(dw){b.box(0,-.2,.24,dw*2,.78,.5,LIME3,L);
    for(const e of[-1,1])b.box(e*(dw+.16),-.3,.3,.34,7.05,.62,BRASS,'metal');b.box(0,5.6,.3,dw*2,1.2,.6,BRASS,'metal');
    b.box(0,.05,.52,dw*2,.05,.08,BRASS2,'metal');
    const m=Math.max(2,Math.round(dw*2/1.7)),lw=dw*2/m;for(let i=0;i<m;i++){const x=-dw+(i+.5)*lw,g=s===0&&i>0&&i<m-1;
     b.box(x,.06,.52,lw-.05,5.5,.08,g?'#30322c':BRASS,g?'khRoom':'metal');
     if(g){for(const e of[-1,1])b.box(x+e*(lw/2-.1),.06,.57,.14,5.5,.08,BRASS,'metal');b.box(x,.06,.57,lw,.3,.08,BRASS,'metal').box(x,2.75,.57,lw,.12,.08,BRASS,'metal')}
     else for(let k=1;k<8;k++)b.box(x-lw/2+k*lw/8,.1,.57,.03,5.4,.03,BRASS2,'metal');
     b.tube([[x+(i%2?-1:1)*(lw/2-.22),.75,.7],[x+(i%2?-1:1)*(lw/2-.22),2.35,.7]],.03,'#d8b46a','metal',7)}
    b.box(0,5.54,.45,dw*2-.3,.06,.5,'#ffd9a0','glow')}
   if(s===0){b.text('KUNSTHAUS',0,6.18,.63,{size:.52,color:'#3a2a12',weight:500});for(let i=0;i<3;i++)b.box(0,-.25-i*.12,1.3+i*.4,10+i*.8,.3,1.7,LIME3,L)}
  })}
 });

 // ---------- the old complex behind the fronts, official shape
 {const P=i=>[V[i*3]/50,V[i*3+1]/50,V[i*3+2]/50],G={};const e1=new THREE.Vector3(),e2=new THREE.Vector3();
  for(let t=0;t<I.length;t+=3){const a=P(I[t]),c=P(I[t+1]),d=P(I[t+2]);e1.set(c[0]-a[0],c[1]-a[1],c[2]-a[2]);e2.set(d[0]-a[0],d[1]-a[1],d[2]-a[2]);const ny=e1.cross(e2).normalize().y,top=Math.max(a[1],c[1],d[1]);
   const k=Math.abs(ny)<.25?'w':ny>.97?'f':top>19.2?'t':'z';(G[k]??=[]).push(a,c,d)}
  for(const[k,c,m]of[['w',MOS,A],['f','#a9a69c','matte'],['t','#8b5a42','tile'],['z','#8a8b85','matte']])if(G[k])b.geo(new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(new Float32Array(G[k].flat()),3)),c,m)}

 // a tall Moser window: stone surround, bronze bars
 const win=(x,y,w,h,z=.02)=>{b.window(x,y,z,w,h,{frame:MOS2,sill:MOS2,bars:2,depth:.16,glass:'#33434d',mat:'khRoom'});b.box(x,y+h+.1,z+.12,w+.5,.22,.3,MOS3,L)};
 // stone figures in low relief. A pose is a list of limbs [x0,y0,x1,y1,thickness]
 const limb=(l,z,c,m,f=.6,lean=0)=>{for(const[x,y,u,v,r]of l)b.at(0,0,z,0,()=>{const l=Math.hypot(u-x,v-y),g=lean?new THREE.CylinderGeometry(r*.75,r,l+r,4,1,true):new THREE.CapsuleGeometry(r,l,2,6),M=new THREE.Matrix4().makeRotationZ(Math.atan2(v-y,u-x)-PI/2).setPosition((x+u)/2,(y+v)/2,0);b.geo(g,c,m,M)},[1,1,f])};
 const HORSE=[[-.5,1.12,.42,1.16,.27],[.42,1.22,.78,1.72,.15],[.78,1.76,1.02,1.52,.09],[.4,1,.72,.62,.09],[.72,.62,.56,.3,.05],[.3,.95,.36,.5,.09],[.36,.5,.22,.06,.055],[-.55,1,-.78,.55,.11],[-.78,.55,-.66,.08,.055],[-.45,.95,-.4,.52,.1],[-.4,.52,-.58,.08,.055],[-.76,1.2,-1.02,.7,.05]];
 const RIDER=[[-.08,1.42,.02,1.92,.12],[.05,2.12,.06,2.16,.1],[-.02,1.42,.24,1.08,.08],[.24,1.08,.12,.72,.055],[.02,1.86,.32,1.98,.05],[.02,1.88,-.32,1.98,.05]];
 const WALK=[[0,.95,.06,1.5,.14],[.08,1.72,.09,1.78,.11],[0,.92,.26,.5,.09],[.26,.5,.2,.06,.06],[0,.92,-.24,.5,.09],[-.24,.5,-.46,.1,.06],[.06,1.45,.4,1.3,.055],[.4,1.3,.62,1.56,.045],[.06,1.45,-.3,1.2,.055]];
 const FALL=[[-.35,.4,.2,.62,.14],[.4,.78,.43,.8,.11],[-.35,.4,-.6,.72,.09],[-.6,.72,-.85,.2,.06],[-.35,.35,-.95,.14,.07],[.18,.6,.42,.16,.055],[.18,.62,-.02,1.05,.05]];
 const metope=(x,y,k)=>b.at(0,0,.12,0,()=>{b.box(x,y,.0,2.5,2.5,.1,'#978b6d',L);for(const e of[-1,1])b.box(x+e*1.29,y-.14,.09,.16,2.78,.24,MOS2,L).box(x,y+1.25+e*1.3-.08,.09,2.6,.16,.24,MOS2,L);
  b.at(x,y+.05,0,0,()=>{const f=k%2?-1:1,go=(P,dx,dy=0,s=1,m=f)=>limb(P.map(([a,c,d,e,r])=>[(a*m+dx)*s,c*s+dy,(d*m+dx)*s,e*s+dy,r*s]),.07,MOS2,L);
   if(k%5===2){go(WALK,-.55,.05,1.15,1);go(WALK,.5,.05,1.15,-1)}else if(k%5===4){go(HORSE,0,.02,1.02);go(FALL,-.1,.0,.8,-f)}else{go(HORSE,0,.02,1.02);go(RIDER,0,.02,1.02)}})});

 // ---------- Moser: lower exhibition wing with the entrance, seen from Heimplatz
 wall(b,[14.4,48.4],[-10.1,34],w=>{const h=w/2;b.box(0,-2.5,.14,w,3.4,.3,MOS3,A).box(0,10.6,.2,w+.2,.35,.5,MOS2,L).box(0,10.95,.32,w+.4,.28,.75,MOS2,L).box(0,6.15,.12,w,.24,.26,MOS2,L);
  for(let i=0;i<6;i++)b.box(-h+.5+i*3.25,.9,.1,.75,9.7,.24,MOS2,L);
  for(let i=0;i<5;i++)metope(-h+2.125+i*3.25,7.1,i);
  for(let i=0;i<4;i++)win(-h+2.125+i*3.25,1.9,1.7,3.1);
  // entrance: steps, four square piers, bronze doors
  b.at(h-6.2,0,0,0,()=>{b.box(0,5,1.2,10.6,.9,2.6,MOS2,L).box(0,5.9,1.3,11,.25,3,MOS3,L);for(let i=0;i<4;i++){const x=-4.8+i*3.2;b.box(x,.3,2.05,.8,4.7,.8,MOS2,A).box(x,4.72,2.05,1,.28,1,MOS2,L).box(x,.3,2.05,.96,.3,.96,MOS3,L)}
   for(let i=0;i<3;i++)b.box(0,-.3-i*.0,1.3+i*.36,11.4+i*.7,.62-i*.18,2.9,MOS2,L);
   for(let i=0;i<3;i++){const x=-3.2+i*3.2;b.box(x,.3,.36,2.3,4.1,.12,'#2f3431','khRoom');for(const e of[-1,0,1])b.box(x+e*1.12,.3,.45,.13,4.1,.12,BRASS2,'metal');for(const y of[.3,2.65,4.3])b.box(x,y,.45,2.3,.12,.12,BRASS2,'metal');b.sphere(x,4.62,1.5,.15,'#ffe0ad','glow',8)}
   b.text('KUNSTHAUS',0,5.47,2.52,{size:.5,color:'#3b3428',weight:600,font:'Georgia,serif'})})});
 // corner and Rämistrasse side
 wall(b,[17.4,53.1],[15.5,49.5],w=>b.box(0,10.6,.2,w,.6,.5,MOS2,L).box(0,-2.5,.1,w,3.4,.2,MOS3,A));
 wall(b,[7.7,71.4],[17.7,54.7],w=>{b.box(0,-4,.14,w,4.9,.3,MOS3,A).box(0,10.6,.2,w+.2,.62,.5,MOS2,L).box(0,6.15,.12,w,.24,.26,MOS2,L);for(let i=0;i<6;i++)b.box((i-2.5)*3.7,.9,.1,.75,9.7,.24,MOS2,L);for(let i=0;i<5;i++)win((i-2)*3.7,7,2,2.8),win((i-2)*3.7,1.9,1.7,3.1)});
 // collection building: three storeys under a big hipped roof
 const block=(p,q,n,o=0)=>wall(b,p,q,w=>b.at(0,0,o,0,()=>{const s=(w-1.6)/n;if(o)b.box(0,-3.9,-o/2,w,20.9,o,MOS,A);b.box(0,-3.9,.14,w,5.2,.3,MOS3,A).box(0,5.4,.14,w+.1,.35,.32,MOS2,L).box(0,16.4,.2,w+.2,.4,.5,MOS2,L).box(0,16.8,.36,w+.6,.4,.9,MOS2,L);
  for(let i=0;i<=n;i++)b.box(-w/2+.8+i*s,5.75,.1,.85,10.65,.26,MOS2,L);for(let i=0;i<n;i++){const x=-w/2+.8+(i+.5)*s;win(x,2,1.7,2.6);win(x,6.7,2.1,4.4);win(x,13,2.1,2.4);b.box(x,11.75,.06,2.4,.7,.14,MOS3,L)}}));
 block([-7.6,29.8],[-29.4,16.7],6,.75);
 wall(b,[-12.1,22.1],[-20.5,17.1],w=>{b.box(0,-1,.08,w,1.9,.2,MOS3,A).box(0,4.6,.1,w+.2,.3,.4,MOS2,L);for(const x of[-3,0,3])win(x,1.5,1.5,2.5)});block([-29.4,16.7],[-42.2,38.2],6);
 // the back of 1976: long strips of glass
 for(const[p,q,y]of[[[-76,62.2],[-58.3,92.1],[1.5,6.5,11.5]],[[-64.6,82.8],[-49.6,109.7],[8.6]]])wall(b,p,q,w=>y.forEach(v=>{b.box(0,v,.03,w-3,1.7,.08,'#33434d','khRoom');for(let i=0;i<=14;i++)b.box((i/14-.5)*(w-3),v,.08,.08,1.7,.08,DARK,'metal')}));

 // ---------- Pfister exhibition hall of 1958, lifted on pillars
 b.at(-56.05,0,7.35,5*PI/6,()=>{const W=19.7,D=81.9;b.box(0,4.5,0,W,9.2,D,PF,'khPanel').box(0,13.7,0,W+.12,.3,D+.12,'#8d9090','metal').box(0,4.3,0,W-.4,.2,D-.4,'#d8d5cc','matte');
  for(let i=0;i<10;i++)b.box(0,14,-D/2+4.2+i*8.16,W-3,.7,5.6,'#8b989c','khRoom');
  for(let i=0;i<11;i++)for(const e of[-1,1])b.box(e*(W/2-1.1),-4,-D/2+1+i*7.99,.55,8.4,.85,'#aaa79d','matte');
  b.box(0,-4,-5.5,W-5.4,8.4,D-15,'#2f383a','khRoom');b.box(0,-4,-5.5,W-5.2,4.35,D-14.8,'#a29d90',L);b.box(0,3.9,-5.5,W-5.2,.45,D-14.8,DARK,'metal');
  for(let i=0;i<34;i++)for(const e of[-1,1])b.box(e*(W/2-2.62),.3,-D/2+2.2+i*2,.12,3.7,.1,DARK,'metal');for(let i=0;i<8;i++)b.box(-7.05+i*2.014,.3,28.05,.1,3.7,.12,DARK,'metal');
  for(let i=0;i<3;i++)b.box((i-1)*4.6,4.22,D/2-5,.3,.09,.3,'#ffe2b0','glow');
  // banners on the end towards the square
  b.at(0,0,D/2,0,()=>{for(const[x,c,t,k]of[[-5.4,'#c8102e','KUNST','#fff'],[0,'#f0ece2','HAUS','#1c1c1c'],[5.4,'#1d4f91','ZÜRICH','#fff']]){b.box(x,5.3,.16,3.6,7.6,.05,c,'matte').tube([[x-1.9,12.95,.16],[x+1.9,12.95,.16]],.05,DARK,'metal').tube([[x-1.9,5.3,.16],[x+1.9,5.3,.16]],.05,DARK,'metal');b.at(x,9.1,.2,0,()=>b.text(t,0,0,0,{size:1.15,color:k,weight:700}),1,0,PI/2)}})});

 // ---------- Rodin's Gates of Hell, 6.35 m of bronze, left of the entrance
 wall(b,[14.4,48.4],[-10.1,34],()=>b.at(-1.15,0,1.75,0,()=>{
  b.box(0,-.6,-.1,5,.85,2,MOS3,L);b.box(0,.25,-.1,4,5.5,.7,BRONZE2,Z);
  for(const e of[-1,1]){b.box(e*1.78,.25,.2,.42,5.3,.55,BRONZE,Z).box(e*1.78,.25,.25,.52,.4,.7,BRONZE,Z).box(e*.7,.4,.24,1.3,3.55,.12,BRONZE,Z);b.box(e*1.4,.4,.32,.1,3.6,.2,BRONZE,Z)}
  b.box(0,.4,.32,.09,3.6,.18,BRONZE,Z).box(0,4,.34,3.2,.22,.5,BRONZE,Z).box(0,5.5,.15,4.1,.24,1,BRONZE,Z).box(0,5.74,.15,4.35,.14,1.15,BRONZE,Z).box(0,.25,.35,3.2,.16,.5,BRONZE,Z);
  // a crowd of small bodies tumbling over the leaves, the tympanum and the jambs
  const body=(x,y,z,s,r)=>b.at(x,y,z,0,()=>{const j=()=>(R()-.5)*.5,H=[[0,0,j()*.3,.42,.13],[0,.62,.02,.66,.1]],l=(a,c,d)=>{const u=a+j(),v=c-.28*d,p=u+j(),q=v-.32*d+j()*.4;H.push([a,c,u,v,.075],[u,v,p,q,.05])};l(-.08,0,1);l(.08,0,R()<.3?-.4:1);l(-.12,.42,R()<.5?-1:.8);l(.12,.42,R()<.5?-1:.8);limb(H.map(a=>a.map(v=>v*s)),0,BRONZE,Z,.8,1)},1,0,r);
  for(let i=0;i<54;i++)body((i%2?1:-1)*(.2+R()*1.02),.75+R()*3.05,.33+R()*.07,.4+R()*.28,R()*6.3);
  for(let i=0;i<22;i++)body(-1.4+i*.133+R()*.1,4.5+R()*.55,.33+R()*.2,.36+R()*.2,(R()-.5)*1.8);
  for(const e of[-1,1])for(let i=0;i<8;i++)body(e*1.78,.85+i*.6,.5,.42,(R()-.5)*1.2);
  // the Thinker, seated above the doors
  b.at(0,4.22,.62,0,()=>{b.box(0,0,-.1,.5,.42,.4,BRONZE2,Z);const t=(p,q,r)=>{b.tube([p,q],r,BRONZE,Z,7);b.sphere(...q,r*1.05,BRONZE,Z,7)};t([0,.45,0],[0,.86,.16],.15);t([-.11,.45,0],[-.15,.5,.36],.085);t([-.15,.5,.36],[-.13,.06,.3],.06);t([.11,.45,0],[.15,.5,.36],.085);t([.15,.5,.36],[.13,.06,.3],.06);t([.2,.84,.14],[-.08,.58,.38],.055);t([-.08,.58,.38],[.0,.86,.34],.045);t([-.2,.84,.14],[-.17,.56,.36],.055);b.sphere(0,1.02,.29,.115,BRONZE,Z,9)});
  // the Three Shades on top, heads bowed, left arms meeting
  for(const[x,r]of[[-.5,.55],[0,0],[.5,-.55]])b.at(x,5.88,.2,r,()=>{const t=(p,q,w)=>{b.tube([p,q],w,BRONZE,Z,7);b.sphere(...q,w*1.05,BRONZE,Z,7)};t([-.1,0,0],[-.09,.32,.06],.055);t([-.09,.32,.06],[-.06,.62,0],.075);t([.12,0,.05],[.1,.32,.1],.055);t([.1,.32,.1],[.06,.62,0],.075);t([0,.6,0],[0,1,.06],.14);t([.18,.98,.06],[.1,.6,.34],.05);t([-.18,.98,.06],[-.24,.55,.16],.05);b.sphere(-.06,1.08,.22,.1,BRONZE,Z,8)});
 }));

 // ---------- Schauspielhaus in the Pfauen: the theatre entrance towards Heimplatz (the house itself is the official model)
 wall(b,[55.6,30.4],[47,44.5],w=>{b.box(0,-1,.16,w-.6,5,.3,'#cbbf9f',L).box(0,4,.2,w-.4,.26,.5,'#ddd3b8',L);
  for(let i=0;i<5;i++){const x=(i-2)*2.35;b.box(x,.16,.31,1.8,2.95,.1,'#2f3230','khRoom');for(const e of[-1,0,1])b.box(x+e*.87,.16,.38,.1,2.95,.1,'#5b3c22','matte');for(const y of[.16,2.3,3.02])b.box(x,y,.38,1.84,.12,.1,'#5b3c22','matte');for(const e of[-1,1])b.box(x+e*.12,1,.46,.03,.5,.05,'#d6ae5a','metal')}
  b.box(0,3.42,1.55,12.6,.34,2.6,'#2a2d2f','matte').box(0,3.36,1.55,12.2,.06,2.2,'#e9e4d6','matte');for(let i=0;i<11;i++)b.sphere((i-5)*1.12,3.34,2.3,.09,'#ffdf9e','glow',7).sphere((i-5)*1.12,3.34,1,.09,'#ffdf9e','glow',7);
  for(const e of[-1,1])b.tube([[e*5.2,3.75,2.6],[e*5.2,5.6,.1]],.03,'#2a2d2f','metal',5);
  b.text('SCHAUSPIELHAUS',0,4.12,2.75,{size:.58,color:'#fff3d6',weight:700,glow:.35});
  for(const e of[-1,1]){b.box(e*7.05,.9,.34,1.05,1.9,.12,DARK,'metal').box(e*7.05,1,.42,.86,1.7,.03,e<0?'#b3202c':'#e8c63f','matte');b.at(0,0,0,0,()=>b.text(e<0?'HEUTE\n20.00':'SPIEL-\nPLAN',e*7.05,1.95,.45,{size:.17,color:e<0?'#fff':'#1c1c1c'}))}
  // the house sign: a golden peacock on a bracket
  b.at(-w/2+.3,5.2,.2,-PI/2,()=>{b.tube([[0,1.7,0],[1.9,1.7,0]],.035,DARK,'metal',6).tube([[0,.9,0],[1.2,1.7,0]],.022,DARK,'metal',5);b.torus(1.15,.75,0,.78,.035,'#d9ab48','metal',28);
   for(let i=0;i<11;i++){const a=.35+i*.245,x=1.15+Math.cos(a)*.62,y=.55+Math.sin(a)*.72;b.tube([[1.15,.5,0],[x,y,0]],.014,'#d9ab48','metal',4);b.sphere(x,y,0,.065,'#1f7a7a','matte',7).torus(x,y,0,.07,.014,'#d9ab48','metal',10)}
   b.at(1.15,.5,0,0,()=>b.sphere(0,0,0,.2,'#1d4f91','matte',10),[1.1,1,.5]);b.tube([[1.22,.55,0],[1.3,.85,0],[1.27,1,0]],.05,'#1d4f91','matte',7,true).sphere(1.27,1.02,0,.075,'#1d4f91','matte',8);b.cone(1.27,1.08,0,.05,.12,'#d9ab48','metal',5)});});
 wall(b,[48.1,45.2],[42,54.3],w=>{b.box(0,3.6,.95,w-1,.12,1.5,'#7d2430','matte').box(0,3.2,1.68,w-1,.42,.05,'#7d2430','matte');b.text('PFAUEN',0,3.42,1.73,{size:.3,color:'#f2dfae',weight:600,font:'Georgia,serif'})});
 // all lettering on one sheet, so it costs a single draw
 const T=b.extra.splice(0),G=b.build(),c=document.createElement('canvas'),g=c.getContext('2d'),px=72,pos=[],uv=[],nor=[],v=new THREE.Vector3();c.width=1024;c.height=1024;g.textBaseline='middle';g.textAlign='center';let y=0,x=0;
 for(const t of T){const L=t.str.split('\n');g.font=`${t.weight||700} ${px}px ${t.font||'"Helvetica Neue",Arial,sans-serif'}`;const w=Math.ceil(Math.max(...L.map(l=>g.measureText(l).width)))+16,h=Math.ceil(px*1.12*L.length)+10;if(x+w>1024){x=0;y+=2*px*1.12+14}
  g.fillStyle=t.color;L.forEach((l,i)=>g.fillText(l,x+w/2,y+5+px*1.12*(i+.54)));const s=t.size/(px*.72),W=w*s/2,H=h*s/2,q=[[-W,-H,x,y+h],[W,-H,x+w,y+h],[W,H,x+w,y],[-W,H,x,y]];
  for(const i of[0,1,2,0,2,3]){const k=q[i];v.set(k[0],k[1],0).applyMatrix4(t.m);pos.push(v.x,v.y,v.z);uv.push(k[2]/1024,1-k[3]/1024);v.set(0,0,1).transformDirection(t.m);nor.push(v.x,v.y,v.z)}x+=w+6}
 const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;const q=new THREE.BufferGeometry(),F=(n,a,k)=>q.setAttribute(n,new THREE.BufferAttribute(new Float32Array(a),k));F('position',pos,3);F('normal',nor,3);F('uv',uv,2);
 G.add(new THREE.Mesh(q,new THREE.MeshStandardMaterial({map:tx,emissiveMap:tx,emissive:'#fff',emissiveIntensity:.3,alphaTest:.35,transparent:true,roughness:.6,polygonOffset:true,polygonOffsetFactor:-2})));
 return G}};
