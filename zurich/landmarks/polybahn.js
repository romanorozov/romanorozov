// Polybahn (1889): funicular from Central over the Seilergraben and the Hirschengraben up to the Polyterrasse. Metre gauge, two cars, one passing loop.
// Plan and heights follow the survey. The module stands at y 0, so every height in here is metres above the lake.
const PI=Math.PI,X0=569,Z0=-407,K=.25; // K = slope built into the cars
const RED='#c4161c',RED2='#8e0f14',CREAM='#efe6d2',ROOF='#d5d3ca',IRON='#4d5a55',IRON2='#3b4643',DARK='#23282a',STEEL='#a9adae',STONE='#cfc7b4',STONE2='#ddd6c5',SIENNA='#8c4b35',SIENNA2='#733a28',BOARD='#e7dcc4',BALLAST='#7b746b',WOOD='#6b4f38';
const REST=20,RIDE=100;
// [x, z, height of the rails]
const LINE=[[486,-385.6,5.6],[499,-386,6.1],[511.7,-386.4,7.7],[528,-386.95,11.8],[543.8,-387.5,15.9],[554,-387.9,18.7],[566,-388.8,22],[577,-390.7,24.4],[587.3,-393.1,26.8],[597,-396.3,29],[612,-403.8,32.7],[623,-409,35.5],[634,-414.2,38.1],[645,-419.3,40.75],[652.5,-422.8,42],[662,-427.3,43.6]];
const mix=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
// table of points every half metre along the line
const TAB=(()=>{const P=[],n=LINE.length,cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
 for(let i=0;i<n-1;i++)for(let k=0;k<40;k++){const q=j=>LINE[clamp(i+j,0,n-1)];P.push([0,1,2].map(e=>cr(q(-1)[e],q(0)[e],q(1)[e],q(2)[e],k/40)))}
 const T=[];let s=0,u=0;for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],d=Math.hypot(b[0]-a[0],b[1]-a[1]);while(u<=s+d){const t=(u-s)/d;T.push([mix(a[0],b[0],t),mix(a[2],b[2],t),mix(a[1],b[1],t)]);u+=.5}s+=d}return T})();
const LEN=(TAB.length-1)/2;
/** point of the middle line at s metres: x,y,z, right-hand vector */
const at=s=>{const q=clamp(s*2,0,TAB.length-1.001),i=Math.floor(q),t=q-i,a=TAB[i],b=TAB[i+1],dx=b[0]-a[0],dz=b[2]-a[2],l=Math.hypot(dx,dz);return{x:mix(a[0],b[0],t),y:mix(a[1],b[1],t),z:mix(a[2],b[2],t),rx:-dz/l,rz:dx/l}};
const sOf=x=>{let i=TAB.findIndex(p=>p[0]>=x);return i<0?LEN:i/2};
const L0=sOf(546),L1=sOf(561),L2=sOf(598),L3=sOf(613);
const off=s=>1.34*ss(L0,L1,s)*(1-ss(L2,L3,s)); // half the distance between the two tracks
const S_LOW=sOf(495),S_TOP=sOf(652.6),S_HOUSE=sOf(512.1),S_ABUT=sOf(561.5);
/** position on one of the two tracks (side -1 or 1), relative to the module */
const pos=(s,side=0,o=0,dy=0)=>{const p=at(s),w=o+side*off(s);return[p.x+p.rx*w-X0,p.y+dy,p.z+p.rz*w-Z0]};

/** draw a cross-section along the line; prof(s) = [[sideways, height]...] from left over the top to the right */
function sweep(b,s0,s1,step,side,prof,col,mat){const n=Math.max(1,Math.ceil((s1-s0)/step)),T=[];let A;for(let i=0;i<=n;i++){const s=mix(s0,s1,i/n),B=prof(s).map(([o,h])=>pos(s,side,o,h));if(A)for(let k=0;k<B.length-1;k++)T.push(A[k],A[k+1],B[k+1],A[k],B[k+1],B[k]);A=B}b.face(T,col,mat)}
const bar=(o,y,w,h)=>()=>[[o-w/2,y-h],[o-w/2,y],[o+w/2,y],[o+w/2,y-h],[o-w/2,y-h]];
/** run fn with x along the track, z to the right of it */
const on=(b,s,fn,side=0)=>{const p=pos(s,side),q=pos(s+.5,side),r=pos(s-.5,side);b.at(p[0],p[1],p[2],Math.atan2(-(q[2]-r[2]),q[0]-r[0]),()=>fn(b))};

