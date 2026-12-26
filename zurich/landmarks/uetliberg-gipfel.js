// Uetliberg up close: Bruno Weber's stags with lamps in their antlers along the path to Uto Kulm, the hotel terrace, the summit station
// with a red SZU train, and the start of the planet path (1 : 1 billion; one metre is a million kilometres).
const X=-3457,Z=2668,SX=-291,SZ=-278,PI=Math.PI,ST='#8f979a',BRZ='#6d6a52',ROCK='#99968c';
// path from the station to the hotel gate, and the road the planets stand on (from the first bend above the station), relative to the lookout tower
const WALK=[[-109.9,-282.2],[-94.9,-269.7],[-72.2,-233.8],[-53.3,-204.3],[-49.5,-194.1],[-47.5,-182],[-50.6,-172.5],[-46.7,-153.9],[-40.1,-130.6],[-41.1,-121],[-42.1,-114.8],[-37.2,-101.2],[-33.1,-78.2],[-28.8,-71.3],[-17.1,-61.9]];
const ORBIT=[[33.1,-62.9],[37.9,-72],[45.7,-82.3],[49.8,-86.4],[57.5,-90],[71.5,-88.5],[78,-83.8],[80.6,-74.9],[77,-58.9],[47.7,3.5],[47,11.7],[51.1,20.8],[78.1,31],[91.8,41.5],[102.6,52.3],[122.9,79.3],[176,146.9]].map(p=>[p[0]+SX,p[1]+SZ]);
const PLAN=[['Merkur','57,9 Mio. km','4,9 mm','#8d8378',57.9],['Venus','108,2 Mio. km','12,1 mm','#e3c787',108.2],['Erde','149,6 Mio. km','12,8 mm','#3f78b5',149.6],['Mars','227,9 Mio. km','6,8 mm','#b5532f',227.9]];
const along=(P,d)=>{for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(d<=l||i===P.length-1){const t=Math.min(1,d/l),u=[(b[0]-a[0])/l,(b[1]-a[1])/l];return{x:a[0]+(b[0]-a[0])*t,z:a[1]+(b[1]-a[1])*t,u}}d-=l}};
export default{id:'uetliberg-gipfel',name:'Uto Kulm',x:X,z:Z,radius:900,
async build(ctx,kit){const{THREE}=kit,w=ctx.world;await w.exact(X,Z);const g0=w.terrain(X,Z),G=(x,z)=>w.terrain(X+x,Z+z)-g0,b=new kit.Builder(),winter=ctx.time.season==='winter';
 // all lettering shares one picture
 const cv=document.createElement('canvas');cv.width=cv.height=1024;const g=cv.getContext('2d'),quads=[];let cy=0;
 const sign=(x,y,z,W,H,bg,fg,lines)=>{const h=Math.min(150,Math.round(1000*H/W)),pw=Math.round(h*W/H);g.fillStyle=bg;g.fillRect(0,cy,pw,h);g.fillStyle=fg;g.textBaseline='middle';const t=lines.reduce((a,l)=>a+(l[1]||1),0);let yy=cy+h*.08;for(const[s,k=1,wt=700]of lines){const lh=h*.84*k/t;g.font=`${wt} ${lh*.78}px "Helvetica Neue",Arial,sans-serif`;g.fillText(s,h*.12,yy+lh/2,pw-h*.24);yy+=lh}
  quads.push({m:b.m.clone(),x,y,z,W,H,u:pw/1024,v0:1-(cy+h)/1024,v1:1-cy/1024});cy+=h+4};
 // ---- stags ----
 let total=0;for(let i=1;i<WALK.length;i++)total+=Math.hypot(WALK[i][0]-WALK[i-1][0],WALK[i][1]-WALK[i-1][1]);const n=11;
 for(let i=0;i<n;i++){const p=along(WALK,6+i*(total-10)/(n-1)),s=i%2?1:-1,x=p.x-p.u[1]*2.7*s,z=p.z+p.u[0]*2.7*s;b.at(x,G(x,z),z,Math.atan2(-p.u[0],-p.u[1])+s*.45,()=>stag(b,i),1+.06*(i%3))}
 for(const[x,z,r]of[[-10.6,-17.5,.6],[-11.5,8.2,2.2]])b.at(x,G(x,z),z,r,()=>stag(b,1));
 // ---- terrace ----
 const T=[[-9.4,-12.5],[-7,-8.6],[-10,-5],[-7.2,-1.4],[-10,2.4],[-6.6,5]];T.forEach(([x,z],i)=>b.at(x,G(x,z),z,i*.7,()=>{b.cyl(0,0,0,.24,.24,.03,'#3c4245','metal',12).cyl(0,0,0,.035,.035,.72,'#3c4245','metal',8).cyl(0,.72,0,.42,.42,.03,'#b08a5a','wood',16);
  for(const a of[0,PI*.66,PI*1.33])b.at(Math.sin(a)*.85,0,Math.cos(a)*.85,a,()=>{b.box(0,.43,0,.42,.03,.42,'#b9352c','paint').box(0,.5,.2,.42,.4,.03,'#b9352c','paint');for(const q of[-.18,.18])for(const r of[-.18,.18])b.box(q,0,r,.025,.44,.025,ST,'metal')});
  if(i%2===0){b.cyl(.5,0,0,.28,.28,.08,'#8a8780','stone',12).cyl(.5,0,0,.025,.025,2.6,'#d8d4c8','paint',8);winter?b.cyl(.5,1.25,0,.09,.05,1.2,'#e9e2cf','matte',8):b.cone(.5,2.2,0,1.5,.45,'#e9e2cf','matte',8)}}));
 const rail=P=>b.railing(P.map(([x,z])=>[x,G(x,z)-.03,z]),1.05,'#59646a',1.8,2);rail([[-13,8.6],[-8,8.6],[-3,8.4],[2,8.2],[7,8.1],[12,8],[16,7.8],[19.5,7.6]]);rail([[9.5,-6.4],[14,-6.2],[18,-6],[23,-6],[28,-5.8]]);
 // flags of Switzerland and Zurich
 [[-3.6,6.8,0],[-1.6,6.9,1]].forEach(([x,z,k])=>b.at(x,G(x,z)-.1,z,0,()=>{b.cyl(0,0,0,.06,.035,8,'#e6e8e8','paint',10).sphere(0,8.05,0,.08,'#c9a24a','gold',8);
  const f=(x0,x1,y0,y1,c,o=0)=>{for(let j=0;j<6;j++){const a=x0+(x1-x0)*j/6,e=x0+(x1-x0)*(j+1)/6,w=q=>Math.sin(q*3.4)*.11*q;for(const s of[1,-1]){const q=[[a,y0,w(a)+s*(.008+o)],[e,y0,w(e)+s*(.008+o)],[e,y1,w(e)+s*(.008+o)],[a,y1,w(a)+s*(.008+o)]];b.face(s>0?q:q.reverse(),c,'matte')}}};
  if(!k){f(.05,1.65,6.3,7.9,'#d8232a');f(.35,1.35,6.94,7.26,'#fff',.012);f(.69,1.01,6.6,7.6,'#fff',.018)}
  else for(let j=0;j<8;j++){const a=.05+j*.2,y=6.3+1.6*(j+.5)/8;f(a,a+.2,6.3,y,'#1f63ae');f(a,a+.2,y,7.9,'#fff')}}));
 // summit boards
 b.at(6.6,G(6.6,3.4),3.4,.3,()=>{post(b,0,2.1);sign(0,1.5,.05,1.7,.62,'#2c4a3a','#f4f0e2',[['Uetliberg',1.3],['870 m ü. M.',1,500]])});
 b.at(2.9,G(2.9,-4.6),-4.6,PI-.35,()=>{post(b,0,1.75);sign(0,1.15,.05,1.15,.55,'#e9ebe8','#25303a',[['Aussichtsturm',1.2],['178 Stufen zur Plattform',.8,500]])});
 const way=(x,z,ry,L)=>b.at(x,G(x,z),z,ry,()=>{b.cyl(0,0,0,.04,.04,2.9,'#8d9498','metal',8);L.forEach((t,i)=>{const y=2.45-i*.24;b.slab([[-.08,y],[.86,y],[.98,y+.1],[.86,y+.2],[-.08,y+.2]],.075,.03,'#f2c500','paint');sign(.38,y+.01,.08,.88,.18,'#f2c500','#1b1b1b',[[t]])})});
 way(-19.6,-65.8,.5,['Uetliberg Station','Planetenweg']);
 // ---- planet path ----
 const plaque=(y,z,L)=>{b.box(0,y-.02,z-.03,.74,.5,.04,'#5b5f5c','metal');sign(0,y,z,.7,.46,'#d8d4c4','#24282a',L)};
 const by=(d,off,fn)=>{const p=along(ORBIT,d),x=p.x+p.u[1]*off,z=p.z-p.u[0]*off;b.at(x,G(x,z),z,Math.atan2(-p.u[1],p.u[0]),fn)};
 const sun=14;by(sun,3,()=>{b.cyl(0,-.6,0,.75,.6,1.2,ROCK,'stone',9).cyl(0,.6,0,.09,.09,.35,ST,'metal',8).sphere(0,1.55,0,.695,'#f2b632','gold',28);b.at(1.35,0,.35,0,()=>{b.cyl(0,-.3,0,.04,.04,1.3,ST,'metal',8);plaque(.95,.09,[['Sonne',1.5],['Ø 1,39 Mio. km',.9,500],['Planetenweg 1 : 1 Milliarde',.75,500]])})});
 PLAN.forEach(([name,dist,dia,col,d],i)=>by(sun+d,2.7,()=>{b.at(0,.45,0,i*1.3,()=>{const q=new THREE.DodecahedronGeometry(1,1),a=q.attributes.position.array;for(let j=0;j<a.length;j+=3){const k=1+.1*Math.sin(a[j]*4.1+i*2+a[j+1]*3)+.07*Math.sin(a[j+2]*6.3+a[j+1]*5+i);a[j]*=k;a[j+1]*=k;a[j+2]*=k}q.deleteAttribute('normal');b.geo(q,ROCK,'stone')},[.95,1.05,.72]);b.at(0,0,0,0,()=>{plaque(.62,.78,[[name,1.5],[dist+' von der Sonne',.85,500],['Modell Ø '+dia,.85,500]]);b.box(0,1.12,.3,.2,.17,.44,'#5b5f5c','paint').box(0,1.135,.505,.17,.14,.02,'#e9e6da','paint').sphere(0,1.2,.522,parseFloat(dia.replace(',','.'))/2000,col,'paint',10)})}));
 // ---- summit station ----
 const s1=z=>-14.6+(38.3-z)*.1685,s2=z=>-11.7+(45.6-z)*.1696,at=(x,z,fn,ry=.168)=>b.at(x+SX,G(x+SX,z+SZ),z+SZ,ry,fn);
 const rot=-.1677; // the tracks run a little west of south
 for(const[f,z]of[[s1,37.6],[s2,44.6]])at(f(z),z,()=>{for(const q of[-.72,.72])b.box(q,-.2,0,.16,1.25,.2,'#5a6165','metal').tube([[q,.95,0],[q,-.1,1.3]],.07,'#5a6165','metal',6);for(let i=0;i<5;i++)b.box(-1+i*.5,.85,-.08,.5,.34,.16,i%2?'#f3f1ec':'#c8241f','paint')},rot);
 // platform beside the eastern track, laid in short pieces that follow the ground
 const PH=Array.from({length:14},(_,i)=>{const z=-32+i*5.2;return G(s2(z)+3.05+SX,z+SZ)}).sort((a,b)=>a-b)[7];for(let i=0;i<14;i++){const z=-32+i*5.2,x=s2(z)+3.05;b.at(x+SX,PH,z+SZ,rot,()=>{b.box(0,-1.1,0,2.6,1.45,5.24,'#a8a59d','stone').box(-1.2,.35,0,.2,.03,5.24,'#dedbd2','stone').box(-.72,.35,0,.1,.025,5.24,'#f1efe8','matte')})}
 const pz=6,px=s2(pz)+3.05;b.at(px+SX,PH,pz+SZ,rot,()=>{for(const z of[-9,-3,3,9])b.cyl(.55,.35,z,.08,.08,2.75,'#4b5559','metal',10).tube([[.55,2.6,z],[-.75,3.12,z]],.05,'#4b5559','metal',6);b.box(0,3.1,0,2.7,.14,21,'#5b656a','paint').box(0,3.05,0,2.3,.04,20.4,'#c8a878','wood');for(const z of[-6,0,6])b.box(0,2.99,z,.16,.06,1.4,'#fff0cf','glow');
  for(const z of[-6,6]){b.box(.55,.8,z,.12,.05,1.9,'#8c5a34','wood').box(.72,1.05,z,.05,.4,1.9,'#8c5a34','wood').box(.55,.35,z-.7,.3,.45,.06,'#4b5559','metal').box(.55,.35,z+.7,.3,.45,.06,'#4b5559','metal');}
  for(const s of[1,-1])b.at(0,0,s*10.62,s>0?0:PI,()=>{b.box(0,2.55,-.05,2.1,.46,.08,'#16357a','paint');sign(0,2.57,0,2.04,.42,'#16357a','#ffffff',[['Uetliberg']])});
  b.at(-.05,0,0,-PI/2,()=>{b.box(0,2.5,-.05,3,.5,.08,'#16357a','paint');sign(0,2.52,0,2.9,.45,'#16357a','#ffffff',[['Uetliberg   813 m ü. M.']])})});
 way(33+SX+3,-60+SZ,.9,['Uto Kulm','Planetenweg','Felsenegg']);
 const o=b.build();
 // signs
 {const pos=[],uv=[],nor=[],v=new THREE.Vector3();for(const q of quads){const c=[[-1,0,0,0],[1,0,1,0],[1,1,1,1],[-1,0,0,0],[1,1,1,1],[-1,1,0,1]],e=new THREE.Vector3(0,0,1).transformDirection(q.m);for(const[a,t,U,V]of c){v.set(q.x+a*q.W/2,q.y+t*q.H,q.z+.012).applyMatrix4(q.m);pos.push(v.x,v.y,v.z);nor.push(e.x,e.y,e.z);uv.push(U*q.u,V?q.v1:q.v0)}}
  const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));ge.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));ge.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const m=new THREE.Mesh(ge,new THREE.MeshStandardMaterial({map:t,roughness:.6}));m.receiveShadow=true;o.add(m)}
 // the red train waits at the buffer stop on the western track, nose towards the valley
 if(ctx.registry.has?.('train_szu_a')){let z=36.2;for(const[k,L]of[['c',17.6],['b',14.8],['a',17.6]]){z-=L/2*.986;const c=await ctx.registry.object('train_szu_'+k);const x=s1(z)+SX;c.position.set(x,G(x,z+SZ)+.32,z+SZ);c.rotation.y=rot;o.add(c);z-=L/2*.986}}
 return o}};
