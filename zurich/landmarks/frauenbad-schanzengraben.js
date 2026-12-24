// Männerbad am Schanzengraben (1864), the oldest river bath in Zürich: a plain grey timber box in the old moat, leaning on the bastion of the Old Botanical Garden.
// Local frame: x along the moat, +z across it to the south bank. The bastion wall stands behind at z = -7.
import {planks,pool,ladder,parasol,lounger,bulbs,patchSnow,lifebuoy,seasonal} from './frauenbad.js';
const A=-.3805,B1='#8c7a62',B2='#7b6a55',B3='#9a8a72',DK=['#a3937b','#988870','#ad9d85','#8f8069'],GN='#4f6b58',SNOW='#eef2f6',PI=Math.PI,F=.5,L=21,Z0=-6.9,Z1=4.2,P=[1,-.15,29,4.9];
const top=x=>x<8?6.6:6.6-(x-8)/50*2.1;   // height of the bastion wall
function all(kit){const b=new kit.Builder(),R=kit.rng('graben');b.at(0,0,0,A,()=>{
 // bastion: courses of sandstone blocks with a coping, leaning back a little
 for(let x=-54;x<58;x+=4){const h=top(x+2);b.face([[x,-1.5,-6.7],[x+4,-1.5,-6.7],[x+4,h,-7.25],[x,h,-7.25]],'#9b927d','stone');b.box(x+2,h,-8.3,4,.28,2.5,'#aaa18c','stone');b.box(x+2,-1.5,-8.6,4,h+1.4,1.9,'#8f8672','stone')}
 for(let j=0;j<11;j++){const y=.2+j*.6;for(let x=-54+(j%2)*.7;x<57;x+=1.4){if(y+.55>top(x+1.4))continue;const t=(y+1.5)/8.1,w=1.33;if(Math.abs(x+.7)<L&&y<2.6)continue;b.at(x+.7,y,-6.72-t*.55,0,()=>b.box(0,0,0,w,.55,.14,['#a79d87','#9a907b','#b0a690','#8f8775'][Math.floor(R()*4)],'stone'),1,-.068)}}
 // ivy over the coping
 for(let i=0;i<64;i++){const x=-52+((i*37)%64)/64*106+R(),h=top(x),l=.7+R()*R()*2.6;for(let k=0;k<34;k++){const t=R(),X=x+(R()+R()-1)*1.1*(1-t*.6),Y=h+.3-t*l,z=-6.86+R()*.16+(R()>.85?.1:0),q=.11+R()*.07,a=R()*3,c=Math.cos(a)*q,d=Math.sin(a)*q,e=.05*(R()-.5);b.face([[X-c,Y-d,z+e],[X+d,Y-c,z+.06],[X+c,Y+d,z-e],[X-d,Y+c,z-.03]],['#4c6238','#3f5631','#5f7343','#6b7a48'][k%4],'leaf')}}
 // floor on piles with the pool
 const rc=([x,z,w,d])=>[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]];
 b.prism(rc([0,(Z0+Z1)/2,2*L,Z1-Z0]),-.5,.9,'#5d5344','wood',[rc(P)]);
 planks(b,Z0,Z1,F-.07,z=>Math.abs(z-P[1])<P[3]/2?[[-L,P[0]-P[2]/2],[P[0]+P[2]/2,L]]:[[-L,L]],DK,R,.3);
 for(let i=0;i<=14;i++)b.cyl(-L+.3+i*(2*L-.6)/14,-2,Z1-.1,.13,.13,2.4,'#4a4236','wood',8);
 for(const s of[-1,1])b.box(P[0],F-.05,P[1]+s*(P[3]/2+.07),P[2]+.3,.11,.18,B3,'wood').box(P[0]+s*(P[2]/2+.07),F-.05,P[1],.18,.11,P[3],B3,'wood');
 for(const x of[-10,4,13])ladder(b,x,F,P[1]-P[3]/2,0);for(const x of[-5,9])ladder(b,x,F,P[1]+P[3]/2,PI);
 // cabins along the wall under a lean-to roof
 const n=24,s=(2*L-6)/n;b.box(0,F,-5.55,2*L-.4,2.35,.1,B1,'wood');for(let i=0;i<n;i++){const x=(i-(n-1)/2)*s;b.box(x,F+.08,-5.47,.82,1.9,.06,i%3===1?'#5f7a67':GN,'paint');for(let k=0;k<3;k++)b.box(x,F+1.55+k*.1,-5.43,.5,.04,.03,B3);b.box(x+s/2,F,-5.47,.09,2.35,.06,B2,'wood').sphere(x+.31,F+1,-5.42,.035,'#c7c9c5','metal',6)}
 for(let i=0;i<=12;i++){const x=-L+.4+i*(2*L-.8)/12;b.box(x,F,-3.75,.13,2.25,.13,B2,'wood');for(const q of[-1,1])b.at(x+q*.28,F+1.98,-3.75,0,()=>b.box(0,-.04,0,.72,.08,.08,B2,'wood'),1,0,q*.75);b.at(x,F+2.55,-5.2,0,()=>b.box(0,0,0,.1,.12,3.6,B2,'wood'),1,.11)}
 b.box(0,F+2.2,-3.75,2*L-.5,.14,.14,B2,'wood');
 const y0=F+2.95,y1=F+2.42;b.face([[-L-.2,y1,-3.3],[L+.2,y1,-3.3],[L+.2,y0,-6.9],[-L-.2,y0,-6.9]],'#8f5f49','tile').face([[L+.2,y1-.05,-3.3],[-L-.2,y1-.05,-3.3],[-L-.2,y0-.05,-6.9],[L+.2,y0-.05,-6.9]],B2,'wood').box(0,y1-.12,-3.28,2*L+.4,.15,.05,B2,'wood');
 b.box(0,F+.42,-5.05,2*L-3,.05,.36,B3,'wood');for(let x=-L+2;x<L-1;x+=2.4)b.box(x,F,-5.05,.06,.42,.3,B2,'wood');
 // screen towards the moat and at both ends: upright boards with a gap at the foot
 const screen=(w,gap)=>{const m=Math.round(w/.2);for(let i=0;i<m;i++){const x=-w/2+(i+.5)*w/m;if(gap&&Math.abs(Math.abs(x)-gap)<.6)continue;b.box(x,.18,0,.165,1.42+(i%2)*.05,.035,[B1,B3,B2][Math.floor(R()*3)],'wood')}for(let i=0;i<=w/2.8;i++)b.box(-w/2+i*w/Math.floor(w/2.8),0,-.08,.13,1.75,.13,B2,'wood');for(const y of[.4,1.3])b.box(0,y,-.05,w,.09,.05,B2,'wood')};
 b.at(0,F,Z1-.1,()=>screen(2*L-.2,12));for(const e of[-1,1])b.at(e*(L-.1),F,.3,e*PI/2,()=>screen(7.4));for(const x of[-12,12])ladder(b,x,F,Z1,0);
 // small end houses with gables
 for(const e of[-1,1])b.at(e*(L-1.6),F,-5.2,()=>{b.box(0,0,0,3.3,2.75,3.4,B1,'wood');for(let i=0;i<=8;i++)b.box(-1.6+i*.4,0,1.72,.05,2.7,.04,B2,'wood');b.at(0,2.75,0,PI/2,()=>b.gable(0,0,0,3.4,.95,3.3,'#8f5f49','tile',.35,B1));b.window(0,1.05,1.73,.9,.9,{frame:'#e6e1d2',mat:'paint',glass:'#6f8486'})});
 b.text('MÄNNERBAD',-L+1.6,F+2.5,-3.4,{size:.27,color:'#f1ecdd',bg:'#3f5748',font:'Georgia,serif'});
 // stairs from the garden side down to the bath, at the east end
 const N=26,h=top(26)+.2-F;for(let i=0;i<N;i++)b.box(L+.45+i*.3,F+i*h/N,-5.9,.34,.12,1.4,DK[i%4],'wood');for(const z of[-5.15,-6.6]){b.at(L+.3+N*.15,F+h/2-.12,z,0,()=>b.box(0,-.12,0,Math.hypot(N*.3,h),.26,.09,B2,'wood'),1,0,Math.atan2(h,N*.3));if(z>-6)b.railing([[L+.4,F+.1,z],[L+.3+N*.3,F+h,z]],1,'#4c4438')}b.box(L+1.2+N*.3,F+h-.05,-6.3,2,.16,2.3,DK[1],'wood');for(const x of[L+3,L+6,L+8.8])b.box(x,-1.5,-5.2,.16,F+1.4+(x-L-.3)*h/(N*.3),.16,B2,'wood');b.box(L+.4,F-.2,-5.9,1.2,.16,1.5,DK[0],'wood').box(L+.6,-1.5,-5.9,.2,1.6,1.3,B2,'wood');
 lifebuoy(b,-3.5*s,F+1.45,-5.35);b.box(-L+1.6,F+2.3,-3.1,.05,.05,.3,'#39423f').cyl(-L+1.6,F+2.02,-3,.08,.11,.25,'#ffdca6','glow',8);
 });return b}
