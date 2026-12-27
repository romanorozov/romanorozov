// Oerlikon: twelve small scenes between station, Marktplatz, tram depot and the old works, the shop signs, and what people say there.
// Every scene stands with its back to a wall (z=0) and looks to the street (+z), except the market stall, which stands free.
import{PI,ell,make,limb,person,cat,pigeon,sausage,glass,table,crate,bay,plaque,dachshund,snail,fox,crocodile,racer,awning}from'./q-oerlikon-figures.js';

const finds=[
{id:'oerlikon-haus-auf-reisen',title:'Moving house, literally',caption:'In May 2012 the brick head office of the Maschinenfabrik Oerlikon was pushed 60 metres west to make room for new tracks. It took about 19 hours, so a snail could have kept up.',hint:'Near the brick building that is not where it was built, somebody is still pushing.',x:199.5,z:-4216.8,ry:.53,build(kit){const b=make(kit);
  for(const z of[.55,1.15]){b.box(0,-.4,z,4.3,.5,.16,'#6f7478','metal');b.box(0,.1,z,4.3,.035,.24,'#8b9094','metal');for(let i=0;i<9;i++)b.at(-1.5+i*.34,.185,z-.11,0,()=>b.cyl(0,0,0,.05,.05,.22,'#c8cdd0','metal',10),1,PI/2)}
  b.at(-.15,.24,.85,0,()=>{b.box(0,0,0,3.05,.09,.92,'#8b9094','metal').box(0,.09,0,2.9,.13,.8,'#b9b1a0','stone').box(0,.22,0,2.84,.86,.74,'#a9543a','brick');b.box(0,.6,0,2.88,.035,.78,'#d9cdb4','stone').box(0,1.05,0,2.96,.06,.86,'#d9cdb4','stone');b.hip(0,1.11,0,2.9,.36,.8,'#5a4a44','tile',.06);
   for(let j=0;j<2;j++)for(let i=0;i<11;i++){if(!j&&i===5)continue;const x=-1.25+i*.25;b.box(x,.29+j*.38,.372,.15,.25,.02,'#e7dcc4','stone').box(x,.305+j*.38,.38,.11,.215,.02,i===3&&j?'#ffd98a':'#2f3d49',i===3&&j?'light':'paint').box(x,.4+j*.38,.386,.11,.014,.016,'#efe7d6')}
   b.box(0,.22,.38,.22,.33,.05,'#e7dcc4','stone').box(0,.22,.4,.14,.27,.03,'#4a2f1c','wood');for(const x of[-.9,.6]){b.box(x,1.25,-.05,.12,.3,.12,'#8f452f','brick')}ell(b,.62,1.68,-.05,.09,.07,.07,'#e8e8e4');ell(b,.75,1.79,-.05,.12,.09,.09,'#eeeeea')});
  b.at(1.64,.14,.85,0,()=>{for(const z of[-.3,.3])b.at(0,.18,z,0,()=>{b.cyl(0,0,0,.085,.085,.34,'#e0a92c','paint',12);b.cyl(0,-.22,0,.045,.045,.22,'#dfe4e6','metal',10)},1,0,-PI/2);b.box(.38,-.02,0,.1,.42,.9,'#5f6468','metal')});
  person(b,2.35,0,1.05,-PI/2,{coat:'#e8732a',legs:'#2f4358',hat:'wool',hatCol:'#f0c63a',hands:[[-.2,1.05,.42],[.2,1.05,.42]],nod:.25});
  b.at(-1.4,0,1.75,PI,()=>snail(b,0,0,0,'#c98a3a','1'));b.box(-2.05,-.3,1.45,.05,1.05,.05,'#8a6238','wood');b.text('ZÜGELTAG\n60 m',-2.05,.78,1.49,{size:.13,color:'#1d1d1d',bg:'#f3c93c'});return b}},

{id:'oerlikon-rennbahn',title:'Lean left, moustache right',caption:'The open racing track of Oerlikon opened on 25 August 1912. Its concrete oval was built in half a year among fields and allotments, and cyclists still race on it.',hint:'On Wallisellenstrasse, on the way to the real track, the pavement gets steep.',x:705.9,z:-4158.5,ry:.15,build(kit){const b=make(kit),W=5,P=[];for(let i=0;i<=8;i++){const t=i/8;P.push([2.25-2.05*t,.03+1.75*(t*.65+t*t*.35)])}
  for(let i=0;i<8;i++){const[p,q]=[P[i],P[i+1]];b.face([[-W/2,p[1],p[0]],[W/2,p[1],p[0]],[W/2,q[1],q[0]],[-W/2,q[1],q[0]]],i%2?'#b8b5ac':'#bfbcb3','stone')}
  for(const s of[-1,1])for(let i=0;i<8;i++){const p=P[i],q=P[i+1],x=s*W/2,f=[[x,-.6,p[0]],[x,-.6,q[0]],[x,q[1],q[0]],[x,p[1],p[0]]];b.face(s>0?f:[f[3],f[2],f[1],f[0]],'#9c998f','stone')}
  const line=(i,c,h=.07)=>{const p=P[i],q=P[i+1],m=[(p[0]+q[0])/2,(p[1]+q[1])/2];const l=Math.hypot(q[0]-p[0],q[1]-p[1]),u=[(q[0]-p[0])/l*h/2,(q[1]-p[1])/l*h/2],n=[.012,.012];b.face([[-W/2,m[1]-u[1]+n[1],m[0]-u[0]+n[0]],[W/2,m[1]-u[1]+n[1],m[0]-u[0]+n[0]],[W/2,m[1]+u[1]+n[1],m[0]+u[0]+n[0]],[-W/2,m[1]+u[1]+n[1],m[0]+u[0]+n[0]]],c,'paint')};line(0,'#1f2226');line(1,'#c0302a');line(5,'#2a57a5');
  b.box(0,-.6,.12,W,2.4,.14,'#a5a298','stone');b.railing([[-W/2,1.8,.1],[0,1.8,.1],[W/2,1.8,.1]],.65,'#d8dcde');
  racer(b,-.9,P[2][1]+.01,P[2][0],.62,'#c0302a',{num:'12'});racer(b,1.15,P[4][1]+.01,P[4][0],.68,'#e9dfc3',{num:'19',cap:'#2c3a4a'});
  b.box(0,1.98,.17,3.5,.44,.05,'#8c1f1c','wood');b.text('OFFENE RENNBAHN · 1912',0,2.2,.21,{size:.175,color:'#fff3d6'});return b}},

{id:'oerlikon-kletterpark',title:'The building that is watered twice a week',caption:'The MFO-Park, opened in 2002, is a steel frame 100 metres long and 17 high, grown over by more than a thousand climbing plants. This one has started on a bicycle.',hint:'North of the tracks. Do not stand still for too long.',x:244,z:-4242.9,ry:.53,build(kit){const b=make(kit),r=kit.rng('mfo'),st='#7d858a';
  for(const z of[.25,1.15])for(const x of[-1.7,0,1.7])b.box(x,-.5,z,.09,3.4,.09,st,'metal');for(const y of[1.45,2.85])for(const z of[.25,1.15])b.box(0,y,z,3.5,.09,.09,st,'metal');for(const x of[-1.7,0,1.7])for(const y of[1.45,2.85])b.box(x,y,.7,.07,.07,.9,st,'metal');b.box(.85,1.54,.7,1.65,.03,.85,'#9aa1a4','metal');
  for(let i=0;i<9;i++)b.cyl(-1.5+i*.375,0,.27,.006,.006,2.86,'#b9bfc2','metal',4);
  const G=['#4f7d35','#6a9a40','#3f6b30','#86ab4c'];const vine=(x,z,h,n,fl)=>{const p=[];for(let i=0;i<=7;i++)p.push([x+Math.sin(i*1.7+x)*.08,i/7*h,z+Math.cos(i*1.7)*.06]);b.tube(p,.018,'#6a4e35','wood',5,true);for(let i=0;i<n;i++){const y=(.06+.94*Math.sqrt((i+1)/n))*h,a=r()*7;ell(b,x+Math.cos(a)*(.1+r()*.15),y,z+Math.sin(a)*(.08+r()*.08),.07+r()*.06,.06+r()*.04,.05+r()*.04,G[Math.floor(r()*4)],'leaf',5);if(fl&&i%5===0)ell(b,x+Math.cos(a)*.2,y,z+.17,.045,.045,.03,fl,'matte',6)}};
  vine(-1.7,1.15,2.85,24,'#7a4aa0');vine(-.95,.3,2.4,18);vine(1.7,1.15,2.9,24,'#8c7fd0');vine(1,.3,1.4,9);vine(0,1.15,1.7,11,'#7a4aa0');
  // the bicycle that waited
  b.at(-.85,0,.85,0,()=>{const T=(p,c='#c0392b')=>b.tube(p,.016,c,'paint',6);for(const x of[-.5,.5]){b.torus(x,.34,0,.31,.02,'#1d1d1f','matte',22);for(let i=0;i<8;i++){const a=i*PI/4;b.tube([[x,.34,0],[x+Math.cos(a)*.3,.34+Math.sin(a)*.3,0]],.003,'#c5cacc','metal',3)}}T([[-.5,.34,0],[-.02,.3,0],[-.18,.84,0],[-.5,.34,0]]);T([[-.02,.3,0],[.34,.78,0],[-.16,.78,0]]);T([[.5,.34,0],[.33,.92,0]]);T([[.33,.94,-.2],[.33,.94,.2]],'#c5cacc');ell(b,-.19,.88,0,.13,.03,.07,'#3a2a1d')});for(let i=0;i<13;i++){const a=i/13*6;ell(b,-1.35+Math.cos(a)*.31,.34+Math.sin(a)*.31,.87,.07,.055,.05,G[i%4],'leaf',5)}ell(b,-1.03,.99,.87,.08,.06,.09,G[1],'leaf',6);ell(b,-.55,.98,1.0,.06,.05,.05,G[3],'leaf',6);
  person(b,.85,0,1.35,-.35,{coat:'#3f7a4a',legs:'#5b4a35',hat:'felt',hatCol:'#c9a55a',hands:[[-.3,1.25,.32],[.2,1.02,.3]]});b.at(.6,1.27,1.75,-.8,()=>{for(const s of[-1,1]){b.at(0,0,0,0,()=>b.box(0,.02,0,.025,.24,.012,'#d5dadc','metal').box(0,-.14,0,.03,.16,.02,'#c0392b'),1,0,s*.25)}});b.at(1.45,0,1.6,0,()=>b.cyl(0,0,0,.12,.14,.26,'#5d8a94','metal',14));plaque(b,'BITTE NICHT\nSTEHEN BLEIBEN',.85,2.3,1.2,{size:.1});return b}},

{id:'oerlikon-letzter-praesident',title:'He is not letting go',caption:'Oerlikon was its own municipality from 1872 until 1934, when Zurich took it in. The lion has brought a pen; the gentleman has brought both arms.',hint:'At Gubelplatz, near the old Gemeindehaus, someone is hugging a sign.',x:617.3,z:-3827.3,ry:2.61,build(kit){const b=make(kit);
  b.cyl(0,-.5,.85,.045,.045,3.2,'#8d949a','metal',12);b.box(0,2.08,.88,1.75,.62,.05,'#f4f2ea','paint').box(0,2.11,.89,1.69,.56,.05,'#1f4b93','paint');b.text('OERLIKON',0,2.46,.922,{size:.225,color:'#fff'});b.text('Gemeinde seit 1872',0,2.19,.922,{size:.085,color:'#fff',weight:500});
  person(b,-.3,0,.98,PI/2-.35,{coat:'#26282d',legs:'#3a3b42',hair:'#c9c4ba',beard:'#d8d3c8',asleep:true,hands:[[-.03,1.3,.4],[.1,1.08,.42]],tilt:-.12});b.at(-.33,1.72,.98,0,()=>b.cyl(0,0,0,.17,.17,.016,'#17181b','matte',18).cyl(0,.01,0,.105,.115,.22,'#17181b','matte',18).cyl(0,.02,0,.112,.112,.035,'#6b2a2a','matte',18),1,0,.08);
  // the lion of Zurich, very polite
  b.at(1,0,.95,-.95,()=>{const g='#dba43a',m='#9a5a24';ell(b,0,.3,-.1,.2,.28,.24,g,'matte',12);ell(b,0,.5,.03,.16,.25,.15,g,'matte',12);for(const s of[-1,1]){b.cyl(s*.1,0,.2,.05,.055,.42,g,'matte',9);ell(b,s*.1,.04,.25,.065,.045,.085,g)}for(let i=0;i<14;i++){const a=i/14*2*PI;ell(b,Math.cos(a)*.18,.88+Math.sin(a)*.18,.02,.09,.09,.09,m,'matte',7)}ell(b,0,.88,.08,.165,.155,.14,g,'matte',14);ell(b,0,.82,.21,.075,.055,.06,'#f0dcae');b.sphere(0,.855,.265,.025,'#3a2018','paint',7);for(const s of[-1,1]){b.sphere(s*.065,.93,.195,.018,'#1a1412','paint',6);ell(b,s*.13,1.05,.03,.05,.05,.025,g,'matte',8)}
   b.tube([[0,.12,-.3],[.3,.1,-.3],[.38,.4,-.2]],.028,g,'matte',6,true);ell(b,.38,.44,-.2,.055,.08,.055,m);b.at(0,.66,.03,0,()=>b.torus(0,0,0,.15,.05,'#f4f2ea','matte',14),1,PI/2);b.at(0,.62,.03,0,()=>b.torus(0,0,0,.16,.04,'#1f5fae','matte',14),1,PI/2);limb(b,[[-.14,.55,.12],[-.24,.55,.3],[-.2,.72,.42]],.045,g);b.tube([[-.24,.66,.43],[-.14,.86,.46]],.014,'#1f5fae','paint',6);b.at(.18,.45,.34,0,()=>b.box(0,0,0,.26,.34,.01,'#fbf8ee'),1,-.35);b.at(.18,.62,.29,0,()=>b.text('1934',0,.03,.006,{size:.09,color:'#222'}),1,-.35)});
  b.box(-1.1,0,.6,.62,.42,.22,'#7d5230','wood').box(-1.1,.18,.6,.64,.05,.235,'#4a2f1c','wood');b.torus(-1.1,.45,.6,.07,.014,'#4a2f1c','matte',12);for(const x of[-1.3,-.9])b.box(x,0,.6,.05,.425,.232,'#c39a55','wood');return b}},

{id:'oerlikon-krokodil',title:'Family reunion',caption:'The famous Crocodile locomotives of the Gotthard railway had their electrical parts from the Maschinenfabrik Oerlikon. This visitor had expected more teeth.',hint:'On Ohmstrasse, a minute from the station, two green noses meet.',x:548.3,z:-4304.4,ry:-1.342,build(kit){const b=make(kit),G='#2f6242',D='#23492f',R='#7d3a2a';
  b.box(-.75,-.5,.95,3.2,.56,1,'#8b8578','stone');for(let i=0;i<10;i++)b.box(-2.15+i*.31,.06,.95,.13,.05,.8,'#5a4231','wood');for(const z of[.72,1.18])b.box(-.75,.11,z,3.2,.05,.035,'#a5abae','metal');
  b.at(-.78,.16,.95,0,()=>{for(const s of[-1,1]){b.box(s*.88,.16,0,1.0,.1,.5,'#33363a','metal');b.box(s*.86,.26,0,.92,.27,.34,G,'paint').box(s*.86,.53,0,.9,.03,.24,D,'paint');b.box(s*.86,.26,0,.86,.05,.48,D,'paint');for(let i=0;i<4;i++)b.box(s*(.58+i*.17),.33,.176,.1,.13,.012,D,'paint');
    for(let i=0;i<3;i++)for(const z of[-.235,.235])b.at(s*(.55+i*.24),.11,z,0,()=>{b.cyl(0,-.02,0,.11,.11,.04,R,'paint',16);b.cyl(0,.02,0,.085,.085,.008,'#5a2a20','paint',14);b.cyl(0,.028,0,.025,.025,.02,'#c8cdd0','metal',8)},1,PI/2);b.box(s*.79,.1,.29,.52,.03,.02,'#c8cdd0','metal');b.box(s*1.39,.17,0,.03,.1,.52,'#a82c24','paint');for(const z of[-.16,.16]){b.at(s*1.4,.22,z,0,()=>b.cyl(0,0,0,.045,.045,.05,'#55595c','metal',10),1,0,-s*PI/2);b.sphere(s*1.33,.43,z*.8,.035,'#fff2c4','light',8)}b.sphere(s*1.33,.58,0,.03,'#fff2c4','light',8)}
   b.box(0,.14,0,.8,.14,.52,'#33363a','metal').box(0,.28,0,.8,.5,.5,G,'paint').box(0,.78,0,.9,.05,.56,'#6e7377','metal');for(const x of[-.27,0,.27])b.box(x,.53,.253,.17,.17,.012,'#cfe0e6','glass');b.text('KROKODIL',0,.41,.262,{size:.085,color:'#e8c65a'});for(const s of[-1,1]){b.tube([[s*.3,.84,0],[s*.12,.98,0],[s*.3,1.13,0]],.012,'#b03028','metal',5);b.tube([[s*.3,1.13,-.24],[s*.3,1.13,.24]],.012,'#c8cdd0','metal',5)}});
  crocodile(b,1.95,0,1.05,PI-.08);b.box(1.95,-.2,.35,.05,1.4,.05,'#8a6238','wood');b.text('BESUCH\nBITTE NICHT\nKUPPELN',1.95,1.3,.39,{size:.11,color:'#fff',bg:'#2f6242'});return b}},

{id:'oerlikon-maert',title:'A very low shopper',caption:'Marktplatz Oerlikon fills with vegetable, bread and cheese stalls on market mornings. The sausage dog considers the sausages a misunderstanding.',hint:'Cross the Marktplatz slowly and look below the counter.',x:478,z:-4140,ry:1.95,build(kit){const b=make(kit),r=kit.rng('maert');
  for(const s of[-1,1])b.cyl(s*1.45,-.2,-.7,.03,.03,2.75,'#6b7276','metal',8).cyl(s*1.45,-.2,.6,.03,.03,2.4,'#6b7276','metal',8);awning(b,3.2,2.2,2.6,1,-.85,'#d9a62c','#f6f0df');
  b.box(0,.74,.15,2.9,.05,.95,'#8d683f','wood');for(const s of[-1,1])b.box(s*1.3,-.2,.15,.08,.94,.8,'#6f5030','wood');b.box(0,.3,.6,2.86,.44,.025,'#7a2f2a','wood');b.text('OERLIKER MÄRT',0,.52,.618,{size:.2,color:'#fbeec8'});
  const w=(x,y,z,R,c,cut)=>{b.cyl(x,y,z,R,R,.13,c,'matte',22);if(cut){b.at(x,y+.131,z,cut,()=>b.box(R/2,-.128,0,R*1.02,.13,.012,'#f7e6a0'))}};w(-1.1,.79,.05,.2,'#c98f3a');w(-1.1,.925,.05,.19,'#d9a54a');w(-1.08,1.06,.05,.17,'#b97a32');w(-.65,.79,.3,.17,'#e2b858',1);for(let i=0;i<3;i++)b.at(-.65+i*.03,.79,-.08-i*.1,.4,()=>b.box(0,0,0,.3,.1,.07,'#f2d778'));for(let i=0;i<4;i++)b.sphere(-.72+i*.05,.86,-.03-i*.01,.012,'#d9b64c','matte',5);
  for(let i=0;i<6;i++)ell(b,-.2+(i%3)*.19,.86+(i>2?.1:0),.05+(i>2?.03:0),.1,.075,.14,['#b27a3c','#9c6430','#c28d4c'][i%3],'matte',9);
  b.box(.92,.79,.2,1,.02,.6,'#efe6d0','wood');for(let i=0;i<7;i++)sausage(b,.62+i%4*.17,.83+(i>3?.045:0),.1+(i>3?.05:0),1.5+r()*.2,.26,i%2?'#8f3d25':'#7a3320');b.tube([[-1.35,2.02,.35],[1.35,2.02,.35]],.012,'#6b7276','metal',5);for(let i=0;i<5;i++)b.tube([[.45+i*.17,2.0,.35],[.41+i*.17,1.72,.35],[.49+i*.17,1.72,.35],[.45+i*.17,2.0,.35]],.022,i%2?'#8f3d25':'#a3502f','matte',6,true);
  person(b,-.15,0,-.55,0,{coat:'#e9e4d6',apron:'#7a2f2a',hat:'felt',hatCol:'#4a5a42',beard:'#8a7a68',hair:'#8a7a68',hands:[[-.28,1.15,.38],[.3,1.02,.4]]});b.at(-.43,1.12,-.13,0,()=>b.box(0,0,0,.02,.012,.3,'#c8cdd0','metal'));
  // the thief: front paws on the stall, a chain of sausages over the edge
  b.at(1.05,.13,1.12,PI,()=>dachshund(b,0,0,0,0),1,-1.0);const c=[[.95,.84,.5],[1.0,.8,.7],[1.03,.62,.76],[1.06,.6,.86]];for(let i=0;i<3;i++)b.tube([c[i],c[i].map((v,k)=>(v+c[i+1][k])/2+(k===1?-.012:0)),c[i+1]],.024,'#a3502f','matte',7,true);
  b.box(-1.65,-.1,.8,.5,.75,.05,'#2b2f2c','wood');b.text('Hüt frisch:\nChäs\nBrot\nWurscht',-1.65,.33,.83,{size:.09,color:'#fff'});for(let i=0;i<8;i++)b.sphere(-1.5+(i%4)*.09,.33+(i>3?.07:0),.05,.05,i%2?'#c9392c':'#d8a52e','paint',7);crate(b,-1.75,0,-.05,.55,.3,.4);pigeon(b,.2,0,1.35,.5);return b}},

{id:'oerlikon-karton-elf',title:'Line 11, cardboard depot',caption:'The real trams sleep in the Oerlikon depot, a few steps from here. Line 11 is short of staff today, so the driver is six and the inspector is a cat.',hint:'Beside the tram depot in Tramstrasse, listen for someone saying “ding ding”.',x:677.5,z:-4027.8,ry:-.294,build(kit){const b=make(kit),B='#2b62ae',W='#f1eee4',K='#c49a63';
  const L=3.1,z=1.25;b.box(0,.12,z,L,.55,.04,B).box(0,.12,.35,L,.55,.04,B).box(0,.1,.8,L,.04,.9,K);b.box(0,.67,z+.004,L,.06,.05,W).box(0,1.3,z,L,.16,.04,W).box(0,1.44,.8,L+.12,.04,1,W);for(let i=0;i<5;i++)for(const q of[.35,z])b.box(-L/2+.05+i*(L-.1)/4,.7,q,.1,.62,.04,W);
  for(const s of[-1,1]){b.box(s*L/2,.12,.8,.04,.58,.93,B).box(s*L/2,1.3,.8,.04,.16,.93,W);b.sphere(s*(L/2+.03),.42,1.08,.05,'#f7e9a8','light',8).sphere(s*(L/2+.03),.42,.52,.05,'#f7e9a8','light',8)}
  for(const x of[-1.05,-.6,.6,1.05])b.at(x,.14,z+.03,0,()=>{b.cyl(0,0,0,.14,.14,.03,'#3a3a3c','matte',16);b.cyl(0,.03,0,.06,.06,.012,K,'matte',12)},1,PI/2);for(let i=0;i<4;i++)b.box(-1.2+i*.8,.67,z+.03,.16,.012,.006,'#c9b68a');b.at(.55,.52,z+.03,0,()=>b.box(0,-.05,0,.5,.05,.006,'#c9b68a'),1,0,.12);
  b.box(-.0,1.5,1.2,1.3,.26,.04,'#1c1f22');b.text('11  AUZELG',0,1.63,1.225,{size:.17,color:'#ffc54a',glow:.6});b.text('Züri-Linie',-.2,.38,z+.026,{size:.15,color:'#fff',font:'"Comic Sans MS","Chalkboard",cursive'});b.tube([[-.5,1.48,.8],[-.1,1.78,.8],[-.5,2.05,.8]],.014,'#8a8f92','metal',5);b.tube([[-.5,2.05,.45],[-.5,2.05,1.15]],.014,'#8a8f92','metal',5);
  b.at(1.05,.13,.72,.35,()=>person(b,0,0,0,0,{coat:'#d8452f',hair:'#d9b56a',hands:[[-.24,1.05,.4],[.24,1.05,.4]]}),.68);b.at(1.05,.8,1.02,.35,()=>b.torus(0,0,0,.12,.016,'#2a2a2c','matte',16),1,-.6);b.at(1.05,1.19,.72,.35,()=>b.cyl(0,0,0,.09,.105,.05,'#22334d','matte',14).box(0,0,.1,.13,.012,.07,'#111','paint'));
  b.at(.18,.13,.68,-.1,()=>person(b,0,0,0,0,{coat:'#e6b93a',hair:'#2d211b',skin:'#a87452'}),.64);b.box(-.75,.13,.75,.5,.5,.4,K);cat(b,-.75,.63,.8,.25,'#7d7f84');b.cyl(-.75,1.04,.86,.06,.07,.05,'#22334d','matte',12);b.box(-.75,1.04,.93,.09,.01,.05,'#111','paint');
  person(b,2.15,0,.9,-.6,{coat:'#5b6f86',legs:'#6b5c49',hair:'#b9b4aa',hands:[[-.3,1.2,.3],[.27,.9,.08]]});b.box(2.1,1.16,1.3,.1,.14,.008,'#f6d9d3');return b}},

{id:'oerlikon-schach',title:'Pigeon to e4',caption:'She has knocked over the pieces, walked across the board and looks as if she had won. He is still considering his reply.',hint:'On Baumackerstrasse a game has been going on since breakfast.',x:561.3,z:-3929.8,ry:-.53,build(kit){const b=make(kit);
  table(b,0,.85,.95,.75,.76);for(let i=0;i<8;i++)for(let j=0;j<8;j++)b.box(-.245+i*.07,.762,.605+j*.07,.069,.016,.069,(i+j)%2?'#5a3823':'#ead9b4','wood');b.box(0,.755,.85,.62,.015,.62,'#3a2417','wood');
  const pc=(x,z,c,h=.09,lie)=>b.at(x,lie?.8:.778,z,lie||0,()=>{b.cyl(0,0,0,.02,.026,.016,c,'paint',9).cyl(0,.016,0,.01,.018,h-.03,c,'paint',8).sphere(0,h,0,.017,c,'paint',7)},1,lie?PI/2:0);const w='#f4ecd6',k='#241812';[[-.21,.65],[-.21,.78],[-.14,.86],[-.21,.99],[-.14,1.06]].forEach((p,i)=>pc(...p,k,i%2?.13:.08));[[.2,.7],[.2,.84],[.06,.98]].forEach((p,i)=>pc(...p,w,i?.08:.13));pc(.13,.75,w,.1,.6);pc(.02,.72,k,.09,2.2);pc(.4,1.05,w,.11,1.3);pc(.55,1.4,w,.1,.4);b.at(0,-.76,0,0,()=>pc(.62,1.3,w,.1,2));
  b.box(-.42,.76,.62,.1,.1,.2,'#7a4a2b','wood');b.text('II',-.42,.8,.725,{size:.05,color:'#fff'});
  for(const s of[-1,1]){const x=s*.95;b.box(x,.42,.85,.46,.05,.46,'#9a6b3f','wood');for(const i of[-.19,.19])for(const j of[-.19,.19])b.box(x+i,-.3,.85+j,.045,.74,.045,'#7a5233','wood');b.box(x+s*.2,.47,.85,.04,.55,.46,'#9a6b3f','wood')}
  person(b,-.95,-.02,.85,PI/2,{sit:true,coat:'#6d5a45',legs:'#3f4450',hair:'#d2cdc2',beard:'#dcd7cc',hat:'felt',hatCol:'#5a4a3a',nod:.3,hands:[[-.18,.78,.36],[.08,1.0,.27]]});pigeon(b,.1,.775,.86,-PI/2+.1);
  b.at(.95,.47,.85,0,()=>{b.box(0,0,0,.34,.1,.32,'#b8322c');pigeon(b,-.06,.1,0,-PI/2,'#8d94a0');pigeon(b,.06,.1,.12,-PI/2-.3,'#6b7480')});pigeon(b,.75,0,1.5,-2.2,'#9b9fa6');for(let i=0;i<9;i++)b.sphere(.3+Math.sin(i*5)*.35,.012,1.5+Math.cos(i*3)*.2,.013,'#d9b26a','matte',4);return b}},

{id:'oerlikon-fuchs',title:'Fee paid',caption:'Household rubbish in Zurich goes into the white Züri-Sack, and the price of the bag is the rubbish fee. The fox has read the rules and brought his own.',hint:'Down Gubelstrasse, by the containers, somebody orderly has a bushy tail.',x:311.6,z:-3997.6,ry:-.33,build(kit){const b=make(kit);
  const bin=(x,c,open)=>{b.box(x,.12,.45,.62,.85,.62,c,'paint').box(x,.9,.45,.68,.07,.68,c,'paint');b.at(x,.97,.12,0,()=>b.box(0,0,.33,.68,.06,.68,c,'paint'),1,open?-1.15:0);for(const s of[-1,1])b.at(x+s*.27,.09,.25,0,()=>b.cyl(0,-.03,0,.09,.09,.06,'#1c1c1e','matte',12),1,0,PI/2);b.box(x-.24,-.2,.68,.07,.34,.07,'#333','metal').box(x+.24,-.2,.68,.07,.34,.07,'#333','metal')};bin(-1.15,'#4c5257',true);bin(-.35,'#4c5257');b.text('Hauskehricht',-1.15,.62,.768,{size:.062,color:'#fff'});b.text('Kartoffeln?\nNein.',-.35,.66,.768,{size:.08,color:'#fff'});
  const bag=(x,z,s=1,y=0,rz=0)=>b.at(x,y,z,.15,()=>{ell(b,0,.23,0,.23,.25,.2,'#f1f3f4','paint',12);b.cone(0,.4,0,.11,.14,'#e6e9eb','paint',9);ell(b,0,.55,0,.075,.055,.05,'#f1f3f4','paint',7);b.torus(0,.49,0,.03,.012,'#2a62b0','matte',9);b.text('Züri-Sack',0,.27,.215,{size:.075,color:'#1f5fae'})},s,0,rz);bag(-1.15,.42,.95,.88,.1);bag(.35,.5);bag(.2,.95,.7,0,-.1);
  fox(b,1,0,.9,-.35);bag(1.42,1.12,.6);b.at(1.55,0,.55,-.3,()=>{for(let i=0;i<4;i++)b.box(0,i*.05,0,.42-i*.02,.045,.42,i%2?'#d8c3a0':'#c9ad80');b.at(0,.2,-.19,0,()=>b.box(0,0,0,.4,.4,.02,'#d8c3a0'),1,-.2);b.cyl(0,.2,0,.16,.16,.018,'#d99a42','matte',16);for(let i=0;i<5;i++)b.cyl(Math.sin(i*2.4)*.09,.217,Math.cos(i*2.4)*.09,.026,.026,.008,'#b0382a','matte',8)});
  b.tube([[.9,.44,1.12],[1.05,.5,1.2]],.022,'#c8662a','matte',5);b.box(.9,.42,1.17,.15,.19,.012,'#fbf8ee');b.text('Quittung',.9,.54,1.18,{size:.035,color:'#333'});return b}},

{id:'oerlikon-katzenleiter',title:'Priority to the right',caption:'Zurich cats commute by ladder. This one is a single track with no passing place, and both have been waiting since noon.',hint:'Look up along Baumackerstrasse: a small wooden stair, twice occupied.',x:356.7,z:-4043.9,ry:-.43,build(kit){const b=make(kit),W='#a87b4c';
  const ramp=(x0,y0,x1,y1,z=.32)=>{const L=Math.hypot(x1-x0,y1-y0),a=Math.atan2(y1-y0,x1-x0);b.at((x0+x1)/2,(y0+y1)/2,z,0,()=>{b.box(0,-.02,0,L,.035,.24,W,'wood');for(let i=0;i<Math.floor(L/.16);i++)b.box(-L/2+.1+i*.16,.015,0,.03,.02,.23,'#7a5233','wood')},1,0,a)};
  ramp(1.7,.05,-.9,1.05);b.box(-1.15,1.02,.3,.6,.04,.5,W,'wood');ramp(-.95,1.09,1.05,2.05);b.box(1.25,2.03,.28,.6,.04,.46,W,'wood');for(const[x,y]of[[-1.15,1.02],[1.25,2.03],[.3,.55],[.05,1.55]]){b.tube([[x,y-.32,.03],[x,y-.02,.4]],.018,'#6b7276','metal',5);b.box(x,y-.34,.02,.05,.36,.03,'#6b7276','metal')}
  b.window(1.25,2.07,.02,.8,1.0,{frame:'#f1ece0',sill:'#d8d1c0',shutters:'#4f6f5a'});b.box(1.05,2.09,.06,.25,.3,.03,'#8a5f38','wood').box(1.05,2.1,.075,.19,.24,.02,'#1b1714');b.box(1.62,2.07,.24,.5,.17,.2,'#9c4a32');for(let i=0;i<7;i++){ell(b,1.42+i*.065,2.29+i%2*.05,.26,.06,.07,.06,'#5a8a3c','leaf',6);ell(b,1.43+i*.065,2.33+i%2*.05,.31,.035,.035,.03,i%3?'#d83a3a':'#f1a0b4','matte',6)}
  b.at(-.05,1.53,.32,PI/2-.25,()=>cat(b,0,0,0,0,'#2b2a2d',{white:'#efeae0'}),1.05);b.at(.5,1.79,.32,-PI/2+.25,()=>cat(b,0,0,0,0,'#cf8440'),1.05);cat(b,-1.15,1.06,.32,.2,'#9a9ca0',{lie:true});
  b.at(-1.78,1.5,.08,0,()=>{b.at(0,.02,0,0,()=>b.box(-.17,-.17,0,.34,.34,.02,'#f4f2ea','paint').box(-.14,-.14,.012,.28,.28,.02,'#f0c02c','paint'),1,0,PI/4)});b.text('Einspur',-1.78,1.12,.07,{size:.1,color:'#222',bg:'#f4f2ea'});
  b.box(-.35,-.05,.45,.36,.05,.22,'#b8322c').cyl(-.35,0,.45,.08,.06,.05,'#e8e4da','paint',12);b.cyl(-.35,.045,.45,.07,.07,.008,'#8a5a3a','matte',10);return b}},

{id:'oerlikon-fondue',title:'One jacket, one fork, no regrets',caption:'It is too warm inside and too cold outside, so the fondue is on the balcony. A dropped piece of bread costs a round; the sparrow-hearted pay in Kirsch.',hint:'Follow the smell of cheese down Querstrasse and look at balcony height.',x:526.9,z:-4110.2,ry:.37,build(kit){const b=make(kit),Y=1.05;
  b.box(0,Y-.16,.75,3.1,.16,1.5,'#cfc8b8','stone');for(const s of[-1,1])b.box(s*1.25,-.6,.3,.16,Y+.46,.5,'#bdb5a4','stone');b.box(0,Y,.05,1.5,2.15,.06,'#f1ece0','wood').box(0,Y+.05,.07,1.3,2.0,.05,'#ffd9a0','light');b.box(0,Y+.05,.1,.05,2,.04,'#f1ece0','wood');
  b.at(0,Y,0,0,()=>{b.railing([[-1.5,0,.05],[-1.5,0,1.45],[1.5,0,1.45],[1.5,0,.05]],.78,'#39424a');
   table(b,0,.72,.8,.6,.72,'#8d683f');b.cyl(0,.72,.72,.1,.1,.02,'#33363a','metal',14).cyl(0,.74,.72,.03,.05,.06,'#f0a030','light',8);for(let i=0;i<3;i++){const a=i*2.1;b.cyl(Math.cos(a)*.1,.72,.72+Math.sin(a)*.1,.008,.008,.13,'#33363a','metal',5)}b.lathe(0,.85,.72,[[.02,0],[.13,.01],[.165,.07],[.16,.13],[.145,.13],[.14,.1]],'#b8402c','paint',18).cyl(0,.93,.72,.145,.145,.02,'#f3d26a','paint',18);b.tube([[.15,.93,.72],[.33,.96,.78]],.018,'#b8402c','paint',6);
   const fork=(p,q)=>{b.tube([p,q],.006,'#d5dadc','metal',4);b.box(q[0],q[1]-.02,q[2],.05,.045,.05,'#e0b878')};fork([-.42,1.12,.85],[-.05,1.13,.74]);b.tube([[-.05,1.11,.74],[-.04,1.02,.73],[-.03,.95,.72]],.008,'#f3d26a','paint',4);fork([.44,1.2,.95],[.62,1.05,1.62]);b.tube([[.62,1.02,1.62],[.62,.6,1.62],[.63,.25,1.62]],.007,'#f3d26a','paint',4);
   glass(b,.27,.72,.92);glass(b,-.26,.72,.94);b.cyl(.3,.72,.52,.035,.035,.18,'#3f6b45','glass',10).cyl(.3,.9,.52,.013,.03,.09,'#3f6b45','glass',8);b.cyl(-.27,.72,.5,.12,.09,.07,'#b98d55','wood',12);for(let i=0;i<7;i++)b.box(-.27+Math.sin(i*2.3)*.06,.775+i%2*.03,.5+Math.cos(i*2.3)*.06,.045,.04,.045,'#e0b878');
   for(const s of[-1,1]){b.box(s*.85,.42,.72,.42,.05,.42,'#9a6b3f','wood');for(const i of[-.17,.17])for(const j of[-.17,.17])b.box(s*.85+i,0,.72+j,.04,.42,.04,'#7a5233','wood')}
   person(b,-.85,0,.72,PI/2,{sit:true,coat:'#b8322c',hat:'wool',hatCol:'#2a57a5',scarf:'#f1ece0',hair:'#5d3a22',hands:[[-.12,1.1,.42],[.2,.78,.3]]});person(b,.85,0,.72,-PI/2+.25,{sit:true,coat:'#35506b',hat:'wool',hatCol:'#d4a02c',scarf:'#c0392b',beard:'#6b4a2c',hands:[[.02,1.2,.42],[.26,.8,.28]].reverse(),nod:.1})});
  b.at(.65,0,2.0,PI+.2,()=>dachshund(b,0,0,0,0),1.1,-.12);b.box(.6,.0,1.72,.07,.06,.07,'#e0b878');pigeon(b,.15,0,1.85,1.2);return b}},

{id:'oerlikon-coiffeur',title:'Back in five minutes (1998)',caption:'The barber sat down for a moment to test the chair. The customer’s hair has been growing since, but nobody has the heart.',hint:'On Franklinstrasse, one shop window is snoring.',x:464.8,z:-4052.5,ry:-.52,build(kit){const b=make(kit);
  bay(b,2.9,1.95,1.15,.55,'#23504a','#e9dcc0',()=>{for(let i=0;i<6;i++)b.box(-1.2+i*.48,.02,.09,.24,1.85,.012,'#d9c69c');b.box(-.72,.65,.11,.82,1.02,.04,'#c9a55a','gold').box(-.72,.69,.13,.74,.94,.03,'#b9cdd2','paint');b.box(.15,.98,.16,.62,.03,.16,'#6f4a2c','wood');for(let i=0;i<5;i++)b.cyl(-.07+i*.11,1.01,.16,.032,.036,.15,['#5f9a8a','#c9742e','#e8d9a0','#8a4a6a','#4a78a8'][i],'glass',9).sphere(-.07+i*.11,1.18,.16,.02,'#c8cdd0','metal',6);
   // the chair, the barber
   b.at(-.45,-.2,.55,0,()=>{b.cyl(0,.2,0,.2,.24,.05,'#c8cdd0','metal',16).cyl(0,.25,0,.05,.05,.14,'#c8cdd0','metal',10).box(0,.36,.02,.54,.12,.5,'#8e2a2a').box(0,.46,-.24,.5,.68,.1,'#8e2a2a').box(0,1.13,-.24,.26,.16,.09,'#8e2a2a');for(const s of[-1,1])b.box(s*.29,.55,.02,.06,.05,.42,'#c8cdd0','metal')});person(b,-.45,-.03,.5,.1,{sit:true,coat:'#f4f3ee',legs:'#2c3038',hair:'#8d8a84',asleep:true,nod:.28,tilt:.3,hands:[[-.28,.6,.2],[.16,.58,.32]]});b.at(-.45,-.03,.5,.1,()=>{for(const s of[-1,1])b.tube([[0,1.19,.17],[s*.05,1.18,.17],[s*.1,1.215,.13]],.013,'#8d8a84','matte',5)});b.at(-.28,.56,.84,.6,()=>{for(const s of[-1,1])b.at(0,0,0,0,()=>{b.box(0,.02,0,.014,.15,.008,'#dfe4e6','metal');b.torus(s*.012,-.03,0,.024,.006,'#1c1c1e','paint',10)},1,0,s*.2)});
   // the customer, patient and hairy
   person(b,.72,-.12,.45,-.25,{sit:true,coat:'#5b7fa3',hair:'#a5622c',beard:'#a5622c',hands:[[-.18,.72,.3],[.18,.72,.3]]});b.at(.72,-.12,.45,-.25,()=>{ell(b,0,1.36,-.05,.18,.16,.16,'#a5622c');for(const s of[-1,1])for(let i=0;i<3;i++)b.tube([[s*(.09+i*.02),1.36,-.02-i*.04],[s*(.17+i*.02),1.05,0],[s*(.15+i*.03),.5,.1],[s*(.2+i*.05),.1,.16]],.038,i%2?'#a5622c':'#8f5224','matte',6,true);b.tube([[0,1.15,.12],[.02,.9,.2],[0,.62,.24]],.06,'#a5622c','matte',7,true);b.at(0,.75,.36,0,()=>{b.box(-.1,0,0,.19,.25,.008,'#e6e1d2').box(.1,0,0,.19,.25,.008,'#e6e1d2').text('NEWS 1998',0,.19,.008,{size:.04,color:'#222'})},1,-.3)});cat(b,.18,.0,.92,.2,'#cf8440',{lie:true})});
  b.box(0,2.66,1.16,2.95,.34,.05,'#23504a','wood');b.text('COIFFEUR MORPHEUS',0,2.83,1.195,{size:.18,color:'#f0d58a',glow:.5});
  b.at(1.62,1.35,.25,0,()=>{b.cyl(0,0,0,.075,.075,.7,'#f4f2ea','paint',14);for(const[k,c]of[[0,'#c0302a'],[PI,'#2a57a5']]){const p=[];for(let i=0;i<=26;i++){const a=k+i*.5;p.push([Math.cos(a)*.074,i/26*.68+.01,Math.sin(a)*.074])}b.tube(p,.013,c,'paint',4)}b.sphere(0,.74,0,.085,'#c8cdd0','metal',10).cyl(0,-.06,0,.09,.09,.06,'#c8cdd0','metal',14).cyl(0,.7,0,.09,.09,.03,'#c8cdd0','metal',14).box(0,.3,-.14,.04,.04,.22,'#6b7276','metal')});
  b.text('Bin in 5 Min.\nzurück',-1.08,.86,1.17,{size:.07,color:'#222',bg:'#fbf8ee'});b.text('z z Z',-.35,2.22,.9,{size:.16,color:'#5b6f86'});return b}},
];

