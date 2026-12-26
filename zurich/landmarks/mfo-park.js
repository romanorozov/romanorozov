// MFO-Park (Burckhardt+Partner / Raderschall, 2002): double-walled steel hall grown over with climbers, on the official outline (34.2 x 102 m, 17 m),
// and the blue lookout tower of the Oerliker Park on its official spot.
const X=139.1,Z=-4337.3,A=Math.atan2(51.3,88.2),ca=Math.cos(A),sa=Math.sin(A);
const W=17,I=13,L=51,B=5.1,H=4.25,F=.1;                       // outer wall, inner wall, half length, bay, storey, floor height
const OPEN=new Set([0,2,9,10,16]);                             // ground-floor bays of the long sides one can ride through
const zb=i=>-L+i*B,w=(x,z)=>[X+x*ca+z*sa,Z-x*sa+z*ca];
const solid=[];const wall=(x1,z1,x2,z2,t=.15)=>solid.push([...w(x1,z1),...w(x2,z2),t]);
for(let i=0;i<20;){if(OPEN.has(i)){i++;continue}let j=i;while(j<20&&!OPEN.has(j))j++;for(const s of[-1,1])for(const x of[W,I])wall(s*x,zb(i),s*x,zb(j));for(const s of[-1,1]){wall(s*I,zb(i),s*W,zb(i));wall(s*I,zb(j),s*W,zb(j))}i=j}
for(const s of[-1,1]){wall(s*4,L,s*W,L);wall(s*4,L-4,s*W,L-4);wall(s*4,L-4,s*4,L)}
const POOL=[-6,28,6,42];{const[a,b,c,d]=POOL;wall(a,b,c,b);wall(c,b,c,d);wall(c,d,a,d);wall(a,d,a,b)}
const KELCH=[[-7.5,-22],[7.5,-22],[-7.5,-6],[7.5,-6]];for(const[x,z]of KELCH)wall(x,z,x+.01,z,.8);
const TX=27.4,TZ=-4620.4;let Y0=null;