function track(b,W){
 const half=s=>1.5+off(s);
 // bed of ballast between low stone kerbs, on the slope
 sweep(b,S_ABUT,LEN-9,2,0,s=>{const w=half(s)-.2;return[[-w,-.2],[w,-.2]]},BALLAST,'stone');
 for(const k of[-1,1])sweep(b,S_ABUT,LEN-9,2,0,s=>{const o=k*(half(s)-.05);return[[o-.17,-2.6],[o-.17,-.06],[o+.17,-.06],[o+.17,-2.6]]},STONE,'stone');
 for(const side of[-1,1]){const one=side<0?[[S_HOUSE-1,LEN-9]]:[[L0,L3]];for(const[a,c]of one){
  for(const r of[-.5,.5]){sweep(b,a,c,1.5,side,bar(r,0,.07,.05),'#c3c6c6','metal');sweep(b,a,c,1.5,side,bar(r,-.05,.035,.09),'#5d4a3e','metal')}
  sweep(b,a,c,2,side,()=>[[-.02,-.07],[0,-.04],[.02,-.07]],'#6d7071','metal');
  for(let s=a+.4;s<c;s+=.8)on(b,s,()=>b.at(0,-.27,0,0,()=>b.box(0,0,0,.22,.14,1.75,WOOD,'wood'),1,0,Math.atan(.25)),side);
  for(let s=a+3;s<c;s+=6)on(b,s,()=>b.at(0,-.13,-.16,0,()=>b.cyl(0,0,0,.11,.11,.32,DARK,'metal',10),1,PI/2),side)}}
 // light fence along the slope
 for(const k of[-1,1]){const o=s=>k*(half(s)+.35),e=sOf(642);for(const y of[.45,.95])sweep(b,S_ABUT,e,3,0,s=>bar(o(s),y,.035,.035)(),IRON,'metal');for(let s=S_ABUT;s<=e;s+=2.4)on(b,s,()=>b.box(0,-1.2,o(s),.05,2.2,.05,IRON,'metal'))}}

