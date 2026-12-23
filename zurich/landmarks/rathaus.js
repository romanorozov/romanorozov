// Rathaus (1694-1698) standing in the Limmat, the Rathausbrücke ("Gmüesbrugg") beside it and the portico of the Rathauswache.
// All heights in here are metres above the lake; build() takes off the ground height of the anchor.
const PI=Math.PI,X0=386,Z0=173;
const SAND='#b9b5a2',SAND2='#c9c5b2',DARK='#a29e8c',MARB='#24262b',GOLD='#e0ad3c',ROOF='#5e3f34',BLUE='#1f63ae',WHITE='#f4f3ee',GRAN='#a5a39c';
const FR={frame:SAND2,sill:SAND2,glass:'#2c3a42',bars:1};
const ball=(b,x,y,z,s,col,mat,seg=8,ry=0,rx=0)=>b.at(x,y,z,ry,()=>b.sphere(0,0,0,1,col,mat,seg),s,rx);

/** a hero in the pediment: shoulders in armour, head, and helmet, beard or laurel by turns */
function bust(b,x,y,z,r){const k=Math.floor(r()*4),t=(r()-.5)*.7;b.at(x,y,z,t,()=>{
 b.lathe(0,0,0,[[.13,0],[.1,.08],[.2,.17],[.27,.3],[.25,.38],[.09,.45],[.075,.54]],SAND2,'stone',9);
 ball(b,0,.65,.02,[.115,.15,.13],SAND2,'stone');b.box(0,.62,.13,.035,.07,.05,SAND2,'stone');
 if(k===0){b.dome(0,.68,0,.15,DARK,'stone',9).box(0,.79,-.02,.035,.12,.24,DARK,'stone')}
 else if(k===1)ball(b,0,.53,.09,[.09,.13,.07],DARK,'stone',7);
 else if(k===2)b.at(0,.72,0,0,()=>b.torus(0,0,0,.115,.028,DARK,'stone',10),1,PI/2);
 else ball(b,0,.68,-.05,[.17,.17,.13],DARK,'stone')})}

/** window gable over width w: seg = arched, otherwise pointed */
function pediment(b,x,y,w,h,seg){const o=k=>{const W=w/2-k,H=h-k*1.4,p=[[-W,k*.7],[W,k*.7]];if(seg)for(let i=1;i<8;i++){const a=i/8*PI;p.push([Math.cos(a)*W,k*.7+.05+Math.sin(a)*(H-k*.7-.05)])}else p.push([0,H]);return p};
 b.at(x,y,0,0,()=>b.slab(o(0),.34,.34,SAND2,'stone',[o(.13).reverse()]).slab(o(.12),.1,.1,DARK,'stone').box(0,-.13,.15,w+.14,.13,.34,SAND2,'stone'))}

/** one front with n window axes, wall at z=0, foot at y0 */
function front(b,n,L,y0,r,portal){const s=(L-1.1)/n,F=[[3.75,7.6],[8.05,12.1],[12.5,15.95]];
 b.box(0,y0-1.5,.1,L+.2,3.5-y0+1.5,.24,DARK,'stone').box(0,3.5,.14,L+.28,.16,.34,SAND2,'stone');
 for(const[y,h,d]of[[7.6,.22,.3],[7.82,.2,.42],[12.1,.2,.3],[12.3,.18,.4],[15.95,.3,.26],[16.25,.22,.42],[16.47,.28,.66]])b.box(0,y,d/2,L+d*2,h,d,d>.38?SAND2:SAND,'stone');
 for(let i=0;i<n*2;i++)b.box(-L/2+(i+.5)*L/n/2,16.27,.5,.17,.2,.24,SAND2,'stone');
 // strongly jointed pilasters, one order above the other
 for(let i=0;i<=n;i++){const x=(i-n/2)*s;F.forEach(([a,c],f)=>{const k=Math.round((c-a-.55)/.46),h=(c-a-.55)/k;for(let j=0;j<k;j++)b.box(x,a-.1+j*h,.09,j&1?.66:.74,h-.05,j&1?.17:.21,SAND2,'stone');b.box(x,c-.62,.1,.8,.12,.26,SAND,'stone').box(x,c-.48,.12,.7,.3,.22,SAND2,'stone').box(x,c-.18,.14,.92,.18,.36,SAND2,'stone');if(f)for(const e of[-1,1])ball(b,x+e*.36,c-.3,.24,[.12,.12,.08],SAND2,'stone',6)})}
 for(let i=0;i<n;i++){const x=(i-(n-1)/2)*s,odd=i&1;
  if(!(portal&&i===(n-1)/2)){b.window(x,4.25,0,1.5,2.1,FR);
   for(let k=-2;k<=2;k++)b.box(x+k*.27,4.25,.14,.028,2.1,.028,'#2b2d2e','metal');for(const y of[4.8,5.8])b.box(x,y,.15,1.5,.03,.03,'#2b2d2e','metal');
   pediment(b,x,6.62,2.2,.92,odd);bust(b,x,6.68,.3,r)}
  b.window(x,8.8,0,1.5,2.25,FR);pediment(b,x,11.25,2.1,.72,!odd);
  for(const e of[-1,1])b.box(x+e*.93,8.75,.07,.2,2.35,.14,SAND2,'stone').box(x+e*.93,13.05,.07,.2,2,.14,SAND2,'stone');
  b.window(x,13.1,0,1.5,1.95,FR).box(x,15.22,.14,2.1,.14,.32,SAND2,'stone').box(x,15.36,.1,1.3,.3,.18,SAND2,'stone');
  ball(b,x,15.5,.2,[.3,.13,.09],DARK,'stone',7)}}

