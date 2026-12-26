// Flussbad Oberer Letten and its surroundings: timber sun decks and sand courts on the right bank of the canal, the bathing platform with
// the 2 m diving tower in front of the bath house of 1952 on the dam, the arches of the Kornhausbrücke, the intake of the Letten power station.
// Local frame: x runs up the canal (south-east), +z points over the water towards the dam, y = metres above the lake.
import {ladder,parasol,lounger,bulbs,patchSnow,lifebuoy,seasonal} from './frauenbad.js';
const PI=Math.PI,O=[-254.2,-1441.3],ROT=-.766,Cs=Math.cos(ROT),Sn=Math.sin(ROT),world=(x,z)=>[O[0]+x*Cs+z*Sn,O[1]-x*Sn+z*Cs];
const PL=['#b08a5e','#a68158','#ba966b','#9c7a55'],CO='#bcb8ad',CO2='#a9a59a',YE='#f2c230',ST='#59636a',SNOW='#e9eff4';
const DX0=20,DX1=128,RL=2,TOP=2.6,WD=[30,71,108],BAR=66,HUT=47;
const boards=(b,x0,x1,z0,z1,y,R,seg=5.4,st=.36)=>{const n=Math.max(1,Math.round((x1-x0)/seg)),s=(x1-x0)/n,m=Math.round((z1-z0)/st),d=(z1-z0)/m;for(let j=0;j<m;j++)for(let i=0;i<n;i++)b.box(x0+s*(i+.5),y-.06,z0+d*(j+.5),s-.02,.06,d-.03,PL[R()*4|0],'wood')};
const post=(b,x,y,z,h,c=ST,r=.04)=>b.cyl(x,y,z,r,r,h,c,'metal',8);

function decks(b,R){
 // broad deck on the lawn, three seat steps down to the canal path
 b.box((DX0+DX1)/2,1.1,-7.5,DX1-DX0-.1,1.42,6.9,'#5d4a35','wood');boards(b,DX0,DX1,-11,-4,TOP,R);
 [[-4,2.36],[-3.15,2.1],[-2.3,1.82]].forEach(([z,y])=>{b.box((DX0+DX1)/2,.5,z+.42,DX1-DX0-.06,y-.57,.8,'#6b543a','wood');boards(b,DX0,DX1,z,z+.86,y,R,5.4,.42)});
 // timber ramps at both ends of the deck
 for(const[e,q]of[[DX0,-1],[DX1,1]])b.at(e+q*RL/2,TOP-RL*.15-.1,-8.6,0,()=>b.box(0,0,0,Math.hypot(RL,RL*.3)+.02,.09,4.7,PL[1],'wood'),1,0,-q*Math.atan(.3));
 // bathing jetties outside the quay wall
 for(const x of WD){for(const s of[-6.5,-2.2,2.2,6.5])for(const z of[5,8])b.cyl(x+s,-2.2,z,.12,.12,2.2,'#4f4231','wood',8);b.box(x,-.2,6.4,14,.16,3.9,'#5d4a35','wood');boards(b,x-7,x+7,4.4,8.4,.04,R,4.7);
  ladder(b,x-3.5,.04,8.4,0);ladder(b,x+3.5,.04,8.4,0);for(const s of[-6.8,6.8])b.tube([[x+s,0,4.6],[x+s,1,4.6],[x+s,1,8.2],[x+s,0,8.2]],.03,'#cfd5d6','metal')}
}
function hut(b){b.at(HUT,TOP,-7.6,()=>{ // the yellow lifeguard hut on its stilts
 for(const u of[-1,1])for(const v of[-1,1])b.box(u*1.05,0,v*1.05,.14,1.25,.14,'#8a6b47','wood');b.box(0,1.2,.3,2.7,.12,3.3,'#a68158','wood');
 b.box(0,1.32,-.2,2.2,.95,2.1,YE,'paint');for(const u of[-1,1])for(const v of[-1,1])b.box(u*1.03,2.27,-.2+v*.98,.14,.95,.14,YE,'paint');b.box(0,3.2,-.2,2.2,.12,2.1,YE,'paint');
 for(const v of[-1,1])b.box(0,2.27,-.2+v*.97,1.92,.93,.03,'#9fc4cc','pane');for(const u of[-1,1])b.box(u*1.02,2.27,-.2,.03,.93,1.8,'#9fc4cc','pane');
 for(let i=1;i<8;i++)b.box(-1.1+i*.275,1.34,.86,.025,.9,.02,'#d9a91f','paint');b.box(0,3.32,-.05,2.8,.1,2.9,'#f4f1e6','paint');
 b.railing([[-1.3,1.32,.95],[-1.3,1.32,1.88],[1.3,1.32,1.88],[1.3,1.32,.95]],.9,'#f4f1e6',1.3);
 for(const s of[-.3,.3])b.tube([[1.4+.9,0,s+1.4],[1.4,1.32,s+1.4]],.04,'#8a6b47','wood');for(let i=1;i<5;i++)b.box(2.3-i*.19,i*.27,1.4,.12,.04,.6,'#8a6b47','wood');
 lifebuoy(b,-.65,1.85,.93);b.text('BADMEISTER',.35,2.02,.9,{size:.17,color:'#22333b'});post(b,-1.25,3.3,-1.2,2.6,'#f4f1e6')})}
