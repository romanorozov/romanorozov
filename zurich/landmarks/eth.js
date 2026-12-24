// ETH main building: Gottfried Semper's Polytechnikum (1858-64) with Gustav Gull's rotunda and ribbed dome (1915-24), and the Polyterrasse in front.
// The official volumes stay; this lays the real stone fronts, the dome's skin and the terrace on them.
// Local frame: +x runs south along the town front, +z looks west over the town. The survey gives every plane used below.
const RY=-1.2572,T=.45,PI=Math.PI,ST='#cdc3a8',RU='#b9ae93',LT='#d9d0b8',DK='#5a5548',WD='#5b4632',WF='#e6e1d3',CO='#b7b6b0';
const DX=-.5,DZ=-25;                                                  // centre of the dome
const NIGHT=k=>`totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.8,.55)*uNight*${k};`;
function materials(kit){const M=kit.MAT;if(M.ethRust)return;const std=o=>new kit.THREE.MeshStandardMaterial({vertexColors:true,roughness:.92,...o});
 const blocks=(w,h,dark,vary)=>`if(abs(wn.y)<.4){vec2 t=normalize(vec2(-wn.z,wn.x)+1e-5),s=vec2(${w},${h}),q=vec2(dot(wp.xz,t),wp.y)/s;q.x+=.5*mod(floor(q.y),2.);vec2 f=fract(q),e=min(f,1.-f)*s;float px=max(fwidth(q.x)*s.x,fwidth(q.y)*s.y),fade=clamp(1.3-px*6.,0.,1.);diffuseColor.rgb*=1.-${vary}+${vary}*2.*h31(vec3(floor(q),3.));diffuseColor.rgb*=1.-${dark}*(1.-smoothstep(.02,.075+px,min(e.x,e.y)))*fade;diffuseColor.rgb*=1.+.1*fade*smoothstep(.8,.93,f.y);}`;
 const gl={roughness:.06,metalness:.55};M.ethOff=kit.patch(std(gl),{});M.ethOn=kit.patch(std(gl),{emit:'totalEmissiveRadiance+=vec3(1.,.74,.42)*uNight*(.42+.12*n3(wp*.7));'});
 const grime='diffuseColor.rgb*=.86+.2*n3(wp*vec3(.8,.35,.8))+.06*n3(wp*6.);';
 M.ethRust=kit.patch(std(),{color:grime+blocks('1.5','.68','.27','.07'),emit:NIGHT('.1')});
 M.ethStone=kit.patch(std(),{color:grime+blocks('1.3','.52','.13','.035'),emit:NIGHT('.13')});
 M.ethDome=kit.patch(std({roughness:.82}),{color:'{vec2 c=wp.xz-vec2(784.62,-381.24);float a=atan(c.x,c.y)*30.,r=wp.y*4.2,px=fwidth(r),k=clamp(1.2-px*2.,0.,1.);diffuseColor.rgb*=.85+.26*mix(.5,h31(vec3(floor(r),floor(a+.5*mod(floor(r),2.)),2.)),k);diffuseColor.rgb*=1.-.3*k*smoothstep(.75,1.,fract(r));diffuseColor.rgb*=.85+.25*n3(wp*vec3(.6,.25,.6));}',emit:NIGHT('.28')})}