function bridge(b,W){const a=S_HOUSE,e=S_ABUT,hw=s=>1.5+off(s);
 // deck of iron plates and two riveted plate girders
 sweep(b,a,e,1.5,0,s=>[[-hw(s),-.28],[hw(s),-.28]],'#565d5a','metal');sweep(b,a,e,1.5,0,s=>[[hw(s),-.36],[-hw(s),-.36]],IRON2,'metal');
 for(const k of[-1,1]){
  sweep(b,a,e,1.5,0,s=>bar(k*hw(s),.1,.05,1.15)(),IRON,'paint');
  for(const y of[.16,-1.03])sweep(b,a,e,1.5,0,s=>bar(k*hw(s),y,.36,.06)(),IRON2,'paint');
  for(let s=a+.6;s<e;s+=1.25)on(b,s,()=>{b.box(0,-1.03,k*(hw(s)+.08),.07,1.12,.12,IRON2,'paint');for(let i=0;i<4;i++)b.box(.18,-.88+i*.27,k*(hw(s)+.035),.05,.05,.03,IRON2,'paint')});
  // walkway railing on top of the girder
  for(const y of[.55,.85,1.18])sweep(b,a,e,2,0,s=>bar(k*hw(s),y,y>1?.06:.03,y>1?.05:.03)(),IRON2,'paint');
  for(let s=a+.6;s<e;s+=2.5)on(b,s,()=>b.box(0,.1,k*hw(s),.06,1.05,.06,IRON2,'paint'))}
 // cross beams and wind bracing underneath
 const cr=[];for(let s=a+1.2;s<e;s+=2.5)cr.push(s);cr.forEach((s,i)=>{on(b,s,()=>b.box(0,-.86,0,.14,.5,hw(s)*2,IRON2,'paint'));if(i){const p=cr[i-1],f=i&1?1:-1;b.tube([pos(p,0,-f*hw(p),-.95),pos(s,0,f*hw(s),-.95)],.045,IRON2,'paint',5)}});
 // iron trestles: beside the Seilergraben, and on both sides of the Hirschengraben
 for(const x of[520.6,537.2,549.4]){const s=sOf(x),p=at(s),h=hw(s);on(b,s,()=>{const top=-1.08,g=[-1,1].map(k=>W.terrain(p.x+p.rx*k*(h+.35),p.z+p.rz*k*(h+.35))-p.y),lo=Math.min(...g);
   b.box(0,top-.22,0,.5,.24,h*2+.5,IRON2,'paint');
   [-1,1].forEach((k,i)=>{const z=k*(h+.35);b.box(0,g[i]-1.5,z,1,1.9,.95,STONE,'stone').box(0,g[i]+.4,z,1.14,.14,1.08,STONE2,'stone');for(const d of[-.17,.17])b.tube([[d,g[i]+.5,z],[d,top-.2,k*(h-.1)]],.075,IRON,'paint',6);for(let y=g[i]+.9;y<top-.4;y+=.7){const t=(y-g[i]-.5)/(top-.2-g[i]-.5);b.box(0,y,mix(z,k*(h-.1),t),.36,.07,.05,IRON2,'paint')}});
   const n=Math.max(1,Math.round((top-lo)/3.2)),y0=Math.max(...g)+.7;for(let i=0;i<n;i++){const u=mix(y0,top-.3,i/n),v=mix(y0,top-.3,(i+1)/n);b.tube([[0,u,-h-.15],[0,v,h+.1]],.035,IRON2,'paint',5).tube([[0,u,h+.15],[0,v,-h-.1]],.035,IRON2,'paint',5);b.box(0,v-.05,0,.1,.1,h*2+.2,IRON2,'paint')}})}
 // stone abutment on the slope
 on(b,S_ABUT+.5,()=>{const h=hw(S_ABUT);b.box(.2,-6.5,0,1.8,5.42,h*2+1.3,STONE,'stone').box(.15,-1.1,0,2,.2,h*2+1.5,STONE2,'stone');for(const k of[-1,1])b.box(.5,-1,k*(h+.42),1.1,1.75,.62,STONE,'stone').box(.5,.75,k*(h+.42),1.3,.16,.8,STONE2,'stone')});
 // lamps on the railing
 for(const x of[519,535,551])for(const k of[-1,1]){const s=sOf(x);on(b,s,()=>b.cyl(0,.1,k*hw(s),.035,.03,2.1,IRON2,'paint',7).sphere(0,2.3,k*hw(s),.13,'#ffdca0','glow',9).cyl(0,2.4,k*hw(s),.17,.03,.12,IRON2,'paint',9))}}

/** back of the house on Central: the cars come out of the wall here */
function mouth(b){const p=at(S_HOUSE),y=p.y;b.at(p.x-X0+.03,y,p.z-Z0,PI/2+.061,()=>{const w=1.62,h=3.75,arch=k=>{const o=[[-w-k,-1.3],[w+k,-1.3]];for(let i=0;i<=12;i++){const a=i/12*PI;o.push([Math.cos(a)*(w+k),h-.9+Math.sin(a)*(.9+k)])}return o};
  b.slab(arch(0),.05,.03,'#0c0d0e','matte');b.slab(arch(.36),.34,.33,STONE2,'stone',[arch(0).reverse()]);b.slab(arch(.5),.12,.1,STONE,'stone',[arch(.3).reverse()]);b.box(0,h+.02,.22,.5,.62,.44,STONE2,'stone');
  b.box(0,-1.6,.3,4.6,.5,.62,STONE,'stone');b.text('POLYBAHN',0,h+1.05,.17,{size:.42,color:'#4a3a2c',weight:600,font:'Georgia,serif'});b.box(0,h+.78,.07,3.4,.54,.13,STONE2,'stone')})}

