// Wasserkirche, Helmhaus and the Zwingli monument. Heights are absolute (y 0 = lake). Outline, eaves, ridges, turret and buttress spacing follow the official model.
// Church frame: turned by .34, +z runs along the nave to the choir (south). Helmhaus frame: turned by .286.
import {mergeGeometries} from '../vendor/BufferGeometryUtils.js';
const RC=.34,RH=.286,PI=Math.PI,ST='#c9c2b0',ST2='#b9b19e',ST3='#a49c8a',PL='#ddd6c4',TILE='#7d5140',TILE2='#6e4f41',CU='#61756c',BR='#3f463b',OAK='#4e3a2a',IRON='#2c3133',GOLD='#e3b64c',FL=3.05,FW=3.95;
// the hall floor is level with Münsterbrücke at the river end and falls towards the Limmatquai
const FQ=[[-10.2,FW],[-5,FW],[2,3.8],[10,3.32],[17.3,2.86]],fy=x=>{for(let i=1;i<FQ.length;i++)if(x<=FQ[i][0]){const[a,b]=[FQ[i-1],FQ[i]];return a[1]+(b[1]-a[1])*Math.max(0,(x-a[0])/(b[0]-a[0]))}return 2.86};
// ---- leaded glass on one picture: quarry panes, and three choir lights in deep colour (Augusto Giacometti's windows, freely abstracted)
function glassPicture(kit){const c=document.createElement('canvas');c.width=1024;c.height=1024;const g=c.getContext('2d'),R=kit.rng('wasserkirche-glas');g.fillStyle='#15181a';g.fillRect(0,0,1024,1024);
 for(let y=0;y<64;y++)for(let x=0;x<16;x++){const v=R();g.fillStyle=v<.5?'#55625f':v<.75?'#626c62':v<.92?'#4b5a5e':'#76745f';g.fillRect(x*16+1,y*16+1,14,14)}
 const P=[['#1d3f96','#2f68c8','#7a2458','#c4362c','#e9a63a'],['#8f1f2a','#d2452a','#f0b53c','#2c57ae','#5a2a78'],['#1f5f8c','#2f8f86','#e2a634','#c23a34','#27357e']];
 P.forEach((p,k)=>{g.save();g.beginPath();g.rect(256+k*256,0,256,1024);g.clip();g.translate(256+k*256,0);for(let i=0;i<1500;i++){const x=R()*256,y=R()*1024,d=Math.hypot((x-128)/110,(y-430)/330),u=d+R()*.45;g.fillStyle=p[u<.35?4:u<.6?2:u<.85?3:u<1.2?1:0];g.globalAlpha=.8;g.beginPath();for(let j=0;j<5;j++){const a=j*1.257+R()*.8,r=9+R()*15;g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r*1.3)}g.closePath();g.fill();g.globalAlpha=1;if(i%3===0){g.strokeStyle='#0c0e12';g.lineWidth=1.6;g.stroke()}}
  g.fillStyle='#0c0e12';for(let y=0;y<1024;y+=64)g.fillRect(0,y,256,4);g.restore()});return c}
