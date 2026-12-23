// Opernhaus Zürich, Fellner & Helmer 1891. Built in the house's own axes: +z is the main front towards Sechseläutenplatz, +x the lake side.
// Outline, cornice, attic, stage house and lantern heights follow the official model (id D8B33F55).
const W='#efebe0',S='#d5d0c2',S2='#bdb8ab',PL='#8f8d86',ROOF='#71807a',ROOF2='#5f6d68',IRON='#23282a',GOLD='#d9ab48',GL='#3a474e',WOOD='#4c3524',PI=Math.PI,CX=.45;
export default{id:'opernhaus',name:'Opernhaus Zürich',x:711,z:897,y:3.29,rot:-2.6748,radius:1400,hide:[{id:'D8B33F55'}],
build(ctx,kit){const{THREE,MAT,patch}=kit,b=new kit.Builder();
 // floodlights: warm, strongest just above the ground, the terrace and the main cornice, fading upwards
 const flood='{float y=wp.y-3.29;float a=exp(-max(y-.8,0.)*.28)*step(y,6.7)+exp(-max(y-6.7,0.)*.13)*step(6.7,y)*step(y,16.)+.75*exp(-max(y-16.,0.)*.12)*step(16.,y);totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.66,.33)*uNight*a*.5*(1.-.75*abs(wn.y));}';
 const std=o=>new THREE.MeshStandardMaterial({vertexColors:true,roughness:.9,...o}),weather='diffuseColor.rgb*=.9+.09*n3(wp*vec3(1.1,.5,1.1))+.05*n3(wp*6.);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.8,.8,.77),smoothstep(.45,.85,n3(wp*vec3(2.6,.22,2.6)))*.35);';
 MAT.opStone??=patch(std(),{color:weather,emit:flood});
 MAT.opRust??=patch(std(),{color:weather+`{vec3 t=normalize(vec3(wn.z,0.,-wn.x)+1e-5);float u=dot(wp,t);float r=(wp.y-3.29)/.56;float q=u/1.15+step(1.,mod(floor(r),2.))*.5;float far=clamp(1.-length(wp-cameraPosition)/110.,.25,1.);float j=max(smoothstep(.9,.95,abs(fract(r)*2.-1.)),smoothstep(.95,.975,abs(fract(q)*2.-1.)))*step(abs(wn.y),.5);diffuseColor.rgb*=(.95+.09*h31(vec3(floor(r),floor(q),3.)))*(1.-.42*j*far);}`,emit:flood});
 MAT.opGlass??=patch(std({roughness:.07,metalness:.5}),{emit:'totalEmissiveRadiance+=vec3(1.,.68,.34)*uNight*(1.15+.6*n3(wp*vec3(1.4,.9,1.4)));'});
 MAT.opRoof??=patch(std({roughness:.6,metalness:.25}),{color:'diffuseColor.rgb*=.8+.3*n3(wp*vec3(.9,.35,.9));{vec3 t=normalize(vec3(wn.z,0.,-wn.x)+1e-5);diffuseColor.rgb*=1.-.28*smoothstep(.86,.95,abs(fract(dot(wp,t)/.65)*2.-1.))*clamp(1.4-length(wp-cameraPosition)/140.,0.,1.);}',emit:'totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.7,.4)*uNight*.12;'});
 const ST='opStone',RU='opRust',bx=(x,y,z,w,h,d,c=S,m=ST)=>b.box(x,y,z,w,h,d,c,m);
 // outline of an opening, y = sill
 const out=(x,y,w,h,k='round',g=0,n=10)=>{const r=w/2+g,p=[];if(k==='oval'){for(let i=0;i<16;i++){const a=i/16*2*PI;p.push([x+Math.cos(a)*r,y+h/2+Math.sin(a)*(h/2+g)])}return p}
  p.push([x-r,y-g],[x+r,y-g]);if(k==='flat')p.push([x+r,y+h+g],[x-r,y+h+g]);else for(let i=0;i<=n;i++){const a=i/n*PI;p.push([x+Math.cos(a)*r,y+h-w/2+Math.sin(a)*r])}return p};
 // wall facing +z on z=0 with real reveals; ops:{x,y,w,h,k,ped,door,open,lite}
 const wall=(w,y0,y1,ops=[],o={})=>{const d=o.d||.55;b.slab([[-w/2,y0],[w/2,y0],[w/2,y1],[-w/2,y1]],0,d,o.col||W,o.mat||ST,ops.map(q=>out(q.x,q.y,q.w,q.h,q.k)));for(const q of ops)dress(q,d)};
 const dress=(q,d)=>{const{x,y,w,h,k='round',ped,door,open,lite}=q,g=lite?.14:.22,top=y+h;
  if(door)b.slab([[x-w/2-g,y],[x+w/2+g,y],...out(x,y,w,h,k,g).slice(2)],.1,.1,S,ST,[[[x-w/2,y+.02],[x+w/2,y+.02],...out(x,y,w,h,k).slice(2)]]);else b.slab(out(x,y,w,h,k,g),.1,.1,S,ST,[out(x,y,w,h,k)]);
  if(k==='round'){const r=w/2,cy=top-r;b.slab([[x-.13,cy+r-.04],[x+.13,cy+r-.04],[x+.22,cy+r+.5],[x-.22,cy+r+.5]],.24,.24,S,ST)}
  if(!open){b.slab(out(x,y,w,h,k,.05),-d+.2,.06,GL,'opGlass');const z=-d+.24,c=door?WOOD:'#e6e1d3',m=door?'wood':'matte';
   if(k!=='oval'){b.box(x,y,z,.09,h-(k==='round'?.05:0),.08,c,m);const tr=k==='round'?h-w/2:h*.72;b.box(x,y+tr-.05,z,w,.11,.1,c,m);if(!lite){for(const s of[-1,1])b.box(x+s*(w/2-.05),y,z,.1,tr,.08,c,m);b.box(x,y+tr*.5,z,w,.05,.06,c,m);if(k==='round'&&w>1.4)for(const a of[-.75,.75])b.tube([[x,y+tr,z],[x+Math.sin(a)*w/2,y+tr+Math.cos(a)*w/2,z]],.03,c,m,4)}
    if(door){b.box(x,y,z,w,.95,.1,c,m);for(const s of[-.1,.1])b.box(x+s,y+1,z+.07,.04,.35,.05,GOLD,'gold')}}}
  if(!door&&k!=='oval')bx(x,y-.32,.14,w+.6,.14,.34);
  if(ped){const Y=top+.62,a=w/2+.55;for(const s of[-1,1]){bx(x+s*(w/2+.38),y-.18,.1,.24,h+.66,.2);b.slab([[s*.1,0],[-s*.1,0],[-s*.06,-.45],[s*.06,-.45]].map(p=>[x+s*(w/2+.38)+p[0],Y+p[1]]),.3,.2,S,ST)}
   bx(x,Y-.12,.18,a*2,.16,.4);if(ped==='tri')b.slab([[x-a,Y+.04],[x+a,Y+.04],[x,Y+.82]],.2,.24,S,ST).face([[x-a-.08,Y+.06,.44],[x,Y+.94,.44],[x,Y+.94,0],[x-a-.08,Y+.06,0]].reverse(),S2,ST).face([[x+a+.08,Y+.06,.44],[x,Y+.94,.44],[x,Y+.94,0],[x+a+.08,Y+.06,0]],S2,ST);
   else{const p=[],p2=[];for(let i=0;i<=10;i++){const t=(i/10-.5)*2;p.push([x-t*a,Y+.04+.75*(1-t*t)])}b.slab(p,.36,.36,S,ST);for(let i=1;i<10;i++){const t=(i/10-.5)*2;p2.push([x-t*a*.86,Y+.1+.58*(1-t*t)])}b.slab(p2,.38,.02,W,ST)}
   b.sphere(x,Y+.34,.36,.17,S,ST,7)}};
 // cornice with dentils along a wall of width w on z=0, y0..y0+1.5
 const enta=(w,y,o={})=>{const e=o.e??0,L=w+e*2;bx(0,y,.05,L+.1,.42,.14);bx(0,y+.3,.1,L+.2,.1,.24);bx(0,y+.42,.02,L,.55,.1,W);if(!o.lite){const n=Math.floor(L/.5);for(let i=0;i<n;i++)bx(-L/2+(i+.5)*L/n,y+.97,.2,.24,.18,.28)}bx(0,y+.95,.06,L+.12,.2,.16);bx(0,y+1.15,.22,L+.76,.16,.76);bx(0,y+1.31,.27,L+.96,.19,.92,W)};
 const band=(w,y)=>{bx(0,y,.08,w+.2,.2,.3);bx(0,y+.2,.14,w+.36,.18,.42);bx(0,y+.38,.04,w+.1,.22,.2,W)};
 const bal=(x,y,z,l,ry=0,step=.42)=>b.at(x,y,z,ry,()=>{bx(0,0,0,l,.16,.34);bx(0,.84,0,l,.15,.38);const n=Math.floor((l-.3)/step);for(let i=0;i<n;i++)b.lathe(-l/2+.15+(i+.5)*(l-.3)/n,.16,0,[[.07,0],[.115,.18],[.05,.46],[.085,.68]],S,ST,6);for(const s of[-1,1])bx(s*(l/2-.02),0,0,.4,1.06,.44)});
 // Corinthian column and flat pilaster
 const leaves=(r,h,y,n)=>{for(let j=0;j<2;j++)b.ring(n,0,()=>b.face([[-r*.34,y+j*h*.36,r*(.98+j*.1)],[r*.34,y+j*h*.36,r*(.98+j*.1)],[r*.26,y+h*(.34+j*.36),r*(1.42+j*.2)],[-r*.26,y+h*(.34+j*.36),r*(1.42+j*.2)]],j?S:W,ST),j*PI/n)};
 const col=(x,y,z,r,h)=>b.at(x,y,z,()=>{const c=r*2.2;bx(0,0,0,r*2.8,r*.5,r*2.8);b.lathe(0,r*.5,0,[[r*1.35,0],[r*1.35,r*.22],[r*1.12,r*.35],[r*1.2,r*.55],[r,r*.7],[r*1.02,h*.35],[r*.86,h-c],[r*.98,h-c+.03],[r*.86,h-c+.07],[r*.95,h-r*1.1],[r*1.3,h-r*.35]],W,ST,16);leaves(r*.9,c*.9,h-c,8);for(let i=0;i<4;i++)b.at(0,0,0,PI/4+i*PI/2,()=>b.sphere(0,h-r*.5,r*1.45,r*.24,S,ST,6));bx(0,h-r*.35,0,r*2.8,r*.35,r*2.8)});
 const pil=(x,y,w,h)=>{bx(x,y,.12,w+.16,.34,.36);bx(x,y+.3,.08,w,h-.3,.2,W);bx(x,y+h-w*1.1,.1,w*.94,.08,.26);for(const s of[-.3,0,.3])for(const j of[0,1])bx(x+s*w,y+h-w*1.0+j*w*.36,.2+j*.04,w*.26,w*.34,.1+j*.04,j?S:W);for(const s of[-1,1])b.sphere(x+s*w*.45,y+h-w*.2,.22,w*.14,S,ST,6);bx(x,y+h-.12,.12,w+.2,.12,.34)};
 const garland=(x,y,w)=>{const p=[];for(let i=0;i<=8;i++){const t=i/8*2-1;p.push([x+t*w/2,y-(1-t*t)*w*.28,.1])}b.tube(p,.09,S,ST,5);for(const s of[-1,1])b.sphere(x+s*w/2,y,.12,.13,S,ST,6)};
 // draped figure, 1 unit = body height; a = arms, wings, thing held
 const fig=(x,y,z,h,ry=0,o={})=>b.at(x,y,z,ry,()=>{const c=o.c||S,m=ST;b.at(0,0,0,0,()=>b.lathe(0,0,0,[[.17,0],[.15,.08],[.125,.3],[.13,.46],[.1,.58],[.125,.72],[.12,.79],[.05,.84],[.04,.87]],c,m,9),[1,1,.8]);
  for(let i=0;i<5;i++){const a=-1+i*.5;b.tube([[Math.sin(a)*.1,.55,Math.cos(a)*.08],[Math.sin(a+.15)*.16,.02,Math.cos(a+.15)*.13]],.018,c,m,4)}
  b.sphere(0,.93,.01,.062,c,m,8);b.sphere(0,.96,-.03,.055,c,m,6);b.tube([[-.13,.72,.09],[.02,.6,.12],[.14,.42,.08]],.03,c,m,5);
  const arm=(s,p)=>b.tube([[s*.11,.78,0],...p],.03,c,m,5);const t=o.do||'rest';
  if(t==='raise')arm(1,[[.2,.9,.05],[.24,1.12,.08]]);else arm(1,[[.2,.62,.05],[.13,.5,.15]]);arm(-1,t==='spread'?[[-.26,.74,.06],[-.38,.86,.1]]:[[-.21,.62,.03],[-.17,.46,.12]]);
  if(o.has==='wreath')b.torus(.24,1.2,.08,.075,.02,GOLD,'gold',12);if(o.has==='trumpet')b.at(.2,1.06,.12,0,()=>b.cyl(0,-.06,0,.012,.014,.32,GOLD,'gold',6).cone(0,.26,0,.012,.01,GOLD,'gold',6).lathe(0,.24,0,[[.014,0],[.03,.05],[.065,.08]],GOLD,'gold',8),1,.9,0);
  if(o.has==='lyre'){b.tube([[-.17,.42,.17],[-.27,.55,.17],[-.22,.72,.17],[-.27,.8,.17]],.016,c,m,5,true).tube([[-.13,.42,.17],[-.03,.55,.17],[-.08,.72,.17],[-.03,.8,.17]],.016,c,m,5,true);b.box(-.15,.7,.17,.2,.02,.03,c,m).box(-.15,.38,.17,.12,.06,.05,c,m);for(const s of[-.03,0,.03])b.box(-.15+s,.42,.17,.006,.28,.006,GOLD,'gold')}
  if(o.wings)for(const s of[-1,1])b.at(s*.05,.7,-.09,-s*.45,()=>{for(let i=0;i<5;i++){const L=.62-i*.075,a=.22+i*.3,q=[[0,0],[.35,.075],[.8,.06],[1,0],[.7,-.05],[.3,-.05]].map(([u,v])=>[s*(Math.sin(a)*u+Math.cos(a)*v)*L,(Math.cos(a)*u-Math.sin(a)*v)*L]);b.slab(s>0?q.reverse():q,-i*.012,.03,c,m)}})},h);
 const group=(x,y,z,k=1)=>b.at(x,y,z,0,()=>{bx(0,0,0,2.7,.34,1.5);b.sphere(0,.45,-.1,.62,S,ST,9);fig(0,.75,0,2.35,0,{wings:1,do:'raise',has:k>0?'wreath':'trumpet',c:W});
  for(const s of[-1,1])b.at(s*.85,.34,.25,s*.45,()=>{b.sphere(0,.22,0,.42,S,ST,8);b.tube([[0,.45,.1],[s*.12,.5,.5],[s*.14,0,.6]],.14,S,ST,6);fig(0,.1,-.05,1.5,0,{c:S,has:s*k>0?'lyre':''})})});
 const bust=(x,y,z,s=1)=>b.at(x,y,z,0,()=>{b.lathe(0,0,0,[[.24,0],[.24,.08],[.13,.16],[.12,.3],[.17,.36]],S,ST,10);b.at(0,.36,0,0,()=>b.lathe(0,0,0,[[.12,0],[.3,.2],[.36,.38],[.3,.5],[.12,.56],[.1,.7]],W,ST,10),[1,1,.62]);b.at(0,.84,.03,0,()=>b.sphere(0,0,0,.17,W,ST,10),[.86,1.15,1]);b.sphere(0,.93,-.05,.18,S,ST,8);b.box(0,.8,.19,.045,.09,.06,W,ST);b.tube([[-.26,.72,.12],[0,.5,.24],[.26,.72,.12]],.04,S,ST,5)},s);
 const urn=(x,y,z,s=1)=>b.lathe(x,y,z,[[.26,0],[.26,.12],[.1,.22],[.1,.32],[.34,.62],[.36,.86],[.24,.98],[.28,1.05],[.05,1.25],[.09,1.36],[0,1.5]].map(p=>[p[0]*s,p[1]*s]),S,ST,10);
 const cand=(x,y,z,s=1)=>b.at(x,y,z,()=>{b.lathe(0,0,0,[[.42,0],[.42,.18],[.28,.3],[.24,.75],[.3,.85],[.1,1],[.075,1.5],[.11,1.56],[.06,1.7],[.05,3],[.12,3.08],[.05,3.2],[.04,3.7]],IRON,'metal',10);b.ring(3,.24,()=>b.sphere(0,.16,.1,.11,IRON,'metal',6));const G='#fff0d0';
  b.ring(4,0,()=>{b.tube([[0,2.95,0],[0,2.78,.3],[0,2.95,.6],[0,3.2,.6]],.03,IRON,'metal',5,true);b.lathe(0,3.18,.6,[[.04,0],[.12,.08]],IRON,'metal',8);b.sphere(0,3.42,.6,.19,G,'glow',10);b.cone(0,3.6,.6,.06,.12,IRON,'metal',6)});b.lathe(0,3.66,0,[[.04,0],[.13,.1]],IRON,'metal',8);b.sphere(0,3.96,0,.22,G,'glow',10);b.cone(0,4.16,0,.07,.16,IRON,'metal',6)},s);
 const N=(n,sp,f)=>Array.from({length:n},(_,i)=>f((i-(n-1)/2)*sp));
 const floors=(w,xs,o={})=>{wall(w,-2.5,6.2,xs.map(x=>({x,y:2.5,w:1.45,h:2.75,lite:o.lite})),{mat:RU,col:S});bx(0,-2.5,.06,w+.12,3.7,.2,PL);wall(w,6.2,o.top||13.9,xs.map(x=>({x,y:7.9,w:1.5,h:o.h||3.5,ped:o.ped?.(x),lite:o.lite})));band(w,6.2)};
 b.at(CX,0,0,()=>{
 for(const s of[-1,1]){
  // front wings and corner pavilions
  b.at(s*12.2,0,26.6,0,()=>{floors(4.5,[0],{ped:()=>'tri'});enta(4.5,13.9);garland(0,13.45,1.9)});
  b.at(s*16.2,0,27,0,()=>{floors(3.7,[0],{ped:()=>'seg'});for(const t of[-1,1])pil(t*1.5,6.8,.52,7.1);enta(3.7,13.9);garland(0,13.45,1.5)});
  bal(s*12.2,15.4,26.45,4);bx(s*16.2,15.4,26.6,3.7,1.2,.9,W);bx(s*16.2,16.6,26.6,4,.16,1.15);group(s*16.2,16.76,26.55,s);
  // lake and Falkenstrasse sides
  b.at(s*18.05,0,23.6,s*PI/2,()=>{floors(6.8,[-1.6,1.6],{ped:x=>x*s<0?'tri':'seg'});for(const t of[-3.1,0,3.1])pil(t,6.8,.5,7.1);enta(6.8,13.9)});bal(s*17.85,15.4,23.2,5.6,PI/2);
  b.at(s*17.3,0,10.6,s*PI/2,()=>{floors(19.2,N(5,3.7,x=>x),{top:10.2,h:1.9});b.at(0,-3.7,0,0,()=>enta(19.2,13.9));for(const x of N(6,3.7,x=>x))pil(x,6.8,.5,3.4)});bal(s*17.2,11.7,10.6,18.6,PI/2,.55);
  b.at(s*12.7,0,10.6,s*PI/2,()=>{wall(19.4,11.2,13.9,N(5,3.7,x=>({x,y:12,w:1.1,h:1.3,k:'oval',lite:1})));enta(19.4,13.9,{lite:1})});bx(s*15,11.3,10.6,4.7,.4,19.2,ROOF2,'opRoof');
  bx(s*15.2,6,20.3,5.1,9.4,.5,W);bx(s*15.2,6,.95,5.1,9.4,.5,W);
  b.at(s*18,0,-15.1,s*PI/2,()=>{floors(32.4,N(8,3.95,x=>x),{lite:1,ped:x=>Math.abs(x)<2||Math.abs(x)>13?'tri':0});for(const x of[-15.9,-12,12,15.9])pil(x,6.8,.55,7.1);enta(32.4,13.9)});bal(s*17.8,15.4,-15.1,31.6,PI/2,.6);
  // flanks of the central pavilion
  b.at(s*7.8,0,30.8,0,()=>{floors(4.4,[0],{ped:()=>'seg',h:3.7});for(const t of[-1,1]){pil(t*1.86,6.8,.6,7.1);pil(t*1.22,6.8,.45,7.1)}enta(4.4,13.9);bx(0,15.4,-.9,4.3,1.75,2.7,W);bx(0,17.15,-.9,4.6,.2,3);b.slab(out(0,15.65,3,1.2,'flat'),.5,.06,S,ST);garland(0,16.65,2.2);group(0,17.35,-.8,s)});
  b.at(s*10,0,28.7,s*PI/2,()=>{wall(4.2,-2.5,6.2,[],{mat:RU,col:S});wall(4.2,6.2,13.9);bx(0,-2.5,.06,4.2,3.7,.2,PL);band(4.2,6.2);pil(-1.5*s,6.8,.55,7.1);enta(4.2,13.9)});
  // return walls of the loggia
  bx(s*5.75,6.2,29.6,.4,7.8,2.4,W);
 }
 // back front and roofs
 b.at(0,0,-31.3,PI,()=>{floors(36,N(9,3.95,x=>x),{lite:1});enta(36,13.9);b.at(0,0,.7,0,()=>{bx(0,-2.5,-.4,15,16.3,.7,W);for(const x of N(4,4.6,x=>x))pil(x,6.8,.6,7);for(const x of N(3,4.6,x=>x)){b.slab(out(x,7.6,2,4.6),.0,.02,GL,'opGlass');b.slab(out(x,7.6,2,4.6,'round',.2),.12,.16,S,ST,[out(x,7.6,2,4.6)]);b.slab(out(x,-2,2.4,6.4,'flat'),.02,.06,WOOD,'wood')}enta(15,13.85)})});
 bx(0,15,-15.1,35.8,.35,32,ROOF2,'opRoof');bx(0,15,23.6,35.6,.35,6.2,ROOF2,'opRoof');bx(0,15,28.4,19.8,.35,4.4,ROOF2,'opRoof');
 // ground floor and loggia of the centre: three bays
 const B=3.72,xs=[-B,0,B];
 b.at(0,0,30.8,0,()=>{wall(11.3,-2.5,6.2,xs.map(x=>({x,y:-.62,w:1.9,h:5.5,door:1})),{mat:RU,col:S})});
 b.at(0,0,28.4,0,()=>{wall(11.6,6.2,13.95,xs.map(x=>({x,y:6.95,w:2,h:4.55,door:1})),{col:W});for(const x of xs){bx(x,12.02,.22,1.1,.18,.5);b.at(x,12.2,.3,0,()=>bust(0,0,0,1.15));b.slab(out(x,12.05,1.35,1.75,'round',.12),.06,.06,S2,ST)}for(const x of[-B*1.5,-B/2,B/2,B*1.5])pil(x*.985,6.8,.5,7.1)});
 bx(0,6.2,29.8,11.6,.5,2.6,S2);bx(0,13.75,29.6,11.6,.2,2.4,W);
 b.at(0,0,30.8,0,()=>{for(const i of[-1.5,-.5,.5,1.5]){const x=i*B*.97;for(const t of Math.abs(i)>1?[-Math.sign(i)*.02]:[-.36,.36]){bx(x+t,6.7,-.3,.72,.95,.8);col(x+t,7.65,-.3,.27,6.25)}}bx(0,13.9,-.35,11.5,1.45,.8,W);enta(11.3,13.9);for(const x of xs)b.at(x,0,-.3,0,()=>bal(0,6.7,0,2.35,0,.36));
  bal(-3.7,15.4,-.25,4);bal(3.7,15.4,-.25,4);bx(0,15.4,-.5,3.5,1.5,1.7,W);bx(0,16.9,-.5,3.8,.18,1.95);b.slab(out(0,15.6,2.9,1.1,'flat'),.4,.06,S,ST);garland(0,16.5,2);
  b.at(0,17.08,-.5,0,()=>group(0,0,0,1),1.22)});
 // porch: arches on three sides, paired columns, terrace with balustrade above
 const Z=35,F=-.72;b.at(0,0,Z-.45,0,()=>{wall(11.2,-2.5,5.5,xs.map(x=>({x:x*.98,y:F,w:2.25,h:5.6,open:1,door:1})),{mat:RU,col:S,d:.75});
  for(const i of[-1.5,-.5,.5,1.5])for(const t of[-.31,.31]){const x=i*B*.965+t*(Math.abs(i)>1?.9:1);bx(x,-2,.36,.6,2.9,.66,PL);bx(x,.9,.36,.56,.65,.62,S);b.lathe(x,1.55,.36,[[.27,0],[.27,.1],[.2,.2],[.205,1.4],[.175,3.55],[.21,3.6],[.18,3.68],[.27,3.86]],W,ST,14);bx(x,5.36,.36,.56,.14,.56)}});
 for(const s of[-1,1])b.at(s*5.6,0,32.6,s*PI/2,()=>{wall(3.8,-2.5,5.5,[{x:0,y:F,w:2.2,h:5.5,open:1,door:1}],{mat:RU,col:S,d:.75});b.at(0,5.5,0,0,()=>{bx(0,0,.0,4.6,.5,.4,W);bx(0,.5,.1,4.8,.2,.7);bx(0,.7,.16,4.9,.15,.9,W)})});
 bx(0,5.45,32.9,11.1,.9,4.4,W);b.at(0,0,Z,0,()=>{bx(0,5.5,-.1,11.3,.55,.6,W);const n=24;for(let i=0;i<n;i++)bx((i-11.5)*.47,5.88,.24,.2,.14,.2);bx(0,6,.05,11.6,.18,.85);bx(0,6.18,.1,11.8,.17,1,W);b.text('OPERNHAUS',0,5.61,.225,{size:.4,color:'#5a3d10',font:'Georgia,"Times New Roman",serif',weight:700})});
 for(const x of xs)bal(x*.96,6.35,Z,2.9,0,.36);for(const s of[-1,1]){bal(s*5.5,6.35,32.9,3.6,PI/2,.4);for(const x of[s*5.45,s*B/2*.96]){bx(x,6.35,Z,.62,1.12,.62,W);cand(x,7.47,Z,.5)}}
 for(let i=0;i<3;i++)bx(0,-2.5,33.4+(2-i)*.17,12.2+(2-i)*.7,1.4+i*.14,5+(2-i)*.34,'#a5a299');
 for(const x of xs){b.tube([[x,5.45,32.7],[x,4.9,32.7]],.02,IRON,'metal',5);b.lathe(x,4.3,32.7,[[.08,0],[.2,.12],[.24,.5],[.05,.66]],'#ffdf9c','glow',6)}
 for(const s of[-1,1]){bx(s*8.2,-1.5,34.6,1.1,2.9,1.1,S);cand(s*8.2,1.4,34.6,1.05)}
 // auditorium roof with its lantern
 const rf=(q,c=ROOF)=>b.face(q,c,'opRoof');{const Y=15.35,T=20.7,A=12.9,a=2.7,z0=-5.6,z1=20.6,c0=2.4,c1=8;for(const s of[-1,1]){const q=[[s*A,Y,z1],[s*A,Y,z0],[s*a,T,c0],[s*a,T,c1]];rf(s>0?q:q.reverse());b.tube([[s*A,Y,z1],[s*a,T,c1]],.12,ROOF2,'opRoof',5)}rf([[-A,Y,z1],[A,Y,z1],[a,T,c1],[-a,T,c1]]);rf([[-a,T,c1],[a,T,c1],[a,T,c0],[-a,T,c0]]);rf([[A,Y,z0],[-A,Y,z0],[-a,T,c0],[a,T,c0]])}
 b.at(0,20.4,5.1,()=>{b.cyl(0,0,0,2.1,2,.5,S,ST,8).cyl(0,.5,0,1.7,1.7,2.1,S,ST,8);b.ring(8,1.6,()=>b.slab(out(0,.75,.8,1.6),.06,.08,GL,'opGlass'),PI/8);b.cyl(0,2.6,0,2.05,2.05,.22,S,ST,8);b.lathe(0,2.82,0,[[1.95,0],[1.75,.5],[1.2,1],[.4,1.35],[.15,1.6],[.2,1.8],[0,2.1]],ROOF,'opRoof',8)});
 // stage house
 const zc=-14.5;for(const [ry,w,d,n]of[[0,24.6,8.9,5],[PI,24.6,8.9,5],[PI/2,17.8,12.3,3],[-PI/2,17.8,12.3,3]])b.at(0,0,zc,ry,()=>b.at(0,0,d,0,()=>{const sp=(w-5)/n;wall(w,15,23,N(n,sp,x=>({x,y:17.2,w:1.7,h:3.9,lite:1})));for(const x of N(n+1,sp,x=>x))pil(x,16.1,.55,6.9);bx(0,15.3,.06,w+.1,.7,.2,S);enta(w,23)}));
 for(const s of[-1,1])for(const t of[-1,1])b.at(s*11.8,15,zc+t*8.4,()=>{bx(0,0,0,2.3,9.5,2.3,W);bx(0,7.7,0,2.55,.2,2.55);bx(0,9.5,0,2.8,.25,2.8);bx(0,9.75,0,1.5,.7,1.5,W);fig(0,10.45,0,2.5,t>0?s*.35:PI-s*.35,{wings:1,do:t>0?'raise':'spread',has:t>0?(s>0?'trumpet':'wreath'):'',c:W})});
 {const R=[[24.4,11.7,8.35],[25.2,11.5,8.2],[26.3,10.95,7.7],[27.3,10.35,7.05],[28.4,9.55,6.3],[29.5,8.6,5.35],[30.4,7.5,4.3],[31.1,6,2.9],[31.55,4.6,1.5],[31.7,3.6,.3]];b.at(0,0,zc,()=>{for(let i=1;i<R.length;i++){const[y,x,z]=R[i-1],[Y,X,Q]=R[i];for(const s of[1,-1]){rf([[-s*x,y,s*z],[s*x,y,s*z],[s*X,Y,s*Q],[-s*X,Y,s*Q]]);rf([[s*x,y,s*z],[s*x,y,-s*z],[s*X,Y,-s*Q],[s*X,Y,s*Q]])}}
  for(const s of[1,-1])for(const t of[1,-1])b.tube(R.map(r=>[s*r[1],r[0],t*r[2]]),.16,ROOF2,'opRoof',5);bx(0,31.66,0,7.4,.22,.7,ROOF2,'opRoof');for(let i=0;i<13;i++)b.cone((i-6)*.55,31.88,0,.1,.5,ROOF2,'opRoof',4);for(const s of[-1,1])b.lathe(s*3.7,31.8,0,[[.22,0],[.12,.3],[.26,.6],[.08,.9],[.03,1.8]],GOLD,'gold',8);
  for(const[ry,d,L]of[[0,8.1,[-5.4,0,5.4]],[PI,8.1,[-5.4,0,5.4]],[PI/2,11.3,[0]],[-PI/2,11.3,[0]]])b.at(0,0,0,ry,()=>{for(const x of L)b.at(x,24.5,d,()=>{b.slab(out(0,0,1.9,2.2),.35,1.9,S,ST);b.slab(out(0,.55,.85,1.15,'oval'),.38,.02,GL,'opGlass');b.slab(out(0,.55,.85,1.15,'oval',.16),.46,.1,W,ST,[out(0,.55,.85,1.15,'oval')])})})})}
 for(const s of[-1,1])for(const z of[-30.6,.4])urn(s*17.8,16.4,z);for(const s of[-1,1])for(const z of[20.9,26.1])if(z<21)urn(s*17.85,16.45,z);
 });
 // the plain annexe of 1984, the Fleischkaese: its body is the official building; letters stand on the edge of its low front
 b.at(32.3,4.4,36.5,0,()=>{b.text('BERNHARD THEATER',0,.12,.06,{size:.75,color:'#7a2320',font:'Helvetica,Arial,sans-serif',weight:700});bx(0,0,0,9.4,.07,.07,IRON,'metal')});
 return b}};
