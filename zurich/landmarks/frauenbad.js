// Frauenbad am Stadthausquai (1888): the white timber river bath in the Limmat. Built on the surveyed outline (about 23 by 47 m):
// three wings round the large pool, a pavilion with a curved roof on each corner, the entrance towards the quay, and an open sun deck with
// the second pool towards the river. Pools and deck follow the surveyed plan.
const W='#f1efe6',W2='#dfe0d6',TR='#8fa9a0',ZN='#87918f',ZN2='#747e7d',PL=['#b59f7f','#ab9576','#bda98a','#a48f72'],SNOW='#eef2f6',PI=Math.PI;
/** planks of a deck; spans(z) gives the x-stretches that carry boards at that z */
export function planks(b,z0,z1,y,spans,cols,rnd,step=.4){for(let z=z0+step/2;z<z1;z+=step)for(const[a,c]of spans(z))b.box((a+c)/2,y,z,c-a,.07,step-.035,cols[Math.floor(rnd()*cols.length)],'wood')}
/** water in the pools: the same green as the river, with small moving ripples */
export function pool(kit,rects,y,col='#1f5a58'){const T=kit.THREE,b=new kit.Builder();for(const[x,z,w,d]of rects)b.face([[x-w/2,y,z+d/2],[x+w/2,y,z+d/2],[x+w/2,y,z-d/2],[x-w/2,y,z-d/2]],col);
 const m=kit.patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.09,metalness:.1}),{color:'{float r=n3(vec3(wp.xz*1.7+uTime*.22,uTime*.35)),q=n3(vec3(wp.zx*4.3-uTime*.3,uTime*.5));diffuseColor.rgb*=.72+.38*r+.22*smoothstep(.6,.9,q);}'});
 const e=new T.Mesh(b.geometries().matte,m);e.receiveShadow=true;return e}
/** steel ladder down into the water, front (+z) = water side */
export const ladder=(b,x,y,z,ry)=>b.at(x,y,z,ry,()=>{for(const s of[-.24,.24])b.tube([[s,0,-.45],[s,.85,-.4],[s,.95,-.15],[s,.8,.06],[s,-.75,.06]],.022,'#cfd5d6','metal',6);for(let i=0;i<3;i++)b.box(0,-.08-i*.24,.06,.48,.03,.07,'#cfd5d6','metal')});
export function parasol(b,x,y,z,c1,c2,open=true){b.at(x,y,z,.3+x,()=>{b.cyl(0,0,0,.28,.24,.09,'#8b8d88','stone',12).cyl(0,.05,0,.025,.025,2.35,'#d9d4c4','wood',8);
 if(!open){b.cyl(0,1.05,0,.09,.12,.9,'#b9bdb4','matte',8).cone(0,1.95,0,.12,.42,'#b9bdb4','matte',8);return}
 const n=8,r=1.35;for(let i=0;i<n;i++){const a=i/n*2*PI,c=(i+1)/n*2*PI,p=(t,R,h)=>[Math.sin(t)*R,h,Math.cos(t)*R],col=i%2?c1:c2,A=p(a,r,1.98),C=p(c,r,1.98),t=[0,2.45,0];b.face([A,C,t],col).face([C,A,[0,2.42,0]],col);const A2=p(a,r*1.005,1.8),C2=p(c,r*1.005,1.8);b.face([A2,C2,C,A],col).face([C2,A2,A,C],col)}b.sphere(0,2.48,0,.045,'#d9d4c4','matte',6)})}
export function lounger(b,x,y,z,ry,towel){b.at(x,y,z,ry,()=>{const c='#c9a878';for(const s of[-.27,.27]){b.box(s,.26,0,.05,.06,1.9,c,'wood');for(const q of[-.8,.75])b.box(s,0,q,.05,.28,.05,c,'wood')}for(let i=0;i<6;i++)b.box(0,.32,-.17+i*.2,.56,.02,.16,c,'wood');b.at(0,.33,-.28,0,()=>{for(let i=0;i<4;i++)b.box(0,0,-.08-i*.18,.56,.02,.15,c,'wood');if(towel)b.box(0,.025,-.35,.5,.025,.66,towel)},1,.55);if(towel)b.box(0,.345,.32,.5,.02,1.15,towel)})}
/** string of bulbs hanging between two points; lit after dark */
export function bulbs(b,p,q,sag=.45,n=12){const P=t=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t-sag*4*t*(1-t),p[2]+(q[2]-p[2])*t];b.tube(Array.from({length:9},(_,i)=>P(i/8)),.012,'#33383a','matte',4);for(let i=1;i<n;i++){const[x,y,z]=P(i/n);b.sphere(x,y-.07,z,.065,'#ffd595','glow',4)}}
/** ragged thin sheet of old snow */
export function patchSnow(b,x,y,z,r,rnd,l=1){const n=11,p=[];for(let i=0;i<n;i++){const a=-i/n*2*PI,q=r*(.6+.4*rnd());p.push([x+Math.sin(a)*q*l,z+Math.cos(a)*q])}b.prism(p,y,.025,SNOW)}
export const lifebuoy=(b,x,y,z)=>{b.torus(x,y,z,.27,.065,'#f4f2ea','paint',20);for(let i=0;i<4;i++)b.at(x,y,z,0,()=>b.torus(0,0,0,.27,.071,'#d8392f','paint',4,.45),1,0,i*PI/2+.2)};