function shield(b,x,y,z,w){const h=w*1.2,q=(k)=>[[-k,h],[-k,h*.38],[-k*.72,h*.13],[0,0],[k*.72,h*.13],[k,h*.38],[k,h]];b.at(x,y,z,0,()=>b.slab(q(w/2+.06).map(p=>[p[0],p[1]*1.06-.05]),0,.12,GOLD,'gold').slab(q(w/2),.03,.02,WHITE,'paint').slab([[-w/2,h],[-w/2,h*.38],[-w*.36,h*.13],[0,0],[w*.36,h*.13]],.055,.02,BLUE,'paint'))}

/** gilded lion standing upright at the arms; s = side it stands on */
function lion(b,s){const g=(x,y,z,q,seg=9)=>ball(b,x*s,y,z,q,GOLD,'gold',seg);const t=(p,r)=>b.tube(p.map(v=>[v[0]*s,v[1],v[2]]),r,GOLD,'gold',7,true);
 g(.12,.32,0,[.22,.24,.2]);b.at(.0,.62,0,0,()=>b.at(0,0,0,0,()=>b.sphere(0,0,0,1,GOLD,'gold',10),[.19,.4,.2],0,s*.25));
 g(-.09,1.0,.02,[.25,.27,.22]);g(-.15,1.06,.13,[.15,.16,.15]);g(-.2,1.0,.25,[.09,.075,.09]);for(const e of[0,.17])g(-.22+e,1.23,.08,[.045,.06,.03],6);
 t([[-.05,.85,.14],[-.3,.88,.2],[-.5,.98,.14]],.06);t([[-.02,.72,.12],[-.28,.62,.2],[-.48,.62,.14]],.06);t([[.12,.3,.12],[-.02,.12,.2],[-.24,.05,.2]],.085);t([[.2,.3,-.05],[.22,.1,0],[.05,.05,.1]],.085);
 t([[.28,.2,-.1],[.55,.3,-.1],[.55,.7,-.08],[.42,.95,-.05],[.52,1.12,-.05]],.035);g(.53,1.15,-.05,[.07,.1,.07],6)}

