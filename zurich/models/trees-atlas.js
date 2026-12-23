// Draws the foliage pictures: 4 x 3 cells, once in leaf (summer) and once bare (winter). Evergreen cells are in both.
import {THREE,rng} from '../js/kit.js';
export const CELL={oak:0,plane:1,lime:2,chestnut:3,maple:4,birch:5,cherry:6,spruce:7,pine:8,laurel:9,flower:10,box:11};
export const NX=4,NY=3;
const hsl=(h,s,l)=>`hsl(${h} ${s}% ${l}%)`,{sin,cos,PI,sqrt,max,min}=Math;
// ---- single leaves, drawn along +y from the stalk, length 1 ----
const SHAPE={
 ovate(g,w=.36){g.moveTo(0,0);g.bezierCurveTo(w*1.25,.18,w*1.1,.7,0,1);g.bezierCurveTo(-w*1.1,.7,-w*1.25,.18,0,0)},
 heart(g){g.moveTo(0,.08);g.bezierCurveTo(.2,-.1,.62,.1,.5,.48);g.bezierCurveTo(.4,.74,.12,.82,0,1);g.bezierCurveTo(-.12,.82,-.4,.74,-.5,.48);g.bezierCurveTo(-.62,.1,-.2,-.1,0,.08)},
 lobed(g,t=1){const P=[[0,.02],[.2,-.06],[.46,.06],[.3,.2],[.58,.42],[.5,.56],[.28,.52],[.2,.66],[.13,.8]];g.moveTo(0,0);for(const p of P)g.lineTo(p[0]*t,p[1]);g.lineTo(0,1.02);for(const p of P.reverse())g.lineTo(-p[0]*t,p[1])},
};
function leaf(g,x,y,a,s,kind,h,sa,l){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);g.fillStyle=hsl(h,sa,l);
 if(kind==='palm'){for(let i=-3;i<=3;i++){g.save();g.rotate(i*.52);const k=1-Math.abs(i)*.13;g.scale(k,k);g.fillStyle=hsl(h,sa,l+(i&1?2.5:0));g.beginPath();g.moveTo(0,0);g.bezierCurveTo(.06,.3,.3,.66,.12,.9);g.lineTo(0,1);g.lineTo(-.12,.9);g.bezierCurveTo(-.3,.66,-.06,.3,0,0);g.fill();g.restore()}}
 else{g.beginPath();kind==='slim'?SHAPE.ovate(g,.27):SHAPE[kind](g);g.fill();
  if(s>9){g.fillStyle=hsl(h,sa,l-3.5);g.beginPath();g.save();g.beginPath();g.rect(0,-.2,1,1.4);g.clip();g.beginPath();kind==='slim'?SHAPE.ovate(g,.27):SHAPE[kind](g);g.fill();g.restore();   // one half in shade
   g.strokeStyle=hsl(h-6,sa-8,l+9);g.lineWidth=.045;g.beginPath();g.moveTo(0,0);g.lineTo(0,.9);g.stroke()}}
 g.restore()}
// a twig that forks; tips are collected
function twig(g,R,x,y,a,l,w,d,o,tips){let n=3,X=x,Y=y;for(let i=0;i<n;i++){a+=(R()-.5)*o.bend+(o.droop||0)*sin(a);const nx=X+sin(a)*l/n,ny=Y-cos(a)*l/n;g.lineWidth=max(o.min,w*(1-i*.16));g.beginPath();g.moveTo(X,Y);g.lineTo(nx,ny);g.stroke();X=nx;Y=ny;tips.push([X,Y,a,d]);
  if(d>0){const s=(i&1?1:-1)*(R()<.85?1:-1);twig(g,R,X,Y,a+s*(o.fork+R()*.25),l*(.5+R()*.2),w*.58,d-1,o,tips)}}
 if(d>0)twig(g,R,X,Y,a+(R()-.5)*.3,l*.6,w*.66,d-1,o,tips)}