/** entrance on Central: light classicist portal, glass doors and the car waiting behind them */
function portal(b,W){const g=W.terrain(482.6,-386.1);b.at(483.72-X0,g,-386.1-Z0,-PI/2,()=>{
  b.box(0,-1.2,.35,5.7,1.24,1.1,'#a9a497','stone');b.box(0,.04,.03,4.3,3.5,.06,'#15181a','matte');
  for(const k of[-1,1]){const x=k*2.35;b.box(x,0,.32,.78,.5,.66,STONE,'stone').box(x,.5,.3,.62,2.75,.56,STONE2,'stone').box(x,.7,.6,.36,2.3,.04,STONE,'stone').box(x,3.25,.32,.72,.1,.66,STONE,'stone').box(x,3.35,.33,.8,.2,.72,STONE2,'stone');
   b.box(k*2.35,1.75,.68,.07,.07,.2,DARK,'metal').cyl(k*2.35,1.6,.86,.07,.12,.4,'#ffd694','glow',8).cone(k*2.35,2,.86,.17,.14,DARK,'metal',8);
   b.cyl(k*3.2,-.3,.75,.3,.4,.85,'#8d8a82','stone',14);const r=[[0,.95,0,.36],[.16,1.15,.05,.26],[-.15,1.1,-.08,.26]];for(const q of r)b.sphere(k*3.2+q[0],q[1]-.12,.75+q[2],q[3],'#41602f','leaf',8)}
  b.box(0,3.55,.32,5.7,.72,.66,STONE2,'stone').box(0,3.5,.36,5.84,.08,.76,STONE,'stone').box(0,4.27,.42,6.05,.16,.9,STONE2,'stone');for(let i=0;i<19;i++)b.box((i-9)*.3,4.13,.69,.15,.14,.1,STONE,'stone');
  b.slab([[-3,4.43],[3,4.43],[0,5.32]],.7,.68,STONE2,'stone').slab([[-2.3,4.55],[2.3,4.55],[0,5.2]],.73,.02,STONE,'stone');for(const k of[-1,1])b.at(k*1.52,4.91,.42,0,()=>b.box(0,-.02,0,3.2,.12,.94,STONE2,'stone'),1,0,-k*.288);
  b.text('POLYBAHN',0,3.91,.67,{size:.46,color:'#b3141a',weight:700,font:'Georgia,serif'});
  // doors
  b.box(0,3.02,.5,4.08,.1,.1,RED2,'paint').box(0,.04,.5,4.08,.1,.1,DARK,'metal');for(const x of[-2.0,-1,0,1,2.0])b.box(x,.04,.5,.08,3.46,.1,RED2,'paint');for(const x of[-.12,.12,-1.12,1.12])b.cyl(x,.85,.6,.022,.022,.75,STEEL,'metal',7);
  b.box(0,.14,.5,4,3.4,.02,'#bcd0d4','pane');b.box(0,3.3,.2,3.8,.06,.2,'#ffe2ae','glow');for(const k of[-1,1])b.box(k*1.72,1.15,.09,.42,1.1,.03,'#f4efe2','paint')});
 // blade sign, readable from the tram stop
 b.at(483.72-X0,g,-389.6-Z0,-PI/2,()=>{b.box(0,4.3,.6,.05,.05,1.2,DARK,'metal').box(0,3.3,.75,.12,.95,.95,RED,'paint');for(const k of[-1,1])b.at(k*.065,3.78,.75,k*PI/2,()=>{ // a car on its slope
   b.slab([[-.32,-.2],[.32,-.04],[.32,.24],[-.32,.08]],.02,.018,'#fff','light');for(const x of[-.2,0,.2])b.at(x,x*.25+.03,.024,0,()=>b.box(0,-.06,0,.13,.13,.012,RED,'paint'));b.slab([[-.4,-.33],[.4,-.13],[.4,-.09],[-.4,-.29]],.02,.018,'#fff','light')})})}

