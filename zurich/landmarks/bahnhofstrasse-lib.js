// Shared workshop for the Bahnhofstrasse: stone shop fronts with dressed windows, flags, awnings, signs, clocks.
// Fronts stand in the local frame of a wall: x along it, z out to the street, y = 0 the pavement.
import * as THREE from 'three';
const SERIF='"Didot","Bodoni MT","Playfair Display",Georgia,serif',SANS='"Helvetica Neue",Arial,sans-serif';
/** all shop signs of one part share one picture and one mesh */
class Signs{constructor(){this.l=[]}
 add(b,str,x,y,z,size,o={}){this.l.push({str,m:b.m.clone().multiply(new THREE.Matrix4().makeTranslation(x,y,z)),size,...o})}
 mesh(kit){const R=96,W=2048,c=document.createElement('canvas'),g=c.getContext('2d'),n=this.l.length;c.width=W;c.height=Math.ceil(n/2)*R;const P=[],T=[],N=[],v=new THREE.Vector3();g.textBaseline='middle';g.textAlign='center';
  this.l.forEach((s,i)=>{const cx=i%2*W/2+W/4,cy=(i>>1)*R+R/2;g.font=`${s.sans?700:600} 62px ${s.sans?SANS:SERIF}`;try{g.letterSpacing=s.sp??'5px'}catch{}g.fillStyle=s.color||'#e2bd6a';const w=Math.min(g.measureText(s.str).width+16,W/2-8);g.fillText(s.str,cx,cy+4,W/2-20);
   const k=s.size/45,hw=w*k/2,hh=R*k/2,u0=(cx-w/2)/W,u1=(cx+w/2)/W,v0=1-(cy+R/2)/c.height,v1=1-(cy-R/2)/c.height,q=[[-hw,-hh,u0,v0],[hw,-hh,u1,v0],[hw,hh,u1,v1],[-hw,hh,u0,v1]];const nn=new THREE.Vector3(0,0,1).transformDirection(s.m);
   for(const j of[0,1,2,0,2,3]){v.set(q[j][0],q[j][1],0).applyMatrix4(s.m);P.push(v.x,v.y,v.z);T.push(q[j][2],q[j][3]);N.push(nn.x,nn.y,nn.z)}});
  const G=new THREE.BufferGeometry(),A=(k,a,n)=>G.setAttribute(k,new THREE.BufferAttribute(new Float32Array(a),n));A('position',P,3);A('uv',T,2);A('normal',N,3);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
  return new THREE.Mesh(G,kit.patch(new THREE.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:.45,polygonOffset:true,polygonOffsetFactor:-2}),{emit:'totalEmissiveRadiance+=diffuseColor.rgb*(.12+uNight*1.3);'}))}}

const both=(b,q,c,m)=>b.face(q,c,m).face([...q].reverse(),c,m);
/** flag hanging from a slanted pole over the pavement, seen by everyone who rides along the street */
export function flag(b,x,y,z,kind,c1,c2){const A=[y,z],B=[y+1.35,z+2.5];b.tube([[x,...A],[x,B[0],B[1]]],.032,'#e6e1d4','paint',6).sphere(x,B[0]+.03,B[1]+.04,.07,'#d9ad4a','gold',8).box(x,y-.16,z-.06,.16,.34,.14,'#4c4a44','metal');
 const p=(u,v)=>{const k=.24+u*.74;return[x+Math.sin(u*6+v*3)*.07*(v+.15),A[0]+(B[0]-A[0])*k-v*2.1,A[1]+(B[1]-A[1])*k]},cell=(u0,v0,u1,v1,c)=>b.face([p(u0,v0),p(u1,v0),p(u1,v1),p(u0,v1)],c,'leaf');
 if(kind==='ch'){const g=[0,.18,.4,.6,.82,1],h=[.0,.18,.4,.6,.82,1];for(let i=0;i<5;i++)for(let j=0;j<5;j++)cell(g[i],h[j]*.9,g[i+1],h[j+1]*.9,(i===2&&j>0&&j<4)||(j===2&&i>0&&i<4)?'#f6f3ee':'#d0202b')}
 else if(kind==='zh'){const n=5;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const q=[p(i/n,j/n),p((i+1)/n,j/n),p((i+1)/n,(j+1)/n),p(i/n,(j+1)/n)],w='#f4f2ec',l='#1f6db8';if(i===j){b.face([q[0],q[1],q[2]],w,'leaf').face([q[0],q[2],q[3]],l,'leaf')}else b.face(q,i>j?w:l,'leaf')}}
 else for(let i=0;i<4;i++)for(let j=0;j<3;j++)cell(i/4,j/3,(i+1)/4,(j+1)/3,j===1?c2:c1)}

