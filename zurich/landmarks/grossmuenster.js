// Grossmünster. Built in the church's own axes: +x runs east along the nave, +z south. Outline, eaves, ridge and tower heights follow the official model.
const ROT=-.6145,S='#a3a694',S2='#b2b4a4',S3='#959485',DK='#1d2224',GL='#46565d',TILE='#805646',CAP='#75614f',GOLD='#e6b74a',BRZ='#54472f';
export default{id:'grossmuenster',name:'Grossmünster',x:487,z:328,rot:0,radius:1800,hide:[{id:'672464AC'}],
build(ctx,kit){const{THREE}=kit,b=new kit.Builder(),PI=Math.PI,slab0=b.slab.bind(b);
 // slabs sit against walls: leave out the back face nobody can see (b.slab0 keeps it)
 b.slab0=slab0;b.slab=(pts,z,d,col,mat,holes=[],flat)=>{const V=p=>new THREE.Vector2(p[0],p[1]),s=new THREE.Shape(pts.map(V));s.holes=holes.map(H=>new THREE.Path(H.map(V)));let g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});if(g.index)g=g.toNonIndexed();const n=g.groups[0].count/2*3,o=new THREE.BufferGeometry();for(const k of['position','normal'])o.setAttribute(k,new THREE.BufferAttribute(g.attributes[k].array.slice(n,flat?n*2:undefined),3));return b.geo(o,col,mat,new THREE.Matrix4().makeTranslation(0,0,z-d))};
 const ring=(x,y,z,R,t,c)=>{const q=k=>Array.from({length:8},(_,i)=>[x+Math.cos(i*PI/4)*k,y+Math.sin(i*PI/4)*k]);b.slab(q(R+t),z+t,t*2,c,'stone',[q(R-t)])};
 // outline of an opening: round or pointed arch, y = sill
 const out=(x,y,w,h,k='round',g=0)=>{const W=w/2+g,p=[[x-W,y-g],[x+W,y-g]];if(k==='flat')p.push([x+W,y+h+g],[x-W,y+h+g]);
  else if(k==='round')for(let i=0;i<=8;i++){const a=i/8*PI;p.push([x+Math.cos(a)*W,y+h-w/2+Math.sin(a)*W])}
  else{const s=y+h-w*.95,H=(w*.95+g)/Math.sin(PI/3)/(2*W);for(let i=0;i<=4;i++){const a=i/4*PI/3;p.push([x-W+Math.cos(a)*2*W,s+Math.sin(a)*2*W*H])}for(let i=3;i>=0;i--){const a=i/4*PI/3;p.push([x+W-Math.cos(a)*2*W,s+Math.sin(a)*2*W*H])}}return p};
 // wall facing +z with real, deep openings [x,y,w,h,kind,opts]
 const wall=(x0,x1,y0,y1,ops=[],d=.6,top)=>{b.slab(top||[[x0,y0],[x1,y0],[x1,y1],[x0,y1]],0,d,S,'ashlar',ops.map(o=>out(...o.slice(0,5))));for(const o of ops)open(o,d)};
 const open=([x,y,w,h,k,o={}],d)=>{const z=-d+.12;b.slab(out(x,y,w,h,k,.04),z,.08,o.dark?DK:GL,o.dark?'matte':'glass',[],1);
  b.slab(out(x,y,w,h,k,o.rim||.2),.07,.12,S2,'stone',[out(x,y,w,h,k)]);if(w>1.3&&!o.dark&&!o.blind)b.slab(out(x,y,w,h,k),z+.16,.16,S2,'stone',[out(x,y+.14,w-.3,h-.29,k)]);
  if(o.dark){for(let i=0,n=Math.floor((h-w*.6)/.95);i<n;i++)b.box(x,y+.35+i*.95,z+.1,w-.1,.12,.26,'#5d5b4e','wood')}
  else if(w>.7&&!o.blind){for(let i=1,n=Math.round(h/.8);i<n;i++)b.box(x,y+h*i/n,z+.03,w*.94,.035,.03,'#15191b');b.box(x,y,z+.03,.04,h-.05,.03,'#15191b')}
  if(o.trace){b.box(x,y,z+.3,.16,h-w*.72,.22,S2,'stone');ring(x,y+h-w*.62,z+.3,w*.22,.06,S2);if(w>1.5)for(const s of[-1,1]){const q=k=>[0,1,2,3,4].map(i=>[x+s*w*.25+Math.cos(i*PI/4)*k,y+h-w*1.15+Math.sin(i*PI/4)*k]);b.slab([...q(w*.27),...q(w*.18).reverse()],z+.35,.1,S2,'stone')}}
  b.box(x,y-.24,.02,w+.5,.2,.34,S2,'stone')};
 // round-arch frieze with cornice, underside at y
 const frieze=(x0,x1,y,step=.92,z=0)=>{const n=Math.max(1,Math.round((x1-x0)/step)),s=(x1-x0)/n,p=[[x1,y+.62],[x0,y+.62]];for(let i=0;i<n;i++){const c=x0+s*(i+.5),r=s*.36;p.push([c-s/2,y],[c-r,y+.02]);for(let k=1;k<4;k++){const a=PI-k/4*PI;p.push([c+Math.cos(a)*r,y+.12+Math.sin(a)*r])}p.push([c+r,y+.02])}p.push([x1,y]);b.slab(p.reverse(),z+.2,.24,S2,'stone')};
 const band=(x0,x1,y,h=.28,o=.3,c=S2)=>b.box((x0+x1)/2,y,o/2-.1,x1-x0+.0,h,o+.2,c,'stone');
 const lis=(x,y0,y1,w=.7,o=.2)=>b.box(x,y0,o/2-.1,w,y1-y0,o+.2,S,'ashlar');
 const side=(d,x,z,fn)=>b.at(x,0,z,[0,PI/2,PI,-PI/2][d],fn);   // 0 south 1 east 2 north 3 west
 const pointed=(x,y,z,r,h,n=4)=>{b.spire(x,y,z,r,h,S2,'stone',n);b.sphere(x,y+h,z,r*.32,S2,'stone',5)};

 b.at(0,0,0,ROT,()=>{
  // ---------- nave, aisles
  const bays=6,cl=[];for(let i=0;i<bays;i++)cl.push(-16.9+27.2*(i+.5)/bays);
  side(0,0,6.55,()=>{wall(-17.8,20.8,-4,21.3,[...cl,13.4,17.4].map(x=>[x,16.8,1.15,2.9,'round']));for(let i=0;i<=8;i++)lis(-16.9+i*27.2/6,15,20.4,.55);frieze(-16.9,20.8,20.35);band(-17,20.8,20.97,.36,.42)});
  side(2,0,-7.55,()=>{wall(-20.8,17.8,-3,21.3,[...cl,13.4,17.4].map(x=>[-x,16.8,1.15,2.9,'round']));for(let i=0;i<=8;i++)lis(16.9-i*27.2/6,15,20.4,.55);frieze(-20.8,16.9,20.35);band(-20.8,17,20.97,.36,.42)});
  // south aisle: portal in the third bay
  side(0,0,12.9,()=>{const w=cl.filter((_,i)=>i!==2).map(x=>[x,5.6,1.25,4.3,'round']);wall(-16.9,10.3,-4.4,13.1,[...w,[cl[2],7.6,1.25,2.6,'round'],[cl[2],-1.75,2.1,4.3,'round',{blind:1}]]);
   for(let i=0;i<=bays;i++)lis(-16.9+.35+i*26.5/bays,-4.4,12.2,.75,.24);frieze(-16.9,10.3,12.1);band(-17,10.4,12.72,.38,.44);b.box(-3.3,-4.4,.12,27.2,3.4,.36,S3,'ashlar');
   b.at(cl[2],-1.75,0,()=>{portal(1.05,3.25,1);bronze(2.1,3.2,-.3)})});
  // north aisle, its projecting portal follows below
  side(2,0,-13.65,()=>{const w=cl.slice(3).map(x=>[-x,5.9,1.25,4.2,'round']);wall(-9.7,16.9,-3,12.9,w);for(const x of[-9.35,-4.6,0,3.1,16.5])lis(x,-3,12,.75,.24);frieze(-9.7,16.9,11.9);band(-9.8,16.9,12.5,.4,.44)});
  side(1,10.3,9.7,()=>wall(-3.2,3.2,-4.4,13.1,[],.6,[[-3.2,-4.4],[3.2,-4.4],[3.2,15.2],[-3.2,13.1]]));
  side(1,9.7,-10.6,()=>wall(-3,3,-3,12.9,[],.6,[[-3.1,-3],[3.05,-3],[3.05,12.9],[-3.1,15.7]]));
  const lean=(x0,x1,z0,y0,z1,y1)=>{const f=z0>z1;const q=[[x0,y0,z0],[x1,y0,z0],[x1,y1,z1],[x0,y1,z1]];b.face(f?q:q.reverse(),TILE,'tile');b.face((f?[...q].reverse():[...q].reverse()).map(p=>[p[0],p[1]-.14,p[2]]),'#4a3b30')};
  lean(-16.9,10.6,13.35,12.95,6.5,15.35);lean(-16.9,9.95,-14.1,12.75,-7.5,15.8);
  b.box(-3.2,12.9,13.32,27.6,.12,.14,'#6b5a4a','metal').box(-3.4,12.7,-14.1,26.9,.12,.14,'#6b5a4a','metal');
  b.gable(1.5,21.3,-.5,38.6,6.85,14.1,TILE,'tile',.35,S);b.gable(25.3,23.36,-.42,9.2,4.72,9.8,TILE,'tile',.3);
  b.tube([[-17.9,28.17,-.5],[30.1,28.12,-.45]],.14,'#7a4a3a','tile',6);
  // ---------- choir: tall flat east wall
  side(1,20.8,-.5,()=>wall(-7.05,7.05,-3,21.3));
  side(0,25.3,4.5,()=>{wall(-4.6,4.6,-4,23.4,[[.2,9,1.5,7.4,'round',{rim:.35}],[.2,18.4,1.1,2.7,'round']]);lis(-4.2,-4,22.5);lis(4.2,-4,22.5);frieze(-4.6,4.6,22.4);band(-4.6,4.7,23,.36,.4);band(-4.6,4.6,7.6)});
  side(2,25.3,-5.35,()=>{wall(-4.6,4.6,-3,23.4,[[0,9,1.5,7.4,'round',{rim:.35}],[0,18.4,1.1,2.7,'round']]);lis(-4.2,-3,22.5);lis(4.2,-3,22.5);frieze(-4.6,4.6,22.4);band(-4.7,4.6,23,.36,.4);band(-4.6,4.6,7.6)});
  side(1,29.9,-.42,()=>{const W=4.92;wall(-W,W,-4,28,[[0,8.6,1.7,8.4,'round',{rim:.4}],[-2.9,8.6,1.35,6.6,'round',{rim:.35}],[2.9,8.6,1.35,6.6,'round',{rim:.35}],[0,19.2,1.2,3.2,'round'],[-2.6,19.2,1,2.4,'round'],[2.6,19.2,1,2.4,'round'],[-2.6,1.7,.7,1.2,'round'],[0,1.7,.7,1.2,'round'],[2.6,1.7,.7,1.2,'round']],.7,[[-W,-4],[W,-4],[W,23.36],[0,28],[-W,23.36]]);
   for(const x of[-4.5,-1.5,1.5,4.5])lis(x,4.3,17.4,.42);lis(-4.5,-4,22.6,.8);lis(4.5,-4,22.6,.8);frieze(-4.2,4.2,17.2);band(-W,W,17.85,.3,.36);band(-W,W,7.4,.26,.34);band(-W,W,3.9,.35,.4);b.box(0,-4,.1,W*2,5,.4,S3,'ashlar');
   for(const s of[-1,1])b.at(s*W/2,25.45,0,0,()=>{frieze(-W/2-.35,W/2+.35,0)},1,0,-s*.757);   // frieze climbs the gable
   b.box(0,28,-.1,.3,1.1,.22,S2,'stone').box(0,28.55,-.1,.85,.26,.22,S2,'stone')});
  // ---------- chapel of the Twelve and its round apse at the south-east
  side(0,17.45,12.55,()=>{wall(-7.1,7.1,-4.4,8.5,[-4.7,0,4.7].map(x=>[x,2.4,1.1,3.6,'round']));for(const x of[-6.8,-2.35,2.35,6.7])lis(x,-4.4,7.6,.6);frieze(-7.1,7.1,7.5);band(-7.1,7.2,8.1,.34,.4);b.box(0,-4.4,.1,14.2,3.5,.34,S3,'ashlar')});
  side(1,24.6,8.5,()=>wall(-4.05,4.05,-4.4,8.5,[],.6,[[-4.05,-4.4],[4,-4.4],[4,12.1],[-4.05,8.5]]));lean(10.3,24.95,12.95,8.35,4.9,12.35);
  b.at(24.5,0,8.1,()=>{b.cyl(0,-4.4,0,3.25,3.25,3.6,S3,'stone',28);b.ring(32,3.02,()=>b.box(0,-.9,-.2,.6,7,.4,S,'ashlar'));b.cyl(0,6,0,3.35,3.35,.25,S2,'stone',28).cone(0,6.25,0,3.5,2.6,TILE,'tile',28);
   for(let i=0;i<5;i++){const a=PI/2+(i-2)*.62;b.at(Math.sin(a)*3.03,0,Math.cos(a)*3.03,a,()=>{if(i%2===0)open([0,1.6,.8,2.6,'round',{blind:1}],.14);b.box(.95,-.9,0,.3,6.3,.2,S2,'stone')});}
   for(let i=0;i<22;i++){const a=(i+.5)/22*PI;b.at(Math.sin(a)*3.1,5.45,Math.cos(a)*3.1,a,()=>{b.box(-.21,0,.0,.1,.55,.2,S2,'stone').box(0,.32,0,.44,.24,.2,S2,'stone')})}});
  // ---------- west front between the towers
  side(3,-25,-.35,()=>{wall(-5,5,-4.6,20.8,[[0,9.6,2.2,6,'round',{rim:.45}],[-2.9,9.6,.9,3.2,'round'],[2.9,9.6,.9,3.2,'round'],[0,17.2,.9,2,'round']]);frieze(-4.7,4.7,7.4);band(-4.7,4.7,8.05);frieze(-4.7,4.7,16);band(-4.7,4.7,16.6);frieze(-4.7,4.7,19.9);band(-4.75,4.75,20.5,.34,.4);
   for(const x of[-1.75,1.75])lis(x,-4.6,7.4,.45);for(const x of[-3.2,0,3.2])b.slab(out(x,1.2,1.7,4.6,'round',.16),.08,.1,S2,'stone',[out(x,1.2,1.7,4.6,'round')]);b.box(0,-4.6,.1,9.5,4,.4,S3,'ashlar')});
  b.face([[-25.5,20.75,-5],[-25.5,20.75,4.35],[-16.9,24.8,4.35],[-16.9,24.8,-5]],TILE,'tile');
  // ---------- towers
  for(const[z,south]of[[-9.35,0],[8.6,1]])b.at(-21.08,0,z,()=>tower(south));
  // ---------- ridge turret with its needle
  b.at(21.5,0,-.52,()=>{b.cyl(0,25.5,0,1.75,1.75,3.1,CAP,'wood',6).cyl(0,28.6,0,2,2,.22,'#5d4d40','wood',6);b.ring(6,1.45,()=>b.box(0,28.8,0,.2,2.6,.2,'#5d4d40','wood'),PI/6);b.lathe(0,29.2,0,[[.62,0],[.55,.25],[.38,.7],[.3,1],[.001,1.12]],'#6d5a35','metal',12);
   b.ring(6,1.3,()=>b.gable(0,31.3,.1,.9,.9,.5,CAP,'wood',.05,CAP));b.cyl(0,31.3,0,2,1.75,.3,'#5d4d40','wood',6);b.spire(0,31.6,0,1.65,1.6,CAP,'copper',6).spire(0,32,0,1.05,15,CAP,'copper',6);b.sphere(0,47.1,0,.26,GOLD,'gold',10).tube([[0,47,0],[0,49,0]],.045,GOLD,'gold',5).box(0,48.3,0,.7,.07,.07,GOLD,'gold')});
  northPortal();
 });
 // ---------- river terrace: retaining wall with coping, gaps where the steps go down
 for(const L of[[[-37.6,-17],[-38.6,-13],[-38.2,-8],[-36.9,-3.2],[-36.2,-.9]],[[-35.9,3],[-35.2,7],[-34.6,9.6],[-33.4,12.2]],[[-22.6,15],[-17.2,18.7],[-12.2,22.8],[-7.2,27]]])for(let i=1;i<L.length;i++){const[p,q]=[L[i-1],L[i]],l=Math.hypot(q[0]-p[0],q[1]-p[1]),a=Math.atan2(-(q[1]-p[1]),q[0]-p[0]);b.at((p[0]+q[0])/2,0,(p[1]+q[1])/2,a,()=>{b.box(0,-7.6,0,l+.2,6.35,.45,S3,'ashlar').box(0,-1.27,0,l+.3,.17,.66,S2,'stone')})}

 function tower(south){const H=4.22;
  b.ring(4,H,i=>{const inner=i===(south?2:0),lo=i===1||inner;   // sides hidden by the church stay plain
   const slit=(y,h=1.7)=>[[0,y,.6,h,'round',{dark:1,blind:1}]];
   wall(-H,H,-4.6,8.4,lo?[]:slit(4.4));wall(-H,H,8.4,15.6,lo?[]:[[-1.5,10.6,.95,2.7,'round'],[1.5,10.6,.95,2.7,'round']]);
   const karl=south&&i===0;wall(-H,H,15.6,22.8,lo||karl?[]:[[-1.1,17.8,.9,2.6,'round',{dark:1}],[1.1,17.8,.9,2.6,'round',{dark:1}]]);
   wall(-H,H,22.8,29.6,[-1.75,0,1.75].map(x=>[x,24.6,1.15,3.4,'round',{dark:1}]));
   wall(-H,H,29.6,39.4,[-1.6,1.6].map(x=>[x,31,1.95,6.3,'gothic',{dark:1,trace:1,rim:.26}]));
   for(const s of[-1,1]){lis(s*(H-.42),-4.6,29,.86,.22);lis(s*(H-.35),29.6,38.4,.7,.3)}lis(0,29.6,38.4,.34,.24);
   if(!lo){b.box(0,-4.6,.12,H*2+.5,4.2,.4,S3,'ashlar');lis(0,-.4,3.6,.4,.2)}
   for(const y of[7.5,14.7,21.9,28.7]){if(lo&&y<16)continue;frieze(-H,H,y,1.02);b.box(0,y+.62,.05,H*2+.62,.3,.52,S2,'stone')}
   // gallery: cornice and pierced parapet
   b.box(0,38.5,.1,H*2+.7,.3,.5,S2,'stone').box(0,38.95,.2,H*2+1,.45,.7,S2,'stone');
   b.slab0([[-H-.3,39.4],[H+.3,39.4],[H+.3,40.7],[-H-.3,40.7]],.4,.2,S2,'stone',Array.from({length:7},(_,k)=>out((k-3)*1.2,39.6,.8,.9,'gothic')));b.box(0,40.7,.3,H*2+.9,.14,.36,S2,'stone')});
  b.box(0,39.2,0,8.9,.22,8.9,S3,'stone');
  for(const x of[-1,1])for(const z of[-1,1]){b.box(x*4.25,39.4,z*4.25,.85,2.5,.85,S2,'stone');b.at(x*4.25,41.9,z*4.25,()=>{b.box(0,0,0,1.05,.16,1.05,S2,'stone');pointed(0,.16,0,.62,2.9)})}
  // octagon with tall traceried openings, gables and pinnacles
  const A=2.5,w=A*2*Math.tan(PI/8);
  b.ring(8,A,()=>{wall(-w/2,w/2,39.4,51.1,[[0,41,1.15,7.4,'gothic',{dark:1,trace:1,rim:.16}]],.45);b.box(0,40.5,.02,w,.18,.3,S2,'stone');b.box(0,50.7,.06,w+.12,.35,.4,S2,'stone');
   b.slab0([[-w/2,48],[w/2,48],[0,51.9]],.26,.2,S2,'stone',[[[-.62,48.25],[.62,48.25],[0,50.7]]]);ring(0,48.95,.16,.3,.06,S2);b.sphere(0,52,.16,.17,S2,'stone',5);for(const s of[-1,1])for(const t of[.3,.65])b.box(s*w/2*(1-t),48+3.9*t,.16,.2,.2,.2,S2,'stone')});
  b.ring(8,A*1.082+.1,()=>{b.box(0,39.4,0,.42,9.8,.42,S2,'stone').box(0,44.4,.04,.56,.18,.56,S2,'stone').box(0,49.2,0,.54,.14,.54,S2,'stone');pointed(0,49.34,0,.33,2.2)},PI/8);
  const g=new THREE.LatheGeometry([[2.72,0],[2.78,.45],[2.62,1.2],[2.2,2.2],[1.55,3.2],[.8,4.1],[.36,4.7],[.24,5.2]].map(p=>new THREE.Vector2(...p)),8).toNonIndexed();g.deleteAttribute('normal');g.rotateY(PI/8);g.translate(0,51.05,0);b.geo(g,CAP,'copper');
  b.ring(8,0,()=>b.tube([[0,51.1,2.74],[0,51.5,2.8],[0,52.25,2.64],[0,53.25,2.22],[0,54.25,1.57],[0,55.15,.82],[0,55.75,.38]],.075,'#8d7a62','copper',4),PI/8);
  b.lathe(0,56.2,0,[[.24,0],[.42,.1],[.42,.22],[.16,.35],[.14,.5]],GOLD,'gold',12).sphere(0,57.05,0,.42,GOLD,'gold',14).cone(0,57.4,0,.1,1.5,GOLD,'gold',8);
  if(south)b.at(0,17,H,()=>charlemagne())}

 // Emperor Charlemagne enthroned in his niche, crown and sword gilded
 function charlemagne(){const R='#b3b09a',K='#a29f88';
  b.slab(out(0,0,3,4.7,'gothic',.28),.3,.34,S2,'stone',[out(0,0,3,4.7,'gothic')]);b.slab(out(0,0,3,4.7,'gothic'),.03,.05,'#6f705f','stone');b.box(0,-.5,.65,3.9,.5,1.7,S2,'stone').box(0,-.9,.45,2.8,.4,1.2,S2,'stone').box(0,-1.25,.25,1.8,.35,.8,S2,'stone');
  b.slab([[-1.9,4.2],[1.9,4.2],[0,6]],.42,.2,S2,'stone',[[[-1,4.4],[1,4.4],[0,5.5]]]);for(const s of[-1,1]){b.box(s*1.75,0,.25,.32,4.2,.4,S2,'stone');pointed(s*1.75,4.2,.25,.26,1.1)}
  b.at(0,0,.62,()=>{b.box(0,0,-.1,1.7,1.35,1,K,'stone').box(0,1.3,-.42,1.7,1.5,.25,K,'stone');for(const s of[-1,1])b.box(s*.85,1.3,-.05,.2,.55,.9,K,'stone');
   b.lathe(0,0,.42,[[.78,0],[.7,.5],[.62,1.1],[.6,1.45],[.3,1.62],[0,1.65]],R,'stone',14);for(const s of[-1,1])b.sphere(s*.34,1.38,.62,.3,R,'stone',10).box(s*.3,0,1,.28,.16,.4,K,'stone');for(let i=-2;i<3;i++)b.tube([[i*.22,.05,1.13-Math.abs(i)*.07],[i*.2,1.2,.92]],.05,K,'stone',5);
   b.lathe(0,1.3,0,[[.56,0],[.52,.5],[.62,1.05],[.5,1.35],[.2,1.5]],R,'stone',14);for(const s of[-1,1])b.tube([[s*.6,2.5,0],[s*.82,1.95,.25],[s*.45,1.72,.75]],.17,R,'stone',8,true).sphere(s*.42,1.72,.8,.15,'#bdb7a0','stone',8);
   b.cyl(0,2.75,.02,.17,.17,.2,R,'stone',10).sphere(0,3.13,.05,.31,'#bdb7a0','stone',12);b.at(0,2.98,.22,0,()=>b.cone(0,0,0,.24,.62,K,'stone',10),1,PI*.94);b.box(0,3.08,.35,.07,.17,.09,'#bdb7a0','stone');
   b.cyl(0,3.3,.03,.32,.36,.2,GOLD,'gold',14,true);b.ring(8,.34,()=>b.cone(0,3.48,.03,.08,.24,GOLD,'gold',5));
   b.tube([[-.95,1.86,.86],[1.15,1.86,.86]],.055,GOLD,'gold',6).tube([[-.62,1.6,.86],[-.62,2.12,.86]],.05,GOLD,'gold',6).sphere(-1,1.86,.86,.1,GOLD,'gold',8)})}

 // stepped round-arched door frame with columns, opening half-width r, springing y; n column pairs
 function portal(r,sp,n){const R0=r+n*.42;for(let i=0;i<n;i++){const q=r+.3+i*.42,z=.12+i*.28;for(const s of[-1,1]){b.cyl(s*q,.35,z,.13,.12,sp-.75,S2,'stone',10).box(s*q,0,z,.38,.35,.34,S2,'stone');b.lathe(s*q,sp-.42,z,[[.13,0],[.24,.3],[.24,.42]],S3,'stone',8)}b.box(-q,sp,z,.4,.16,.34,S2,'stone').box(q,sp,z,.4,.16,.34,S2,'stone');b.torus(0,sp+.16,z,q,.14,i%2?S3:S2,'stone',18,PI)}
  if(n===1){const W=R0+.35;b.slab([[-W,sp+.2],[W,sp+.2],[0,sp+W+1.3]],.1,.12,S2,'stone',[out(0,sp+.21,(R0-.05)*2,R0,'round')]);b.box(0,-.6,.6,W*2,.6,1.5,S3,'stone')}}
 // two bronze leaves with rows of relief panels
 function bronze(w,h,z){const lw=w/2-.03,nx=w>2.3?3:2,ny=w>2.3?7:6,r=kit.rng('bronze'+w);b.box(0,0,z,w,h,.1,'#453827','metal');for(const s of[-1,1]){for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const pw=lw/nx,ph=(h-.1)/ny,x=s*.03+(s>0?0:-lw)+(i+.5)*pw,y=.05+j*ph;b.box(x,y+.03,z+.06,pw-.05,ph-.06,.04,BRZ,'metal');for(let k=0;k<3;k++){const q=.05+r()*.03;b.box(x+(k-1)*pw*.24,y+.07,z+.09,q*1.3,ph*(.4+r()*.3),.05,'#695735','metal').sphere(x+(k-1)*pw*.24,y+.07+ph*.62,z+.1,q*.62,'#7d6a45','metal',4)}}b.torus(s*.14,h*.42,z+.14,.08,.016,'#a98a55','metal',10)}
  b.slab([[-w/2,h],[w/2,h],...Array.from({length:9},(_,i)=>[Math.cos(i/8*PI)*w/2,h+.05+Math.sin(i/8*PI)*w/2])],z+.04,.08,'#8f8f7c','stone');b.box(0,h-.02,z+.06,w,.16,.14,S2,'stone')}
 // north portal: a rectangular porch block, three columns a side, blind niches beside and above
 function northPortal(){b.at(-9.25,1.15,-15.1,PI,()=>{const W=5.85,sp=4.1,r=1.45,o=out(0,0,5.5,6.85,'round');
  b.slab([[-W,-3.5],[W,-3.5],[W,8.7],[-W,8.7]],0,.5,S,'ashlar',[o]);for(const s of[-1,1])b.box(s*(W-.3),-3.5,-1,.6,12.2,1.5,S,'ashlar');b.box(0,8.72,-.6,W*2+.5,.3,1.9,S2,'stone').box(0,9.02,-.75,W*2,.16,1.5,'#7d7f78','metal');frieze(-W,W,8.1,.55);
  // funnel behind the arch
  b.slab([[-W,-1],[W,-1],[W,8.6],[-W,8.6]],-1.12,.2,S3,'ashlar',[out(0,0,r*2,sp+r,'round')]);b.at(0,0,-1.12,()=>{portal(r,sp,3);bronze(r*2,sp,-.12)});
  b.slab(out(0,0,5.5,6.85,'round',.3),.08,.1,S2,'stone',[o]);
  for(const s of[-1,1]){for(const[y,h]of[[.5,2.3],[3.3,2.3],[6,1.7]]){const x=s*4.35;b.slab(out(x,y,1.35,h,'round',.14),.1,.12,S2,'stone',[out(x,y,1.35,h,'round')]);b.slab(out(x,y,1.33,h,'round'),.02,.03,'#777867','stone');b.box(x,y-.22,.1,1.9,.2,.36,S2,'stone')}for(const y of[.5,3.3])b.lathe(s*4.35,y,.12,[[.3,0],[.24,.8],[.27,1.25],[.1,1.45],[.17,1.6],[.15,1.8],[0,1.88]],'#aeac96','stone',8);b.box(s*5.4,-3.5,.1,.45,11.6,.3,S2,'stone').box(s*3.3,-3.5,.1,.36,11.6-(5),.26,S2,'stone')}
  b.steps(0,-.95,1.6,6.4,4,.24,.4,'#a3a08f').box(0,-3.5,-.55,6.4,3.52,1.3,'#a3a08f','stone')})}

 const G=b.build(),k=Object.keys(b.p).indexOf('ashlar');
 // squared sandstone: courses of about 40 cm with worn joints and stones of slightly different tone
 G.children[k].material=kit.patch(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.93}),{color:`{float d=length(wp-cameraPosition),far=clamp(1.-d/70.,0.,1.);vec3 g=normalize(vec3(wn.x,0.,wn.z)+1e-5);vec2 q=vec2(dot(wp.xz-vec2(487.,328.),vec2(-g.z,g.x)),wp.y)/vec2(.92,.42);float row=floor(q.y);q.x+=h31(vec3(row,3.,7.))*.9;vec2 c=vec2(floor(q.x),row),f=fract(q);float t=h31(vec3(c,2.));diffuseColor.rgb*=.86+.17*t*(.35+.65*far)+.14*n3(wp*vec3(.7,.35,.7));diffuseColor.rgb*=mix(vec3(1.),vec3(1.05,1.,.9),step(.72,t)*far);vec2 e=min(f,1.-f)*vec2(.92,.42);diffuseColor.rgb*=1.-.3*far*(1.-smoothstep(.006,.022,min(e.x,e.y)));diffuseColor.rgb*=.9+.1*smoothstep(8.,16.,wp.y);}`});
 return G}};