function portal(b){const y=2.72;
 b.box(0,y-.6,1.0,5.4,.72,2.0,GRAN,'stone').box(0,y+.12,.75,4.9,.16,1.5,GRAN,'stone');
 b.box(0,3.0,.2,4.5,3.75,.42,MARB,'paint');
 // door leaves with coffers
 b.box(0,3.0,.43,1.9,3.1,.06,'#4a3322','wood');for(const s of[-1,1]){for(let j=0;j<3;j++)b.box(s*.47,3.18+j*.98,.47,.68,.8,.06,'#5d4129','wood').box(s*.47,3.32+j*.98,.505,.4,.52,.05,'#4a3322','wood');ball(b,s*.12,4.5,.54,[.05,.05,.05],GOLD,'gold');b.box(s*1.05,3.0,.46,.2,3.2,.16,'#33363d','paint')}
 b.box(0,6.1,.46,2.3,.22,.18,'#33363d','paint');
 for(const s of[-1,1])for(const x of[1.45,2.0]){b.box(s*x,3.0,.75,.5,.62,.5,MARB,'paint').lathe(s*x,3.62,.75,[[.25,0],[.25,.07],[.2,.12],[.2,.9],[.165,2.45]],MARB,'paint',14).lathe(s*x,6.05,.75,[[.17,0],[.24,.1],[.26,.18]],GOLD,'gold',14).cyl(s*x,3.62,.75,.262,.262,.06,GOLD,'gold',14)}
 b.box(0,6.23,.55,4.7,.2,1.0,MARB,'paint').box(0,6.43,.5,4.5,.42,.9,MARB,'paint').box(0,6.85,.6,5.0,.16,1.2,MARB,'paint').box(0,6.83,.62,5.04,.03,1.2,GOLD,'gold');
 b.text('DEO ET PATRIÆ SAC.',0,6.64,.97,{size:.2,color:'#ecc05a',font:'Georgia,serif',weight:600});
 // broken gable, the arms of Zurich and two gilded lions
 for(const s of[-1,1]){const q=[[s*2.45,7.0],[s*1.35,7.62],[s*1.35,7.44],[s*2.1,7.0]];b.slab(s>0?q:q.reverse(),1.05,.9,MARB,'paint');b.at(s*.86,7.0,.75,0,()=>lion(b,s));b.at(s*2.75,4.9,.45,0,()=>b.tube([[0,.5,-.4],[0,.62,0],[0,.45,.1]],.02,'#22252a','metal',5).cyl(0,-.1,.1,.09,.14,.42,'#ffd08a','glow',6).cone(0,.32,.1,.2,.18,'#22252a','metal',6).cyl(0,-.15,.1,.05,.11,.06,'#22252a','metal',6))}
 shield(b,0,7.12,.8,.72);b.lathe(0,8.0,.78,[[.3,0],[.33,.08],[.27,.12],[.38,.3]],GOLD,'gold',12);
 for(let i=0;i<7;i++)b.sphere(Math.sin(i/7*2*PI)*.37,8.33,.78+Math.cos(i/7*2*PI)*.37,.05,GOLD,'gold',6)}

/** Zurich flag on a leaning pole */
function flag(b,x,y,z){b.at(x,y,z,0,()=>{b.tube([[0,0,0],[0,1.9,2.3]],.04,WHITE,'paint',6).sphere(0,1.95,2.36,.08,GOLD,'gold',7);
 const n=6,P=(u,v)=>{const t=.35+.6*u;return[Math.sin(u*7+v*2.5)*.1*v,1.9*t-v*1.7,2.3*t+Math.sin(v*5)*.05]};
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){const a=P(i/n,j/n),c=P((i+1)/n,j/n),d=P((i+1)/n,(j+1)/n),e=P(i/n,(j+1)/n),up=[[a,c,d],[a,d,e]],col=i>j?[WHITE,WHITE]:i<j?[BLUE,BLUE]:[WHITE,BLUE];up.forEach((t,k)=>b.face(t,col[k]).face([t[0],t[2],t[1]],col[k]))}})}