// ---------------------------------------------------------------- what lies in the windows. w = free width; floor of the display at y=0, back at z=0, .42 deep
const SKIN='#8f8577',mannequin=(b,x,c,o={})=>b.at(x,0,.2,o.ry||0,()=>{b.cyl(0,0,0,.17,.17,.03,'#77736a','glow',12).cyl(0,.03,0,.015,.015,.8,'#8d8a80','metal',6);
 if(o.coat)b.lathe(0,.5,0,[[.21,0],[.17,.45],[.2,.75],[.19,.92],[.07,1.02]],c,'glow',12).box(0,.62,.165,.03,.75,.02,'#2a2620','glow');else b.lathe(0,.42,0,[[.31,0],[.2,.4],[.11,.6],[.15,.82],[.13,.98],[.05,1.03]],c,'glow',12);
 b.cyl(0,1.5,0,.045,.04,.12,SKIN,'glow',8);b.at(0,1.7,0,0,()=>b.sphere(0,0,0,.1,SKIN,'glow',10),[.85,1.2,1]);for(const s of[-1,1])b.tube([[s*.17,1.4,0],[s*.27,1.12,.02],[s*(o.coat?.24:.16),.92,.12]],.036,o.coat?c:SKIN,'glow',6)}),
bag=(b,x,y,z,s,c)=>b.at(x,y,z,.12,()=>{b.slab([[-.17,0],[.17,0],[.13,.22],[-.13,.22]],.05,.1,c,'glow')._ring(0,.22,0,.075,.011,c,'glow',12,Math.PI).box(0,.14,.055,.04,.05,.012,'#d9ad4a','gold')},s),
watch=(b,x,y,z,c,f='#a9a496')=>b.at(x,y,z,0,()=>{b.cyl(0,0,0,.055,.045,.09,'#5b5348','glow',8);b.at(0,.13,.01,0,()=>{b._ring(0,0,0,.055,.012,c,'gold',14);b.at(0,0,0,0,()=>b.cyl(0,-.006,0,.052,.052,.012,f,'glow',10),1,Math.PI/2)}).box(0,.07,.01,.045,.14,.012,'#3a261b','glow')},1,-.25);
const SHOW={
 watch(b,w,r){const c=['#4a5a52','#5a3a3a','#3c4a62'][r()*3|0];b.box(0,0,.12,w*.8,.32,.24,c,'glow').box(0,.32,.09,w*.5,.3,.18,c,'glow');for(let i=0;i<5;i++)watch(b,(i-2)*w*.17,.32+(Math.abs(i-2)<1.4?.3:0),.14,i%2?'#c9ccd0':'#dcb050',i%2?'#2a3c55':'#a9a496');
  b.at(0,1.62,.1,0,()=>{b.at(0,0,-.03,0,()=>b.cyl(0,0,0,.4,.4,.05,'#a39c86','glow',24),1,Math.PI/2);b._ring(0,0,0,.42,.035,'#dcb050','gold',24);for(let k=0;k<12;k++)b.at(0,0,.025,0,()=>b.box(0,.3,0,.022,.06,.01,'#2a2620','glow'),1,0,k*Math.PI/6);for(const[a,l]of[[.96,.2],[-1.05,.28]])b.at(0,0,.03,0,()=>b.box(0,-.03,0,.024,l,.012,'#1c1a18','glow'),1,0,a)});},
 choc(b,w,r){for(let k=0;k<3;k++)for(let i=0;i<3-k;i++){const c=['#7a2230','#8a6a2c','#3f5a4a','#6a4a72'][(i+k)%4],x=-w*.24+(i-(2-k)/2)*.34;b.box(x,k*.24,.2,.3,.22,.26,c,'glow').box(x,k*.24,.335,.045,.222,.012,'#dcb050','gold').box(x,k*.24+.1,.335,.302,.035,.012,'#dcb050','gold')}
  b.cyl(w*.25,0,.2,.05,.03,.5,'#a89a80','glow',8).cyl(w*.25,.5,.2,.24,.24,.03,'#a89a80','glow',14);for(let k=0;k<4;k++)for(let i=0;i<6-k*2+(k===3);i++){const a=i*6.283/Math.max(1,6-k*2),R=.15-k*.05;b.sphere(w*.25+Math.sin(a)*R,.58+k*.09,.2+Math.cos(a)*R,.055,k%2?'#a07a4c':'#4a2a1a','glow',6)}
  b.box(0,1.3,.06,w*.62,.62,.05,'#5a3320','glow');for(let i=0;i<5;i++)for(let j=0;j<3;j++)b.box((i-2)*w*.118,1.34+j*.19,.095,w*.1,.15,.03,'#6b3e27','glow')},
 fashion(b,w,r){const C=['#8f2f36','#2f4766','#a88b57','#4f6350','#77707a','#9a5f3a'];const k=r()*6|0;mannequin(b,-w*.24,C[k],{ry:.3});mannequin(b,w*.2,C[(k+2)%6],{ry:-.25,coat:1});bag(b,0,.0,.28,1,C[(k+3)%6])},
 bags(b,w,r){const C=['#8a4f28','#7a2230','#2f3e4c','#a0834e','#4a5a3c','#8f6a6a'];for(let i=0;i<3;i++){const h=.25+((i*2+1)%3)*.32,x=(i-1)*w*.3;b.box(x,0,.2,.46,h,.34,'#8d8474','glow');bag(b,x,h,.2,1.25,C[(i+(r()*6|0))%6])}b.box(0,1.62,.12,w*.82,.03,.22,'#8d8474','glow');for(let i=0;i<4;i++)bag(b,(i-1.5)*w*.2,1.65,.14,.95,C[(i+(r()*5|0))%6])},
 jewel(b,w,r){for(let i=0;i<3;i++){const h=.35+(i===1)*.3,x=(i-1)*w*.29;b.cyl(x,0,.2,.16,.16,h,'#5c4b58','glow',14);b.at(x,h,.2,0,()=>{b.lathe(0,0,0,[[.1,0],[.17,.12],[.15,.24],[.055,.33],[.05,.48],[.001,.5]],'#3a3036','glow',12);b._ring(0,.25,.045,.105,.012,'#dcb050','gold',16).sphere(0,.15,.165,.028,['#3f7f6a','#8f2f46','#3f5f9f'][i],'glow',6)},[1,1,.8],0)}b.box(0,1.75,.05,w*.7,.02,.03,'#dcb050','gold')},
 toys(b,w,r){b.at(-w*.24,0,.2,.2,()=>{const c='#8a5e34';b.at(0,.27,0,0,()=>b.sphere(0,0,0,.2,c,'glow',12),[1,1.25,.8]).sphere(0,.62,0,.16,c,'glow',12).sphere(0,.58,.13,.07,'#a88458','glow',8).sphere(0,.61,.19,.022,'#1a1412','glow',6);for(const s of[-1,1])b.sphere(s*.12,.75,0,.055,c,'glow',8).sphere(s*.16,.07,.14,.085,c,'glow',8).sphere(s*.2,.36,.08,.065,c,'glow',8).sphere(s*.055,.66,.145,.016,'#1a1412','glow',6)},1.15);
  for(let i=0;i<4;i++)b.box(w*(-.02+i*.12),.07,.24,.2,.17-(i===3)*.05,.16,['#1f5a96','#9a9484','#1f5a96','#9a2a2a'][i],'glow').cyl(w*(-.02+i*.12),.02,.32,.03,.03,.02,'#222','glow',8);b.box(w*.18,1.02,.14,w*.5,.03,.24,'#8d8474','glow');for(let i=0;i<4;i++)b.at(w*(.0+i*.12),1.05,.14,i,()=>b.box(0,0,0,.14,.14,.14,['#9a2a2a','#a98a2c','#2f6a4a','#2f4f8a'][i],'glow'));b.box(w*.18,1.19,.14,.14,.14,.14,'#a98a2c','glow')},
 travel(b,w,r){b.cyl(0,0,.2,.2,.05,.3,'#5a4030','glow',12).sphere(0,.78,.21,.36,'#2f5f8f','glow',18)._ring(0,.78,.21,.4,.018,'#dcb050','gold',24);for(const[x,y,s]of[[-.08,.9,.12],[.1,.68,.13],[.02,.8,.09]])b.at(x,y,.46,0,()=>b.sphere(0,0,0,s,'#7f8a52','glow',8),[1,1.1,.45]);b.box(-w*.32,0,.2,.42,.32,.2,'#7a4a28','glow').box(w*.32,0,.2,.4,.5,.2,'#3a4a52','glow')}};

