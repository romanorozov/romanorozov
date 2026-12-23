// Zurich's street lamps. `street_lamp`: 0 road mast with an LED head, 1 low round mast lamp for parks, paths and the lake,
// 2 cast-iron candelabra with the square old-town lantern, 3 the same lantern on a wall bracket (wall at z=0, street towards +z).
// `lamp` is the same set under a second name; `lamp_wire` is the flat round lamp on a cable, origin at the cable clamp.
const STEEL='#8e9696',DARK='#2e3436',IRON='#22282a',WARM='#ffb868',Q=Math.PI/4;
const lantern=(b,y,z)=>b.at(0,y,z,Q,()=>{           // square lantern, wider at the top; underside at y
 b.cyl(0,0,0,.1,.17,.05,IRON,'paint',4).cyl(0,.05,0,.155,.245,.42,WARM,'glow',4,true).cyl(0,.47,0,.285,.285,.035,IRON,'paint',4).cyl(0,.505,0,.27,.09,.16,IRON,'paint',4).cyl(0,.665,0,.09,.11,.05,IRON,'paint',4).cone(0,.715,0,.03,.1,IRON,'paint',4);
 for(let i=0;i<4;i++){const a=i*Math.PI/2,s=Math.sin(a),c=Math.cos(a);b.tube([[s*.16,.04,c*.16],[s*.25,.48,c*.25]],.013,IRON,'paint',3)}});
export default{id:'street-lamps',provides:['street_lamp','lamp','lamp_wire'],variants:{street_lamp:4,lamp:4,lamp_wire:1},
make(kit,name,v){const b=new kit.Builder();
 if(name==='lamp_wire')return b.box(0,-.03,0,.09,.06,.05,DARK,'paint').cyl(0,-.2,0,.016,.016,.18,DARK,'paint',5)
  .lathe(0,-.34,0,[[.3,0],[.315,.03],[.3,.065],[.16,.105],[.06,.15],[0,.155]],'#a9afae','paint',18).cyl(0,-.355,0,.255,.285,.02,WARM,'glow',18);
 if(v===0){b.cyl(0,-.3,0,.1,.1,1.25,STEEL,'metal',10).cyl(0,.95,0,.1,.074,.05,STEEL,'metal',10,true).cyl(0,1,0,.074,.042,7,STEEL,'metal',9,true)
   .tube([[0,7.9,0],[0,8.06,.25],[0,8.12,1.0]],.032,STEEL,'metal',6).box(0,.55,.099,.09,.28,.012,'#6c7474','paint').box(0,2.15,.066,.07,.11,.012,'#f2f0e6','paint');
  b.at(0,8.09,1.25,0,()=>b.box(0,.02,0,.27,.045,.66,'#7d8586','paint').box(0,.065,-.14,.17,.035,.3,'#6c7474','paint').box(0,0,.05,.2,.022,.44,WARM,'glow'));return b}
 if(v===1){b.cyl(0,-.3,0,.075,.075,1.0,DARK,'paint',9).cyl(0,.7,0,.075,.042,.05,DARK,'paint',9,true).cyl(0,.75,0,.042,.036,3.45,DARK,'paint',8,true).box(0,2.1,.045,.06,.1,.01,'#f2f0e6','paint')
   .cyl(0,4.2,0,.1,.12,.05,DARK,'paint',14).cyl(0,4.25,0,.115,.115,.3,WARM,'glow',14,true).lathe(0,4.55,0,[[0,-.01],[.33,0],[.34,.025],[.12,.075],[0,.085]],DARK,'paint',18);return b}
 if(v===2){b.lathe(0,-.2,0,[[.21,0],[.21,.32],[.17,.38],[.15,.62],[.17,.68],[.1,.8],[.075,1.15],[.095,1.2],[.065,1.27]],IRON,'paint',10).cyl(0,1.05,0,.06,.042,2.35,IRON,'paint',8,true).lathe(0,3.35,0,[[.042,0],[.085,.05],[.05,.1],[.09,.17]],IRON,'paint',8)
   .tube([[-.3,3.2,0],[.3,3.2,0]],.014,IRON,'paint',4);lantern(b,3.52,0);return b}
 b.box(0,3.78,.02,.1,.62,.04,IRON,'paint').tube([[0,4.32,.03],[0,4.32,.72]],.017,IRON,'paint',5).tube([[0,3.84,.03],[0,3.9,.3],[0,4.12,.42],[0,4.3,.62]],.012,IRON,'paint',4,true).cyl(0,4.3,.62,.035,.035,.06,IRON,'paint',6);
 lantern(b,4.36,.62);return b}};