// low roof of standing-seam sheet, ridge along x
const seamRoof=(b,x,y,z,w,h,d,snow)=>{const o=.35,D=d/2+o,l=Math.hypot(D,h*D/(d/2)),s=Math.atan2(h,d/2);if(snow){for(const q of[1,-1]){const f=(e,t)=>[e,h*(1-t)+.05,q*t*d/2],n=Math.ceil(w/3.2),E=[];for(let i=0;i<=n;i++)E.push([-w/2+w*i/n,.5+.42*snow()]);for(let i=0;i<n;i++){const a=E[i],c=E[i+1],Q=[f(a[0],a[1]),f(c[0],c[1]),f(c[0],0),f(a[0],0)];b.at(x,y,z,()=>b.face(q>0?Q:Q.reverse(),SNOW))}}return}
 b.gable(x,y,z,w,h,d,ZN,'paint',o,W);const n=Math.round(w/.75);b.at(x,y,z,()=>{for(let i=0;i<=n;i++)for(const q of[1,-1])b.at(-w/2+w*i/n,h/2-o*h/d,q*D/2,0,()=>b.box(0,0,0,.035,.045,l,ZN2,'paint'),1,q*s);b.box(0,h-.03,0,w+.5,.09,.22,ZN2,'paint')})};
// square roof with the oriental double curve, a finial on top
const OG=[[1,0],[.97,.05],[.84,.16],[.71,.31],[.6,.49],[.47,.67],[.31,.82],[.16,.92],[.065,1]];
const ogee=(b,x,y,z,w,h,snow)=>b.at(x,y,z,()=>{const r=w/2,P=snow?OG.slice(1,6):OG,k=snow?.035:0;for(let s=0;s<4;s++)b.at(0,k,0,s*PI/2,()=>{for(let i=1;i<P.length;i++){const[a,p]=P[i-1],[c,q]=P[i],A=a*r+k,C=c*r+k,m=snow?.8-.12*i:1,m2=snow?.8-.12*(i+1):1;b.face([[-A*m,p*h,A],[A*m,p*h,A],[C*m2,q*h,C],[-C*m2,q*h,C]],snow?SNOW:ZN,snow?'matte':'paint');if(!snow){b.tube([[A,p*h,A],[C,q*h,C]],.045,ZN2,'paint',4);for(const t of[-.33,.33])b.tube([[A*t,p*h,A],[C*t,q*h,C]],.02,ZN2,'paint',3)}}});
 if(!snow)b.box(0,-.12,0,w+.06,.13,w+.06,W2).lathe(0,h-.03,0,[[.2,0],[.22,.06],[.09,.16],[.07,.3],[.17,.42],[.17,.5],[.05,.64],[.03,.95],[0,1.2]],'#d9d6c8','paint',12)});