const arch=(x,y,w,h,n=6)=>{const r=w/2,p=[[x-r,y]];for(let i=0;i<=n;i++){const a=PI-i/n*PI;p.push([x+Math.cos(a)*r,y+h-r+Math.sin(a)*r])}p.push([x+r,y]);return p};
const rect=(x,y,w,h)=>[[x-w/2,y],[x-w/2,y+h],[x+w/2,y+h],[x+w/2,y]];
let pane=0;const lit=()=>{const v=Math.sin(++pane*127.1)*43758.5;return v-Math.floor(v)<.55?'ethOn':'ethOff'};  // each window is wholly lit or wholly dark at night
const quad=(b,x0,y0,x1,y1,z,c,m='stone')=>b.face([[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],c,m==='glass'?lit():m);
/** half ring of voussoirs round an arched opening */
const voussoirs=(b,x,y,w,h,z,t,d,c,mat,n=6)=>{const o=arch(x,y,w+2*t,h+t,n),i=arch(x,y,w,h,n);o.splice(0,1);o.pop();i.splice(0,1);i.pop();b.slab([...o.reverse(),...i],z,d,c,mat)};
/** a storey: wall with openings cut out, glass behind, sashes in white */
function storey(b,L,y0,y1,n,win,col,mat,z=T){const s=L/n,H=[],{w,h,y,round}=win;for(let i=0;i<n;i++){const x=(i-(n-1)/2)*s;H.push(round?arch(x,y,w,h):rect(x,y,w,h))}
 b.slab([[-L/2,y0],[L/2,y0],[L/2,y1],[-L/2,y1]],z,z,col,mat,H);for(let i=0;i<n;i++){const x=(i-(n-1)/2)*s;quad(b,x-w/2-.1,y-.05,x+w/2+.1,y+h+.05,z-.33,'#2d3a42','glass')}
 for(let i=0;i<n;i++){const x=(i-(n-1)/2)*s,k=z-.28,t=round?y+h-w/2:y+h*.66;for(const e of[-w/2+.05,0,w/2-.05])quad(b,x+e-.05,y,x+e+.05,y+(round&&e?h-w/2:h),k,WF);quad(b,x-w/2,t-.05,x+w/2,t+.05,k+.01,WF);quad(b,x-w/2,y,x+w/2,y+.12,k+.01,WF);
  b.box(x,y-.24,z,w+.5,.22,.36,LT,'stone')}
 return i=>(i-(n-1)/2)*s}
function cornice(b,L,y,z=T,big=1){b.box(0,y,z/2+.04,L+.16,.5,z+.16,LT,'stone').box(0,y+.86,z/2+.3,L+.9,.3,z+1.05,LT,'stone').box(0,y+1.16,z/2+.38,L+1.06,.2,z+1.25,ST,'stone').box(0,y+.5,z/2+.06,L+.2,.36,z+.24,ST,'stone');
 if(big){const n=Math.round(L/1.05);for(let i=0;i<n;i++)b.box((i+.5-n/2)*L/n,y+.56,z+.34,.34,.3,.42,LT,'stone')}}
/** a whole front, L long with n axes; z=0 is the surveyed wall, facing +z */
const front=(b,...a)=>{b.lean=true;frontOf(b,...a);b.lean=false};
function frontOf(b,L,n,{y0=-3,low=2.5,quoins=true,attic=0,sill=1}={}){const wh=6.05-low;
 b.box(0,y0,T/2+.1,L+.2,low-.9-y0,T+.2,RU,'ethRust');
 let X=storey(b,L,low-.9,6.9,n,{w:1.55,h:wh,y:low},RU,'ethRust');for(let i=0;i<n;i++)b.box(X(i),6.05,T+.04,.5,.7,.24,LT,'stone');
 b.box(0,6.9,T/2+.1,L+.3,.42,T+.3,LT,'stone');
 storey(b,L,7.32,13.3,n,{w:1.9,h:4.3,y:8.35,round:1},'#c4b99d','ethRust');for(let i=0;i<n;i++){voussoirs(b,X(i),8.35,1.9,4.3,T+.12,.36,.14,LT,'stone');b.box(X(i),12.6,T+.1,.42,.7,.3,LT,'stone')}
 b.box(0,13.3,T/2+.12,L+.34,.36,T+.34,LT,'stone').box(0,13.66,T/2+.03,L+.06,.75,T+.1,ST,'ethStone');
 storey(b,L,13.66,19.75,n,{w:1.6,h:3.5,y:14.75},ST,'ethStone');
 for(let i=0;i<n;i++){const x=X(i);for(const s of[-1,1])b.box(x+s*.98,14.6,T+.03,.28,3.75,.2,LT,'stone');b.box(x,18.3,T+.05,1.7,.42,.18,LT,'stone').box(x,18.74,T+.18,2.6,.2,.56,LT,'stone')}
 if(quoins)for(const s of[-1,1])b.box(s*(L/2-.55),13.7,T/2+.08,1.1,6.05,T+.12,'#c4b99d','ethRust');
 cornice(b,L,19.75);
 if(attic){storey(b,L,21.2,25.1,n,{w:1.5,h:1.9,y:22.3},ST,'ethStone',.3);b.box(0,25.1,.3,L+.4,.45,1,LT,'stone')}}
/** the middle of the town front: Semper's triumphal arch, the only part Gull left untouched */
function centre(b){const W=24,z=.6,ax=[-7.3,0,7.3],pr=[-10.95,-3.65,3.65,10.95];
 // shoulders, 1.5 m further back
 for(const s of[-1,1])b.at(s*13.55,0,-1.45,0,()=>{b.box(0,-3,.25,3.1,9.9,.55,RU,'ethRust').box(0,6.9,.3,3.3,.42,.8,LT,'stone').box(0,7.32,.25,3.1,5.98,.5,'#c4b99d','ethRust').box(0,13.3,.3,3.3,.36,.85,LT,'stone').box(0,13.66,.25,3.1,12,.5,ST,'ethStone');
  for(const y of[2.4,9,15.2])b.window(0,y,.5,1.25,3,{arch:y===9?'round':undefined,frame:LT});cornice(b,3.1,20.2,.5,0)});
 b.box(0,-3,z/2+.1,W+.3,3.1,z+.2,RU,'ethRust');
 const H=ax.map(x=>arch(x,.1,3.3,5.7,12));b.slab([[-W/2,.1],[W/2,.1],[W/2,7],[-W/2,7]],z,z,RU,'ethRust',H);
 for(const x of ax){voussoirs(b,x,.1,3.3,5.7,z+.16,.7,.18,'#c4b99d','stone',12);b.box(x,5.7,z+.14,.6,1.15,.42,LT,'stone');
  b.box(x,.1,.12,3.3,4,.12,WD,'stone');quad(b,x-1.65,4.15,x+1.65,5.8,.1,'#2d3a42','glass');b.box(x,4.05,.2,3.3,.16,.18,WD,'stone').box(x,.1,.22,.09,5.6,.1,'#3d2e20','stone');
  for(const s of[-1,1]){quad(b,x+s*.8-.5,1.5,x+s*.8+.5,3.6,.2,'#2d3a42','glass');b.box(x+s*.18,1.2,.26,.05,.5,.08,'#b08a3e','metal')}}
 for(const x of pr){b.box(x,-.4,z+.3,3,1.5,.9,RU,'ethRust').box(x,1.1,z+.22,2.7,5.9,.6,RU,'ethRust');
  if(Math.abs(x)<5)b.at(x,3.7,z+.62,0,()=>b.box(0,0,.05,.12,.7,.12,'#2c2f2e','metal').box(0,.55,.25,.08,.08,.5,'#2c2f2e','metal').cyl(0,-.2,.45,.14,.24,.62,'#ffd9a0','glow',6).cone(0,.42,.45,.32,.26,'#2c2f2e','metal',6))}
 b.box(0,7,z/2+.3,W+.5,.5,z+1.1,LT,'stone');
 // first floor: rusticated half columns
 b.slab([[-W/2,7.5],[W/2,7.5],[W/2,13.5],[-W/2,13.5]],z,z,'#c4b99d','ethRust',ax.map(x=>arch(x,8.6,2.7,4.4,12)));for(const x of ax)quad(b,x-1.5,8.5,x+1.5,13.1,.15,'#2d3a42','glass');
 for(const x of ax){voussoirs(b,x,8.6,2.7,4.4,z+.14,.45,.16,LT,'stone',12);b.box(x,12.95,z+.12,.5,.6,.36,LT,'stone');for(const e of[-.45,.45])quad(b,x+e-.05,8.6,x+e+.05,12.8,.22,WF);quad(b,x-1.35,11.6,x+1.35,11.7,.23,WF);b.balustrade(x,7.5,z+.32,2.9,1,LT,.4)}
 for(const x of pr)for(const e of[-.72,.72])b.column(x+e,7.5,z+.28,.44,6,LT,'stone');
 b.box(0,13.5,z/2+.35,W+.6,.3,z+1.2,LT,'stone').box(0,13.8,z/2+.28,W+.4,.4,z+1,ST,'stone');
 // the great hall behind Corinthian columns
 b.slab([[-W/2,14.2],[W/2,14.2],[W/2,21],[-W/2,21]],z,z,ST,'ethStone',ax.map(x=>arch(x,14.95,3.2,5.4,12)));for(const x of ax)quad(b,x-1.8,14.9,x+1.8,20.4,.15,'#2d3a42','glass');
 for(const x of ax){voussoirs(b,x,14.95,3.2,5.4,z+.14,.42,.16,LT,'stone',12);b.box(x,20.25,z+.14,.5,.7,.4,LT,'stone');for(const e of[-.53,.53])quad(b,x+e-.05,14.95,x+e+.05,20.1,.22,WF);for(const y of[16.7,18.7])quad(b,x-1.6,y-.05,x+1.6,y+.05,.23,WF);b.balustrade(x,14.2,z+.5,3.6,.95,LT,.4)}
 for(const x of pr){b.box(x,14.2,z+.45,2.8,.6,1.05,LT,'stone');for(const e of[-.72,.72])b.at(x+e,14.8,z+.5,0,()=>{b.cyl(0,0,0,.52,.46,.22,LT,'stone',12).cyl(0,.22,0,.4,.34,5,LT,'stone',12).lathe(0,5.2,0,[[.34,0],[.42,.05],[.36,.12],[.4,.4],[.55,.72]],'#d3c8aa','stone',8);for(let i=0;i<4;i++)b.box(...[[.33,.33],[-.33,.33],[.33,-.33],[-.33,-.33]][i].flatMap((v,j)=>j?[5.62,v]:[v]),.22,.3,.22,LT,'stone');b.box(0,5.92,0,1.02,.16,1.02,LT,'stone')})}
 b.box(0,20.9,z/2+.42,W+.7,.75,z+1.3,ST,'stone').box(0,21.65,z/2+.44,W+.8,.22,z+1.5,LT,'stone');for(let i=0;i<30;i++)b.box((i-14.5)*.81,21.87,z+1.02,.36,.3,.5,LT,'stone');b.box(0,22.17,z/2+.6,W+1.7,.3,z+2,LT,'stone');
 // attic with the name
 b.box(0,22.47,z/2+.1,W+.2,3.1,z+.2,ST,'ethStone');for(const x of pr)b.box(x,22.47,z+.22,2.5,3.1,.5,LT,'stone');b.box(0,25.57,z/2+.3,W+1,.35,z+1,LT,'stone').box(0,25.92,z/2+.2,W+.5,.25,z+.7,ST,'stone');
 ax.forEach((x,i)=>b.sg.text(b,'w'+i,x,24.05,z+.24,.33));
 for(let i=0;i<4;i++)b.box(0,-.75,z+1.1+(3-i)*.17,W-1+(3-i)*.3,.45+.14*i-.0,1.1+(3-i)*.36,'#a9a497','stone')}
function dome(b){const P=[[13.62,31.2],[13.3,32.4],[12.35,34.3],[10.15,37.2],[7.25,39.25],[3.95,40.6],[2.2,40.95]],BR='#97705c',RB='#b9a084';
 b.at(DX,0,DZ,12*PI/180,()=>{
  b.lathe(0,0,0,[[13.95,24.4],[13.95,30.4]],ST,'ethStone',24);
  b.lathe(0,0,0,[[14.5,27.2],[14.5,27.5],[14.05,27.6]],LT,'stone',24).lathe(0,0,0,[[14,30.2],[14.35,30.4],[14.75,30.75],[14.75,31],[13.6,31.25]],LT,'stone',24);
  b.lathe(0,0,0,P,BR,'ethDome',24);
  b.ring(24,0,()=>{for(let i=1;i<P.length;i++){const[r0,y0]=P[i-1],[r1,y1]=P[i],w0=.12+.2*r0/13,w1=.12+.2*r1/13,h=.3;   // raised ribs
    b.face([[-w0,y0,r0+h],[w0,y0,r0+h],[w1,y1+h*.7,r1+h*.8],[-w1,y1+h*.7,r1+h*.8]],RB,'ethDome').face([[w0,y0,r0+h],[w0,y0-.1,r0-.2],[w1,y1-.1,r1-.2],[w1,y1+h*.7,r1+h*.8]],RB,'ethDome').face([[-w0,y0-.1,r0-.2],[-w0,y0,r0+h],[-w1,y1+h*.7,r1+h*.8],[-w1,y1-.1,r1-.2]],RB,'ethDome')}
   b.box(0,27.6,14,.62,2.7,.4,LT,'stone').box(0,31,14.35,.5,.75,.5,LT,'stone').sphere(0,31.95,14.35,.26,LT,'stone',6)});
  b.ring(24,13.9,()=>{b.slab(arch(0,27.95,1.7,2.1,6).reverse(),.06,.1,LT,'stone').slab(arch(0,28.05,1.3,1.85,6).reverse(),.1,.06,'#2d3a42','glass');quad(b,-.04,28.05,.04,29.8,.13,WF)},PI/24);
  // lantern
  b.lathe(0,0,0,[[2.5,40.6],[2.5,41.1],[2.1,41.25],[1.75,41.3]],LT,'stone',16).cyl(0,41.2,0,1.25,1.25,3.3,'#ffcf8a','glow',12).cyl(0,41.2,0,1.3,1.3,.9,ST,'stone',12);
  b.ring(8,1.62,()=>b.cyl(0,41.25,0,.17,.15,3.1,LT,'stone',7));
  b.lathe(0,0,0,[[1.75,44.3],[2.15,44.5],[2.15,44.75],[1.75,44.85]],LT,'stone',16).dome(0,44.8,0,1.75,'#7fa08c','stone',16,1.05).cyl(0,46.6,0,.2,.12,1.2,'#7fa08c','stone',8).sphere(0,48,0,.36,'#d9b25a','metal',10).cyl(0,48.2,0,.05,.02,1.6,'#d9b25a','metal',5)})}
/** Gull's half round front on Rämistrasse */
function rotunda(b){b.at(DX,0,DZ,PI,()=>{
  for(const s of[-1,1])for(let k=2;k<=5;k++)b.at(0,0,0,s*k*PI/12,()=>b.at(0,0,17,0,()=>{const L=4.62;
    b.box(0,-1,.25,L,3.9,.5,RU,'ethRust');storey(b,L,2.9,7.6,1,{w:1.7,h:3,y:3.6,round:1},RU,'ethRust');voussoirs(b,0,3.6,1.7,3,T+.12,.4,.14,LT,'stone');b.box(0,7.6,.3,L+.16,.5,.95,LT,'stone');
    storey(b,L,8.1,18.9,1,{w:2.1,h:8,y:9.2,round:1},ST,'ethStone');voussoirs(b,0,9.2,2.1,8,T+.12,.34,.14,LT,'stone');b.box(0,12.9,.35,2.1,1,.3,'#8b8268','stone');
    b.at(-s*L/2,0,0,0,()=>b.column(0,8.1,.75,.42,10.8,LT,'stone'));
    b.box(0,18.9,.45,L+.3,.9,1.2,ST,'stone').box(0,19.8,.6,L+.4,.3,1.6,LT,'stone').box(0,20.1,.35,L+.1,.9,.6,ST,'stone').box(0,21,.4,L+.2,.22,.8,LT,'stone')}));
  // entrance bay
  b.at(0,0,17.9,0,()=>{const W=13,z=.5,ax=[-4,0,4];b.box(0,-1,-1.9,W,3,4.2,RU,'ethRust');for(const s of[-1,1])b.box(s*(W/2-.25),2,-1.9,.5,19,4,ST,'ethStone');
   b.slab([[-W/2,2],[W/2,2],[W/2,7.6],[-W/2,7.6]],z,z,RU,'ethRust',ax.map(x=>arch(x,2.3,2.2,4.4,10)));
   for(const x of ax){voussoirs(b,x,2.3,2.2,4.4,z+.14,.42,.16,LT,'stone',10);b.box(x,2.3,.1,2.2,3.2,.12,WD,'stone');quad(b,x-1.1,5.55,x+1.1,6.75,.1,'#2d3a42','glass');b.box(x,2.3,.18,.08,3.2,.08,'#3d2e20','stone');for(const s of[-1,1])quad(b,x+s*.54-.36,3.3,x+s*.54+.36,5.1,.18,'#2d3a42','glass')}
   b.box(0,7.6,.3,W+.4,.5,1.4,LT,'stone');
   b.slab([[-W/2,8.1],[W/2,8.1],[W/2,18.4],[-W/2,18.4]],z,z,ST,'ethStone',ax.map(x=>arch(x,9.2,2,7.9,10)));for(const x of ax)quad(b,x-1.2,9.1,x+1.2,17.2,.12,'#2d3a42','glass');
   for(const x of ax){voussoirs(b,x,9.2,2,7.9,z+.12,.3,.14,LT,'stone',10);b.box(x,12.9,.35,2,1,.3,'#8b8268','stone');quad(b,x-.05,9.2,x+.05,17,.2,WF);for(const y of[11,15.5])quad(b,x-1,y-.05,x+1,y+.05,.21,WF);b.balustrade(x,8.1,z+.35,2.2,1,LT,.4)}
   for(const x of[-6,-2,2,6])b.column(x,8.1,z+.45,.44,10.3,LT,'stone');
   b.box(0,18.4,.25,W+.5,1.5,2,ST,'stone').box(0,19.9,.4,W+1,.35,2.6,LT,'stone').box(0,20.25,.1,W+.1,1.35,1.4,ST,'ethStone').box(0,21.6,.2,W+.5,.25,1.8,LT,'stone');
   b.sg.text(b,'all',0,19.12,1.28,.44);
   for(let i=0;i<3;i++)b.box(0,1.2,1+(2-i)*.2,W+1+(2-i)*.8,.8+.15*i,1.6+(2-i)*.4,'#a9a497','stone')})})}
/** Sgraffito of the north front: pale scratched drawing on dark plaster, painted once and hung bay by bay */
function sgraffito(kit){const THREE=kit.THREE,c=document.createElement('canvas');c.width=1024;c.height=1024;const g=c.getContext('2d'),bg='#59544a',fg='#d8cdaf';g.fillStyle=bg;g.fillRect(0,0,1024,512);g.strokeStyle=g.fillStyle=fg;g.lineWidth=5;
 const curl=(x,y,s,d)=>{g.beginPath();for(let i=0;i<34;i++){const a=i*.33,r=s*(1-i/36);g.lineTo(x+d*Math.cos(a)*r,y+Math.sin(a)*r)}g.stroke()};
 g.strokeRect(12,12,744,232);g.strokeRect(24,24,720,208);                       // frieze: medallion with a head between scrolls
 g.beginPath();g.arc(384,128,88,0,7);g.stroke();g.beginPath();g.arc(384,128,76,0,7);g.fill();g.fillStyle=bg;g.beginPath();g.ellipse(388,112,32,40,0,0,7);g.fill();g.beginPath();g.ellipse(380,186,54,34,0,PI,0);g.fill();g.beginPath();g.moveTo(414,104);g.lineTo(432,124);g.lineTo(412,130);g.fill();g.fillStyle=fg;
 for(const d of[-1,1]){curl(384+d*170,128,62,d);curl(384+d*288,128,50,-d);for(let i=0;i<7;i++){g.beginPath();g.ellipse(384+d*(112+i*36),128+(i%2?64:-64),18,7,d*.6*(i%2?1:-1),0,7);g.fill()}}
 g.strokeRect(780,12,232,488);                                                  // pier: candelabrum
 g.fillRect(890,60,12,400);for(const[y,w]of[[450,70],[380,40],[300,56],[210,36],[130,50]]){g.beginPath();g.ellipse(896,y,w,13,0,0,7);g.fill();for(const d of[-1,1])curl(896+d*58,y-34,28,d)}g.beginPath();g.moveTo(896,28);g.quadraticCurveTo(925,70,896,92);g.quadraticCurveTo(867,70,896,28);g.fill();
 g.strokeRect(12,268,744,232);g.font='600 74px Georgia,serif';g.textAlign='center';g.fillText('NON FUERAT',384,368);g.fillText('NASCI',384,452);
 const TX={all:['EIDGENÖSSISCHE TECHNISCHE HOCHSCHULE',44,'#40392c'],w0:['EIDGENÖSSISCHE',80,'#40392c'],w1:['TECHNISCHE',80,'#40392c'],w2:['HOCHSCHULE',80,'#40392c'],mensa:['MENSA POLYTERRASSE',70,'#26303a',1],view:['Grossmünster   Fraumünster   St. Peter   Üetliberg',38,'#20303a',1]},row={};let Y=520;
 for(const k in TX){const[str,px,col,sans]=TX[k];g.font=`600 ${px}px ${sans?'Arial,sans-serif':'Georgia,serif'}`;g.fillStyle=col;g.fillText(str,512,Y+px*.86);const w=Math.min(1020,g.measureText(str).width+8),h=px*1.1;row[k]=[.5-w/2048,1-(Y+h)/1024,.5+w/2048,1-Y/1024,w/px,1.1];Y+=h+4}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const pos=[],uv=[],nor=[],UV={f:[.014,.764,.736,.987],p:[.763,.513,.987,.987],m:[.014,.514,.736,.737]};
 const add=(z,y,w,h,k,off)=>{const[a,q,d,e]=UV[k],x=-(off+.5),co=Math.cos(RY),si=Math.sin(RY);const v=[[-w/2,0,a,q],[w/2,0,d,q],[w/2,h,d,e],[-w/2,0,a,q],[w/2,h,d,e],[-w/2,h,a,e]];for(const[p,r,U,V]of v){pos.push(x*co+(z+p)*si,y+r,-x*si+(z+p)*co);uv.push(U,V);nor.push(-co,0,si)}};
 const text=(b,k,x,y,z,size)=>{const[a,q,d,e,W,H]=row[k],w=W*size/.7/2,h=H*size/.7/2,n=new THREE.Vector3(0,0,1).transformDirection(b.m);for(const[X,Yy,U,V]of[[-w,-h,a,q],[w,-h,d,q],[w,h,d,e],[-w,-h,a,q],[w,h,d,e],[-w,h,a,e]]){const v=new THREE.Vector3(x+X,y+Yy,z).applyMatrix4(b.m);pos.push(v.x,v.y,v.z);uv.push(U,V);nor.push(n.x,n.y,n.z)}};
 return{add,text,mesh(){const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));const m=new THREE.Mesh(G,new THREE.MeshStandardMaterial({map:t,roughness:.95,alphaTest:.35,polygonOffset:true,polygonOffsetFactor:-2}));m.receiveShadow=true;return m}}}
