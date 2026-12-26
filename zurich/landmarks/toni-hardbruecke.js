// The Hardbrücke (1972): what the engine's bare deck lacks. Concrete edges with rails, box girders, piers, noise walls, lamps, and the S-Bahn station beneath with its stairs. Positions from the map and the federal height survey.
import {PAR,CEN,PLAT,PIER,LAMP,MED} from './toni-data.js';import {LIFTED} from './toni-deck.js';import {path,sweep,rect} from './toni-lib.js';
const X=-1480,Z=-1480,h=(q,i)=>LIFTED?q[i]:q[i+1];                     // survey height or the map's
const D=[.944,.33],uv=(u,v)=>[-1560+u*D[0]-v*D[1],-1330+u*D[1]+v*D[0]];
// stairs: platform, side of the bridge they come down on
const STAIR=PLAT.flatMap((P,k)=>[-1,1].map(s=>{const on=P.filter(q=>q[5]!==undefined);if(!on.length)return null;const e=s<0?on[0]:on.at(-1),u=e[0]+s*3.2,v=(e[1]+e[2])/2,p=uv(u,v);return{k,s,u,v,y:h(e,5),g:e[3]+.55,x:p[0],z:p[1]}})).filter(Boolean);
export default{id:'toni-hardbruecke',name:'Hardbrücke',x:X,z:Z,y:0,radius:1300,hide:[],clear:[],
build(ctx,kit){const b=new kit.Builder(),CON='#b0aca2',SH='#96928a',ST='#6d7579';b.at(-X,0,-Z,0,()=>{
 const gap=(x,z)=>STAIR.some(s=>Math.hypot(s.x-x,s.z-z)<3.4);
 for(const r of PAR){const S=path(r.p.map(q=>[q[0],q[1],h(q,2)])),s=r.s,tram=r.c===15,top=tram?.32:.86;
  sweep(b,S,p=>gap(p[0],p[1])?null:rect(-s*.14,s*.24,tram?-.6:-1.12,top),CON,'stone');
  for(const y of tram?[.7,1.1]:[1.12])sweep(b,S,(p,i)=>r.p[i][4]||gap(p[0],p[1])?null:rect(-.035,.035,y-.035,y+.035),ST,'metal');
  S.forEach((p,i)=>{if(gap(p[0],p[1]))return;const w=r.p[i][4];if(!w){b.box(p[0],p[2]+top-.02,p[1],.06,(tram?1.1:1.12)-top,.06,ST,'metal');return}
   b.at(p[0],p[2],p[1],Math.atan2(p[4],p[5]),()=>b.box(0,.7,0,.16,w-.62,.16,ST,'metal'))});
  // noise walls: ribbed aluminium below, clear panes above
  sweep(b,S,(p,i)=>r.p[i][4]?rect(-.05,.05,.8,.8+(r.p[i][4]-.8)*.45):null,'#8f9c96','matte');sweep(b,S,(p,i)=>r.p[i][4]?rect(-.02,.02,.8+(r.p[i][4]-.8)*.45,r.p[i][4]):null,'#a9c4c2','pane')}
 for(const c of CEN){const S=path(c.p.map(q=>[q[0],q[1],h(q,2)]));sweep(b,S,(p,i)=>p[2]-c.p[i][4]>4.1?[[-.4,-.86],[.4,-.86],[.24,-1.75],[-.24,-1.75]].map(([s,y])=>[s*c.w,y]):null,SH,'stone')}
 for(const q of PIER){const y=h(q,3),g=q[5],w=q[6],t=y-(y-g>4.1?1.7:.85)-g;if(t<1.5)continue;b.at(q[0],g,q[1],q[2],()=>{for(const s of[-1,1])b.slab([[s*w*.17-.5,-1.2],[s*w*.17+.5,-1.2],[s*w*.19+.62,t],[s*w*.19-.62,t]],.55,1.1,CON,'stone');b.box(0,t-.45,0,w*.52,.5,1.3,SH,'stone')})}
 for(const q of LAMP)b.at(q[0],h(q,3),q[1],q[2],()=>{b.cyl(0,.7,-.05,.1,.06,8.6,ST,'metal',8).tube([[0,9.2,0],[0,9.45,.7],[0,9.5,1.9]],.045,ST,'metal',6).box(0,9.42,2.2,.32,.1,.9,'#4b5256','metal').box(0,9.39,2.2,.24,.04,.7,'#ffe6b8','glow')});
 for(const m of MED)sweep(b,path(m.map(q=>[q[0],q[1],h(q,2)])),()=>[[-.09,.78],[.09,.78],[.28,.02],[-.28,.02]],CON,'stone');
 // S-Bahn station: two island platforms, tracks 1 to 4
 const LV='#a8a59d',sign=(u,v,y)=>{const p=uv(u,v);b.at(p[0],y,p[1],Math.atan2(-D[1],D[0]),()=>{for(const s of[-1,1])b.cyl(s*1.6,0,0,.05,.05,2.9,ST,'metal',6);b.box(0,2.25,0,3.6,.62,.09,'#1b3f8f','paint');for(const s of[0,Math.PI])b.at(0,0,0,s,()=>b.text('Zürich Hardbrücke',0,2.56,.06,{size:.34,color:'#ffffff',weight:700}))})};
 PLAT.forEach((P,k)=>{const S=path(P.map(q=>[...uv(q[0],0),q[3]+.55]));
  sweep(b,S,(p,i)=>rect(P[i][1],P[i][2],-1.4,0),LV,'stone');
  for(const e of[1,2]){const s=e===1?1:-1;sweep(b,S,(p,i)=>rect(P[i][e],P[i][e]+s*.4,-.02,.025),'#c9c6be','stone');sweep(b,S,(p,i)=>rect(P[i][e]+s*.95,P[i][e]+s*1.1,-.02,.03),'#f0efe9','matte')}
  // roofs only where the survey shows them
  sweep(b,S,(p,i)=>P[i][4]?rect(P[i][1]+.5,P[i][2]-.5,P[i][4]-P[i][3]-.8,P[i][4]-P[i][3]-.55):null,'#7d8487','metal');
  P.forEach((q,i)=>{const v=(q[1]+q[2])/2,p=uv(q[0],v),y=q[3]+.55;if(q[4]&&i%2===0)b.cyl(p[0],y,p[1],.14,.14,q[4]-q[3]-.7,ST,'metal',10);else if(!q[4]&&!q[5]&&i%5===2)b.cyl(p[0],y,p[1],.08,.06,5,ST,'metal',8).box(p[0],y+5,p[1],1.5,.09,.3,'#4b5256','metal').box(p[0],y+4.96,p[1],1.3,.05,.22,'#ffeccb','glow');
   if(q[5]===undefined&&i%7===4){const o=uv(q[0]+1.6,v);b.at(o[0],y,o[1],Math.atan2(-D[1],D[0]),()=>{b.box(0,.42,0,1.8,.06,.45,'#8a6a46','wood').box(-.7,0,0,.08,.42,.4,ST,'metal').box(.7,0,0,.08,.42,.4,ST,'metal')})}});
  for(const u of[-62,48]){const q=P.find(e=>e[0]>=u);sign(u,(q[1]+q[2])/2,q[3]+.55)}});
 for(const s of STAIR){const H=s.y-s.g,n=Math.ceil(H/.172),run=.29,rise=H/n,half=n>>1,a=Math.atan2(-D[1],D[0])+(s.s>0?-Math.PI/2:Math.PI/2);   // local -z climbs to the bridge
  const len=n*run+1.6+1.2;b.at(s.x,s.g,s.z,Math.atan2(s.s*D[0],s.s*D[1]),()=>{   // local +z leads away from the bridge
   const w=2.3,st=(i)=>i<half?0:1.6;b.box(0,H-.22,-.6,w+.5,.22,3.4,CON,'stone');
   for(let i=0;i<n;i++){const z=1.1+i*run+st(i)+run/2,y=H-(i+1)*rise;b.box(0,y,z,w,.09,run+.03,'#bdb8ac','stone')}
   const zm=1.1+half*run,ym=H-half*rise;b.box(0,ym-.2,zm+.8,w,.2,1.65,CON,'stone');
   for(const e of[-1,1]){const x=e*(w/2+.06),L=[[x,H,-.4],[x,H,1.1],[x,ym,zm],[x,ym,zm+1.6],[x,0,1.1+n*run+1.6]];
    for(let i=1;i<L.length;i++){const p=L[i-1],q=L[i];b.face([[x,p[1]-.42,p[2]],[x,q[1]-.42,q[2]],[x,q[1]+1.15,q[2]],[x,p[1]+1.15,p[2]]],'#9fbab8','pane').tube([[x,p[1]-.2,p[2]],[x,q[1]-.2,q[2]]],.13,ST,'metal',5).tube([[x,p[1]+1.17,p[2]],[x,q[1]+1.17,q[2]]],.04,ST,'metal',6)}
    b.box(x,0,zm+.1,.2,ym-.2,.2,ST,'metal').box(x,0,zm+1.5,.2,ym-.2,.2,ST,'metal').box(x,0,.7,.2,H-.2,.2,ST,'metal')}
   b.box(0,2.5,1.1+n*run+1.7,2.4,.42,.1,'#1b3f8f','paint').text('Tram  Bus',0,2.71,1.1+n*run+1.77,{size:.24,color:'#ffffff'});for(const e of[-1,1])b.cyl(e*1.15,0,1.1+n*run+1.7,.04,.04,2.6,ST,'metal',6)})}
 });return b.build()}};
