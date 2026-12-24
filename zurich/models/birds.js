// Birds of Zurich: mute swan, mallard, coot, black-headed gull, feral pigeon, red kite.
// Every bird is one mesh with three poses (at rest, flying, feeding). The vertex shader blends the poses and beats the wings.
// Per bird: bw = (beat phase, beat size, flying 0..1, feeding 0..1), bv = plumage 0..1 (drake/hen, winter/summer gull...). Used by systems/birds.js.
import * as THREE from 'three';
const {sin,cos,PI,min,max,abs,floor}=Math,lerp=(a,b,t)=>a+(b-a)*t,C=new THREE.Color(),cl=v=>max(0,min(1,v));
const cat=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
/* body = rings from tail to bill: [z, y, half width, half height]; col(t,u,v): t ring number, u 1 back .. -1 belly, v plumage
   wing: at [x,y,z], span, edge(s)->[front z, back z] when spread; fold [z0,z1,y,width,height,low angle,high angle] when closed */
const BIRDS={
swan:{seg:12,sub:2,
 rest:[[.64,.24,.015,.01],[.5,.19,.1,.05],[.3,.14,.2,.15],[.05,.12,.25,.2],[-.2,.12,.22,.19],[-.36,.17,.13,.14],[-.42,.27,.074,.078],[-.4,.39,.054,.056],[-.35,.51,.047,.05],[-.33,.62,.044,.046],[-.365,.715,.043,.045],[-.44,.762,.05,.05],[-.505,.748,.043,.043],[-.545,.728,.027,.029],[-.62,.69,.025,.013],[-.655,.675,.013,.006]],
 fly:[[.74,0,.02,.01],[.6,0,.11,.03],[.38,0,.17,.12],[.1,-.02,.2,.17],[-.15,-.02,.18,.16],[-.32,0,.12,.12],[-.43,.02,.07,.07],[-.55,.03,.052,.054],[-.68,.035,.045,.047],[-.82,.04,.043,.045],[-.95,.045,.043,.045],[-1.05,.05,.049,.05],[-1.11,.045,.043,.043],[-1.15,.035,.027,.028],[-1.23,.02,.025,.013],[-1.27,.01,.013,.006]],
 feed:[[.64,.26,.015,.01],[.5,.2,.1,.05],[.3,.14,.2,.15],[.05,.12,.25,.2],[-.2,.11,.22,.19],[-.37,.15,.13,.14],[-.47,.21,.074,.076],[-.56,.22,.054,.056],[-.63,.17,.047,.05],[-.665,.07,.044,.046],[-.67,-.05,.043,.045],[-.665,-.17,.05,.05],[-.66,-.24,.043,.043],[-.655,-.28,.027,.029],[-.65,-.35,.025,.013],[-.65,-.39,.013,.006]],
 col:(t,u,v)=>v?(t>12.4?'#4a4a4c':t>5&&u<0?'#a89f94':'#978d82'):t>14.7?'#1b1a19':t>13.15?'#e2682a':t>12.3?'#191817':t>9&&t<12?'#efe9da':'#f3f2ec',
 wing:{at:[.15,.05,-.12],span:1.02,n:9,m:4,edge:s=>[-.13-.1*sin(min(1,s/.42)*PI/2)+max(0,s-.42)*.3,.24-.1*s-.15*max(0,s-.7)/.3],fold:[-.3,.56,.13,.272,.25,-.25,1.6],col:(s,c,v)=>v?(c>.75?'#8a8076':'#9c9186'):c>.8?'#e6e5df':'#f6f5f0'},
 eye:[[-.475,.765,.042],[-1.085,.055,.042],[-.665,-.2,.042],.008]},
duck:{seg:10,sub:2,
 rest:[[.29,.115,.012,.006],[.2,.09,.05,.026],[.1,.062,.088,.062],[0,.05,.107,.077],[-.1,.056,.092,.076],[-.155,.092,.055,.056],[-.168,.138,.036,.038],[-.19,.178,.038,.037],[-.228,.183,.033,.031],[-.256,.17,.017,.014],[-.3,.158,.021,.006],[-.318,.156,.012,.004]],
 fly:[[.27,0,.02,.006],[.2,0,.055,.02],[.1,0,.075,.055],[0,0,.085,.07],[-.1,0,.075,.064],[-.17,.008,.048,.046],[-.22,.014,.034,.034],[-.27,.02,.037,.035],[-.31,.02,.032,.03],[-.34,.012,.017,.014],[-.385,.004,.021,.006],[-.4,.002,.012,.004]],
 feed:[[.29,.13,.012,.006],[.2,.1,.05,.026],[.1,.066,.088,.062],[0,.048,.107,.077],[-.1,.044,.092,.074],[-.17,.055,.055,.054],[-.215,.06,.036,.038],[-.255,.045,.038,.037],[-.275,.012,.033,.031],[-.28,-.018,.017,.014],[-.285,-.06,.021,.006],[-.285,-.08,.012,.004]],
 col:(t,u,v)=>v?(t>8.7?'#a8703a':t>6.2?(u>.35?'#4a3a28':'#8d7452'):t<1.2?'#c2ad8b':floor(t*4)%2?'#8a6a47':'#6b5036'):t>8.7?'#c9b13c':t>5.75?(u>.1?'#0f5b3c':'#0c4a35'):t>5.35?'#f1efe8':t>3.6?'#5a3423':t<.7?'#ebe8df':t<1.9?'#171a1b':u<.35?'#b9b8b2':'#8e8c86',
 wing:{at:[.07,.02,-.07],span:.4,n:7,m:4,edge:s=>[-.06-.05*sin(min(1,s/.4)*PI/2)+max(0,s-.4)*.2,.075-.05*s*s],fold:[-.12,.21,.056,.114,.095,.05,1.6],col:(s,c,v)=>s>.12&&s<.42&&c>.6?(c>.9?'#f0eee8':'#2f51a0'):v?(floor(s*9+c*3)%2?'#7d6242':'#5f4830'):s>.6?'#6b655c':'#98938a'},
 eye:[[-.21,.192,.034],[-.29,.028,.033],[-.268,.03,.034],.0052]},
coot:{seg:10,sub:2,
 rest:[[.19,.055,.02,.01],[.14,.07,.055,.035],[.06,.07,.088,.072],[-.02,.066,.095,.08],[-.1,.07,.072,.068],[-.135,.11,.042,.045],[-.148,.15,.03,.033],[-.17,.183,.033,.033],[-.2,.182,.026,.027],[-.218,.174,.014,.02],[-.245,.16,.008,.008],[-.256,.155,.004,.004]],
 fly:[[.2,0,.02,.01],[.14,0,.05,.03],[.06,0,.075,.06],[-.02,0,.08,.065],[-.1,0,.06,.055],[-.15,.005,.04,.04],[-.19,.012,.03,.032],[-.22,.018,.033,.033],[-.25,.016,.026,.026],[-.268,.01,.014,.02],[-.295,0,.008,.008],[-.305,-.005,.004,.004]],
 feed:[[.19,.075,.02,.01],[.14,.085,.055,.035],[.06,.075,.088,.072],[-.02,.062,.095,.08],[-.1,.055,.072,.068],[-.15,.065,.042,.045],[-.185,.068,.03,.033],[-.215,.045,.033,.033],[-.228,.015,.026,.027],[-.232,-.005,.014,.02],[-.236,-.03,.008,.008],[-.238,-.04,.004,.004]],
 col:(t,u)=>t>9.3||t>8.9&&u>.6?'#f4f1ea':t>5?'#121314':'#26282b',
 wing:{at:[.06,.02,-.05],span:.33,n:6,m:3,edge:s=>[-.05+max(0,s-.4)*.12,.07-.05*s*s],fold:[-.1,.15,.07,.099,.092,.1,1.6],col:(s,c)=>c>.9&&s<.5?'#8f9294':'#2e3134'},
 eye:[[-.185,.192,.028],[-.235,.026,.028],[-.226,.035,.028],.0045,'#8e1c12']},
gull:{seg:10,sub:2,
 rest:[[.2,.115,.03,.005],[.13,.12,.034,.012],[.07,.125,.048,.038],[0,.13,.058,.053],[-.07,.145,.05,.05],[-.11,.18,.034,.037],[-.128,.21,.032,.034],[-.155,.225,.031,.03],[-.18,.219,.018,.018],[-.197,.21,.008,.009],[-.222,.202,.004,.005]],
 fly:[[.2,0,.07,.004],[.13,0,.045,.01],[.07,0,.045,.034],[0,0,.052,.046],[-.07,0,.045,.043],[-.12,.003,.035,.036],[-.15,.006,.032,.034],[-.18,.007,.03,.03],[-.205,.004,.018,.018],[-.222,-.002,.008,.009],[-.247,-.008,.004,.005]],
 feed:[[.2,.15,.03,.005],[.13,.145,.034,.012],[.07,.138,.048,.038],[0,.128,.058,.053],[-.07,.115,.05,.05],[-.12,.105,.034,.037],[-.15,.095,.032,.034],[-.172,.075,.031,.03],[-.182,.05,.018,.018],[-.186,.034,.008,.009],[-.19,.01,.004,.005]],
 col:(t,u,v)=>t>8.4?'#a02a20':v&&t>5.9?(t>7.9||u>-.75?'#432a22':'#efeeea'):!v&&t>6.3&&t<6.9&&abs(u)<.4?'#4a4a4c':'#f5f5f2',
 wing:{at:[.035,.022,-.03],span:.47,n:10,m:4,edge:s=>[-.05-.055*sin(min(1,s/.42)*PI/2)+max(0,s-.42)**1.25*.21,.075-.02*s-.035*max(0,s-.42)-.02*s*s*s*s],fold:[-.1,.25,.132,.062,.066,.12,1.6],col:(s,c)=>s>.93||s>.6&&c>.9?'#1e1f22':s>.5&&c<.5?'#f7f7f5':'#aeb6bf'},
 eye:[[-.165,.231,.027],[-.19,.013,.027],[-.183,.068,.026],.0045],legs:[.075,.026,.01,.0035,'#a3271d']},
pigeon:{seg:10,sub:2,
 rest:[[.185,.085,.032,.005],[.12,.1,.032,.012],[.06,.12,.048,.042],[-.005,.135,.062,.058],[-.062,.155,.054,.056],[-.088,.195,.035,.038],[-.096,.23,.024,.026],[-.115,.252,.023,.023],[-.138,.249,.015,.015],[-.15,.244,.006,.007],[-.168,.236,.003,.003]],
 fly:[[.19,0,.085,.004],[.12,0,.05,.012],[.06,0,.045,.036],[0,0,.057,.052],[-.06,0,.05,.05],[-.105,.008,.034,.036],[-.13,.016,.025,.027],[-.152,.022,.023,.023],[-.172,.019,.015,.015],[-.183,.014,.006,.007],[-.2,.007,.003,.003]],
 feed:[[.18,.15,.032,.005],[.12,.145,.032,.012],[.06,.138,.048,.042],[-.005,.127,.062,.058],[-.065,.11,.054,.056],[-.105,.1,.035,.038],[-.135,.09,.024,.026],[-.158,.07,.023,.023],[-.168,.047,.015,.015],[-.17,.034,.006,.007],[-.173,.015,.003,.003]],
 col:(t,u,v)=>t>9.3?'#3a3839':t>8.7?'#dcd8d2':t>6.4?(v?'#3a3f48':'#55606e'):t>4.4?(t>5.3?'#2f6a58':'#5e4468'):t<.55?'#22252a':v?'#454a52':u>0&&t<2.4?'#cfd2d4':'#78838f',
 wing:{at:[.035,.028,-.035],span:.31,n:9,m:6,bars:1,edge:s=>[-.045-.04*sin(min(1,s/.4)*PI/2)+max(0,s-.4)**1.2*.17,.085-.035*s-.04*s*s*s],fold:[-.085,.16,.138,.068,.068,.02,1.6],col:(s,c,v)=>s>.8?'#30343a':v?(floor(s*13)+floor(c*6))%2?'#30343a':'#6d7680':'#9aa4ad'},
 eye:[[-.122,.257,.021],[-.16,.027,.021],[-.166,.062,.021],.0042,'#c4501c'],legs:[.085,.024,-.005,.004,'#b0413c']},
red_kite:{seg:10,sub:2,
 fly:[[.2,0,.035,.012],[.14,0,.045,.03],[.05,0,.065,.058],[-.05,0,.075,.068],[-.14,0,.062,.058],[-.2,.004,.046,.046],[-.25,.008,.036,.037],[-.285,.004,.024,.025],[-.31,-.008,.01,.013],[-.322,-.022,.004,.005]],
 col:(t,u)=>t>7.8?'#d9b23a':t>5?'#cfc8ba':u>0?'#7a4526':'#a4552b',
 wing:{at:[.05,.02,-.05],span:.6,n:8,m:5,out:.8,edge:s=>[-.1-.1*sin(min(1,s/.6)*PI/2)+max(0,s-.6)*.12,.15-.07*s+.04*s*s],col:(s,c,v)=>v?(c<.3?'#8f4a27':s>.6?(c>.88?'#5b5048':'#ece6da'):c>.62?'#463a33':'#6b4630'):c<.45?'#8a5a38':'#3f2f27'},
 eye:[[-.27,.02,.031],[-.27,.02,.031],[-.27,.02,.031],.005,'#d8c86a'],kite:true}};
