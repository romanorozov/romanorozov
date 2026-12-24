// University of Zurich, main building: Karl Moser (Curjel & Moser), 1911-14. Two offset wings joined by the 65 m tower.
// The official volumes stay; this lays stone fronts, portals, the tower's tiers, its copper cap and lantern on the surveyed planes.
// All heights are above the ground at the anchor (40.68 m above the lake). W/S/E/N = the four facing directions, turned 18 degrees.
const PI=Math.PI,D=PI/180,T=.45,W=-72*D,S=18*D,E=108*D,N=-162*D;
const ST='#cfc4a8',RU='#b8ab8c',LT='#dcd3bb',SH='#a99c7e',WD='#5a4029',WF='#e4dfd0',GL='#2c3a42',DK='#2e3230',CU='#79a793',CD='#5f8d7b';
const NIGHT=`totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.8,.54)*uNight*(.09+.34*smoothstep(71.,75.,wp.y)*(1.-.55*smoothstep(75.,101.,wp.y)));`;
function materials(kit){const M=kit.MAT;if(M.uzhRust)return;const std=o=>new kit.THREE.MeshStandardMaterial({vertexColors:true,roughness:.93,...o});
 const blocks=(w,h,dark,vary)=>`if(abs(wn.y)<.4){vec2 t=normalize(vec2(-wn.z,wn.x)+1e-5),s=vec2(${w},${h}),q=vec2(dot(wp.xz,t),wp.y)/s;q.x+=.5*mod(floor(q.y),2.)+.23*h31(vec3(floor(q.y),3.,1.));vec2 f=fract(q),e=min(f,1.-f)*s;float px=max(fwidth(q.x)*s.x,fwidth(q.y)*s.y),fade=clamp(1.3-px*6.,0.,1.);diffuseColor.rgb*=1.-${vary}+${vary}*2.*h31(vec3(floor(q),2.));diffuseColor.rgb*=1.-${dark}*fade*(1.-smoothstep(.012,.035+px,min(e.x,e.y)));}`;
 const grime='diffuseColor.rgb*=.85+.2*n3(wp*vec3(.7,.28,.7))+.08*n3(wp*7.);';
 M.uzhRust=kit.patch(std(),{color:grime+blocks('1.35','.62','.34','.09'),emit:NIGHT});
 M.uzhStone=kit.patch(std(),{color:grime+blocks('1.15','.56','.13','.045'),emit:NIGHT});
 M.uzhCopper=kit.patch(std({roughness:.72,metalness:.12}),{color:`{vec2 t=normalize(vec2(-wn.z,wn.x)+1e-5);float q=dot(wp.xz,t)/.62,px=fwidth(q),f=abs(fract(q)-.5);diffuseColor.rgb*=.78+.34*n3(wp*vec3(1.1,.35,1.1))+.1*n3(wp*5.);diffuseColor.rgb*=1.-.3*clamp(1.2-px*3.,0.,1.)*smoothstep(.43,.49,f);}`,emit:NIGHT})}