function bar(b){b.at(BAR,TOP,-9.7,()=>{const w=9; // bar made of a converted timber cabin, open to the water
 b.box(0,0,-1.1,w,2.7,.12,'#3d6b6e','wood');for(const s of[-1,1])b.box(s*(w/2-.06),0,0,.12,2.7,2.3,'#3d6b6e','wood');b.box(0,2.7,.25,w+.8,.14,3.3,'#e9e3d2','paint');
 b.box(0,0,1.05,w-.3,1.05,.12,'#b08a5e','wood').box(0,1.05,1.05,w-.1,.07,.6,'#d2b083','wood');for(let i=1;i<22;i++)b.box(-w/2+i*w/22,.02,1.12,.03,1,.02,'#8f6d48','wood');
 for(const y of[1.35,1.85])b.box(0,y,-.9,w-1.2,.05,.3,'#d2b083','wood');for(let i=0;i<44;i++)b.cyl(-3.7+(i%22)*.35,i<22?1.4:1.9,-.88,.04,.03,.26,['#3f7a4c','#b5532f','#d9b23b','#5a8fa6'][(i*7+(i>>2))%4],'paint',6);
 b.box(-2.9,1.12,.9,.7,.42,.45,'#c9ced0','metal').cyl(-2.9,1.54,.9,.1,.1,.06,'#33383a','matte',10);b.box(2.7,1.12,1,.5,.5,.1,'#2c3436','matte');
 b.box(0,2.62,.6,w-.6,.05,.1,'#ffdca0','glow');b.box(0,2.86,1.72,4.6,.72,.08,'#23464a','wood').text('KANALBAR',0,3.22,1.78,{size:.42,color:'#ffe9b8',glow:1.2});
 b.text('Kafi 4.50\nHolunderschorle 5.–\nGlace 3.–',3.15,.62,1.16,{size:.12,color:'#f5f2e8',bg:'#2b3331'})})}
function court(b,cx,season){b.at(cx,2.68,-10,()=>{ // 16 x 8 m sand court
 const w=20.6,d=11.6;if(!season){b.box(0,-.7,0,w,.74,d,'#dcc594','matte');for(const s of[-1,1])b.box(0,-.7,s*d/2,w+.3,.86,.2,'#8f7350','wood').box(s*w/2,-.7,0,.2,.86,d,'#8f7350','wood');for(const s of[-1,1]){post(b,0,0,s*4.9,2.55,'#e8e6dd',.06);b.cyl(0,.3,s*4.9,.13,.13,1.7,'#2f6fa8','matte',10)}return}
 for(const s of[-1,1])b.box(0,.05,s*4,16.05,.015,.06,'#2f6fa8').box(s*8,.05,0,.06,.015,8,'#2f6fa8');
 for(const y of[1.45,2.38])b.box(0,y,0,.03,.07,8.6,'#f3f1e8');for(let i=0;i<=36;i++)b.box(0,1.5,-4.3+i*8.6/36,.012,.9,.012,'#2c3335');for(let i=1;i<7;i++)b.box(0,1.5+i*.13,0,.012,.012,8.6,'#2c3335');
 for(const s of[-1,1])for(const y of[1.48,2.41])b.tube([[0,y,s*4.3],[0,y,s*4.9]],.012,'#f3f1e8','matte',4);b.sphere(3.6,.17,-2.1,.11,'#f0cf3a','paint',12)})}
