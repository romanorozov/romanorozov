// Zürich Hauptbahnhof (J. F. Wanner, 1871). Own axes: origin at the foot of the south portal, +z out to Bahnhofplatz, +x towards the Limmat.
// Outline, eaves, ridges and towers follow the official model; the decoration is modelled by hand.
const S='#cfb68c',T='#dcc9a4',D='#a99470',GL='#34444c',DK='#25292b',ROOF='#6d7274',ZN='#8d9596',BR='#4c5a4b',GR='#8f8c86',PI=Math.PI;
export default{id:'hauptbahnhof',name:'Zürich Hauptbahnhof',x:180.1,z:-469.5,y:2.08,rot:-.36335,radius:1300,
hide:['A0FE4398','1EB38693','FCE29AAB','C10874FF','60C71C4B','18C3F0DA','4FEB1EA5','A2A33051','D369C96B','BAC8C881','5E3C3F12','2FE563C0','90231977','FFA48904','E3F15F76','3EC45F4B','AC795627','FCA9D994','961F99A7','DFE5A135','B0790E0F','9229FC2D','61687615','B1201835','48B8CF62'].map(id=>({id})),
clear:[{x:173.2,z:-451.4,r:7}],
build(ctx,kit){const{THREE,MAT,patch}=kit;
 // warm floodlight from below after dark, blockwork by day
 const flood='{float hy=max(0.,wp.y-2.);totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.7,.38)*uNight*(.035+.36*exp(-hy*.17)*(.62+.38*cos((wp.x*.9347+wp.z*.3554)*1.283)*exp(-hy*.09)))*(1.+.9*max(0.,-wn.y));}';
 const blocks=(h,l,k)=>`if(abs(wn.y)<.5){vec2 t=normalize(vec2(-wn.z,wn.x)+1e-5);vec2 q=vec2(dot(wp.xz,t)/${l},wp.y/${h});q.x+=.5*step(1.,mod(q.y,2.));vec2 f=abs(fract(q)-.5);float far=clamp(1.-length(wp-cameraPosition)/110.,0.,1.);diffuseColor.rgb*=.9+.16*h31(vec3(floor(q),2.));diffuseColor.rgb*=1.-${k}*far*max(smoothstep(${(.5-.03/h).toFixed(3)},.5,f.y),smoothstep(${(.5-.03/l).toFixed(3)},.5,f.x));}diffuseColor.rgb*=.88+.16*n3(wp*vec3(.7,.35,.7));`;
 const std=()=>new THREE.MeshStandardMaterial({vertexColors:true,roughness:.92});
 MAT.hbWall??=patch(std(),{color:blocks('.45','1.1','.32'),emit:flood});
 MAT.hbRust??=patch(std(),{color:blocks('.62','1.5','.62'),emit:flood});
 MAT.hbTrim??=patch(std(),{color:'diffuseColor.rgb*=.9+.13*n3(wp*vec3(1.1,.6,1.1));',emit:flood+'if(vColor.r>.97)totalEmissiveRadiance+=vec3(.95,.85,.62)*uNight*.7;'});
 const b=new kit.Builder(),W='hbWall',R='hbRust',M='hbTrim';
 // ---- pieces
 const arch=(x,y,w,h,g=0,n=10)=>{const r=w/2+g,p=[[x-r,y-Math.max(0,g)*0],[x+r,y]];for(let i=0;i<=n;i++){const a=i/n*PI;p.push([x+Math.cos(a)*r,y+h-w/2+Math.sin(a)*r])}return p};
 const tbox=(x0,x1,y0,y1,z,o,c=T,m=M)=>b.box((x0+x1)/2,y0,z+o/2-.15,x1-x0,y1-y0,o+.3,c,m);   // band standing o proud of z
 // wall facing +z with arched openings [x,y,w,h,opts]
 const wall=(x0,x1,y0,y1,ops=[],mat=W,d=.7)=>{b.slab([[x0,y0],[x1,y0],[x1,y1],[x0,y1]],0,d,S,mat,ops.map(o=>arch(...o.slice(0,4)).reverse()));
  for(const[x,y,w,h,o={}]of ops){const rim=o.rim??.2;b.slab(arch(x,y,w,h,.05),-d+.14,.05,GL,'glass');b.slab(arch(x,y,w,h,rim),.09,.13,T,M,[arch(x,y,w,h).reverse()]);
   b.box(x,y+h-.08,0,Math.max(.2,w*.12),rim+.3,.42,T,M);
   const n=o.mull??1,zz=-d+.2,sp=y+h-w/2;for(let i=1;i<=n;i++)b.box(x-w/2+w*i/(n+1),y,zz,.08,(n===1?h:h-w/2+Math.sqrt(Math.max(0,w*w/4-(w*i/(n+1)-w/2)**2)))-.02,.09,o.fr||'#5b5245');b.box(x,sp-.06,zz,w,.13,.11,o.fr||'#5b5245');
   if(h>4)b.box(x,y+2.4,zz,w,.09,.1,o.fr||'#5b5245');if(!o.floor)b.box(x,y-.22,.06,w+rim*2+.12,.2,.34,T,M);if(o.imp)for(const s of[-1,1])b.box(x+s*(w/2+.2),sp-.14,.05,.46,.26,.34,T,M)}};
 const cornice=(x0,x1,y,dent=.55)=>{tbox(x0-.12,x1+.12,y-1.15,y-.98,0,.14);tbox(x0-.3,x1+.3,y-.42,y-.2,0,.55);tbox(x0-.42,x1+.42,y-.2,y,0,.72);if(dent){const n=Math.round((x1-x0)/dent);for(let i=0;i<n;i++)b.box(x0+(i+.5)*(x1-x0)/n,y-.68,.18,.24,.26,.42,T,M)}};
 const bal=(x0,x1,y,z=0,h=.95)=>{tbox(x0,x1,y,y+.16,z-.1,.1);tbox(x0,x1,y+h-.16,y+h,z-.1,.14);const n=Math.max(1,Math.round((x1-x0)/.52));for(let i=0;i<n;i++)b.cyl(x0+(i+.5)*(x1-x0)/n,y+.16,z-.13,.11,.06,h-.32,T,M,5,true)};
 const lamp=(x,y,z)=>{b.tube([[x,y,z],[x,y+.25,z+.35],[x,y+.5,z+.55]],.035,DK,'metal',5).cyl(x,y+.5,z+.55,.12,.2,.42,'#ffd9a0','glow',6).cone(x,y+.92,z+.55,.26,.2,DK,'metal',6)};
 // a length of the two-storey front: rusticated arches below, twin arched windows above
 const run=(x0,x1,n,top,o={})=>{const w=(x1-x0)/n,g=[],u=[],wh=top-9.75;for(let i=0;i<n;i++){const c=x0+w*(i+.5);g.push([c,.12,Math.min(w*.64,3.1),5.35,{mull:2,imp:1,floor:1,rim:.3}]);for(const s of[-1,1])u.push([c+s*w*.17,8.15,Math.min(w*.25,1.2),wh,{rim:.17}])}
  wall(x0,x1,-2.5,6.55,g,R);wall(x0,x1,6.55,top,u);tbox(x0-.1,x1+.1,-2.5,.5,0,0.16,D,R);tbox(x0-.18,x1+.18,6.45,6.75,0,.34);tbox(x0-.1,x1+.1,6.75,7.05,0,.18);tbox(x0-.06,x1+.06,7.62,7.8,0,.16);
  for(let i=0;i<=n;i++){const x=Math.min(x1-.28,Math.max(x0+.28,x0+w*i));tbox(x-.25,x+.25,7.05,top-1.5,0,.16);tbox(x-.33,x+.33,7.05,7.55,0,.24);tbox(x-.34,x+.34,top-1.5,top-1.15,0,.26);if(i%2&&o.lamps!==0&&i<n)lamp(x,3.6,.05)}
  for(let i=0;i<n;i++){const c=x0+w*(i+.5);b.cyl(c,8.15,.02,.09,.08,wh-w*.12,T,M,8)}
  cornice(x0,x1,top)};
 const face=(x,z,q,fn)=>b.at(x,0,z,q*PI/2,fn);   // q 0 south, 1 east, 2 north, 3 west
 // robed allegorical figure, h metres tall
 const fig=(x,y,z,h,o={})=>b.at(x,y,z,o.ry||0,()=>{const c=o.col||T,m=o.mat||M;
  if(o.sit){b.at(-.3,0,0,-PI/2,()=>b.slab([[-.34,0],[.62,0],[.56,.1],[.5,.55],[.4,.66],[.2,.68],[-.3,.62]],0,.6,c,m));for(const s of[-.24,-.12,.02,.13,.25])b.tube([[s,.62,-.05],[s*1.05,.69,.36],[s*1.1,.52,.52],[s*1.2,.02,.63]],.05,c,m,5,true);b.box(0,0,-.3,.8,.55,.3,c,m).lathe(0,.55,-.1,[[.27,0],[.19,.24],[.25,.6],[.21,.74],[.07,.82]],c,m,10);b.tube([[-.2,1.22,.08],[.04,.98,.14],[.22,.7,.12]],.055,c,m,5)}
  else{b.lathe(0,0,0,[[.36,0],[.31,.12],[.27,.6],[.2,1],[.25,1.28],[.21,1.46],[.07,1.54]],c,m,10);for(let i=0;i<5;i++){const a=-1+i*.5;b.tube([[Math.sin(a)*.34,.02,Math.cos(a)*.34],[Math.sin(a)*.26,.62,Math.cos(a)*.27],[Math.sin(a+.25)*.19,1.02,Math.cos(a+.25)*.2]],.034,c,m,4)}b.tube([[-.22,1.42,.1],[.02,1.18,.24],[.24,.92,.12]],.055,c,m,5)}
  const k=o.sit?-.2:0;b.sphere(0,1.7+k,.02,.125,c,m,9).sphere(0,1.75+k,-.04,.13,c,m,7).cyl(0,1.5+k,0,.07,.06,.12,c,m,6);
  const up=o.up,L=[[-.19,1.42+k,0],[-.33,1.17+k,.05],[-.27,.97+k,.25]],Q=up?[[.22,1.42+k,0],[.42,1.5+k,.08],[.48,1.85+k,.1]]:[[.22,1.42+k,0],[.38,1.15+k,.05],[.4,.92+k,.2]];b.tube(L,.068,c,m,6,true).tube(Q,.068,c,m,6,true).sphere(-.2,1.4+k,0,.09,c,m,6).sphere(.2,1.4+k,0,.09,c,m,6);
  if(o.spear)b.tube([[.48,0,.12],[.48,2.35,.1]],.025,c,m,5).cone(.48,2.33,.1,.06,.22,c,m,5);
  if(o.shield)b.at(-.42,.55,.26,-.25,()=>b.slab([[-.2,-.05],[0,-.32],[.2,-.05],[.24,.4],[-.24,.4]],0,.06,c,m).box(0,-.1,.02,.08,.38,.04,c,m).box(0,.05,.02,.3,.08,.04,c,m));
  if(o.wheel)b.at(-.4,.38,.3,-.2,()=>{b.torus(0,0,0,.33,.045,c,m,14);for(let i=0;i<3;i++)b.at(0,0,0,0,()=>b.box(0,-.32,0,.04,.64,.04,c,m),1,0,i*PI/3)});
  if(o.wreath)b.torus(.48,2,.1,.17,.045,c,m,12)},h/1.86);

 // ---- south building: solid bodies behind the walls
 const body=(x0,x1,z0,z1,y1,y0=-2.5,c=S,m=W)=>b.box((x0+x1)/2,y0,(z0+z1)/2,x1-x0,y1-y0,z1-z0,c,m);
 for(const s of[-1,1]){const lo=(a,c)=>s>0?[a,c]:[-c,-a];
  b.at(0,0,-5.2,0,()=>run(...lo(12.2,42.5),7,12.5));body(...lo(12,42.6),-18,-5.95,12.3);
  b.gable(s*27.3,12.52,-11.6,30.4,3,12.6,ROOF,'metal',.12);for(let i=0;i<6;i++){const x=s*(15+i*4.95);b.box(x,13.2,-8,1.3,1.35,1.5,T,M).box(x,13.4,-7.23,.8,.85,.06,GL,'glass').gable(x,14.55,-8.1,1.6,.4,1.9,ROOF,'metal',.06)}
  // corner pavilions
  b.at(0,0,-1.4,0,()=>run(...lo(42.5,56.3),3,14.5));body(...lo(43.2,55.6),-21.7,-2.15,14.3);
  face(s*56.3,-11.7,s>0?1:3,()=>run(-10.3,10.3,4,14.5,{lamps:0}));face(s*42.5,-3.3,s>0?3:1,()=>{wall(-1.9,1.9,-2.5,14.5,[],W);cornice(-1.9,1.9,14.5)});face(s*42.5,-17,s>0?3:1,()=>{wall(-5,5,8,14.5);cornice(-5,5,14.5,0)});b.at(s*49.4,0,-22,PI,()=>{wall(-6.9,6.9,-2.5,14.5);cornice(-6.9,6.9,14.5,0)});
  b.hip(s*49.4,14.52,-11.7,13.8,3,20.6,ROOF,'metal',.5,3);b.lathe(s*49.4,17.4,-11.7,[[.5,0],[.3,.4],[.45,.8],[.12,1.1],[.05,2]],T,M,8);
  b.at(0,0,-1.4,0,()=>{for(const x of[43.1,55.7]){b.box(s*x,14.5,-.1,.8,.9,.8,T,M).lathe(s*x,15.4,-.1,[[.16,0],[.36,.3],[.4,.6],[.2,.75],[.24,.85],[.05,1.05]],T,M,8)}bal(...lo(43.6,55.2),14.5,.1,.85)});
  // shoulders of the portal
  b.at(0,0,-1.5,0,()=>{const[x0,x1]=lo(7.5,12.2),c=(x0+x1)/2;wall(x0,x1,-2.5,6.55,[[c,.12,2.7,5.35,{mull:2,imp:1,floor:1,rim:.3}]],R);wall(x0,x1,6.55,14.5,[[c,8.3,1.9,4,{rim:.26}]]);tbox(x0,x1,-2.5,.5,0,.16,D,R);tbox(x0,x1,6.45,6.75,0,.34);tbox(x0,x1,6.75,7.05,0,.18);
   for(const x of[c-1.75,c+1.75]){tbox(x-.26,x+.26,7.05,13,0,.2);tbox(x-.36,x+.36,13,13.35,0,.3)}cornice(x0,x1,14.5);bal(x0,x1,14.5,.1,1);b.box(s*11.85,14.5,-.1,.9,1.15,.9,T,M);lamp(c-1.9,3.6,.05);lamp(c+1.9,3.6,.05);b.box(c,7.7,.35,2.8,.18,.9,T,M);bal(c-1.35,c+1.35,7.88,.75,.75)});
  body(...lo(6.9,11.5),-24,-2.25,14.3);face(s*12.2,-3.4,s>0?1:3,()=>{wall(-1.9,1.9,-2.5,14.5);cornice(-1.9,1.9,14.5,0)});face(s*12.2,-14.6,s>0?1:3,()=>{wall(-9.4,9.4,9,15.4);cornice(-9.4,9.4,15.4,0)});
  // scrolls beside the attic
  const q=[[0,0],[3.4,0],[3.4,.7],[2.5,.85],[1.6,1.4],[1,2.4],[.75,3.6],[0,3.9]];b.slab(s>0?q.map(p=>[7+p[0],14.5+p[1]]):q.map(p=>[-7-p[0],14.5+p[1]]).reverse(),-2.5,.8,T,M).cyl(s*10.1,14.5,-2.9,.01,.01,.01,T,M,3);b.torus(s*9.9,15.15,-2.45,.42,.13,T,M,14);
 }
 body(-12,12,-43,-23.9,16);b.gable(0,16.02,-33.6,24,1.4,19,ROOF,'metal',.1);body(-11.5,11.5,-24,-6.3,15.4,9);
 // ---- the triumphal arch
 b.at(0,0,-.9,0,()=>{const w=8.4,h=10.35,H=()=>[arch(0,0,w,h,0,24).reverse()];
  b.slab([[-7.5,-.05],[7.5,-.05],[7.5,14.4],[-7.5,14.4]],0,3.7,S,W,H());b.box(0,-2.5,-2,15,2.45,4,D,R);
  b.slab(arch(0,0,w,h,.62,24),.16,.2,T,M,H());b.slab(arch(0,0,w,h,.3,24),.26,.14,T,M,H());for(const z of[-1.2,-2.4,-3.5])b.slab(arch(0,0,w,h,.02,24),z,.34,T,M,[arch(0,0,w-.36,h-.18,0,24).reverse()]);
  for(let i=1;i<14;i++){const a=i/14*PI;for(const z of[-.72,-1.95,-3.1])b.at(Math.cos(a)*4.1,6.15+Math.sin(a)*4.1,z,0,()=>b.box(0,-.09,0,.28,.18,.3,T,M),1,0,a)}
  b.slab([[-.42,9.95],[.42,9.95],[.7,11.5],[-.7,11.5]],.6,.7,T,M);b.sphere(0,10.9,.62,.3,T,M,9);
  // spandrel roundels with wings
  for(const s of[-1,1]){b.torus(s*3.95,10.1,.12,.52,.1,T,M,18);b.at(s*3.95,10.1,.05,0,()=>b.sphere(0,0,0,.4,T,M,9),[1,1,.5]);tbox(s*4.55-.3,s*4.55+.3,5.95,6.3,0,.3);
   // coupled columns
   for(const x of[5.3,6.85]){b.box(s*x,-2.5,.75,1.3,4.1,1.3,T,M).box(s*x,1.6,.75,1.44,.2,1.44,T,M).box(s*x,-.05,.75,1.44,.4,1.44,D,M);b.lathe(s*x,1.8,.75,[[.56,0],[.56,.12],[.46,.22],[.52,.34],[.42,.44],[.42,3],[.35,7.9],[.4,7.98],[.36,8.1],[.44,8.5],[.6,9]],T,M,18);
    b.ring(8,.42,()=>{b.box(0,10.05,0,.17,.32,.12,T,M).box(0,10.4,.06,.13,.26,.13,T,M)},0);}
   b.box(s*6.08,10.8,.75,0.01,.01,.01,T,M)}
  for(const s of[-1,1])b.at(s*6.08,0,.75,0,()=>{b.box(0,10.8,0,2.75,.22,1.35,T,M).box(0,11.02,-.1,2.6,.6,1.3,T,M).box(0,11.62,-.1,2.7,.14,1.42,T,M).box(0,11.76,-.12,2.55,1.35,1.25,S,M).box(0,13.72,-.1,3.1,.26,1.75,T,M).box(0,13.98,-.1,3.35,.42,2,T,M);for(let i=0;i<6;i++)b.box(-1.2+i*.48,13.4,.5,.22,.3,.4,T,M);b.torus(0,12.4,.52,.36,.07,T,M,14).sphere(0,12.4,.5,.2,T,M,7);b.box(0,14.4,-.3,1.5,.9,1.3,T,M);b.box(0,15.3,-.3,1.7,.15,1.5,T,M)});
  tbox(-4.7,4.7,11.5,11.75,0,.2);tbox(-4.7,4.7,13.72,13.98,0,.7);tbox(-4.9,4.9,13.98,14.4,0,.95);for(let i=0;i<18;i++)b.box(-4.5+i*9/17,13.4,.25,.24,.3,.5,T,M);
  // garland frieze
  for(let i=0;i<5;i++){const x=(i-2)*1.7;b.tube([[x-.75,13.05,.08],[x-.4,12.5,.16],[x,12.35,.2],[x+.4,12.5,.16],[x+.75,13.05,.08]],.1,T,M,6,true);b.sphere(x-.85,13.05,.1,.16,T,M,7)}
  // glazed screen deep inside the arch
  b.box(0,-.2,-4.6,9.2,11.5,.3,'#33312c','matte');const z=-4.2;b.slab(arch(0,0,w,h,.02,24),z,.06,GL,'glass');const F='#4b4237';b.box(0,4.3,z+.1,w,1.15,.5,T,M).box(0,5.45,z+.1,w,.2,.7,T,M);
  for(const a of[30,60,90,120,150].map(v=>v*PI/180))b.tube([[0,6.1,z+.12],[Math.cos(a)*4.15,6.1+Math.sin(a)*4.15,z+.12]],.07,F,'matte',4);b.torus(0,6.1,z+.1,2.1,.08,F,'matte',20,PI);b.box(0,5.95,z+.1,w,.2,.2,F);b.torus(0,6.1,z+.1,.75,.08,F,'matte',12,PI);
  for(const x of[-2.8,0,2.8]){b.box(x,0,z+.1,2.2,4.3,.1,'#ffcf8a','glow').box(x,0,z+.13,2.14,4.24,.12,GL,'glass');for(const d of[-1.05,0,1.05])b.box(x+d,0,z+.2,.12,4.3,.12,F);b.box(x,2.6,z+.2,2.2,.14,.12,F).box(x,0,z+.2,2.2,.3,.1,F)}for(const x of[-4.05,-1.4,1.4,4.05])b.box(x,0,z+.15,.55,4.3,.6,T,M);
  // hanging lantern
  b.tube([[0,10.1,-1.9],[0,7.4,-1.9]],.03,DK,'metal',4).cyl(0,6.3,-1.9,.25,.42,1,'#ffd595','glow',8).cone(0,7.3,-1.9,.55,.4,DK,'metal',8);
 });
 b.steps(0,0,1.35,15.6,2,.13,.4,GR);
 // attic with clock, crowned by Helvetia
 b.at(0,0,-2,0,()=>{b.box(0,14.4,-2,14,4.3,4,S,W);tbox(-7.1,7.1,14.4,14.95,0,.2);tbox(-7.15,7.15,18.35,18.6,0,.25);tbox(-7.35,7.35,18.6,18.85,0,.5);tbox(-7.5,7.5,18.85,19.15,0,.7);b.box(0,18.6,-2.1,14.8,.5,4.6,T,M);
  for(const s of[-1,1]){for(const x of[2.9,6.6])tbox(s*x-.3,s*x+.3,14.95,18.35,0,.2);tbox(s*4.75-1.3,s*4.75+1.3,15.35,18,0,.08,D);b.torus(s*4.75,16.7,.14,.75,.1,T,M,18);b.at(s*4.75,16.35,.15,0,()=>s<0?b.box(0,0,0,.26,.72,.16,T,M).box(0,.24,0,.72,.24,.16,T,M):b.slab([[-.48,-.1],[.48,-.1],[.48,.8],[-.48,.8]],.06,.1,T,M).face([[-.48,-.1,.09],[.48,.8,.09],[-.48,.8,.09]],'#8fa6b8',M))
   fig(s*2.7,19.15,-1,2.9,{sit:1,ry:s*.45,wheel:s<0,wreath:s>0,up:s>0});b.lathe(s*6.5,19.15,-1,[[.4,0],[.4,.4],[.2,.5],[.45,1],[.5,1.3],[.2,1.5],[.1,1.9]],T,M,10);fig(s*6.08,15.45,1.55,3,{ry:s*.12,wheel:s<0,wreath:s>0,up:s>0})}
  b.box(0,14.4,.35,4.2,4.4,1,T,M);for(const s of[-1,1])b.cyl(s*1.8,14.95,.95,.2,.17,3.3,T,M,10).box(s*1.8,18.25,.95,.55,.22,.5,T,M);const P=[[-2.5,18.6],[2.5,18.6]];for(let i=0;i<=12;i++){const a=.35+i/12*(PI-.7);P.push([Math.cos(a)*2.66,17.8+Math.sin(a)*2.35])}b.slab(P,1.25,1.7,T,M);b.box(0,18.45,.6,5.1,.25,1.7,T,M);b.box(0,19.9,.3,1.9,.55,1.5,T,M);
  fig(0,20.45,.3,3.7,{spear:1,up:1,shield:1})});
 // ---- low parts between the front and the great hall
 body(12,42.5,-43.6,-18,9.4);body(-42.5,-12,-43.6,-18,9.4);body(42.6,64.5,-43.6,-22.6,8.4);body(-64.5,-42.6,-43.6,-22.6,8.4);for(const s of[-1,1]){b.gable(s*27,9.42,-31,24,1.8,9,'#87959a','metal',0);b.at(s*60.4,0,-22.55,0,()=>{wall(-4,4,-2.5,8.4,[[-2,.12,2.4,5.2,{mull:2,floor:1}],[2,.12,2.4,5.2,{mull:2,floor:1}]],R);cornice(-4,4,8.4,0)})}
 // ---- the great hall: seven cross gables, tall lunettes
 const HX=63.2,Z0=-43.8,Z1=-87,mid=(Z0+Z1)/2,hd=(Z0-Z1)/2,edge=z=>18.5+2.3*(1-((z-mid)/hd)**2),up=x=>{const u=Math.abs(((x+63+18)%18)-9)/9;return 3.9*Math.pow(1-u,.8)};
 for(const[z,ry]of[[Z0,0],[Z1,PI]])b.at(0,0,z,ry,()=>{for(let i=-3;i<=3;i++){const c=i*18,o=[[c-9,8],[c+9,8]];for(let k=0;k<=16;k++){const x=9-k*18/16;o.push([c+x,18.5+up(c+Math.max(-8.99,Math.min(8.99,x)))])}
   const r=5.6,q=(g,n=16)=>{const p=[[c-r-g,14.2-g],[c+r+g,14.2-g]];for(let k=0;k<=n;k++){const a=k/n*PI;p.push([c+Math.cos(a)*(r+g),15.1+Math.sin(a)*(r+g)])}return p};
   b.slab(o,0,.8,S,W,[q(0).reverse()]);b.slab(q(.05),-.6,.05,GL,'glass');b.slab(q(.35),.12,.16,T,M,[q(0).reverse()]);b.box(c,20.55,.05,.7,.9,.5,T,M);
   for(const x of[-1.9,1.9])b.box(c+x,14.2,-.4,.42,6.1,.4,T,M);for(const x of[-3.8,0,3.8])b.box(c+x,14.2,-.52,.1,x?5:6.5,.1,'#4b4237');b.box(c,15.05,-.5,r*2,.16,.14,'#4b4237');b.box(c,17.9,-.5,9.4,.1,.12,'#4b4237');
   const e=[];for(let k=0;k<=16;k++){const x=9-k*18/16;e.push([c+x,18.55+up(c+Math.max(-8.99,Math.min(8.99,x))),.1])}b.tube(e,.24,T,M,5);b.box(c-9,8,.1,1.2,10.8,.5,T,M);b.box(c-9,18.8,.05,1.5,.5,.9,T,M)}b.box(63,8,.1,1.2,10.8,.5,T,M)});
 {const f=[],nx=84,nz=10,P=(i,j)=>{const x=-63+i*1.5,z=Z0+.3+(Z1-Z0-.6)*j/nz;return[x,edge(z)+.08+up(Math.max(-62.99,Math.min(62.99,x))),z]};for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const a=P(i,j),c=P(i+1,j),d=P(i+1,j+1),e=P(i,j+1);f.push(a,c,d,a,d,e)}b.face(f,ZN,'metal');
  for(let i=-3;i<=3;i++){const c=i*18;for(let j=0;j<5;j++){const z=-48-j*7-3.5,y=Math.min(edge(z-3.4),edge(z+3.4))+2.2;b.box(c,y,z,4.6,1.75,6.9,GL,'glass').gable(c,y+1.75,z,4.9,.01,6.9,ZN,'metal',.05);b.face([[c-2.5,y+1.75,z+3.5],[c+2.5,y+1.75,z+3.5],[c,y+2.7,z+3.5]],ZN,'metal').face([[c-2.5,y+1.75,z+3.5],[c,y+2.7,z+3.5],[c,y+2.7,z-3.5],[c-2.5,y+1.75,z-3.5]],ZN,'metal').face([[c+2.5,y+1.75,z-3.5],[c,y+2.7,z-3.5],[c,y+2.7,z+3.5],[c+2.5,y+1.75,z+3.5]],ZN,'metal');for(const k of[-2,0,2])b.box(c,y,z+k*1.5,4.7,1.75,.12,'#59605f')}}}
 // end walls: great tripartite window to the Limmat, plainer twin to the tracks
 for(const s of[-1,1])face(s*65,mid,s>0?1:3,()=>{wall(-21.6,21.6,-2.5,18.5,[[0,1,10.5,15.4,{rim:.55,mull:5}],[-12.4,1,8,13.2,{rim:.45,mull:3}],[12.4,1,8,13.2,{rim:.45,mull:3}]],W,1.2);tbox(-21.6,21.6,-2.5,1,0,.2,D,R);
  for(const y of[5.4,8.6])for(const[x,w]of[[0,10.5],[-12.4,8],[12.4,8]])b.box(x,y,-.95,w,.22,.24,'#4b4237');
  for(const x of[-18.6,-6.8,6.8,18.6]){tbox(x-.75,x+.75,1,1.9,0,.95);b.lathe(x,1.9,.5,[[.62,0],[.5,.3],[.48,4],[.42,13],[.46,13.1],[.5,13.6],[.7,14.2]],T,M,12);b.box(x,16.1,.4,1.6,.4,1.4,T,M)}
  tbox(-21.6,21.6,16.5,16.9,0,.9);cornice(-21.6,21.6,18.5,.8);tbox(-21.6,21.6,17.9,18.5,0,1.2);
  b.slab([[-8.2,18.5],[8.2,18.5],[8.2,19.4],[2.4,21.2],[-2.4,21.2],[-8.2,19.4]],.5,1.6,S,W);tbox(-8.5,8.5,18.5,18.75,.5,.3);b.box(0,21.1,-.2,5.4,.35,2,T,M);if(s>0){fig(0,21.45,-.1,3.6,{spear:1,up:1,shield:1});for(const q of[-1,1])fig(q*1.75,21.45,-.1,2.7,{sit:1,ry:q*.4,wheel:q<0,wreath:q>0,up:q>0});b.box(0,18.8,.55,2.7,2.35,.5,T,M)}
  else b.box(0,8,-10,43,10,.1,S,W);
  for(const q of[-1,1])bal(q>0?8.6:-21.4,q>0?21.4:-8.6,18.5,.4,.9)});
 // square towers
 const tower=(x,z,w,d,y0=8,top=25)=>b.at(x,0,z,()=>{b.box(0,y0,0,w,18.6-y0,d,S,W).box(0,18.3,0,w+.5,.4,d+.5,T,M).box(0,18.7,0,w-.1,top-20.3,d-.1,S,W);for(const[q,l]of[[0,w],[1,d],[2,w],[3,d]])b.at(0,0,0,q*PI/2,()=>{const o=(q%2?w:d)/2;b.at(0,0,o-.02,0,()=>{const n=l>5?2:1;for(let i=0;i<n;i++){const c=(i-(n-1)/2)*l/n;b.slab(arch(c,19.6,1.3,2.9),.06,.1,'#2d2f2e','matte');b.slab(arch(c,19.6,1.3,2.9,.22),.14,.16,T,M,[arch(c,19.6,1.3,2.9).reverse()]);b.box(c,19.35,.1,1.9,.2,.4,T,M)}for(const s of[-1,1])b.box(s*(l/2-.3),18.7,.02,.55,top-20.3,.16,T,M)})});
  b.box(0,top-1.6,0,w+.4,.35,d+.4,T,M).box(0,top-1.25,0,w+1,.35,d+1,T,M).box(0,top-.9,0,w-.2,.5,d-.2,S,M);b.hip(0,top-.4,0,Math.max(w,d),.9,Math.min(w,d),ROOF,'metal',.1);b.lathe(0,top+.4,0,[[.3,0],[.12,.3],[.22,.6],[.03,1.6]],T,M,8)});
 tower(63.3,-41.2,4,3.9,-2.5);tower(63.3,-87.2,4,3.9,-2.5);tower(-61.8,-24,3.8,8,8,24.6);tower(-63.3,-87.2,4,3.9,8,24.6);
 // arcaded porch along Bahnhofquai
 b.at(73,0,mid,PI/2,()=>{b.arcade(0,-.3,0,11,4.1,7.2,.7,S,R,.3);b.box(0,-2.5,-.4,45.1,2.2,.9,D,R);cornice(-22.55,22.55,8,.7);b.box(0,6.9,-.35,45.1,1.05,.7,S,W);bal(-22.4,22.4,8,-.1,.95);b.box(0,7.4,-4.2,45.1,.55,7.7,T,M);for(let i=0;i<11;i++){const x=(i-5)*4.1;b.box(x,7.3,-3.6,.5,.1,.5,'#ffd9a0','glow');tbox(x-2.05-.22,x-2.05+.22,-.3,6.9,0,.16)}});body(65,72.6,-44,-42,8,-2.5);body(65,72.6,-88.6,-86.8,8,-2.5);
 // ---- north building along Museumstrasse
 body(-66.8,47.4,-122.9,-87.5,12.8);b.gable(-9.7,13,-106,114.4,4,35,ROOF,'metal',.2);
 b.at(-9.7,0,-123.7,PI,()=>{for(let i=0;i<8;i++){const c=(i-3.5)*14.28,g=[],u=[];for(const k of[-1,0,1]){g.push([c+k*3.9,.12,2.9,5.2,{mull:2,floor:1}]);u.push([c+k*3.9,8.2,1.7,3,{}])}wall(c-7.14,c+7.14,-2.5,6.55,g,R);wall(c-7.14,c+7.14,6.55,13,u);tbox(c-7.7,c-6.6,-2.5,12,0,.45,S,W)}tbox(-57.1,57.1,6.45,6.8,0,.3);cornice(-57.1,57.1,13,0)});
 face(47.6,-105.3,1,()=>{const u=[-13,-6.5,0,6.5,13].map(x=>[x,.12,3,5.3,{mull:2,floor:1}]);wall(-17.6,17.6,-2.5,7,u,R);wall(-17.6,17.6,7,13,u.map(o=>[o[0],8.2,1.7,3,{}]));b.slab([[-17.6,13],[17.6,13],[0,17]],0,.7,S,W);cornice(-17.6,17.6,13,0)});
 // ---- concourse (cross hall) in front of the buffers, open to the platforms
 {const x0=-90,x1=-66.9,zA=-10,zB=-117,C='#c9c7c0',arc=[[x0,8.5],[x0+1.6,10.2],[x0+4.5,11.7],[(x0+x1)/2,12.3],[x1-4.5,11.7],[x1-1.6,10.2],[x1,8.5]];for(let i=1;i<arc.length;i++){const[a,c]=[arc[i-1],arc[i]],g=i===3||i===4;b.face([[a[0],a[1],zA],[c[0],c[1],zA],[c[0],c[1],zB],[a[0],a[1],zB]],g?'#93a6ab':ZN,'metal').face([[a[0],a[1]-.12,zB],[c[0],c[1]-.12,zB],[c[0],c[1]-.12,zA],[a[0],a[1]-.12,zA]],'#dedbd2')}
  for(let i=0;i<13;i++){const z=zA-.3-i*8.9;for(const x of[x0+.3,x1-.3])b.box(x,-2.5,z,.6,11,.6,C,'stone');for(let k=1;k<arc.length;k++)b.tube([[...arc[k-1].map((v,j)=>j?v-.3:v),z],[...arc[k].map((v,j)=>j?v-.3:v),z]],.16,C,'matte',4);b.box((x0+x1)/2,9.2,z-4.4,.25,.12,5,'#fff0cf','light');b.box(x0+6,8.6,z-4.4,.2,.1,4,'#fff0cf','light')}
  b.box(x0,7.9,(zA+zB)/2,.7,.7,107,C,'stone');b.box(x1+.6,-2.5,(zA+zB)/2,.3,11,106,S,W);
  // south entrance: glass above, open below
  const top=arc.map(p=>[p[0],p[1]-.1]).reverse();b.slab([[x0,5.6],[x1,5.6],...top],zA+.05,.05,'#9fb3b8','pane');for(let i=0;i<=8;i++){const x=x0+.3+i*(x1-x0-.6)/8;b.box(x,i%4?5.6:-2.5,zA,i%4?.12:.7,(i%4?5:11)+(i===4?3:0),i%4?.14:.7,C,i%4?'matte':'stone')}b.box((x0+x1)/2,4.9,zA+.2,23.4,.75,.9,C,'stone').box((x0+x1)/2,4.6,zA+1.7,23.4,.16,3.6,'#a9adad','metal');b.box((x0+x1)/2,4.55,zA+1.7,20,.05,.2,'#fff0cf','light');
  for(let i=0;i<5;i++){const z=-18-i*17;b.box(x1+.38,0,z,.16,3.9,7.4,'#3b4042','metal').box(x1+.28,.5,z,.08,2.7,7,'#ffd08a','glow').box(x1+.22,.5,z,.05,2.7,7,GL,'glass');for(const q of[-2.3,0,2.3])b.box(x1+.17,.1,z+q,.06,3.2,.09,'#3b4042','metal')}}
 // ---- platform roofs: flat sheets hung between deep trough beams, a raised glass strip over each pair of tracks
 const PX0=-91,PX1=-313,PL=PX0-PX1,PC=(PX0+PX1)/2,tr=[-10.4,-28,-45.8,-63.4,-81.2,-98.8];
 tr.forEach((z,i)=>{b.box(PC,5.2,z,PL,.35,1.9,'#b9b7b0','matte');for(const s of[-1,1])b.box(PC,5.5,z+s*.85,PL,2.3,.18,'#c4c2bb','matte');for(let x=PX0-6;x>PX1;x-=12.2)b.cyl(x,-1,z,.24,.2,6.2,'#7d8688','metal',8);b.box(PC,5.12,z,PL-4,.07,.16,'#fff2d6','light');
  if(i<5){const c=(z+tr[i+1])/2;for(const s of[-1,1])b.box(PC,7.65,c+s*5.1,PL,.2,6.2,ZN,'matte');b.box(PC,8.35,c,PL,.1,4.6,'#a5b8bc','pane');for(let x=PX0-3;x>PX1;x-=9)b.box(x,7.85,c,.14,.5,4.6,'#7d8688','metal');for(const s of[-1,1])b.box(PC,7.85,c+s*2.2,PL,.5,.12,'#8d9596','metal')}});
 for(let x=PX0-6;x>PX1;x-=24.4)b.box(x,7.3,-54.6,.35,.35,88,'#a9a8a2','matte');

 // ---- Alfred Escher fountain (Richard Kissling, 1889), looking up Bahnhofstrasse
 b.at(0,0,19.3,0,()=>{const B='copper',g='#a19d94';b.box(0,-.6,0,11,.78,12.6,GR,'stone').box(0,.18,0,9.4,.16,11,g,'stone');
  for(const s of[-1,1]){const half=(r,n=16)=>{const p=[[-r,0],[-r,0]];p.length=0;for(let i=0;i<=n;i++){const a=i/n*PI;p.push([Math.cos(a)*r,s*(1.5+Math.sin(a)*r)])}return s>0?p:p.reverse()};b.prism(half(3.7),.3,.85,g,'stone',[half(3.25).reverse()]);b.prism(half(3.85),1.12,.14,g,'stone',[half(3.2).reverse()]);b.prism(half(3.3),.3,.62,'#2f5257','paint')
   b.at(0,0,s*1.75,s>0?0:PI,()=>{ // water-spouting dragon heads
    for(const x of[-1.1,1.1]){b.at(x,1.75,.1,0,()=>b.sphere(0,0,0,.2,BR,B,8).cone(0,0,0,.01,.01,BR,B,3),[1,1,1.5]);b.box(x,1.62,.42,.2,.09,.34,BR,B).box(x,1.76,.42,.2,.1,.36,BR,B);for(const q of[-1,1])b.tube([[x+q*.1,1.9,.05],[x+q*.2,2.1,-.15]],.04,BR,B,4);b.tube([[x,1.7,.55],[x,1.68,.85],[x,1.4,1.2],[x,.92,1.42]],.045,'#d5e8ec','pane',5,true)}})}
  // pedestal
  b.box(0,.3,0,4.4,1.1,4.2,GR,'stone').box(0,1.4,0,3.8,.25,3.6,g,'stone').box(0,1.65,0,2.9,.8,2.9,GR,'stone').box(0,2.45,0,2.6,.2,2.6,g,'stone').box(0,2.65,0,2,2.5,2,GR,'stone').box(0,5.15,0,2.3,.18,2.3,g,'stone').box(0,5.33,0,2.6,.22,2.6,g,'stone').box(0,5.55,0,1.7,.3,1.7,GR,'stone');
  for(const s of[-1,1])fig(s*1.62,1.65,.3,2.3,{sit:1,ry:s*1.1,col:BR,mat:B,wheel:s>0,wreath:s<0,up:s<0});   // Fortschritt und Arbeit am Sockel
  b.at(.05,2.45,1.35,0,()=>{b.tube([[-.08,0,0],[-.07,.55,0]],.06,BR,B,6).tube([[.09,0,.06],[.07,.55,0]],.06,BR,B,6).lathe(0,.5,0,[[.13,0],[.12,.2],[.15,.42],[.05,.5]],BR,B,8).sphere(0,1.12,.01,.12,BR,B,8).tube([[.13,.9,0],[.28,1.08,-.05],[.24,1.4,-.12]],.04,BR,B,5).torus(.2,1.5,-.12,.2,.045,BR,B,12)});
  // Escher in his frock coat
  b.at(0,5.85,0,0,()=>{for(const s of[-1,1]){b.tube([[s*.1,.05,s*.05],[s*.1,.8,0]],.085,BR,B,7);b.box(s*.11,0,s*.05+.07,.15,.09,.34,BR,B)}b.lathe(0,.48,0,[[.02,.02],[.27,0],[.25,.22],[.2,.5],[.245,.78],[.225,.93],[.08,1.0]],BR,B,14);b.box(0,1,.2,.1,.38,.06,BR,B);for(const s of[-1,1])b.at(s*.1,.95,.2,s*.5,()=>b.box(0,0,0,.09,.42,.05,BR,B));
   b.cyl(0,1.44,0,.07,.065,.12,BR,B,8).sphere(0,1.64,.01,.12,BR,B,10).sphere(0,1.69,-.035,.125,BR,B,9).at(0,1.56,.07,0,()=>b.sphere(0,0,0,.085,BR,B,7),[1,1.2,.8]);b.tube([[-.24,1.36,0],[-.34,1.08,-.02],[-.27,.86,.16]],.062,BR,B,7,true).tube([[.24,1.36,0],[.36,1.1,.02],[.3,.95,.24]],.062,BR,B,7,true).cyl(.3,.84,.27,.03,.03,.26,BR,B,6);b.sphere(-.22,1.38,0,.1,BR,B,7).sphere(.22,1.38,0,.1,BR,B,7).box(-.02,0,-.2,.3,.5,.16,BR,B)},1.95);
 });

 // ---- tram stop roofs on Bahnhofplatz and the glazed lift beside the concourse
 for(const[z,l,m]of[[22,65,-44.5],[34,70,-47]]){b.box(m,3.62,z,l,.16,5.6,'#c3c6c4','matte').box(m,3.5,z,l+.1,.2,.3,'#6d7678','metal').box(m,3.44,z-1,l-4,.05,.12,'#fff2d6','light');for(const s of[-1,1])b.box(m,3.55,z+s*2.85,l+.1,.3,.1,'#6d7678','metal');for(let i=0;i<8;i++)b.cyl(m-l/2+4+i*(l-8)/7,-.5,z,.13,.11,4.1,'#6d7678','metal',10)}
 b.at(-85.8*.9347+16.9*.9347+(27.5-65.5)*.3554,0,-(-85.8+16.9)*.3554+(27.5-65.5)*.9347,0,()=>{b.box(0,-.3,0,4.7,3.5,3,'#9fb3b8','pane').box(0,3.2,0,5,.22,3.3,'#6d7678','metal');for(const x of[-2.35,0,2.35])for(const z of[-1.5,1.5])b.box(x,-.3,z,.1,3.5,.1,'#4d5557','metal')});
 // ---- glazed stair pavilion down to the ShopVille, in front of the concourse
 b.at(-77.8,0,3.05,0,()=>{const w=12,d=9,F='#4d5557';b.box(0,-.6,0,w-.3,.66,d-.3,'#23272a','stone');for(const s of[-1,1])b.box(s*(w/2-.15),-1,0,.3,1.95,d,GR,'stone').box(s*(w/2-.15),.95,0,.05,2.55,d-.3,'#9fb3b8','pane');b.box(0,-1,d/2-.15,w-.62,1.95,.3,GR,'stone').box(0,.95,d/2-.15,w-.62,2.55,.05,'#9fb3b8','pane');
  for(let i=0;i<=5;i++)b.box((i/5-.5)*(w-.3),.95,d/2-.15,.09,2.55,.12,F,'metal');for(const s of[-1,1])for(let i=0;i<4;i++)b.box(s*(w/2-.15),.95,-d/2+.1+i*d/4,.12,2.55,.09,F,'metal');
  b.box(0,3.5,0,w+1.2,.24,d+1.4,'#c3c6c4','matte').box(0,3.44,0,w-2,.05,.16,'#fff2d6','light');b.box(0,3.02,d/2+.06,5,.44,.1,'#2d327d','paint').text('ShopVille',0,3.24,d/2+.13,{size:.3,color:'#ffffff'});
  for(const x of[-2.4,0,2.4])b.tube([[x,.05,-3.8],[x,1,-3.8],[x,1,2.5],[x,.05,2.5]],.03,'#b8bdbf','metal',6)});
 // ---- clocks: dials here, hands turn in update
 const dial=(x,y,z,r,sbb)=>{b.cyl(0,0,0,.001,.001,.001,T,M,3);b.at(x,y,z,0,()=>{b.at(0,0,0,0,()=>b.cyl(0,-.06,0,r*1.12,r*1.12,.12,sbb?'#30363a':D,'metal',32).cyl(0,.05,0,r,r,.05,'#ffffff',M,32),1,PI/2);b.torus(0,0,.06,r*1.08,r*.07,sbb?'#30363a':T,sbb?'metal':M,32);for(let i=0;i<60;i++){const h=i%5===0;if(!h&&!sbb)continue;b.at(0,0,.115,0,()=>b.box(0,h?r*.7:r*.86,0,r*(h?.085:.03),r*(h?.24:.08),.02,'#16181a','matte'),1,0,-i*PI/30)}})};
 const clocks=[[0,16.75,-1.12,1.25],[-86.4,7.4,-9.3,.95,1]];for(const c of clocks)dial(...c);
 const G=b.build(),hand=(w,l,t)=>new THREE.BoxGeometry(w,l+t,.025).translate(0,(l-t)/2,0),blk=new THREE.MeshStandardMaterial({color:'#121416',roughness:.6}),mk=(g,z)=>{const m=new THREE.InstancedMesh(g,blk,clocks.length);m.frustumCulled=false;m.userData.z=z;G.add(m);return m};
 const H=mk(hand(.105,.6,.2),.15),Mi=mk(hand(.08,.88,.2),.18);const sec=new THREE.Mesh(hand(.025,.6,.2),new THREE.MeshStandardMaterial({color:'#d9000d',emissive:'#d9000d',emissiveIntensity:.35}));sec.geometry=sec.geometry.toNonIndexed();const disc=new THREE.Mesh(new THREE.CircleGeometry(.1,20).translate(0,.62,.014),sec.material);sec.add(disc);G.add(sec);
 // ---- departure board and station signs, one picture
 const cv=document.createElement('canvas');cv.width=1024;cv.height=1024;const g=cv.getContext('2d'),tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;
 const draw=d=>{g.fillStyle='#1c2466';g.fillRect(0,0,1024,768);g.fillStyle='#2d327d';g.fillRect(0,768,1024,256);const F=(s,w=700)=>g.font=`${w} ${s}px "Helvetica Neue",Arial,sans-serif`;g.textBaseline='middle';g.fillStyle='#fff';F(50);g.fillText('Abfahrt',30,46);F(30,400);g.fillText('Départ   Partenza   Departure',250,50);g.fillText('Gleis',920,50);
  const L=[['IC 1','Bern  Lausanne  Genève-Aéroport',31],['IC 1','Winterthur  St. Gallen',33],['IC 3','Sargans  Landquart  Chur',9],['IR 75','Zug  Luzern',5],['IC 3','Basel SBB',10],['S 5','Uster  Rapperswil',43],['S 12','Stadelhofen  Winterthur',42],['IC 2','Bellinzona  Lugano',8],['S 8','Thalwil  Pfäffikon SZ',32],['IC 5','Olten  Solothurn  Biel/Bienne',14]];
  L.forEach((l,i)=>{const t=new Date(d.getTime()+(2+i*3)*6e4),y=118+i*65;g.fillStyle=i%2?'#1c2466':'#262f7c';g.fillRect(0,y-32,1024,65);g.fillStyle='#fff';F(38);g.fillText(String(t.getHours()).padStart(2,'0')+':'+String(t.getMinutes()).padStart(2,'0'),30,y);g.fillStyle=l[0][0]==='S'?'#fff':'#eb0000';g.fillRect(170,y-23,118,46);g.fillStyle=l[0][0]==='S'?'#1c2466':'#fff';F(31);g.textAlign='center';g.fillText(l[0],229,y+2);g.textAlign='left';g.fillStyle='#fff';F(35,500);g.fillText(l[1],320,y,580);F(38);g.fillText(l[2],930,y)});
  g.fillStyle='#fff';F(118);g.fillText('Zürich HB',40,900);g.fillStyle='#eb0000';g.fillRect(660,810,324,172);g.fillStyle='#fff';g.save();g.translate(822,896);g.fillRect(-13,-56,26,112);g.fillRect(-90,-13,180,26);for(const s of[-1,1]){g.beginPath();g.moveTo(s*128,0);g.lineTo(s*76,-54);g.lineTo(s*44,-54);g.lineTo(s*84,-13);g.lineTo(s*84,13);g.lineTo(s*44,54);g.lineTo(s*76,54);g.fill()}g.restore();tx.needsUpdate=true};
 const pos=[],uv=[],nor=[],quad=(x,y,z,w,h,ry,v0,v1)=>{const c=Math.cos(ry),s=Math.sin(ry);for(const[a,e]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){pos.push(x+a*w/2*c,y+e*h/2,z-a*w/2*s);nor.push(s,0,c);uv.push((a+1)/2,e<0?v0:v1)}};
 quad(-76.6,7.95,-9.75,7.4,5.0,0,.25,1);quad(-83,5.28,-9.2+.02,4.2,.7,0,0,.25);quad(-90.8,6.9,-54,8,5.2,-PI/2,.25,1);for(const z of tr.slice(1,5))for(let x=-112;x>-300;x-=45)for(const s of[-1,1])quad(x,4.3,z+s*.32,2.9,.72,s>0?0:PI,0,.25);
 const bg=new THREE.BufferGeometry();bg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));bg.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));bg.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));G.add(new THREE.Mesh(bg,new THREE.MeshStandardMaterial({map:tx,emissiveMap:tx,emissive:'#ffffff',emissiveIntensity:.55,roughness:.4})));
 G.userData.hb={clocks,H,Mi,sec,draw,min:-1,O:new THREE.Object3D()};return G},
update(dt,ctx,obj){const q=obj.userData.hb,d=window.__cfg?.clock?new Date(window.__cfg.clock):new Date(),s=d.getSeconds()+d.getMilliseconds()/1000,m=d.getMinutes(),c=q.clocks[1];
 // the station clock: the red hand runs round in 58.5 s, waits at the top, then the minute jumps
 q.sec.position.set(c[0],c[1],c[2]+.21);q.sec.scale.set(c[3],c[3],1);q.sec.rotation.z=-Math.min(1,s/58.5)*Math.PI*2;
 if(q.min===m)return;q.min=m;q.draw(d);q.clocks.forEach((k,i)=>{for(const[I,a]of[[q.H,(d.getHours()%12+m/60)/12],[q.Mi,m/60]]){q.O.position.set(k[0],k[1],k[2]+I.userData.z);q.O.rotation.set(0,0,-a*Math.PI*2);q.O.scale.set(k[3],k[3],1);q.O.updateMatrix();I.setMatrixAt(i,q.O.matrix);I.instanceMatrix.needsUpdate=true}})}};