const arch=(w,h,k=0,n=10)=>{const W=w/2+k,s=h-w*.866,R=w+k,p=[[-W,-k],[W,-k]];for(let i=0;i<=n;i++){const a=i/n*PI/3;p.push([-w/2+Math.cos(a)*R,s+Math.sin(a)*R])}const m=p.slice(2,-1).reverse().map(q=>[-q[0],q[1]]);return p.concat(m)};
const shift=(p,x,y)=>p.map(q=>[q[0]+x,q[1]+y]);
const round=(x0,x1,y0,top,n=12)=>{const r=(x1-x0)/2,c=(x0+x1)/2,p=[[x0,y0],[x1,y0]];for(let i=0;i<=n;i++){const a=i/n*PI;p.push([c+Math.cos(a)*r,top-r+Math.sin(a)*r])}return p};
/** fish-bladder: a bent teardrop with its tail at the origin side */
const drop=(x,y,l,w,rot,bend=.35)=>{const p=[];for(let i=0;i<16;i++){const t=i/16*2*PI,v=-Math.cos(t)*l/2,u=Math.sin(t)*w/2*Math.pow(Math.sin(t/2),.9)+bend*(v*v/l-l/4)*.8;p.push([x+u*Math.cos(rot)-v*Math.sin(rot),y+u*Math.sin(rot)+v*Math.cos(rot)])}return p};
const circ=(x,y,r,n=10)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*2*PI)*r,y+Math.sin(i/n*2*PI)*r]);
/** holes of the tracery in a window w by h; three late Gothic patterns */
function tracery(w,h,kind){const s=h-w*.866,H=[],l=(w-.12)/3,g=.11,k=w/2.2,L=(i,top)=>{const x=(i-1)*l,W=l-g;H.push(shift(arch(W,top,0,5),x,0).map(q=>[q[0],q[1]+.06]))};
 if(kind===0){L(0,s-.12);L(1,s-.12);L(2,s-.12);for(let i=0;i<3;i++){const a=i*2*PI/3+.3;H.push(drop(Math.sin(a)*-.3*k,s+.7*k+Math.cos(a)*.3*k,.62*k,.44*k,a,.7))}H.push(circ(0,s+1.6*k,.11*k));H.push(circ(-.8*k,s+.17*k,.12*k),circ(.8*k,s+.17*k,.12*k))}
 else if(kind===1){L(0,s-.05);L(1,s+.45*k);L(2,s-.05);H.push(drop(-.46*k,s+.72*k,.95*k,.46*k,.42,-.6),drop(.46*k,s+.72*k,.95*k,.46*k,-.42,.6),drop(0,s+1.22*k,.72*k,.34*k,0,0))}
 else{L(0,s-.12);L(1,s-.12);L(2,s-.12);H.push(drop(-.45*k,s+.42*k,.74*k,.46*k,.9,-.6),drop(.45*k,s+.42*k,.74*k,.46*k,-.9,.6));for(let i=0;i<4;i++)H.push(circ(Math.cos(i*PI/2)*.17*k,s+1.18*k+Math.sin(i*PI/2)*.17*k,.125*k,8))}
 return H}