/** upper station: small hall, clad in boards painted sienna red */
function top(b,W){const cx=654.3,cz=-423.05,p=at(S_TOP),F=p.y+.64,A=.44,EAVE=46.7;b.at(cx-X0,0,cz-Z0,A,()=>{
  const lx=-9.5,rx=9.5,hz=4.05,low=37;
  // boarded long walls with battens and windows
  for(const k of[-1,1])b.at(0,0,k*hz,k>0?0:PI,()=>{b.box(0,low,-.1,19,41.6-low,.34,STONE,'stone');b.slab([[-9.5,41.6],[9.5,41.6],[9.5,EAVE],[-9.5,EAVE]],0,.16,SIENNA,'wood',[-7.2,-3.6,0,3.6,7.2].map(x=>[[x-.95,43.9],[x-.95,45.7],[x+.95,45.7],[x+.95,43.9]]));
   for(let i=0;i<=38;i++){const x=-9.5+i*.5,w=[-7.2,-3.6,0,3.6,7.2].some(c=>Math.abs(c-x)<1.05);b.box(x,41.6,.02,.05,w?2.2:EAVE-41.6,.05,SIENNA2,'wood')}
   for(const x of[-7.2,-3.6,0,3.6,7.2]){for(const s of[-1,1])b.box(x+s*.97,43.8,.03,.12,2,.12,BOARD,'wood');b.box(x,43.76,.05,2.2,.12,.18,BOARD,'wood').box(x,45.66,.03,2.1,.12,.12,BOARD,'wood').box(x,43.9,-.05,.05,1.8,.05,BOARD,'wood').box(x,45.05,-.05,1.9,.05,.05,BOARD,'wood').box(x,43.9,-.09,1.9,1.8,.015,'#b9ccd0','pane')}
   b.box(0,41.55,.04,19.1,.16,.16,SIENNA2,'wood')});
  // gable ends: downhill with the opening for the cars, uphill with the way in from the terrace
  const end=(face,holes)=>b.slab([[-hz,41.4],[hz,41.4],[hz,EAVE],[0,EAVE+2.05],[-hz,EAVE]],0,.16,SIENNA,'wood',holes);
  const arch=(x,w,y0,y1)=>{const q=[[x+w,y0]];q.push([x+w,y1-.5],[x+w-.5,y1],[x-w+.5,y1],[x-w,y1-.5],[x-w,y0]);return q};
  const trim=(x,w,y0,y1)=>{for(const s of[-1,1])b.box(x+s*(w+.07),y0,.04,.16,y1-y0-.45,.14,BOARD,'wood');for(const s of[-1,1])b.at(x+s*(w-.22),y1-.22,.04,0,()=>b.box(0,-.07,0,.82,.15,.14,BOARD,'wood'),1,0,-s*PI/4);b.box(x,y1-.0,.04,w*2-.8,.15,.14,BOARD,'wood')};
  const barge=()=>{for(const s of[-1,1])b.at(s*2.3,EAVE+.99,.5,0,()=>{b.box(0,-.2,0,5.2,.3,.07,BOARD,'wood');for(let i=0;i<13;i++)b.at(-2.4+i*.4,-.24,0,0,()=>b.cyl(0,-.03,0,.1,.1,.06,BOARD,'wood',8),1,PI/2)},1,0,-s*.468);b.box(0,EAVE+.35,.5,.1,1.8,.09,BOARD,'wood').box(0,EAVE+.3,.5,3.2,.1,.09,BOARD,'wood')};
  b.at(lx,0,0,-PI/2,()=>{end(0,[arch(0,1.65,41.41,45.9)]);trim(0,1.65,41.4,45.9);b.box(0,low,0,2.9,40-low,.3,STONE,'stone');for(const k of[-1,1])b.box(k*2.85,low,-.05,2.4,41.6-low,.3,STONE,'stone');barge();b.text('POLYBAHN',0,46.35,.03,{size:.4,color:CREAM,weight:700,font:'Georgia,serif'})});
  b.at(rx,0,0,PI/2,()=>{const H=[arch(-1.5,1.05,41.41,45.7),arch(1.5,1.05,41.41,45.7)];end(0,H);trim(-1.5,1.05,F,45.7);trim(1.5,1.05,F,45.7);barge();b.text('POLYBAHN',0,46.3,.05,{size:.44,color:CREAM,weight:700,font:'Georgia,serif'});
   const n=Math.max(1,Math.round((F+.64-W.terrain(cx+Math.cos(A)*11.4,cz-Math.sin(A)*11.4))/.16));b.steps(0,F+.64-n*.16-.02,.3+n*.34,6.2,n,.16,.34,'#b5b0a4');b.box(0,low,-.1,8,F+.6-low,.5,STONE,'stone');
   for(const x of[-3.4,3.4])b.cyl(x,44.75,.35,.09,.14,.34,'#ffd694','glow',8).cone(x,45.09,.35,.19,.14,DARK,'metal',8).box(x,45.2,.18,.05,.05,.36,DARK,'metal')});
  // platforms step up beside the car, buffer wall at its end
  for(const k of[-1,1])for(let c=0;c<3;c++){const x=-1.8+(c-1)*2.6,x0=c?x-1.3:-9.4,x1=c<2?x+1.3:2.4;b.box((x0+x1)/2,low,k*2.6,x1-x0,F+(c-1)*.65-low,2.6,'#9d978b','stone').box((x0+x1)/2,F+(c-1)*.65-.01,k*1.36,x1-x0,.03,.1,'#e8c23a','paint')}
  b.box(5.85,low,0,7.2,F+.65-low,7.8,'#9d978b','stone');for(const k of[-.6,.6])b.at(2.2,F+.1,k,0,()=>b.at(0,0,0,0,()=>b.cyl(0,-.05,0,.12,.12,.3,DARK,'metal',10),1,0,PI/2));
  b.box(5.2,F+.65,3.2,2.4,.08,.5,WOOD,'wood').box(5.2,F+1.08,3.2,2.4,.07,.45,WOOD,'wood').box(7.6,F+.65,-3.3,.5,1.7,.45,RED,'paint').box(7.6,F+1.6,-3.06,.36,.45,.04,'#bcd6e0','light');
  for(let i=-2;i<=2;i++){b.box(i*4.2,EAVE-.1,0,.2,.24,8,SIENNA2,'wood').box(i*4.2,EAVE+.1,0,.16,1.8,.16,SIENNA2,'wood');b.box(i*3.6,EAVE-.26,0,1.4,.1,.2,'#ffe2ae','glow');for(const k of[-1,1])b.box(i*3.6,EAVE-.9,k*2.7,.02,.8,.02,DARK,'metal').sphere(i*3.6,EAVE-1.05,k*2.7,.24,'#ffd9a0','glow',10)}
  b.gable(0,EAVE,0,19,2.05,8.1,'#8a4a35','tile',.55);b.box(0,EAVE+2.02,0,20.1,.09,.24,'#6f3a2a','matte')})}

