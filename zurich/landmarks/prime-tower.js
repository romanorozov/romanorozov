// Prime Tower (Gigon/Guyer, 2011) with Cubus, Diagonal and the front of the Maag hall. Top outline, roof heights and the annexe outlines follow the official model.
// The stepping back of the lower storeys is shaped after the real figure ("two rectangles melted into each other", wider towards the top); the exact storeys of the steps are an estimate.
const TOP=[[18.7,-21.2],[-1,-33.2],[-14.1,-12.7],[-12.5,8.8],[-17.6,25.6],[3.8,31.9],[16.8,11.5],[15.3,-6.1]];   // faces: NE, NW, W, WNW, S, SE, E, E
const Y1=8,FH=3.42,NF=34,YT=125.2;                                                                              // lobby, storey height, storeys above it, top edge
const TIERS=[{f:-1,in:[3.8,2.1,1.9,1.9,3.4,2.1,2.2,2]},{f:9,in:[3.8,2.1,1.9,0,1.6,2.1,.9,.9]},{f:16,in:[1.8,0,1.9,0,1.6,0,.9,.9]},{f:24,in:[0,0,0,0,0,0,0,0]}];
const CUBUS=[[37.1,-21.7],[58.8,-55.7],[48.8,-62],[12.6,-48.6],[18.1,-33.8]];
const SUN={value:null};
const HEAD=`uniform vec3 uSunD;varying vec4 vf;varying vec3 vg;
float cov(float f,float hw,float w){float d=min(f,1.-f);return mix(clamp((hw-d)/max(w,1e-4)+.5,0.,1.),2.*hw,smoothstep(.25,.8,w));}`;
// vf: panel number, storey number, seed, panel width in m. vg: storey height, slab share, kind (0 tower, 1 Cubus, 2 lobby)
const COLOR=`
vec2 pI=floor(vf.xy+1e-4),pF=clamp(vf.xy-pI,0.,1.),pW=fwidth(vf.xy);float farK=smoothstep(.3,1.1,max(pW.x,pW.y));
float jV=cov(pF.x,.026,pW.x),jH=cov(pF.y,.011,pW.y),slab=mix(smoothstep(vg.y+pW.y,vg.y-pW.y,pF.y),vg.y,smoothstep(.4,1.,pW.y));
vec3 gN=normalize(wn),gV=normalize(wp-cameraPosition),gT=normalize(cross(vec3(0.,1.,0.),gN));
float pr=h31(vec3(pI,vf.z*7.)),cub=step(.5,vg.z)*step(vg.z,1.5),lob=step(1.5,vg.z);
float rmW=3.+2.*step(.5,h31(vec3(pI.y,vf.z,3.))),rm=floor(pI.x/rmW),rr=h31(vec3(rm,pI.y,vf.z+11.)),rs=h31(vec3(rm,pI.y,vf.z+37.));
vec3 inner;{float RW=rmW*vf.w,H=vg.x*(1.-vg.y);vec3 d=vec3(dot(gV,gT),gV.y,max(.02,-dot(gV,gN)));vec2 q=vec2((vf.x-rm*rmW)*vf.w,clamp((pF.y-vg.y)*vg.x,0.,H));
 float D=mix(6.5,9.,lob),tx=(d.x>0.?RW-q.x:q.x)/max(abs(d.x),1e-3),ty=(d.y>0.?H-q.y:q.y)/max(abs(d.y),1e-3),tz=D/d.z,t=min(tx,min(ty,tz));vec3 h=vec3(q,0.)+d*t;
 float s;if(t==ty){if(d.y>0.){float st=step(abs(fract(h.x/1.4)-.5),.09)*step(.4,h.z)*step(h.z,5.6);s=.62+2.4*st*(.25+uNight);}else s=.2;}
 else if(t==tz){s=.4;s*=mix(1.,.45,step(h.y,1.1)*step(.35,fract(h.x*.6+rs)));}
 else s=.36+.12*rs;
 s*=1.-.45*h.z/D;inner=mix(vec3(s),vec3(.42),farK);
 inner*=mix(vec3(.86,.95,.9),mix(vec3(1.,.94,.82),vec3(1.,.78,.5),step(.62,rs)),uNight);}
float bl=step(.8,h31(vec3(floor(vf.x/rmW),pI.y,vf.z+71.)))*(1.-lob),blD=1.-(.25+.75*rs);bl*=step(blD,pF.y)*(1.-slab);
float R=reflect(gV,gN).y;vec3 rv=reflect(gV,gN);float az=atan(rv.x,rv.z)*24.,sky=.012+.035*h31(vec3(floor(az),1.,2.))+.02*h31(vec3(floor(az*2.7),4.,2.));float sk=mix(.42,1.,smoothstep(sky-.012,sky+.012,R));
vec3 gl=mix(vec3(.47,.655,.55),vec3(.35,.47,.43),cub);gl=mix(gl,vec3(.5,.62,.58),lob);
gl*=.93+.14*pr*(1.-farK)+.07*h31(vec3(pI.y,vf.z,9.));
gl=mix(gl,gl*vec3(.8,.9,.87),slab);gl=mix(gl,vec3(.62,.68,.65),bl*.5);
diffuseColor.rgb=mix(gl*sk,vec3(.13,.17,.16),max(jV,jH)*mix(.85,.5,farK));
float low=smoothstep(.34,.08,uSunD.y)*smoothstep(-.05,.02,uSunD.y);vec2 sh=normalize(uSunD.xz+1e-4);float fac=smoothstep(-.05,.75,dot(gN.xz,sh));diffuseColor.rgb*=mix(vec3(1.),vec3(1.05,.6,.3),low*fac);`;
const EMIT=`{float fl=h31(vec3(pI.y,vf.z*.13,5.)),lit=step(mix(.8,.45,step(.72,fl)),rr);lit=max(lit,lob);lit=max(lit,step(32.5,pI.y)*step(pI.y,33.5)*step(vg.z,.5));
float nd=max(0.,-dot(gV,gN)),through=mix(.35,1.,smoothstep(.05,.6,nd))*(1.-slab)*(1.-jV)*(1.-jH);
vec3 day=inner*vec3(.55,.78,.69)*.1*(1.-uNight);vec3 nig=inner*vec3(.95,1.,.92)*lit*uNight*(.7+.5*rs)+vec3(.006,.009,.01)*uNight;
nig=mix(nig,vec3(.5,.46,.36)*lit*uNight*.7,bl);day=mix(day,vec3(.10,.125,.115)*(1.-uNight),bl);
totalEmissiveRadiance+=(day+nig)*through+slab*vec3(.012,.026,.022)*(1.-uNight);
// low sun: the panes that face it throw the light back in gold, each a little differently
float mir=pow(max(0.,dot(normalize(rv.xz+1e-4),sh)),5.);
totalEmissiveRadiance+=vec3(1.,.47,.12)*low*fac*(.16+.75*mir)*(.7+.6*pr*(1.-farK)+.3*farK)*sk*(1.-.7*max(jV,jH))*(1.-.35*slab);}`;
const NORM=`{float a=h31(vec3(pI,vf.z+1.))-.5,c=h31(vec3(pI,vf.z+2.))-.5;vec3 nw=normalize(gN+(gT*a+vec3(0.,1.,0.)*c)*.022*(1.-.6*farK));normal=normalize((viewMatrix*vec4(nw,0.)).xyz);}`;