// thin rings with few triangles, and no triangles that look into the wall
const Ring=(K)=>class extends K{_ring(x,y,z,r,t,c,m,seg=12,arc=Math.PI*2){return this.geo(new THREE.TorusGeometry(r,t,4,Math.min(seg,r>.3?24:10),arc),c,m,new THREE.Matrix4().makeTranslation(x,y,z))}};
function cull(b,from){const w=new THREE.Vector3(0,0,1).transformDirection(b.m);for(const k in b.p){if(k==='leaf'||k==='pane')continue;const lim=k==='glow'?-.25:-.8;for(let i=from[k]||0;i<b.p[k].length;i++){const g=b.p[k][i],p=g.attributes.position.array,keep=[];if(k==='glow'&&g.attributes.color){const c=g.attributes.color.array;for(let q=0;q<c.length;q++)c[q]*=.6}for(let t=0;t<p.length/9;t++){const o=t*9,ax=p[o+3]-p[o],ay=p[o+4]-p[o+1],az=p[o+5]-p[o+2],bx=p[o+6]-p[o],by=p[o+7]-p[o+1],bz=p[o+8]-p[o+2],nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx,l=Math.hypot(nx,ny,nz);if(l>1e-7&&(nx*w.x+nz*w.z)/l>lim)keep.push(t)}
 if(keep.length*9<p.length)for(const n in g.attributes){const a=g.attributes[n],s=a.itemSize*3,q=new a.array.constructor(keep.length*s);keep.forEach((t,j)=>q.set(a.array.subarray(t*s,t*s+s),j*s));g.setAttribute(n,new THREE.BufferAttribute(q,a.itemSize,a.normalized))}}b.p[k]=b.p[k].filter(g=>g.attributes.position.count)}}

