// Oerlikon's skyline: Andreasturm (Gigon/Guyer, copper and gold strips laminated into flush glass), Franklinturm (piers and lintels),
// the raw concrete hotel tower of 1972, the brick head office of the Maschinenfabrik Oerlikon (moved 60 m in May 2012) and a stair to the station underpass.
// Outlines and heights are the official ones, in world metres; everything is built inside one shifted frame.
const X=666,Z=-4449;
const edges=P=>{let a=0;P.forEach((p,i)=>{const q=P[(i+1)%P.length];a+=p[0]*q[1]-q[0]*p[1]});const s=a>0?1:-1;
 return P.map((p,i)=>{const q=P[(i+1)%P.length],dx=q[0]-p[0],dz=q[1]-p[1],l=Math.hypot(dx,dz),nx=s*dz/l,nz=-s*dx/l;return{p,q,l,nx,nz,x:(p[0]+q[0])/2,z:(p[1]+q[1])/2,ry:Math.atan2(nx,nz)}})};
const grow=(P,k)=>{const E=edges(P),n=P.length;return P.map((p,i)=>{const a=E[(i+n-1)%n],b=E[i],c=1+a.nx*b.nx+a.nz*b.nz;return[p[0]+(a.nx+b.nx)*k/c,p[1]+(a.nz+b.nz)*k/c]})};
// --- outlines [x,z]
const A_BASE=[[654.9,-4426.6],[688.2,-4436.6],[681.5,-4478.7],[672.6,-4482],[662.4,-4470.5],[638.9,-4436.1],[647.8,-4424.5]];
const A_MID=[[647.8,-4424.5],[679.4,-4436],[680.8,-4463.9],[662.5,-4470.6],[638.9,-4436.1]],A_HEAD=[[647.8,-4424.5],[679.4,-4436],[680.8,-4463.9],[662.5,-4470.6],[637.2,-4433.6]];
const F_FOOT=[[290.7,-4191.3],[310.7,-4208.8],[330.2,-4223.7],[341.6,-4231.4],[349.1,-4216.4],[325.7,-4204],[315.5,-4198.6],[294,-4187.3]],F_WING=[[294,-4187.3],[325.7,-4204],[328.4,-4198.9],[300.3,-4179.7]];
const F_SHOULDER=[[287.3,-4195.5],[308.2,-4212.6],[315.5,-4198.6],[294,-4187.3]],F_TOWER=[[308.2,-4212.6],[321,-4223.1],[339.8,-4235],[349.1,-4216.4],[315.5,-4198.6]];
const H_SHAFT=[[406.8,-4218.4],[424.1,-4227],[439.7,-4195],[422.2,-4186.5]],H_POD=[[383.4,-4200.8],[399.6,-4167.6],[459.1,-4196.7],[445.4,-4224.7],[429.1,-4216.7],[404.1,-4211.1]],H_POD2=[[384.8,-4201.6],[400.2,-4169.9],[419.4,-4179.2],[405.8,-4207.8]];
const M_BODY=[[119.4,-4155.4],[156.5,-4177.7],[183.9,-4193.2],[190,-4194.3],[192.5,-4189.9],[185.5,-4185],[183.4,-4180.4],[157.5,-4165.2],[128.3,-4148],[124.7,-4146.8]],M_HIGH=[[174.2,-4188],[183.9,-4193.4],[188.3,-4184],[178.8,-4177.7]];
// --- the stair to the underpass: local +z leads under the tracks
const UX=403,UZ=-4387,UR=.513,US=Math.sin(UR),UC=Math.cos(UR),W=(x,z)=>[UX+x*UC+z*US,UZ-x*US+z*UC];let UY=null;
const wall=(a,b,c,d)=>[...W(a,b),...W(c,d),.15];
const solid=[wall(-2.5,-8,-2.5,1),wall(2.5,-8,2.5,1),wall(-2.5,1,2.5,1),wall(-2.5,-8,2.5,-8),wall(8.9,-12.4,8.9,1)];

