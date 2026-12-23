// Fraumünster, its cloister and Münsterhof. Built in the church's own axes: +u (x) runs east along the nave, +w (z) south. Outline, eaves, ridges and tower follow the official model.
const ROT=-.057,S='#aaa898',S2='#bfbcac',S3='#918f82',DK='#20262a',TILE='#6c5247',CU='#6fa398',CU2='#5a8a80',GOLD='#e8bd52',OAK='#5a4331',Y0=2.23,BRZ='#6d5a41';
// ---- coloured glass: our own abstract patterns in the colour each window is known for, all on one picture
const CELLS={prophets:[0,0,160,1024],jacob:[160,0,160,1024],christ:[320,0,160,1024],zion:[480,0,160,1024],law:[640,0,160,1024],heaven:[800,0,430,1024],rose:[1240,0,290,290],fresco:[1240,300,290,420],sign:[1240,730,290,64],plain:[1240,800,290,220]};
const PAL={prophets:['#c8281c','#e2502a','#a3161d','#ee8a3c','#d43a56','#2b50a8'],jacob:['#1c46b8','#2f6fe0','#15307f','#5a9af0','#7a4fc0','#d63a3a'],christ:['#1f8f5a','#46b878','#13684a','#9bd48a','#e8d06a','#2c6fc0'],zion:['#f0bc2c','#f7d864','#d98f1c','#fbeaa0','#e8662e','#3f8fd0'],law:['#2458c4','#163a90','#4f8fe8','#7fc0ee','#cf3338','#e8c050'],heaven:['#e8b030','#c8401f','#2f55b8','#7a2f8a','#f2d060','#2f8a68']};
function glassPicture(kit){const c=document.createElement('canvas');c.width=1536;c.height=1024;const g=c.getContext('2d'),R=kit.rng('fraumuenster-glas');g.fillStyle='#111';g.fillRect(0,0,1536,1024);
 const cell=(k,fn)=>{const[x,y,w,h]=CELLS[k];g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.translate(x,y);fn(w,h);g.restore()},blob=(x,y,r,col,a=1)=>{g.globalAlpha=a;g.fillStyle=col;g.beginPath();const n=5+R()*3|0,t=R()*6;for(let i=0;i<n;i++){const q=t+i/n*6.283,s=r*(.6+R()*.6);g.lineTo(x+Math.cos(q)*s,y+Math.sin(q)*s)}g.closePath();g.fill();g.globalAlpha=1};
 for(const k in PAL)cell(k,(w,h)=>{const P=PAL[k];g.fillStyle=P[2];g.fillRect(0,0,w,h);
  for(let i=0;i<w*h/420;i++){const u=R(),x=R()*w,y=R()*h;blob(x,y,12+R()*30,P[u<.38?0:u<.66?1:u<.84?2:u<.95?3:4],.5+R()*.45)}
  // drifting islands of the contrasting colour and pale, cloud-like lights
  for(let i=0;i<w/16;i++){const x=R()*w,y=h*(.06+.9*R());for(let j=0;j<7;j++)blob(x+(R()-.5)*50,y+(R()-.5)*70,6+R()*14,P[4+(i%2)],.85)}
  for(let i=0;i<w/20;i++){const x=R()*w,y=R()*h;for(let j=0;j<5;j++)blob(x+(R()-.5)*46,y+(R()-.5)*30,5+R()*10,'#f8f3dc',.6)}
  if(k==='heaven'){for(let r=0;r<8;r++)for(let i=0;i<5;i++){const x=w*(.1+.2*i),y=h*(.2+.1*r);g.fillStyle=P[(r+i)%2?0:4];g.beginPath();g.ellipse(x,y,17,38,0,0,7);g.fill();g.fillStyle=P[(r*3+i)%4+1];g.beginPath();g.ellipse(x,y+10,11,24,0,0,7);g.fill();g.fillStyle='#f6dfae';g.beginPath();g.arc(x,y-24,9,0,7);g.fill()}}
  if(k==='christ'){g.strokeStyle='#e8d06a';g.lineWidth=16;g.globalAlpha=.6;g.beginPath();g.moveTo(w*.45,h);g.bezierCurveTo(w*.1,h*.7,w*.95,h*.5,w*.5,h*.12);g.stroke();g.globalAlpha=1}
  if(k==='zion'){g.fillStyle='#fdf3b4';for(let i=0;i<16;i++){const a=i/16*6.283;g.save();g.translate(w*.5,h*.2);g.rotate(a);g.fillRect(-4,18,8,42);g.restore()}}
  g.strokeStyle='#0b0d10';g.lineWidth=2.6;for(let i=0;i<h/70*(w/160);i++){let x=R()*w,y=R()*h;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(R()*w,y+(R()-.5)*200,R()*w,y+(R()-.5)*260,R()*w,y+(R()-.5)*240);g.stroke()}
  g.lineWidth=5;for(let y=0;y<h;y+=h/11){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}});
 cell('rose',(w,h)=>{const P=['#2458c4','#e8b838','#c8342a','#46a8d8','#f4e4a0','#6a3fa8'];for(let i=0;i<420;i++){const a=R()*6.283,r=Math.sqrt(R())*w*.52;blob(w/2+Math.cos(a)*r,h/2+Math.sin(a)*r,7+R()*13,P[(r/w*7+R()*1.4|0)%6],.8)}});
 // Felt memory of the founding legend: the stag with shining antlers that showed the way to the meadow by the lake
 cell('fresco',(w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#5e7f94');q.addColorStop(.5,'#c9b98e');q.addColorStop(.62,'#6f8a62');q.addColorStop(1,'#a98a5c');g.fillStyle=q;g.fillRect(0,0,w,h);for(let i=0;i<260;i++)blob(R()*w,R()*h,5+R()*16,['#d8c79b','#7d8f77','#9a6a4a','#5f7d8a'][R()*4|0],.16);
  g.fillStyle='#4d5f46';for(const x of[20,55,235,268]){g.beginPath();g.ellipse(x,150,20,70,0,0,7);g.fill();g.fillRect(x-3,200,6,70)}
  g.fillStyle='#7b4a2c';g.beginPath();g.ellipse(140,262,46,23,0,0,7);g.fill();for(const x of[103,117,162,176])g.fillRect(x,270,7,66);g.beginPath();g.moveTo(165,258);g.lineTo(188,196);g.lineTo(206,196);g.lineTo(188,268);g.fill();g.beginPath();g.ellipse(205,196,19,9,.35,0,7);g.fill();
  g.strokeStyle='#ffe9a0';g.lineWidth=4;for(const s of[-1,1]){g.beginPath();g.moveTo(195,188);g.quadraticCurveTo(195+s*30,165,195+s*22,128);for(const t of[.35,.65]){g.moveTo(195+s*20,188-t*50);g.lineTo(195+s*(8+t*30)+s*14,170-t*60)}g.stroke()}
  g.fillStyle='#fff2be';for(const x of[173,217]){g.beginPath();g.arc(x,124,5,0,7);g.fill()}});
 cell('plain',(w,h)=>{for(let j=0;j<11;j++)for(let i=0;i<10;i++){g.fillStyle=['#6b6d63','#5f655f','#77735f','#666a68'][R()*4|0];g.fillRect(i*29,j*20,28,19)}});
 cell('sign',(w,h)=>{g.fillStyle='#e9e5d6';g.fillRect(0,0,w,h);g.fillStyle='#23303a';g.font='600 34px "Helvetica Neue",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('Kreuzgang',w/2,h/2+2)});
 return c}

export default{id:'fraumuenster',name:'Fraumünster',x:278,z:373,y:Y0,rot:0,radius:1800,hide:[{id:'13544A1E'},{id:'F5046C11'}],clear:[{x:291.8,z:323,r:4.2}],
build(ctx,kit){const{THREE}=kit,b=new kit.Builder(),PI=Math.PI,Q=[],hands=[];
 const out=(x,y,w,h,k='gothic',g=0)=>{const W=w/2+g,p=[[x-W,y-g],[x+W,y-g]];if(k==='flat')p.push([x+W,y+h+g],[x-W,y+h+g]);
  else if(k==='round')for(let i=0;i<=12;i++){const a=i/12*PI;p.push([x+Math.cos(a)*W,y+h-w/2+Math.sin(a)*W])}
  else{const s=y+h-w*.95,H=(w*.95+g)/Math.sin(PI/3)/(2*W);for(let i=0;i<=6;i++){const a=i/6*PI/3;p.push([x-W+Math.cos(a)*2*W,s+Math.sin(a)*2*W*H])}for(let i=5;i>=0;i--){const a=i/6*PI/3;p.push([x+W-Math.cos(a)*2*W,s+Math.sin(a)*2*W*H])}}return p};
 const disc=(x,y,r,n=28)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*2*PI)*r,y+Math.sin(i/n*2*PI)*r]);
 // a piece of the glass picture, facing +z
 const pic=(k,x,y,z,w,h,lit=1)=>{const[cx,cy,cw,ch]=CELLS[k],P=[[x-w/2,y],[x+w/2,y],[x+w/2,y+h],[x-w/2,y+h]].map(p=>new THREE.Vector3(p[0],p[1],z).applyMatrix4(b.m)),u=[(cx+1)/1536,(cx+cw-1)/1536],v=[1-(cy+ch-1)/1024,1-(cy+1)/1024],T=[[u[0],v[0]],[u[1],v[0]],[u[1],v[1]],[u[0],v[1]]],n=new THREE.Vector3(0,0,1).transformDirection(b.m);for(const i of[0,1,2,0,2,3])Q.push({p:P[i],t:T[i],n,lit})};
 // wall facing +z with deep openings [x,y,w,h,kind,opts]
 const wall=(x0,x1,y0,y1,ops=[],d=.8,top)=>{b.slab(top||[[x0,y0],[x1,y0],[x1,y1],[x0,y1]],0,d,S,'ashlar',ops.map(o=>o[4]==='disc'?disc(o[0],o[1],o[2]/2):out(...o.slice(0,5))));for(const o of ops)open(o,d)};
 const open=([x,y,w,h,k,o={}],d)=>{if(k==='disc'){const r=w/2;pic(o.pic,x,y-r,-.5,w,w);b.slab(disc(x,y,r+.35),.1,.16,S2,'stone',[disc(x,y,r)]);b.torus(x,y,-.2,r*.36,.07,S2,'stone',20);for(let i=0;i<8;i++){const a=i/8*2*PI+PI/8;b.tube([[x+Math.cos(a)*r*.36,y+Math.sin(a)*r*.36,-.2],[x+Math.cos(a)*r,y+Math.sin(a)*r,-.2]],.06,S2,'stone',5)}return}
  if(o.portal)return portal(x,y,w,h,k,o);
  if(o.pic)pic(o.pic,x,y-.05,-.5,w+.1,h+.1);else if(o.dark)b.slab(out(x,y,w,h,k,.04),-.5,.08,DK,'matte');else pic('plain',x,y-.05,-.45,w+.1,h+.1,.6);
  b.slab(out(x,y,w,h,k,o.rim||.2),.08,.14,S2,'stone',[out(x,y,w,h,k)]);b.slab(out(x,y,w,h,k),-.14,.14,S3,'stone',[out(x,y+.1,w-.24,h-.24,k)]);
  if(o.dark)for(let i=0,n=Math.floor((h-w*.6)/.45);i<n;i++)b.at(x,y+.3+i*.45,-.36,0,()=>b.box(0,0,0,w-.12,.05,.34,'#69685c','matte'),1,.6);
  const n=o.lights||1,lw=w/n,s=y+h-w*.95;if(n>1){for(let i=1;i<n;i++)b.box(x-w/2+i*lw,y,-.3,.13,s-y+(n===2?.1:lw*.35),.2,S2,'stone');
   for(let i=0;i<n;i++){const c=x-w/2+(i+.5)*lw;b.slab(out(c,s-lw*.95,lw,lw*1.35,k),-.24,.12,S2,'stone',[out(c,s-lw*.9,lw-.24,lw*1.15,k)])}
   const R=w*(n===2?.19:.17);b.torus(x,s+w*.5,-.3,R,.075,S2,'stone',16);if(n>2){for(const q of[-1,1])b.torus(x+q*w*.215,s+w*.24+.16,-.3,R*.8,.065,S2,'stone',14);for(let i=0;i<4;i++){const a=i*PI/2;b.torus(x+Math.cos(a)*R*.45,s+w*.5+Math.sin(a)*R*.45,-.3,R*.4,.04,S2,'stone',10)}}}
  if(!o.dark&&!o.pic)for(let i=1,m=Math.round((s-y)/1.1);i<=m;i++)b.box(x,y+(s-y)*i/(m+.4),-.44,w,.04,.05,'#1b2124');
  b.box(x,y-.26,.03,w+.5,.22,.4,S2,'stone')};
 // stepped portal: arches one behind the other, colonnettes, oak doors with iron straps
 const portal=(x,y,w,h,k,o)=>{const N=o.steps||4;for(let i=0;i<N;i++){const a=w-i*.5,H=h-i*.32,z=.12-i*.3;b.slab(out(x,y,a+(i?.04:.5),H+(i?.03:.3),k),z,.3,i%2?S3:S2,'stone',[out(x,y+.01,a-.5,H-.32,k)]);if(i<N-1)for(const s of[-1,1])b.column(x+s*(a/2-.24),y,z-.02,.085,H-a*(k==='round'?.5:.95),S2)}
  const a=w-N*.5,H=h-N*.32,z=.12-N*.3,s=H-a*(k==='round'?.5:.95);b.slab(out(x,y,a+.1,H+.05,k),z-.12,.1,S3,'stone');b.box(x,y+s-.12,z,a+.1,.26,.3,S2,'stone');b.torus(x,y+s+a*.36,z-.1,a*.17,.05,S2,'stone',14);
  for(const q of[-1,1]){b.box(x+q*a/4,y,z-.08,a/2-.03,s-.12,.1,OAK,'wood');for(const t of[.18,.5,.82])b.box(x+q*a/4,y+(s-.12)*t,z-.01,a/2-.12,.07,.05,'#24272a','matte');b.sphere(x+q*.12,y+1.1,z+.02,.05,GOLD,'gold',6)}};
 const band=(x0,x1,y,h=.28,o=.3,c=S2)=>b.box((x0+x1)/2,y,o/2-.1,x1-x0,h,o+.2,c,'stone');
 const frieze=(x0,x1,y,step=.75)=>{const n=Math.max(1,Math.round((x1-x0)/step)),s=(x1-x0)/n,p=[[x0,y+.6]];for(let i=0;i<n;i++){const c=x0+s*(i+.5),r=s*.36;p.push([c-s/2,y]);for(let j=0;j<=6;j++){const a=PI-j/6*PI;p.push([c+Math.cos(a)*r,y+.1+Math.sin(a)*r])}}p.push([x1,y],[x1,y+.6]);b.slab(p,.18,.22,S2,'stone')};
 // buttress on a wall facing +z: two set-backs with sloping caps
 const but=(x,y1,d=1.1,w=.95)=>{const m=y1*.58;b.box(x,-4,d/2,w,m+4,d,S,'ashlar').box(x,m,d*.31,w*.98,y1-m,d*.62,S,'ashlar').box(x,-4,d/2+.06,w+.16,5,d+.12,S3,'ashlar');
  for(const[y,z0,z1]of[[m,d,d*.62],[y1,d*.62,0]]){const a=w/2+.06,q=z0+.1,h=(z0-z1)*1.15;b.face([[x-a,y,q],[x+a,y,q],[x+a,y+h,z1],[x-a,y+h,z1]],S2,'stone').face([[x+a,y,q],[x+a,y,z1],[x+a,y+h,z1]],S2,'stone').face([[x-a,y,z1],[x-a,y,q],[x-a,y+h,z1]],S2,'stone')}};
 const side=(d,x,z,fn)=>b.at(x,0,z,[0,PI/2,PI,-PI/2][d],fn);   // 0 south 1 east 2 north 3 west; local x = u, -w, -u, w
 const finial=(x,y,z,s=1)=>b.at(x,y,z,0,()=>{b.box(0,0,0,.34,.5,.34,S2,'stone').spire(0,.5,0,.26,1.5,S2,'stone',4);for(const t of[.9,1.5])b.sphere(0,t,0,.2,S2,'stone',6)},s);
 const coping=(x0,y0,x1,y1,z,d)=>{const l=Math.hypot(x1-x0,y1-y0),a=Math.atan2(y1-y0,x1-x0);b.at((x0+x1)/2,(y0+y1)/2,z,0,()=>b.box(0,-.05,0,l+.2,.3,d,S2,'stone'),1,0,a)};

 b.at(0,0,.35,ROT,()=>{
  // ---------- nave: tall middle, lower aisles
  b.gable(-9.8,20.3,0,39.2,6.95,13.5,TILE,'tile',.5);
  for(const d of[0,2]){const s=d?-1:1,X=d?[-.6,26.8]:[-26.8,.6],bay=27.4/5;
   side(d,0,s*6.75,()=>{wall(X[0],X[1],10,20.3,[0,1,2,3,4].map(i=>[X[0]+bay*(i+.5),15.3,2,3.7,'gothic',{lights:2}]));frieze(X[0],X[1],19.55);band(X[0],X[1],20.1,.25,.45)});
   side(d,0,s*11.1,()=>{wall(X[0],X[1],-4,10.1,[0,1,2,3,4].map(i=>[X[0]+bay*(i+.5),3.6,2.3,5.2,'gothic',{lights:2}]));b.box((X[0]+X[1])/2,-4,.1,27.4,5.6,.36,S3,'ashlar');band(X[0],X[1],1.6,.2,.42);band(X[0],X[1],9.75,.35,.5);for(let i=1;i<5;i++)but(X[0]+bay*i,8.6);
    b.face([[X[0],9.98,.6],[X[1],9.98,.6],[X[1],14.3,-4.4],[X[0],14.3,-4.4]],TILE,'tile');b.box((X[0]+X[1])/2,14.2,-4.3,27.4,.16,.3,CU2,'copper')})}
  // ---------- west front onto Fraumünsterstrasse
  side(3,-30.2,0,()=>{const g=27.35;wall(0,0,0,0,[[0,8.7,5.6,10.4,'gothic',{lights:4,rim:.4}],[0,1.05,4.4,5.6,'gothic',{portal:1,steps:5}]],1.2,[[-6.75,-4],[6.75,-4],[6.75,20.3],[0,g],[-6.75,20.3]]);b.slab(out(0,22.1,1,2.3,'gothic'),.06,.1,DK,'matte');b.slab(out(0,22.1,1,2.3,'gothic',.2),.05,.1,S2,'stone');
   for(const s of[-1,1]){coping(s*7.2,20,0,g+.35,-.5,1.5);b.at(s*6.6,0,0,0,()=>but(0,14.6,1,1.3));b.box(s*6.9,19.7,-.45,.9,.9,1.4,S2,'stone');finial(s*6.9,20.6,-.45,1.1);
    b.at(s*8.95,0,-.5,0,()=>{wall(-2.15,2.15,-4,15.5,[[0,3.4,1.5,6.8,'gothic',{lights:2}]]);b.slab(out(0,12.2,1.1,1.7,'gothic'),.04,.1,S3,'stone');band(-2.3,2.3,15.4,.4,.45);band(-2.15,2.15,11,.24,.3);b.box(0,-4,.1,4.3,5.6,.36,S3,'ashlar');but(s*1.95,11,.9,.8)})
    b.box(s*4.6,-4,.12,4,5.6,.3,S3,'ashlar')}
   finial(0,g+.3,-.5,1.5);band(-6,6,7.7,.3,.4);
   // steep gable over the door
   b.face([[-2.9,5.1,.5],[-2.45,5.1,.5],[0,8.15,.5],[0,8.7,.5]],S2,'stone').face([[2.45,5.1,.5],[2.9,5.1,.5],[0,8.7,.5],[0,8.15,.5]],S2,'stone');for(const s of[-1,1]){coping(s*2.95,5,0,8.65,.3,.6);b.box(s*2.7,-4,.35,.5,9,.6,S2,'stone');finial(s*2.7,5,.35,.9)}finial(0,8.6,.3,1.05);
   for(let i=0;i<3;i++)b.box(0,-1.2,.6+(2-i)*.2,5.6+(2-i)*.8,1.97+i*.14,1.2+(2-i)*.4,S2,'stone')});
  for(const s of[-1,1]){side(s>0?0:2,-28.35*1,s*11.1,()=>{wall(-1.6,1.6,-4,15.5,[[0,3.4,1.2,6.8,'gothic']]);band(-1.7,1.75,15.4,.4,.45);b.box(0,-4,.1,3.2,5.6,.36,S3,'ashlar')});side(s>0?0:2,0,s*6.75,()=>{const X=s>0?[-30.1,-26.8]:[26.8,30.1];wall(...X,10,20.3);frieze(...X,19.55);band(...X,20.1,.25,.45)});side(1,-26.8,s*8.95,()=>wall(-2.15,2.15,9,15.5,[],.5));b.at(-28.35,15.75,s*8.95,0,()=>b.hip(0,0,0,3.3,2.1,4.4,TILE,'tile',.15,.2))}
  // ---------- transept
  b.at(9.6,20.05,-.35,PI/2,()=>b.hip(0,0,0,28.1,7.2,18,TILE,'tile',.45,15));
  side(2,0,-14.4,()=>{wall(-11.3,-.6,-4,20.1,[[-6,7.6,4.6,10.4,'gothic',{lights:3,pic:'heaven',rim:.4}],[-6,.5,3.6,4.9,'round',{portal:1,steps:4}]]);b.box(-9.6,-4,.1,3.4,5.8,.36,S3,'ashlar').box(-2.4,-4,.1,3.4,5.8,.36,S3,'ashlar');but(-1.15,15.6,1.1,1.1);but(-10.6,15.6,1.1,1.1);frieze(-11.1,-.6,19.2);band(-11.1,-.5,19.8,.3,.45);band(-10,-1.7,6.2,.26,.32);b.box(-6,-2,.75,4.6,2.44,1.3,S2,'stone').box(-6,-2,1,5.4,2.28,1.7,S2,'stone')});
  side(3,.6,0,()=>{wall(-14.4,-6.7,-4,20.1,[[-12.75,11.8,.9,4.4,'round']]);wall(6.7,13.7,-4,20.1,[[12.3,14.6,.9,3.6,'round']]);for(const X of[[-14.4,-6.7],[6.7,13.7]]){frieze(...X,19.2);band(...X,19.8,.3,.45)}});
  side(0,0,13.7,()=>{wall(.6,18.6,-4,20.1,[[9.6,14.7,4.6,0,'disc',{pic:'rose'}],[3.2,8.5,1.3,8,'round'],[16,4.5,1.3,11,'round']]);frieze(.6,18.6,19.2);band(.6,18.7,19.8,.3,.45);for(const x of[1.2,6,13.2,18])b.box(x,-4,.05,.8,23.3,.32,S,'ashlar')});
  side(1,18.6,0,()=>{wall(-13.7,-8.2,-4,20.1,[[-11,4.8,1.3,10,'round']]);frieze(-13.7,-8.2,19.2);band(-13.8,-8.2,19.8,.3,.45);b.box(-11,-4,.1,5.4,6,.36,S3,'ashlar')});
  // ---------- choir with the five coloured windows
  {const e=.45,E=18.75,k=E-.35,r=27.2,W=8.25+e,U=29.6+e;b.face([[9,k,W],[U,k,W],[23.2,r,0],[9,r,0]],TILE,'tile').face([[U,k,-W],[9,k,-W],[9,r,0],[23.2,r,0]],TILE,'tile').face([[U,k,W],[U,k,-W],[23.2,r,0]],TILE,'tile');b.box(16.4,r-.08,0,13.6,.16,.3,TILE,'tile');finial(23.2,r-.2,0,.8)}
  side(1,29.6,0,()=>{wall(-8.25,8.25,-4,18.6,[[-4.1,4.9,1.8,10.4,'round',{pic:'zion',rim:.35}],[0,4.6,2.1,12.2,'round',{pic:'christ',rim:.35}],[4.1,4.9,1.8,10.4,'round',{pic:'jacob',rim:.35}]]);frieze(-7.4,7.4,17.6);band(-8.3,8.3,18.2,.34,.45);b.box(0,-4,.12,16.6,6.4,.4,S3,'ashlar');band(-8.3,8.3,2.4,.26,.46);for(const x of[-7.75,-2.05,2.05,7.75])b.box(x,2.4,.1,Math.abs(x)>5?1.1:.5,15.2,.36,S,'ashlar')});
  side(0,0,8.25,()=>{wall(18.6,29.6,-4,18.6,[[24.4,4.9,1.8,10.4,'round',{pic:'law',rim:.35}]]);frieze(18.8,29,17.6);band(18.6,29.7,18.2,.34,.45);b.box(24.1,-4,.12,11,6.4,.4,S3,'ashlar');b.box(29.1,-4,.1,1,22,.36,S,'ashlar')});
  side(2,0,-8.25,()=>{wall(-29.6,-18.4,-4,18.6,[[-24.4,11.9,1.8,5.4,'round',{pic:'prophets',rim:.35}]]);frieze(-29,-18.8,17.6);band(-29.7,-18.7,18.2,.34,.45);b.box(-29.1,-4,.1,1,22,.36,S,'ashlar')});
  // sacristy beside the tower
  side(2,0,-14.6,()=>{wall(-25.8,-18.4,-4,10.1,[[-20.6,3.6,1.2,3.4,'round'],[-23.7,3.6,1.2,3.4,'round']]);band(-25.9,-18.6,9.8,.35,.45);b.box(-22.2,-4,.1,7.2,6,.36,S3,'ashlar')});
  side(1,25.8,0,()=>{wall(8.2,14.6,-4,10.1,[[11.4,3.6,1.2,3.4,'round']]);band(8.2,14.7,9.8,.35,.45);b.box(11.4,-4,.1,6.5,6,.36,S3,'ashlar')});
  b.face([[26.2,10,-15],[18.4,10,-15],[18.4,11.7,-8.2],[26.2,11.7,-8.2]],TILE,'tile').face([[26.2,10,-8.2],[26.2,10,-15],[26.2,11.7,-8.2]],S,'stone');

  // ---------- tower: plain shaft, belfry, four clock gables and the needle
  b.at(14.9,0,-10.35,()=>{const H=3.8;
   for(let d=0;d<4;d++)side(d,[0,H,0,-H][d],[H,0,-H,0][d],()=>{
    wall(0,0,0,0,[[0,23.2,.7,2.6,'round',{dark:1}],[-1.55,30.7,1.75,5.7,'gothic',{dark:1,rim:.22}],[1.55,30.7,1.75,5.7,'gothic',{dark:1,rim:.22}]],.75,[[-H,-4],[H,-4],[H,37.9],[0,45.3],[-H,37.9]]);
    if(d>1)b.slab(out(0,13.2,.5,2.2,'round'),.03,.1,DK,'matte');
    for(const s of[-1,1])b.box(s*(H-.4),-4,.06,.8,41.5,.3,S,'ashlar');b.box(0,-4,.16,H*2+.4,6.2,.4,S3,'ashlar');for(const y of[2.2,11.6,20.6,29.4])band(-H-.2,H+.2,y,.32,.36);frieze(-3,3,28.7,.7);band(-H-.3,H+.3,37.35,.42,.5);
    for(const s of[-1,1])coping(s*4.15,37.6,0,45.65,-.05,.7);b.sphere(0,46.1,-.05,.24,GOLD,'gold',8).box(0,45.5,-.05,.16,.5,.16,S2,'stone');
    // clock face with Roman numerals
    const R=1.85,Y=39.95;b.slab(disc(0,Y,R+.14,36),.2,.18,GOLD,'gold');b.slab(disc(0,Y,R,36),.25,.1,'#1f3f74','paint');b.torus(0,Y,.26,R*.62,.03,GOLD,'gold',30);
    const N=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'];N.forEach((t,i)=>b.at(0,Y,.27,0,()=>{const h=R*.27,wd={I:.09,V:.2,X:.2},W=[...t].reduce((a,c)=>a+wd[c],0);let x=-W/2;for(const c of t){const m=x+wd[c]/2;x+=wd[c];const L=(x0,x1)=>{const a=Math.atan2(x1-x0,h);b.at((x0+x1)/2,R*.8,0,0,()=>b.box(0,-h/2,0,.052,h,.03,GOLD,'gold'),1,0,-a)};c==='I'?L(m,m):c==='V'?(L(m,m-.065),L(m,m+.065)):(L(m-.07,m+.07),L(m+.07,m-.07))}},1,0,-i*PI/6));
    hands.push(b.m.clone().multiply(new THREE.Matrix4().makeTranslation(0,Y,.32)))});
   for(const a of[0,PI/2])b.at(0,0,0,a,()=>b.gable(0,37.95,0,7.4,7.25,7.4,CU2,'copper',.12));
   const P=[[3.75,40.2],[2.95,45.2],[1.98,55],[1,65],[.1,75.3]],v=(r,y,i)=>{const a=(i+.5)*PI/4;return[Math.sin(a)*r,y,Math.cos(a)*r]};
   for(let j=1;j<P.length;j++)for(let i=0;i<8;i++)b.face([v(...P[j-1],i),v(...P[j-1],i+1),v(...P[j],i+1),v(...P[j],i)],i%2?CU:'#76a99e','copper');
   for(let i=0;i<8;i++)b.tube(P.map(p=>v(p[0]+.02,p[1],i)),.07,CU2,'copper',5);
   b.cyl(0,75,0,.13,.05,2.6,CU2,'copper',8).sphere(0,75.7,0,.42,GOLD,'gold',12).box(0,76.7,0,.9,.09,.09,GOLD,'gold').box(0,76.35,0,.09,1.2,.09,GOLD,'gold')});

  // ---------- cloister between church and Stadthaus
  const PL='#cdc6b0';
  side(3,-29.8,0,()=>{wall(11.2,21.6,-4,11.2,[[13.4,.85,3.1,3.9,'round',{portal:1,steps:3}],...[16.3,18.2,20.1].map(x=>[x,2,1.2,2.6,'round']),...[12.6,14.2,17.4,19,20.6].map(x=>[x,6.6,1,2.5,'round'])]);band(11.2,21.6,5.4,.28,.32);frieze(11.2,21.6,10.4);band(11.2,21.7,10.95,.3,.45)});
  side(1,-17.6,0,()=>wall(-21.6,-11.2,-4,11.2,[-19.5,-17,-14.5].map(x=>[x,6.8,1.1,2.5,'round'])));b.at(-23.7,11.2,16.4,0,()=>b.hip(0,0,0,12.2,2.9,10.4,TILE,'tile',.4));
  side(0,0,21.6,()=>wall(-29.8,-17.6,-4,11.2,[],.5));
  const gal=(d,w,y,x0,x1)=>side(d,0,w,()=>{b.at((x0+x1)/2,0,0,0,()=>{const n=9,L=x1-x0;b.arcade(0,.7,0,n,L/n,3.7,.45,S2,'stone',.2);b.box(0,-4,-.2,L,4.72,.5,S3,'ashlar');b.face([[-L/2,4.3,.5],[L/2,4.3,.5],[L/2,y,-2.9],[-L/2,y,-2.9]],TILE,'tile');for(let i=0;i<=n;i++)b.column(-L/2+i*L/n,.7,.02,.11,2.1,S2);b.box(0,-2,-1.5,L,1.9,3,'#9c978a','stone')})});
  gal(0,14,5.9,-17.4,8.4);gal(2,20.2,6.6,-8.4,17.4);side(2,0,23,()=>wall(-8.6,17.6,-4,6.6,[],.4));b.box(-4.5,-3,17.1,25.8,2.75,6,'#7c8a5a','matte');
  for(let i=0;i<7;i++)pic('fresco',-15+i*3.6,1,11.35,2.6,3.6,.12);
  // memorial of copper blocks for Katharina von Zimmern, the last abbess
  for(let j=0;j<9;j++)for(let i=0;i<4;i++)b.box(-4+(i%2-.5)*.62,-.25+j*.27,17.1+((i>>1)-.5)*.62,.6,.255,.6,(i+j)%3?'#8a5a3c':'#9c6a48','metal');
  side(1,13.3,0,()=>{b.slab([[-23.3,-4],[-13.75,-4],[-13.75,10.8],[-23.3,10.8]],0,.8,S,'ashlar',[out(-18.6,.1,3,4.2,'round'),...[-21.7,-15.5].map(x=>out(x,1.7,1.2,2.4,'round')),...[-21.7,-19.4,-17.7,-15.5].map(x=>out(x,6.5,1,2.5,'round'))]);for(const x of[-21.7,-15.5])open([x,1.7,1.2,2.4,'round'],.8);for(const x of[-21.7,-19.4,-17.7,-15.5])open([x,6.5,1,2.5,'round'],.8);
   b.slab(out(-18.6,.1,3,4.2,'round',.35),.1,.18,S2,'stone',[out(-18.6,.1,3,4.2,'round')]);for(const s of[-1,1])b.box(-18.6+s*1.75,-.5,-2.2,.3,5.4,2.9,PL,'matte');b.box(-18.6,4.6,-2.2,3.8,.2,2.9,PL,'matte').box(-18.6,-3,-1.8,3.3,3.1,3.8,'#9c978a','stone');b.box(-18.6,0,-3.75,3.8,4.7,.1,PL,'matte');pic('fresco',-18.6,.75,-3.66,2.5,3.6,.55);b.sphere(-18.6,4.1,-1.9,.2,'#ffd9a0','glow',10);
   for(let i=0;i<5;i++)b.box(-18.6,-2,.15+(4-i)*.17,3.6,1.46+i*.15,.3+(4-i)*.34,S2,'stone');b.box(-16.3,1.9,.06,1.35,.34,.05,DK,'matte');pic('sign',-16.3,1.92,.1,1.3,.29,.1);frieze(-23.3,-13.75,10);band(-23.4,-13.75,10.55,.3,.45);band(-23.3,-13.75,5.3,.28,.32)});
  b.at(10.9,10.8,18.6,PI/2,()=>b.hip(0,0,0,9.4,3,4.9,TILE,'tile',.35));side(3,8.4,0,()=>wall(14,23.3,-4,10.8,[16,18.6,21].map(x=>[x,6.6,1,2.4,'round']),.5));side(0,0,23.3,()=>wall(8.4,13.3,-4,10.8,[],.4));
 });

 // ---------- Münsterhof: the wide bronze-coloured bowl, and somewhere to sit
 b.at(13.8,0.04,-50,()=>{b.cyl(0,-.6,0,3.5,3.5,.63,'#8f8c84','stone',40).lathe(0,0,0,[[1.15,.03],[1.25,.18],[2.1,.36],[2.75,.6],[3,.86],[3,.93],[2.9,.93],[2.8,.8]],BRZ,'metal',48).cyl(0,.6,0,2.75,2.86,.25,'#9fc3cb','metal',48);
  b.cyl(0,.8,0,.2,.15,.75,BRZ,'metal',14).sphere(0,1.55,0,.17,BRZ,'metal',12);b.ring(4,0,()=>{b.tube([[0,1.35,.1],[0,1.42,.5],[0,1.32,.62]],.035,BRZ,'metal',6).tube([[0,1.31,.62],[0,1.12,.74],[0,.86,.8]],.022,'#d9eef2','metal',5).torus(0,0,0,.001,.001,BRZ,'metal',3)});
  for(const r of[.95,1.5])b.at(0,.86,0,0,()=>b.torus(0,0,0,r,.014,'#cfe4e8','metal',36),1,PI/2)});
 const chair=(x,z,a,c)=>b.at(x,0,z,a,()=>{b.box(0,.44,0,.42,.035,.42,c,'metal');for(const s of[-1,1]){b.tube([[s*.19,0,.2],[s*.19,.45,.18]],.014,c,'metal',4).tube([[s*.19,0,-.24],[s*.19,.45,-.18],[s*.18,.84,-.25]],.014,c,'metal',4)}for(let i=0;i<3;i++)b.box(0,.58+i*.1,-.21-i*.014,.38,.06,.02,c,'metal')});
 const R=kit.rng('hof');b.at(19.6,0.04,-50,()=>{for(let i=0;i<4;i++)b.at((i%2)*.9-.4,0,-6+i*3.9,()=>{b.cyl(0,-.1,0,.24,.22,.14,'#3b4144','metal',12).cyl(0,0,0,.025,.025,.73,'#3b4144','metal',8).cyl(0,.72,0,.36,.36,.03,'#d8d4c8','matte',18);for(let k=0;k<3;k++){const a=k*2.1+R();chair(Math.sin(a)*.72,Math.cos(a)*.72,a+PI,'#4d6a5b')}
   if(i%2){b.cyl(0,.7,0,.025,.025,1.95,'#c9c4b6','metal',6).geo(new THREE.ConeGeometry(1.6,.5,8),'#e8e0cc','matte',new THREE.Matrix4().makeTranslation(0,2.75,0))}})});
 for(const a of[2.6,3.3,4.4,5.4])b.at(13.8,0.04,-50,()=>chair(Math.sin(a)*4.4,Math.cos(a)*4.4,a+PI+.2,'#4d6a5b'));

 const G=b.build(),k=Object.keys(b.p).indexOf('ashlar');
 // Zurich's grey-green sandstone in squared courses; softly floodlit after dark
 G.children[k].material=kit.patch(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.93}),{color:`{float d=length(wp-cameraPosition),far=clamp(1.-d/75.,0.,1.);vec3 g=normalize(vec3(wn.x,0.,wn.z)+1e-5);vec2 q=vec2(dot(wp.xz-vec2(278.,373.),vec2(-g.z,g.x)),wp.y)/vec2(.98,.46);float row=floor(q.y);q.x+=h31(vec3(row,5.,9.))*.9;vec2 c=vec2(floor(q.x),row),f=fract(q);float t=h31(vec3(c,4.));diffuseColor.rgb*=.86+.15*t*(.35+.65*far)+.16*n3(wp*vec3(.6,.28,.6));diffuseColor.rgb*=mix(vec3(1.),vec3(1.06,1.,.88),step(.7,t)*far);vec2 e=min(f,1.-f)*vec2(.98,.46);diffuseColor.rgb*=1.-.28*far*(1.-smoothstep(.006,.022,min(e.x,e.y)));diffuseColor.rgb*=.9+.1*smoothstep(2.,10.,wp.y);}`,emit:'totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.8,.52)*uNight*(.12+.16*smoothstep(14.,42.,wp.y));'});
 // the coloured glass
 const t=new THREE.CanvasTexture(glassPicture(kit));t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const g=new THREE.BufferGeometry(),F=(a,n)=>new THREE.BufferAttribute(new Float32Array(a),n);
 g.setAttribute('position',F(Q.flatMap(q=>q.p.toArray()),3));g.setAttribute('normal',F(Q.flatMap(q=>q.n.toArray()),3));g.setAttribute('uv',F(Q.flatMap(q=>q.t),2));g.setAttribute('color',F(Q.flatMap(q=>[q.lit,q.lit,q.lit]),3));
 const m=kit.patch(new THREE.MeshStandardMaterial({map:t,roughness:.35,vertexColors:true}),{color:'vec3 pane_=diffuseColor.rgb;diffuseColor.rgb=pane_/max(vColor.r,.01)*mix(.95,.6,step(.9,vColor.r));',emit:'totalEmissiveRadiance+=pane_*(.16+1.5*uNight);'});
 G.add(new THREE.Mesh(g,m));
 // one shared mesh for all eight clock hands
 const sh=new THREE.Shape([[-.045,-.2],[.045,-.2],[.075,.62],[0,1],[-.075,.62]].map(p=>new THREE.Vector2(...p))),H=new THREE.InstancedMesh(new THREE.ShapeGeometry(sh),new THREE.MeshStandardMaterial({color:GOLD,metalness:.6,roughness:.35,emissive:'#6b4a10'}),8),M=new THREE.Matrix4(),Z=new THREE.Matrix4();H.frustumCulled=false;G.add(H);
 let last=-1;G.userData.time=()=>{const d=window.__cfg?.clock?new Date(window.__cfg.clock):new Date(),s=d.getHours()*60+d.getMinutes();if(s===last)return;last=s;hands.forEach((h,i)=>[[s/720,1.12,1.5,0],[s%60/60,1.62,1,.03]].forEach(([a,l,w,z],j)=>H.setMatrixAt(i*2+j,M.copy(h).multiply(Z.makeRotationZ(-a*2*PI).setPosition(0,0,z)).scale(new THREE.Vector3(w,l,1)))));H.instanceMatrix.needsUpdate=true};G.userData.time();
 return G},
update(dt,ctx,obj){obj?.userData.time?.()}};