function atlas(THREE,kit,winter){
 const S=512,c=document.createElement('canvas');c.width=c.height=S*2;const g=c.getContext('2d',{willReadFrequently:true}),R=kit.rng(winter?'mfo-w':'mfo-s'),pick=a=>a[R()*a.length|0];
 const green=['#2f4d1e','#3b5f25','#48702b','#567f33','#678f3c','#31562a'],red=['#7d2418','#97301d','#6a2a1c','#a8482a'],twig=['#4d3d30','#5f4c3b','#3f342b'];
 const leaf=(x,y,r,a,col)=>{g.save();g.translate(x,y);g.rotate(a);g.fillStyle=col;g.beginPath();g.moveTo(0,-r);g.quadraticCurveTo(r*.55,-r*.6,r*.95,-r*.25);g.lineTo(r*.5,0);g.quadraticCurveTo(r*.6,r*.5,0,r);g.quadraticCurveTo(-r*.6,r*.5,-r*.5,0);g.lineTo(-r*.95,-r*.25);g.quadraticCurveTo(-r*.55,-r*.6,0,-r);g.fill();g.strokeStyle='rgba(20,30,8,.35)';g.lineWidth=.8;g.beginPath();g.moveTo(0,-r*.8);g.lineTo(0,r*.8);g.stroke();g.restore()};
 for(let k=0;k<4;k++){g.save();g.beginPath();g.rect((k&1)*S,(k>>1)*S,S,S);g.clip();g.translate((k&1)*S,(k>>1)*S);
  const wrap=(x,y,m,fn)=>{for(const u of[0,x<m?S:x>S-m?-S:0])for(const v of[0,y<m?S:y>S-m?-S:0]){if((u===0&&v===0)||u||v)fn(x+u,y+v);if(!v)break}};
  g.strokeStyle='#a9adab';g.lineWidth=2.2;for(let i=0;i<8;i++){g.beginPath();g.moveTo(32+i*64,0);g.lineTo(32+i*64,S);g.stroke()}
  // stems climb the cables and wander from one to the next
  const stems=[];for(let i=0;i<[16,13,8,14][k];i++){let x=32+(i%8)*64+(R()-.5)*14;const p=[];for(let y=S;y>=-10;y-=16){p.push([x,y]);x+=(R()-.5)*[24,22,16,26][k]}stems.push(p);g.strokeStyle=pick(twig);g.lineWidth=2+R()*3.5;g.beginPath();p.forEach((q,n)=>n?g.lineTo(...q):g.moveTo(...q));g.stroke();
   for(let n=0;n<(winter?16:4);n++){const q=pick(p),l=30+R()*60,a=(R()-.5)*2.6;g.lineWidth=1.4+R();g.beginPath();g.moveTo(...q);g.quadraticCurveTo(q[0]+Math.sin(a)*l*.6,q[1]-l*.2,q[0]+Math.sin(a)*l,q[1]+Math.cos(a)*l*(R()-.4));g.stroke()}}
  const n=winter?[330,150,60,90][k]:[2300,1250,520,1300][k];
  for(let i=0;i<n;i++){const t=i/n,q=pick(pick(stems)),sp=[190,95,44,110][k],x=((q[0]+(R()+R()-1)*sp)%S+S)%S,y=((q[1]+(R()+R()-1)*46)%S+S)%S,r=6+R()*8,a=Math.PI+(R()-.5)*1.7;const col=winter?pick(red):R()<.03?'#8d9a3e':green[Math.min(5,Math.max(0,(t*4+R()*2)|0))];wrap(x,y,16,(u,v)=>leaf(u,v,r,a,col))}
  if(k===3)for(let i=0;i<(winter?70:26);i++){const x=20+R()*(S-40),y=20+R()*(S-110);if(winter){g.fillStyle='#b3261e';g.beginPath();g.ellipse(x,y,3,4,0,0,7);g.fill()}else if(i<9)for(let j=0;j<60;j++){const t=j/60;g.fillStyle=pick(['#8f7fc4','#a896d6','#7a68b0','#c3b4e6']);g.beginPath();g.arc(x+(R()-.5)*22*(1-t),y+t*62,3.6-1.8*t,0,7);g.fill()}else for(let j=0;j<5;j++){const u=x+(R()-.5)*34,v=y+(R()-.5)*30;g.fillStyle=pick(['#e7b9c0','#f1dcd8','#d77f92']);g.beginPath();g.arc(u,v,6.5,0,7);g.fill();g.fillStyle='rgba(150,50,70,.45)';g.beginPath();g.arc(u,v,2.4,0,7);g.fill()}}
  g.restore()}
 const d=g.getImageData(0,0,S*2,S*2).data,base=winter?[88,66,52]:[60,92,40];for(let i=0;i<d.length;i+=4)if(d[i+3]<8){d[i]=base[0];d[i+1]=base[1];d[i+2]=base[2]}
 const t=new THREE.DataTexture(new Uint8Array(d.buffer),S*2,S*2);t.colorSpace=THREE.SRGBColorSpace;t.flipY=false;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.anisotropy=4;t.needsUpdate=true;return t}

