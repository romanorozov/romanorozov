// Cars and taxis. Every body is one smooth surface: a rounded plan outline (superellipse) swept over a height profile, with the
// wheel arches cut out, and a second shell of the same kind for the cabin whose cells are glass, pillar or roof.
// Lengths in metres; in the specs z runs from the nose (0) to the tail (L). Front looks towards -z. First part = tintable paint.
// `car_off` / `taxi_off`: the same cars with their lights out, for parked ones.
const DARK='#15181a',TRIM='#1d2022',INNER='#2b2d30',SEAT='#3a3d42',STEEL='#b9bfc4',LAMP='#b4c2cb',RED='#b3131b',AMBER='#e88a1c';
// top: height of bonnet, belt and boot line along the car; ws: windscreen base/top; rw: rear window top/base; roof: height along the car
// side: pillars as [z at the belt, z at the roof, what follows: g glass, b black, p paint]
const S=[
 {k:'small hatchback',L:3.62,W:1.65,wb:2.3,fo:.74,R:.285,gc:.17,top:[[0,.68],[.35,.83],[.85,.95],[2,.965],[3.62,1]],ws:[.72,1.47],rw:[3.28,3.56],roof:[[1.4,1.44],[2.1,1.5],[3.3,1.45]],side:[[1.95,2.0,'b'],[2.05,2.1,'g'],[3.02,2.92,'p']],doors:[.98,2.0,2.8],face:'round',tail:'tall',num:'981 304'},
 {k:'city car',L:3.55,W:1.64,wb:2.42,fo:.62,R:.29,gc:.17,top:[[0,.74],[.3,.88],[.7,.99],[2,1.0],[3.55,1.02]],ws:[.55,1.3],rw:[3.32,3.51],roof:[[1.2,1.5],[2,1.55],[3.3,1.52]],side:[[1.78,1.84,'b'],[1.89,1.95,'g'],[2.98,2.95,'p']],doors:[.86,1.84,2.82],face:'oval',tail:'tall',num:'976 518'},
 {k:'hatchback',L:4.26,W:1.79,wb:2.63,fo:.86,R:.317,gc:.16,top:[[0,.68],[.4,.81],[1.1,.95],[2.5,.965],[4.26,1.0]],ws:[.98,1.83],rw:[3.86,4.2],roof:[[1.75,1.4],[2.45,1.465],[3.9,1.41]],side:[[2.32,2.37,'b'],[2.42,2.47,'g'],[3.4,3.3,'p']],doors:[1.24,2.37,3.28],face:'slim',tail:'wide',num:'988 142'},
 {k:'estate',L:4.67,W:1.82,wb:2.69,fo:.9,R:.325,gc:.15,top:[[0,.68],[.4,.81],[1.15,.95],[2.5,.965],[4.67,1.0]],ws:[1.02,1.9],rw:[4.28,4.6],roof:[[1.8,1.41],[2.5,1.465],[4.3,1.43]],side:[[2.38,2.43,'b'],[2.48,2.53,'g'],[3.42,3.4,'b'],[3.48,3.46,'g'],[4.14,3.98,'p']],doors:[1.28,2.43,3.36],face:'slim',tail:'wide',rails:1,num:'969 077'},
 {k:'large estate',L:4.93,W:1.88,wb:2.93,fo:.88,R:.34,gc:.16,top:[[0,.72],[.4,.84],[1.25,.97],[2.7,.985],[4.93,1.02]],ws:[1.16,2.05],rw:[4.44,4.84],roof:[[1.95,1.42],[2.7,1.475],[4.5,1.42]],side:[[2.52,2.57,'b'],[2.63,2.68,'g'],[3.62,3.58,'b'],[3.68,3.64,'g'],[4.4,4.15,'p']],doors:[1.4,2.57,3.56],face:'grand',tail:'tall',rails:1,num:'992 660'},
 {k:'saloon',L:4.72,W:1.83,wb:2.85,fo:.8,R:.33,gc:.14,top:[[0,.67],[.4,.8],[1.25,.93],[2.6,.955],[3.9,1.0],[4.72,.99]],ws:[1.16,2.02],rw:[3.42,4.2],roof:[[1.95,1.37],[2.6,1.435],[3.45,1.38]],side:[[2.5,2.54,'b'],[2.6,2.64,'g'],[3.62,3.32,'p']],doors:[1.38,2.55,3.46],face:'grand',tail:'wide',num:'984 725'},
 {k:'compact SUV',L:4.4,W:1.84,wb:2.66,fo:.88,R:.35,gc:.2,top:[[0,.8],[.4,.95],[1.1,1.07],[2.5,1.08],[4.4,1.12]],ws:[1.0,1.8],rw:[3.98,4.33],roof:[[1.7,1.57],[2.4,1.63],[4,1.58]],side:[[2.34,2.38,'b'],[2.44,2.48,'g'],[3.46,3.38,'p']],doors:[1.24,2.39,3.34],face:'slim',tail:'wide',rails:1,clad:1,num:'973 981'},
 {k:'large SUV',L:4.92,W:1.97,wb:2.97,fo:.87,R:.38,gc:.22,top:[[0,.88],[.35,1.02],[1.15,1.14],[2.7,1.15],[4.92,1.18]],ws:[1.06,1.86],rw:[4.52,4.84],roof:[[1.75,1.69],[2.6,1.75],[4.5,1.7]],side:[[2.52,2.56,'b'],[2.63,2.67,'g'],[3.62,3.6,'b'],[3.69,3.67,'g'],[4.42,4.3,'p']],doors:[1.34,2.57,3.56],face:'grand',tail:'tall',rails:1,clad:1,num:'995 213'},
 {k:'electric saloon',L:4.72,W:1.85,wb:2.88,fo:.84,R:.335,gc:.14,top:[[0,.62],[.4,.76],[1.1,.91],[2.6,.95],[4,1.0],[4.72,1.02]],ws:[.98,2.0],rw:[3.4,4.35],roof:[[1.9,1.37],[2.5,1.44],[3.45,1.36]],side:[[2.42,2.46,'b'],[2.52,2.56,'g'],[3.7,3.28,'p']],doors:[1.3,2.47,3.5],face:'none',tail:'slim',num:'990 836'},
 {k:'small convertible',L:3.83,W:1.72,wb:2.49,fo:.76,R:.305,gc:.14,top:[[0,.68],[.4,.82],[1.1,.92],[2.3,.935],[3.2,.96],[3.83,.94]],ws:[1.05,1.66],rw:[2.62,3.1],roof:[[1.6,1.32],[2.05,1.39],[2.7,1.33]],side:[[2.42,2.36,'p']],doors:[1.22,2.42],face:'round',tail:'round',soft:'#20242b',num:'967 459'}];