function summer(kit){const b=new kit.Builder(),R=kit.rng('rimini'),T=['#3f8fa3','#e8b63a','#c9543f','#f1eee2','#5b7fa8'];b.at(0,0,0,A,()=>{
 [-17.5,-8,1,10,18.3].forEach((x,i)=>parasol(b,x,F,3.15,'#f3ecd8',['#c9543f','#e2a93a','#3f8f8a'][i%3]));for(let i=0;i<8;i++)lounger(b,-19.3+i*1.05+(i>3?31.6:0),F,.8+R()*.4,PI+(R()-.5)*.3,T[i%5]);
 for(let i=0;i<9;i++){const x=-13+i*3.3;b.at(x,F,3.0,PI/2+(R()-.5)*.3,()=>b.box(0,.005,0,.7,.02,1.65,T[(i*3+1)%5]))}
 for(let i=0;i<7;i++)bulbs(b,[-18+i*6,F+2.35,-3.6],[-18+i*6+(i%2?-3:3),F+2.3,Z1-.2],.35,11);for(let i=0;i<7;i++)b.box(-18+i*6+(i%2?-3:3),F+1.6,Z1-.18,.05,.75,.05,B2,'wood');
 for(let i=0;i<9;i++)b.sphere(-16+i*4,F+2.05,-4.5,.11,'#ffe0b0','glow',8);
 b.box(L-1.6,F,-2.6,2.6,1.05,.6,'#a3543c','wood').box(L-1.6,F+1.05,-2.6,2.8,.06,.75,B3,'wood');for(let i=0;i<5;i++)b.cyl(L-2.5+i*.4,F+1.11,-2.65,.035,.03,.24,['#5b7f4e','#c98a3a','#7a9aa0'][i%3],'paint',6);
 });return b}