function platform(b,R){ // concrete bathing platform along the bath house on the dam, and the diving tower
 b.box(37,-.75,25.6,50,.72,5.6,CO,'stone');b.box(37,-2.6,25.9,49,1.9,4.6,CO2,'stone');b.box(37,-.03,22.95,50,.08,.3,'#d9d5c9','stone');boards(b,14,60,24.4,27.6,.05,R,4.6);
 for(const x of[17,27,37,47])ladder(b,x,0,22.8,PI);for(const x of[22,42])b.at(x,0,28.1,PI,()=>{b.box(0,0,0,.16,1.5,.16,'#d8392f','paint');lifebuoy(b,0,1.15,.14)});
 b.at(56.5,0,24.2,PI,()=>{ // 2 m board over the water
  for(const u of[-.55,.55]){b.box(u,0,-1.9,.12,2,.12,CO,'stone').box(u,0,.5,.12,2,.12,CO,'stone')}b.box(0,1.86,-.6,1.5,.14,3,CO,'stone').box(0,2,.9,.56,.06,4.2,'#3f8fae','paint');
  b.railing([[-.7,2,.7],[-.7,2,-2.05]],1,'#cfd5d6',1.3);b.railing([[.7,2,.7],[.7,2,-2.05]],1,'#cfd5d6',1.3);for(const u of[-.3,.3])b.tube([[u,0,-2.6],[u,2,-2.1],[u,2.9,-2.1]],.03,'#cfd5d6','metal');for(let i=1;i<8;i++)b.box(0,i*.25,-2.6+i*.0625,.6,.035,.07,'#cfd5d6','metal')});
 // name on the roof edge, readable from the decks
 b.at(34.7,6.35,28.95,PI+.072,()=>{b.box(0,.02,-.06,12.4,.06,.06,ST,'metal').box(0,.84,-.06,12.4,.05,.05,ST,'metal');for(let i=0;i<7;i++)post(b,-6+i*2,-.4,-.1,1.4,ST,.03);b.text('FLUSSBAD OBERER LETTEN',0,.5,0,{size:.68,color:'#f3c93a',glow:.9})})}
/** Kornhausbrücke (1930): reinforced concrete vaults under the deck. y(z) = road level */
function bridge(b,y,W){const k=.0313,TH=.95;b.at(-44.08+(W[0]+W[1])/2,0,0,-PI/2+k,()=>{const w=W[1]-W[0];
 const span=(a,c,ya,yc,cr)=>{ // haunched vault from pier a to pier c, crown `cr` below the deck
  const P=[],N=22,t=z=>y(z)-TH+.03;for(let i=0;i<=N;i++){const q=i/N,z=a+(c-a)*q,u=2*q-1,l=ya+(yc-ya)*q,m=(t(a)+t(c))/2-cr,h=l+(m-l)*Math.sqrt(1-u*u*.985)*(1.0);P.push([z,Math.min(h,t(z)-cr*.8)])}
  const out=e=>[...P.map(p=>[p[0],p[1]+e]),[c,t(c)],[a,t(a)]];const ok=out(0);for(const s of[-1,1])b.slab(ok,s*(w/2-.75)+.5,1,CO,'stone');for(const s of[-1,1])b.slab(ok,s*w*.17+.4,.8,CO2,'stone');b.slab(out(.38),w/2-.5,w-1,'#b1ada2','stone');
  for(const s of[-1,1])b.tube(P.map(p=>[p[0],p[1]+.02,s*(w/2-.22)]),.09,'#cbc7bc','stone',5)};
 const pier=(z,y0,ys,d=2.6)=>{b.box(z,y0,0,d,ys-y0+.6,w-.5,CO,'stone').box(z,y0,0,d+.9,ys-y0-.1,w+.5,CO2,'stone').box(z,ys-.1,0,d+.5,.22,w+.2,'#cbc7bc','stone');b.box(z,ys+.5,0,d-.7,y(z)-TH-ys-.45,w-.7,CO,'stone')};
 span(-54,-28.3,6.2,3.4,.9);span(-25.7,-6.3,3.4,2.9,.8);span(-3.7,42,2.9,1.4,.9);span(45,76.2,1.4,-2.6,.8);span(78.8,109,-2.6,-.6,.8);
 pier(-27,1.5,3.4);pier(-5,-1.5,2.9);pier(43.5,-6.5,1.4,3);pier(77.5,-8,-2.6);b.box(110.3,-7,0,2.8,y(110.3)-TH+7,w-.5,CO,'stone');
 for(const s of[-1,1])b.at(-5,2.2,s*(w/2+.27),s>0?0:PI,()=>b.box(0,1.6,0,.34,.5,.12,'#33383a','metal').box(0,1.66,.07,.24,.36,.04,'#ffdca0','glow'))})}