export const KINDS=Object.keys(BIRDS),GEO={};
/** the mesh of one kind; attributes: position/pf/pk = pose at rest / flying / feeding, normal/nf, color/c2 = the two plumages, wg = (wing side*shoulder, s, c) */
export function birdGeometry(kind){if(GEO[kind])return GEO[kind];const b=BIRDS[kind],P=[],F=[],K=[],A=[],B=[],W=[],I=[],fly=b.fly,rest=b.rest||fly,feed=b.feed||rest;
 const put=(p,f,k,c,d,w=[0,0,0])=>{P.push(...p);F.push(...f);K.push(...k);A.push(...C.set(c).toArray());B.push(...C.set(d).toArray());W.push(...w);return P.length/3-1};
 // ---- body
 const n=rest.length,N=(n-1)*b.sub+1,S=b.seg,ring=(R,i)=>{const t=i/b.sub,a=min(n-2,floor(t)),f=t-a,g=k=>R[max(0,min(n-1,k))],o=[];for(let e=0;e<4;e++){const v=cat(g(a-1)[e],g(a)[e],g(a+1)[e],g(a+2)[e],f);o.push(e>1?max(v,.002):v)}return o},rows=R=>{const L=[];for(let i=0;i<N;i++)L.push(ring(R,i));return L.map((q,i)=>{const u=L[max(0,i-1)],w=L[min(N-1,i+1)],ty=w[1]-u[1],tz=w[0]-u[0],l=Math.hypot(ty,tz)||1;return[...q,-tz/l,ty/l]})};
 const RR=[rest,fly,feed].map(rows);for(let i=0;i<N;i++)for(let e=0;e<S;e++){const a=e/S*PI*2,p=RR.map(L=>{const[z,y,w,h,ny,nz]=L[i];return[w*sin(a),y+ny*h*cos(a),z+nz*h*cos(a)]});put(...p,b.col(i/b.sub,cos(a),0),b.col(i/b.sub,cos(a),1))}
 for(let i=0;i<N-1;i++)for(let e=0;e<S;e++){const a=i*S+e,c=i*S+(e+1)%S;I.push(a,c,a+S,c,c+S,a+S)}
 for(const[i,q]of[[0,0],[N-1,1]]){const p=RR.map(L=>[0,L[i][1],L[i][0]]),c=b.col(i/b.sub,0,0),d=b.col(i/b.sub,0,1),m=put(...p,c,d);for(let e=0;e<S;e++){const u=i*S+e,v=i*S+(e+1)%S;q?I.push(m,u,v):I.push(m,v,u)}}
 // ---- wings
 const yAt=(R,z)=>{for(let i=0;i<5;i++)if(z<=R[i][0]&&z>=R[i+1][0])return lerp(R[i+1][1],R[i][1],(z-R[i+1][0])/(R[i][0]-R[i+1][0]));return z>0?R[0][1]:R[5][1]},w=b.wing,out=w.out||1,flat=(s,c,sd)=>{const[l,t]=w.edge(s),ch=t-l;return[sd*(w.at[0]+s*w.span),w.at[1]+.055*ch*4*c*(1-c)*(1-s*.6),w.at[2]+l+ch*c]};
 for(const sd of[1,-1]){const base=P.length/3;for(let i=0;i<=w.n;i++)for(let j=0;j<=w.m;j++){const s=i/w.n*out,c=j/w.m,f=flat(s,c,sd);let r=f;if(w.fold){const[z0,z1,y,W0,H0,lo,hi]=w.fold,q=(s-.32)/.72,k=max(.12,Math.sqrt(max(0,1-q*q))),a=lerp(lerp(lo,hi,s*s*.75),hi,c);r=[sd*max(-.004,cos(a))*W0*k,y+sin(a)*H0*lerp(1,k,.45),lerp(z0,z1,s*(.86+.14*c))]}const dy=w.fold?min(.004,yAt(feed,r[2])-yAt(rest,r[2])):0;put(r,f,[r[0],r[1]+dy,r[2]],w.col(s,c,0),w.col(s,c,1),[sd*w.at[0],s,1+c])}
  for(let i=0;i<w.n;i++)for(let j=0;j<w.m;j++){const a=base+i*(w.m+1)+j,c=a+w.m+1;sd>0?I.push(a,a+1,c,a+1,c+1,c):I.push(a,c,a+1,a+1,c,c+1)}
  if(b.kite){ // six spread fingers and one half of the forked tail
   for(let k=0;k<6;k++){const c0=k/6,c1=(k+.86)/6,a=flat(.795,c0,sd),d=flat(.795,c1,sd),L=[.2,.27,.29,.26,.2,.13][k]*1.0,dz=[-.02,.015,.05,.085,.115,.13][k],m=[(a[0]+d[0])/2+sd*L*.75,a[1]+.02,(a[2]+d[2])/2+dz*.75],e=[a[0]+sd*L,a[1]+.045,(a[2]+d[2])/2+dz],q=[a,d,[m[0],m[1],m[2]+.018],e,[m[0],m[1],m[2]-.02]].map((p,i)=>put(p,p,p,'#2a211d',i<2?'#cfc7ba':'#29221f',[sd*w.at[0],(abs(p[0])-w.at[0])/w.span,3]));const T=[0,1,2,0,2,4,4,2,3];for(let t=0;t<9;t+=3)sd>0?I.push(q[T[t]],q[T[t+1]],q[T[t+2]]):I.push(q[T[t]],q[T[t+2]],q[T[t+1]])}
   const q=[[0,.004,.15],[0,.004,.33],[sd*.075,.002,.4],[sd*.135,0,.44],[sd*.1,.002,.3]].map((p,i)=>put(p,p,p,i>1&&i<4?'#a5562a':'#b9622f',i===3?'#7a4a30':'#cf8250'));for(const T of[[0,1,2],[0,2,4],[4,2,3]])sd>0?I.push(q[T[0]],q[T[1]],q[T[2]]):I.push(q[T[0]],q[T[2]],q[T[1]])}}
 // ---- eyes and legs
 const e=b.eye;for(const sd of[1,-1]){const o=[[1,0,0],[0,1,0],[0,0,1],[0,-1,0],[0,0,-1]].map(d=>put(...[0,1,2].map(k=>[sd*(e[k][2]+d[0]*e[3]*.6),e[k][1]+d[1]*e[3],e[k][0]+d[2]*e[3]]),d[0]&&e[4]?'#050505':e[4]||'#070707',d[0]&&e[4]?'#050505':e[4]||'#070707'));for(const[a,c]of[[1,2],[2,3],[3,4],[4,1]])sd>0?I.push(o[0],o[c],o[a]):I.push(o[0],o[a],o[c])}
 if(b.legs){const[h,x,z,r,c]=b.legs;for(const sd of[1,-1]){const tri=L=>{const q=L.map(p=>put(p,[sd*.01,-.02,.05],p,c,c));I.push(q[0],q[1],q[2],q[0],q[2],q[1])},X=sd*x;for(let k=0;k<3;k++){const a=k*2.1,d=a+2.1,g=(t,y)=>[X+cos(t)*r,y,z+sin(t)*r];tri([g(a,0),g(d,0),g(a,h+.03)]);tri([g(d,0),g(d,h+.03),g(a,h+.03)])}for(const t of[-.6,0,.6])tri([[X-r,.004,z],[X+r,.004,z],[X+sin(t)*.034,.003,z-cos(t)*.036]])}}
 const g=new THREE.BufferGeometry(),at=(k,a,m=3)=>g.setAttribute(k,new THREE.Float32BufferAttribute(a,m)),nor=p=>{const t=new THREE.BufferGeometry();t.setAttribute('position',new THREE.Float32BufferAttribute(p,3));t.setIndex(I);t.computeVertexNormals();return t.attributes.normal};
 g.setIndex(I);g.setAttribute('normal',nor(P));g.setAttribute('nf',nor(F));at('position',P);at('pf',F);at('pk',K);at('color',A);at('c2',B);at('wg',W);g.userData.bars=!!w.bars;return GEO[kind]=g}