function rathaus(b,kit){const r=kit.rng('rathaus'),W=39.1,D=18.0;
 b.at(-.22,0,-.88,1.752,()=>{                                    // local +z = Limmatquai, +x = the bridge
  b.box(0,-2.5,0,W,19.4,D,SAND,'stone');
  b.at(0,0,D/2,0,()=>{front(b,11,W,2.7,r,true);portal(b);flag(b,-5.3,8.0,.4);flag(b,5.3,8.0,.4);b.box(0,1.2,1.0,W,1.44,1.9,GRAN,'stone')});
  b.at(0,0,-D/2,PI,()=>{front(b,11,W,.4,r);
   // the vaults it stands on
   for(let i=-2;i<=2;i++){const a=[[1.5,-1],[1.5,.7]];for(let k=1;k<=10;k++)a.push([Math.cos(k/10*PI)*1.5,.7+Math.sin(k/10*PI)*1.25]);a.push([-1.5,-1]);b.at(i*7.6,0,0,0,()=>b.slab(a,.26,.06,'#15191a','matte').slab(a.map(p=>[p[0]*1.22,p[1]>.7?.7+(p[1]-.7)*1.26:p[1]]),.36,.14,SAND2,'stone',[a.slice().reverse()]))}
   b.box(0,-2.5,.35,W+.7,2.3,.9,DARK,'stone')});
  b.at(W/2,0,0,PI/2,()=>front(b,5,D,2.8,r));
  b.at(-W/2,0,0,-PI/2,()=>{front(b,5,D,.4,r);b.box(0,-2.5,.35,D+.7,2.3,.9,DARK,'stone')});
  // hipped roof with two rows of dormers
  b.box(0,16.75,0,W+1.5,.12,D+1.5,'#6d7a72','copper').hip(0,16.87,0,W,6.85,D,ROOF,'tile',.7,21.2);
  b.tube([[-10.6,23.7,0],[10.6,23.7,0]],.14,'#6b4234','matte',7);
  for(const s of[-1,1]){b.lathe(s*10.6,23.6,0,[[.2,0],[.12,.2],[.1,.5],[.26,.72],[.26,.86],[.06,1.05],[.03,1.9]],GOLD,'gold',10)
   .tube([[s*10.6,23.72,0],[s*20.2,16.95,9.6]],.11,'#6b4234','matte',6).tube([[s*10.6,23.72,0],[s*20.2,16.95,-9.6]],.11,'#6b4234','matte',6)}
  const dorm=(x,y,z,k=1)=>b.at(x,y,z,0,()=>{b.box(0,-.25,-1.1,1.15,1.35,2.2,'#8a6a55','wood').window(0,.1,0,.7,.75,{...FR,frame:WHITE,sill:null}).at(0,1.1,-1.05,PI/2,()=>b.gable(0,0,0,2.4,.55,1.25,ROOF,'tile',.14,'#8a6a55'))},k);
  for(const s of[0,PI])b.at(0,0,0,s,()=>{for(let i=-2;i<=2;i++)dorm(i*6.1,18.05,7.65,1.25);for(let i=-1.5;i<=1.5;i++)dorm(i*5.4,20.4,4.55,.72)});
  for(const s of[1,-1])b.at(0,0,0,s*PI/2,()=>{for(const i of[-1,1])dorm(i*3,18.05,18.2,1.25);dorm(0,20.4,15.1,.72)});
  for(const[x,z]of[[-7,-2.2],[-2,2],[3,-2.1],[8,2]])b.box(x,20.4,z,1,3.6,.8,'#9a8f80','stone').box(x,24,z,1.2,.16,1,DARK,'stone').box(x,24.16,z,.7,.3,.5,'#7a4c3a')})}