function power(b){ // intake of the Letten power station: trash rack, piers, gates, rake
 const X=-168;b.box(X,1.5,31,3.4,.3,30,CO,'stone');for(let i=0;i<=5;i++){const z=16.5+i*5.8;b.box(X+.4,-3,z,4.6,4.6,.9,CO,'stone');b.box(X-.6,1.8,z,.22,3.1,.3,'#4b6f63','paint')}
 for(let i=0;i<5;i++){const z=19.4+i*5.8;for(let k=0;k<20;k++)b.tube([[X+2.8,-1.6,z-2.35+k*.247],[X+1.5,1.75,z-2.35+k*.247]],.022,'#4a4f50','metal',4);b.box(X-.6,1.8,z,.12,1.3,4.8,'#4b6f63','paint').box(X-.6,4.75,z,.3,.24,5.8,'#4b6f63','paint').box(X-.6,4.99,z,.5,.45,.8,YE,'paint');for(const s of[-.7,.7])b.cyl(X-.6,3.1,z+s,.05,.05,1.7,'#b9bfc0','metal',8)}
 b.railing([[X+1.6,1.8,16.2],[X+1.6,1.8,45.8]],1.05,ST,2.9);
 b.box(X+.6,1.8,28,1.5,.35,2.6,YE,'paint').box(X+.3,2.15,28,.9,1.5,1.9,YE,'paint').box(X+.78,2.8,28,.05,.6,1.4,'#33434d','glass');b.tube([[X+.6,3.6,28],[X+1.5,5.2,28],[X+3,4.6,28],[X+3,1.2,28]],.09,'#33383a','metal',6);b.box(X+3,.7,28,.3,.5,2.2,'#33383a','metal');
 for(let i=0;i<22;i++){const q=i/21;b.at(X+7+q*9,-.42,15.8+q*28,()=>b.at(0,0,0,.31,()=>b.geo(new b.T.CylinderGeometry(.2,.2,1.25,8).rotateX(PI/2),i%2?'#26292a':YE,'paint')))} // floating boom
 b.at(-174.9,8.6,34,PI/2+.069,()=>{b.box(0,-.65,.06,12.6,1.5,.1,'#f2f0e8','paint');b.text('KRAFTWERK LETTEN',0,.1,.14,{size:.8,color:'#23464a'});for(const s of[-4,4])b.box(s,.95,.35,.5,.12,.4,'#ffe3b0','glow')})}
function all(kit,y,W){const b=new kit.Builder(),R=kit.rng('letten');b.T=kit.THREE;decks(b,R);hut(b);bar(b);court(b,-20,0);court(b,3,0);platform(b,R);bridge(b,y,W);power(b);
 b.at(DX0-1.6,2.3,-4.6,()=>{for(const s of[-1,1])post(b,s*1.45,0,0,2.4);b.box(0,.95,0,3.1,1.35,.06,'#1f5fa8','paint').text('Stadt Zürich\nFlussbad Oberer Letten',0,1.95,.05,{size:.17,color:'#ffffff'}).text('Eintritt frei\nSchwimmen nur flussabwärts',0,1.32,.05,{size:.105,color:'#ffffff',weight:500})});
 for(const x of[37,85,119]){b.box(x,TOP,-10.4,.5,.06,.5,ST,'metal');b.tube([[x,TOP,-10.4],[x,TOP+2.3,-10.4],[x,TOP+2.4,-10]],.035,'#cfd5d6','metal');b.cyl(x,TOP+2.28,-9.95,.12,.04,.12,'#cfd5d6','metal',12)} // showers
 for(const x of[56,63,70,77])post(b,x,TOP,-4.4,3.3,'#8a6b47',.05);for(let i=0;i<3;i++)bulbs(b,[56+i*7,TOP+3.25,-4.4],[63+i*7,TOP+3.25,-4.4],.4,14);for(const s of[-1,1])bulbs(b,[BAR+s*4.6,TOP+2.75,-8.2],[BAR+.5+s*10.5,TOP+3.25,-4.4],.35,12);
 return b}