/** end wall of a car, looking to +z, foot at rail height */
function nose(b,down){const w=1.05,o=[[-w,.42],[w,.42],[w,2.75],[w-.22,3.1],[-w+.22,3.1],[-w,2.75]],H=[[-.92,-.36],[-.3,.3],[.36,.92]].map(([a,c])=>[[a,1.55],[a,2.62],[c,2.62],[c,1.55]]);
 b.slab(o,0,.07,RED,'paint',H);b.box(0,1.36,.01,2.12,.06,.03,CREAM,'paint').box(0,.42,.03,2.14,.16,.1,RED2,'paint');for(const h of H)b.box((h[0][0]+h[2][0])/2,1.55,-.035,h[2][0]-h[0][0],1.07,.012,'#a9bfc4','pane');
 for(const k of[-1,1])b.at(k*.72,.95,.03,0,()=>b.cyl(0,-.02,0,.13,.13,.05,STEEL,'paint',12).cyl(0,.02,0,.1,.1,.03,down?'#ffe9c0':'#ff4a3a','glow',12),1,PI/2);
 b.box(0,.2,.08,.5,.16,.16,DARK,'paint')}
/** the red car: x points uphill, y 0 = top of the rails; three compartments step up with the slope */
function car(kit){const b=new kit.Builder(),HL=3.95,W=1.07,FL=.62;
 for(const m of[1,-1])b.at(0,0,m*W,m>0?0:PI,()=>{const k=K*m,Y=(x,y)=>[x,k*x+y],H=[];
  for(let c=-1;c<2;c++){const xc=c*2.6,f=K*c*2.6+FL,r=(x,w,y0,y1)=>{const X=m*(xc+x);H.push([[X-w,f+y0],[X-w,f+y1],[X+w,f+y1],[X+w,f+y0]]);b.box(X,f+y0,-.035,w*2,y1-y0,.012,'#a9bfc4','pane')};
   r(-.62,.4,.3,1.96);r(.68,.52,.92,1.96);b.box(m*(xc+.68),f+1.6,-.02,1.04,.035,.03,CREAM,'paint');
   for(const d of[-1.1,-.14])b.box(m*(xc+d),f-.05,.004,.025,2.2,.02,RED2,'paint');b.box(m*(xc-.62),f-.02,.006,.025,2.14,.02,DARK,'paint');for(const d of[-.7,-.54])b.box(m*(xc+d),f+.85,.03,.025,.4,.04,STEEL,'paint')}
  b.slab([Y(-HL,.42),Y(HL,.42),Y(HL,3.02),Y(-HL,3.02)],0,.06,RED,'paint',H);
  b.slab([Y(-HL,.42),Y(HL,.42),Y(HL,.54),Y(-HL,.54)],.03,.03,RED2,'paint').slab([Y(-HL,2.86),Y(HL,2.86),Y(HL,2.92),Y(-HL,2.92)],.02,.02,CREAM,'paint');
 });
 for(const e of[1,-1])b.at(e*HL,e*K*HL,0,e*PI/2,()=>nose(b,e<0));
 // rounded roof
 const cs=[[-1.17,2.98],[-1.1,3.12],[-.75,3.27],[0,3.35],[.75,3.27],[1.1,3.12],[1.17,2.98]],R=HL+.12,T=[];for(let i=0;i<6;i++){const[p,y]=cs[i],[q,v]=cs[i+1],a=[-R,y-K*R,p],c=[-R,v-K*R,q],d=[R,v+K*R,q],e=[R,y+K*R,p];T.push(a,c,d,a,d,e)}b.face(T,ROOF,'paint');
 for(const e of[1,-1]){const q=[];for(let i=1;i<6;i++){const f=[[e*R,cs[0][1]+e*K*R,cs[0][0]],[e*R,cs[i][1]+e*K*R,cs[i][0]],[e*R,cs[i+1][1]+e*K*R,cs[i+1][0]]];q.push(...(e>0?f:f.reverse()))}b.face(q,ROOF,'paint')}
 b.face([[-R,2.98-K*R,1.17],[-R,2.98-K*R,-1.17],[R,2.98+K*R,-1.17],[R,2.98+K*R,1.17]],CREAM,'paint');
 // name board on the roof edge, both sides
 for(const m of[1,-1])b.at(0,3.3,m*1.1,m>0?0:PI,()=>b.at(0,0,0,0,()=>{b.box(0,-.17,-.03,3.3,.46,.05,RED,'paint');b.text('POLYBAHN',0,.06,.004,{size:.3,color:'#fff8ea',weight:700})},1,0,m*Math.atan(K)));
 // chassis and wheels
 b.at(0,0,0,0,()=>b.box(0,.2,0,7.5,.24,1.5,DARK,'paint'),1,0,Math.atan(K));for(const x of[-2.6,2.6])for(const z of[-.5,.5])b.at(x,K*x+.24,z,0,()=>b.cyl(0,-.05,0,.25,.25,.1,'#55595a','paint',14),1,PI/2);
 // floors, benches, lamps and a few passengers
 const coat=['#2f4a6b','#b98a2f','#5a6b4a','#7d3b52','#3a3d44'],skin=['#e3b795','#8d5a3c','#d9a682'];let n=0;
 for(let c=-1;c<2;c++)b.at(c*2.6,K*c*2.6+FL,0,0,()=>{b.box(0,-.1,0,2.56,.1,2,'#4a4440','paint').box(1.2,0,0,.08,.95,1.95,CREAM,'paint').box(.98,.4,0,.42,.06,1.9,'#a8713f','paint');b.box(0,2.18-.1,0,1.4,.05,.22,'#ffe6b8','glow');b.cyl(-.1,0,0,.02,.02,2.1,STEEL,'paint',6);
  for(const[x,z,sit]of c?[[.95,-.55,1],[-.3,.42,0]]:[[.95,.5,1]]){const y=sit?-.42:0,q=coat[n%5];b.lathe(x,y,z,[[.13,sit?.45:.02],[.17,.8],[.24,1.32],[.09,1.48]],q,'paint',8).sphere(x,y+1.62,z,.12,skin[n%3],'paint',8).sphere(x+.02,y+1.67,z,.125,['#2a211b','#8a5b30','#c9c3b8'][n++%3],'paint',7)}});
 return b.build()}