const ccw=P=>{let a=0;P.forEach((p,i)=>{const q=P[(i+1)%P.length];a+=p[0]*-q[1]+q[0]*p[1]});return a>0?P:[...P].reverse()};
const edge=(p,q)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]),t=[(q[0]-p[0])/l,(q[1]-p[1])/l];return{p,q,l,t,n:[-t[1],t[0]],ry:Math.atan2(-t[1],t[0]),m:[(p[0]+q[0])/2,(p[1]+q[1])/2]}};
const edges=P=>P.map((p,i)=>edge(p,P[(i+1)%P.length]));
// move every face of an outline inwards by its own distance
const inset=(P,D)=>{const E=edges(P).map((e,i)=>({t:e.t,o:[e.p[0]-e.n[0]*D[i],e.p[1]-e.n[1]*D[i]]}));return E.map((e,i)=>{const a=E[(i+E.length-1)%E.length],k=a.t[0]*e.t[1]-a.t[1]*e.t[0],s=((e.o[0]-a.o[0])*e.t[1]-(e.o[1]-a.o[1])*e.t[0])/k;return[a.o[0]+a.t[0]*s,a.o[1]+a.t[1]*s]})};

export default{id:'prime-tower',name:'Prime Tower',x:-1556,z:-1423,radius:2500,hide:[{id:'85D5F868'},{id:'A75F528B'},{id:'261EB7F1'}],clear:[],
update(dt,ctx){if(ctx.sunDir)SUN.value=ctx.sunDir},
build(ctx,kit){const{THREE}=kit,b=new kit.Builder(),r=kit.rng('prime-tower'),_=SUN.value=ctx.sunDir??new THREE.Vector3(0,1,0),A={p:[],n:[],f:[],g:[]};
 const FR='#5d6b67',SOF='#6f807a',DK='#46534f';
 const quad=(v,n,uv,seed,pw,fh,sl,kind)=>{for(const i of[0,1,2,0,2,3]){A.p.push(...v[i]);A.n.push(...n);A.f.push(uv[i][0],uv[i][1],seed,pw);A.g.push(fh,sl,kind)}};
 const wall=(e,y0,y1,f0,f1,seed,pitch,fh,sl,kind)=>{const n=Math.max(1,Math.round(e.l/pitch));quad([[e.p[0],y0,e.p[1]],[e.q[0],y0,e.q[1]],[e.q[0],y1,e.q[1]],[e.p[0],y1,e.p[1]]],[e.n[0],0,e.n[1]],[[0,f0],[n,f0],[n,f1],[0,f1]],seed,e.l/n,fh,sl,kind);return n};
 const corner=(p,y0,y1,w=.13)=>b.box(p[0],y0,p[1],w,y1-y0,w,FR,'metal');
 // a pane pushed outwards at the foot, as the offices open them
 const open=(e,n,k,y,h,floor,seed,fh,sl,kind)=>{const w=e.l/n,a=k*w+.05,c=(k+1)*w-.05,at=(s,o,yy)=>[e.p[0]+e.t[0]*s+e.n[0]*o,yy,e.p[1]+e.t[1]*s+e.n[1]*o],y0=y+fh*sl,y1=y+h-.05,o0=.3,o1=.05;const L=Math.hypot(y1-y0,o0-o1),ny=-(o0-o1)/L,nh=(y1-y0)/L;
  quad([at(a,o0,y0),at(c,o0,y0),at(c,o1,y1),at(a,o1,y1)],[e.n[0]*nh,ny,e.n[1]*nh],[[k+.03,floor+sl+.02],[k+.97,floor+sl+.02],[k+.97,floor+.97],[k+.03,floor+.97]],seed,w,fh,sl,kind);
  b.face([at(a,o0,y0),at(a,0,y0),at(c,0,y0),at(c,o0,y0)].reverse(),DK,'matte').face([at(a,0,y0),at(a,o0,y0),at(a,o1,y1),at(a,0,y1)],DK,'matte').face([at(c,o0,y0),at(c,0,y0),at(c,0,y1),at(c,o1,y1)],DK,'matte');
  b.tube([at(a,o0,y0),at(c,o0,y0)],.03,FR,'metal',4)};

 // --- the tower
 const down=(P,y,col)=>{const s=THREE.ShapeUtils.triangulateShape(P.map(p=>new THREE.Vector2(p[0],-p[1])),[]);for(const t of s)b.face([t[0],t[2],t[1]].map(i=>[P[i][0],y,P[i][1]]),col,'matte')};
 let low;
 TIERS.forEach((T,ti)=>{const P=inset(TOP,T.in),E=edges(P),up=TIERS[ti+1]?.f??NF,f0=Math.max(0,T.f),y0=Y1+f0*FH,y1=up===NF?YT:Y1+up*FH;
  E.forEach((e,i)=>{const n=wall(e,y0,y1,f0,f0+(y1-y0)/FH,i+1,1.42,FH,.15,0);
   for(let f=f0;f<Math.min(up,NF);f++)for(let k=1;k<n-1;k++)if(r()<.045)open(e,n,k,Y1+f*FH,FH,f,i+1,FH,.15,0);
   if(!ti){low=E;const m=wall(e,0,Y1-.5,0,1,i+20,2.84,Y1-.5,.03,2);for(let k=0;k<=m;k++)b.box(e.p[0]+e.t[0]*e.l*k/m,0,e.p[1]+e.t[1]*e.l*k/m,.1,Y1-.5,.1,FR,'metal');
    b.at(e.m[0],0,e.m[1],e.ry,()=>b.box(0,Y1-.5,-.03,e.l,.5,.12,SOF,'metal').box(0,-3,-.1,e.l+.1,3.12,.35,'#83867f','stone'))}
   else b.at(e.m[0],y0-.12,e.m[1],e.ry,()=>b.box(0,0,-.04,e.l,.2,.14,FR,'metal'))});
  P.forEach(p=>corner(p,ti?y0:0,y1));if(ti)down(P,y0-.1,SOF)});
 // roof: parapet, plant rooms, cleaning crane, warning lights
 b.prism(TOP,YT-1.6,.3,'#8b8f8a');edges(TOP).forEach(e=>b.at(e.m[0],YT-1.4,e.m[1],e.ry,()=>b.box(0,0,-.25,e.l,1.4,.3,FR,'metal').box(0,1.38,-.17,e.l+.1,.1,.5,'#a9b4af','metal')));
 b.at(.8,YT-1.3,-10,-.55,()=>b.box(0,0,0,11,1.2,14,'#7a827e','metal').box(3,1.1,2,.9,.9,5,'#c9ccc6','metal'));b.at(-3,YT-1.3,17,.29,()=>b.box(0,0,0,12,1.2,10,'#7a827e','metal'));
 for(const i of[0,1,4,5])b.cyl(TOP[i][0]*.95,YT,TOP[i][1]*.95,.05,.05,.7,FR,'metal',6).sphere(TOP[i][0]*.95,YT+.8,TOP[i][1]*.95,.22,'#ff2a18','glow',8);
 // entrance on the square, west side
 const en=low[2];b.at(en.p[0]+en.t[0]*en.l*.52,0,en.p[1]+en.t[1]*en.l*.52,en.ry,()=>{
  b.box(0,3.3,1.5,9,.22,3.4,'#59645f','metal').box(0,3.26,1.5,8.4,.05,2.9,'#ffe2b0','glow');
  for(const x of[-2.7,2.7]){b.cyl(x,0,.55,1.35,1.35,.06,'#3b4340','metal',24).cyl(x,2.75,.55,1.38,1.38,.5,FR,'metal',24).cyl(x,.06,.55,1.32,1.32,2.7,'#9fc2b6','pane',24,true);for(const a of[.4,1.97])b.at(x,.06,.55,a,()=>b.box(0,0,0,2.5,2.65,.05,'#7c8d87','metal'))}
  b.box(0,0,.12,1.9,3.1,.08,'#2a3432','glass').box(0,0,.18,.06,3.1,.06,'#b9c1bd','metal');for(const x of[-.18,.18])b.cyl(x,.8,.26,.02,.02,1.1,'#d4d8d5','metal',6);
  b.text('Prime Tower',0,3.95,3.0,{size:.62,color:'#f4f8f5',bg:'#26302e',weight:600,glow:.9});b.box(0,3.52,2.95,6,.06,.06,FR,'metal')});
 // café under the south-east face: round tables and chairs
 const cf=low[5];b.at(cf.m[0],-.02,cf.m[1],cf.ry,()=>{for(let i=0;i<5;i++)b.at(-7+i*3.4,0,3+(i%2)*.7,r()*3,()=>{b.cyl(0,.72,0,.38,.38,.035,'#e6e4dc','paint',16).cyl(0,0,0,.035,.035,.72,'#8b9390','metal',6).cyl(0,0,0,.24,.22,.03,'#8b9390','metal',12);
  for(const s of[0,2.1,4.2])b.at(Math.sin(s)*.72,0,Math.cos(s)*.72,s,()=>{b.box(0,.43,0,.42,.04,.42,'#36544a','paint').box(0,.47,.2,.42,.38,.03,'#36544a','paint');for(const[x,z]of[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]])b.box(x,0,z,.03,.43,.03,'#8b9390','metal')})})});

 // --- Cubus: seven storeys, five sides
 const CE=edges(ccw(CUBUS)),cy=4.4,cf0=(23.4-cy)/6;
 CE.forEach((e,i)=>{const n=wall(e,cy,23.4,0,6,i+40,1.5,cf0,.2,1);for(let f=0;f<6;f++)for(let k=1;k<n-1;k++)if(r()<.05)open(e,n,k,cy+f*cf0,cf0,f,i+40,cf0,.2,1);wall(e,0,cy-.4,0,1,i+60,3,4,.04,2);corner(e.p,-2,24.4,.2);
  b.at(e.m[0],0,e.m[1],e.ry,()=>{b.box(0,cy-.4,-.06,e.l,.4,.2,'#48524f','metal').box(0,-4,-.15,e.l,4.1,.4,'#7d807a','stone').box(0,23.4,-.2,e.l+.1,1,.4,'#48524f','metal');
   if(!i)b.box(-e.l/2+7,0,.02,5.6,3.4,.12,'#323b39','metal').text('Parking',-e.l/2+7,3.7,.1,{size:.42,color:'#ffffff',bg:'#1f4f9c'})})});
 b.prism(ccw(CUBUS),23.3,.25,'#858983');b.at(33,23.5,-40,.55,()=>b.box(0,0,0,12,1.1,7,'#6f7773','metal'));
 {const e=CE[4];b.at(e.m[0],cy-.36,e.m[1],e.ry,()=>b.text('Cubus',0,.18,.1,{size:.26,color:'#e8eeea',weight:500,glow:.6}))}

 // --- Diagonal: the old gear works, rendered walls and slender steel windows
 const REN='#cfc9b9',PL='#b5afa0',ST='#3d4744';
 const works=(P,y,n,fh,bay)=>{P=ccw(P);const E=edges(P);b.prism(inset(P,P.map(()=>.42)),y,n*fh,'#2c3432');E.forEach((e,ei)=>{const c=Math.floor((e.l-1)/bay),H=n*fh,w=bay-1.05,h=fh-1.35,O=[];for(let f=0;f<n;f++)for(let i=0;i<c;i++)O.push([(i-(c-1)/2)*bay,f*fh+.85,f===0&&y<1&&i===c>>1]);
  b.at(e.m[0],y,e.m[1],e.ry,()=>{b.slab([[-e.l/2,0],[e.l/2,0],[e.l/2,H],[-e.l/2,H]],0,.4,REN,'matte',O.map(([x,s,d])=>[[x-w/2,d?.04:s],[x-w/2,s+h],[x+w/2,s+h],[x+w/2,d?.04:s]]));
   for(const[x,s,d]of O){const lit=r()<.4;b.box(x,d?.04:s,-.3,w,d?h+s-.04:h,.03,lit?'#5b6a66':'#46544f','glass');const m=Math.round(w/.62);for(let i=1;i<m;i++)b.box(x-w/2+w*i/m,d?.04:s,-.26,.035,d?h+s-.04:h,.05,ST,'metal');for(let i=1;i<4;i++)b.box(x,s+h*i/4-.02,-.26,w,.035,.05,ST,'metal');
    if(!d)b.box(x,s-.09,.04,w+.12,.09,.16,PL,'stone');else b.box(x,h+s+.15,.7,w+.8,.12,1.5,ST,'metal')}
   for(let f=1;f<=n;f++)b.box(0,f*fh-.12,.03,e.l+.06,.2,.1,PL,'stone');if(y<1)b.box(0,-4,.02,e.l+.08,4.35,.12,'#8f8a7e','stone')})});b.prism(P,y+n*fh,.35,'#9a958a','stone')};
 works([[-61.5,-21.1],[-57.9,-11.3],[-53.9,-9.8],[-11.9,-25.4],[-5,-36.3],[-10.7,-39.9]],0,4,4.1,4.15);
 works([[-32.3,-31.9],[-27.6,-19.6],[-11.9,-25.4],[-5,-36.3],[-10.7,-39.9]],16.75,1,3.2,3.6);works([[-61.5,-21.1],[-57.9,-11.3],[-53.9,-9.8],[-48.2,-11.9],[-52.7,-24.3]],16.75,1,3.2,3.6);
 b.prism([[-12.8,-34.2],[-10.8,-28.7],[-9.4,-29.3],[-7.5,-32.3],[-10.7,-35]],20.2,2.9,'#8d948f','metal');
 {const e=edge([-53.9,-9.8],[-11.9,-25.4]);b.at(e.m[0],0,e.m[1],e.ry,()=>b.text('Diagonal',12.5,4.02,.12,{size:.34,color:'#2b3331',weight:600}))}

 // --- Maag hall: the doors, lamps and posters on Zahnradstrasse, set on the official wall
 {const e=edge([-68.1,-36.7],[-40.3,-47]);b.at(e.m[0],0,e.m[1],e.ry,()=>{b.text('MAAG HALLE',0,6.6,.22,{size:1.5,color:'#f4f1e8',weight:800,glow:1});b.box(0,3.55,1.1,11,.2,2.3,'#22282a','metal').box(0,3.5,1.1,10.4,.05,1.8,'#ffd9a0','glow');
  for(let i=-1;i<2;i++){b.box(i*3.4,-1,.08,2.7,4,.16,'#8e2b22','paint').box(i*3.4,0,.18,.05,3,.05,'#2a1512','metal');for(const s of[-.2,.2])b.cyl(i*3.4+s,.8,.24,.025,.025,.9,'#d8d5cc','metal',6)}
  [['ZAHNRAD\nEin Musical','#c8472d','#fff3d8'],['Klang der\nFabrik','#1f5a63','#f6e3a1'],['Tanz im\nWerk 5','#e4b13a','#22211f'],['Lichter\nder Stadt','#33305e','#ffd2c4']].forEach(([t,c,k],i)=>{const x=[-11.2,-8.6,8.6,11.2][i];b.box(x,.75,.09,2,2.75,.14,'#2a2f30','metal').box(x,.85,.11,1.8,2.55,.13,c,'paint').text(t,x,2.45,.2,{size:.2,color:k}).cyl(x,1.15,.18,.42,.42,.01,k,'paint',20)})})}

 const g=new THREE.BufferGeometry();for(const[k,a,n]of[['position',A.p,3],['normal',A.n,3],['fac',A.f,4],['fag',A.g,3]])g.setAttribute(k,new THREE.BufferAttribute(new Float32Array(a),n));
 const m=kit.patch(new THREE.MeshStandardMaterial({color:'#fff',roughness:.08,metalness:.88,envMapIntensity:1.35}),{uniforms:{uSunD:SUN},head:HEAD,vhead:'attribute vec4 fac;attribute vec3 fag;varying vec4 vf;varying vec3 vg;\n',vert:'vf=fac;vg=fag;',color:COLOR,emit:EMIT,rough:'roughnessFactor=mix(roughnessFactor,.35,max(jV,bl));'});
 const pre=m.onBeforeCompile;m.onBeforeCompile=s=>{pre(s);s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+NORM)};m.customProgramCacheKey=()=>'prime-tower-glass';
 const G=b.build(),M=new THREE.Mesh(g,m);M.castShadow=M.receiveShadow=true;G.add(M);return G}};
