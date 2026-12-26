// Heureka, Jean Tinguely (1964, at Zürichhorn since 1967): the machine without a purpose. Scrap-iron frame, wheels, pans, pipes, belts. It runs for a while every four minutes.
// Local x points north, z east. Everything that turns or rocks is a mesh of its own, moved in update().
const PI=Math.PI,I='#2f2925',I2='#443730',RU='#5e4334',TIN='#77736b',WOOD='#6b4e35',CYCLE=240,RUN=105;
export default{id:'seefeld-heureka',name:'Heureka',x:1142.7,z:2216.2,rot:PI/2,radius:380,clear:[{x:1142.7,z:2216,r:5}],solid:[[1142.7,2213.2,1142.7,2219.4,1.7]],
 build(ctx,kit){const T=kit.THREE,b=new kit.Builder(),G=new T.Group(),mv=[];
  const wheel=(q,R,n,t,col,o={})=>{q.torus(0,0,0,R,t,col,'iron',36);if(o.double)q.torus(0,0,.22,R,t,col,'iron',36);for(let i=0;i<n;i++){const a=i/n*PI*2;q.tube([[0,0,0],[Math.cos(a)*R,Math.sin(a)*R,0]],t*.55,col,'iron',5)}q.at(0,0,-.16,0,()=>q.cyl(0,0,0,.13,.13,.36,I2,'iron',10),1,PI/2);if(o.teeth)for(let i=0;i<o.teeth;i++)q.at(Math.cos(i/o.teeth*PI*2)*(R+t),Math.sin(i/o.teeth*PI*2)*(R+t),0,0,()=>q.box(0,-.05,0,.08,.1,.1,col,'iron'),1,0,i/o.teeth*PI*2)};
  const pan=(q,R,d,col=TIN)=>q.lathe(0,0,0,[[.02,0],[R*.45,d*.12],[R*.8,d*.5],[R,d],[R*1.03,d],[R*.8,d*.42],[R*.45,d*.04],[.02,-.06]],col,'iron',26);
  const part=(x,y,z,f,anim,ry=0)=>{const q=new kit.Builder(),geo=q.geo;q.geo=(g,c,m,l)=>geo.call(q,g,c,'iron',l);f(q);const g=new T.Group(),o=q.build();g.position.set(x,y,z);g.rotation.y=ry;g.add(o);o.userData.tick=g.userData.tick=()=>{};G.add(g);mv.push([o,anim])};
  // base slab and chassis
  b.box(0,-.8,0,8.2,.92,4.2,'#97948c','stone');for(const z of[-1.3,1.3]){b.box(0,1.0,z,7.2,.2,.14,I,'iron').box(0,2.75,z,5.6,.14,.12,I,'iron');for(const x of[-3.3,-1.1,1.1,3.3])b.box(x,.12,z,.14,.9,.14,I,'iron');for(const x of[-2.7,0,2.7])b.box(x,1.2,z,.12,1.6,.12,I,'iron');b.tube([[-2.7,1.2,z],[0,2.75,z],[2.7,1.2,z]],.045,I2,'iron',5);b.tube([[-1.8,2.8,z],[-1.5,4.7,0]],.07,I,'iron',6).tube([[-.4,2.8,z],[-1.4,4.7,0]],.07,I,'iron',6).tube([[1.2,2.8,z],[1.9,4.1,0],[2.6,2.8,z]],.06,I,'iron',6)}
  for(const x of[-3.3,-1.1,1.1,3.3])b.box(x,1.0,0,.14,.16,2.6,I,'iron');for(const x of[-2.7,0,2.7])b.box(x,2.75,0,.12,.12,2.6,I,'iron');
  for(const x of[-2.6,2.6])for(const z of[-1.62,1.62])b.at(x,.62,z,0,()=>wheel(b,.46,6,.06,RU));
  // motors, drums, pipes and an old boiler
  for(const[x,z]of[[-.6,.5],[1.9,-.4],[-2.4,-.5]]){b.box(x,1.18,z,.5,.14,.4,I2,'iron');b.at(x,1.52,z-.3,0,()=>b.cyl(0,0,0,.2,.2,.6,'#51564f','iron',14).cyl(0,.6,0,.09,.09,.14,TIN,'metal',10),1,PI/2)}
  b.at(.9,1.55,.75,0,()=>b.cyl(0,-.9,0,.34,.34,1.8,RU,'iron',18).torus(0,0,0,.35,.03,I,'iron',18),1,0,PI/2);b.tube([[3.4,1.2,.9],[3.5,3.2,.9],[3.0,3.9,.6],[3.1,4.6,.5]],.08,I2,'iron',8,true).tube([[-3.4,1.2,-.9],[-3.5,2.6,-.9],[-3.1,3.3,-1]],.07,RU,'iron',8,true);
  b.tube([[-.6,1.6,-.05],[.35,2.2,-1.5]],.018,'#1b1816','iron',4).tube([[1.9,1.6,-.9],[.45,3.0,-1.5]],.018,'#1b1816','iron',4);
  b.at(0,0,2.9,0,()=>b.box(0,-.6,0,.7,1.55,.07,'#e9e8e2','paint').text('Jean Tinguely\nHeureka\n1964',0,.66,.05,{size:.075,color:'#1b1b1b'}));
  // moving parts
  part(.35,2.6,-1.55,q=>wheel(q,1.25,10,.06,I,{double:1}),(o,t)=>o.rotation.z=t*1.1);
  part(-2.1,2.1,-1.5,q=>wheel(q,.8,8,.055,RU,{teeth:20}),(o,t)=>o.rotation.z=-t*1.72);
  part(2.35,2.4,1.5,q=>wheel(q,1.05,8,.06,I2),(o,t)=>o.rotation.z=-t*1.4);
  part(-.4,2.2,1.55,q=>{q.at(0,0,-.09,0,()=>q.cyl(0,0,0,.72,.72,.16,WOOD,'wood',22),1,PI/2);wheel(q,.74,4,.05,I)},(o,t)=>o.rotation.z=t*2.1);
  part(-1.5,4.75,0,q=>{q.at(0,.15,0,0,()=>{pan(q,1.5,.62);q.cyl(0,-.5,0,.09,.12,.5,I,'iron',10);for(let i=0;i<6;i++)q.tube([[0,-.2,0],[Math.sin(i*PI/3)*1.05,.24,Math.cos(i*PI/3)*1.05]],.025,I,'iron',4);q.tube([[0,0,0],[0,.95,0]],.035,I2,'iron',6).sphere(0,1,0,.13,RU,'iron',10)},1,.5)},(o,t)=>{o.rotation.y=t*.45;o.rotation.z=Math.sin(t*.9)*.12});
  part(1.9,4.15,0,q=>{q.tube([[-1.9,0,0],[2.0,.15,0]],.06,I,'iron',7);for(const[x,R]of[[-1.85,.42],[1.95,.52]])q.at(x,.1,0,0,()=>pan(q,R,.22,x<0?RU:TIN));q.at(.95,.12,0,0,()=>pan(q,.3,.16,I2));q.tube([[.9,0,0],[.95,-1.1,.5]],.035,I2,'iron',5)},(o,t)=>o.rotation.z=Math.sin(t*2.1)*.24);
  part(3.3,1.9,-.9,q=>{q.tube([[0,0,0],[.35,1.4,0],[.2,2.5,0]],.05,RU,'iron',6);q.at(.2,2.5,0,0,()=>pan(q,.38,.2),1,0,-1.1)},(o,t)=>o.rotation.z=Math.sin(t*1.72+1)*.3);
  part(-3.2,2.9,.6,q=>{q.tube([[0,-1.6,0],[0,1.5,0]],.045,TIN,'metal',7).sphere(0,1.55,0,.16,RU,'iron',10);q.at(0,-.2,0,0,()=>pan(q,.45,.15,I))},(o,t)=>o.position.y=Math.sin(t*2.8)*.38);
  const m=kit.patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.62,metalness:.35}),{color:'{float q=n3(wp*3.);diffuseColor.rgb*=.8+.45*q;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.075,.035),smoothstep(.62,.85,n3(wp*5.+3.))*.55);}'});
  G.add(b.build());G.traverse(o=>{if(o.isMesh&&o.material===kit.MAT.matte)o.material=m});G.userData.mv=mv;G.userData.t=0;G.userData.v=0;return G},
 update(dt,ctx,o){const u=o?.userData;if(!u?.mv)return;const on=(ctx.time.elapsed||0)%CYCLE<RUN;u.v+=((on?1:0)-u.v)*Math.min(1,dt*.6);if(u.v<.004&&!on)return;u.t+=dt*u.v;for(const[m,f]of u.mv)f(m,u.t)}};