const inClump=(x,y)=>{const dx=(x-.5)/.46,dy=(y-.49)/.46;return dx*dx+dy*dy<1};
function clump(g,R,S,o){ // o: kind, size (part of the cell), n, hue,sat,light
 g.strokeStyle=o.wood||'#4a3d2c';g.lineCap='round';const tips=[];twig(g,R,S*.5,S*.97,0,S*.4,S*.013,2,{bend:.3,fork:.62,min:S*.003},tips);
 const L=[];for(let i=0;i<o.n;i++){let x,y;do{x=R();y=R()}while(!inClump(x,y)||(sin(x*17+o.hue)*sin(y*15+2)>.62&&R()<.85));L.push([x,y])}
 L.forEach(([x,y],i)=>{const t=i/o.n,a=Math.atan2(x-.5,.75-y)+(R()-.5)*1.7+(o.hang?PI*.75*(R()<.5?1:-1):0);const s=o.size*S*(.7+R()*.5);const X=min(S*.97-s,max(s,x*S)),Y=min(S*.97-s*.7,max(s,y*S));leaf(g,X,Y,PI+a,s,o.kind,o.hue+(R()-.5)*12-t*3,o.sat+(R()-.5)*10,o.light*(.5+.52*t)+(R()-.5)*5)})}
function strands(g,R,S,o,bare){g.lineCap='round';for(let i=0;i<17;i++){let x=S*(.5+(R()-.5)*.16),y=S*.97,a=(i/16-.5)*1.25,n=13;const tx=S*(.08+.84*i/16);g.strokeStyle='#4d3830';for(let k=0;k<n;k++){const t=(k+1)/n,nx=S*.5+(tx-S*.5)*Math.pow(t,.6)+(R()-.5)*S*.02,ny=S*(.97-.92*t*(.75+.25*sin(i*2.7)));g.lineWidth=S*max(.0032,.007*(1-t));g.beginPath();g.moveTo(x,y);g.lineTo(nx,ny);g.stroke();
   if(bare&&k>2)for(const s of[-1,1]){g.lineWidth=S*.003;g.beginPath();g.moveTo(nx,ny);g.lineTo(nx+s*S*(.02+R()*.04),ny-S*(.03+R()*.05));g.stroke()}
   if(!bare&&k>0)for(let q=0;q<5;q++)leaf(g,nx+(R()-.5)*S*.05,ny+(R()-.5)*S*.05,PI+(R()-.5)*2.6,S*(.026+R()*.016),'ovate',o.hue+(R()-.5)*14,o.sat,o.light*(.62+.42*R()));x=nx;y=ny}}}
// one spruce branch seen from above, stem at the bottom; halves become the two sides of the bough
function spruce(g,R,S){const needles=(x,y,a,l,w,li)=>{g.save();g.translate(x,y);g.rotate(a);g.strokeStyle='#4b3a26';g.lineWidth=S*.005;g.beginPath();g.moveTo(0,0);g.lineTo(0,-l);g.stroke();for(let p=0;p<l;p+=S*.0052)for(const s of[-1,1]){const t=p/l;g.strokeStyle=hsl(112+R()*28,30+R()*10,li+R()*8+t*7);g.lineWidth=S*.0052;g.beginPath();g.moveTo(0,-p);g.lineTo(s*w*(.75+R()*.4)*(1-t*.45),-p-w*(.5+R()*.4));g.stroke()}g.restore()};
 for(let pass=0;pass<2;pass++)for(let i=0;i<15;i++){const t=i/15,y=S*(.96-t*.82);for(const s of[-1,1]){const l=S*.43*Math.pow(1-t,.55)*(.8+R()*.25);const a=s*(1.12-t*.35+(R()-.5)*.2);needles(S*.5,y,a,l,S*.021,pass?21:13);if(l>S*.15)for(const q of[.35,.62])needles(S*.5+sin(a)*l*q,y-cos(a)*l*q,a-s*(.55+R()*.3)*(pass?1:-.6),l*.36,S*.019,pass?23:14)}}
 needles(S*.5,S*.97,0,S*.92,S*.022,22)}