/** one house front. o: L width, H height, up storeys above the shop, kind, name, style 'post'|'arch'|'iron'|'gothic', c stone, tr trim, aw awning colour, flags[], bal, pil, ped, pair, house (name carved above the shop) */
export function front(b,S,o,r){const{L,H=17,kind='fashion',style='post',c='#d5cdbb',tr='#e2dccd',metal='#3b3832',up=4,name,aw,D=.62}=o,G=o.G||4.7,n=Math.max(2,Math.round(L/(o.bay||3.6))),bw=L/n,X=i=>-L/2+bw*(i+.5),door=o.door??(n>>1),bank=kind==='bank',back={watch:'#5d5138',choc:'#7a5f3a',fashion:'#7d6b4c',bags:'#6f5b3c',jewel:'#54465a',toys:'#74643a',travel:'#4d5c5e',bank:'#5f5036'}[kind];
 const pw=style==='iron'?.24:style==='post'?.5:.66,w=bw-pw,sill=bank?1.05:.42,top=style==='gothic'||style==='arch'?G-1.05:G-.95;
 // ---- ground floor
 b.box(0,-.6,.03,L,.62,.1,c,'stone');
 if(style==='arch'||style==='gothic'){const O=[[-L/2,-.7],[L/2,-.7],[L/2,G],[-L/2,G]],hs=[];for(let i=0;i<n;i++){const a=w/2,x=X(i),q=[[x+a,-.6],[x-a,-.6]],sp=style==='arch'?G-.55-Math.min(a*.62,1.5):G-1.75,rise=G-.55-sp;for(let k=0;k<=12;k++){const t=k/12*2-1,y=style==='arch'?Math.sqrt(1-t*t):1-Math.pow(Math.abs(t),1.6)*1;q.push([x+t*a,sp+y*rise])}hs.push(q);if(style==='arch')b.box(x,G-.62,D-.02,.34,.5,.14,tr,'stone')}b.slab(O,D+.02,.34,c,'stone',hs);for(let i=0;i<=n;i++)b.box(-L/2+bw*i,-.7,D/2-.02,pw*.8,G+.6,D*.92,c,'stone')}
 else for(let i=0;i<=n;i++){const x=Math.max(-L/2+pw/2,Math.min(L/2-pw/2,-L/2+bw*i));b.box(x,-.7,D/2-.05,pw,G+.7,D+.1,style==='iron'?metal:c,style==='iron'?'paint':'stone');if(style==='post')b.box(x,-.7,D/2,pw+.1,1.2,D+.12,'#6d6a63','stone').box(x,top-.16,D/2,pw+.12,.16,D+.14,tr,'stone')}
 for(let i=0;i<n;i++){const x=X(i),d=i===door;b.at(x,0,0,0,()=>{
  if(bank&&!d){b.box(0,-.6,D-.3,w,sill+.6,.2,c,'stone').box(0,sill,.06,w,top-sill,.05,'#3d4a50','glass').box(0,sill,D-.22,w+.04,.09,.34,tr,'stone');for(let k=0;k<6;k++)b.box((k-2.5)*w/6,sill+.1,D-.2,.028,top-sill-.12,.028,'#8a6a3a','metal');for(const y of[.5,1.5])b.box(0,sill+y,D-.2,w,.04,.04,'#8a6a3a','metal');return}
  b.box(0,sill,.03,w+.06,top-sill+(style==='arch'||style==='gothic'?1:0),.05,d?'#4a4439':back,'glow');
  if(d){b.box(0,-.6,.3,w,.64,.7,'#8a857a','stone');for(const s of[-1,1]){b.box(s*w*.25,.04,.16,w*.46,2.75,.05,bank?'#5d4526':'#2c3a40',bank?'metal':'glass');b.box(s*w*.25,.04,.2,w*.48,.22,.06,'#8a6a3a','metal').tube([[s*.1,.75,.27],[s*.1,1.75,.27]],.022,'#d9ad4a','gold',6)}b.box(0,2.8,.2,w,.14,.14,'#8a6a3a','metal').box(0,2.94,.12,w,top-2.94,.05,'#6d6048','glow').box(0,.04,.2,.05,2.76,.09,'#8a6a3a','metal');for(let k=-1;k<2;k++)b.box(k*w/3.2,2.94,.18,.04,top-2.94,.05,'#8a6a3a','metal')}
  else{b.box(0,-.6,D/2-.05,w,sill+.6,D-.14,'#4b4943','stone').box(0,top-.14,D-.3,w,.05,.1,'#c9a878','glow');b.at(0,sill,.06,0,()=>SHOW[kind](b,Math.min(w,2.9),r));
   const g=D-.13,m=style==='iron'?metal:'#6e5836';b.box(0,sill,g-.01,w,.07,.09,m,'metal').box(0,top-.07,g-.01,w,.07,.09,m,'metal').box(0,top-.62,g,w,.045,.05,m,'metal');for(const s of[-1,1])b.box(s*(w/2-.03),sill,g,.06,top-sill,.08,m,'metal');b.face([[-w/2,sill,g],[w/2,sill,g],[w/2,top,g],[-w/2,top,g]],'#9fb2b8','pane')}
  if(aw&&!d){const y=top+.02,q=w/2+.12;both(b,[[-q,y-.75,D+1.25],[q,y-.75,D+1.25],[q,y,D+.04],[-q,y,D+.04]],aw,'matte');for(const s of[-1,1])both(b,[[s*q,y-.75,D+1.25],[s*q,y,D+.04],[s*q,y-.75,D+.04]],aw,'matte');const N=8;both(b,[[-q,y-.96,D+1.26],[q,y-.96,D+1.26],[q,y-.75,D+1.26],[-q,y-.75,D+1.26]],aw);b.face([[-q,y-.91,D+1.27],[q,y-.91,D+1.27],[q,y-.88,D+1.27],[-q,y-.88,D+1.27]],'#ece6d6');for(let k=0;k<N;k++){const a=-q+2*q*k/N,e=2*q/N;both(b,[[a,y-.96,D+1.26],[a+e*.5,y-1.03,D+1.26],[a+e,y-.96,D+1.26]],aw)}}
 })}
 if(style==='post'||style==='iron'){b.box(0,top,D/2,L-.02,G-top,D+.04,o.fas||(style==='iron'?metal:'#2d2b28'),style==='iron'?'paint':'stone')}
 const sg=o.size||.4,long=n>6?[-L*.3,0,L*.3]:[0];if(name)for(const x of long)S.add(b,name,x,style==='arch'||style==='gothic'?G+.42:top+.46,style==='arch'||style==='gothic'?.47+(style==='gothic'?.03:0):D/2+D/2+.05,sg,{color:o.col||(style==='arch'||style==='gothic'?'#3a3022':undefined),sans:o.sans});
 const cut=style==='arch'||style==='gothic'?G+.95:G;b.box(0,G,.02+D/2,L+.02,.14,D+.22,tr,'stone').box(0,G+.14,D/2,L,.1,D+.02,tr,'stone');if(cut>G)b.box(0,G+.2,.12,L,cut-G,.62,c,'stone').box(0,cut+.1,.16,L,.12,.76,tr,'stone');
 // ---- storeys above, as one stone wall with real openings
 const y0=cut+.2,sh=(H-.55-y0)/up,O=[[-L/2,cut],[L/2,cut],[L/2,H-.2],[-L/2,H-.2]],hs=[],pair=o.pair&&bw>3,iw=style==='iron'?bw-.34:pair?(bw-1.35)/2:Math.min(1.6,bw*.42),wh=j=>style==='iron'?sh-.72:Math.min(sh*.66,2.25)*(j===up-1&&up>3?.88:1);
 for(let i=0;i<n;i++)for(let j=0;j<up;j++)for(const s of pair?[-1,1]:[0]){const x=X(i)+s*(iw/2+.14),y=y0+j*sh+(style==='iron'?.42:sh*.17),h=wh(j),a=iw/2,ar=(o.arch===j)||(o.arch==='top'&&j===up-1),q=[[x+a,y],[x-a,y]];
  if(ar)for(let k=0;k<=8;k++){const t=Math.PI*(1-k/8);q.push([x+Math.cos(t)*a,y+h-a*.7+Math.sin(t)*a*.7])}else q.push([x-a,y+h],[x+a,y+h]);hs.push(q);
  b.face([[x-a,y,.1],[x+a,y,.1],[x+a,y+h,.1],[x-a,y+h,.1]],'#34444c','glass');const f=style==='iron'?metal:o.frame||'#ebe7dc',m=style==='iron'?'paint':'matte',mull=style==='iron'?3:1;for(let k=1;k<=mull;k++)b.box(x-a+iw*k/(mull+1),y,.13,.06,h,.06,f,m);b.box(x,y+h*.68,.13,iw,.06,.06,f,m);
  if(style!=='iron'){b.box(x,y-.14,.42,iw+.3,.13,.26,tr,'stone');if(!ar&&j<up-1)b.box(x,y+h+.08,.42,iw+.36,.13,.24,tr,'stone');if(o.ped&&j===0&&!ar)b.at(x,y+h+.21,.36,0,()=>b.slab([[-iw/2-.24,0],[iw/2+.24,0],[0,.42]],.2,.2,tr,'stone'))}}
 b.slab(O,.36,.42,style==='iron'?metal:c,style==='iron'?'paint':'stone',hs);
 if(style==='iron')for(let j=1;j<up;j++)b.box(0,y0+j*sh-.2,.37,L,.34,.1,o.fas||'#c9c1ad','stone');
 else for(const j of o.bands||[1,up-1])if(j<up)b.box(0,y0+j*sh-.12,.33,L,.14,.2,tr,'stone');
 if(o.pil)for(let i=0;i<=n;i+=1){const x=Math.max(-L/2+.24,Math.min(L/2-.24,-L/2+bw*i)),e=H-.75;b.box(x,cut+.1,.4,.46,e-cut-.1,.16,c,'stone').box(x,cut+.1,.43,.56,.5,.2,tr,'stone').box(x,e-.42,.43,.58,.42,.24,tr,'stone')}
 b.box(0,H-.55,.36,L,.36,.36,tr,'stone').box(0,H-.2,.42,L+.02,.2,1,tr,'stone').box(0,H,.42,L+.02,.09,1.12,c,'stone');for(let k=0,N=Math.floor(L/.9);k<N;k++)b.box(-L/2+(k+.5)*L/N,H-.38,.68,.28,.18,.32,tr,'stone');
 for(const i of o.bal||[]){const x=X(i),y=y0+.08*sh,W=Math.min(bw-.3,2.7);b.box(x,y-.16,.72,W,.18,.95,tr,'stone');for(const s of[-1,1])b.box(x+s*W*.34,y-.62,.6,.2,.48,.5,tr,'stone');b.railing([[x-W/2,y+.02,.4],[x-W/2,y+.02,1.15],[x+W/2,y+.02,1.15],[x+W/2,y+.02,.4]],.95,'#2c2f30',.42,1)}
 (o.flags||[]).forEach((f,k)=>{const m=o.flags.length,i=Math.round((k+.5)*n/m);flag(b,Math.max(-L/2+.3,Math.min(L/2-.3,-L/2+bw*i)),y0+sh*.32,.42,...(Array.isArray(f)?f:[f]))});
 if(o.green!==false&&!bank)for(const s of[-1,1]){const x=X(door)+s*(bw/2);b.box(x,0,D+.42,.5,.5,.5,'#3d4042','stone').cyl(x,.5,D+.42,.025,.025,.55,'#5a4632','wood',6).sphere(x,1.15,D+.42,.29,'#2f5a2c','leaf',9).sphere(x,.62,D+.42,.2,o.gc||'#4b6b38','leaf',7)}
 if(o.house)S.add(b,o.house,0,H-1.05+.02,.39,.34,{color:'#4a4335',sp:'9px'})}