function post(b,x,h){for(const q of[-.5,.5])b.cyl(x+q,-.3,-.04,.035,.035,h+.3,ST,'metal',8)}
/** a slim standing stag, 1.5 m at the shoulder, looking to +z; lamps on the tips of its antlers */
function stag(b,v){const m='copper',c=BRZ;b.cyl(0,-.5,0,.75,.7,.62,'#8f8c84','stone',12);
 b.at(0,.12,0,0,()=>{for(const[x,z,k]of[[-.15,.42,.05],[.15,.46,-.04],[-.15,-.42,-.09],[.15,-.46,.06]])b.tube([[x,0,z+k],[x*1.05,.5,z+k*.2],[x*.95,1.02,z-.02]],.034,c,m,6).cyl(x,0,z+k,.06,.05,.08,'#3b382c',m,6).at(x*.72,1.06,z-.03,0,()=>b.sphere(0,0,0,1,c,m,8),[.1,.27,.17],.12*Math.sign(z));
  b.at(0,1.2,0,0,()=>b.sphere(0,0,0,1,c,m,12),[.235,.27,.68]);b.at(0,1.25,.42,0,()=>b.sphere(0,0,0,1,c,m,10),[.21,.29,.3]);b.tube([[0,1.35,-.62],[0,1.22,-.76]],.045,c,m,6);
  b.tube([[0,1.28,.5],[0,1.6,.68],[0,1.93,.76]],.12,c,m,8,true).at(0,2,.84,0,()=>b.sphere(0,0,0,1,c,m,10),[.115,.125,.19]).at(0,1.94,1.02,0,()=>b.sphere(0,0,0,1,c,m,8),[.065,.065,.14]);
  for(const s of[-1,1]){b.tube([[s*.09,2.05,.76],[s*.24,2.1,.7]],.035,c,m,5);const M=[[s*.06,2.1,.78],[s*.26,2.4,.62],[s*.5,2.72,.6],[s*.52,3.1,.72]];b.tube(M,.028,'#8d8362',m,5,true);
   const tips=[[M[1],[s*.24,2.55,.98]],[M[1],[s*.02+s*.14,2.78,.6]],[M[2],[s*.78,2.92,.56]],[M[2],[s*.34,3.08,.5]]];for(const[a,e]of tips)b.tube([a,e],.02,'#8d8362',m,5);for(const e of[M[3],...tips.map(t=>t[1])])b.cyl(e[0],e[1],e[2],.03,.035,.03,'#4a4636',m,6).sphere(e[0],e[1]+.1,e[2],.085,'#ffc56a','glow',8)}})}