export default{id:'wasserkirche',name:'Wasserkirche und Helmhaus',x:429,z:380,y:0,radius:1300,hide:[{id:'3A36D013'},{id:'758EC652'}],clear:[{x:436.5,z:401.2,r:3},{x:415.9,z:356.7,r:1.5},{x:417.8,z:361.6,r:1.5},{x:414.8,z:352.3,r:1.5},{x:418.1,z:352.2,r:1.5}],
build(ctx,kit){this._n=kit.U.night;const{THREE}=kit,b=new kit.Builder(),GL=[];
 // wall walked anticlockwise from outside: fn works in a frame where +z looks out and x runs along the wall
 const wall=(x0,z0,x1,z1,fn)=>b.at((x0+x1)/2,0,(z0+z1)/2,Math.atan2(-(z1-z0),x1-x0),()=>fn(Math.hypot(x1-x0,z1-z0)));
 const glass=(x,y,w,h,panel)=>{const g=new THREE.ShapeGeometry(new THREE.Shape(arch(w,h).map(q=>new THREE.Vector2(q[0],q[1])))),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,panel?panel/4+.005+(p.getX(i)/w+.5)*.24:(p.getX(i)/w+.5)*.245,1-(panel?1-p.getY(i)/h:(h-p.getY(i))/16));g.translate(x,y,-.62);g.applyMatrix4(b.m);GL.push(g)};
 const gothic=(x,y,w,h,kind,panel=0)=>{const T=tracery(w,h,kind);b.at(x,y,0,0,()=>{
   b.slab(arch(w,h,.17),.05,.12,ST2,'stone',[arch(w,h,.01)]).slab(arch(w,h,0),-.3,.16,'#d3ccba','stone',T);
   b.box(0,-.2,.02,w+.5,.2,.3,ST2,'stone');b.face([[-w/2,0,.1],[w/2,0,.1],[w/2,.22,-.3],[-w/2,.22,-.3]],ST2,'stone');
   for(let i=1;i<(h-2)/1.15;i++)b.box(0,i*1.15,-.5,w,.035,.035,IRON,'metal')});glass(x,y,w,h,panel)};
 // profile [outwards,y] drawn sideways to the wall, width w
 const side=(x,p,w,col,mat)=>b.at(x,0,0,-PI/2,()=>b.slab(p,w/2,w,col,mat));
 const buttress=(x)=>{side(x,[[-.3,-3],[1.75,-3],[1.75,4.5],[.95,5.35],[.95,13.7],[-.3,15]],.82,ST,'brick');
  side(x,[[1.86,4.36],[1.86,4.5],[.93,5.5],[.93,5.36]],.98,ST2,'stone');side(x,[[1.08,13.55],[1.08,13.72],[.02,15.02],[.02,14.8]],.98,ST2,'stone');side(x,[[0,9.4],[1.03,9.4],[1.03,9.55],[0,9.65]],.92,ST2,'stone')};
 // ================= Wasserkirche
 b.at(0,0,0,RC,()=>{const cx=-.5,off=d=>[[cx-6.4-d,-14.3],[cx-6.4-d,11.1+.414*d],[cx-2.95-.414*d,14.6+d],[cx+2.95+.414*d,14.6+d],[cx+6.4+d,11.1+.414*d],[cx+6.4+d,-14.3]],V=off(0);
  const but=[-9.65,-5.45,-1.3,2.85,7];
  for(let k=0;k<5;k++)wall(...V[k],...V[k+1],L=>{const nave=k===0||k===4,sg=k===0?1:-1,mid=-1.6,at=z=>(z-mid)*sg,W=[],kinds=[1,0,2,1,0];
    if(nave){const Z=[-7.55,-3.37,.78,4.93,9.05];Z.forEach((z,i)=>W.push([at(z),5.7,2.15,8.5,kinds[(i+(k?2:0))%3],0]));if(k===4)W.push([at(-11.8),9.3,1.9,4.9,2,0])}
    else W.push([0,5.7,k===2?2.3:2.15,8.5,k===2?0:1,k]);
    const H=W.map(w=>shift(arch(w[2],w[3]),w[0],w[1]));if(k===4)H.push(shift(arch(1.9,3.7),at(-11.8),FL-.5));
    b.slab([[-L/2,-3],[L/2,-3],[L/2,15.3],[-L/2,15.3]],0,.8,ST,'brick',H);W.forEach(w=>gothic(...w));
    // base, string course under the windows, eaves moulding
    const e=nave?0:.02;b.slab([[-L/2-e,-3],[L/2+e,-3],[L/2+e,3.35],[-L/2-e,3.35]],.14,.13,ST3,'brick',k===4?[shift(arch(1.9,3.7,.3),at(-11.8),FL-.5).map(q=>[q[0],Math.min(q[1],3.34)])]:[]);
    if(k!==4)b.box(0,3.35,.02,L+.1,.14,.32,ST2,'stone');else b.box(-2,3.35,.02,L-4,.14,.32,ST2,'stone');
    b.box(0,14.95,.05,L+.15,.22,.3,ST2,'stone').box(0,15.17,.1,L+.25,.2,.5,ST2,'stone');
    if(nave)but.forEach(z=>buttress(at(z)));
    if(k===4)b.at(at(-11.8),FL-.5,0,0,()=>{ // portal to the Limmatquai
      b.slab(arch(1.9,3.7,.42),.16,.2,ST2,'stone',[arch(1.9,3.7,.2)]).slab(arch(1.9,3.7,.22),.08,.3,'#d6cfbd','stone',[arch(1.9,3.7,.01)]);
      b.slab(arch(1.9,3.7),-.4,.1,OAK,'wood');for(const s of[-1,1]){for(const y of[.6,1.5])b.box(s*.5,y,-.385,.8,.07,.05,IRON,'metal');b.sphere(s*.13,1.15,-.35,.05,GOLD,'gold',8)}b.box(0,0,-.38,.04,3.4,.05,'#33251a');
      b.box(0,-.35,.35,2.7,.35,1.5,ST3,'stone').box(0,-.35,.55,3.1,.18,1.9,ST3,'stone');
      b.box(1.95,1.0,.02,.66,.95,.07,IRON,'metal');b.text('Wasserkirche',1.95,1.78,.09,{size:.075,color:'#f2ecdc'}).text('Reformierte Kirche\nZürich',1.95,1.5,.09,{size:.048,color:'#d9d2c0',weight:400});
      b.at(-1.75,3.1,.22,0,()=>b.box(0,-.02,-.1,.05,.05,.3,IRON,'metal').cyl(0,-.42,.1,.1,.15,.34,'#ffd9a0','glow',6).cone(0,-.08,.1,.2,.16,IRON,'metal',6))})});
  // buttresses at the corners of the choir, turned to the bisectors
  [[1,-3*PI/8],[2,-PI/8],[3,PI/8],[4,3*PI/8]].forEach(([i,a])=>b.at(V[i][0],0,V[i][1],a,()=>buttress(0)));
  // foot of the church standing in the river
  b.prism([[-9.6,-14],[-9.6,11.6],[-1,11.6],[-1,-14]],-3,FL+2.6-3,ST3,'brick');b.prism([[-9.75,-14.1],[-9.75,11.7],[-1,11.7],[-1,-14.1]],2.62,.2,ST2,'stone');
  // steep roof with a kick at the eaves, choir end hipped
  const A=off(.62),B=off(-.75),yA=15.3,yB=16.75,yR=23.6,RS=[cx,yR,10.9],RN=[cx,yR,-14.3],p=(q,y)=>[q[0],y,q[1]];
  for(let k=0;k<5;k++){b.face([p(A[k],yA),p(A[k+1],yA),p(B[k+1],yB),p(B[k],yB)],TILE,'tile');if(k===0)b.face([p(B[0],yB),p(B[1],yB),RS,RN],TILE,'tile');else if(k===4)b.face([p(B[4],yB),p(B[5],yB),RN,RS],TILE,'tile');else b.face([p(B[k],yB),p(B[k+1],yB),RS],TILE,'tile');
   const a=A[k],c=A[k+1];b.face([[c[0],yA-.02,c[1]],[a[0],yA-.02,a[1]],[V[k][0],yA-.02,V[k][1]],[V[k+1][0],yA-.02,V[k+1][1]]],ST2,'matte');b.tube([[a[0],yA+.02,a[1]],[c[0],yA+.02,c[1]]],.085,CU,'copper',6);
   if(k){b.tube([p(A[k],yA+.03),p(B[k],yB+.03),RS],.1,'#7a4a36','matte',5)}}
  b.tube([RN,RS],.13,'#7a4a36','matte',6);
  b.face([[cx-6.4,15.2,-14.3],[cx-5.7,yB,-14.3],[cx,yR,-14.3],[cx,yR,-14.3],[cx-5.7,yB,-14.3],[cx-6.4,15.2,-14.3]].slice(0,3).concat([[cx+6.4,15.2,-14.3],[cx-6.4,15.2,-14.3],[cx,yR,-14.3],[cx+5.7,yB,-14.3],[cx+6.4,15.2,-14.3],[cx,yR,-14.3]]).reverse(),PL,'matte');
  for(const[x,z]of[[V[1][0]-.12,V[1][1]-1.6],[V[4][0]+.12,V[4][1]-1.6]])b.tube([[x,2.4,z],[x,15.2,z]],.06,CU,'copper',6);
  // ridge turret: open hexagonal bell stage, needle, ball and weathercock
  b.at(cx+.2,0,3.4,0,()=>{b.cyl(0,22.3,0,.86,.72,1.5,CU,'copper',6).cyl(0,23.8,0,.88,.88,.12,CU,'copper',6);b.ring(6,.62,()=>b.box(0,23.9,0,.13,2.1,.13,CU,'copper'),PI/6);b.ring(6,.58,()=>b.box(0,23.9,0,.6,.5,.05,CU,'copper'));
   b.lathe(0,24.75,0,[[.02,.62],[.12,.6],[.2,.35],[.28,.06],[.33,0]],'#7d6a3c','metal',12);b.cyl(0,25.95,0,.8,.98,.22,CU,'copper',6);b.lathe(0,26.15,0,[[1.05,0],[.62,.5],[.44,1.2],[.05,6.4]],CU,'copper',6);
   b.tube([[0,32.4,0],[0,34,0]],.035,IRON,'metal',5).sphere(0,32.7,0,.2,GOLD,'gold',12);b.at(0,33.45,0,.9,()=>b.slab([[-.42,.02],[-.1,-.05],[.16,0],[.36,.18],[.46,.16],[.38,.3],[.27,.3],[.1,.14],[-.12,.16],[-.32,.42],[-.52,.36],[-.42,.2]],.015,.03,GOLD,'gold'))})});
 // ================= Helmhaus: open hall on the river and bridge sides, two exhibition floors above
 b.at(0,0,0,RH,()=>{const X0=-10.3,X1=17.4,Z0=-35,Z1=-13.2,CX=3.55,CZ=-24.1,G=8.5,bayN=(X1-X0)/7,bayW=(Z1-Z0)/5,core=[-5.1,-26.2];
  const sides=[[X1,Z0,X0,Z0,7,bayN,()=>1],[X0,Z0,X0,Z1,5,bayW,()=>1],[X0,Z1,X1,Z1,7,bayN,()=>0],[X1,Z1,X1,Z0,5,bayW,i=>i>2]];
  sides.forEach(([x0,z0,x1,z1,n,bay,open],s)=>wall(x0,z0,x1,z1,L=>{const xs=i=>-L/2+bay*(i+.5),H=[],r=bay/2-.48;
    if(s!==2)for(let i=0;i<n;i++)H.push(round(xs(i)-r,xs(i)+r,s===1?FW-.05:2.5,7.9));
    b.slab([[-L/2,-3],[L/2,-3],[L/2,G],[-L/2,G]],0,.75,ST,'brick',H);b.box(0,G,-.12,L+.12,9.05,.5,PL,'matte');
    if(s!==2)for(let i=0;i<n;i++){const x=xs(i);const y=7.9-r;for(const q of[-1,1])b.box(x+q*(r+.2),y-.24,-.33,.62,.2,.9,ST2,'stone'); // imposts
      b.slab([[x-.17,7.8],[x+.17,7.8],[x+.24,8.37],[x-.24,8.37]],.1,.2,ST2,'stone');
      const ring=round(x-r-.16,x+r+.16,y,8.06).slice(2),inn=round(x-r-.005,x+r+.005,y,7.905).slice(2).reverse();b.slab(ring.concat(inn),.06,.1,ST2,'stone');
      if(!open(i)){b.slab(round(x-r,x+r,2.5,7.9),-.4,.15,ST2,'brick');if(i===1){b.slab(round(x-1,x+1,FL-.6,6.2),-.36,.06,OAK,'wood').window(x,3.9,-.34,1.5,1.7,{frame:OAK,bars:1})}else b.window(x,4.1,-.38,1.9,2.6,{arch:'round',frame:ST,bars:2})}
      if(s===1)b.railing([[x-r,FW,-.35],[x+r,FW,-.35]],1.05,IRON,.5,1)}
    b.box(0,G-.12,.03,L+.3,.3,.42,ST2,'stone').box(0,G+.18,.02,L+.14,.12,.32,ST2,'stone').box(0,12.75,.12,L+.1,.16,.16,ST2,'stone');
    for(const q of[-1,1])b.box(q*(L/2-.42),G+.3,.14,.95,8.7,.14,ST2,'brick');
    for(let i=0;i<n;i++){const x=xs(i);if(s===2&&x<5.2)continue;const o={frame:ST2,bars:1,sill:ST2};b.window(x,9.7,.13,1.35,2.35,o).window(x,13.75,.13,1.35,2.05,o);
      b.box(x,12.2,.2,1.85,.16,.32,ST2,'stone').box(x,12.08,.17,1.65,.12,.2,ST2,'stone');}
    b.box(0,17.3,.15,L+.5,.2,.5,ST2,'stone').box(0,17.5,.3,L+1.1,.18,.7,ST2,'stone')}));
  // hall: paving, cross-vaulted feeling kept simple: beams and lit ceiling, core walls with doors, inner pillars
  b.slab([[X0+.1,-1],[X1-.1,-1],...FQ.slice().reverse()],core[1]+.1,core[1]+.1-Z0-.02,'#a9a293','stone').box((X0+core[0])/2+.05,-1,(core[1]+Z1)/2,core[0]-X0-.1,FW+.98,Z1-core[1],'#a9a293','stone');
  for(const z of[-31.6,-26.05,-20.8])b.at(-5.55-(z<-27?.4:0),FW-.02,z,-PI/2,()=>{for(const q of[-.75,.75])b.box(q,0,0,.12,.42,.42,ST3,'stone');for(let k=0;k<4;k++)b.box(0,.42,-.18+k*.12,2,.05,.1,'#7a5a3c','wood')});
  b.at(-2.6,fy(-2.6)-.05,-29.7,0,()=>b.lathe(0,0,0,[[.3,0],[.3,.12],[.17,.2],[.15,.72],[.42,.9],[.45,1],[.36,1],[.1,.88],[.01,.87]],ST3,'stone',20).tube([[0,.88,0],[0,1.25,0],[.12,1.3,0],[.16,1.22,0]],.022,GOLD,'gold',6,true));
  b.box(CX,8.2,CZ,X1-X0-1.4,.12,Z1-Z0-1.4,'#efe6d0','paint');
  wall(X1-.7,core[1],core[0],core[1],L=>{b.box(0,FL-1,-.2,L,6.2,.4,'#e6dcc6','paint');for(let i=0;i<12;i++){const x=-L/2+L*(i+.5)/12;b.box(x,2.5,.03,L/12,fy((X1-.7+core[0])/2-x)-2.5+.75,.1,ST3,'stone')}for(let i=0;i<5;i++){const x=-L/2+L*(i+.5)/5,F=fy((X1-.7+core[0])/2-x);b.slab(round(x-.95,x+.95,2.6,F+3.05),.1,.1,ST2,'stone').slab(round(x-.78,x+.78,2.6,F+2.88),.13,.06,i===2?OAK:'#5c4835','wood');if(i===2)b.box(x,F,.13,.04,2.2,.05,'#2f2217')}
   b.text('Helmhaus',0,7.2,.06,{size:.42,color:'#33302a'}).text('Ausstellungen der Stadt Zürich',0,6.62,.06,{size:.15,color:'#33302a',weight:400})});
  wall(core[0],core[1],core[0],Z1-.6,L=>{b.box(0,FL-1,-.2,L,6.2,.4,'#e6dcc6','paint').box(0,FW,.03,L,.75,.1,ST3,'stone')});
  const pil=(x,z)=>{const F=fy(x);b.box(x,F-.3,z,.85,.75,.85,ST3,'stone').box(x,F+.45,z,.66,6.5-F-.45,.66,ST,'brick').box(x,6.5,z,.9,.2,.9,ST2,'stone').box(x,6.7,z,.62,1.55,.62,ST,'brick')};
  for(let i=1;i<7;i++){const x=X0+bayN*i;b.box(x,7.75,(Z0+core[1])/2,.36,.46,8,'#e2d7bf','paint');if(i>1)pil(x,-30.6)}for(let i=1;i<5;i++)b.box((X0+core[0])/2,7.75,Z0+bayW*i,4.6,.46,.36,'#e2d7bf','paint');
  const lamp=(x,z)=>b.tube([[x,8.2,z],[x,7.05,z]],.02,IRON,'metal',4).cyl(x,6.5,z,.16,.24,.5,'#ffd79a','glow',6).cone(x,7,z,.32,.2,IRON,'metal',6).cyl(x,6.44,z,.12,.17,.06,IRON,'metal',6);
  for(let i=0;i<7;i++)lamp(X0+bayN*(i+.5),-32.7);for(let i=1;i<5;i++)lamp(-7.7,Z0+bayW*(i+.5));
  // exhibition banners towards the bridge
  for(const[i,c,t]of[[4,'#c7402f','HELM'],[2,'#23525c','HAUS']])b.at(X0+bayN*(i+0),0,Z0-.12,PI,()=>{b.tube([[0,12.4,0],[0,12.4,.95]],.03,IRON,'metal',5);b.at(0,0,.5,PI/2,()=>{b.box(0,9.3,0,.8,3.05,.03,c);for(const s of[0,PI])b.at(0,0,0,s,()=>[...t].forEach((l,j)=>b.text(l,0,11.9-j*.68,.03,{size:.42,color:'#f6f0e2'})))})});
  b.hip(CX,17.68,CZ,X1-X0,6.4,Z1-Z0,TILE2,'tile',.95,10.3);b.face([[X0-.9,17.66,Z0-.9],[X1+.9,17.66,Z0-.9],[X1+.9,17.66,Z1+.9],[X0-.9,17.66,Z1+.9]],ST2,'matte');
  b.tube([[CX-5.15,24.1,CZ],[CX+5.15,24.1,CZ]],.13,'#5d4337','matte',6);for(const x of[-1.7,8.8])b.sphere(x,24.45,CZ,.2,CU,'copper',10).cyl(x,24.05,CZ,.06,.1,.3,CU,'copper',8);
  for(const x of[1,7])b.box(x,21.6,CZ+3.2,.9,3.1,.7,'#b98f78','matte').box(x,24.7,CZ+3.2,1.1,.14,.9,ST3,'stone');
  for(const[x,z]of[[X1+.13,Z1-.9],[X0-.13,Z1-.9],[X1+.13,Z0+1],[X0-.13,Z0+1]])b.tube([[x,2.4,z],[x,17.4,z]],.06,CU,'copper',6)});
 // ================= Zwingli, bronze by Heinrich Natter, 1885: sword in the left hand with its tip on the ground, Bible in the right
 const loft=(rings,col,mat,n=20,fold=0,nf=9)=>{const P=(r,i)=>{const a=i/n*2*PI,k=1+(r[5]??1)*fold*(Math.sin(a*nf)+.5*Math.sin(a*(nf-4)+1));return[r[1]*Math.sin(a)*k+(r[3]||0),r[0],r[2]*Math.cos(a)*k+(r[4]||0)]},t=[],f=[];
   rings.forEach(r=>{for(let i=0;i<=n;i++)t.push(...P(r,i))});for(let j=0;j<rings.length-1;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,c=a+n+1;f.push(a,a+1,c+1,a,c+1,c)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(t,3));g.setIndex(f);g.computeVertexNormals();return b.geo(g,col,mat)};
 b.at(7.5,0,21.2,RC,()=>{const y0=ctx.world?.terrain?Math.max(2.2,ctx.world.terrain(436.5,401.2))+.18:2.8,GR='#8f8a84',GR2='#a29c94';
  b.cyl(0,y0-1.6,0,3,3,1.66,'#b5ad9c','stone',32);b.ring(32,3,()=>b.box(0,y0-.5,0,.6,.62,.2,GR2,'stone'));
  b.box(0,y0-1,0,3.3,1.25,3.3,GR,'stone').box(0,y0+.25,0,2.7,.24,2.7,GR2,'stone').box(0,y0+.49,0,2.15,.5,2.15,GR,'stone');b.cyl(0,y0+.99,0,1.42,1.2,.16,GR2,'stone',4).box(0,y0+1.1,0,1.56,1.75,1.56,GR,'stone').box(0,y0+2.85,0,1.76,.12,1.76,GR2,'stone').box(0,y0+2.97,0,1.98,.17,1.98,GR,'stone').box(0,y0+3.14,0,1.5,.12,1.5,BR,'copper');
  b.text('ZWINGLI',0,y0+2.15,.8,{size:.2,color:'#e2cf9a',font:'Georgia,serif'}).text('1484 – 1531',0,y0+1.78,.8,{size:.12,color:'#e2cf9a',font:'Georgia,serif'});
  b.at(0,y0+3.26,0,0,()=>{const M='copper',D='#31382f';
   for(const s of[-1,1])b.box(s*.2,0,.36+(s<0?.06:0),.2,.14,.42,D,M);
   loft([[.03,.6,.46,0,-.04],[.5,.56,.43],[1.1,.5,.38],[1.7,.45,.34],[2.05,.5,.35,0,0,.5],[2.3,.5,.31,0,0,.2],[2.42,.34,.24,0,0,0],[2.5,.16,.15,0,.02,0]],BR,M,54,.075,11);
   loft([[.06,.24,.1,0,.42],[1,.2,.09,0,.36],[2,.18,.08,0,.31],[2.42,.12,.06,0,.2]],D,M,16,.1,6);         // gown under the open robe
   for(const s of[-1,1])b.tube([[s*.24,.06,.46],[s*.2,1.1,.42],[s*.17,2,.37],[s*.15,2.46,.17]],.055,BR,M,6,true); // facings
   const arm=(p)=>{b.tube([p[0],p[1]],.17,BR,M,10).tube([p[1],p[2]],.145,BR,M,10).sphere(...p[1],.17,BR,M,10).sphere(...p[0],.19,BR,M,10);b.sphere(...p[2],.095,D,M,10)};
   arm([[.42,2.25,0],[.68,1.8,.08],[.44,1.5,.5]]);arm([[-.42,2.25,0],[-.68,1.83,.12],[-.2,1.86,.52]]);
   for(const[x,y,z]of[[.68,1.72,.08],[-.68,1.74,.12]])b.tube([[x,y+.05,z],[x*1.02,y-.4,z-.03],[x*.96,y-.85,z-.05]],.1,BR,M,8,true);                  // hanging sleeves
   // sword
   b.at(.44,0,.58,0,()=>b.box(0,.02,0,.085,1.32,.03,'#59625a','metal').box(0,1.32,0,.52,.06,.07,D,M).cyl(0,1.36,0,.035,.035,.32,D,M,8).sphere(0,1.72,0,.065,D,M,10));
   // Bible
   b.at(-.12,1.84,.6,.12,()=>b.box(0,0,0,.36,.48,.13,D,M).box(.015,.02,0,.35,.44,.1,'#5d6553',M).box(0,.22,.07,.1,.1,.02,'#5d6553',M));
   // head: bobbed hair, clean-shaven profile, flat beret
   loft([[2.44,.12,.12,0,.03],[2.56,.125,.135,0,.05],[2.62,.15,.175,0,.05],[2.72,.165,.2,0,.04],[2.84,.17,.2,0,.03],[2.95,.15,.18,0,.02],[3,.05,.06,0,.02]],'#4a5245',M,16);
   b.at(0,2.72,.23,0,()=>b.slab([[-.03,-.06],[.03,-.06],[.012,.08],[-.012,.08]],.045,.09,'#4a5245',M));for(const s of[-1,1])b.sphere(s*.065,2.78,.2,.026,'#38423a',M,6);b.box(0,2.6,.215,.09,.018,.02,'#38423a',M);
   loft([[2.56,.19,.15,0,-.06],[2.7,.215,.18,0,-.055],[2.88,.2,.19,0,-.04]],D,M,18,.05,9);
   loft([[2.87,.2,.225,0,.01],[2.9,.29,.31,0,-.01],[2.97,.31,.33,.01,-.02],[3.04,.24,.26,.02,-.03],[3.06,.02,.02,.02,-.03]],D,M,20,.03,8)})});
 // ---- put together: 'brick' becomes coursed sandstone, 'paint' the lime-washed hall that glows warmly after dark
 const G=b.build(),flood='float fl=uNight*(.05+.5*exp(-max(0.,wp.y-3.)*.17));totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.78,.5)*fl;';
 const ash=kit.patch(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.93}),{color:`{vec3 t=normalize(vec3(-wn.z,0.,wn.x)+vec3(1e-4,0.,0.));vec2 q=vec2(dot(wp,t)*1.15,wp.y*2.35);q.x+=h31(vec3(floor(q.y),3.,7.))*.8;float far=clamp(1.-length(wp-cameraPosition)/70.,0.,1.);vec2 f=abs(fract(q)-.5);
  diffuseColor.rgb*=.9+.14*h31(vec3(floor(q),5.));diffuseColor.rgb*=1.-.26*far*max(smoothstep(.465,.492,f.x),smoothstep(.445,.485,f.y));
  diffuseColor.rgb*=.86+.2*n3(wp*vec3(1.5,.35,1.5))+.05*n3(wp*9.);diffuseColor.rgb*=mix(vec3(.66,.69,.62),vec3(1.),smoothstep(-.2,2.2,wp.y+n3(wp*1.7)*.8));}`,emit:flood});
 const hall=kit.patch(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.9}),{color:'diffuseColor.rgb*=.94+.08*n3(wp*2.);',emit:'totalEmissiveRadiance+=diffuseColor.rgb*(vec3(.1)+vec3(1.,.74,.42)*uNight*.55);'});
 G.traverse(m=>{if(m.material===kit.MAT.brick)m.material=ash;else if(m.material===kit.MAT.paint)m.material=hall});
 const tx=new THREE.CanvasTexture(glassPicture(kit));tx.colorSpace=THREE.SRGBColorSpace;tx.wrapT=THREE.RepeatWrapping;tx.anisotropy=8;
 const gm=new THREE.MeshStandardMaterial({map:tx,color:'#8d8d8d',roughness:.22,metalness:.35,emissive:'#ffd9a0',emissiveMap:tx,emissiveIntensity:.03}),gl=new THREE.Mesh(mergeGeometries(GL),gm);gl.receiveShadow=true;G.add(gl);G.userData.glass=gm;return G},
update(dt,ctx,o){const g=o?.userData?.glass??o?.children?.find(c=>c.userData.glass)?.userData.glass;if(g)g.emissiveIntensity=.03+1.5*(this._n?.value??0)},
_n:null};