const TAXI=[{base:5,paint:'#ffffff',num:'979 260'},{base:4,paint:'#0d0f12',num:'986 031'}];
const PLATES=[...S.map(s=>s.num),...TAXI.map(t=>t.num)];
// height profile of the body: share of the height, half width, nose and tail set-back
const PR=[[0,.925,.13,.14],[.13,.968,.03,.03],[.32,.996,0,0],[.64,.981,.03,.03],[.79,1,.058,.046],[.93,.957,.122,.07],[1,.905,.21,.12]];
const lin=(P,x,k=1)=>{let i=1;while(i<P.length-1&&x>P[i][0])i++;const a=P[i-1],b=P[i];return a[k]+(b[k]-a[k])*Math.min(1,Math.max(0,(x-a[0])/(b[0]-a[0])))};
const smo=(P,x)=>(lin(P,x-.12)+2*lin(P,x)+lin(P,x+.12))/4,mix=(a,b,t)=>a+(b-a)*t;

let mats;
function materials(kit){if(mats)return mats;const{THREE,patch,MAT}=kit,M=o=>new THREE.MeshStandardMaterial({vertexColors:true,...o});
 const c=document.createElement('canvas');c.width=1024;c.height=1024;const g=c.getContext('2d');g.textBaseline='middle';
 const shield=(x,y,w,h,f)=>{const o=()=>{g.beginPath();g.moveTo(x,y);g.lineTo(x+w,y);g.lineTo(x+w,y+h*.55);g.quadraticCurveTo(x+w,y+h*.86,x+w/2,y+h);g.quadraticCurveTo(x,y+h*.86,x,y+h*.55);g.closePath()};g.save();o();g.clip();f();g.restore();o();g.lineWidth=2.5;g.strokeStyle='#222';g.stroke()};
 const plate=(x,y,w,h,n,rear)=>{g.fillStyle='#f4f4f0';g.fillRect(x,y,w,h);g.strokeStyle='#33363a';g.lineWidth=3;g.strokeRect(x+3,y+3,w-6,h-6);g.fillStyle='#101214';g.textAlign='center';g.font=`600 ${rear?70:66}px "Helvetica Neue",Arial,sans-serif`;g.fillText('ZH·'+n.replace(' ','\u2009'),x+w/2,y+h/2+3,w-(rear?136:26));
  if(rear){shield(x+13,y+20,44,52,()=>{g.fillStyle='#d8232a';g.fillRect(x,y,70,h);g.fillStyle='#fff';g.fillRect(x+30,y+28,10,32);g.fillRect(x+19,y+39,32,10)});
   const X=x+w-57;shield(X,y+20,44,52,()=>{g.fillStyle='#fff';g.fillRect(X,y,60,h);g.fillStyle='#1d5fae';g.beginPath();g.moveTo(X,y+20);g.lineTo(X+44,y+72);g.lineTo(X,y+72);g.fill()})}};
 PLATES.forEach((n,i)=>{plate(0,i*80,410,80-2,n,true);plate(420,i*80,293,78,n,false)});
 g.fillStyle='#f6c81a';g.fillRect(730,0,294,100);g.fillStyle='#111';g.textAlign='center';g.font='800 84px "Helvetica Neue",Arial,sans-serif';g.fillText('TAXI',877,54);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
 return mats={paint:patch(M({roughness:.24,metalness:.12}),{}),trim:patch(M({roughness:.62}),{}),
  metal:MAT.metal,lamp:patch(M({roughness:.14,metalness:.1}),{emit:'totalEmissiveRadiance+=vColor.rgb*uNight*2.4;'}),off:patch(M({roughness:.14,metalness:.1}),{rough:'roughnessFactor*=1.001;'}),
  plate:patch(M({map:t,roughness:.45}),{rough:'roughnessFactor*=.999;'}),sign:patch(M({map:t,roughness:.5}),{emit:'totalEmissiveRadiance+=diffuseColor.rgb*uNight*1.1;'}),
  glass:patch(M({roughness:.04,metalness:.35,transparent:true,opacity:.62,depthWrite:false}),{rough:'diffuseColor.a=mix(diffuseColor.a,.95,pow(1.-abs(dot(normalize(cameraPosition-wp),normalize(wn))),3.));'})}}