const ty=w=>w<66?-.3:w<78?-.3-(w-66)/30:-.72-(w-78)*.004;                         // terrace falls gently to the town
function terrace(b,kit){const R=31.4,E=103.6,r=kit.rng('polyterrasse');
 b.railing([[-R,ty(E),E],[R,ty(E),E]],1.1,'#4a5154',2.1,4);b.box(0,ty(E)+1.1,E,R*2,.05,.16,'#8a6a45','stone');
 for(const s of[-1,1]){b.box(s*(R+.35),-5.5,84,.4,4.95,40,CO,'stone');b.railing([[s*R,ty(66),66],[s*R,ty(78),78],[s*R,ty(E),E]],1.1,'#4a5154',2.1,4)}
 // the garden beside the terrace lies two metres higher: a wall holds it
 for(const s of[-1,1])b.box(s*32,-1.5,57.5,1.1,3.55,17,'#b9ae93','ethRust').box(s*32,2.05,57.5,1.35,.18,17.3,LT,'stone');
 // planted edge above the glass front of the Mensa
 b.box(0,-1.9,E+1.25,R*2+1.2,1.35,2.1,CO,'stone').box(0,-.56,E+1.25,R*2+.6,.08,1.7,'#3d3226');
 for(let i=0;i<36;i++)b.at((i-17.5)*1.73,-.55,E+1.2+(r()-.5)*.6,r()*6,()=>b.sphere(0,.12,0,.6+r()*.28,['#5f7a43','#6d8448','#4f6b3c','#7a7f4a'][r()*4|0],'leaf',5));
 b.box(0,-14.5,E+1.7,R*2,12.6,.16,'#31434b','ethOn');for(let i=0;i<=26;i++)b.box((i-13)*2.41,-14.5,E+1.86,.12,12.6,.22,'#3b4144','metal');for(const y of[-13,-9.6,-5.8,-2.2])b.box(0,y,E+1.9,R*2+.2,.35,.4,'#5a5f60','metal');
 b.box(0,-16,E+3.5,R*2+.8,6.9,3.2,CO,'stone').box(0,-9.1,E+3.5,R*2+1,.16,3.4,'#a5a39b','stone');   // plinth along the slope
 b.sg.text(b,'mensa',-19,-1.25,E+2.33,.6);
 // seats along the view and in the sun by the wall
 const seat=l=>{b.box(0,-.2,0,l,.55,.5,CO,'stone');for(let i=0;i<4;i++)b.box(0,.36,-.21+i*.14,l-.06,.06,.11,'#96734c','stone')};
 for(let i=0;i<7;i++)b.at((i-3)*8.6,ty(E-3),E-3,0,()=>seat(4.2));for(const s of[-1,1])for(let i=0;i<2;i++)b.at(s*(18.5+i*7),ty(58),59.6,0,()=>seat(4.2));
 for(const s of[-1,1])for(let i=0;i<4;i++){const w=68+i*8.6;b.at(s*27.6,ty(w),w,0,()=>{b.box(0,-.3,0,2.6,.9,2.6,CO,'stone').box(0,.56,0,2.3,.09,2.3,'#3d3226');b.box(-s*1.65,-.2,0,.6,.62,2.6,'#96734c','stone');
   for(let k=0;k<7;k++){const a=r()*7,q=r()*.9;b.sphere(Math.sin(a)*q,.75+r()*.45,Math.cos(a)*q,.46+r()*.25,['#5d7c40','#6f8a49','#486a38'][r()*3|0],'leaf',5)}})}
 for(const s of[-1,1])for(const w of[64,82,98])b.at(s*22.5,ty(w),w,0,()=>b.cyl(0,-.2,0,.07,.05,4.2,'#3e4649','metal',8).cyl(0,3.95,0,.3,.3,.1,'#3e4649','metal',12).cyl(0,3.8,0,.22,.26,.16,'#ffe2b0','glow',12));
 // panorama table: names in their true order, left is south
 b.at(9,ty(E-.7),E-.75,PI,()=>{for(const s of[-1,1])b.box(s*1.1,0,0,.08,.95,.08,'#4a5154','metal');b.at(0,1,0,0,()=>{b.box(0,-.03,0,2.7,.05,.6,'#cfd2cf','metal');b.at(0,.035,0,0,()=>b.sg.text(b,'view',0,0,0,.075),1,-PI/2)},1,.5)});
}
export default{id:'eth',name:'ETH Hauptgebäude',x:761,z:-373,radius:1800,hide:[],clear:[],
 build(ctx,kit){pane=0;materials(kit);const b=new kit.Builder(),sg=sgraffito(kit);b.sg=sg;
  // fronts lie on the surveyed walls, so faces turned to the wall are left out
  const geo=b.geo;b.geo=function(g,c,m='stone',l){m=m==='matte'?'stone':m==='glass'?'ethOff':m;if(b.lean){g=g.index?g.toNonIndexed():g;const P=g.attributes.position.array,N=g.attributes.normal?.array;if(N){const p=[],q=[];for(let i=0;i<P.length;i+=9)if(N[i+2]>-.9)for(let e=0;e<9;e++){p.push(P[i+e]);q.push(N[i+e])}g=new kit.THREE.BufferGeometry();g.setAttribute('position',new kit.THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new kit.THREE.Float32BufferAttribute(q,3))}}return geo.call(this,g,c,m,l)};
  // F(angle, along, out, ...) puts a front on a surveyed wall: west 0, south 90, east 180, north -90
  const F=(ry,x,z,L,n,o)=>b.at(x,0,z,ry,()=>front(b,L,n,o)),S=PI/2;
  b.at(0,0,0,RY,()=>{
   b.at(-.2,0,51.95,0,()=>centre(b));
   for(const s of[-1,1]){
    F(0,s*32.4-.2,47.6,34.4,8,{quoins:false});F(0,s*57+(s<0?-.1:-.2),53.05,15.1,3,{});
    b.at(s*49.6-.2,0,50.3,-s*S,()=>{b.box(0,-3,.1,5.6,9.9,.2,RU,'ethRust').box(0,6.9,.1,5.6,6.4,.18,'#c4b99d','ethRust').box(0,13.3,.1,5.6,6.5,.2,ST,'ethStone');cornice(b,5.4,19.75,.2,0)});
    const e=s<0?64.05:63.6;F(s*S,s*e,38.6,28.7,6,{quoins:false});F(s*S,s*(s<0?64.6:e),-9.6,28.6,6,{quoins:false,low:3.6});
    b.at(s*(e+1.45),0,14.5,s*S,()=>{front(b,19.4,4,{low:2.9});b.box(0,21.2,-.6,19.2,3.6,1.8,ST,'ethStone').box(0,24.8,-.6,20,.4,2.6,LT,'stone')});
    F(s*S,s*59.75,-30.2,12.2,3,{quoins:false,low:3.6});F(s*S,s*75.8,-47.6,21.4,4,{low:4});F(0,s*69.6,-35.8,11,2,{quoins:false,low:3.6});F(PI,s*69.3,-58.6,11.6,2,{low:4.2});
    F(PI,s*52.9,-64.1,21.9,5,{low:4});F(-s*S,s*41.55,-48.5,30.6,7,{low:4});F(PI,s*28.9,-33.1,25.6,6,{low:4,attic:1,quoins:false});
    b.box(s*63.8,-1,-61.4,.4,21,5.2,ST,'ethStone')}
   dome(b);rotunda(b);terrace(b,kit)});
  // north front, both long stretches and the middle
  for(const[c,L,n,o]of[[38.6,28.7,6,64.05+T],[-9.6,28.6,6,64.6+T],[14.5,19.4,4,65.5+T]]){const s=L/n;for(let i=0;i<n;i++){const z=c+(i-(n-1)/2)*s;sg.add(z,13.72,s-.12,.62,'f',o-.4);if(i<n-1)sg.add(z+s/2,14.85,s-2.75,3.6,'p',o-.46)}}
  sg.add(14.5,21.75,7.2,2.6,'m',65.5+.32-.46);
  const G=b.build();G.add(sg.mesh());return G}};