// x, z, direction the wall faces, name, trade, sign colour, letter colour, awning
const S=[
[519.1,-4089.1,-1.12,'Beck Zopfhuus','bakery','#7a4a22','#fff3d6','#c98a3a'],
[529.9,-4057.2,-1.19,'Velo Speichenglück','bicycles','#1f5f6b','#ffffff'],
[536.4,-4040.8,-1.19,'Trattoria Locomotiva','restaurant','#8c2a22','#fff0d0','#8c2a22'],
[545.4,-4026,-1.19,'Nähatelier Überwurf','tailor','#4a3a5e','#f4e9ff'],
[488.3,-4167.1,-1.19,'Marktcafé Rüeblitorte','cafe','#d9782d','#fff7e4','#d9782d'],
[494,-4153.2,-1.2,'Apotheke zum Märt','pharmacy','#1f7a4a','#ffffff'],
[499.5,-4139.2,-1.2,'Chäs Loch','cheese','#e0b13a','#3a2614','#e8c65a'],
[505.4,-4123.4,-1.18,'Buchhandlung Umschlag','books','#2b3f5c','#f3ead2'],
[424.1,-4163.3,-2.6,'Gelateria Undici','ice cream','#e58fa4','#ffffff','#f3c1cc'],
[411.3,-4126.2,-1.2,'Optik Adlerauge','optician','#22343c','#e8f3f5'],
[546.4,-4102,-2.78,'Kafi Kurzschluss','cafe','#22252b','#ffd24a','#33363a'],
[531.7,-4097.3,-2.82,'Uhren Unruh','watchmaker','#2a2f38','#d9b85a'],
[467.5,-4072.8,-2.78,'Blumen Vergissmeinnicht','flowers','#47704a','#ffffff','#7da56a'],
[492,-4081.8,-2.79,'Spielwaren Purzel','toys','#c93a3a','#fff2b8'],
[555.5,-4121.5,.36,'Confiserie Schoggitaler','chocolate','#4a2a1e','#f0cf8a','#6b3f2c'],
[566.8,-4144.2,1.79,'Reisebüro Fernweh','travel','#1d6fa5','#ffffff'],
[562.4,-4163.4,1.79,'Schuhhaus Barfuss','shoes','#5c3b2a','#f6e6cc'],
[572.4,-4193.6,-1.35,'Pho Drache Elf','restaurant','#a8231f','#ffe08a'],
[569.3,-4207.1,-1.35,'Handy Klinik Nord','phone repair','#2f3f9a','#ffffff'],
[605.8,-4089.8,-1.35,'Kebab Bosporus Nord','takeaway','#b5402a','#fff3d0'],
[609.6,-4075.5,-1.35,'Eisenwaren Schraubzwing','hardware','#39434a','#ffb13a'],
[591.7,-4086.6,1.8,'Kiosk am Gleis Elf','kiosk','#1c4d8c','#ffffff'],
[590.2,-4055.9,1.81,'Musikhaus Halbton','music','#2c2430','#f0d8a8'],
[596,-4028.5,1.8,'Coiffeur Schnittig','hairdresser','#1f1f22','#f4c6d2'],
[624.7,-4008.4,-1.35,'Metzgerei Wurstkunst','butcher','#94241f','#ffffff','#c9544a'],
[628.5,-3993.5,-1.34,'Tamil Spice Corner','groceries','#e0861f','#3a1408','#e9a84a'],
[628.4,-4189.7,-2.03,'Restaurant Stellwerk','restaurant','#3b4a3f','#f1e2b4'],
[612.7,-4197.6,1.1,'Brockenstube Trouvaille','second hand','#6b5a3a','#fff1cf'],
[637.5,-4308.5,-1.33,'Pizzeria Funkenflug','restaurant','#2f6a3c','#ffffff','#b8322c'],
[616.6,-4288.1,1.81,'Hotel Zwischenhalt','hotel','#26354f','#e9d9a4'],
[652.6,-4126.4,-2.98,'Rennvelo Steilkurve','bicycles','#c0302a','#ffffff'],
[637.5,-4147.9,.16,'Weinkeller Zapfenstreich','wine','#5a1f33','#f0d9b8'],
[590.9,-4249,.24,'Waschsalon Schleudergang','laundry','#3a8fb0','#ffffff'],
[487.1,-4038.2,-.53,'Schreinerei Holzwurm','carpenter','#7d5a33','#fff0d2'],
[582.8,-3983.2,-.53,'Yoga im dritten Stock','yoga','#7a8f7a','#ffffff'],
[576.4,-4041.1,-2.92,'Bar Zum letzten 11i','bar','#1b2138','#ffcf5a'],
];
const shops=S.map(([x,z,r,name,kind,color,text,awning],i)=>({x:+(x+Math.sin(r)).toFixed(1),z:+(z+Math.cos(r)).toFixed(1),name,kind,color,text,...(awning&&{awning}),...(i%3===0&&{blade:true})}));
export default{id:'q-oerlikon',name:'Oerlikon',x:501,z:-4109,finds,shops,lines:[
'Mir sind nöd am Rand vo Züri. Züri hört eifach bi eus uf.',
'S Elfi chunnt grad. Also s nächscht Elfi. Oder s übernächscht.',
'Bisch au scho im MFO-Park iigschlafe? D Chlematis isch schnäller als du.',
'Ich gang nöd i d Stadt. Ich han da alles, sogar en Turm.',
'Uf em Märt chaufsch eis Rüebli und chunnsch mit drei Chäs hei.',
'Dörf ich schnäll dure? Min Zug isch scho am Pfiife.',
'Früher haben wir hier Lokomotiven gebaut. Heute bauen wir Termine.',
'In Oerlikon zieht nicht nur der Mieter um, sondern gleich das Haus.',
'Sie suchen den Bahnhof? Der ist auf beiden Seiten, das ist ja das Problem.',
'Six minutes to the main station. Twenty to find my platform.',
'They moved an entire brick building here. My landlord cannot move a radiator.',
'I came for a concert at the Hallenstadion and stayed for the bakery.']};
