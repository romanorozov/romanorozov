// Arboretum Zürich (Froebel, Mertens and Carl Schroeter, 1887): panorama table on the lookout knoll, the aviary (Volière) with its birds, tree labels and some of the old giants.
const PI=Math.PI,X0=-60,Z0=1150,ST='#aaa598',GR='#2f4a3c',BR='#7d6540';
// bearings from the lakeside, degrees from north
const PEAK=[['Speer',114,1951],['Mürtschenstock',126,2441],['Glärnisch',139,2915],['Tödi',155,3613],['Gross Windgällen',167,3187],['Uri Rotstock',180,2928]];
const TREES=[[-104,1211,'Mammutbaum','Sequoiadendron giganteum',4,2.5],[-90,1226,'Atlas-Zeder','Cedrus atlantica',3,1.75],[-112.5,1188,'Morgenländische Platane','Platanus orientalis',7,2.1],[-88,1152,'Rot-Buche','Fagus sylvatica',1,1.9],[-103,1140,'Sommer-Linde','Tilia platyphyllos',10,1.8]];
const VP=[-37.6,1104];
export default{id:'enge-arboretum',name:'Arboretum',x:X0,z:Z0,y:0,radius:700,hide:[],clear:[{x:VP[0],z:VP[1],r:5.5},...TREES.map(t=>({x:t[0],z:t[1],r:3}))],
solid:[...TREES.map(t=>[t[0],t[1],t[0],t[1],.9]),[VP[0],VP[1],VP[0],VP[1],.7]],
async build(ctx,kit){const b=new kit.Builder(),root=new kit.THREE.Group(),r=kit.rng('arboretum'),g=(x,z)=>ctx.world.terrain(x,z),P=(x,z,ry,f)=>b.at(x-X0,g(x,z),z-Z0,ry,f);
 // panorama table: you stand north-west of it and look over it to the Alps
 P(VP[0],VP[1],PI-147*PI/180,()=>{b.cyl(0,-.6,0,2.9,2.9,.66,'#9a958a','stone',28).cyl(0,.05,0,.55,.42,.9,ST,'stone',10).cyl(0,.9,0,.62,.8,.12,ST,'stone',24);
  // tilted half-round plate, its straight edge towards the reader
  b.at(0,1.2,0,PI,()=>{const H=[];for(let i=0;i<=24;i++){const a=i/24*PI;H.push([Math.cos(a)*1.15,Math.sin(a)*1.15-.45])}b.slab(H,0,.12,ST,'stone').slab(H.map(p=>[p[0]*.93,(p[1]+.45)*.93-.41]),.02,.02,BR,'metal');
   for(const[n,d,m]of PEAK){const t=(d-147)*PI/180*1.7;b.at(0,-.4,.025,0,()=>{b.box(0,.12,0,.012,.24,.01,'#e9d9a8','metal').at(0,.71,.012,0,()=>b.text(`${n} ${m}`,0,0,0,{size:.05,color:"#fff6d8",weight:700,pad:.1,glow:.35}),1,0,PI/2)},1,0,-t)}
  },1,-1.12);
  // low half-round parapet on the view side
  for(let i=0;i<9;i++){const a=(i-4)*.27;b.at(Math.sin(a)*2.75,0,Math.cos(a)*2.75,a,()=>b.box(0,-.6,0,.78,1.12,.32,ST,'stone').box(0,.52,0,.8,.1,.42,'#bdb8ab','stone'))}
  b.at(0,.35,2.55,PI,()=>b.text('ALPENPANORAMA',0,0,.06,{size:.13,color:'#4a463e',font:'Georgia,serif'}))});
 // ---- aviary in front of the curved glass of the Volière
 const vg=1.95,V=[[33.9,-4.6],[33.3,-1.2],[32,2.2],[30.2,5.4],[27.8,8.5],[24.9,11.4],[21.6,13.6]].map(p=>[p[0]-150-X0,vg,p[1]+1200-Z0]),I=[[29.9,-4.4],[29.8,-2.6],[28.9,-.2],[27.7,2],[25.2,6.8],[22.9,10.4],[20,11.8]].map(p=>[p[0]-150-X0,vg,p[1]+1200-Z0]),up=(p,h)=>[p[0],p[1]+h,p[2]];
 const COL=['#3f9b46','#2f6fc4','#e0b92e','#cf4434','#f0efe8','#e58a34'];
 for(let i=0;i<V.length;i++){const p=V[i],q=I[i];b.tube([up(p,-.6),up(p,2.7)],.05,GR,'paint').tube([up(p,2.7),up(q,3)],.04,GR,'paint').tube([p,up(q,0)].map(e=>up(e,.5)),.03,GR,'paint');if(!i)continue;const o=V[i-1],oi=I[i-1];
  for(const h of[.5,1.6,2.7])b.tube([up(o,h),up(p,h)],.035,GR,'paint');const dx=p[0]-o[0],dz=p[2]-o[2],l=Math.hypot(dx,dz),a=Math.atan2(-dz,dx),n=Math.round(l/.14),L=(k,A,B)=>A.map((e,j)=>e+(B[j]-e)*k);
  b.at((o[0]+p[0])/2,vg,(o[2]+p[2])/2,a,()=>{b.box(0,-.7,0,l+.05,1.2,.22,'#b5ad9b','stone');for(let k=1;k<n;k++)b.box(-l/2+k*l/n,.5,0,.012,2.2,.012,'#4d6257','metal');for(let y=.8;y<2.7;y+=.3)b.box(0,y,0,l,.01,.01,'#4d6257','metal')});
  for(let k=1;k<8;k++)b.tube([up(L(k/8,o,p),2.7),up(L(k/8,oi,I[i]),3)],.012,'#4d6257','metal',3);
  // perches and birds
  const A=L(.45,o,oi),B=L(.45,p,I[i]);b.tube([up(A,1.55),up(B,1.75)],.03,'#7a5b3a','wood');b.tube([up(L(.5,A,B),0),up(L(.62,A,B),2.3)],.045,'#6d5237','wood',6);
  for(let k=0;k<3;k++){const e=L(.18+k*.3+r()*.08,A,B),c=COL[Math.floor(r()*6)],y=1.6+(.18+k*.3)*.2;b.at(e[0],vg+y,e[2],r()*6.3,()=>b.at(0,.13,0,0,()=>b.geo(new kit.THREE.SphereGeometry(.085,8,6),c,'matte',new kit.THREE.Matrix4().makeScale(.85,1.5,1)),1,.35).sphere(0,.28,.05,.062,c==='#2f6fc4'?'#e0b92e':c,'matte',8).cone(0,.25,.11,.022,.05,'#3a342c','matte',5).box(0,-.16,-.1,.05,.24,.025,c==='#f0efe8'?'#cfcdc4':'#2d5f8a','matte'))}
 }
 b.at((V[2][0]+V[3][0])/2,vg,(V[2][2]+V[3][2])/2,Math.atan2(3.2,1.8),()=>b.text('VOLIERE',0,3.02,.08,{size:.32,color:'#f4eeda',bg:GR,pad:.3}));
 // ---- old trees with their labels
 for(const[x,z,de,la,v,s]of TREES){P(x+1.9,z-1.5,PI*.75,()=>b.cyl(0,-.3,0,.03,.03,1,GR,'metal',6).at(0,.78,.02,0,()=>b.box(0,-.16,-.02,.66,.34,.03,GR,'paint').text(de,0,.07,.012,{size:.06,color:'#f4eeda',pad:.05}).text(la,0,-.06,.012,{size:.045,color:'#d9d3b4',weight:400,font:'Georgia,serif',pad:.05}),1,-.35));
  if(ctx.registry?.has('tree'))try{const t=await ctx.registry.object('tree',v);t.position.set(x-X0,g(x,z)-.15,z-Z0);t.scale.set(s*.92,s,s*.92);t.rotation.y=r()*6;root.add(t)}catch{}}
 root.add(b.build());return root}};
