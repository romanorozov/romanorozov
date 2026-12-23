// The share bike "Limmi" (an invented hire scheme in Zurich blue and white) and its docks, for streets and stations.
import * as P from './bike-player-parts.js';
export default{id:'bike-player',provides:['bike_share','dock'],variants:{bike_share:3,dock:3},
 make(kit,name,variant=0){const b=new kit.Builder();
  if(name==='dock'){ // front towards +z: the bike rolls in from +z; docks stand 0.7 m apart. Variant 0 free (green), 1 taken (blue), 2 the pillar with the town plan
   if(variant===2){b.box(0,-.1,0,.75,.16,.36,'#8f9499','stone').box(0,.06,0,.56,2.05,.16,P.BLUE,'paint').box(0,2.11,0,.6,.05,.2,P.WHITE,'paint').box(0,.95,.082,.46,.86,.01,'#e9efe6','matte').box(0,1.87,.082,.46,.16,.01,P.WHITE,'paint').box(0,.95,-.082,.46,.86,.01,'#e9efe6','matte').box(0,1.87,-.082,.46,.16,.01,P.WHITE,'paint');
    for(const s of[-1,1]){b.box(.03,1.02,s*.0885,.05,.72,.004,'#8fbfe0','matte').box(-.1,1.3,s*.0885,.16,.05,.004,'#f0c65a','matte').box(.13,1.52,s*.0885,.14,.16,.004,'#a9cf9b','matte').box(0,1.83,s*.09,.46,.018,.006,'#dff0ff','glow')}return b}
   b.box(0,-.1,-.12,.7,.13,.42,'#9a9fa3','stone').box(0,.03,-.12,.2,.03,.3,'#5b6166','metal');
   b.at(0,.05,-.16,0,()=>{b.box(0,0,0,.15,.74,.1,P.WHITE,'paint').box(0,.74,.01,.17,.13,.14,P.BLUE,'paint').box(0,.30,.0535,.05,.36,.008,'#22272c','matte').box(0,.775,.0835,.1,.05,.008,variant?'#3f9bff':'#3fe07f','light')},1,.12);
   for(const x of[-.045,.045])b.box(x,.03,.12,.012,.3,.3,'#6a7076','metal');return b}
  b.at(0,0,0,0,()=>{P.frame(kit,b,false);
   for(const z of[-.55,.55])b.at(0,P.R,z,0,()=>P.wheel(kit,b,false,z<0?.032:.042),1,variant*.21);
   b.at(...P.BB,0,()=>{P.crank(kit,b,1,false);b.at(0,P.CRANK,0,0,()=>P.pedal(kit,b,1,false))},1,-1.9);b.at(...P.BB,0,()=>{P.crank(kit,b,-1,false);b.at(0,P.CRANK,0,0,()=>P.pedal(kit,b,-1,false))},1,1.24);
   b.at(...P.PIV,0,()=>b.at(0,0,0,[0,.32,-.24][variant],()=>P.front(kit,b,false)),1,P.TILT);
   b.tube([[-.05,.31,.13],[-.15,.0,.26]],.009,P.GREY,'metal',4)},1,0,.055);
  const g=b.geometries(),{paint,...rest}=g,parts=[{geometry:paint,material:kit.MAT.paint,mat:'paint'}];for(const k in rest)parts.push({geometry:rest[k],material:kit.MAT[k],mat:k});return{parts}}};