// fretwork hanging from an eave: rounded teeth with a drilled hole, made in one slab (faces +z)
const fret=(b,x,y,z,w,t=.42,dp=.3,col=W,holes=dp>.35)=>{const n=Math.max(2,Math.round(w/t)),s=w/n,o=[[-w/2,0],[-w/2,-.1]],H=[];for(let i=0;i<n;i++){const c=-w/2+s*(i+.5);for(let k=0;k<=3;k++){const a=PI-k/3*PI;o.push([c+Math.cos(a)*s*.42,-.1-(dp-.1)*Math.sin(a)])}if(holes)H.push([0,1,2,3].map(k=>[c+Math.cos(k*PI/2)*.05,-.13+Math.sin(k*PI/2)*.05]))}o.push([w/2,-.1],[w/2,0]);b.at(x,y,z,()=>b.slab(o.reverse(),0,.04,col,'matte',H))};
// boarded outer wall, centre at 0, front +z; win = list of x for the small arched windows high up
const wall=(b,w,h,win=[],o={})=>{b.box(0,0,-.09,w,h,.18,W,'matte');b.box(0,-1.2,-.12,w,1.25,.2,'#5e5a50','wood');const n=Math.round(w/.5);for(let i=1;i<n;i++){const x=-w/2+w*i/n;if(!win.some(q=>Math.abs(q-x)<.62))b.box(x,.3,.012,.045,h-.6,.03,W2)}
 b.box(0,.02,.03,w,.28,.07,TR).box(0,1.02,.025,w,.07,.06,W2).box(0,h-.42,.03,w,.09,.08,TR);for(const x of win)b.window(x,1.45,.01,.8,1.12,{arch:'round',frame:W,bars:1,glass:'#8fa7a6',mat:'paint',depth:.1});if(!o.plain)fret(b,0,h-.02,.24,w)};
// covered gallery with changing cabins, looking to +z; depth back to the wall
const gallery=(b,w,h,dp,cab,rnd)=>{const n=Math.round(w/2.5),s=w/n;for(let i=0;i<=n;i++){const x=-w/2+i*s;b.box(x,0,0,.14,h,.14,W).box(x,0,0,.22,.22,.22,TR);for(const q of[-1,1])if((i||q>0)&&(i<n||q<0))b.tube([[x+q*.06,h-.85,0],[x+q*.2,h-.5,0],[x+q*.55,h-.24,0]],.035,W,'matte',4)}b.box(0,h-.2,0,w,.2,.14,W);fret(b,0,h-.2,.02,w,.36,.24);
 b.box(0,0,-dp,w,h,.1,W);b.box(0,h-.45,-dp+.08,w,.08,.06,TR);const m=Math.floor(w/1.15);for(let i=0;i<m;i++){const x=(i-(m-1)/2)*1.15;b.box(x,.06,-dp+.07,.8,1.95,.06,i%2?'#a9c0b8':'#b9cbc5').box(x,1.62,-dp+.11,.5,.05,.02,W);for(let k=0;k<3;k++)b.box(x,1.7+k*.09,-dp+.11,.5,.03,.02,W2);b.sphere(x+.3,1.02,-dp+.13,.04,'#c9a75a','gold',3);b.box(x,2.1,-dp+.07,.16,.14,.03,W2)}
 b.box(0,.42,-dp+.5,w-1.2,.05,.38,'#c3a883','wood');for(let x=-w/2+1;x<w/2-.5;x+=2)b.box(x,0,-dp+.5,.06,.42,.34,W2)};