/** Doric porch of the Rathauswache, looking onto the bridge */
function wache(b){const S='#cfcabb',S2='#dcd7c9';b.at(380.25-X0,0,137.4-Z0,0,()=>{
 b.box(0,2.2,1.1,13.2,1.35,2.5,GRAN,'stone');for(let i=0;i<3;i++)b.box(0,2.0,2.35+.17+i*.34,13.2+.6*(i+1),1.38-i*.17-.0,.36,GRAN,'stone');
 b.box(0,3.5,.04,12.5,5.6,.1,S,'stone').arcade(0,3.55,.35,3,3.7,4.7,.28,S2,'stone',.3);
 for(let i=-1;i<=1;i++)b.box(i*3.7,3.55,.1,2.7,4.5,.06,'#2a3234','glass').box(i*3.7,3.55,.17,.08,3.9,.08,'#3c4a44','metal').box(i*3.7,6.1,.17,2.6,.1,.08,'#3c4a44','metal');
 for(const x of[-5.4,-1.8,1.8,5.4])b.lathe(x,3.55,1.65,[[.52,0],[.5,1.6],[.42,4.95],[.45,5.0],[.6,5.2]],S2,'stone',20).box(x,8.75,1.65,1.28,.22,1.28,S2,'stone');
 b.box(0,8.97,1.12,12.6,.55,2.2,S2,'stone').box(0,9.52,1.1,12.4,.6,2.16,S,'stone').box(0,9.5,1.16,12.7,.08,2.26,S2,'stone').box(0,10.12,1.24,13.4,.2,2.5,S2,'stone');
 for(let i=0;i<13;i++)b.box((i-6)*.98,9.58,2.18,.44,.54,.1,S2,'stone');
 b.slab([[-6.4,10.32],[6.4,10.32],[0,12.4]],2.1,2.2,S,'stone');for(const s of[-1,1])b.face(s>0?[[6.8,10.3,2.55],[0,12.55,2.55],[0,12.8,2.55],[6.8,10.55,2.55]]:[[-6.8,10.55,2.55],[0,12.8,2.55],[0,12.55,2.55],[-6.8,10.3,2.55]],S2,'stone').face(s>0?[[6.8,10.55,2.55],[0,12.8,2.55],[0,12.8,-.4],[6.8,10.55,-.4]]:[[0,12.8,2.55],[-6.8,10.55,2.55],[-6.8,10.55,-.4],[0,12.8,-.4]],ROOF,'tile').face(s>0?[[6.8,10.3,2.55],[6.8,10.3,2.08],[0,12.55,2.08],[0,12.55,2.55]]:[[-6.8,10.3,2.08],[-6.8,10.3,2.55],[0,12.55,2.55],[0,12.55,2.08]],S,'stone');
 b.at(6.05,6.2,.45,0,()=>b.box(0,-.3,.35,.06,.6,.7,BLUE,'paint').at(.04,0,.35,PI/2,()=>b.text('POLIZEI',0,0,0,{size:.13,glow:.6})).at(-.04,0,.35,-PI/2,()=>b.text('POLIZEI',0,0,0,{size:.13,glow:.6})))})}

/** stall with a striped awning and crates of vegetables; front to +z */
function stall(b,r,col){for(const s of[-1,1]){b.cyl(s*1.7,-.1,-.9,.03,.03,2.75,'#59615c','metal',6).cyl(s*1.7,-.1,.95,.03,.03,2.35,'#59615c','metal',6)}
 const n=12,w=3.8/n;for(let i=0;i<n;i++){const x=-1.9+i*w,c=i&1?WHITE:col,q=[[x,2.2,1.35],[x+w,2.2,1.35],[x+w,2.7,-1.05],[x,2.7,-1.05]];b.face(q,c).face([q[1],q[0],q[3],q[2]].map(p=>[p[0],p[1]-.015,p[2]]),c).box(x+w/2,1.98,1.36,w,.22,.015,c)}
 b.box(0,.72,.15,3.4,.06,1.3,'#8b6b45','wood').box(0,.05,.72,3.4,.68,.03,'#35543f','matte');for(const s of[-1,1])b.box(s*1.5,-.1,.1,.08,.85,1,'#6e5437','wood');
 const V=['#d9542b','#4f8b37','#8ab441','#c8283a','#e8b53a','#6b3a63','#e7dfc8','#ef8a2e'];
 for(let j=0;j<2;j++)for(let i=0;i<6;i++)b.at(-1.4+i*.56,.79+j*.16,.5-j*.6,0,()=>{b.box(0,0,0,.52,.13,.54,'#b08a58','wood');const c=V[Math.floor(r()*V.length)];for(let k=0;k<7;k++)b.sphere((k%3-1)*.15+(r()-.5)*.05,.15,(Math.floor(k/3)-1)*.16+(r()-.5)*.05,.085+r()*.02,c,'matte',6)},1,.16);
 b.box(-1.95,-.05,.5,.4,.3,.55,'#b08a58','wood').box(-1.95,.27,.5,.4,.3,.55,'#a17c4c','wood').tube([[0,2.4,.2],[0,2.1,.2]],.01,'#222','metal',4).sphere(0,2.03,.2,.08,'#ffd9a0','glow',7)}

function lamp(b){b.lathe(0,-.2,0,[[.16,0],[.16,.5],[.07,.62],[.055,4]],'#3b4446','metal',10).tube([[-.55,3.75,0],[.55,3.75,0]],.03,'#3b4446','metal',6);for(const s of[-1,1])b.cyl(s*.55,3.75,0,.05,.09,.12,'#3b4446','metal',8).sphere(s*.55,4.03,0,.2,'#fff0d2','glow',10)}