function build(ctx,kit){const{THREE}=kit,G=ctx.world.terrain(X,Z),b=new kit.Builder(),out=new THREE.Group();
 const skin=()=>({p:[],n:[],u:[]}),quad=(S,e,y0,y1,yb)=>{const[p,q]=[e.p,e.q],r=(q[0]-p[0])*e.nz-(q[1]-p[1])*e.nx>0?[p,q]:[q,p];const c=[[r[0],y0,0],[r[1],y0,e.l],[r[1],y1,e.l],[r[0],y0,0],[r[1],y1,e.l],[r[0],y1,0]];for(const[v,y,u]of c){S.p.push(v[0]-X,y-G,v[1]-Z);S.n.push(e.nx,0,e.nz);S.u.push(u,y-yb)}};
 const add=(S,m,sh=true)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(S.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(S.n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(S.u,2));const o=new THREE.Mesh(g,m);o.castShadow=sh;o.receiveShadow=true;out.add(o)};
 const uvm=(o,s)=>kit.patch(new THREE.MeshStandardMaterial(o),{vhead:'varying vec2 fu;\n',vert:'fu=uv;',...s,head:'varying vec2 fu;\n'+(s.head||'')+'\n'});
 const W0=(P,fn)=>{for(const e of edges(P))b.at(e.x,0,e.z,e.ry,()=>fn(e.l,e))};
 b.at(-X,-G,-Z,0,()=>{
  // ============ Andreasturm
  const FH=3.565,Y1=38,S=skin(),M2=Y1+8*FH,TOP=Y1+20*FH;
  for(const e of edges(A_BASE))quad(S,e,Y1-4*FH,Y1,Y1-4*FH);
  for(const e of edges(A_MID))quad(S,e,Y1,M2,Y1);
  for(const e of edges(A_HEAD))quad(S,e,M2,TOP+.9,Y1);
  add(S,uvm({roughness:.19,metalness:.5},{head:`vec4 aFac(vec2 f){vec2 aa=fwidth(f);float fy=f.y/3.565,y=fract(fy),w=aa.y/3.565;float band=smoothstep(-w,w,y-.0)*(1.-smoothstep(.33-w,.33+w,y))+smoothstep(.94-w,.94+w,y);band=mix(band,.4,smoothstep(.4,1.2,w));
   float px=f.x/1.42,j=abs(fract(px)-.5),jt=smoothstep(.478-aa.x*.5,.49,j)*(1.-smoothstep(.1,.5,aa.x));float ix=smoothstep(.36,.42,abs(fract(px*2.)-.5))*(1.-smoothstep(.12,.6,aa.x));return vec4(clamp(band,0.,1.),jt,ix,0.);}`,
   color:`vec4 af=aFac(fu);{vec3 vd=normalize(cameraPosition-wp);float an=abs(dot(vd,wn));vec2 c=vec2(floor(fu.x/1.42),floor(fu.y/3.565+.06));float r=h31(vec3(c,floor(wn.x*9.)));
    vec3 cop=vec3(.62,.27,.14),gol=vec3(.86,.6,.25);float g=clamp(.5+.5*sin(wn.x*2.6+wn.z*1.3+an*3.4)+(r-.5)*.3,0.,1.);float line=.86+.14*sin(fu.y*42.)*(1.-smoothstep(.02,.07,fwidth(fu.y)));
    vec3 bn=mix(cop,gol,g)*line;vec3 gl=mix(vec3(.16,.2,.23),vec3(.3,.25,.2),.35*r)*mix(1.,.55,af.z);diffuseColor.rgb=mix(gl,bn,af.x);diffuseColor.rgb*=1.-.45*af.y;}`,
   emit:`{vec2 c=vec2(floor(fu.x/4.26),floor(fu.y/3.565+.06));float on=step(.52,h31(vec3(c,3.+floor(wn.z*7.))));float fl=step(.25,h31(vec3(c.y,7.,1.)));totalEmissiveRadiance+=uNight*(1.-af.x)*(1.-.75*af.z)*(1.-af.y)*mix(vec3(.05,.055,.07),vec3(1.,.8,.52)*(.55+.4*h31(vec3(c,9.))),on*fl);totalEmissiveRadiance+=uNight*af.x*vec3(.05,.028,.012);}`}));
  b.prism(grow(A_BASE,-.05),22.8,Y1-22.8-4*FH+.02,'#8d8478','stone').prism(grow(A_BASE,-.15),Y1-.25,.35,'#6f675c','matte').prism(grow(A_HEAD,-.35),TOP-.3,.5,'#77716a','matte');
  b.prism(grow(A_HEAD,.02),M2-.22,.2,'#8b5a35','metal').prism(grow(A_MID,-9),TOP,2.4,'#6b6660','metal');                         // underside of the overhang, plant on the roof
  b.prism(grow(A_BASE,.12),Y1-.12,.2,'#a06a3c','metal');
  W0(A_BASE,(l,e)=>{const g=Math.max(23.5,ctx.world.terrain(e.x+e.nx*2,e.z+e.nz*2));if(l<9||g>34)return;                       // street level: tall glass between bronze posts, doors, a canopy
   const n=Math.round(l/4.2);b.box(0,g-1,.12,l-.4,5.2,.2,'#26313a','glass').box(0,g+4.1,.25,l+.1,.7,.5,'#a06a3c','metal');for(let i=0;i<=n;i++)b.box(-l/2+.2+i*(l-.4)/n,g-1,.3,.28,5.2,.36,'#7d5231','metal');
   if(e.nz>.8){b.box(0,g+3.1,1.7,8.4,.22,3,'#7d5231','metal').box(0,g+3.02,1.7,7.8,.07,2.5,'#ffe2b0','glow');for(const x of[-1.05,1.05])b.box(x,g,.3,1.9,2.6,.1,'#3c4a52','glass').box(x*.12,g+.9,.4,.05,.9,.06,'#d8c7a2','metal');b.text('Andreasturm',0,g+4.44,.52,{size:.55,color:'#fff4dd',glow:.8})}});
  // ============ Franklinturm: storeys tied in pairs by piers and lintels
  const FC='#c9c3b6',FD='#aaa497',grid=(P,y0,y1,fh,bay,o={})=>{const n=Math.round((y1-y0)/fh),h=(y1-y0)/n;b.prism(grow(P,-.42),y0-(o.down||0),y1-y0-.4+(o.down||0),'#2f3b43','glass');b.prism(grow(P,-.3),y1-.5,.5,'#8b877d','stone');
   W0(P,(l,e)=>{const k=Math.max(1,Math.round(l/bay));for(let i=0;i<=k;i++){const x=-l/2+i*l/k,end=i===0||i===k;b.box(x+(i===0?.3:i===k?-.3:0),y0-(o.down||0),-.22,end?.6:.5,y1-y0+(o.down||0),.46,FC,'stone');if(!end||1)if(i<k)b.box(x+l/k/2,y0,-.33,.09,y1-y0-.5,.14,'#3a3a37','metal')}
    for(let j=0;j<=n;j++){const big=(n-j)%2===0;b.box(0,y0+j*h-(big?.72:.4),big?-.12:-.27,l+(big?.1:0),big?.78:.42,big?.42:.3,big?FC:FD,'stone');}
    if(o.sill)for(let j=0;j<n;j++)b.box(0,y0+j*h+.1,-.38,l-.6,.55,.1,'#56544d','metal')})};
  grid(F_FOOT,36.2,45,4.4,5.2,{down:3.8});grid(F_WING,37,55.4,3.68,2.9,{down:4});grid(F_SHOULDER,45,75.4,3.8,2.75,{sill:1});grid(F_TOWER,45,113.5,3.8,2.75,{sill:1});
  b.prism(grow(F_TOWER,-6),113.2,2.2,'#7f7c74','metal');
  b.prism(grow([[321,-4223.1],[339.8,-4235],[341.6,-4231.4],[330.2,-4223.7]],-.1),44.3,.45,FC,'stone');
  W0(F_FOOT,(l,e)=>{if(e.nz<-.5&&l>12&&l<25)b.text('Franklinturm',0,40.2,.16,{size:.5,color:'#2f3130'})});
  // ============ the hotel tower of 1972 (no name): raw concrete bands, ribbons of windows
  const HC='#b5b0a3',HD='#9c978a',HB=47,HN=21,HH=(108.4-HB)/HN;
  b.prism(grow(H_SHAFT,-.5),33,75,'#2e3a42','glass').prism(grow(H_SHAFT,-.1),107.6,.8,HD,'stone');
  W0(H_SHAFT,(l,e)=>{const n=Math.round((l-1.6)/3.55),d=(l-1.6)/n;for(let j=0;j<=HN;j++)b.box(0,HB+j*HH-.75,-.2,l,j===HN?1.35:1.3,.5,HC,'stone');
   for(let i=0;i<=n;i++){const x=-l/2+.8+i*d;b.box(x,33,-.3,i%n?.42:1.6,75,.5,i%n?HD:HC,'stone');if(i<n)for(const f of[.33,.67])b.box(x+d*f,HB,-.42,.07,61,.1,'#d8d5cb','metal')}
   for(let i=0;i<n;i++)for(let j=0;j<HN;j++)if((i*7+j*13+((e.x|0)&3))%7<2)b.box(-l/2+.8+(i+.5)*d,HB+j*HH+.58,-.47,d-.5,(i+j)%3?1.55:.8,.04,(i+j)%2?'#a9a496':'#8f8a7e')});
  b.prism([[410.6,-4216.9],[422.6,-4222.8],[435.7,-4196.1],[423.6,-4190.2]],108.2,3.2,HD,'stone').prism([[411.4,-4216.4],[420.3,-4216.6],[429.2,-4198.4],[425.2,-4196.5]].map((p,i)=>i?p:[416.9,-4214.9]),111.2,4.9,HC,'stone').cyl(420.5,115.9,-4209,.12,.05,7,'#c8c8c4','metal',6);
  const pod=(P,y0,y1,n,dn=0)=>{b.prism(grow(P,-.6),y0-dn,y1-y0+dn-.3,'#2e3a42','glass').prism(grow(P,-.15),y1-.5,.45,'#8a867b','stone');const h=(y1-y0)/n;W0(P,l=>{for(let j=1;j<=n;j++)b.box(0,y0+j*h-1.25,-.1,l+.1,1.25,.7,HC,'stone');const k=Math.max(1,Math.round(l/5));for(let i=0;i<=k;i++)b.box(-l/2+.3+i*(l-.6)/k,y0-dn,-.3,.55,y1-y0+dn,.6,HD,'stone');const m=k*3;for(let i=0;i<m;i++)b.box(-l/2+.3+(i+.5)*(l-.6)/m,y0,-.55,.07,y1-y0,.1,'#4a4842','metal')})};
  pod(H_POD,35.6,44.3,2,3);pod(H_POD2,44.3,47,1);
  // ============ head office of the Maschinenfabrik Oerlikon
  const BR='#a4573d',ST='#d9cfb8',BS=skin(),brick=(P,y0,y1,rows,o={})=>{for(const e of edges(P))quad(BS,e,y0,y1,y0);b.prism(grow(P,-.04),y0,y1-y0-.05,'#8a4c38','matte').prism(grow(P,.32),y1-.5,.28,ST,'stone').prism(grow(P,.5),y1-.22,.24,'#c9bea6','stone').prism(grow(P,-.2),y1,.35,'#5d5a55','metal');
   W0(P,(l,e)=>{const n=Math.floor((l-.8)/3.05);if(!o.top){b.box(0,34,.08,l+.16,2.75,.2,'#b9b09c','stone').box(0,40.55,.06,l+.1,.22,.16,ST,'stone')}
    for(const s of[-1,1])b.box(s*(l/2-.28),36.7,.05,.56,y1-37.2,.14,'#7d4a3a','matte');
    for(let i=0;i<n;i++)for(const y of rows){const x=(i-(n-1)/2)*(l-1)/n;if(!o.top&&y<40&&e.nz<-.7&&l>30&&i===(n>>1)){b.box(x,36,.12,2.1,3.7,.3,ST,'stone').box(x,36,.24,1.5,3,.12,'#4b3325','wood').box(x,39.05,.24,1.5,.5,.1,'#33434d','glass').box(x,35.85,.8,2.6,.2,1.3,ST,'stone').box(x,39.75,.6,2.9,.16,1.2,ST,'stone');continue}
     b.window(x,y,.01,1.35,2.25,{frame:'#efe9dc',sill:ST}).box(x,y+2.3,.06,1.8,.34,.16,ST,'stone').box(x,y+2.3,.1,.34,.44,.18,ST,'stone')}})};
  brick(M_BODY,31.5,48.9,[37.1,41.3,45.2]);brick(M_HIGH,48.5,52.9,[49.5],{top:1});
  for(const[x,z]of[[138,-4161],[152,-4169.5],[166,-4177.5]])b.box(x,49,z,.9,1.9,.9,'#96492f','brick').box(x,50.9,z,1.1,.15,1.1,ST,'stone');
  add(BS,uvm({roughness:.9},{color:`{vec2 q=fu*vec2(4.,13.);q.x+=step(1.,mod(q.y,2.))*.5;vec2 f=abs(fract(q)-.5),aa=fwidth(fu*vec2(4.,13.));float r=h31(vec3(floor(q),1.)),k=1.-smoothstep(.15,.6,max(aa.x,aa.y));vec3 c=mix(vec3(.3,.105,.06),vec3(.43,.17,.1),mix(.5,r,k));c*=.88+.2*n3(wp*.7);diffuseColor.rgb=mix(c,vec3(.45,.38,.31),mix(.16,max(smoothstep(.45,.48,f.x),smoothstep(.41,.45,f.y))*.75,k));}`}));
  // ============ station: name stele and clock by the old station building
  const sy=ctx.world.terrain(424,-4257);b.at(424,sy,-4256.9,.4,()=>{b.box(0,-.3,0,1.5,3.3,.22,'#1f3f94','paint').text('Zürich\nOerlikon',0,2.1,.125,{size:.24,color:'#fff',glow:.5}).text('Zürich\nOerlikon',0,2.1,-.125,{size:.24,color:'#fff'});
   b.cyl(2.4,-.3,0,.08,.07,3.7,'#4a5055','metal',10).cyl(2.4,3.3,0,.05,.05,.3,'#4a5055','metal',8);b.at(2.4,4.1,0,0,()=>{b.at(0,0,-.09,0,()=>b.cyl(0,0,0,.56,.56,.18,'#3a3f43','metal',28),1,Math.PI/2);b.clock(0,0,.105,.5,{face:'#f7f7f2',mark:'#16181a',hand:'#16181a',roman:false});b.at(0,0,-.105,Math.PI,()=>b.clock(0,0,0,.5,{face:'#f7f7f2',mark:'#16181a',hand:'#16181a',roman:false}))})});
  // ============ stair to the underpass
  UY=35.72;const T=skin(),D=3.3,by=UY-D,tq=(ax,az,bx,bz,y0,y1,nx,nz)=>{const p=W(ax,az),q=W(bx,bz),N=[nx*UC+nz*US,-nx*US+nz*UC];quad(T,{p,q,l:Math.hypot(q[0]-p[0],q[1]-p[1]),nx:N[0],nz:N[1]},y0,y1,by)};
  tq(-2.3,-8,-2.3,6.5,by-.1,UY,1,0);tq(2.3,1,2.3,3,by-.1,UY,-1,0);tq(2.3,-8,2.3,1,by-.1,UY,-1,0);tq(2.3,5.5,2.3,6.5,by-.1,UY,-1,0);tq(-2.3,6.5,2.3,6.5,by-.1,UY,0,-1);tq(-2.3,.98,2.3,.98,by+2.62,UY-.02,0,-1);
  add(T,uvm({roughness:.16,metalness:.05,side:THREE.DoubleSide},{color:`{vec2 q=fu/vec2(.2,.2),c=floor(q),f=abs(fract(q)-.5);float r=h31(vec3(c,2.)),a=fwidth(q.x)+fwidth(q.y);vec3 t=mix(vec3(.02,.09,.36),vec3(.05,.27,.66),r);t=mix(t,vec3(.2,.55,.8),step(.93,h31(vec3(c,5.))));diffuseColor.rgb=mix(t,vec3(.55,.62,.7),smoothstep(.455,.475,max(f.x,f.y))*(1.-smoothstep(.2,.8,a)));}`,emit:'totalEmissiveRadiance+=diffuseColor.rgb*smoothstep(3.2,.6,fu.y)*(.3+.3*uNight);'}),false);
  b.at(UX,UY,UZ,UR,()=>{const P='#aaa59a';b.box(-5.75,-1.8,-.5,6.5,1.8,24,P,'stone').box(5.75,-1.8,-.5,6.5,1.8,24,P,'stone').box(0,-1.8,-10.25,5,1.8,4.5,P,'stone').face([[-9,0,-12.5],[9,0,-12.5],[9,-.95,-18],[-9,-.95,-18]],P,'stone').face([[9,0,-12.5],[9,-3,-12.5],[9,-3,-18],[9,-.95,-18]],P,'stone').face([[-9,-3,-12.5],[-9,0,-12.5],[-9,-.95,-18],[-9,-3,-18]],P,'stone').railing([[8.9,0,-12.4],[8.9,0,1]],1,'#5a6165').box(0,-.35,6.25,5,.35,10.5,P,'stone');
   for(let i=0;i<20;i++){b.box(0,-D-.3,-8+.45*i+.225,4.6,D+.3-(i+1)*.165,.45,'#b4afa3','stone');b.box(0,-(i+1)*.165,-8+.45*i+.4,4.5,.006,.05,'#f2efe6')}
   b.box(0,-D-.2,3.75,4.6,.2,5.5,'#8f8c85','stone');
   for(let i=0;i<5;i++){const z=1+i*1.1;b.face([[-2.3,-.68+(i%2)*.22,z],[2.3,-.68+(i%2)*.22,z],[2.3,-.68+((i+1)%2)*.22,z+1.1],[-2.3,-.68+((i+1)%2)*.22,z+1.1]],'#b9b5aa','light')}                          // folded concrete ceiling
   b.box(2.36,-D,4.25,.1,2.7,2.5,'#e9f3ff','light');for(let i=0;i<=3;i++)b.box(2.29,-D,3+i*.833,.05,2.7,.05,'#7d93aa','metal');                                                              // light wall along one side
   for(const x of[-2.95,2.95])for(const z of[-5.5,1.6])b.cyl(x,0,z,.09,.09,3.5,'#2f3437','metal',10);b.box(0,3.5,-2.2,7.6,.32,11,'#3b4043','metal').box(0,3.47,-2.2,7,.05,10.4,'#c9c6bd','matte');for(const z of[-5.5,-2,1.5])b.box(0,3.43,z,4.6,.05,.14,'#fff1d6','glow');
   for(const s of[-1,1]){b.tube([[s*2.2,.95,-8],[s*2.2,-D+.95,.9]],.028,'#c9cdd0','metal',8);b.box(s*2.5,0,-3.5,.22,.16,9.2,'#c4beb1','stone').box(s*2.5,.16,-3.5,.03,.95,9,'#a9c4cf','pane').box(s*2.5,1.1,-3.5,.07,.05,9.1,'#8d959a','metal')}
   b.box(0,0,1.15,5.2,.16,.25,'#c4beb1','stone').box(0,.16,1.15,5,.95,.03,'#a9c4cf','pane').box(0,1.1,1.15,5.1,.05,.07,'#8d959a','metal');
   b.at(0,-.33,.93,Math.PI,()=>b.box(0,-.2,.02,3.3,.44,.05,'#1f3f94','paint').text('Bahnhof Oerlikon   Gleise 1–8',0,.02,.055,{size:.17,color:'#fff',glow:.9}))});
 });
 const o=b.build();o.add(out);return o}
export default{id:'andreasturm',name:'Andreasturm',x:X,z:Z,radius:2000,hide:['098EBA2D','D6AE0BA3','D94503A7','3430A3CB','D9BCBAA2'].map(id=>({id})),clear:[{x:UX,z:UZ,r:10},{x:425,z:-4257,r:2.2}],solid,floorR:420,
 floor(x,z){if(UY===null)return;const dx=x-UX,dz=z-UZ;if(dx*dx+dz*dz>410)return;const lx=dx*UC-dz*US,lz=dx*US+dz*UC;if(lx>-9&&lx<9&&lz>-18&&lz<11.5)return lz>-12.5?UY:UY+(lz+12.5)*.173},
 build,update(dt,ctx,o){if((o.userData.t=(o.userData.t||0)+dt)>1){o.userData.t=0;o.userData.tick?.()}}};