/** collects triangles per material; both=true also adds the mirrored right half */
function mesh(kit){const{THREE}=kit,D={paint:[]},c=new THREE.Color();
 const add=(mat,col,tris,both=true,uv)=>{c.set(col);const o={col:[c.r,c.g,c.b],p:[],uv:uv?[]:null};const area=(a,b,d)=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[d[0]-a[0],d[1]-a[1],d[2]-a[2]];return Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0])};
  tris.forEach((t,i)=>{if(area(...t)<2e-6)return;o.p.push(t);if(uv)o.uv.push(uv[i]);if(both)o.p.push([t[0],t[2],t[1]].map(q=>[-q[0],q[1],q[2]]))});(D[mat]??=[]).push(o)};
 /** grid of points -> triangles turned away from (or with inward towards) the reference point */
 const grid=(G,ref,inward=false)=>{const T=[];for(let i=0;i+1<G.length;i++)for(let j=0;j+1<G[i].length;j++){const a=G[i][j],b=G[i+1][j],d=G[i+1][j+1],e=G[i][j+1];for(const t of[[a,b,d],[a,d,e]])T.push(turn(t,ref,inward))}return T};
 const turn=(t,ref,inward)=>{const[a,b,d]=t,r=typeof ref==='function'?ref(a):ref,u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[d[0]-a[0],d[1]-a[1],d[2]-a[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],m=[0,1,2].map(k=>(a[k]+b[k]+d[k])/3-r[k]);return(n[0]*m[0]+n[1]*m[1]+n[2]*m[2]<0)!==inward?[a,d,b]:t};
 const solid=(g,mat,col,m,both)=>{g=g.index?g.toNonIndexed():g;g.applyMatrix4(m);const p=g.attributes.position.array,T=[];for(let i=0;i<p.length;i+=9)T.push([[p[i],p[i+1],p[i+2]],[p[i+3],p[i+4],p[i+5]],[p[i+6],p[i+7],p[i+8]]]);add(mat,col,T,both)};
 const E=(x,y,z,rx=0,ry=0,rz=0,s=[1,1,1])=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),new THREE.Vector3(...s));
 const box=(x,y,z,w,h,d,col,mat='trim',both=true,rx=0)=>solid(new THREE.BoxGeometry(w,h,d),mat,col,E(x,y,z,rx),both);
 const pod=(x,y,z,w,h,d,col,mat='trim',both=true,a=7,b=5)=>solid(new THREE.SphereGeometry(1,a,b),mat,col,E(x,y,z,0,.2,0,[w/2,h/2,d/2]),both);
 /** one geometry per material; normals are smoothed across edges flatter than 42 degrees */
 const parts=(M,swap)=>Object.entries(D).filter(([,L])=>L.some(o=>o.p.length)).map(([k,L])=>{const pos=[],nor=[],col=[],uv=[];for(const o of L){const N=[],at=new Map(),key=q=>Math.round(q[0]*2e3)+','+Math.round(q[1]*2e3)+','+Math.round(q[2]*2e3);
   for(const t of o.p){const[a,b,d]=t.map(q=>new THREE.Vector3(...q)),n=b.sub(a).cross(d.sub(a)),l=n.length();N.push({n,u:n.clone().divideScalar(l||1)});for(const q of t){const h=key(q);at.has(h)||at.set(h,[]);at.get(h).push(N.length-1)}}
   o.p.forEach((t,i)=>t.forEach((q,e)=>{const s=new THREE.Vector3();for(const j of at.get(key(q)))if(N[j].u.dot(N[i].u)>.74)s.add(N[j].n);s.normalize();pos.push(...q);nor.push(s.x,s.y,s.z);col.push(...o.col);uv.push(...(o.uv?o.uv[i][e]:[0,0]))}))}
  const g=new THREE.BufferGeometry(),F=(a,n)=>new THREE.Float32BufferAttribute(a,n);g.setAttribute('position',F(pos,3));g.setAttribute('normal',F(nor,3));g.setAttribute('color',F(col,3));if(k==='plate'||k==='sign')g.setAttribute('uv',F(uv,2));
  return{geometry:g,material:M[swap&&k==='lamp'?'off':k],mat:k==='glass'?'pane':k}});
 return{add,grid,solid,box,pod,E,parts}}