const F=.45,H=3.2,X=11.35,Z=23.75,TW=4.7,TX=X-TW/2,TZ=Z-TW/2,E=20.6,P1=[-1.2,0,8.2,28.6],P2=[13.55,.3,6.2,31];
const inP=(z,[x,c,w,d])=>Math.abs(z-c)<d/2?[x-w/2,x+w/2]:null;
const frame=(b,fn)=>b.at(2.45,0,.73,-.0337,fn);
function body(kit){const b=new kit.Builder(),R=kit.rng('frauenbad');frame(b,()=>{
 // floor on piles, with the two pools cut out
 const rc=([x,z,w,d],e=0)=>[[x-w/2-e,z-d/2-e],[x+w/2+e,z-d/2-e],[x+w/2+e,z+d/2+e],[x-w/2-e,z+d/2+e]];
 b.prism(rc([(E-X)/2,0,E+X,2*Z]),-.5,.86,'#6d6353','wood',[rc(P1),rc(P2)]);
 planks(b,-Z,Z,F-.07,z=>{const a=inP(z,P1),c=inP(z,P2),o=[];let x=-X;for(const p of[a,c])if(p){o.push([x,p[0]]);x=p[1]}o.push([x,E]);return o},PL,R);
 for(const[x,z,w,d]of[P1,P2]){for(const s of[-1,1]){b.box(x+s*(w/2+.06),F-.06,z,.2,.12,d+.32,'#d8d2c0','wood');b.box(x,F-.06,z+s*(d/2+.06),w,.12,.2,'#d8d2c0','wood')}
  ladder(b,x-w/2,F,z-d/4,PI/2);ladder(b,x+w/2,F,z+d/4,-PI/2);ladder(b,x,F,z-d/2,0)}
 for(let i=0;i<=12;i++)for(const s of[-1,1])b.cyl(-X+.3+i*(E+X-.6)/12,-2,s*(Z-.1),.13,.13,2.3,'#4f493e','wood',8);for(let i=0;i<=14;i++)b.cyl(E-.05,-2,-Z+1+i*(2*Z-2)/14,.14,.14,2.3,'#4f493e','wood',8);
 // west wing along the quay, either side of the entrance
 const L=2*(Z-TW),half=(L-5)/2;for(const s of[-1,1])b.at(-X,F,s*(2.5+half/2),-PI/2,()=>wall(b,half,H-F,Array.from({length:7},(_,i)=>(i-3)*2.35)));
 b.at(-6.55,F,0,PI/2,()=>gallery(b,30.6,H-F,1.95,0,R));b.at(-8.95,H,0,PI/2,()=>seamRoof(b,0,0,0,L+.4,.72,4.8));
 // north and south wings with galleries to the pools
 for(const s of[-1,1]){const w=2*(X-TW),r=s>0?0:PI;b.at(0,F,s*Z,r,()=>wall(b,w,H-F,[-5,-2.5,0,2.5,5]));b.at(.05,F,s*15.55,r+PI,()=>gallery(b,13.1,H-F,2.3,0,R));seamRoof(b,0,H,s*(15.4+Z)/2,w+3.6,1.0,Z-15.4)
  // return walls beside the river pavilion
  b.at(X,F,s*17.25,PI/2,()=>wall(b,3.7,H-F,[0]));b.at(9,F,s*15.42,s>0?PI:0,()=>{wall(b,4.7,H-F,[-1.2,1.2])});}
 // corner pavilions
 for(const x of[-TX,TX])for(const z of[-TZ,TZ])b.at(x,F,z,()=>{const h=3.35;b.box(0,0,0,TW-.12,h,TW-.12,W);for(const u of[-1,1])for(const v of[-1,1]){b.box(u*(TW/2-.1),0,v*(TW/2-.1),.34,h,.34,W).box(u*(TW/2-.1),0,v*(TW/2-.1),.42,.35,.42,TR).box(u*(TW/2-.1),h-.55,v*(TW/2-.1),.42,.12,.42,TR)}
  for(const[a,out]of[[x<0?-PI/2:PI/2,1],[z<0?PI:0,1]])b.at(Math.sin(a)*(TW/2-.05),0,Math.cos(a)*(TW/2-.05),a,()=>{wall(b,TW-.4,h,[-1.05,0,1.05],{plain:1});fret(b,0,h-.12,.34,TW,.42,.34)});
  for(const a of[x<0?PI/2:-PI/2,z<0?0:PI])b.at(Math.sin(a)*(TW/2+.25),0,Math.cos(a)*(TW/2+.25),a,()=>fret(b,0,h-.12,0,TW,.42,.3));
  ogee(b,0,h,0,TW+.75,2.05)});
 // entrance pavilion with its gable to the quay
 b.at(-13.15,F,0,-PI/2,()=>{const w=5,h=3.05,d=4.6;b.box(0,-1.5,-d/2+.1,w-.3,1.47,d-.4,'#6d6353','wood');for(const s of[-1,1])b.at(s*w/2,0,-.95,s*PI/2,()=>wall(b,1.9,h,[0],{plain:1}));
  const D=[[-.95,.02],[.95,.02]];for(let k=0;k<=12;k++){const a=k/12*PI;D.push([Math.cos(a)*.95,1.75+Math.sin(a)*.45])}
  b.slab([[-w/2,0],[w/2,0],[w/2,h],[0,h+1.25],[-w/2,h]],0,.16,W,'matte',[D.reverse()]);b.box(0,0,-.9,2.1,2.5,.06,'#7f9b92').box(0,0,-.86,.05,2.45,.04,W);for(const s of[-1,1])for(const q of[.2,1.25])b.box(s*.5,q,-.85,.62,.85,.04,'#94aea5');
  for(const s of[-1,1]){b.box(s*(w/2-.12),0,.04,.3,h,.12,W).box(s*(w/2-.12),0,.05,.36,.35,.16,TR);b.window(s*1.72,1.2,.01,.62,1.05,{arch:'round',frame:W,glass:'#8fa7a6',mat:'paint'})}
  const n=Math.round(w/.42);for(let i=1;i<n;i++){const x=-w/2+w*i/n;if(Math.abs(x)>2.15)b.box(x,.35,.012,.045,h-.5,.03,W2)}
  b.at(0,h,-d/2+.2,PI/2,()=>seamRoof(b,0,0,0,d+.5,1.25,w));
  // carved barge boards with drops
  for(const s of[-1,1])b.at(0,h+1.27,.5,0,()=>fret(b,s*1.47,0,0,2.95,.4,.36),1,0,-s*Math.atan2(1.25,2.5));b.sphere(0,h+1.5,.5,.13,W2,'matte',10).cone(0,h+1.58,.5,.07,.55,W2,'matte',8).cyl(0,h+.35,.5,.05,.09,.95,W2,'matte',8);
  b.text('FRAUENBAD',0,h-.42,.05,{size:.34,color:'#3f5f58',font:'Georgia,"Times New Roman",serif',weight:700});b.text('Stadt Zürich',1.72,.72,.05,{size:.13,color:'#ffffff',bg:'#1d57a5'});
  for(const s of[-1,1])b.box(s*1.2,2.12,.14,.05,.05,.26,'#39423f').cyl(s*1.2,1.8,.27,.07,.1,.26,'#ffdca6','glow',8).cone(s*1.2,2.06,.27,.15,.12,'#39423f','matte',8);
  b.box(0,-.2,.45,2.4,.17,.9,PL[0],'wood')});
 // river side: slatted screen, posts with balls, two gates with ladders to the Limmat
 const screen=(w,n,gates=[])=>{const s=w/n;for(let i=0;i<=n;i++){const x=-w/2+i*s;b.box(x,0,0,.15,1.55,.15,W).sphere(x,1.63,0,.1,W2,'matte',8);if(i<n){const c=x+s/2;b.box(c,1.02,0,s-.15,.08,.09,W);if(gates.includes(i)){ladder(b,c,0,.12,0);continue}b.box(c,.12,0,s-.15,.07,.07,W).box(c,1.36,0,s-.15,.06,.07,TR);for(let k=0;k<12;k++)b.box(c+(k-5.5)*.195,.19,0,.12,.83,.03,W);for(let k=0;k<4;k++)b.at(c+(k-1.5)*.58,1.23,0,()=>b.box(0,-.07,0,.14,.14,.03,W,'matte'),1,0,PI/4)}}};
 b.at(E-.12,F,0,PI/2,()=>screen(2*Z-.3,18,[4,13]));for(const s of[-1,1])b.at((X+E)/2+.05,F,s*(Z-.12),s>0?0:PI,()=>screen(E-X-.3,3));
 lifebuoy(b,-6.42,2,-8);lifebuoy(b,-6.42,2,8);
 // rope with floats across the large pool
 for(let i=0;i<=14;i++)b.sphere(P1[0]-3+i*6/14,.12,5,.075,i%2?'#f4f2ea':'#d8392f','paint',6);
 });return b}
