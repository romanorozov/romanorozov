// The Freitag tower on Geroldstrasse (spillmann echsle architects, 2006): 19 freight containers, and Frau Gerolds Garten beside it.
// The official roof heights give the stack away: a base of 5 x 2, two more on the west side (4 high) and the tower 9 high: 10+2+7=19.
const X0=-1391,Z0=-1376,{PI,sin,cos,hypot,floor,ceil,max,abs}=Math;
const A=2.805,H=2.59,W=2.438,L=6.4,BAY=2.5;                 // A: the fronts look to Geroldstrasse
const GA=-.357,GX=-21,GZ=8;                                   // the garden's own axes: z along the path away from the street, x towards the path
const G=(x,z)=>[GX+x*cos(GA)+z*sin(GA),GZ-x*sin(GA)+z*cos(GA)];
const RUST=['#7d3d2b','#8e4b31','#6d392d','#9c5736','#855039','#633a30'];
const TARP=['#e0402c','#f2c21f','#2468ae','#f3f1ea','#23272b','#2f8f57','#ef7a24','#7fb6d8','#c7ccd0','#8e2f55'];
const BULB=['#c86a10','#c02a14','#c8a040','#1f9a2c','#1c5fd0','#c82a70'];
// ---- walls you cannot ride through ----
const WALLS=[];let hooked=false;
const blockG=(x,z,w,d)=>{const c=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>{const p=G(x+a*w/2,z+b*d/2);return[p[0]+X0,p[1]+Z0]});for(let i=0;i<4;i++)WALLS.push([...c[i],...c[(i+1)%4]])};
function onTile(e,t){if(e!=='add'||t.freitag||!t.solid||!t.grid)return;t.freitag=1;
 const mine=WALLS.filter(w=>floor((w[0]+w[2])/500)===t.i&&floor((w[1]+w[3])/500)===t.j);if(!mine.length)return;
 const S=t.solid,N=new Float32Array(S.length+mine.length*4);N.set(S);
 mine.forEach((w,k)=>{const n=S.length+k*4;N.set(w,n);const m=ceil(hypot(w[2]-w[0],w[3]-w[1])/4)||1,seen=new Set();for(let i=0;i<=m;i++){const c=floor((w[0]+(w[2]-w[0])*i/m)/8)*65536+floor((w[1]+(w[3]-w[1])*i/m)/8);if(seen.has(c))continue;seen.add(c);t.grid.get(c)?.push(n)||t.grid.set(c,[n])}});t.solid=N}
// ---- the plan of the garden: [x,z] in garden axes ----
const BOXES=[[-6.5,5,'#2f8f8a'],[-6.5,11.9,'#b8432c'],[-6.5,18.3,'#d9a02b']],TABLES=[[-2.9,5.4],[-2.9,7.9],[-2.9,10.4],[-2.9,12.9],[-2.6,20.4],[-2.6,22.6]],ROUND=[[-4.1,2.6],[-1.2,1.4],[-3.9,16.3],[-1.8,17.3]];
const BEDS=[[.1,5.6,1],[.1,8.6,1],[.3,11.6,1],[2.7,21.2,1],[-6.6,30.2,0],[-3.4,30.2,0],[-.2,30.2,0],[-6.6,32.9,0],[-3.4,32.9,0],[-.2,32.9,0],[-6.6,35.6,0],[-3.4,35.6,0],[-.2,35.6,0]];
function plan(){for(const[x,z]of BOXES)blockG(x,z,2.44,6.06);for(const[x,z]of TABLES)blockG(x,z,2.2,1.3);for(const[x,z]of ROUND)blockG(x,z,.6,.6);for(const[x,z,r]of BEDS)blockG(x,z,r?1:2.3,r?2.3:1)}