const HEAD=`attribute vec3 pf,pk,nf,c2,wg;attribute vec4 bw;attribute float bv;varying vec3 vC2,vWg;flat varying vec2 vPl;
vec2 wingAng(){float g=1.-smoothstep(0.,.35,bw.y);return vec2(bw.y*sin(bw.x)+.1+.07*g,bw.y*1.25*sin(bw.x-.95)-.02-.13*g)*bw.z;}\n`;
const NORM=`vec3 objectNormal=mix(normal,nf,bw.z);if(wg.z>.5){vec2 a=wingAng();float q=(wg.y<.42?a.x:a.y)*sign(wg.x);objectNormal.xy=mat2(cos(q),sin(q),-sin(q),cos(q))*objectNormal.xy;}\n`;
const POSE=`vec3 transformed=mix(mix(position,pk,bw.w),pf,bw.z);
if(wg.z>.5&&bw.z>0.){vec2 a=wingAng();float sd=sign(wg.x),sh=abs(wg.x),d=max(0.,abs(pf.x)-sh),e=d*min(1.,.42/max(wg.y,.001)),h=d-e;vec3 w=pf;w.x=sd*(sh+e*cos(a.x)+h*cos(a.y));w.y=pf.y+e*sin(a.x)+h*sin(a.y);
 w.z+=h*.35*max(0.,cos(bw.x))*min(1.,bw.y);transformed=mix(mix(position,pk,bw.w),w,bw.z);}
vC2=c2;vWg=wg;vPl=vec2(bv,bw.z);\n`;
const vs=(s,n)=>{s.vertexShader=HEAD+s.vertexShader.replace('#include <beginnormal_vertex>',n?NORM:'').replace('#include <begin_vertex>',POSE)};
/** one material per kind (they share the program): plumage, wing bars of the pigeon, pale underside of the kite */
const mats={};export function birdMaterial(kind){if(mats[kind])return mats[kind];const M=kind==='pigeon'?1:kind==='red_kite'?2:0,m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:kind==='swan'?.75:.82,side:THREE.DoubleSide});
 m.onBeforeCompile=s=>{vs(s,true);s.fragmentShader='varying vec3 vC2,vWg;flat varying vec2 vPl;\n'+s.fragmentShader.replace('#include <color_fragment>',`${M===2?'diffuseColor.rgb*=gl_FrontFacing?vColor.rgb:vC2;':'diffuseColor.rgb*=mix(vColor.rgb,vC2,vPl.x);'}
 if(!gl_FrontFacing&&vWg.z>.99)diffuseColor.rgb=min(vec3(.95),diffuseColor.rgb*1.9);
 if(vWg.z>.99){float s=vWg.y,c=vWg.z-1.;${M===1?`float f=vPl.y>.5?max(step(.52,c)*step(c,.64),step(.8,c)*step(c,.93))*step(s,.5):max(step(.5,s)*step(s,.575),step(.68,s)*step(s,.765))*step(.0,c);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.018,.02,.026),f*(1.-vPl.x));`:''}
  diffuseColor.rgb*=1.-.16*smoothstep(.55,1.,abs(fract(s*13.+c*.8)-.5)*2.)*smoothstep(.25,.6,c);}`)};m.customProgramCacheKey=()=>'bird'+M;return mats[kind]=m}
export const birdDepth=(()=>{let m;return()=>{if(m)return m;m=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,side:THREE.DoubleSide});m.onBeforeCompile=s=>vs(s,false);m.customProgramCacheKey=()=>'bird-depth';return m}})();
const PL={swan:[0,1],duck:[0,1],gull:[0,1],pigeon:[0,1,0]};
export default{id:'birds',provides:[...KINDS],variants:{swan:2,duck:2,gull:2,pigeon:3},
 /** a bird at rest for other modules: swan 0 white 1 cygnet, duck 0 drake 1 hen, gull 0 winter 1 summer; the third pigeon is pecking; the kite is in flight */
 make(kit,name,v=0){const g=birdGeometry(name).clone(),n=g.attributes.position.count,a=new Float32Array(n*4),p=new Float32Array(n).fill((PL[name]||[0])[v]||0);for(let i=0;i<n;i++){if(name==='red_kite')a[i*4+2]=1;if(name==='pigeon'&&v===2)a[i*4+3]=1}g.setAttribute('bw',new THREE.BufferAttribute(a,4));g.setAttribute('bv',new THREE.BufferAttribute(p,1));return{parts:[{geometry:g,material:birdMaterial(name),mat:'matte'}],dist:160}}};