function summer(kit){const b=new kit.Builder(),R=kit.rng('badi'),T=['#e8b63a','#d9604f','#3f8fa3','#f4f1e6','#7fb08a','#c987a4'];frame(b,()=>{
 [[4.6,-11],[8.9,-6.5],[4.6,-1.5],[8.9,4],[4.6,8.5],[8.9,12.5],[18.9,-12],[18.9,-3],[18.9,6.5],[18.7,15],[15,20],[14.6,-19.5]].forEach(([x,z],i)=>parasol(b,x,F,z,'#f6f2e4',['#4aa3a8','#e9b93c','#dd6f5a'][i%3]));
 for(let i=0;i<9;i++)lounger(b,7.9+R()*.5,F,-13+i*2.9+R()*.6,PI/2+(R()-.5)*.4,i%4===3?null:T[i%6]);for(let i=0;i<10;i++)lounger(b,18.9+R()*.2,F,-15+i*3.2+R()*.5,-PI/2+(R()-.5)*.3,i%5===2?null:T[(i*5+1)%6]);
 for(let i=0;i<9;i++){const x=i%2?4.2:6,z=-13+i*3.1;b.at(x,F,z,R()*.3,()=>b.box(0,.005,0,.8,.02,1.7,T[(i*5+2)%6]).box(.1,.03,-.62,.36,.12,.24,T[(i+3)%6]))}
 for(const z of[-14.5,-7,0,7,14.5])bulbs(b,[-6.5,3,z],[10.1,2.7,z],.5,16);for(const z of[-14.5,-7,0,7,14.5])b.cyl(10.1,F,z,.04,.05,2.3,W,'matte',6);
 for(let i=0;i<8;i++)b.sphere(-7.6,2.85,-13+i*3.7,.12,'#ffe0b0','glow',8);for(const s of[-1,1])for(let i=0;i<4;i++)b.sphere(-4.5+i*3,2.85,s*16.7,.12,'#ffe0b0','glow',8);
 // lamplight behind the arched panes of the corner pavilions
 const G=[[-.36,0],[.36,0]];for(let k=0;k<=8;k++)G.push([Math.cos(k/8*PI)*.36,.7+Math.sin(k/8*PI)*.36]);
 for(const x of[-TX,TX])for(const z of[-TZ,TZ])for(const a of[x<0?-PI/2:PI/2,z<0?PI:0])b.at(x+Math.sin(a)*(TW/2-.05),F,z+Math.cos(a)*(TW/2-.05),a,()=>{for(const q of[-1.05,0,1.05])b.at(q,1.46,0,()=>b.slab(G,.052,.02,'#b7a67c','glow'))});
 for(const s of[-1,1])for(let i=0;i<4;i++)b.box(-4+i*2,F,s*15.0,.36,.44,.36,W2).cyl(-4+i*2,F+.44,s*15,.17,.19,.05,'#b36a45','matte',10).sphere(-4+i*2,F+.75,s*15,.3,'#4f7a45','leaf',8);
 b.at(-13.15,F,0,-PI/2,()=>{b.at(1.9,-.3,1.1,.2,()=>b.box(0,0,0,.7,1.1,.06,'#7a5b3c','wood').text('Heute offen\nEintritt nur\nfür Frauen',0,.62,.05,{size:.11,color:'#f5f2e8',bg:'#2f3a38'}))});
 });return b}