export default{id:'freitag',name:'Freitag-Turm und Frau Gerolds Garten',x:X0,z:Z0,radius:1300,hide:[{id:'79EC9CA1'}],
async build(ctx,kit){
 const T=kit.THREE,w=ctx.world,b=new kit.Builder(),R=kit.rng('freitag'),pick=a=>a[R()*a.length|0],winter=ctx.time?.season==='winter';
 if(!hooked){hooked=true;plan();w.onTile(onTile)}
 const g0=w.terrain(X0,Z0),gy=(x,z)=>{const p=G(x,z);return w.terrain(p[0]+X0,p[1]+Z0)-g0};
 const shade=(c,k)=>'#'+new T.Color(c).multiplyScalar(k).getHexString();
 // lettering shares one picture
 const cv=document.createElement('canvas');cv.width=1024;cv.height=1024;const cx=cv.getContext('2d'),sp=[],sn=[],su=[];cx.textAlign='center';cx.textBaseline='middle';
 const row=(k,str,font,col,bg,h=128)=>{if(bg){cx.fillStyle=bg;cx.fillRect(0,k,1024,h)}cx.fillStyle=col;cx.font=font;const l=str.split('|');l.forEach((s,i)=>cx.fillText(s,512,k+h*(i+.54)/l.length,980))};
 row(0,'FREITAG','900 150px "Helvetica Neue",Arial,sans-serif','#f4f1ea',null,192);
 row(208,'Frau Gerolds Garten','italic 700 104px Georgia,serif','#fff3d2','#33463a',160);
 row(400,winter?'Hüt|Fondue moitié-moitié|Glüehwii · Tee|Suppe us em Garte':'Hüt|Radiesli us em Beet|Bratwurst · Gmüesspiess|Most · Bier · Sirup','600 74px "Comic Sans MS","Segoe Print",cursive','#f2efe4','#22302a',400);
 row(832,'Bitte nur mit den Augen pflücken','600 60px Georgia,serif','#3a2a1c','#d9b98a',128);
 const sign=(k,h,x,y,z,W)=>{const Hh=W*h/1024,v1=1-k/1024,v0=1-(k+h)/1024,n=new T.Vector3(0,0,1).transformDirection(b.m);for(const[a,c,u,v]of[[-1,0,0,v0],[1,0,1,v0],[1,1,1,v1],[-1,0,0,v0],[1,1,1,v1],[-1,1,0,v1]]){const p=new T.Vector3(x+a*W/2,y+c*Hh,z).applyMatrix4(b.m);sp.push(p.x,p.y,p.z);sn.push(n.x,n.y,n.z);su.push(u,v)}};
 // ---- corrugated sheet, facing +z, from x0 to x1 ----
 const D=.038;
 const sheet=(x0,x1,y0,y1,z,col)=>{if(x1-x0<.02||y1-y0<.02)return;const P=.29,q=[],K=[[0,0],[.07,0],[.13,-D],[.22,-D],[.29,0]],pts=[];const f=x=>{const m=((x%P)+P)%P;for(let i=1;i<5;i++)if(m<=K[i][0]){const a=K[i-1],c=K[i];return a[1]+(c[1]-a[1])*(m-a[0])/(c[0]-a[0])}return 0};
  pts.push(x0);for(let i=floor(x0/P);i<=ceil(x1/P);i++)for(const k of K.slice(0,4)){const x=i*P+k[0];if(x>x0+.004&&x<x1-.004)pts.push(x)}pts.push(x1);
  for(let i=1;i<pts.length;i++){const a=pts[i-1],c=pts[i],A0=z+f(a),C0=z+f(c);q.push([a,y0,A0],[c,y0,C0],[c,y1,C0],[a,y0,A0],[c,y1,C0],[a,y1,A0])}b.face(q,col,'cont')};
 const LO=.17,HI=H-.13;
 const glaze=(x0,x1,y0,y1,z,bars,fr='#24282a')=>{const c=(x0+x1)/2,l=x1-x0;b.box(c,y0,z,l,.06,.1,fr,'metal').box(c,y1-.06,z,l,.06,.1,fr,'metal');for(let i=0;i<=bars+1;i++)b.box(x0+.03+(l-.06)*i/(bars+1),y0+.06,z,.06,y1-y0-.12,.1,fr,'metal');b.face([[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],'#8fa6ad','pane')};
 // one end or side: 's' closed sheet, 'g' all glass, 'd' the original doors, [x0,x1,y0,y1] sheet with a cut window
 const wall=(hw,kind,col)=>{const e=hw-.14;if(kind==='s')sheet(-e,e,LO,HI,-.02,col);else if(kind==='g')glaze(-e,e,LO,HI,-.06,1);
  else if(kind==='d'){for(const s of[-1,1]){sheet(s>0?.015:-e,s>0?e:-.015,LO+.02,HI-.02,-.02,col);for(const u of[.32,.72]){b.tube([[s*u,LO-.06,.035],[s*u,HI+.04,.035]],.021,'#9da19f','metal',5);b.box(s*u,1.02,.05,.3,.05,.03,'#8b8f8d','metal')}for(const y of[.45,1.2,1.95])b.box(s*e*.985,y,.01,.1,.13,.05,shade(col,.7),'cont')}}
  else{const[x0,x1,y0,y1]=kind;sheet(-e,x0,LO,HI,-.02,col);sheet(x1,e,LO,HI,-.02,col);sheet(x0,x1,LO,y0,-.02,col);sheet(x0,x1,y1,HI,-.02,col);glaze(x0,x1,y0,y1,-.03,max(1,Math.round((x1-x0)/1.4)-1));for(const y of[y0-.05,y1])b.box((x0+x1)/2,y,0,x1-x0+.1,.05,.1,'#2a2d2e','metal')}};
 const container=(l,col,o)=>{const dk=shade(col,.8),hw=W/2,hl=l/2;
  for(const sx of[-1,1]){for(const sz of[-1,1]){b.box(sx*(hw-.08),0,sz*(hl-.08),.16,H,.16,dk,'cont');for(const y of[0,H-.12])b.box(sx*(hw-.085),y,sz*(hl-.085),.19,.12,.19,'#4a3a33','cont')}b.box(sx*(hw-.06),.02,0,.1,.15,l-.3,dk,'cont').box(sx*(hw-.05),H-.13,0,.08,.11,l-.3,dk,'cont')}
  for(const sz of[-1,1])b.box(0,.02,sz*(hl-.06),W-.3,.15,.1,dk,'cont').box(0,H-.14,sz*(hl-.06),W-.3,.12,.1,dk,'cont');
  b.box(0,.12,0,W-.12,.06,l-.14,'#a07b55','inside').box(0,H-.09,0,W-.12,.05,l-.14,o.roof?col:'#cfcac0',o.roof?'cont':'inside');
  if(o.front)b.at(0,0,hl,0,()=>wall(hw,o.front,col));if(o.back)b.at(0,0,-hl,PI,()=>wall(hw,o.back,col));if(o.right)b.at(hw,0,0,PI/2,()=>wall(hl,o.right,col));if(o.left)b.at(-hw,0,0,-PI/2,()=>wall(hl,o.left,col))};
 // shelves of white drawers, a bag's picture on every one
 const shelf=(x,y,z,ry,w0,nx,ny)=>b.at(x,y,z,ry,()=>{const sx=w0/nx,sy=.29;b.box(0,0,-.18,w0,ny*sy+.04,.3,'#e8e6df','inside');for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const X=-w0/2+(i+.5)*sx,Y=.05+j*sy;const a=pick(TARP),q=(l,r,lo,hi,c,zz)=>b.face([[X+l,Y+lo,zz],[X+r,Y+lo,zz],[X+r,Y+hi,zz],[X+l,Y+hi,zz]],c,'inside');q(-sx*.4,sx*.4,.02,.23,'#b9b5aa',-.02);q(-sx*.3,sx*.3,.05,.2,a,-.012);if(R()<.6)q(-sx*.3,sx*(-.1+R()*.3),.05,R()<.5?.12:.2,pick(TARP),-.006)}});
 const lamp=(y,l)=>b.box(0,y+H-.17,0,.09,.04,l,'#fff0d2','light');
 const flight=(x0,y0,x1,y1,z,wd,n,col,rail)=>{const dx=(x1-x0)/n,dy=(y1-y0)/n;for(let i=0;i<n;i++)b.box(x0+(i+.5)*dx,y0+(i+1)*dy-.04,z,abs(dx)+.02,.04,wd,col,'metal');for(const s of[-1,1]){const q=z+s*wd/2;b.tube([[x0,y0-.02,q],[x1,y1-.1,q]],.07,shade(col,.8),'metal',4);if(rail){b.tube([[x0,y0+1.05,q],[x1,y1+1.05,q]],.026,col,'metal',5);b.tube([[x0,y0+.55,q],[x1,y1+.55,q]],.014,col,'metal',4);const m=ceil(n/5);for(let i=0;i<=m;i++){const u=x0+(x1-x0)*i/m,v=y0+(y1-y0)*i/m;b.tube([[u,v-.05,q],[u,v+1.05,q]],.022,col,'metal',5)}}}};

 // ======== the tower ========
 b.at(-.05,.06,0,A,()=>{
  b.box(0,-2.5,0,5*BAY+.3,2.48,L+.3,'#8d8a83','stone');
  const colour=(j,t)=>({'0,2':'#3b6379','1,4':'#4d6a55','1,7':'#33586f','3,0':'#36566b','2,1':'#b58333','4,1':'#8e4b31','1,8':'#7d3d2b'})[j+','+t]||RUST[(j*3+t*5+(t>4?1:0))%RUST.length];
  for(let j=0;j<5;j++){const n=[4,9,2,2,2][j],x=(2-j)*BAY;for(let t=0;t<n;t++)b.at(x,t*H,0,0,()=>{
   const o={roof:t===n-1,front:'g',back:t%3===1||t===8?'g':'d'};
   if(j===1&&(t===4||t===6))o.front='d';if(j===4&&t===1)o.front='s';
   if(j===0)o.right=t===1?[-2.6,1.2,.75,2.1]:t===3?[-.4,2.5,.55,2.15]:'s';
   if(j===1&&t>3)o.right=t===5?[-1.8,1.8,.6,2.15]:t===8?[-2.7,2.7,1.15,2.2]:'s';
   if(j===1&&t>1)o.left=t===3?[-2.4,.6,.6,2.15]:t===6?[-.6,2.5,.6,2.15]:t===8?[-2.7,2.7,1.15,2.2]:'s';
   if(j===4)o.left=t===0?[-2.2,2.2,.6,2.1]:'s';
   container(L,colour(j,t),o);lamp(0,4.6);
   if(o.back==='d'&&j!==1)shelf(0,.2,-L/2+.42,0,2.1,5,7);
   if(j===1&&t>0)b.at(0,0,0,PI/2,()=>flight(t%2?-2.3:2.3,-H+.2,t%2?1.9:-1.9,.18,-.6,.85,13,'#8c9294',0));
   if(j===1&&t<4)shelf(-1,.2,.4,PI/2,3.4,8,7);
   if(j===2&&t===1)shelf(1,.2,.2,-PI/2,3.6,9,5);if(j===0&&t>0)shelf(1.02,.2,t===1?2.1:-1.9,-PI/2,t===1?1.6:2.4,t===1?4:6,7);
   if(j===3||j===4&&t===1)shelf(j===3?0:-1.05,.2,.2,PI/2,3.6,9,j===3?5:7)})}
  // counter, two bags and a door on the ground floor
  b.box(0,.18,1.2,1.7,.95,.6,'#d8d4ca','inside');for(const s of[-1,1])b.box(s*.45,1.13,1.2,.44,.32,.13,s>0?'#e0402c':'#2468ae','inside');
  b.box(0,.02,L/2+.6,2.2,.1,1.1,'#7d8183','metal').box(.62,1,L/2+.03,.035,.5,.05,'#d8dcdc','metal');
  // name: over the shop, and on both long sides at the very top
  sign(0,192,-5,H+.95,L/2+.045,2.05);b.at(BAY+W/2,0,0,PI/2,()=>sign(0,192,0,8*H+.13,.045,5.2));b.at(BAY-W/2,0,0,-PI/2,()=>sign(0,192,0,8*H+.13,.045,5.2));
  // terraces and the platform at the top
  const zi=L/2-.1,rl=(x0,x1,y,open)=>{if(open){b.railing([[x0+1.3,y,-zi],[x0,y,-zi],[x0,y,zi],[x1,y,zi]],1.1,'#6e7678',1.6,3);b.railing([[x1-1.1-(-.1),y,-zi],[x0+1.3,y,-zi]],1.1,'#6e7678',1.6,3)}else b.railing([[x0,y,-zi],[x0,y,zi],[x1,y,zi],[x1,y,-zi],[x0,y,-zi]],1.1,'#6e7678',1.3,3)};
  rl(-6.15,1.15,2*H,true);rl(3.85,6.15,4*H,false);rl(1.36,3.64,9*H,false);
  b.box(2.5,9*H+.01,0,2.2,.05,6.1,'#8a6a4a','wood');
  b.at(2.5,9*H+.06,2.3,0,()=>{b.cyl(0,0,0,.05,.05,1.15,'#4b5355','metal',8);b.at(0,1.25,0,0,()=>b.cyl(0,-.25,0,.09,.12,.5,'#c23a28','matte',10),1,PI/2)});
  for(const[x,z]of[[-5.2,2.2],[-2.9,2.4],[-.4,2.3],[-5.3,-1.2]])b.at(x,2*H,z,0,()=>{b.box(0,0,0,1.3,.45,.5,'#5d6a6c','metal');for(let i=0;i<6;i++)b.sphere(-.5+i*.2,.6+R()*.2,(R()-.5)*.2,.2+R()*.08,winter?'#59653f':pick(['#5f8a3c','#7a9c45','#4d7a3a']),'leaf',5)});
  // the steel stairs behind, up to the first terrace
  flight(-6.1,-.05,.35,2*H+.02,-L/2-.62,1,27,'#8c9294',1);b.box(.75,2*H-.04,-L/2-.5,.9,.05,1.3,'#8c9294','metal');b.tube([[.6,-.4,-L/2-1.1],[.6,2*H,-L/2-1.1]],.06,'#6e7678','metal',6);b.railing([[.4,2*H,-L/2-1.12],[1.18,2*H,-L/2-1.12],[1.18,2*H,-L/2]],1.05,'#8c9294',.8,2);
 });

 // ======== Frau Gerolds Garten ========
 const put=(x,z,ry,fn,s=1)=>{const p=G(x,z);b.at(p[0],gy(x,z),p[1],GA+ry,fn,s)};
 BOXES.forEach(([x,z,c],i)=>put(x,z,0,()=>b.at(0,.05,0,0,()=>{
  b.box(0,-.6,0,2.3,.6,5.9,'#77736a','stone');container(6.06,c,{roof:1,front:i===2?'d':'s',back:i===0?'s':'d',left:'s'});
  // open hatch to the path, with flap, counter and shelves of bottles
  b.at(W/2,0,0,PI/2,()=>{for(const s of[-1,1])sheet(s<0?-2.89:2.1,s<0?-2.1:2.89,LO,HI,-.02,c);sheet(-2.1,2.1,LO,1.02,-.02,c);b.box(0,1.02,.12,4.3,.06,.5,'#a87a4a','wood');b.at(0,2.36,0,0,()=>b.box(0,0,.6,4.2,.05,1.2,c,'cont'),1,-.16);for(const s of[-1,1])b.tube([[s*2,1.9,.02],[s*2,2.52,1.1]],.018,'#6b6f70','metal',4);
   b.box(0,.2,-2.1,4.4,2.15,.05,'#d8c7a4','inside');for(const y of[1.25,1.7])b.box(0,y,-1.98,4,.04,.22,'#8a6238','inside');for(let k=0;k<26;k++)b.cyl(-1.9+(k%13)*.31+R()*.08,k<13?1.29:1.74,-1.97,.036,.022,.27,pick(['#3f6b3a','#7a3b22','#d9c98a','#5a1f2a','#c9d6d2']),'inside',5);b.box(0,2.3,-.7,3.6,.04,.08,'#ffe2b0','light');
   for(const u of[-1.3,1.45])b.box(u,1.08,.05,.3,.24,.24,pick(['#c9cdcc','#b8432c']),'metal');
   if(i===0)b.at(-2.5,.55,.03,0,()=>sign(400,400,0,.3,.02,.85))});})));
 // timber gate with the garden's name
 put(-4.6,-3.5,PI,()=>{for(const s of[-1,1])b.box(s*2.1,-.5,0,.16,3.7,.16,'#8a6238','wood');b.box(0,2.5,0,4.5,.74,.08,'#33463a','wood').box(0,3.24,0,4.7,.1,.24,'#8a6238','wood');sign(208,160,0,2.55,.06,4.1);b.at(0,0,0,PI,()=>sign(208,160,0,2.55,.06,4.1));for(let i=0;i<9;i++)b.sphere(-2+i*.5,3.14,.16,.055,BULB[i%6],'glow',6)});
 // timber deck on the two rear containers, stairs at its far end
 put(-6.5,15.1,0,()=>{const y=H+.06;b.box(0,y,0,2.7,.1,12.7,'#9a744c','wood');b.railing([[1.28,y+.1,6.3],[1.28,y+.1,-6.3],[-1.28,y+.1,-6.3],[-1.28,y+.1,6.3]],1.05,'#4a5254',1.6,2);b.railing([[.3,y+.1,6.3],[1.28,y+.1,6.3]],1.05,'#4a5254',1,2);
  b.at(-.5,0,6.35,-PI/2,()=>flight(3.7,-.1,0,y+.1,0,1.05,15,'#7f8688',1));
  for(const z of[-4.2,0,4.2])b.at(0,y+.1,z,0,()=>{b.box(.35,.7,0,.75,.05,1.4,'#c79a5c','wood').box(.35,0,0,.08,.7,.9,'#4a5254','metal');for(const s of[-1,1])b.box(.35+s*.62,.42,0,.28,.05,1.4,'#c79a5c','wood').box(.35+s*.62,0,0,.06,.42,1,'#4a5254','metal');parasol(-.55,0,.2,z?'#e2b13a':'#c8452e')})});
 function parasol(x,y,z,c){b.cyl(x,y,z,.24,.2,.09,'#6d6a64','stone',10).cyl(x,y,z,.025,.025,2.4,'#d9d2c0','wood',6);if(winter)b.cyl(x,y+1.05,z,.11,.05,1.3,c,'matte',8);else b.cyl(x,y+2,z,1.2,.03,.42,c,'matte',8).cyl(x,y+1.86,z,1.2,1.2,.14,shade(c,.85),'matte',8,true)}
 // beer tables with benches
 TABLES.forEach(([x,z],i)=>put(x,z,0,()=>{const c=i%2?'#c98f4a':'#b97f3e';b.box(0,.74,0,2.2,.04,.6,c,'wood');for(const s of[-1,1]){b.box(0,.45,s*.62,2.2,.04,.26,c,'wood');for(const u of[-.85,.85])b.box(u,-.2,s*.62,.05,.66,.22,'#2f5b46','metal').box(u,-.2,s*.2,.05,.95,.05,'#2f5b46','metal')}
  for(let k=0;k<3;k++){const u=-.8+k*.7+R()*.2,v=(R()-.5)*.3;b.cyl(u,.78,v,.032,.038,.14,pick(['#e0a52c','#d8842a','#e9e2cf']),'matte',8).cyl(u,.92,v,.039,.039,.025,'#fbf7ea','matte',8)}b.cyl(.05,.78,.05,.05,.05,.09,'#ffbf62','glow',8);b.box(.55,.78,-.1,.28,.02,.2,'#e9e4d8').box(.55,.8,-.1,.2,.03,.06,winter?'#e8c04a':'#9a4f2c');if(i%3===1)parasol(0,0,-1.25,i>2?'#c8452e':'#e8e0cc')}));
 // bar tables: cable drums and barrels
 ROUND.forEach(([x,z],i)=>put(x,z,0,()=>{if(i%2)b.lathe(0,-.1,0,[[.26,0],[.33,.5],[.28,1.05]],'#7d5430','wood',12).torus(0,.3,0,.01,.01,'#333');else b.cyl(0,-.1,0,.42,.42,.13,'#a07648','wood',14).cyl(0,0,0,.2,.2,1,'#8a6238','wood',12);b.cyl(0,1,0,.44,.44,.07,'#b98a55','wood',16).cyl(.12,1.07,.08,.032,.04,.15,'#e0a52c','matte',8).cyl(-.15,1.07,-.1,.05,.05,.09,'#ff9a4a','glow',8);}));
 // raised beds
 const plant=(k,x,y,z)=>{const leaf=(c,r,h)=>b.sphere(x,y+h,z,r,c,'leaf',5);
  if(winter){if(k%3===0){b.cyl(x,y,z,.03,.03,.25,'#8d9a78','matte',5);leaf('#4f6a55',.15,.32)}else if(k%3===1)for(let i=0;i<3;i++)b.at(x,y,z,i*2.1,()=>b.box(0,0,.05,.02,.26,.05,'#6f8f5c','leaf'),1,.25);return}
  if(k===0){for(let i=0;i<5;i++)b.at(x,y,z,i*1.257,()=>b.box(0,0,.07,.11,.17,.02,i%2?'#8cc04e':'#76ad42','leaf'),1,.55)}
  else if(k===1){b.cyl(x,y,z,.012,.012,1.25,'#b98a55','wood',4);for(let i=0;i<4;i++)b.sphere(x+(R()-.5)*.14,y+.25+i*.26,z+(R()-.5)*.14,.13,'#4f8038','leaf',5);for(let i=0;i<3;i++)b.sphere(x+(R()-.5)*.26,y+.3+R()*.6,z+.12*(R()<.5?-1:1),.04,'#d8371f','matte',5)}
  else if(k===2){leaf('#7d94a0',.12,.1);leaf('#93a9b0',.09,.17)}
  else if(k===3){for(let i=0;i<4;i++)b.at(x,y,z,i*1.6,()=>b.box(0,0,.04,.03,.34,.02,'#4a7a3c','leaf'),1,.2);b.sphere(x,y+.38,z,.05,pick(['#8f5bb0','#e8802a','#f0c63a']),'matte',5)}
  else{b.cyl(x,y,z,.018,.015,1.6,'#5d8a3c','matte',5);for(let i=0;i<3;i++)b.at(x,y+.4+i*.35,z,i*2.2,()=>b.box(0,0,.12,.17,.02,.22,'#5a8f3e','leaf'));b.at(x,y+1.6,z,2.6+R(),()=>{for(let i=0;i<9;i++)b.at(0,0,0,0,()=>b.box(0,.09,0,.07,.13,.012,'#f2b81e','matte'),1,0,i*.698);b.at(0,0,.0,0,()=>b.cyl(0,-.015,0,.1,.1,.035,'#4a2f1a','matte',9),1,PI/2)},1,.2)}};
 BEDS.forEach(([x,z,r],i)=>put(x,z,r?PI/2:0,()=>{for(let k=0;k<3;k++){const c=pick(['#a87e50','#93693f','#b58c5c']);for(const s of[-1,1])b.box(0,-.12+k*.21,s*.5,2.3,.19,.03,c,'wood').box(s*1.14,-.12+k*.21,0,.03,.19,.97,c,'wood')}for(const s of[-1,1])for(const u of[-1,1])b.box(s*1.08,-.2,u*.44,.08,.75,.08,'#7a5634','wood');b.box(0,-.2,0,2.24,.65,.95,'#3d2d22');
  const k=i%5;for(let p=0;p<(k===4?4:k===1?6:12);p++){const n=k===4?4:k===1?6:6;plant(k===4?4:k,-.95+(p%n)*1.9/(n-1),.45,k===4?(p%2-.5)*.4:k===1?(p%2-.5)*.45:(p<6?-.24:.24))}if(i===3||i===5)b.at(.6,.05,.53,0,()=>sign(832,128,0,0,0,1.1))}));
 // rain barrel, watering can and a fire bowl by the far beds
 put(-9,33,0,()=>b.lathe(0,-.1,0,[[.27,0],[.34,.45],[.29,.95]],'#2c5a78','matte',14));
 put(-1.6,27.6,0,()=>{b.lathe(0,.25,0,[[.05,0],[.32,.08],[.45,.28],[.42,.28],[.3,.12],[.01,.06]],'#6b3b26','cont',16);for(let i=0;i<3;i++)b.at(0,-.1,0,i*2.09,()=>b.box(0,0,.25,.04,.45,.04,'#3b2a22','metal'));for(let i=0;i<4;i++)b.at(0,.36,0,i*.8,()=>b.cyl(0,0,.08,.05,.05,.3,'#4a3524','wood',6),1,1.1);b.cone(0,.4,0,.18,.4,'#ff7a1e','glow',6);for(let i=0;i<3;i++)b.at(sin(i*2.1)*1.15,-.05,cos(i*2.1)*1.15,i*2.1,()=>b.cyl(0,0,0,.2,.2,.45,'#8a6540','wood',9))});
 // strings of coloured bulbs between the containers and poles along the path
 let prev=null;for(let i=0;i<9;i++){const z=1.2+i*3.1,px=[1.0,1.0,1.1,1.4,1.7,2.1,2.4,3.4,3.6][i],q=G(px,z),e=G(-5.2,z+(i%2?1.2:-.6)),y=gy(px,z),P=[q[0],y+3.5,q[1]],E=[e[0],y+(z<21.5?2.75:3.4),e[1]];
  b.cyl(q[0],y-.4,q[1],.045,.035,3.95,'#3c4546','metal',6);if(z>=21.5)b.cyl(e[0],y-.4,e[1],.045,.035,3.9,'#3c4546','metal',6);
  const string=(a,c,n,k)=>{const at=t=>[a[0]+(c[0]-a[0])*t,a[1]+(c[1]-a[1])*t-1.7*t*(1-t),a[2]+(c[2]-a[2])*t],ps=[];for(let s=0;s<=6;s++)ps.push(at(s/6));b.tube(ps,.008,'#1c1f20','matte',3);for(let s=1;s<n;s++){const p=at(s/n);b.cyl(p[0],p[1]-.05,p[2],.018,.018,.05,'#1c1f20','matte',4).sphere(p[0],p[1]-.1,p[2],.058,BULB[(s+k)%6],'glow',6)}};
  string(P,E,11,i);if(prev)string(prev,E,12,i+3);prev=P}
 // ---- materials of its own: weathered container steel, and rooms that are lit after dark ----
 const keys=Object.keys(b.p),g=b.build(),v=o=>new T.MeshStandardMaterial({vertexColors:true,...o});
 const steel=kit.patch(v({roughness:.72,metalness:.12}),{color:`{float t=fract((wp.y+1.1)/2.59),s=n3(wp*vec3(6.,.45,6.)),q=n3(wp*vec3(1.3,1.7,1.3)),f=clamp(1.-length(wp-cameraPosition)/70.,0.,1.);diffuseColor.rgb*=.86+.24*q;
  float r=smoothstep(.55,.82,s*.62+q*.3+.22*pow(abs(t-.5)*2.,3.));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.055,.022)*(.75+.6*mix(.5,n3(wp*21.),f)),r*.75);}`});
 const room=kit.patch(v({roughness:.8}),{emit:'totalEmissiveRadiance+=vColor.rgb*vec3(1.,.86,.66)*(.13+.5*uNight);'});
 keys.forEach((k,i)=>{const m=g.children[i];if(k==='cont')m.material=steel;if(k==='inside'){m.material=room;m.castShadow=false}});
 const sg=new T.BufferGeometry();sg.setAttribute('position',new T.Float32BufferAttribute(sp,3));sg.setAttribute('normal',new T.Float32BufferAttribute(sn,3));sg.setAttribute('uv',new T.Float32BufferAttribute(su,2));
 const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;const sm=new T.MeshStandardMaterial({map:tx,alphaTest:.35,roughness:.65,emissive:'#ffffff',emissiveMap:tx,emissiveIntensity:0});const s=new T.Mesh(sg,sm);s.receiveShadow=true;s.onBeforeRender=()=>{sm.emissiveIntensity=kit.U.night.value*.4};g.add(s);
 let n=0;g.traverse(o=>{if(o.isMesh)n+=o.geometry.attributes.position.count/3});g.userData.triangles=n;globalThis.__freitag=n+' triangles, '+g.children.length+' meshes';
 return g}};
