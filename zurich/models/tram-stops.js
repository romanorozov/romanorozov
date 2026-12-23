// The furniture of a Zurich tram or bus stop. Front (+z) looks at the rails. Lettering, line plates and the departure board come from systems/tram-stops.js.
const BLUE='#0a5fa8',DARK='#2b3034',STEEL='#aeb4b7',WOOD='#9a6b3f';
export default{id:'tram-stops',provides:['bus_stop','stop_shelter','stop_ticket','stop_board'],variants:{bus_stop:1,stop_shelter:3,stop_ticket:1,stop_board:1},
make(kit,name,v=0){const B=new kit.Builder();
 if(name==='bus_stop'){ // round post, frame of the sign, timetable case underneath; the sign hangs towards +x
  B.cyl(0,-.3,0,.045,.045,3.32,STEEL,'metal',10).cyl(0,3.02,0,.055,.03,.05,DARK,'metal',10).cyl(0,0,0,.1,.08,.06,DARK,'metal',12);
  B.box(.58,2.38,0,1.08,.045,.07,STEEL,'metal').box(.58,2.93,0,1.08,.045,.07,STEEL,'metal').box(.58,2.42,0,1.04,.52,.045,BLUE,'paint');
  B.box(.4,1.02,0,.68,.86,.07,DARK,'paint').box(.4,.98,0,.72,.04,.1,STEEL,'metal').box(.4,1.88,0,.72,.04,.1,STEEL,'metal').box(.03,1.2,0,.08,.06,.05,STEEL,'metal').box(.03,1.7,0,.08,.06,.05,STEEL,'metal');return B}
 if(name==='stop_board'){ // departure board on its own mast, screen on both sides
  B.cyl(0,-.3,0,.07,.07,3.8,DARK,'metal',12).cyl(0,0,0,.14,.12,.05,DARK,'metal',12);
  B.box(.92,2.62,0,1.66,.98,.2,DARK,'paint').box(.92,3.6,0,1.76,.05,.3,STEEL,'metal').box(.06,2.8,0,.1,.08,.14,DARK,'metal').box(.06,3.35,0,.1,.08,.14,DARK,'metal');
  B.box(.92,2.6,0,1.5,.02,.1,STEEL,'metal');return B}
 if(name==='stop_ticket'){ // blue ticket machine: screen, card reader, slot, tray
  B.box(0,-.2,0,.72,.3,.46,'#4b5054','matte').box(0,.1,0,.78,1.62,.52,BLUE,'paint').box(0,1.72,0,.84,.06,.6,'#e9edee','paint');
  B.box(0,1.55,.262,.66,.12,.02,'#e9edee','paint').box(-.08,1.02,.262,.5,.42,.02,'#15191b','paint').box(-.08,1.06,.274,.43,.33,.012,'#9fd0ea','light').box(-.17,1.28,.284,.2,.06,.008,'#ffffff','light').box(-.17,1.18,.284,.2,.06,.008,'#e8b23a','light').box(.06,1.18,.284,.18,.16,.008,'#3b87c4','light');
  B.box(.28,1.12,.27,.12,.2,.04,'#22272a','paint').box(.28,1.17,.295,.08,.08,.01,'#6fd08a','light').box(.28,.94,.27,.1,.06,.03,STEEL,'metal').box(0,.44,.255,.5,.2,.03,'#22272a','matte').box(0,.42,.28,.54,.03,.06,STEEL,'metal').box(-.2,.8,.265,.18,.05,.02,STEEL,'metal');return B}
 // shelter: steel posts, glass back and sides, thin flat roof with a lit strip, slatted wooden bench
 const W=[5.8,3.9,3][v],D=[1.5,1.4,1.05][v],n=[4,3,2][v],H=2.42;
 for(let i=0;i<=n;i++){const x=-W/2+.06+(W-.12)*i/n;B.box(x,-.4,-D/2+.05,.07,H+.4,.07,DARK,'metal');if(i)B.box(x-(W-.12)/n/2,.28,-D/2+.05,(W-.12)/n-.09,H-.5,.014,'#c6dcdd','pane')}
 for(const s of[-1,1]){B.box(s*(W/2-.06),-.4,D/2-.3,.07,H+.4,.07,DARK,'metal').box(s*(W/2-.06),.28,-.14,.014,H-.5,D-.5,'#c6dcdd','pane').box(s*(W/2-.06),.2,-.12,.05,.05,D-.42,DARK,'metal')}
 B.box(0,.2,-D/2+.05,W-.12,.05,.05,DARK,'metal').box(0,H-.2,-D/2+.05,W-.12,.05,.05,DARK,'metal');
 for(const y of[1.05,1.5])for(let i=0;i<n*5;i++)B.box(-W/2+.2+(W-.4)*(i+.5)/(n*5),y,-D/2+.063,.1,.04,.006,'#eef2f2','matte'); // marks so that nobody walks into the glass
 B.box(0,H,.08,W+.3,.13,D+.4,'#3a4044','paint').box(0,H+.13,.08,W+.18,.03,D+.28,'#777c79','matte').box(0,H-.022,.08,W-.3,.03,.12,'#fff1d2','glow').box(0,H-.16,D/2+.31,Math.min(W-.3,2.5),.42,.05,BLUE,'paint');
 const L=W*.56,X=-W*.12;for(let i=0;i<4;i++)B.box(X,.46,-D/2+.2+i*.105,L,.035,.085,WOOD,'wood');for(let i=0;i<2;i++)B.box(X,.68+i*.13,-D/2+.15,L,.09,.03,WOOD,'wood');
 for(const s of[-1,0,1])B.box(X+s*(L/2-.2),0,-D/2+.34,.05,.46,.34,DARK,'metal');
 B.box(W/2-.62,.95,-D/2+.1,.7,1,.05,DARK,'paint').box(W/2-.62,.99,-D/2+.13,.62,.92,.012,'#f2f1ea','matte').box(W/2-.62,1.78,-D/2+.138,.62,.13,.01,BLUE,'matte');
 for(let i=0;i<9;i++)B.box(W/2-.62,1.06+i*.075,-D/2+.138,.52,.018,.006,i%3?'#8a8f92':'#3f6f9e','matte');
 return B}};