const M={t:REST+24,on:null};
/** the plain grey deck the map draws for this bridge gives way to the iron one */
function clearDeck(t){const near=(x,z)=>{if(x<509||x>566)return false;const p=at(sOf(x));return Math.abs(z-p.z)<4};
 t.g?.traverse(o=>{const g=o.geometry,d=g?.attributes?.duv;if(!d||g.userData.poly)return;g.userData.poly=1;const p=g.attributes.position,I=g.index;o.updateWorldMatrix(true,false);const m=o.matrixWorld.elements,bad=i=>near(p.getX(i)*m[0]+m[12],p.getZ(i)*m[10]+m[14]);let n=0;for(let i=0;i<I.count;i+=3)if(bad(I.getX(i))&&bad(I.getX(i+1))&&bad(I.getX(i+2))){I.setX(i+1,I.getX(i));I.setX(i+2,I.getX(i));n++}if(n)I.needsUpdate=true});
 if(t.decks)t.decks=t.decks.filter(d=>!(near(d.p[0],d.p[1])&&near(d.p.at(-2),d.p.at(-1))))}

export default{id:'polybahn',name:'Polybahn',x:X0,z:Z0,y:0,radius:750,hide:[{id:'88989253'}],
 clear:[[530,-387],[545,-388],[556,-388],[566,-389],[577,-391],[587,-393],[597,-396],[606,-401],[616,-406],[627,-411],[638,-416],[653,-422],[480.8,-386.1]].map(([x,z])=>({x,z,r:3.2})),
 async build(ctx,kit){const{THREE}=kit,b=new kit.Builder(),W=ctx.world;
  for(let i=0;i<150&&W.H&&!W.H.has('0_-1');i++)await new Promise(r=>setTimeout(r,60)); // feet and steps need the fine ground, not the coarse one
 track(b,W);bridge(b,W);mouth(b);portal(b,W);top(b,W);const G=b.build();
  // both cars share their meshes
  const C=car(kit);C.updateMatrixWorld(true);const cars=[];for(const m of[...C.children]){const g=m.geometry.clone().applyMatrix4(m.matrixWorld),i=new THREE.InstancedMesh(g,m.material,2);i.frustumCulled=false;i.castShadow=m.castShadow;i.receiveShadow=m.receiveShadow;cars.push(i);G.add(i)}
  // the car seen through the doors on Central while it waits inside
  const n=new kit.Builder();n.at(0,.05,0,0,()=>nose(n,true));const N=n.build();N.scale.set(1,1,.6);N.rotation.y=-PI/2;N.position.set(483.72-.2-X0,W.terrain(482.6,-386.1)+.12,-386.1-Z0);G.add(N);
  G.userData.poly={cars,N,O:new THREE.Object3D()};G.userData.poly.O.rotation.order='YXZ';
  if(!M.on){M.on=true;W.onTile?.((e,t)=>{if(e==='add')clearDeck(t)})}for(const t of W.tiles?.values?.()||[])if(t.state)clearDeck(t);
  this.update(0,ctx,G);return G},
 update(dt,ctx,obj){const u=obj.userData.poly;if(!u)return;M.t+=dt;const T=REST+RIDE,c=M.t%(2*T),up=c<T,q=clamp((c%T-REST)/RIDE,0,1),a=.07; // gentle start and stop
  const v=1/(1-a),e=q<a?v*q*q/(2*a):q>1-a?1-v*(1-q)*(1-q)/(2*a):v*(q-a/2),f=up?e:1-e;
  for(let i=0;i<2;i++){const s=mix(S_LOW,S_TOP,i?1-f:f),d=i?1:-1,p=pos(s-2.6,d),r=pos(s+2.6,d),O=u.O;O.position.set((p[0]+r[0])/2,(p[1]+r[1])/2,(p[2]+r[2])/2);O.rotation.set(0,Math.atan2(-(r[2]-p[2]),r[0]-p[0]),Math.atan2(r[1]-p[1],Math.hypot(r[0]-p[0],r[2]-p[2]))-Math.atan(K));O.updateMatrix();for(const m of u.cars)m.setMatrixAt(i,O.matrix)}
  for(const m of u.cars)m.instanceMatrix.needsUpdate=true;
  const low=Math.min(f,1-f);u.N.visible=low<.05;const k=1-low*9;u.N.scale.set(k,k,.6)}};