/** post clock with a dial to each side, showing the time of the ride */
export function postClock(b,x,y,z,ry){b.at(x,y,z,ry,()=>{b.lathe(0,-.2,0,[[.26,0],[.26,.45],[.16,.6],[.13,.85],[.075,1],[.065,3.1],[.12,3.2],[.05,3.3]],'#24352f','paint',14)._ring(0,1.05,0,.09,.02,'#caa04a','gold',14);b.at(0,3.62,-.13,0,()=>b.cyl(0,0,0,.52,.52,.26,'#24352f','paint',28),1,Math.PI/2);b.cone(0,4.12,0,.09,.28,'#caa04a','gold',8);
 b.clock(0,3.62,.15,.46,{face:'#f3f0e4',mark:'#15181a',hand:'#15181a',roman:false});b.at(0,3.62,0,Math.PI,()=>b.clock(0,0,.15,.46,{face:'#f3f0e4',mark:'#15181a',hand:'#15181a',roman:false}))})}

/** houses: [x,z,ry,L,ground,options] */
export function street(kit,ctx,mod,houses,more){const b=new(Ring(kit.Builder))(),S=new Signs();houses.forEach(([x,z,ry,L,g,o],i)=>{b.at(x-mod.x+Math.sin(ry)*.14,g,z-mod.z+Math.cos(ry)*.14,ry,()=>{const n={};for(const k in b.p)n[k]=b.p[k].length;front(b,S,{L:L-.04,...o},kit.rng(mod.id+i));cull(b,n)})});b.at(-mod.x,0,-mod.z,0,()=>more?.(b,S));const G=b.build();if(S.l.length)G.add(S.mesh(kit));return G}
