// The shore at Zürichhorn: landing stage of the lake boats, the small jetty, the stone lake steps, and the terrace and awnings of the Casino Zürichhorn. World metres, plan from the federal aerial photo.
const X=1207,Z=2262,PI=Math.PI,DK=1.12,SY=.5,TY=1.52,OAK='#9a8468',WH='#eceae2';
const PX=z=>1207.2+(z-2258)*.038;
const PL=[[1131,2249.5],[1129.5,2252.5],[1136,2261],[1171,2259],[1175,2256.4],[1183,2254.6],[1183,2249.5]];
const crag=(T,r,d=1)=>{const g=new T.IcosahedronGeometry(1,d),p=g.attributes.position,k=r()*9;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),f=.84+.2*Math.sin(x*4.1+k)*Math.cos(z*3.7+k)+.12*Math.sin(y*6+k);p.setXYZ(i,x*f,y*f,z*f)}g.deleteAttribute('normal');return g};
export default{id:'seefeld-casino',name:'Zürichhorn',x:X,z:Z,y:0,radius:700,clear:[{x:1207,z:2262,r:4}],floorR:80,
 floor(x,z){if(z<2239||z>2337)return;if(Math.abs(x-PX(z))<(z<2309?2.5:2)&&z>2253||z>2299.5&&z<2309&&x>1205&&x<1213)return DK;if(x>1130&&x<1183){if(z>=2249.5&&z<(x<1136?2252:x<1171?2259.2:2254.8))return SY;if(z<2249.5&&x>1133&&x<1182&&z>2240.5)return SY+(2249.5-z)/9*1.25}if(x>1119.8&&x<1122.8&&z>2249&&z<2276.6||x>1119.8&&x<1129&&z>2273.8&&z<2276.6)return .95;if(x>1225.4&&x<1244.6&&z>2255.5&&z<2273.5)return TY},
 solid:[[PX(2259)-2.6,2259,PX(2299)-2.6,2299,0],[PX(2259)+2.6,2259,PX(2299)+2.6,2299,0],[1213.2,2300,1213.2,2309,0],[1204.8,2300,1204.8,2309,0],[PX(2310)-2.1,2310,PX(2336)-2.1,2336,0],[PX(2310)+2.1,2310,PX(2336)+2.1,2336,0],[1208,2336.2,1212.5,2336.2,0],[1130,2252.5,1136,2261,0],[1136,2261,1171,2259,0],[1171,2259,1183,2254.6,0],[1119.7,2255,1119.7,2276.7,0],[1122.9,2255,1122.9,2273.7,0],[1119.7,2276.7,1129,2276.7,0],[1129,2276.7,1129,2273.7,0],[1129,2273.7,1122.9,2273.7,0],[1225.4,2259,1225.4,2273.6,0],[1225.4,2273.6,1244.6,2273.6,0],[1244.6,2273.6,1244.6,2262,0]],
 async build(ctx,kit){const b=new kit.Builder(),r=kit.rng('horn'),win=ctx.time.season==='winter';await ctx.world.exact(X,Z);const g=(x,z)=>ctx.world.terrain(x,z);
  b.at(-X,0,-Z,0,()=>{
   // landing stage
   const deck=(x,z,w,d,y,along)=>{const n=Math.round((along?w:d)/.22);for(let i=0;i<n;i++){const c=['#9a8468','#8d785d','#a48e71'][i*7%3];along?b.box(x-w/2+(i+.5)*w/n,y-.07,z,w/n-.02,.07,d,c,'wood'):b.box(x,y-.07,z-d/2+(i+.5)*d/n,w,.07,d/n-.02,c,'wood')}};
   for(let z=2253.5;z<2336;z+=5.5){const w=z<2308?5:4,m=Math.min(5.5,2336-z);deck(PX(z+m/2),z+m/2,w,m,DK);for(const s of[-1,1]){b.box(PX(z+m/2)+s*(w/2-.25),DK-.35,z+m/2,.22,.28,m+.05,'#6b5a46','wood');b.cyl(PX(z)+s*(w/2-.3),-3.5,z,.15,.15,DK+3.3,'#5c5046','wood',9)}}
   deck(1209,2304.5,8,9,DK+.012);for(const x of[1205.2,1212.8])for(const z of[2300.3,2308.6])b.cyl(x,-3.5,z,.2,.2,DK+5.1,'#5a5e60','metal',12).sphere(x,DK+1.65,z,.21,WH,'paint',10);
   const R=(p)=>b.railing(p.map(q=>[q[0],DK,q[1]]),1.05,'#8a9095',1.9,3);
   for(const s of[-1,1]){R([[PX(2258)+s*2.45,2258],[PX(2300)+s*2.45,2300]]);R([[PX(2309)+s*1.95,2309],[PX(2336)+s*1.95,2336]])}R([[1208.2,2336],[1212.1,2336]]);R([[1212.9,2300.2],[1212.9,2308.8]]);R([[1205.1,2300.2],[1205.1,2301.4]]);R([[1205.1,2307.4],[1205.1,2308.8]]);
   for(let z=2264;z<2336;z+=12)b.at(PX(z)+(z<2309?2.3:1.8),DK,z,0,()=>b.cyl(0,0,0,.05,.05,2.9,'#5a6166','metal',8).box(-.25,2.85,0,.62,.08,.16,'#5a6166','metal').box(-.3,2.82,0,.42,.03,.12,'#ffe3b0','glow'));
   b.at(1209.6,DK,2301,-PI/2,()=>{for(const x of[-.9,.9])b.box(x,0,0,.08,2.75,.08,'#5a6166','metal');b.box(0,2.05,0,2.3,.62,.08,'#1d3f7a','paint').text('Zürichhorn',0,2.36,.055,{size:.27,color:'#fff'});b.box(0,.95,0,1.5,.95,.06,WH,'paint').text('Schiff\nAbfahrten',0,1.45,.045,{size:.13,color:'#1d3f7a'})});
   b.at(1212.6,DK+.55,2305,-PI/2,()=>b.torus(0,.35,.08,.28,.075,'#e4582a','paint',20).box(0,-.55,0,.1,1.6,.06,WH,'paint'));
   for(const z of[2302.4,2306.6])b.at(1205.3,DK,z,0,()=>b.cyl(0,0,0,.13,.11,.34,'#33383b','metal',10).cyl(0,.34,0,.18,.18,.07,'#33383b','metal',10));
   // small jetty with its elbow
   for(let z=2249;z<2275;z+=5)for(const s of[-1,1])b.cyl(1121.3+s*1.2,-3,z+.6,.13,.13,3.9,'#5c5046','wood',8);deck(1121.3,2262.8,3,27.4,.95);deck(1126,2275.2,6.2,2.7,.94,1);b.box(1121.3,.62,2262.8,2.6,.24,27.2,'#6b5a46','wood');for(const x of[1125.5,1128.6])for(const z of[2274.2,2276.2])b.cyl(x,-3,z,.13,.13,3.9,'#5c5046','wood',8);
   for(const[x,z]of[[1119.9,2276.4],[1128.8,2276.4],[1128.8,2274]])b.cyl(x,.95,z,.09,.09,.7,WH,'paint',8);
   // lake steps: long stone treads down to the platform where people sit with their feet over the water
   b.prism(PL,-1.6,1.6+SY,'#aaa79e','stone');for(let i=0;i<PL.length-3;i++){const a=PL[i+1],c=PL[i+2],l=Math.hypot(c[0]-a[0],c[1]-a[1]);b.at((a[0]+c[0])/2,SY-.16,(a[1]+c[1])/2,Math.atan2(a[1]-c[1],c[0]-a[0]),()=>b.box(0,0,0,l+.2,.2,.7,'#c4c1b7','stone'))}
   for(let i=0;i<6;i++){const z=2248.75-i*1.5;b.box(1157.5,-1,z,49,1+SY+.21*(i+1),1.5,i%2?'#b7b4aa':'#aeaba1','stone');for(let k=0;k<7;k++)if((k+i)%2)b.box(1136.6+k*7,SY+.21*(i+1),z-.35,3.4,.2,.5,'#cbc8bd','stone')}
   // casino terrace on the lake
   deck(1235,2264.5,19.2,18,TY,1);b.box(1235,TY-.4,2264.5,18.8,.32,17.6,'#6b6862','stone');for(let x=1226.5;x<1245;x+=4.25)for(const z of[2260,2266,2272.6])b.cyl(x,-3,z,.18,.18,TY+2.7,'#7c7a74','stone',10);
   b.railing([[1225.6,TY,2257],[1225.6,TY,2273.3],[1244.4,TY,2273.3],[1244.4,TY,2263]],1.05,'#f1f0ea',1.6,4);
   const chair=(x,z,a)=>b.at(x,TY,z,a,()=>{b.box(0,.44,0,.42,.04,.42,'#e9e4d6','wood').box(0,.5,-.2,.42,.4,.03,'#e9e4d6','wood');for(const i of[-1,1])for(const j of[-1,1])b.box(i*.18,0,j*.18,.03,.44,.03,'#8b8f92','metal')});
   const shade=(x,y,z,R,open,col='#f4f1e8')=>b.at(x,y,z,0,()=>{b.cyl(0,0,0,.28,.28,.08,'#6b6d6e','stone',12).cyl(0,0,0,.028,.028,2.6,'#c9c5ba','metal',6);if(open){b.cyl(0,2.15,0,R,.05,.52,col,'cloth',8,true).cyl(0,2.0,0,R,R,.15,col,'cloth',8,true)}else b.cone(0,1.05,0,.17,1.55,col,'matte',7)});
   for(let i=0;i<4;i++)for(let j=0;j<4;j++){const x=1228+i*4.6,z=2260.4+j*3.6;if(!win){b.box(x,TY+.72,z,1.4,.04,.8,'#f2efe6','wood').cyl(x,TY,z,.05,.05,.72,'#8b8f92','metal',6).box(x,TY,z,.5,.04,.5,'#8b8f92','metal');for(const s of[-1,1]){chair(x-.35,z+s*.7,s>0?PI:0);chair(x+.35,z+s*.7,s>0?PI:0)}b.cyl(x+.1,TY+.76,z,.04,.035,.1,'#ffcf87','glow',8)}if((i+j)%2===0)shade(x+1.2,TY,z,1.55,!win)}
   // the lamp strings over the terrace
   for(const z of[2258.6,2272.8]){const p=[];for(let i=0;i<=16;i++){const x=1226+i*1.12,y=TY+3.1-Math.sin((i%8)/8*PI)*.4;p.push([x,y,z]);b.sphere(x,y-.09,z,.055,'#ffd99a','glow',6)}b.tube(p,.01,'#26292b','matte',3);for(const x of[1226,1234.96,1243.9])b.cyl(x,TY,z,.035,.035,3.1,'#f1f0ea','metal',6)}
   // awnings along the lake front: white, then a blue strip; the building stands turned by 4.4 degrees
   b.at(1254.8,0,2257.6,.077,()=>{const y=4.35,A=-14.4,B=14.4;b.face([[A,y,0],[A,y-.55,2],[B,y-.55,2],[B,y,0]],'#f3f2ec','cloth').face([[A-1.6,y-.6,2],[A-1.6,y-1.1,3.7],[B,y-1.1,3.7],[B,y-.6,2]],'#3e6fae','cloth').face([[A-1.6,y-1.1,3.7],[A-1.6,y-1.38,3.72],[B,y-1.38,3.72],[B,y-1.1,3.7]],'#345f98','cloth');for(let i=0;i<8;i++)b.cyl(A+.2+i*4.05,.6,3.6,.04,.04,y-1.7,'#d8d8d2','metal',7);b.at(0,y-.25,.15,0,()=>b.box(0,.2,.05,8.6,.85,.1,'#23303c','paint').text('Casino Zürichhorn',0,.63,.14,{size:.48,color:'#f4efe0',font:'Georgia,serif',weight:600}));
    for(let i=0;i<8;i++)shade(-9+i*2.4,g(1246+i*2.4,2263.5),5.8,1.15,!win)});
   // boulders on the shore either side of the stage
   for(let i=0;i<70;i++){const q=i%3,x=q===0?1187+r()*17:q===1?1213+r()*11:1245+r()*42,z=(q===0?2258:q===1?2259:2266.2-(x-1245)*.05)+r()*4.5,s=.4+r()*.6;b.at(x,Math.max(-.35,g(x,z)-.1),z,r()*6,()=>b.geo(crag(kit.THREE,r),['#a8a498','#8f8c82','#bab6a9'][i%3],'stone'),[s*1.2,s*.65,s])}
  });
  const o=b.build(),m=kit.patch(new kit.THREE.MeshStandardMaterial({vertexColors:true,roughness:.9,side:2}),{emit:'totalEmissiveRadiance+=vColor.rgb*uNight*.12;'});Object.keys(b.p).forEach((k,i)=>{if(k==='cloth')o.children[i].material=m});return o}};