const TW=['#d8452f','#f0c537','#2f7fb8','#f4f1e6','#3f9a76','#e98a3a','#c65a8c','#5ab3b8'];
function summer(kit){const b=new kit.Builder(),R=kit.rng('sommer');court(b,-20,1);court(b,3,1);
 const towel=(x,y,z,ry,i)=>b.at(x,y,z,ry,()=>{const c=TW[i%8],d=TW[(i*3+3)%8];b.box(0,.004,0,.82,.022,1.75,c);if(i%2)for(const q of[-.55,0,.55])b.box(0,.012,q,.825,.02,.16,d);if(i%3===0)b.sphere(.2,.13,-.62,.15,d,'matte',8).box(-.2,.02,-.6,.22,.05,.3,'#f4f1e6');else if(i%3===1)b.box(.62,0,-.5,.3,.26,.2,d).torus(.62,.28,-.5,.09,.012,d,'matte',10);else b.cyl(.58,0,-.3,.035,.035,.2,'#8fc6d6','paint',8).box(-.58,.0,.5,.1,.03,.26,d).box(-.7,.0,.46,.1,.03,.26,d)});
 const busy=x=>Math.abs(x-HUT)<3.4||Math.abs(x-BAR)<8;let i=0;for(let x=DX0+1.4;x<DX1-1;x+=1.75){const j=x+R()*.5;if(!busy(x)){if(R()<.8)towel(j,TOP,-5.6-R()*.6,(R()-.5)*.35,i++);if(R()<.6)towel(j,TOP,-8.6-R()*.7,PI+(R()-.5)*.5,i++)}else if(Math.abs(x-BAR)>1&&R()<.5)towel(j,TOP,-5.3,(R()-.5)*.3,i++)}
 for(let k=0;k<7;k++)towel(18+k*5.2+R(),.05,26,(R()-.5)*.3+PI/2,i++);for(const x of WD)for(const s of[-5,0,5])towel(x+s,.04,6.2,PI/2+(R()-.5)*.2,i++);
 [[26,-7.4],[34.5,-8],[41,-6.8],[54.5,-7.2],[80,-7.6],[88,-6.8],[95.5,-8],[103,-7.2],[111,-7.8],[121,-7]].forEach(([x,z],k)=>parasol(b,x,TOP,z,['#f6f2e4','#f0c537'][k%2],['#d8452f','#2f7fb8','#f4f1e6','#3f9a76'][k%4]));for(const x of[20,31,45])parasol(b,x,.05,25.4,'#f6f2e4','#f0c537');
 for(let k=0;k<6;k++)lounger(b,90+k*1.6+(k>2?17:0),TOP,-9.6,PI+(R()-.5)*.3,k%2?TW[k]:null);
 for(let k=0;k<5;k++){const x=BAR-6+k*3;b.cyl(x,TOP,-6.6,.03,.03,1.05,ST,'metal',8).cyl(x,TOP+1.05,-6.6,.38,.38,.04,'#d2b083','wood',14).cyl(x,TOP,-6.6,.25,.2,.04,ST,'metal',12);b.cyl(x+.12,TOP+1.09,-6.5,.035,.04,.16,'#f0b23a','pane',8).cyl(x+.12,TOP+1.09,-6.5,.03,.035,.11,'#e58a2a','paint',8)}
 b.at(HUT-1.25,TOP+5.3,-8.8,()=>{for(let k=0;k<3;k++)b.box(.45,.2*k,0,.86,.2,.02,k===1?'#f4f1e6':'#2f9a5a')});
 b.at(HUT+2.9,TOP,-5.2,.25,()=>b.box(0,0,0,.75,1.15,.06,'#8a6b47','wood').text('Wasser 22°\nLuft 28°\nBadi offen',0,.64,.05,{size:.13,color:'#f5f2e8',bg:'#2b3331'}));
 b.at(37,.15,14,()=>{for(let k=0;k<3;k++)b.sphere([-9,4,22][k],-.52,[1,-3,2][k],.2,['#e8622c','#f0c537','#e8622c'][k],'paint',10)}); // swim bags on the current
 return b}