function winter(kit){const b=new kit.Builder(),R=kit.rng('eis');b.at(0,0,0,A,()=>{
 const n=16;let e=.5;for(let i=0;i<n;i++){const a=-L+i*2*L/n,c=a+2*L/n,f=.45+.45*R(),q=(x,t)=>[x,F+2.95-.53*t+.05,-6.9+3.6*t];b.face([q(a,e),q(c,f),q(c,.02),q(a,.02)],SNOW);e=f}
 for(let i=0;i<14;i++)patchSnow(b,-19+i*2.9,F+.006,3.25,.62,R,1.7);for(const x of[-17.5,18.4])for(let i=0;i<3;i++)patchSnow(b,x+R(),F+.007+i*.003,-1.6+i*1.5,.9,R,1.3);for(let x=-44;x<56;x+=5)patchSnow(b,x,top(x)+.29,-8.3,.9,R,2.6);
 for(let i=0;i<3;i++)parasol(b,-15+i*.4,F,-4.6,B1,B1,false);b.box(-L+1.6,F+.9,-3.44,1.9,.14,.05,B3,'wood').text('Geschlossen bis Mai',-L+1.6,F+1.55,-3.38,{size:.13,color:'#2c332e',bg:'#f1ecdd'});
 });return b}
export default{id:'frauenbad-schanzengraben',name:'Männerbad Schanzengraben',x:-293,z:296.2,radius:420,clear:[{x:-293,z:296.2,r:11}],
 build(ctx,kit){const g=new kit.THREE.Group();g.rotation.y=A;g.add(pool(kit,[P],.1,'#28594c'));return seasonal(ctx,kit,{all,summer,winter},[g])},
 update(dt,ctx,o){o?.userData.season?.()}};