function pine(g,R,S){g.strokeStyle='#6b4a30';g.lineCap='round';const tips=[];twig(g,R,S*.5,S*.97,0,S*.36,S*.016,2,{bend:.3,fork:.6,min:S*.004},tips);tips.filter(p=>p[3]<2).forEach(([x,y,a],i,A)=>{const l0=14+14*i/A.length;for(let k=0;k<46;k++){const b=a+(R()-.5)*3.4,l=S*(.05+R()*.035);const X=x+sin(b)*l,Y=y-cos(b)*l;if(X<S*.03||X>S*.97||Y<S*.03)continue;g.strokeStyle=hsl(118+R()*34,24+R()*8,l0+R()*9);g.lineWidth=S*.0048;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}})}
const LEAF={
 0:{kind:'ovate',size:.066,n:420,hue:96,sat:42,light:34},1:{kind:'lobed',size:.098,n:235,hue:88,sat:42,light:38},2:{kind:'heart',size:.064,n:430,hue:92,sat:44,light:36},3:{kind:'palm',size:.125,n:150,hue:100,sat:42,light:31},
 4:{kind:'lobed',size:.082,n:300,hue:98,sat:44,light:33},6:{kind:'slim',size:.082,n:330,hue:94,sat:40,light:32,hang:1},9:{kind:'slim',size:.085,n:300,hue:112,sat:40,light:27},10:{kind:'ovate',size:.075,n:280,hue:100,sat:40,light:33},11:{kind:'ovate',size:.028,n:1700,hue:104,sat:40,light:29}};
function atlas(S,winter){const c=document.createElement('canvas');c.width=S*NX;c.height=S*NY;const g=c.getContext('2d',{willReadFrequently:true});
 for(let i=0;i<NX*NY;i++){const R=rng('leaves'+i);g.save();g.translate((i%NX)*S,(i/NX|0)*S);g.beginPath();g.rect(0,0,S,S);g.clip();
  if(i===7)spruce(g,R,S);else if(i===8)pine(g,R,S);else if(i===5)strands(g,R,S,{hue:86,sat:44,light:40},winter);
  else if(winter&&i!==9&&i!==11){g.strokeStyle=['#57493c','#5f5547','#4e3f36','#54473b','#564c40','','#4f3b36','','','','#6a5138'][i];g.lineCap='round';const o={bend:.35,fork:[.6,.75,.55,.5,.5,0,.5,0,0,0,.35][i],min:S*.0042},T=[];twig(g,R,S*.5,S*.98,0,S*.4,S*.02,i===3?2:3,o,T);twig(g,R,S*.5,S*.98,-.6,S*.34,S*.013,2,o,T);twig(g,R,S*.5,S*.98,.6,S*.34,S*.013,2,o,T);
   if(i===3){g.fillStyle='#4a2c1c';for(const t of T)if(t[3]===0){g.beginPath();g.arc(t[0],t[1],S*.007,0,7);g.fill()}}       // sticky chestnut buds
   if(i===1)for(let k=0;k<5;k++){const t=T[R()*T.length|0];g.lineWidth=S*.003;g.beginPath();g.moveTo(t[0],t[1]);g.lineTo(t[0],t[1]+S*.07);g.stroke();g.fillStyle='#6b5637';g.beginPath();g.arc(t[0],t[1]+S*.08,S*.013,0,7);g.fill()}}   // plane seed balls hang on all winter
  else{clump(g,R,S,LEAF[i]);if(i===10)for(let k=0;k<13;k++){let x,y;do{x=R();y=R()}while(!inClump(x*1.12-.06,y*1.12-.06));for(let q=0;q<26;q++){const a=R()*7,r=sqrt(R())*S*.052;g.fillStyle=hsl(322+R()*14,34+R()*22,68+R()*18);g.beginPath();g.arc(x*S+cos(a)*r,y*S+sin(a)*r,S*.011,0,7);g.fill()}}}
  g.restore()}
 g.fillStyle='#fff';g.fillRect(0,0,S/16,S/16);                                                     // solid corner used by the bark
 const id=g.getImageData(0,0,c.width,c.height),d=id.data;
 // give see-through pixels the mean colour of their cell, so edges do not turn black in the distance
 for(let i=0;i<NX*NY;i++){let r=0,q=0,b=0,n=0;const x0=(i%NX)*S,y0=(i/NX|0)*S;for(let y=0;y<S;y+=3)for(let x=0;x<S;x+=3){const o=((y0+y)*c.width+x0+x)*4;if(d[o+3]>200&&(i||x>S/16||y>S/16)){r+=d[o];q+=d[o+1];b+=d[o+2];n++}}r/=n;q/=n;b/=n;for(let y=0;y<S;y++)for(let x=0;x<S;x++){const o=((y0+y)*c.width+x0+x)*4;if(d[o+3]<40){d[o]=r;d[o+1]=q;d[o+2]=b}}}
 const t=new THREE.DataTexture(new Uint8Array(d.buffer),c.width,c.height);t.colorSpace=THREE.SRGBColorSpace;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t}
const made={};export const foliage=(S,winter)=>made[S+'-'+!!winter]??=atlas(S,winter);