function winter(kit){const b=new kit.Builder(),R=kit.rng('winter');let k=0;
 for(let x=DX0+1.5;x<DX1-1;x+=2.6)for(const z of[-10,-7.6,-5.2])if(R()<.62&&!(Math.abs(x-BAR)<6&&z<-6)&&!(Math.abs(x-HUT)<2.5&&z<-6))patchSnow(b,x+R(),TOP+.002+(k++%9)*.0012,z+R()*.6-.3,.6+R()*.4,R,1.5);
 for(let x=DX0+1;x<DX1-1;x+=1.9)[[-3.6,2.36],[-2.75,2.1],[-1.9,1.82]].forEach(([z,y])=>{if(R()<.45)b.box(x+R(),y+.001,z-.18-R()*.05,.7+R(),.016,.32,SNOW)});
 for(const cx of[-20,3])for(let i=0;i<13;i++)patchSnow(b,cx-8.6+i*1.4,2.722+(i%5)*.002,-10+(R()-.5)*8,.9+R()*.6,R,1.3);
 for(let i=0;i<14;i++)patchSnow(b,16+i*3,.055+(i%4)*.002,25.8+R()*.8,.8,R,1.5);b.box(BAR,TOP+2.85,-9.45,9.6,.07,3.1,SNOW).box(HUT,TOP+3.43,-7.65,2.7,.07,2.8,SNOW);
 b.box(BAR,TOP+1.13,-8.68,8.7,1.5,.06,'#4a7c7f','wood');for(let i=0;i<12;i++)b.box(BAR-4.1+i*.745,TOP+1.15,-8.63,.03,1.46,.03,'#35595c','wood');b.text('Winterpause – bis im Mai!',BAR,TOP+1.9,-8.6,{size:.2,color:'#26332f',bg:'#f4f1e6'});
 for(let i=0;i<6;i++)parasol(b,BAR+6+i*.42,TOP,-10+(i%2)*.4,'#fff','#fff',false);return b}

/** ground to ride on, in the local frame: sun deck with its seat steps as a slope, sand courts, jetties, bathing platform */
function floor(wx,wz){const dx=wx-O[0],dz=wz-O[1],x=dx*Cs-dz*Sn,z=dx*Sn+dz*Cs;
 if(z>4.3){if(z<8.5){for(let i=0;i<3;i++)if(Math.abs(x-WD[i])<7.05)return .04;return}return z>22.75&&z<28.4&&x>12&&x<62?.05:undefined}
 if(z>-1.1||z<-17)return;
 if(x>=DX0&&x<=DX1){if(z>-1.9)return 1.9-(z+1.9)*.9;if(z>-4)return TOP-(z+4)/3;if(z>=-11)return TOP;return z>-12?TOP+(z+11)*.45:undefined}
 if(z<-6.2&&z>-11){const e=x<DX0?DX0-x:x-DX1;if(e<RL)return TOP-e*.3}
 for(let i=0;i<2;i++){const e=Math.max(Math.abs(x-(i?3:-20))-10.3,Math.abs(z+10)-5.8);if(e<.8)return e<0?2.72:2.72-e*.7}}

export default{id:'letten',name:'Flussbad Oberer Letten',x:O[0],z:O[1],y:0,rot:ROT,radius:900,floorR:115,floor,
 // walls: lifeguard hut (stilts) and bar, as closed rectangles
 solid:[[HUT-1.15,-8.75,HUT+1.15,-6.45],[BAR-4.5,-10.85,BAR+4.5,-8.35]].flatMap(([a,c,d,e])=>[[a,c,d,c],[d,c,d,e],[d,e,a,e],[a,e,a,c]].map(q=>[...world(q[0],q[1]),...world(q[2],q[3]),.1])),
 clear:[...Array.from({length:14},(_,i)=>[22+i*8,-7,6]),[-26,-10,8],[-13,-10,8],[0,-10,8],[9,-10,8]].map(([x,z,r])=>{const p=world(x,z);return{x:+p[0].toFixed(1),z:+p[1].toFixed(1),r}}),
 build(ctx,kit){const fall=z=>3.1+(175-z)*.0343,Y=z=>{const p=world(-44.08+z*.0313,z),v=ctx.world.ground(...p);return Math.abs(v-fall(z))<2.5?v:fall(z)};
  // straight line through the road level at both ends of the arches
  const a=Y(-40),c=Y(100),y=z=>a+(c-a)*(z+40)/140;
  return seasonal(ctx,kit,{all:k=>all(k,y,[-8.6,8.6]),summer,winter})},
 update(dt,ctx,o){o?.userData.season?.()}};