const arch=(x,y,w,h,n=8)=>{const r=w/2,p=[[x-r,y]];for(let i=0;i<=n;i++){const a=PI-i/n*PI;p.push([x+Math.cos(a)*r,y+h-r+Math.sin(a)*r])}p.push([x+r,y]);return p};
const rect=(x,y,w,h)=>[[x-w/2,y],[x-w/2,y+h],[x+w/2,y+h],[x+w/2,y]];
const quad=(b,x0,y0,x1,y1,z,c,m='stone')=>b.face([[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],c,m);
const voussoirs=(b,x,y,w,h,z,t,d,c,n=8)=>{const o=arch(x,y,w+2*t,h+t,n),i=arch(x,y,w,h,n);o.splice(0,1);o.pop();i.splice(0,1);i.pop();b.slab([...o.reverse(),...i],z,d,c,'stone')};
/** one storey: a real wall with openings, glass set back 30 cm, pale sashes, sill and lintel */
function storey(b,L,n,{y0,y1,w,h,y,round,col=ST,mat='uzhStone',z=T,only,apron,lintel}){const st=L/n,X=i=>(i-(n-1)/2)*st,I=[];for(let i=0;i<n;i++)if(!only||only(X(i)))I.push(X(i));
 b.slab([[-L/2,y0],[L/2,y0],[L/2,y1],[-L/2,y1]],z,z,col,mat,I.map(x=>round?arch(x,y,w,h):rect(x,y,w,h)));
 for(const x of I){const k=z-.27,t=round?y+h-w/2:y+h*.68;quad(b,x-w/2-.02,y-.02,x+w/2+.02,y+h+.02,z-.33,GL,'glass');
  for(const e of w>2?[-w/2+.05,-w/6,w/6,w/2-.05]:[-w/2+.05,0,w/2-.05])quad(b,x+e-.05,y,x+e+.05,y+(round&&Math.abs(e)>w*.3?h-w/2:h-.02),k,WF);
  quad(b,x-w/2,t-.05,x+w/2,t+.05,k+.01,WF);quad(b,x-w/2,y,x+w/2,y+.12,k+.01,WF);if(!round)quad(b,x-w/2,y+h-.1,x+w/2,y+h,k+.01,WF);
  b.box(x,y-.22,z,w+.44,.2,.34,LT,'stone');
  if(round){voussoirs(b,x,y,w,h,z+.1,.3,.12,LT)}
  if(lintel)b.box(x,y+h,z,w+.44,.3,.2,LT,'stone');
  if(apron)b.box(x,y-.22-apron,z,w*.86,apron-.12,.1,LT,'stone').box(x,y-.22-apron*.72,z+.04,w*.34,apron*.42,.14,SH,'stone')}
 return X}
/** wall strips between the window axes, tying the storeys together: Moser's upright rhythm */
const lesenes=(b,L,n,y0,y1,w=.72,z=T)=>{for(let i=0;i<=n;i++){const e=i===0?w/2+.02:i===n?-w/2-.02:0,x=-L/2+i*L/n+e;b.box(x,y0,z+.02,w,y1-y0,.3,LT,'uzhStone').box(x,y1-.34,z+.06,w+.16,.34,.38,LT,'stone').box(x,y0,z+.05,w+.12,.3,.34,LT,'stone')}};
const cornice=(b,L,y,z=T,o=.5)=>{b.box(0,y-.62,z,L+.1,.34,.5,ST,'stone').box(0,y-.28,z+o*.25,L+o*.6,.14,.4+o*.6,LT,'stone').box(0,y-.14,z+o*.4,L+o,.14,.4+o,LT,'stone');const n=Math.round(L/.8);for(let i=0;i<n;i++)b.box((i+.5-n/2)*L/n,y-.44,z+.28,.3,.16,.26,LT,'stone')};
const parapet=(b,L,y,z,h=1,post=3.6)=>{b.box(0,y,z,L,.18,.34,LT,'stone').box(0,y+h-.16,z,L,.16,.4,LT,'stone');const n=Math.max(1,Math.round(L/post));for(let i=0;i<=n;i++)b.box((i/n-.5)*(L-.5),y,z,.5,h+.06,.46,LT,'stone');const m=Math.round(L/.36);for(let i=0;i<m;i++)b.cyl((i+.5-m/2)*L/m,y+.18,z,.1,.07,h-.34,ST,'stone',4,true)};
const lantern=(b,x,y,z)=>b.at(x,y,z,0,()=>b.box(0,0,.12,.14,.8,.1,DK,'stone').box(0,.62,.34,.07,.07,.5,DK,'stone').cyl(0,-.16,.56,.13,.22,.6,'#ffd79a','glow',6).cone(0,.44,.56,.3,.26,DK,'stone',6).cyl(0,-.24,.56,.08,.14,.08,DK,'stone',6));
/** the two wings; floors share their heights right round */
function college(b,L,n){storey(b,L,n,{y0:3.7,y1:8.7,w:1.75,h:2.9,y:4.9,lintel:1});b.box(0,8.6,T+.04,L+.16,.32,.42,LT,'stone');
 storey(b,L,n,{y0:8.7,y1:13.7,w:1.7,h:3.05,y:9.9});storey(b,L,n,{y0:13.7,y1:18.4,w:1.7,h:2.5,y:14.9,apron:1.35});lesenes(b,L,n,8.92,18.1);cornice(b,L,18.9)}
function bio(b,L,n,o={}){storey(b,L,n,{y0:.9,y1:5.5,w:1.65,h:2.75,y:2.1,lintel:1,...o});b.box(0,5.4,T+.04,L+.16,.3,.42,LT,'stone');
 storey(b,L,n,{y0:5.5,y1:9.9,w:1.6,h:2.75,y:6.5});storey(b,L,n,{y0:9.9,y1:13.8,w:1.6,h:2.1,y:10.9,apron:1.1});lesenes(b,L,n,5.7,13.45,.66);cornice(b,L,14.2)}
/** entrance on Künstlergasse: the survey shows a flat canopy 11 m wide and 4 m deep at the tower's foot; here it rests on columns */
function portalWest(b){const F=-3.3,w=10.7,z=.82,o=3.75;
 for(const x of[-3.35,0,3.35]){b.slab([[x-1.67,F],[x+1.67,F],[x+1.67,2.7],[x-1.67,2.7]],z+.3,.3,RU,'uzhRust',[arch(x,F,2.2,4.7,12)]);voussoirs(b,x,F,2.2,4.7,z+.42,.38,.18,LT,12);b.box(x,1.2,z+.44,.46,.75,.28,LT,'stone');
  quad(b,x-1.12,.1,x+1.12,1.42,z+.06,GL,'glass');b.box(x,0,z+.12,2.2,.18,.18,WD,'stone');for(let i=1;i<5;i++){const a=i*PI/5;b.tube([[x,.25,z+.1],[x+Math.cos(a)*1.08,.25+Math.sin(a)*1.08,z+.1]],.035,WD,'stone',4)}
  for(const s of[-1,1]){b.box(x+s*.555,F,z+.04,1.08,3.32,.1,WD,'stone');quad(b,x+s*.555-.34,F+1.25,x+s*.555+.34,F+3,z+.1,GL,'glass');b.box(x+s*.555,F+2.2,z+.11,.7,.05,.05,WD,'stone').box(x+s*.555,F+.25,z+.1,.72,.72,.05,'#6d5034','stone').box(x+s*.11,F+1.15,z+.15,.05,.6,.07,'#b08d45','stone')}}
 for(const x of[-4.85,-1.68,1.68,4.85]){b.at(x,F,o,0,()=>b.box(0,-.1,0,1,.5,1,LT,'stone').cyl(0,.4,0,.43,.37,4.9,LT,'stone',16).lathe(0,5.3,0,[[.37,0],[.43,.08],[.38,.17],[.52,.5]],LT,'stone',14).box(0,5.78,0,1.06,.24,1.06,LT,'stone'));b.box(x,F,z+.36,.8,6,.36,LT,'stone')}
 for(const x of[-1.68,1.68])lantern(b,x,-.6,z+.54);
 b.box(0,2.7,(z+o)/2+.2,w,.22,o-z+.4+.4,LT,'stone').box(0,2.92,(z+o)/2+.15,w-.1,.68,o-z+.7,ST,'stone').box(0,3.6,(z+o)/2+.3,w+.1,.16,o-z+1.1,LT,'stone');
 for(const x of[-3.3,0,3.3])b.box(x,2.6,2.4,.5,.1,.5,'#ffe0a8','glow');
 b.text('UNIVERSITÄT ZÜRICH',0,3.26,o+.52,{size:.4,color:'#4a412e',font:'Georgia,serif',weight:600});
 b.at(0,0,0,0,()=>parapet(b,w-.1,3.76,o+.3,.95,3.4));
 for(let i=0;i<4;i++)b.box(0,-5.5,(z+o)/2+.3+(3-i)*.17,w,1.6+.15*(i+1),o-z+1+(3-i)*.34,'#aba38f','stone')}
/** the round front on Rämistrasse with the doors to the park */
function rotunda(b){const r=9.75,L=2*(r+.4)*Math.tan(10*D);
 for(let k=-4;k<=4;k++)b.at(0,0,0,k*20*D,()=>b.at(0,0,r-.05,0,()=>{const door=Math.abs(k)<2;
  b.lean=1;b.box(0,0,.28,L,3.1,.62,RU,'uzhRust');
  if(door){b.slab([[-L/2,3.1],[L/2,3.1],[L/2,7.7],[-L/2,7.7]],T,T,RU,'uzhRust',[arch(0,3.1,2.1,3.7,10)]);voussoirs(b,0,3.1,2.1,3.7,T+.12,.36,.16,LT,10);quad(b,-1.1,5.5,1.1,6.85,.1,GL,'glass');b.box(0,5.4,.16,2.1,.16,.14,WD,'stone');
   for(const s of[-1,1]){b.box(s*.53,3.1,.1,1.03,2.32,.1,WD,'stone');quad(b,s*.53-.34,3.95,s*.53+.34,5.2,.17,GL,'glass');b.box(s*.1,3.95,.2,.04,.5,.06,'#b08d45','stone')}}
  else storey(b,L,1,{y0:3.1,y1:7.7,w:1.5,h:2.7,y:4,round:1,col:RU,mat:'uzhRust'});
  b.box(0,7.7,.3,L+.14,.22,.86,LT,'stone').box(0,7.92,.3,L+.1,.68,.66,ST,'stone').box(0,8.6,.34,L+.2,.2,1.02,LT,'stone');
  storey(b,L,1,{y0:8.8,y1:20.2,w:1.75,h:7.6,y:9.9,round:1});b.box(0,13.3,T-.2,1.75,1.1,.22,LT,'stone').box(0,13.55,T-.12,.62,.6,.2,SH,'stone');
  storey(b,L,1,{y0:19.2,y1:21.8,w:1.3,h:1.3,y:19.75,z:T+.02});
  b.box(0,18.45,.5,L+.3,.5,.95,ST,'stone').box(0,18.95,.6,L+.4,.24,1.3,LT,'stone');
  b.box(0,21.6,.42,L+.2,.3,.7,ST,'stone').box(0,21.9,.6,L+.4,.18,1.1,LT,'stone').box(0,22.08,.7,L+.5,.16,1.4,LT,'stone');b.lean=0;
  if(k<4)b.at(L/2,0,.5,10*D,()=>b.box(0,8.8,0,.86,.4,.8,LT,'stone').cyl(0,9.2,0,.36,.3,8.6,LT,'stone',12).lathe(0,17.75,0,[[.3,0],[.36,.08],[.32,.16],[.46,.45]],LT,'stone',10).box(0,18.2,0,.92,.25,.86,LT,'stone'));
  if(!k)b.text('UNIVERSITÄT',0,8.26,.66,{size:.34,color:'#4a412e',font:'Georgia,serif',weight:600});
  if(Math.abs(k)===1)b.at(k*L/2,0,0,0,()=>lantern(b,0,5.6,T))}));
 for(let i=0;i<3;i++)b.lathe(0,0,0,[[r+2.2-i*.36,1.5],[r+2.2-i*.36,2.8+i*.13],[r-.2,2.801+i*.13]],'#aba38f','stone',40)}
/** tower: x runs south, z looks west */
function tower(b){
 const side=(fn,hx,hz,cx,cz)=>{for(const[a,h,l]of[[0,hz,hx],[PI/2,hx,hz],[PI,hz,hx],[-PI/2,hx,hz]])b.at(cx,0,cz,a,()=>b.at(0,0,h,0,()=>{b.lean=1;fn(2*l,a);b.lean=0}))};
 // shaft: five tall strips of windows between broad corner piers
 side((L,a)=>{const low=a===0?-5.2:a===PI/2?-5.2:14,in_=L-5.2,n=5,M=L+2*T;
  if(low<0){b.slab([[-M/2,low],[M/2,low],[M/2,4.2],[-M/2,4.2]],T+.12,T+.12,RU,'uzhRust',[]);
   b.box(0,4.2,T/2+.1,M+.36,.34,T+.4,LT,'stone')}
  const y0=low<0?4.2:low;for(const s of[-1,1])b.box(s*(M/2-1.53),y0,T/2,3.06,29.6-y0,T,ST,'uzhStone');
  const fl=[];for(let i=0;i<5;i++)fl.push(5+i*4.75);for(const y of fl)if(y+4.75>y0)storey(b,in_,n,{y0:y===fl[0]?y0:y-.4,y1:y+4.35,w:1.7,h:y>23?3.4:2.9,y:y+.4,z:.24,only:null,apron:y>5.1&&y<23?1.2:0});
  for(let i=0;i<=n;i++)b.box((i/n-.5)*in_,y0,.26,.95,27.9-y0,.52,LT,'uzhStone').box((i/n-.5)*in_,27.5,.32,1.1,.4,.6,LT,'stone');
  b.box(0,28.3,T/2,in_+.3,1.4,T,ST,'uzhStone').box(0,29.6,T/2+.06,M+.12,.3,T+.14,LT,'stone').box(0,29.9,T/2,M,1.5,T,ST,'uzhStone');cornice(b,M,32.1,T,.8);
  parapet(b,M+.1,32.1,-.1,.95,4.3)},11.75,10.9,.55,.2);
 // second tier, two storeys
 side(L=>{const M=L+2*.35;storey(b,M,5,{y0:32,y1:36.9,w:1.75,h:2.9,y:33.5,z:.35});storey(b,M,5,{y0:36.9,y1:41.4,w:1.75,h:2.6,y:37.9,z:.35,apron:.8});lesenes(b,M,5,32.3,41,.95,.33);cornice(b,M,41.95,.35,.7)},10.45,9.95,.35,.25);
 // third tier with its row of small lights
 side(L=>{const M=L+2*.3;storey(b,M,5,{y0:41.9,y1:46.1,w:1.5,h:1.85,y:43.5,z:.3});lesenes(b,M,5,41.95,45.8,.8,.28);cornice(b,M,46.6,.3,.7)},8.5,8.2,.32,.3);
 for(const x of[-1,1])for(const z of[-1,1]){b.at(.32+x*9.6,42,.25+z*9.1,0,()=>b.box(0,0,0,.9,.7,.9,LT,'stone').lathe(0,.7,0,[[.22,0],[.2,.15],[.42,.55],[.36,.85],[.12,1.05],[.14,1.2],[.01,1.35]],LT,'stone',10));
  b.at(.55+x*11.75,33,.2+z*10.9,0,()=>b.box(0,0,0,.95,.4,.95,LT,'stone').sphere(0,.85,0,.48,LT,'stone',10))}
 cap(b);
 // lantern
 b.at(-.05,0,.12,()=>{b.lathe(0,0,0,[[3.35,53.2],[3.35,53.7],[3.05,53.85],[3.05,55],[3.3,55.1],[3.3,55.3],[2.3,55.35]],LT,'stone',16);
  b.ring(8,0,()=>{b.at(0,0,2.32,0,()=>{b.slab(rect(0,55.3,1.95,3.6),.08,.1,LT,'uzhStone');b.slab(arch(0,55.6,1.05,2.75),.13,.04,'#ffd28c','glow');quad(b,-.03,55.6,.03,58.3,.15,DK);quad(b,-.52,57.2,.52,57.26,.15,DK)});b.at(0,0,0,PI/8,()=>b.cyl(0,55.3,2.62,.17,.14,3.35,LT,'stone',8))},0);
  b.lathe(0,0,0,[[2.4,58.6],[2.75,58.7],[2.75,58.95],[3,59.05],[3,59.2],[2.5,59.25]],LT,'stone',16).lathe(0,0,0,[[2.8,59.2],[2.55,59.5],[2.35,60],[1.9,60.6],[1.1,61.05],[.45,61.3],[.22,61.8],[.1,62.3]],CU,'uzhCopper',24).sphere(0,62.5,0,.3,'#dcb254','gold',10).cyl(0,62.7,0,.05,.02,1.7,'#dcb254','gold',5)})}
/** the bell-curved copper cap, four sides meeting in raised hips */
function cap(b){const T3=b.T3,P=[[8.95,46.6],[8.6,46.85],[7.95,47.35],[7.4,48],[7.02,49],[6.62,50],[6.05,51],[5.25,52],[4.3,53],[3.2,53.9]].map(p=>new T3.Vector2(...p)),C=new T3.SplineCurve(P),n=16,p=C.getPoints(n),q=.97,g=(s,i,e)=>[p[i].x*e,p[i].y,p[i].x];
 b.at(.32,0,.28,()=>{for(let k=0;k<4;k++)b.at(0,0,0,k*PI/2,()=>{const v=[],m=[];const put=(i,e)=>{v.push(p[i].x*e,p[i].y,p[i].x*q);const a=p[Math.max(0,i-1)],c=p[Math.min(n,i+1)],l=Math.hypot(c.y-a.y,a.x-c.x);m.push(0,(a.x-c.x)/l,(c.y-a.y)/l)};
   for(let i=0;i<n;i++){put(i,-q);put(i,q);put(i+1,q);put(i,-q);put(i+1,q);put(i+1,-q)}
   const G=new T3.BufferGeometry();G.setAttribute('position',new T3.Float32BufferAttribute(v,3));G.setAttribute('normal',new T3.Float32BufferAttribute(m,3));b.geo(G,CU,'uzhCopper');
   b.tube(p.map(o=>[o.x*q,o.y+.03,o.x*q]),.17,CD,'uzhCopper',6);
   b.box(0,46.5,8.7,17.6,.22,.35,CD,'uzhCopper');
   for(const x of[-2.9,0,2.9]){b.at(x,48.35,6.75,0,()=>{b.slab(arch(0,0,1.25,1.5),.62,1.6,CD,'uzhCopper').slab(arch(0,.16,.8,1.15),.65,.04,GL,'glass')})}})})}
const stele=(b,x,y,z,ry,t)=>b.at(x,y,z,ry,()=>{b.box(0,-.4,0,1.5,2.4,.14,'#d9d8d2','stone');b.text(t,0,1.45,.085,{size:.115,color:'#1c2f7a',pad:.1})});
export default{id:'uzh',name:'Universität Zürich',x:836,z:-166,y:40.68,radius:1800,hide:[],clear:[{x:790,z:-184,r:4}],
 build(ctx,kit){materials(kit);const b=new kit.Builder();b.T3=kit.THREE;
  const geo=b.geo;b.geo=function(g,c,m,l){if(this.lean){g=g.index?g.toNonIndexed():g;const P=g.attributes.position.array,A=g.attributes.normal?.array;if(A){const p=[],q=[];for(let i=0;i<P.length;i+=9)if(A[i+2]>-.9)for(let e=0;e<9;e++){p.push(P[i+e]);q.push(A[i+e])}
   g=new kit.THREE.BufferGeometry();g.setAttribute('position',new kit.THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new kit.THREE.Float32BufferAttribute(q,3))}}return geo.call(this,g,c,m,l)};
  // put a piece on the surveyed plane facing a, from s0 to s1 along it, at distance d
  const F=(a,s0,s1,d,fn,lean=1)=>{const s=(s0+s1)/2,si=Math.sin(a),co=Math.cos(a);b.at(si*d+co*s,0,co*d-si*s,a,()=>{b.lean=lean;fn(s1-s0,s);b.lean=0})};
  // college wing
  F(W,-25.3,27.9,31.25,L=>college(b,L,15));
  F(W,-25.2,28.8,34.1,L=>{b.box(0,-5.2,.36,L,2,.72,SH,'uzhRust');storey(b,L,15,{y0:-3.3,y1:3.4,w:1.95,h:4.1,y:-2.3,round:1,col:RU,mat:'uzhRust'});b.box(0,3.4,.3,L+.2,.36,.95,LT,'stone')});
  F(W,-25.2,28.8,34.1,L=>parapet(b,L,3.76,.25,1),0);F(S,-34.5,-31.8,28.3,L=>parapet(b,L,3.76,.25,1),0);
  F(W,-32.75,-32.75,34.1,()=>portalWest(b),0);
  F(S,-31.7,22.2,28.3,L=>college(b,L,15));
  F(S,-34.8,22.4,28.3,(L,s)=>{b.box(0,-5.5,.36,L,2.3,.72,SH,'uzhRust');storey(b,L,16,{y0:-3.3,y1:3.4,w:1.6,h:2.4,y:-.6,col:RU,mat:'uzhRust',only:x=>x+s<-1});b.box(0,3.4,.3,L+.2,.36,.95,LT,'stone')});
  for(const[s0,s1]of[[-28.7,-3.7],[14.9,39.9]])F(E,s0,s1,21.8,L=>{b.box(0,-.5,.34,L,4,.68,RU,'uzhRust').box(0,3.4,.3,L+.1,.34,.9,LT,'stone');college(b,L,7)});
  F(N,-22.2,2,39.8,L=>{b.box(0,0,.34,L,3.5,.68,RU,'uzhRust').box(0,3.4,.3,L+.1,.34,.9,LT,'stone');college(b,L,7)});
  F(E,5.6,5.6,24,()=>rotunda(b),0);
  // institute wing
  F(W,-104.7,-37.2,55.1,(L,s)=>{b.box(0,-6.5,.36,L,3.7,.72,SH,'uzhRust');storey(b,L,19,{y0:-2.9,y1:.8,w:1.5,h:1.6,y:-1.4,col:RU,mat:'uzhRust',only:x=>x+s>-82});b.box(0,.7,.3,L+.16,.28,.86,LT,'stone');bio(b,L,19)});
  F(S,-55.4,-34.6,-38.6,L=>{b.box(0,-5.5,.36,L,2.7,.72,SH,'uzhRust');storey(b,L,6,{y0:-2.9,y1:.8,w:1.5,h:1.6,y:-1.4,col:RU,mat:'uzhRust'});b.box(0,.7,.3,L+.16,.28,.86,LT,'stone');bio(b,L,6)});
  for(const[s0,s1,n]of[[-3.2,20.6,7],[33,55.5,6]])F(N,s0,s1,105,L=>{b.box(0,-2,.34,L,3,.68,RU,'uzhRust');bio(b,L,n,{y0:.9,y1:5.5,y:s0<0?3.2:2.1,h:s0<0?1.7:2.75})});
  F(N,20.6,33,105.55,L=>{const w=5.6,h=3.9,q=(k,n=20)=>Array.from({length:n+1},(_,i)=>[-.3+Math.cos(i/n*PI)*(w+k),13.8+Math.sin(i/n*PI)*(h+k)]),ax=[[-3.8,7.6],[-.3,9.4],[3.2,7.6]];   // round gable in front of the surveyed barrel roof
   b.box(0,-1,.42,L,4.4,.84,RU,'uzhRust').box(0,3.4,.4,L+.1,.3,1.1,LT,'stone');
   b.slab([[-L/2,3.6],[L/2,3.6],[L/2,13.8],...q(0),[-L/2,13.8]],.7,.7,ST,'uzhStone',ax.map(([x,h])=>arch(x,4.9,2.1,h,10)));
   for(const[x,h]of ax){quad(b,x-1.1,4.85,x+1.1,4.95+h,.12,GL,'glass');voussoirs(b,x,4.9,2.1,h,.82,.32,.14,LT,10);b.box(x,4.66,.7,2.6,.22,.4,LT,'stone');quad(b,x-.05,4.9,x+.05,4.85+h,.2,WF);for(let y=6.6;y<4+h;y+=1.9)quad(b,x-1.05,y-.05,x+1.05,y+.05,.21,WF)}
   b.slab([...q(.35),...q(-.15).reverse()],1.1,1.3,LT,'stone');for(const s of[-1,1])b.box(s*(L/2-.35),3.7,.75,.7,10.1,.3,LT,'uzhStone').box(-.3+s*5.75,13.55,.75,1,.4,.9,LT,'stone')});
  F(E,87,105.4,2.8,L=>{b.box(0,0,.34,L,1.2,.68,RU,'uzhRust');bio(b,L,5,{y:3.2,h:1.7})});
  F(E,43.4,86.6,2.4,L=>{b.box(0,1,.3,L,2.2,.6,RU,'uzhRust');storey(b,L,11,{y0:3.2,y1:6.5,w:2.5,h:2.2,y:3.7,z:.4,lintel:1});b.box(0,6.45,.35,L+.2,.4,.9,LT,'stone')});
  b.at(-34,0,-29,W,()=>tower(b));
  // signs at both approaches
  stele(b,-45.8,-4,-11.4,W,'Universität Zürich\nHauptgebäude\nKünstlergasse 16');stele(b,37.2,2.3,-14.6,E,'Universität Zürich\nHauptgebäude\nRämistrasse 71');
  return b}};
