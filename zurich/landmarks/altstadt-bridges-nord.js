// Bahnhofbrücke and Walchebrücke; building also Rudolf-Brun-Brücke and Mühlesteg for altstadt-bridges-mitte.js.
import {DECKS} from './altstadt-bridges-data.js';
import {frame,body,rail,lamp,limb} from './altstadt-bridges-lib.js';
const PI=Math.PI;

/** resting and standing animals in stone, facing +z */
function beast(b,T,kind){const c='#c3beb0',L=(p,o={})=>limb(b,T,p,c,'stone',{n:Math.round(p.length*2.2),...o,seg:Math.min(9,o.seg||8)});
 if(kind==='lion'){L([[0,.42,-.95,.05],[0,.45,-.85,.3],[0,.46,-.45,.34],[0,.46,.05,.31],[0,.55,.45,.36],[0,.6,.7,.22],[0,.55,.82,.05]],{flat:.95,seg:14});L([[0,.75,.4,.3],[0,1.02,.52,.4],[0,1.17,.62,.33],[0,1.2,.76,.1]],{seg:14});L([[0,1.22,.6,.2],[0,1.2,.8,.21],[0,1.12,.98,.13],[0,1.1,1.05,.05]]);
  for(const s of[-1,1]){L([[s*.24,.5,.5,.17],[s*.25,.22,.68,.13],[s*.25,.11,1.0,.1],[s*.25,.1,1.28,.12],[s*.25,.09,1.38,.05]]);L([[s*.3,.55,-.62,.26],[s*.36,.35,-.35,.2],[s*.36,.13,-.42,.12],[s*.36,.1,-.1,.1],[s*.36,.08,.05,.05]]);b.sphere(s*.17,1.42,.66,.075,c,'stone',7)}L([[0,.45,-.95,.07],[.25,.2,-1.12,.05],[.5,.1,-.8,.05],[.55,.1,-.45,.09],[.55,.1,-.3,.02]])}
 else{const bull=kind==='bull';L([[0,1.0,-.95,.05],[0,1.02,-.86,.3],[0,1.02,-.5,.37],[0,.98,0,.38],[0,1.05,.45,bull?.46:.4],[0,1.05,.76,.28],[0,1,.88,.05]],{flat:.85,seg:14});
  if(bull){L([[0,1.12,.55,.36],[0,1.2,.85,.3],[0,1.2,1.05,.2]],{flat:.8});L([[0,1.36,1.0,.08],[0,1.28,1.1,.19],[0,1.05,1.28,.14],[0,.9,1.38,.11],[0,.86,1.42,.04]]);for(const s of[-1,1])L([[s*.12,1.38,1.08,.06],[s*.34,1.42,1.12,.05],[s*.42,1.58,1.2,.035],[s*.38,1.7,1.24,.01]],{ref:[0,0,1],seg:7})}
  else{L([[0,1.1,.45,.3],[0,1.4,.72,.24],[0,1.72,.9,.17],[0,1.88,1,.1]],{flat:.65});L([[0,1.95,.92,.04],[0,1.88,1.0,.15],[0,1.66,1.18,.1],[0,1.5,1.32,.08],[0,1.46,1.36,.03]],{flat:.75});L([[0,1.36,.35,.03],[0,1.62,.62,.08],[0,1.95,.88,.04]],{flat:.4,seg:7});for(const s of[-1,1])b.cone(s*.07,1.97,.96,.035,.15,c,'stone',5)}
  for(const s of[-1,1]){const d=s*.1;L([[s*.19,.95,.55,.17],[s*.19,.62,.58+d,.1],[s*.19,.36,.6+d,.07],[s*.19,.1,.58+d,.065],[s*.19,0,.62+d,.09]]);L([[s*.2,1,-.65,.26],[s*.2,.68,-.62-d,.14],[s*.2,.46,-.8-d,.08],[s*.2,.1,-.76-d,.065],[s*.2,0,-.71-d,.09]])}
  b.box(0,0,-.05,.24,.62,.9,'#b2ad9f','stone');L([[0,1.2,-.95,.05],[0,.95,-1.05,.05],[0,.45,-1.03,.07],[0,.35,-1.0,.02]])}}