/** stone rim, side wall and railing of the bridge along world points; the river lies to the left of the line's direction */
function rim(b,G,P,bottom,o={}){const Q=[];for(let i=1;i<P.length;i++){const a=P[i-1],c=P[i],l=Math.hypot(c[0]-a[0],c[1]-a[1]),n=Math.max(1,Math.round(l/2.5));for(let k=i>1?1:0;k<=n;k++)Q.push([a[0]+(c[0]-a[0])*k/n,a[1]+(c[1]-a[1])*k/n,k===n&&i<P.length-1?i:0,(c[0]-a[0])/l,(c[1]-a[1])/l])}
 const S=Q.map(q=>{let nx=q[4],nz=-q[3];if(q[2]){const a=P[q[2]],c=P[q[2]+1],l=Math.hypot(c[0]-a[0],c[1]-a[1]),mx=(c[1]-a[1])/l,mz=-(c[0]-a[0])/l,d=1+nx*mx+nz*mz;nx=(nx+mx)/d;nz=(nz+mz)/d}
  const y=G(q[0]-nx*2),at=(d,h)=>[q[0]+nx*d-X0,h,q[1]+nz*d-Z0];return{y:y+.07,at}});
 const sm=S.map((s,i)=>Math.max(s.y,((S[i-1]||s).y+s.y+(S[i+1]||s).y)/3));
 const E=2.2;for(let i=1;i<S.length;i++){const a=S[i-1],c=S[i],u=sm[i-1],v=sm[i],f=(d0,h0,d1,h1,col)=>b.face([a.at(d0,u+h0),c.at(d0,v+h0),c.at(d1,v+h1),a.at(d1,u+h1)].reverse(),col,'stone');
  f(E,.05,E-.5,.05,'#b9b6ad');f(E-.5,.05,E-.5,0,'#9a978f');f(E-.5,0,-2.6,0,'#8d8a83');f(-2.6,0,-2.6,-1.2,'#8d8a83');f(E,-.55,E,.05,'#aaa79e');f(E-.5,-.55,E,-.55,'#6d6c68');
  b.face([a.at(E-.5,bottom),c.at(E-.5,bottom),c.at(E-.5,v-.5),a.at(E-.5,u-.5)],'#8f8d86','stone');
  if(i%3===1)b.at(...a.at(E-.35,bottom),Math.atan2(a.at(1,0)[0]-a.at(0,0)[0],a.at(1,0)[2]-a.at(0,0)[2]),()=>b.box(0,0,0,.7,u-.5-bottom,.7,'#9b988f','stone'));
  }
 const rail=S.map((s,i)=>s.at(E-.2,sm[i]));b.railing(rail,1.05,'#4a5357',1.25,4);
 for(const i of o.lamps||[])if(S[i])b.at(...S[i].at(E-.75,sm[i]),0,()=>lamp(b))}

export default{id:'rathaus',name:'Rathaus',x:X0,z:Z0,radius:900,hide:[{id:'40629ED1'}],clear:[{x:380.2,z:139.8,r:3}],
build(ctx,kit){const b=new kit.Builder(),r=kit.rng('gmuesbrugg'),w=ctx.world,G=x=>2.5+(Math.max(326,x)-326)*.0096;   // the square rises evenly towards the town hall (survey)
 b.at(0,-w.terrain(X0,Z0),0,0,()=>{rathaus(b,kit);wache(b);
  rim(b,G,[[371,120.1],[323.4,123.1]],-.5,{lamps:[2,7,12,17]});
  rim(b,G,[[342.7,177.1],[342.2,169.8],[364.8,168.4],[364.3,161.1],[374.2,160.3]],-1.2,{lamps:[4,9]});
  const put=(x,z,ry,col)=>b.at(x-X0,G(x,z),z-Z0,ry,()=>stall(b,r,col));
  put(347.6,166.2,PI+.06,'#2f7a4a');put(353,165.9,PI+.06,'#b8322f');put(358.4,165.6,PI+.06,'#d99a2b');put(361,128.6,.06,'#2d5f95');put(366.6,128.2,.06,'#2f7a4a')});
 return b}};