function car(kit,s,{paint='#ffffff',plate=0,taxi=false,off=false}={}){
 const{THREE}=kit,M=mesh(kit),{add,grid,solid,box,pod,E}=M,L=s.L,W=s.W/2,ax=[s.fo,s.fo+s.wb],Ra=s.R+.055,PI=Math.PI,n=2/3.1;
 const zf=Math.min(.5,s.fo-Ra-.015),zb=L-Math.min(.42,L-ax[1]-Ra-.015),Z=z=>z-L/2;
 const tap=z=>1-.05*Math.abs(2*z/L-1)**3.2,top=(x,z)=>smo(s.top,z)-.05*Math.abs(x/W)**2.4,low=z=>s.gc+.05*Math.max(0,(z-ax[1])/(L-ax[1]))+.02*Math.max(0,1-z/s.fo);
 // body surface: u 0..1 nose centre to corner, 1..2 along the side, 2..3 corner to tail centre; t = share of the height
 const raw=(u,t,z)=>{const h=lin(PR,t,1)*W;if(u<=1){const a=u*PI/2;return[h*tap(zf)*Math.sin(a)**n,zf-(zf-lin(PR,t,2))*Math.abs(Math.cos(a))**n]}if(u>=2){const a=(3-u)*PI/2;return[h*tap(zb)*Math.abs(Math.sin(a))**n,zb+(L-lin(PR,t,3)-zb)*Math.abs(Math.cos(a))**n]}z??=mix(zf,zb,u-1);return[h*tap(z),z]};
 const lim=(u,z)=>{const e=raw(u,1,z);return[low(e[1]),top(e[0],e[1])]};
 const P=(u,t,z,out=0)=>{const[a,b]=lim(u,z),q=raw(u,t,z);if(!out)return[q[0],mix(a,b,t),Z(q[1])];const g=raw(Math.min(3,u+.02),t,z===undefined?z:z+.02),f=raw(Math.max(0,u-.02),t,z===undefined?z:z-.02),dx=g[0]-f[0],dz=g[1]-f[1],l=Math.hypot(dx,dz)||1;return[q[0]+out*dz/l,mix(a,b,t),Z(q[1]-out*dx/l)]};
 const Y=(u,y,z,out)=>{const[a,b]=lim(u,z);return P(u,Math.min(1,Math.max(0,(y-a)/(b-a))),z,out)};
 const mid=q=>[0,.55,Math.min(L/2-.8,Math.max(-L/2+.8,q[2]))];
 // stations along the half outline; e = lowest height (wheel arch)
 const st=[0,.34,.62,.82].map(u=>({u})),ang=[0,.15,.32,.5,.68,.85,1];st.push({u:1,z:zf});
 ax.forEach((c,i)=>{st.push({z:c-Ra});for(const a of ang)st.push({z:c-Ra*Math.cos(a*PI),e:s.R+Ra*Math.sin(a*PI)});st.push({z:c+Ra});if(!i)for(const f of[.5])st.push({z:mix(ax[0]+Ra,ax[1]-Ra,f)})});
 st.push({u:2,z:zb});for(const u of[2.17,2.36,2.62,3])st.push({u});
 const uOf=q=>q.u??1+(q.z-zf)/(zb-zf),line=(q,T)=>{const u=uOf(q),z=q.u===undefined?q.z:undefined,[a,b]=lim(u,z),m=q.e?(q.e-a)/(b-a):0;return T.map(t=>P(u,Math.max(t,m),z))};
 const T0=PR.map(p=>p[0]);add('paint',paint,grid(st.map(q=>line(q,T0.slice(1))),mid));add('trim',TRIM,grid(st.map(q=>line(q,T0.slice(0,2))),mid));
 // bonnet and boot: from the shoulder line in to the middle
 const[wa,wt]=s.ws,[rt,rb]=s.rw,lid=(from,to)=>{const G=[];for(const q of st){const e=raw(uOf(q),1,q.u===undefined?q.z:undefined);if(e[1]>=from-.001&&e[1]<=to+.001&&!(q.e&&q.e===s.R))G.push(e)}const cut=z=>[raw(1.5,1,z)[0],z];if(from>1)G.unshift(cut(from));if(to<L-1)G.push(cut(to));add('paint',paint,grid(G.map(([x,z])=>[1,.6,0].map(f=>[x*f,top(x*f,z)+(f<1?.004:0),Z(z)])),[0,-9,0]))};
 lid(0,wa+.42);if(rb<L-.2)lid(rb-.35,9);else lid(rb-.32,9);
 // cabin shell: h 0..1 from belt to roof
 const wB=W*.945,wT=W*(s.gc>.19?.75:.715),rf=(x,z)=>smo(s.roof,z)-.055*Math.abs(x/wT)**2.2,Df=.4,Dr=rb<L-.2?.34:.24,m=2/2.7;
 const roll=h=>h>.88?((h-.88)/.12)**2:0,cab=(q,h,out=0)=>{const w=mix(wB,wT,h)-.06*roll(h)+.012*Math.sin(h*PI)+out,f=mix(wa,wt,h)+.09*roll(h)-out,r=mix(rb,rt,h)-.08*roll(h)+out;let x,z;if(q.f!==undefined){const a=q.f*PI/2;x=w*Math.sin(a)**m;z=f+Df*(1-Math.cos(a)**m)}else if(q.r!==undefined){const a=q.r*PI/2;x=w*Math.sin(a)**m;z=r-Dr*(1-Math.cos(a)**m)}else{x=w;z=mix(q.b,q.t,h)}
  const base=top(x,z)-.03;return[x,mix(base,rf(x*wT/w,z),h),Z(z)]};
 const col=s.soft||paint,pm=s.soft?'trim':'paint',aw=[wa+Df+.04,wt+Df+.0],cs=[{f:0,k:'g'},{f:.3,k:'g'},{f:.56,k:'g'},{f:.77,k:'p'},{f:.9,k:'p'},{b:aw[0],t:aw[1],k:'g'},...s.side.map(q=>({b:q[0],t:q[1],k:q[2]})),{r:.95,k:'p'},{r:.8,k:'p'},{r:.64,k:'g'},{r:.42,k:'g'},{r:.2,k:'g'},{r:0}];
 const cref=q=>[0,1.1,Math.min(Z(rt-.5),Math.max(Z(wt+.4),q[2]))];
 cs.forEach((q,i)=>{const e=cs[i+1];if(!e)return;const F=(H,o)=>[q,e].map(a=>H.map(h=>cab(a,h,o)));
  const front=q.f!==undefined&&q.k==='p',mm=front&&s.soft?'paint':pm,cc=front?paint:col;
  if(q.k==='g'){add('trim',DARK,grid(F([0,.075]),cref));add('glass','#26323a',grid(F([.075,.87]),cref));add(pm,col,grid(F([.87,1]),cref));add('trim',DARK,grid(F([.86,.885],.004),cref))}
  else if(q.k==='b'){add('trim',DARK,grid(F([0,.87]),cref));add(pm,col,grid(F([.87,1]),cref));add('trim',INNER,grid(F([0,1],-.02),cref,true))}
  else{add(mm,cc,grid(F([0,.45,.87,1]),cref));add('trim',INNER,grid(F([0,1],-.02),cref,true))}});
 const roofG=cs.map(q=>cab(q,1)).map(p=>[1,.6,0].map(f=>[p[0]*f,rf(p[0]*f*wT/(wT-.06),p[2]+L/2),p[2]]));add(pm,col,grid(roofG,[0,-9,0]));add('trim','#8d8b86',grid(roofG.map(r=>[r[0],r[2]].map(p=>[p[0],p[1]-.035,p[2]])),[0,-9,0],true));
 // inside: door linings, floor, dashboard, seats, wheel
 const fl=s.top[2][1]-.36;add('trim',INNER,grid(cs.map(q=>{const p=cab(q,.02,-.03);return[p,[p[0],fl,p[2]]]}),cref,true));add('trim','#1a1b1d',grid(cs.map(q=>{const p=cab(q,.02,-.03);return[[p[0],fl,p[2]],[0,fl,p[2]]]}),[0,-9,0]));
 const belt=s.top[2][1],sz=s.side[0][0]+.02,sh=rf(0,sz)-belt;box(0,belt-.13,Z(wa+.62),W*1.6,.2,.5,DARK,'trim',false);
 box(W*.42,belt-.06,Z(sz),.46,.62,.13,SEAT,'trim',true,.2);box(W*.42,belt+sh*.62,Z(sz+.1),.25,.17,.09,SEAT,'trim',true,.15);
 if(!s.soft){const bz=Math.min(sz+.98,rt+.05);box(0,belt-.1,Z(bz),W*1.45,.46,.14,SEAT,'trim',false,.25)}
 solid(new THREE.TorusGeometry(.175,.016,3,6),'trim',DARK,E(-W*.42,belt+.03,Z(wa+1.0),-.45),false);
 // wheel wells, arch lips and wheels
 for(const c of ax){const rim=ang.map(a=>[c-Ra*Math.cos(a*PI),s.R+Ra*Math.sin(a*PI)]);rim.unshift([c-Ra,s.gc+.01]);rim.push([c+Ra,s.gc+.01]);const xi=W-.34,o=[W-.1,s.R,Z(c)];
  add('trim',DARK,grid(rim.map(([z,y])=>[Y(1.5,y,z),[xi,y,Z(z)]]),q=>[q[0],s.R,Z(c)],true));add('trim','#0c0d0e',rim.slice(1).map((p,i)=>[[xi,s.gc,Z(c)],[xi,p[1],Z(p[0])],[xi,rim[i][1],Z(rim[i][0])]]).map(t=>{const u=(t[1][1]-t[0][1])*(t[2][2]-t[0][2])-(t[1][2]-t[0][2])*(t[2][1]-t[0][1]);return u<0?[t[0],t[2],t[1]]:t}));
  const w=s.clad?.075:.032;add(s.clad?'trim':'paint',s.clad?TRIM:paint,grid(ang.map(a=>(s.clad?[[0,.02],[w,.004]]:[[0,.013],[w,.0005]]).map(([d,out])=>Y(1.5,s.R+(Ra+d)*Math.sin(a*PI),c-(Ra+d)*Math.cos(a*PI),out))),q=>[0,s.R,Z(c)]));
  const R=s.R,X=W-.035,K=13,cir=(x,r,k)=>{const a=k/K*PI*2;return[x,R+r*Math.cos(a),Z(c)+r*Math.sin(a)]},ring=(p)=>grid(Array.from({length:K+1},(_,k)=>p.map(([x,r])=>cir(x,r,k))),[X-.12,R,Z(c)]),ri=R*.69;
  add('trim','#17181a',ring([[X-.004,ri],[X,R*.86],[X-.03,R],[X-.2,R]]));add('metal',STEEL,ring([[X-.004,ri],[X-.012,ri*.9]]));
  const N=s.clad?5:s.face==='grand'?6:5,sp=[];for(let k=0;k<N;k++){const at=(r,d,x)=>{const a=k/N*PI*2;return[x,R+r*Math.cos(a)-d*Math.sin(a),Z(c)+r*Math.sin(a)+d*Math.cos(a)]},b=ri*.93,v=N>5?.018:.026;for(const g of[-1,1])sp.push(...grid([[at(.03,0,X-.008),at(b,0,X-.012)],[at(.03,g*v,X-.03),at(b,g*v*1.5,X-.032)]],[X-.3,R,Z(c)]))}add('metal',STEEL,sp);
  add('metal',STEEL,Array.from({length:6},(_,k)=>{const p=j=>[X-.012,R+.045*Math.cos(j*PI/3),Z(c)+.045*Math.sin(j*PI/3)];return[[X-.002,R,Z(c)],p(k),p(k+1)]}).map(t=>{const u=(t[1][1]-t[0][1])*(t[2][2]-t[0][2])-(t[1][2]-t[0][2])*(t[2][1]-t[0][1]);return u<0?[t[0],t[2],t[1]]:t}))}
 // underside
 add('trim','#0b0c0d',grid([.25,L-.25].map(z=>[[W*.8,s.gc+.03,Z(z)],[0,s.gc+.03,Z(z)]]),[0,9,0]));
 // sheet laid on the body: us along the outline, y from lo(u) to hi(u)
 const seams=[.34,.62,.82,1,2,2.17,2.36,2.62];
 const lay=(us,lo,hi,mat,c,out=.006)=>{const f=v=>typeof v==='function'?v:()=>v,u0=us[0],u1=us.at(-1),q=u=>(u-u0)/(u1-u0);lo=f(lo);hi=f(hi);us=[u0,...seams.filter(u=>u>u0+.02&&u<u1-.02),u1];
  const t=(u,y)=>{const[a,b]=lim(u);return(y-a)/(b-a)},t0=Math.min(...us.map(u=>t(u,lo(q(u))))),t1=Math.max(...us.map(u=>t(u,hi(q(u))))),cut=PR.map(p=>p[0]).filter(v=>v>t0+.004&&v<t1-.004);
  add(mat,c,grid(us.map(u=>{const[a,b]=lim(u),y0=(lo(q(u))-a)/(b-a),y1=(hi(q(u))-a)/(b-a);return[y0,...cut.map(v=>Math.min(y1-.001,Math.max(y0+.001,v))),y1].map(v=>P(u,Math.min(1,v),undefined,out))}),mid))};
 const hf=lim(.5)[1],hr=lim(2.5)[1],b=s.gc;
 // face
 const fy=mix(b,hf,.74);
 if(s.face==='round'){for(const[r,c,mt,o]of[[.112,STEEL,'metal',.014],[.09,LAMP,'lamp',.032]]){const ctr=P(.6,.76,undefined,o+.03),T=[];const p=k=>{const a=k/12*PI*2;return Y(.6+Math.cos(a)*r*1.35,ctr[1]+Math.sin(a)*r,undefined,o)};for(let k=0;k<12;k++)T.push([ctr,p(k),p(k+1)]);add(mt,c,T.map(t=>grid([[t[0],t[1]],[t[2],t[2]]],mid)[1]))}}
 else{const H=s.face==='oval'?.17:s.face==='grand'?.125:.1,u=s.face==='oval'?[.52,.66,.8,.93]:[.5,.62,.76,.9,.985],lo=q=>fy-H*(.42+.1*q),hi=q=>fy+H*(.2+.42*q);const a=u[0],e=u.at(-1);lay(u,lo,hi,'off','#14181b',.013);lay([a+.05,a+.05+(e-a)*.34],q=>lo(.25)+H*.13,q=>hi(.25)-H*.1,'lamp',LAMP,.019);lay([a+(e-a)*.52,a+(e-a)*.8],q=>lo(.66)+H*.13,q=>hi(.66)-H*.12,'lamp',LAMP,.019);lay([a+.02,e-.03],q=>lo(q)+.004,q=>lo(q)+.016,'lamp','#ffffff',.021)}
 const gr=s.face==='grand'?[.27,.44,.86]:s.face==='slim'?[.42,.64,.8]:s.face==='oval'?[.3,.62,.76]:s.face==='round'?[.36,.5,.68]:null;
 if(gr){const[u,a,c]=gr,ya=mix(b,hf,a),yb=mix(b,hf,c);lay([0,u/2,u],ya,yb,'trim',DARK,.006);const k=s.face==='grand'?3:2;for(let i=0;i<k;i++){const y=mix(ya,yb,(i+.7)/(k+.4));lay([0,u*.5,u*.95],y,y+.012,'metal',s.face==='grand'?STEEL:'#6d7479',.012)}}
 lay([0,.3,.55],mix(b,hf,.17),mix(b,hf,.36),'trim',DARK,.006);lay([.68,.82],mix(b,hf,.2),mix(b,hf,.36),'trim',DARK,.006);lay([.7,.79],mix(b,hf,.24),mix(b,hf,.31),'lamp','#c9d2d6',.012);
 // tail
 const ry=mix(b,hr,.8);
 if(s.tail==='tall'){lay([2.03,2.14,2.26,2.38],ry-.17,q=>hr-.05,'lamp',RED,.01);lay([2.1,2.3],ry-.07,ry-.03,'lamp',AMBER,.016);lay([2.1,2.3],ry-.12,ry-.085,'lamp','#d8d4d0',.016)}
 else if(s.tail==='round')lay([2.12,2.26,2.42],ry-.13,ry+.03,'lamp',RED,.012);
 else{lay([2.015,2.12,2.28,2.44,2.56],q=>ry-.085+.03*q,q=>ry+.055-.02*q,'lamp',RED,.01);lay([2.3,2.46],ry-.05,ry-.018,'lamp','#d8d4d0',.016);if(s.tail==='slim')lay([2.56,2.78,3],ry-.01,ry+.02,'lamp',RED,.01)}
 lay([2.36,2.7,3],b+.06,mix(b,hr,.24),'trim',DARK,.006);lay([2.14,2.3],mix(b,hr,.27),mix(b,hr,.31),'trim','#7a1014',.008);
 if(rb>L-.2){lay([2.3,2.33],mix(b,hr,.36),hr-.04,'trim',DARK,.004);lay([2.32,2.65,3],mix(b,hr,.355),mix(b,hr,.37),'trim',DARK,.004);const p=[0,.5,.95].map(f=>[f*wT*.84,rf(f*wT*.84,rt-.08)-.004,Z(rt)-.12]),k=q=>[q[0]*.97,q[1]-.03,q[2]+.17-.05*(q[0]/wT)**2];add(pm,col,grid(p.map(q=>[q,k(q)]),[0,0,0]));add('trim',DARK,grid(p.map(q=>[k(q),[q[0],q[1]-.075,q[2]+.08]]),[0,1.2,0]))}else lay([2.3,2.65,3],mix(b,hr,.5),mix(b,hr,.513),'trim',DARK,.004);
 // doors, handles, sill
 s.doors.forEach((z,i)=>{const e=i===s.doors.length-1&&i>1,t=e?[.66,.79,.93]:[.13,.32,.64,.79,.93],dz=()=>e?z+.08:z;add('trim',DARK,grid([0,.009].map(d=>t.map(v=>P(1.5,v,dz(v)+d,.0035))),mid));if(i<s.doors.length-1){const x=P(1.5,.8,s.doors[i+1]-.16);box(x[0]+.012,x[1],x[2],.026,.026,.17,s.soft||taxi?STEEL:paint,s.soft||taxi?'metal':'paint')}});
 if(s.clad)add('trim',TRIM,grid([ax[0]+Ra+.03,(ax[0]+ax[1])/2,ax[1]-Ra-.03].map(z=>[.12,.2,.27].map((t,i)=>P(1.5,t,z,i<2?.012:.001))),mid));
 // mirrors, wipers, rails, fin
 const mz=wa+Df+.2,mp=P(1.5,1,mz);pod(mp[0]+.13,mp[1]+.085,mp[2],.22,.15,.13,paint,'paint',true,7,4);box(mp[0]+.03,mp[1]+.03,mp[2]+.01,.12,.035,.06,DARK);add('metal','#8fa0aa',[[[.045,.03],[.045,.14],[.21,.14]],[[.045,.03],[.21,.14],[.21,.03]]].map(t=>t.map(([x,y])=>[mp[0]+x,mp[1]+y,mp[2]+.062]).reverse()));
 const wip=(f0,h0,f1,h1,g)=>{const N=3,G=[];for(let i=0;i<=N;i++){const q=i/N,f=mix(f0,f1,q),h=mix(h0,h1,q),e=d=>{const p=cab({f:Math.abs(f)},h+d,.012);return[p[0]*(f<0?-1:1),p[1],p[2]]};G.push([e(0),e(.022)])}add('trim','#0a0b0c',grid(G,cref),false)};wip(-.5,.02,.02,.1);wip(.08,.02,.5,.09);
 if(s.rails){const r=[wt+.5,(wt+rt)/2,rt-.35].map(z=>[[wT-.09,rf(wT-.09,z)+.035,Z(z)],[wT-.055,rf(wT-.09,z)+.035,Z(z)]]);r.unshift(r[0].map(q=>[q[0],q[1]-.05,q[2]-.09]));r.push(r.at(-1).map(q=>[q[0],q[1]-.05,q[2]+.09]));add('metal','#8a9196',grid(r,[0,-9,0]));add('metal','#8a9196',grid(r.map(q=>[q[1],[q[1][0],q[1][1]-.022,q[1][2]]]),[0,1,0]))}
 if(!s.soft){const z=Z(rt-.22),y=rf(0,rt-.22)-.01;add('trim',DARK,[[[.022,y,z+.08],[0,y,z-.1],[0,y+.055,z+.07]].map(q=>q)].map(t=>[t[0],t[1],t[2]]).flatMap(t=>[t,[t[0],t[2],[0,y,z+.085]]]))}
 // number plates (rear 50 x 11 cm with both shields, front 30 x 8 cm)
 const quad=(w,h,y,z,back,[u,v,uw,vh],mat='plate',x=0)=>{const q=(a,c)=>[x+(back?a:-a)*w/2,y+c*h/2,z],U=(a,c)=>[(u+(a+1)/2*uw)/1024,1-(v+(1-c)/2*vh)/1024];const t=[[-1,-1],[1,-1],[1,1],[-1,1]],T=[[0,1,2],[0,2,3]];add(mat,'#ffffff',T.map(i=>i.map(k=>q(...t[k]))),false,T.map(i=>i.map(k=>U(...t[k]))))};
 const py=mix(b,hf,s.face==='grand'?.4:.42),pz=Y(0,py)[2]-.028,qy=rb>L-.2?mix(b,hr,.5):mix(b,hr,.62),qz=Math.max(Y(3,qy)[2],Y(3,qy-.05)[2],Y(2.6,qy)[2])+.022;box(0,py,pz+.016,.32,.1,.028,DARK,'trim',false);quad(.3,.08,py,pz,false,[420,plate*80,293,78]);box(0,qy,qz-.016,.52,.13,.028,DARK,'trim',false);quad(.5,.11,qy,qz,true,[0,plate*80,410,78]);
 if(taxi){const z=wt+.62,y=rf(0,z);box(0,y+.012,Z(z),.4,.03,.13,DARK,'trim',false);const f=[[.2,.03],[.2,.03],[.175,.15]];add('trim','#e0b010',grid([[[.2,y+.027,Z(z)-.065],[.185,y+.15,Z(z)-.035]],[[.2,y+.027,Z(z)+.065],[.185,y+.15,Z(z)+.035]]],[0,y+.08,Z(z)]));add('trim','#e0b010',grid([[[.185,y+.15,Z(z)-.035],[0,y+.15,Z(z)-.035]],[[.185,y+.15,Z(z)+.035],[0,y+.15,Z(z)+.035]]],[0,0,0]));for(const g of[-1,1]){const zz=Z(z);const p=[[-.2,.027,.065],[.2,.027,.065],[.185,.15,.035],[-.185,.15,.035]].map(([a,c,d])=>[a*g,y+c,zz+d*g]),U=[[740,98],[1014,98],[1014,2],[740,2]].map(([a,c])=>[a/1024,1-c/1024]);add('sign','#ffffff',[[p[0],p[1],p[2]],[p[0],p[2],p[3]]],false,[[U[0],U[1],U[2]],[U[0],U[2],U[3]]])}}
 return{parts:M.parts(materials(kit),off),length:L}}

export default{id:'cars',provides:['car','taxi','car_off','taxi_off'],variants:{car:10,taxi:2,car_off:10,taxi_off:2},
 make(kit,name,v){const off=name.endsWith('_off');if(name.startsWith('taxi')){const t=TAXI[v%2];return car(kit,S[t.base],{paint:t.paint,plate:S.length+v%2,taxi:true,off})}return car(kit,S[v%S.length],{plate:v%S.length,off})}};
