// Hardau II (Max P. Kollbrunner, 1976-78): four brown-red concrete towers, and Lochergut (Karl Flatz, 1963-66): the stepped grey slab over the Seebahn cutting.
// Outlines, steps and heights follow the official model. Where exactly the loggias and windows sit on each front is an estimate.
const HX=-2121,HZ=-850,A1=-.5753,A2=-.309;
const LX=626,LZ=560,LY=-.43;                         // Lochergut seen from the Hardau
const TOWERS=[[30.8,-31.2,87,31],[-40.65,-11.2,78.6,28],[17.7,54.35,70.6,25],[10.1,-127.9,59.4,21]];   // x, z, roof edge, storeys
const RED={wall:'#754f42',band:'#8a6252',rib:'#6a463b',slab:'#977463',glass:'#28343b',frame:'#3a2a25',back:'#5d3427'};
const GREY={wall:'#96938a',band:'#b9b5a9',rib:'#a6a298',slab:'#c4c0b4',glass:'#2d3a42',frame:'#e4e0d5',back:'#817e76'};
// Lochergut's blocks along its own axis: west, east, north, south (m), roof
const BLOCKS=[[-27.3,-13.4,-78.7,-61,23.4],[-17.5,-3.3,-61,-46.9,34],[-20,-4.2,-46.9,-29.4,44.2],[-10.2,3.8,-29.4,-15.7,52.6],[-12.5,3.6,-15.7,2,60.6],[-2.7,11.3,2,16.1,58.2],[-5.7,6.9,16.1,34.7,53],[6.9,13.3,16.1,31.2,50]];
const CLOTH=['#c23b2e','#e2b13c','#2f6f9f','#e8e2d2','#5a8a4e','#b5538a','#d9793a','#7fa9c4'];
const LIT=['#a8743a','#b98a4c','#8f5f30','#a99a78'];
export default{id:'hardau',name:'Hardau und Lochergut',x:HX,z:HZ,radius:2200,
hide:['BD06B9DA','44C6C64B','037F1A32','0DD85893','10E5BA35','57E23326','6ADD0929','0CA5ECFB'].map(id=>({id})),
build(ctx,kit){
 const b=new kit.Builder(),R=kit.rng('hardau'),pick=a=>a[R()*a.length|0];
 const quad=(x0,x1,y0,y1,z,c,m)=>b.face([[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],c,m);
 // a board standing out from the wall: front, top and underside only
 const board=(x0,x1,y0,y1,z0,z1,c,m='stone',lid=true)=>{quad(x0,x1,y0,y1,z1,c,m);if(lid)b.face([[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]],c,m);b.face([[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]],c,m)};
 const pane=(x0,x1,y0,y1,z,C)=>{const r=R();quad(x0,x1,y0,y1,z,r<.36?pick(LIT):C.glass,r<.36?'room':'hglass');
  if(r>.62){const h=(y1-y0)*(.2+R()*.7);quad(x0,x1,y1-h,y1,z+.03,r>.85?'#cfc6b4':C===RED?'#a58c78':'#d3cfc4','matte')}};
 // what people keep on a loggia; x = left end, w = width, front at z, floor at y
 const life=(x,w,y,z,f)=>{const p=R(),near=f<13;
  if(p<.17){const u=x+.3+R()*(w-1.9),l=1+R()*.6,c=pick(CLOTH);board(u,u+l,y+.42,y+1.07,z-.2,z+.06,c,'matte',near);if(near)quad(u,u+l,y+.55,y+.64,z+.075,'#efe8d8','matte')}
  if(near&&R()<.13)b.at(x+w-.55,y+1.38,z+.12,-.5+R()*.4,()=>{b.cyl(0,0,0,.36,.36,.05,'#d9d9d4','matte',10)},1,1.2);
  if(R()<(near?.3:.1)){const n=near?3:1,u=x+.6+R()*(w-2.2);if(near)b.box(u+.4,y+.98,z-.2,1.3,.2,.2,'#8a5a3c','matte');for(let i=0;i<n;i++)b.geo(near?new kit.THREE.IcosahedronGeometry(.27,0):new kit.THREE.OctahedronGeometry(.42,0),pick(['#4d7038','#61823f','#3f6236']),'leaf',new kit.THREE.Matrix4().makeTranslation(u+i*.4,y+1.28,z-.2));if(near&&R()<.6)b.geo(new kit.THREE.IcosahedronGeometry(.13,0),pick(['#d43a3a','#e676a0','#f0e6e0']),'leaf',new kit.THREE.Matrix4().makeTranslation(u+.4,y+1.45,z-.02))}
  if(R()<.13){const c=pick(['#d8752f','#c9a24a','#b4452f','#d9cfb8']);b.face([[x+.1,y+1.95,z+.45],[x+w-.1,y+1.95,z+.45],[x+w-.1,y+2.5,z-.3],[x+.1,y+2.5,z-.3]],c,'matte');quad(x+.1,x+w-.1,y+1.8,y+1.95,z+.45,c,'matte')}};
 // one front, looking to +z, x from -w/2: bays = [kind,width], 'l' loggia, 'w' windows, 'p' wall. The wall behind loggias stands `dep` back.
 const front=(w,bays,y0,n,fh,dep,C,from=0)=>{let x=-w/2;const s=w/bays.reduce((a,q)=>a+q[1],0),H=n*fh;for(const[k,bw0]of bays){const bw=bw0*s,x1=x+bw;
   if(k==='l'){for(let f=from;f<n;f++){const y=y0+f*fh;board(x,x1,y-.1,y+.1,-dep,.02,C.slab,'stone',f<8);
      board(x+.06,x1-.06,y+.16,y+1.02,-.1,.06,C.band,'stone',f<9);b.face([[x1,y+.16,-.1],[x,y+.16,-.1],[x,y+1.02,-.1],[x1,y+1.02,-.1]],C.back,'stone');
      pane(x+.35,x+bw*.62,y+.12,y+2.3,-dep+.04,C);pane(x+bw*.68,x1-.35,y+.95,y+2.3,-dep+.04,C);life(x,bw,y,.06,f)}}
   if(k==='w'){const m=Math.max(1,Math.round(bw/1.75)),ww=bw/m;for(let f=from;f<n;f++){const y=y0+f*fh;board(x,x1,y-.42,y+.88,0,.16,C.band,'stone',f<9);
      for(let i=0;i<m;i++){const a=x+i*ww;pane(a+.1,a+ww-.1,y+.88,y+fh-.42,.03,C);if(f<9)quad(a+ww-.1,a+ww+.1,y+.88,y+fh-.42,.07,C.frame,'matte')}}}
   if(k==='p')quad(x,x1,y0,y0+H,.1,C.rib,'stone');
   x=x1}
  // upright ribs between the bays run the whole height
  x=-w/2;for(let i=1;i<bays.length;i++){x+=bays[i-1][1]*s;b.box(x,y0+from*fh-.4,.03,.34,H-from*fh+.4,.4,C.rib,'stone')}};
 // outline with the loggia recesses cut in; F = bays of the fronts south, east, north, west
 const body=(w,d,F,dep)=>{const P=[];[[w,d/2,0],[d,w/2,1],[w,d/2,2],[d,w/2,3]].forEach(([l,o,q])=>{const a=q*Math.PI/2,c=Math.cos(a),s=Math.sin(a),B=F[q]||[['p',1]],k=l/B.reduce((t,e)=>t+e[1],0),put=(x,z)=>P.push([x*c+z*s,-x*s+z*c]);let x=-l/2;
   B.forEach(([t,bw],i)=>{const x1=x+bw*k,e=t==='l'?o-dep:o;if(i===0)put(x,e===o?o:o);if(t==='l'){put(x+.12,o);put(x+.12,e);put(x1-.12,e);put(x1-.12,o)}x=x1})});return P};
 // ---- Hardau: four towers, all turned the same way
 const HF=[[['w',5.2],['w',5.2],['p',1.3],['l',5],['w',5.2]],[['w',7],['p',1.2],['l',5.2],['w',7.8]],[['w',5.2],['l',5],['p',1.3],['w',5.2],['w',5.2]],[['w',7.8],['l',5.2],['p',1.2],['w',7]]];
 for(const[x,z,top,n]of TOWERS)b.at(x,0,z,A1,()=>{const w=22.8,d=21.6,y0=.2,fh=(top-y0)/n;
  b.prism(body(w,d,HF,1.5),-9,top+9,RED.wall,'stone');
  [[w,d/2],[d,w/2],[w,d/2],[d,w/2]].forEach(([l,o],q)=>{const a=q*Math.PI/2;b.at(Math.sin(a)*o,0,Math.cos(a)*o,a,()=>{front(l,HF[q],y0,n,fh,1.5,RED,1);
    board(-l/2-.1,l/2+.1,top-.3,top+.95,-.35,.2,RED.band);b.face([[l/2,top-.02,-.35],[-l/2,top-.02,-.35],[-l/2,top+.95,-.35],[l/2,top+.95,-.35]],RED.back,'stone');
    b.box(0,y0+fh-.55,.1,l+.6,.35,.7,RED.slab,'stone');                       // canopy over the ground floor
    for(let i=0;i<5;i++)pane(-l/2+1+i*(l-2)/5+.2,-l/2+1+(i+1)*(l-2)/5-.2,.25,y0+fh-.7,.05,RED);
    if(q===0){b.box(2,y0,1,3.4,.12,2,'#8d8a84','stone').box(2,2.55,1.1,4.2,.16,2.4,RED.slab,'stone').box(2,2.38,1.4,1.6,.1,.3,'#ffe2b0','glow')}})});
  // roof storey with its recesses, lift house and masts, as surveyed
  b.prism([[-9.2,8.4],[-9.2,-1.7],[-6.9,-1.7],[-6.9,-4.3],[-9.2,-4.3],[-9.2,-8.2],[8.85,-8.2],[8.85,-5.6],[7,-5.6],[7,-2.5],[8.85,-2.5],[8.85,6.3],[5.6,6.3],[5.6,8.4]].reverse(),top-.1,3.9,RED.rib,'stone');
  b.box(-.2,top+3.8,.1,18.4,.22,16.9,RED.slab,'stone').box(2.4,top+4,.1,2.6,1.3,9.3,RED.wall,'stone');
  for(const[q,l,o]of[[0,13,8.4],[2,15,8.2]])b.at(0,top,q?-o:o,q?Math.PI:0,()=>{for(let i=0;i<5;i++)pane(-l/2+i*l/5+.3-1,-l/2+(i+1)*l/5-.3-1,1,2.9,.05,RED)});
  for(const[a,c,h]of[[2.4,3,5],[2.2,-3,3.4]])b.cyl(a,top+5.2,c,.07,.04,h,'#b9b9b4','metal',6);b.box(2.4,top+8.4,3,1.1,.06,.06,'#b9b9b4','metal');
  if(n>27)b.sphere(2.4,top+10.3,3,.2,'#ff2a1c','glow',6)});
 // ---- Lochergut
 b.at(LX,LY,LZ,A2,()=>{BLOCKS.forEach(([x0,x1,z0,z1,top],i)=>{const w=x1-x0,d=z1-z0,n=Math.round(top/2.76),fh=top/n,small=w<9;
  const L=[['l',4.6],['w',3.4],['l',4.6],['w',3.4]],E=[['p',3],['w',1.8],['p',4],['w',1.8],['p',3]],F=small?[E,L,null,null]:[E,L,E,[...L].reverse()];
  b.at((x0+x1)/2,0,(z0+z1)/2,0,()=>{b.prism(body(w,d-.02*(i%2),F,1.4),-5,top+5,GREY.wall,'stone');
   [[w,d/2],[d,w/2],[w,d/2],[d,w/2]].forEach(([l,o],q)=>{if(!F[q])return;const a=q*Math.PI/2;b.at(Math.sin(a)*o,0,Math.cos(a)*o,a,()=>{
     // gable ends: only what looks over the neighbour's roof or stands free beside it gets windows
     if(q%2===0){const nb=BLOCKS.find((e,j)=>j!==i&&(q===0?Math.abs(e[2]-z1)<.1:Math.abs(e[3]-z0)<.1)&&e[0]<x1&&e[1]>x0),from=nb?Math.min(n,Math.ceil((nb[4]+1.3)/fh)):2;if(from<n)front(l,F[q],0,n,fh,1.4,GREY,from)}
     else front(l,F[q],0,n,fh,1.4,GREY,1);
     board(-l/2-.06,l/2+.06,top-.25,top+.9,-.3,.18,GREY.slab);b.face([[l/2,top-.02,-.3],[-l/2,top-.02,-.3],[-l/2,top+.9,-.3],[l/2,top+.9,-.3]],GREY.back,'stone')})});
   if(!small){b.box(1,top-.05,0,5,2.7,6.5,GREY.rib,'stone').box(1,top+2.6,0,5.5,.2,7,GREY.slab,'stone').cyl(2.4,top+2.7,1.6,.06,.03,3.2,'#b9b9b4','metal',6)}
   // roof terraces: tubs and a bench
   for(let k=0;k<3;k++){const px=-w*.36+k*1.7,pz=d*.32;b.box(px,top,pz,1,.6,1,'#8c6e52','wood');b.geo(new kit.THREE.IcosahedronGeometry(.75,0),'#4f7340','leaf',new kit.THREE.Matrix4().makeTranslation(px,top+1.2,pz))}})})});
 // materials of our own: window glass that stays dark at night, and rooms where somebody is at home
 const T=kit.THREE,keys=Object.keys(b.p),G=b.build();
 const gl=kit.patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.1,metalness:.3}),{}),rm=kit.patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.15,metalness:.25}),{color:'diffuseColor.rgb=mix(vec3(.03,.045,.055),diffuseColor.rgb,uNight);',emit:'totalEmissiveRadiance+=vColor.rgb*uNight*1.5;'});
 keys.forEach((k,i)=>{const m=G.children[i];if(k==='hglass')m.material=gl;if(k==='room')m.material=rm;if(k==='hglass'||k==='room'||k==='leaf')m.castShadow=false});
 return G}};