/** the two old-town bridges (part 'mitte') or the two at the station (part 'nord'), around X0,Z0 */
export function build(kit,part,X0,Z0){const b=new kit.Builder(),T=kit.THREE,r=kit.rng('limmatbruecken'),out=[];
 b.at(-X0,0,-Z0,0,()=>{
  const face=(F,k)=>Math.atan2(F.nx*k,F.nz*k);
  if(part==='mitte'){// Rudolf-Brun-Brücke: flat stone-clad arches, low over the water
   const F=frame(DECKS.brun,[320,-150.2],[400,-145.9]),s0=1,s1=F.L-1.2;
   body(b,kit,F,{s0,s1,spans:3,pier:2.6,spring:.05,crown:.62,shape:2.2,ashlar:true,nose:1.4,n:20,seed:'brun',cols:['#adaba4','#a8a69f','#b2b0a8','#a5a39b'],cap:'#bfbdb5'});rail(b,kit,F,{s0,s1,kind:'iron',col:'#2b3436',stone:6});
   const n=Math.round((s1-s0)/2.2);for(const i of[6,18,30])for(const k of[-1,1]){const e=F.edge(s0+(s1-s0)*i/n,k),p=F.W(s0+(s1-s0)*i/n,e[0]+k*.23,e[1]+1.3);lamp(b,...p,face(F,k),{h:3.5,arms:2})}}
  if(part==='mitte'){// Mühlesteg: slim steel footbridge, its netting heavy with padlocks
   const F=frame(DECKS.muhle,[345,-289],[422.4,-273.4]),s0=.5,s1=F.L-.5,o={s0,s1,ext:[.2,.2]};
   body(b,kit,F,{...o,spans:5,pier:.7,haunch:.62,crown:.5,shape:4,nose:.25,round:true,n:8,cols:['#59666a','#8d8b84','#59666a','#59666a'],cap:'#4d595c',under:'#4a5558',mat:'paint',lip:.18});rail(b,kit,F,{...o,kind:'net',h:1.12,step:2,inset:.06,col:'#596568'});
   const k1=new kit.Builder();k1.box(0,-.058,0,.05,.045,.022,'#ffffff','metal').box(-.015,-.014,0,.006,.034,.006,'#dddddd','metal').box(.015,-.014,0,.006,.034,.006,'#dddddd','metal').box(0,.019,0,.036,.006,.006,'#dddddd','metal');
   const N=640,m=new T.InstancedMesh(k1.geometries().metal,kit.MAT.metal,N),M=new T.Matrix4(),q=new T.Quaternion(),e3=new T.Euler(),C=new T.Color(),COL=['#c9a04a','#b88d3c','#d3b160','#9aa0a3','#b4b9bb','#b32f35','#2f5fa8','#c65b8e','#2f7d57','#c9a04a','#7a4a2a','#8b8f92'];
   for(let i=0;i<N;i++){const c=[.18,.36,.5,.67,.84][Math.floor(r()*5)],t=Math.max(.02,Math.min(.98,c+(r()+r()+r()-1.5)*.1)),s=s0+(s1-s0)*t,k=r()<.5?-1:1,e=F.edge(s,k),j=1+Math.floor((1-r()*r())*6.99),p=F.W(s,e[0]+k*.14-k*(.012+r()*.03),e[1]+.14+1.12*j/8-.012);e3.set((r()-.5)*.3,face(F,-k)+(r()-.5)*.9,(r()-.5)*.6);m.setMatrixAt(i,M.compose(new T.Vector3(p[0]-X0,p[1],p[2]-Z0),q.setFromEuler(e3),new T.Vector3(1,1,1).multiplyScalar(1+r()*.9)));m.setColorAt(i,C.set(COL[Math.floor(r()*COL.length)]))}
   m.computeBoundingSphere();out.push(m);
   for(let i=0;i<8;i++){const s=s0+(s1-s0)*(i+.5)/8,k=i%2?1:-1,e=F.edge(s,k),p=F.W(s,e[0]+k*.14,e[1]+.14);lamp(b,...p,0,{h:3.3,globe:true,col:'#4d595c'})}}
  if(part==='nord'){// Bahnhofbrücke: broad flat girders for trams and cars
   const F=frame(DECKS.bahnhof,[345,-431],[420.5,-422.5]),s0=1,s1=F.L-1;
   body(b,kit,F,{s0,s1,spans:4,pier:1.6,haunch:1.5,crown:.8,shape:2,nose:1,round:true,n:14,cols:['#aaa9a3','#999890'],cap:'#b9b8b1',paving:'#77767a',lip:.42});rail(b,kit,F,{s0,s1,kind:'tube',h:1.08,col:'#55636a',step:1.9});
   for(let i=0;i<4;i++)for(const k of[-1,1]){const s=s0+(s1-s0)*(i+.5)/4,e=F.edge(s,k),p=F.W(s,e[0]+k*.2,e[1]+.14);b.at(...p,face(F,-k),()=>b.cyl(0,0,0,.1,.055,7.4,'#6a7478','metal',8).tube([[0,7.3,0],[0,7.6,.4],[0,7.65,1.5]],.04,'#6a7478','metal',6,true).box(0,7.56,1.6,.24,.1,.7,'#6a7478','metal').box(0,7.53,1.6,.18,.03,.6,'#ffe9c4','glow'))}}
  if(part==='nord'){// Walchebrücke: a level slab on slim piers, stone beasts keeping watch at its four corners
   const F=frame(DECKS.walche,[308.5,-601.5],[361,-617]),s0=1,s1=F.L-3.5,ext=[3,.35];
   body(b,kit,F,{s0,s1,ext,spans:3,pier:1.3,haunch:1.15,crown:.7,shape:2.4,nose:.9,round:true,cols:['#b1aea4','#a19e94'],cap:'#bfbcb2',lip:.4});rail(b,kit,F,{s0:s0+1.2,s1:s1-1.2,ext,kind:'iron',h:1.02,col:'#38464a'});
   [['lion',s0,-1],['bull',s0,1],['horse',s1,-1],['lion',s1,1]].forEach(([w,s,k])=>{const e=F.edge(s,k),p=F.W(s,e[0]+k*(ext[k<0?0:1]+.75),e[1]);b.at(p[0],p[1],p[2],Math.atan2(F.ux,F.uz)+(s===s0?PI:0),()=>{b.box(0,-4.5,0,1.7,4.6,3.1,'#a9a69c','stone').box(0,.1,0,1.5,1.45,2.9,'#b6b3a8','stone').box(0,1.55,0,1.7,.16,3.1,'#c2bfb4','stone');b.at(0,1.71,0,0,()=>beast(b,T,w),1.12)})});
   for(const t of[.25,.5,.75])for(const k of[-1,1]){const s=s0+(s1-s0)*t,e=F.edge(s,k),p=F.W(s,e[0]+k*(ext[k<0?0:1]-.12),e[1]+.14);lamp(b,...p,0,{h:4.2,globe:true})}}
 });
 const G=b.build();out.forEach(m=>G.add(m));return G}

export default{id:'altstadt-bridges-nord',name:'Bahnhofbrücke',x:368,z:-500,y:0,radius:900,build:(ctx,kit)=>build(kit,'nord',368,-500)};