function build(ctx,kit){
 const{THREE}=kit,b=new kit.Builder(),R=kit.rng('mfo-park'),V=THREE.Vector3;Y0=ctx.world.terrain(X,Z);
 const ST='#a3a9a8',SD='#858d8d',GR='#8d9493',WD='#a07a50';
 const beam=(x1,y1,z1,x2,y2,z2,t=.06)=>b.tube([[x1,y1,z1],[x2,y2,z2]],t,ST,'metal',4);
 const P=[];                                                   // climbing panels: origin, u vector, height, outward normal, kind
 const panel=(o,u,h,n,k,v=[0,1,0])=>P.push({o,u,h,n,k,v});
 b.at(0,0,0,A,()=>{
  // floor: gravel, and the bed of green glass round the basin
  b.box(0,-1.2,0,2*W-.3,1.2+F,2*L-.3,'#d3c7ae','stone').box(0,F-.03,35,20,.05,20,'#7d9c86','stone');
  // frame
  for(let i=0;i<=20;i++)for(const s of[-1,1]){for(const x of[W,I])b.box(s*x,-1.5,zb(i),.16,H*4+1.5,.2,ST,'metal');for(let l=1;l<=4;l++)b.box(s*(W+I)/2,l*H-.2,zb(i),W-I,.16,.1,SD,'metal')}
  for(let l=1;l<=4;l++){for(const s of[-1,1])for(const x of[W,I])b.box(s*x,l*H-.24,0,.12,.22,2*L,ST,'metal');for(const z of[L,L-4])b.box(0,l*H-.25,z,2*W,.22,.12,ST,'metal')}
  for(const x of[-8.7,-4,4,8.7])for(const z of[L,L-4])b.box(x,-1.5,z,.2,H*4+1.5,.16,ST,'metal');
  b.box(0,H*4-.24,-L,2*W,.24,.14,ST,'metal');
  for(let i=0;i<=20;i+=2){const z=zb(i);b.box(0,H*4-.22,z,2*I,.14,.14,ST,'metal').box(0,H*4-1.5,z,2*I,.12,.12,ST,'metal');for(let k=0;k<10;k++){const x=-I+k*2.6;beam(x,H*4-(k&1?.2:1.45),z,x+2.6,H*4-(k&1?1.45:.2),z,.035)}}
  for(const x of[-8.67,-4.33,0,4.33,8.67])b.box(x,H*4-.2,0,.09,.12,2*L,SD,'metal');
  // galleries, railings, stairs
  const rail=(x1,z1,x2,z2,y)=>{const l=Math.hypot(x2-x1,z2-z1),n=Math.max(1,Math.round(l/2.55)),ax=Math.abs(x2-x1)>Math.abs(z2-z1);for(let i=0;i<=n;i++)b.box(x1+(x2-x1)*i/n,y,z1+(z2-z1)*i/n,.05,1.05,.05,SD,'metal');for(const[h,t]of[[1.02,.07],[.74,.025],[.5,.025],[.26,.025]])b.box((x1+x2)/2,y+h,(z1+z2)/2,ax?l:t,t,ax?t:l,SD,'metal')};
  for(let l=1;l<=3;l++){const y=l*H;for(const s of[-1,1]){b.box(s*13.95,y-.02,0,1.6,.07,2*L-.4,GR,'metal');rail(s*14.72,-L+.2,s*14.72,s>0?-36+(l-1)*12.2:-2-(l-1)*12.2,y)}
   b.box(0,y-.02,L-2.1,2*I+.4,.07,3.4,GR,'metal');rail(-I,L-3.9,I,L-3.9,y);
   // loggias hang out into the hall; the railing runs round them
   for(const s of[-1,1]){const G=[[-38,-2,18],[-27,9,30],[-14,-33,22]][l-1];let z=-L+.2;for(const q of[...G].sort((a,c)=>a-c)){rail(s*13.1,z,s*13.1,q,y);b.box(s*11.6,y-.06,q+2,3,.1,4,GR,'metal').box(s*11.3,y+.06,q+3.4,1.8,.42,.45,WD,'wood');rail(s*13.1,q,s*10.1,q,y);rail(s*13.1,q+4,s*10.1,q+4,y);rail(s*10.1,q,s*10.1,q+4,y);beam(s*10.2,y-.08,q,s*13,y-1.7,q,.045);beam(s*10.2,y-.08,q+4,s*13,y-1.7,q+4,.045);z=q+4}rail(s*13.1,z,s*13.1,L-4,y)}}
  for(const s of[1,-1])for(let k=0;k<4;k++){const z0=(s>0?-35.7:30.6)+s*12.2*k,y0=k?k*H:F,rise=(k+1)*H-y0,run=8.2,x=s*15.75;for(let i=0;i<24;i++)b.box(x,y0+rise*(i+1)/24-.05,z0+s*run*(i+.5)/24,1.7,.05,.34,GR,'metal');
   for(const e of[-.88,.88]){beam(x+e,y0,z0,x+e,y0+rise-.1,z0+s*run,.08);beam(x+e,y0+1,z0,x+e,y0+rise+1,z0+s*run,.035);beam(x+e,y0+.55,z0,x+e,y0+rise+.55,z0+s*run,.018);for(let i=0;i<=4;i++)b.box(x+e,y0+rise*i/4,z0+s*run*i/4,.04,1,.04,SD,'metal')}
   if(k<3){b.box(x,(k+1)*H-.02,z0+s*(run+2),2.1,.07,4,GR,'metal');rail(s*16.75,z0+s*run,s*16.75,z0+s*(run+4),(k+1)*H)}}
  // sun deck over the treetops, reached from both stairs
  const T=4*H+.02;b.box(1,T,16.8,31.8,.12,14.6,WD,'wood');for(let i=1;i<24;i++)b.box(1,T+.11,9.5+i*.61,31.7,.02,.05,'#6f5436','wood');b.box(-15.8,T,-2.3,2,.1,23.6,GR,'metal');
  rail(-14.8,24,16.8,24,T+.1);rail(16.8,9.6,16.8,24,T+.1);rail(-14.8,9.5,14.7,9.5,T+.1);rail(-14.75,-14,-14.75,9.5,T+.1);rail(-16.8,-14,-16.8,24,T+.1);rail(-16.8,24,-14.8,24,T+.1);
  for(let i=0;i<6;i++)b.at(-10+i*4.2,T+.13,15+(i&1)*3,.3,()=>b.box(0,.22,0,.75,.08,1.5,WD,'wood').box(0,0,.5,.7,.24,.08,SD,'metal').box(0,0,-.5,.7,.24,.08,SD,'metal').at(0,.28,-.72,0,()=>b.box(0,0,0,.75,.75,.07,WD,'wood'),1,-.5));
  // water basin
  {const[x0,z0,x1,z1]=POOL,cz=(z0+z1)/2,w2=x1-x0,d=z1-z0;b.box(0,F,cz,w2-.1,.3,d-.1,'#1d3f3a','paint');for(const s of[-1,1])b.box(s*w2/2,0,cz,.22,.5,d+.22,'#6d6256','metal').box(0,0,cz+s*d/2,w2,.5,.22,'#6d6256','metal')}
  // wire goblets
  for(const[x,z]of KELCH){for(let i=0;i<10;i++){const a=i/10*6.283,c=Math.cos(a),s=Math.sin(a);b.tube([[x+c*.45,F,z+s*.45],[x+c*.8,6,z+s*.8],[x+c*1.7,11.5,z+s*1.7],[x+c*3.2,16.7,z+s*3.2]],.018,ST,'metal',3)}
   for(const[r,y]of[[.45,.3],[.8,6],[1.7,11.5],[3.2,16.7]])b.at(x,y,z,0,()=>b.torus(0,0,0,r,.03,ST,'metal',16),1,Math.PI/2);b.cyl(x,F,z,.75,.75,.22,'#4a3b2c','matte',12);
   const pr=[[.5,.3],[.85,6],[1.75,11.5],[3.25,16.7]];for(let q=0;q<3;q++)for(let i=0;i<6;i++){const a=i/6*6.283,e=(i+1)/6*6.283,[r,y]=pr[q],[r2,y2]=pr[q+1];P.push({q:[[x+Math.cos(a)*r,y,z+Math.sin(a)*r],[x+Math.cos(e)*r,y,z+Math.sin(e)*r],[x+Math.cos(e)*r2,y2,z+Math.sin(e)*r2],[x+Math.cos(a)*r2,y2,z+Math.sin(a)*r2]],n:[Math.cos((a+e)/2),0,Math.sin((a+e)/2)],k:q?2:1})}}
  // seats on the gravel
  for(const[x,z]of[[-9.5,-36],[9.5,-36],[-9.5,-14],[9.5,-14],[-9.5,4],[9.5,4],[-9.5,24],[9.5,24]])b.box(x,F,z,.9,.42,3.6,WD,'wood').box(x,F-.02,z,.7,.1,3.3,'#3a3a38','matte');
  // planting beds at the foot of the cables
  for(let i=0;i<20;i++)if(!OPEN.has(i))for(const s of[-1,1])b.box(s*(W+.3),-1,zb(i)+B/2,.7,1.2,B-.1,'#4c3d2d','matte');b.box(-10.5,-1,L+.3,13,1.2,.7,'#4c3d2d','matte').box(10.5,-1,L+.3,13,1.2,.7,'#4c3d2d','matte');
  // light under the galleries and at the foot of the columns
  for(let i=0;i<20;i+=2)for(const s of[-1,1]){for(let l=1;l<=3;l++)b.box(s*13.9,l*H-.11,zb(i)+B/2,.12,.07,1.3,'#ffdca0','glow');b.box(s*12.6,F,zb(i+1),.22,.07,.22,'#ffe6b8','glow')}for(const s of[-1,1])b.box(s*6,F+.42,35,.06,.05,13.4,'#a8e0cf','glow');
  b.at(-12.2,0,-L-2.2,Math.PI,()=>{b.box(-.95,-.5,0,.07,2.3,.07,SD,'metal').box(.95,-.5,0,.07,2.3,.07,SD,'metal').box(0,.75,0,2,1,.05,'#f4f4f0','paint').text('MFO-Park',0,1.38,.04,{size:.27,color:'#1d3a6b',bg:'#f4f4f0'}).text('Stadt Zürich · Grün Stadt Zürich',0,.95,.04,{size:.09,color:'#1d3a6b',bg:'#f4f4f0',weight:400})});
  // where the climbers grow
  for(const s of[-1,1])for(let i=0;i<20;i++)for(let l=0;l<4;l++){const y=l*H+(l?0:F),h=(l+1)*H-y,z=zb(i);
   if(l||!OPEN.has(i)){const r=R();panel([s*(W+.14),y,z],[0,0,B],h,[s,0,0],r<.16?3:r<(l===3?.45:.75)?0:r<.93?1:2);if(R()<(l?.62:.5))panel([s*(I-.16),y,z],[0,0,B],h,[-s,0,0],R()<.3?1:R()<.2?3:2)}
   else{panel([s*(W+.14),H-1.1,z],[0,0,B],1.1,[s,0,0],0);panel([s*(I-.16),H-.8,z],[0,0,B],.8,[-s,0,0],1)}}
  for(const s of[-1,1])for(let l=0;l<4;l++)panel([s>0?I:-W,l*H,-L-.14],[4,0,0],H,[0,0,-1],l<3?1:0),panel([s>0?I:-W,l*H,L+.14],[4,0,0],H,[0,0,1],0);
  for(let i=0;i<6;i++)for(let l=0;l<4;l++){const x=-I+i*26/6;if(!l&&(i===2||i===3)){panel([x,H-1,L+.14],[26/6,0,0],1,[0,0,1],0);continue}panel([x,l*H,L+.14],[26/6,0,0],H,[0,0,1],[0,1,0,3][R()*4|0]);if(R()<.6)panel([x,l*H,L-4.16],[26/6,0,0],H,[0,0,-1],2)}
  for(let i=0;i<20;i++)for(let j=0;j<6;j++){const z=zb(i),x=-I+j*26/6;if(z>4&&z<24)continue;const e=j===0||j===5;if(R()<(e?.8:.36))panel([x,H*4+.1,z],[26/6,0,0],B,[0,1,0],e?1:2,[0,0,1])}
  for(let j=0;j<6;j++)panel([-I+j*26/6,H*4-1.7-R()*.8,-L-.12],[26/6,0,0],1.9,[0,0,-1],R()<.5?1:2);
 });
 // the blue tower: stair wound round a concrete tube, inside a basket of bars
 const ty=ctx.world.terrain(TX,TZ)-Y0,TH=33.73+35-Y0-ty,BL='#1f5fa8',B2='#2f78c4';
 b.at(TX-X,ty,TZ-Z,0,()=>{b.cyl(0,-2,0,.85,.85,TH+.6,'#aeb0ab','stone',16);const N=Math.round((TH-1.2)/.19),dy=(TH-1.2)/N;for(let i=0;i<N;i++)b.at(0,i*dy+.1,0,i*.31,()=>b.box(1.55,0,0,1.42,.05,.52,BL,'paint'));
  const hp=[];for(let i=0;i<=N;i+=2)hp.push([Math.cos(i*.31)*2.2,i*dy+1.1,-Math.sin(i*.31)*2.2]);b.tube(hp,.03,B2,'paint',4);
  for(let i=0;i<32;i++){const a=i/32*6.283;if(i>1&&i<5)b.box(Math.cos(a)*2.33,2.3,Math.sin(a)*2.33,.05,TH-2.3,.05,B2,'paint');else b.box(Math.cos(a)*2.33,-1.5,Math.sin(a)*2.33,.05,TH+1.5,.05,B2,'paint')}
  for(let y=2.3;y<TH;y+=(TH-2.3)/13.001)b.at(0,y,0,0,()=>b.torus(0,0,0,2.33,.045,BL,'paint',24),1,Math.PI/2);b.cyl(0,TH-1.2,0,2.3,2.3,.08,BL,'paint',24);b.at(0,TH,0,0,()=>b.torus(0,0,0,2.33,.07,BL,'paint',32),1,Math.PI/2);for(let i=0;i<8;i++)b.box(0,3.2+i*(TH-5)/8,.9,.1,.5,.07,'#dfeaff','glow')});
 const o=b.build();
 // climbers: textured nets plus loose leaves standing off them
 const pos=[],nor=[],uv=[],mk=()=>({p:[],n:[],c:[]}),Sm=mk(),Wi=mk(),up=new V(0,1,0),ax=(p)=>{const v=new V(...p);return v.applyAxisAngle(up,A)};
 const gc=['#355a22','#47702c','#5b8636','#6f9a40','#2f5122'].map(c=>new THREE.Color(c)),rc=['#5e1c12','#74271a','#471a12'].map(c=>new THREE.Color(c)),fc=['#a896d6','#e9c3c8','#f0e3dc'].map(c=>new THREE.Color(c));
 for(const p of P){let q=p.q;if(!q){const{o:a,u,h,v}=p;q=[a,a.map((e,i)=>e+u[i]),a.map((e,i)=>e+u[i]+v[i]*h),a.map((e,i)=>e+v[i]*h)]}
  const Q=q.map(ax),n=ax(p.n),fl=R()<.5,f=p.q?1:Math.min(1,p.h/H),e=.004,U=t=>((p.k&1)+e+(fl?1-t:t)*(1-2*e))/2,Vv=t=>((p.k>>1)+1-e-(1-f+t*f)*(1-2*e))/2,uvs=[[U(0),Vv(0)],[U(1),Vv(0)],[U(1),Vv(1)],[U(0),Vv(1)]];
  const flip=new V().crossVectors(Q[1].clone().sub(Q[0]),Q[3].clone().sub(Q[0])).dot(n)<0;for(const i of flip?[0,2,1,0,3,2]:[0,1,2,0,2,3]){pos.push(...Q[i].toArray());nor.push(...n.toArray());uv.push(...uvs[i])}
  if(p.q)continue;const low=p.o[1]<H,m=Math.round([46,30,12,40][p.k]*f*(low?1.7:p.o[1]<2*H?1:.55));
  for(let i=0;i<m;i++){const s=R(),t=R(),r=(.13+R()*.15)*(low?.85:1.15),c=Q[0].clone().lerp(Q[1],s).add(Q[3].clone().sub(Q[0]).multiplyScalar(t)).addScaledVector(n,.04+R()*R()*.5);
   const d=n.clone().add(new V(R()-.5,R()*.9-.1,R()-.5)).normalize(),a=new V(R()-.5,-.9,R()-.5).normalize(),sd=new V().crossVectors(a,d).normalize(),tip=c.clone().addScaledVector(a,r*1.2),top=c.clone().addScaledVector(a,-r*.9),l1=c.clone().addScaledVector(sd,r*.8).addScaledVector(d,r*.25),l2=c.clone().addScaledVector(sd,-r*.8).addScaledVector(d,r*.25);
   const flower=p.k===3&&R()<.3,put=(g,co)=>{const k=.8+R()*.4;for(const z of[top,l2,tip,top,tip,l1]){g.p.push(z.x,z.y,z.z);g.n.push(d.x,d.y,d.z);g.c.push(co.r*k,co.g*k,co.b*k)}};put(Sm,flower?fc[R()*3|0]:gc[R()*5|0]);if(R()<.2){for(const z of[top,tip,l1,l2])z.sub(c).multiplyScalar(.5).add(c);put(Wi,rc[R()*3|0])}}}
 const night='float h=wp.y-36.;totalEmissiveRadiance+=diffuseColor.rgb*(.1*(1.-uNight)+uNight*vec3(1.,.82,.5)*.75*exp(-max(h,0.)/6.5)*smoothstep(.25,.8,n3(wp*.33)));',sway='transformed.xz+=sin(uTime*1.5+position.yx*.9+position.zz)*.03*uWind;';
 const ts=atlas(THREE,kit,false),tw=atlas(THREE,kit,true);
 const net=kit.patch(new THREE.MeshStandardMaterial({map:ts,alphaTest:.42,side:THREE.DoubleSide,roughness:.9}),{vert:sway,emit:'{'+night+'}',color:'diffuseColor.rgb*=.72+.5*n3(wp*.7);'}),lf=kit.patch(new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:.8}),{vert:sway,emit:'{'+night+'}'});
 const mesh=(p,n,m,x)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));if(x)g.setAttribute(x[0],new THREE.Float32BufferAttribute(x[1],x[2]));const q=new THREE.Mesh(g,m);q.castShadow=q.receiveShadow=true;o.add(q);return q};
 mesh(pos,nor,net,['uv',uv,2]);const a=mesh(Sm.p,Sm.n,lf,['color',Sm.c,3]),c=mesh(Wi.p,Wi.n,lf,['color',Wi.c,3]);
 o.userData.dress=s=>{const wi=s==='winter';if(o.userData.now===wi)return;o.userData.now=wi;net.map=wi?tw:ts;a.visible=!wi;c.visible=wi};o.userData.dress(ctx.time.season);return o}

export default{id:'mfo-park',name:'MFO-Park',x:X,z:Z,radius:1100,hide:[{id:'8A2F2DFB'},{id:'ED6FB892'}],clear:[{x:w(6.3,-42)[0],z:w(6.3,-42)[1],r:2},{x:TX,z:TZ,r:4.5}],solid,floorR:56,
 floor(x,z){if(Y0===null)return;const dx=x-X,dz=z-Z,lx=dx*ca-dz*sa,lz=dx*sa+dz*ca;if(lx>-16.9&&lx<16.9&&lz>-50.9&&lz<50.9)return Y0+F},
 build,update(dt,ctx,o){o.userData.dress?.(ctx.time.season)}};