function winter(kit){const b=new kit.Builder(),R=kit.rng('winter');frame(b,()=>{
 b.at(-8.95,H,0,PI/2,()=>seamRoof(b,0,0,0,2*(Z-TW),.72,4.8,R));for(const s of[-1,1])seamRoof(b,0,H,s*(15.4+Z)/2,2*(X-TW),1,Z-15.4,R);
 for(const x of[-TX,TX])for(const z of[-TZ,TZ])ogee(b,x,F+3.35,z,TW+.75,2.05,1);
 for(let i=0;i<11;i++)patchSnow(b,7.6+R(),F+.004+i*.0004,-13+i*2.6,.95+R()*.5,R);for(let i=0;i<9;i++)patchSnow(b,4.4+R()*.6,F+.006,-13+i*3.2,.8,R);for(let i=0;i<13;i++)patchSnow(b,18.7+R()*.3,F+.005,-21+i*3.5,1.2,R);for(const z of[-19.5,19.8])patchSnow(b,14.8,F+.006,z,2,R,1.6);
 b.box(E-.12,F+1.1,0,.14,.04,2*Z-.6,SNOW);
 for(let i=0;i<4;i++)parasol(b,-7.9+i*.45,F,-14.4+(i%2)*.4,W,W,false);
 b.box(-8,F,14.2,1.1,.95,2,'#c9a878','wood').box(-8,F+.95,14.2,1.2,.03,2.1,'#7f8d86');
 b.at(-13.15,F,0,-PI/2,()=>{b.box(0,1.12,-.83,1.95,.14,.05,'#8a7350','wood');b.text('Winterpause\nWir öffnen wieder im Mai',0,1.6,-.79,{size:.115,color:'#26332f',bg:'#f4f1e6'})});
 });return b}
/** a landmark whose loose things change with the season */
export function seasonal(ctx,kit,parts,extra=[]){const g=parts.all(kit).build();for(const e of extra)g.add(e);const s=parts.summer(kit).build(),w=parts.winter(kit).build();g.add(s,w);g.userData.season=()=>{const v=ctx.time.season==='winter';if(s.visible===v||w.visible!==v){s.visible=!v;w.visible=v}};g.userData.season();return g}
export default{id:'frauenbad',name:'Frauenbad Stadthausquai',x:349,z:512,radius:700,hide:[{id:'A4D967A9'}],clear:[{x:351,z:501,r:11},{x:351,z:524,r:11},{x:365,z:500,r:12},{x:365,z:525,r:12}],
 build(ctx,kit){const w=pool(kit,[P1,P2],.1),g=new kit.THREE.Group();g.position.set(2.45,0,.73);g.rotation.y=-.0337;g.add(w);return seasonal(ctx,kit,{all:body,summer,winter},[g])},
 update(dt,ctx,o){o?.userData.season?.()}};
