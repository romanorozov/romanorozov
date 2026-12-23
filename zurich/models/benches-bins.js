// Everything a Zurich pavement is furnished with: slat benches, the steel Abfallhai, bottle banks, post boxes, hydrants, flags, small sculptures.
// Front faces +z. Lettering lives in one shared atlas, so copies stay instanced.
const PI=Math.PI,GREEN='#2f5a41',IRON='#2b3130',STEEL='#c9cfd1',GRANITE='#a5a49e',YELLOW='#ffcc00',RED='#c4281f',BLUE='#0f5ba7';
const F='"Helvetica Neue",Arial,sans-serif',S=1024;
// atlas cells: x,y,w,h in pixels
const CELL={wc:[0,0,512,128],post:[512,0,256,128],times:[768,0,128,128],man:[896,0,128,128],binA:[0,128,256,64],binB:[0,192,256,64],white:[256,128,128,128],green:[384,128,128,128],brown:[512,128,128,128],metal:[640,128,128,128],sack:[768,128,128,128],volt:[896,128,128,128],
 rules:[0,256,256,128],zh:[256,256,128,128],ch:[384,256,128,128],ewz:[512,256,128,128],coin:[640,256,128,128],snack:[0,384,256,512],ticket:[256,384,256,512],atm:[512,384,256,384],pano:[0,900,1024,124]};
let shared;
function atlas(kit){
 if(shared)return shared;const T=kit.THREE,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');
 const cell=(k,bg,fn)=>{const[x,y,w,h]=CELL[k];g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.translate(x,y);g.fillStyle=bg;g.fillRect(0,0,w,h);fn(w,h);g.restore()};
 const t=(s,x,y,px,col,w=700,al='center')=>{g.font=`${w} ${px}px ${F}`;g.textAlign=al;g.textBaseline='middle';g.fillStyle=col;g.fillText(s,x,y)};
 const r=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 cell('wc','#0f4f9a',()=>{t('ZüriWC',256,68,92,'#fff')});
 cell('man','#0f4f9a',()=>{g.fillStyle='#fff';for(const[x,sk]of[[38,0],[90,1]]){g.beginPath();g.arc(x,26,10,0,7);g.fill();if(sk){g.beginPath();g.moveTo(x,38);g.lineTo(x+22,84);g.lineTo(x-22,84);g.fill();r(x-9,84,7,28,'#fff');r(x+2,84,7,28,'#fff')}else{r(x-14,40,28,38,'#fff');r(x-11,78,9,34,'#fff');r(x+2,78,9,34,'#fff')}}});
 cell('post',YELLOW,()=>{t('DIE POST',128,66,50,'#111',800)});
 cell('times','#fff',()=>{t('Leerung',64,20,22,'#111');['Mo–Fr','Samstag','Sonntag'].forEach((s,i)=>{r(8,38+i*28,112,2,'#bbb');t(s,10,54+i*28,17,'#222',500,'left');r(88,49+i*28,28,9,i<2?'#555':'#ddd')})});
 cell('binA','#1a63ad',()=>{t('Merci, hesch troffe!',128,34,23,'#fff')});
 cell('binB','#f3f3ef',()=>{t('Stadt Zürich',128,34,32,'#1b2f52')});
 for(const[k,bg,fg,s]of[['white','#f4f4f0','#222','weiss'],['green','#1d7a43','#fff','grün'],['brown','#6d4226','#fff','braun']])cell(k,bg,()=>{t('Glas',64,42,40,fg);t(s,64,88,36,fg,500)});
 cell('metal','#5a7f9e',()=>{t('Metall',64,44,36,'#fff');t('Dosen',64,88,30,'#fff',500)});
 cell('sack','#f6f7f6',()=>{t('Züri-',64,42,42,BLUE,800);t('Sack',64,86,42,BLUE,800)});
 cell('volt','#c4cac5',()=>{g.fillStyle='#111';g.beginPath();g.moveTo(64,8);g.lineTo(124,116);g.lineTo(4,116);g.fill();g.fillStyle='#ffd21c';g.beginPath();g.moveTo(64,22);g.lineTo(112,109);g.lineTo(16,109);g.fill();g.fillStyle='#111';g.beginPath();[[70,42],[50,76],[63,76],[56,102],[80,66],[66,66]].forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.fill()});
 cell('ewz','#fff',()=>{t('ewz',64,62,58,'#d3122e',800)});
 cell('rules','#fff',()=>{r(0,0,256,34,'#1b4f8f');t('Wertstoff-Sammelstelle',128,18,21,'#fff');t('Danke für Ihre Rücksicht:',12,54,18,'#222',700,'left');t('Kein Einwurf in der Nacht',12,80,18,'#222',500,'left');t('und an Sonn- und Feiertagen',12,104,18,'#222',500,'left')});
 // Zurich: divided from the upper hoist corner, white above, blue below
 cell('zh','#fff',(w,h)=>{g.fillStyle='#0d72b9';g.beginPath();g.moveTo(0,0);g.lineTo(w,h);g.lineTo(0,h);g.fill()});
 cell('ch','#da291c',()=>{r(52,24,24,80,'#fff');r(24,52,80,24,'#fff')});
 cell('coin','#d9d6cc',()=>{t('Fernrohr',64,40,25,'#222');t('CHF 1.–',64,82,28,'#222')});
 cell('snack','#20242a',(w)=>{const R=kit.rng(7),P=['#e8b21e','#c8312a','#2f7fb8','#4a9a4d','#e9e3d2','#7a4a2a','#e67a22','#8b2e6b'];for(let j=0;j<6;j++){const y=14+j*82;r(6,y,w-12,72,'#e9ebe6');for(let i=0;i<6;i++){const q=P[R()*8|0],x=12+i*40,b=j>3;if(b){r(x+9,y+22,16,44,q);r(x+13,y+10,8,12,'#ddd');r(x+9,y+36,16,12,'#fff')}else{r(x+2,y+16,30,50,q);r(x+6,y+28,22,12,'#fff');r(x+2,y+16,30,4,'#0003')}}r(6,y+66,w-12,7,'#8d9598');for(let i=0;i<6;i++)t(String(j+1)+(i+1),28+i*40,y+70,9,'#111')}});
 cell('ticket','#e8ebec',(w)=>{r(0,0,w,92,'#0f5ba7');t('Tickets',w/2,50,58,'#fff');r(24,112,150,190,'#10263d');r(30,118,138,24,'#2f7fc4');t('Wohin?',99,130,18,'#fff');['Zone 110','Kurzstrecke','Tageskarte','ZVV-Netz'].forEach((s,i)=>{r(32,150+i*36,134,30,i%2?'#dfe9f2':'#fff');t(s,99,166+i*36,17,'#123')});r(192,112,44,70,'#222b30');r(198,120,32,34,'#8fb7c9');r(192,200,44,12,'#111');r(192,232,44,12,'#111');t('Karte',214,190,12,'#234');t('Noten',214,223,12,'#234');r(60,350,136,90,'#1b2126');r(68,358,120,10,'#59636a');t('Billette · Billets · Biglietti',128,474,15,'#345',500)});
 cell('atm','#d4dadd',(w)=>{r(0,0,w,70,'#113f7c');t('Bancomat',w/2,38,44,'#fff');r(28,90,140,116,'#0c2c4c');t('Grüezi',98,128,32,'#fff');t('Karte einführen',98,168,16,'#bcd8ee',500);r(188,100,46,12,'#0a0a0a');r(186,96,50,3,'#35c46a');r(188,150,46,40,'#59636a');r(28,226,200,20,'#15191c');r(64,264,128,104,'#8c969b');for(let i=0;i<12;i++)r(72+(i%4)*29,270+(i/4|0)*32,24,26,i%4===3?['#c33','#dc2','#3a5'][i/4|0]:'#eef')});
 // the Alps from the lake end, east (left) to west (right)
 cell('pano','#e4e0d2',(w)=>{const pk=[[40,62,'Säntis 2502'],[190,58,'Speer 1951'],[330,38,'Glärnisch 2914'],[485,24,'Tödi 3613'],[615,32,'Clariden 3267'],[745,38,'Gr. Windgällen 3187'],[930,40,'Titlis 3238']],R=kit.rng(4);g.strokeStyle='#26323a';g.lineWidth=2;g.fillStyle='#b9c0bd';g.beginPath();g.moveTo(0,98);let px=0,py=80;for(const[x,y]of[...pk,[1024,76]]){const m=(px+x)/2;g.lineTo(m-10,Math.max(py,y)+16);g.lineTo(m+8,Math.max(py,y)+8+R()*8);g.lineTo(x-14,y+12);g.lineTo(x,y);px=x;py=y;g.lineTo(x+12,y+9)}g.lineTo(1024,98);g.fill();g.stroke();for(const[x,,s]of pk)t(s,Math.min(Math.max(x,62),950),112,14,'#1c262c',600);t('Zürichsee',560,88,15,'#35586c',500);r(0,98,w,2,'#35586c')});
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
 const M=o=>new T.MeshStandardMaterial({map,roughness:.55,...o});
 shared={sign:kit.patch(M({polygonOffset:true,polygonOffsetFactor:-2}),{}),lit:kit.patch(M({polygonOffset:true,polygonOffsetFactor:-2,roughness:.3}),{emit:'totalEmissiveRadiance+=diffuseColor.rgb*(.12+uNight*.95);'}),
  flag:kit.patch(M({side:T.DoubleSide,roughness:.85}),{vhead:'varying float vFold;\n',head:'varying float vFold;',
   vert:`{float u=position.x-.07,w=clamp(uWind,0.,1.),ph=0.;
#ifdef USE_INSTANCING
ph=instanceMatrix[3].x*.7+instanceMatrix[3].z*.4;
#endif
float a=u*(3.6-w)-uTime*(3.+4.*w)+position.y*.7+ph,k=smoothstep(0.,.7,u);
transformed.z+=k*(sin(a)*.15+sin(a*1.9+1.)*.05);transformed.y-=u*u*.2*(1.-w)+k*.03*sin(a*.8);transformed.x-=u*(.14*(1.-w)+.03*cos(a));vFold=k*(cos(a)*.17+cos(a*1.9+1.)*.08);}`,color:'diffuseColor.rgb*=.93+vFold;'})};
 return shared}
export default{id:'benches-bins',
 provides:['bench','bench_round','waste_basket','recycling','post_box','waste_disposal','vending_machine','bollard','fire_hydrant','toilets','street_cabinet','atm','flagpole','viewpoint','artwork'],
 // benches are picked at random on the map: the green slat bench is the common one, so it fills slots 4 to 7 too
 variants:{bench:8,bench_round:1,waste_basket:3,recycling:2,post_box:2,waste_disposal:2,vending_machine:2,bollard:3,fire_hydrant:3,toilets:1,street_cabinet:2,atm:1,flagpole:2,viewpoint:1,artwork:5},
 make(kit,name,v=0){
  const T=kit.THREE,b=new kit.Builder(),L={sign:[],lit:[],flag:[]},A=atlas(kit);
  /** smooth surface from fn(u,v), u to the right and v upwards seen from outside */
  const grid=(fn,nu,nv,col,mat)=>{const p=[],ix=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)p.push(...fn(i/nu,j/nv));for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,c=a+nu+1;ix.push(a,a+1,c+1,a,c+1,c)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();b.geo(g,col,mat)};
  const uv=(g,k)=>{const[x,y,w,h]=CELL[k],a=g.attributes.uv;for(let i=0;i<a.count;i++)a.setXY(i,(x+2+a.getX(i)*(w-4))/S,1-(y+2+(1-a.getY(i))*(h-4))/S)};
  /** picture k from the atlas on a w by h plate centred at x,y,z, facing +z */
  const put=(k,x,y,z,w,h,to='sign',nx=1,ny=1)=>{const g=new T.PlaneGeometry(w,h,nx,ny);uv(g,k);g.translate(x,y,z);g.applyMatrix4(b.m);L[to].push(g.toNonIndexed())};
  /** the same, bent round a cylinder standing on the axis */
  const wrap=(k,y,r,w,h)=>{const g=new T.PlaneGeometry(w,h,6,1);uv(g,k);const p=g.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i)/r;p.setXYZ(i,Math.sin(a)*r,y+p.getY(i),Math.cos(a)*r)}g.computeVertexNormals();g.applyMatrix4(b.m);L.sign.push(g.toNonIndexed())};
  const beam=(x,y,z,w,h,d,rx,col,mat)=>b.at(x,y,z,0,()=>b.box(0,-h/2,0,w,h,d,col,mat),1,rx);
  const ringSeat=(r0,r1,n)=>{for(let i=0;i<n;i++){const a=i/n*2*PI,e=PI/n-.012,q=(r,t,y)=>[Math.sin(t)*r,y,Math.cos(t)*r];for(const[p,o]of[[r0,(r0+r1)/2-.012],[(r0+r1)/2+.012,r1]]){b.face([q(o,a-e,.46),q(o,a+e,.46),q(p,a+e,.46),q(p,a-e,.46)],GREEN,'wood');b.face([q(o,a-e,.41),q(o,a+e,.41),q(o,a+e,.46),q(o,a-e,.46)],GREEN,'wood')}b.at(0,0,0,a+PI/n,()=>{b.box(0,0,(r0+r1)/2+.1,.05,.41,.06,IRON,'metal');b.box(0,.36,(r0+r1)/2,.05,.05,r1-r0-.04,IRON,'metal')})}};
  const make={
   bench(){
    if(v===1){b.box(0,.36,0,1.9,.13,.5,'#b4b2ab','stone');for(const s of[-1,1])b.box(s*.62,-.1,0,.3,.46,.38,'#8d8c86','stone');b.box(0,.335,0,1.8,.025,.42,'#5f5e5a','stone');return}
    if(v===2){ringSeat(.62,1.06,8);b.cyl(0,-.05,0,.58,.6,.6,GRANITE,'stone',12,true).cyl(0,.4,0,.57,.57,.1,'#4a3a2c','matte',12);// clipped box, a little shaggy
     {const r=.47,c='#35552a',o=4, g=new T.IcosahedronGeometry(r,2),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.075*Math.sin(x*23+o)*Math.sin(y*27+o)+.06*Math.sin(z*31+x*11+o);p.setXYZ(i,x*k,y*k*.86,z*k)}b.geo(g,c,'leaf',new T.Matrix4().makeRotationY(o).setPosition(0,.84,0))}return}
    if(v===3){ // long timber seat for looking at the lake
     const c='#a98a5f';[[.3,.4,.12],[.17,.41,.03],[.04,.4,-.06],[-.09,.385,-.1]].forEach(p=>beam(0,p[1],p[0],2.3,.04,.115,-p[2],c,'wood'));for(let i=0;i<4;i++){const q=i*.125;beam(0,.5+q,-.2-q*.34,2.3,.112,.035,-.33,c,'wood')}
     for(const s of[-.85,.85]){beam(s,.34,.09,.07,.06,.5,.08,IRON,'metal');beam(s,.6,-.255,.07,.62,.03,-.33,IRON,'metal');b.box(s,-.05,.05,.09,.38,.12,IRON,'metal');b.box(s,-.03,.05,.12,.05,.46,IRON,'metal')}return}
    // the green slat bench on cast-iron legs
    const c=v%2?'#2f5a41':'#28523b';[[.245,.425,.35],[.155,.447,.1],[.06,.448,-.02],[-.035,.44,-.1],[-.125,.43,-.12]].forEach(p=>beam(0,p[1],p[0],1.9,.032,.08,p[2],c,'wood'));
    [[.54,-.212],[.65,-.245],[.76,-.283],[.86,-.323]].forEach(p=>beam(0,p[0],p[1],1.9,.085,.028,-.33,c,'wood'));
    for(const s of[-.68,.68])b.at(s-.022,0,0,PI/2,()=>{b.slab([[-.3,-.04],[-.24,-.04],[-.2,.36],[.13,.38],[.17,.1],[.25,-.04],[.33,-.04],[.235,.17],[.185,.43],[.37,.93],[.325,.93],[.13,.425],[-.27,.42]],.044,.044,IRON,'metal')})},
   bench_round(){ringSeat(.8,1.26,10)},
   waste_basket(){ // Abfallhai: a steel tube with a shark's grin
    const R=[.22,.22,.19][v],k=[1,1,.86][v],col=[STEEL,'#d3d8d9','#4b5458'][v],mat=v<2?'metal':'paint',W=1.22,n=24;
    const m=t=>Math.max(0,1-(t/W)**2),lo=t=>(.83+.085*m(t))*k,hi=t=>(.832+.225*Math.sqrt(m(t)))*k,top=t=>(1.17-.065*Math.cos(t))*k,A2=u=>-PI+2*PI*u,P=(t,r,y,f=0)=>[Math.sin(t)*r,y,Math.cos(t)*r+f];
    b.cyl(0,-.03,0,R*.86,R*.86,.08,'#2a2e30','matte',14,true);
    grid((u,w)=>{const t=A2(u);return P(t,R,.05+w*(lo(t)-.05))},n,1,col,mat);
    grid((u,w)=>{const t=A2(u);return P(t,R,hi(t)+w*(top(t)-hi(t)),.045*m(t)*(1-w*.35))},n,1,col,mat);
    grid((u,w)=>{const t=A2(u),q=1-w;return P(t,R*q,1.17*k-.065*k*Math.cos(t)*q+.055*(1-q*q),.045*.65*m(t)*q)},n,2,col,mat);
    grid((u,w)=>P(-A2(u),R-.012,(.74+w*.33)*k),16,1,'#15181a','matte'); // dark inside wall
    grid((u,w)=>{const t=(u*2-1)*W;return P(t,R-w*.05,lo(t)-w*.035+.001)},12,1,'#8f979a',mat);
    grid((u,w)=>{const t=(u*2-1)*W;return P(t,R-.05*(1-w),hi(t)+.012*(1-w),.045*m(t))},12,1,'#6d7578',mat);
    b.cyl(0,.76*k,0,R*.72,R*.72,.32*k,'#0b0c0d','matte',12);
    if(v<2)wrap(v?'binA':'binB',.66,R+.004,.3,.075);else wrap('binB',.55,R+.004,.24,.06);
    if(v===1)b.box(R+.035,.8,0,.07,.13,.1,'#9aa2a5','metal');
    b.box(0,.36*k,-R-.012,.05,.05,.03,'#777f82','metal')},
   recycling(){
    const K=['white','green','brown'],C=['#e9e9e3','#1d7a43','#6d4226'];
    if(v===0){b.row(3,1.36,0,0,i=>b.at(-1.36,0,0,()=>{b.box(0,.07,0,1.24,1.12,1.05,'#9aa4a3','paint');for(const s of[-1,1])b.box(s*.5,-.03,0,.14,.12,.95,'#3a4042');
      b.at(0,1.19,0,PI/2,()=>b.slab([[-.55,0],[.55,0],[.4,.33],[-.4,.33]],.62,1.24,C[i],'paint'));b.box(0,1.52,0,.14,.12,.05,'#30363a','metal');
      b.at(0,1.35,.482,0,()=>{for(const s of[-.3,.3])b.cyl(s,-.01,0,.125,.125,.03,'#17191a','matte',10)},1,PI/2-.43);
      put(K[i],0,.78,.536,.5,.5)}));b.box(2.3,-.05,-.2,.06,2,.06,'#6f787b','metal').box(2.3,1.42,-.16,.82,.42,.03,'#fff');put('rules',2.3,1.63,-.134,.8,.4);return}
    b.box(0,-.03,0,3.3,.05,1.15,'#7f8686','metal');[...K,'metal'].forEach((q,i)=>b.at(-1.2+i*.8,.02,0,()=>{b.cyl(0,0,0,.25,.25,1.02,STEEL,'metal',14,true);b.at(0,1.02,0,0,()=>b.lathe(0,0,0,[[.25,0],[.25,.05],[.17,.13],[0,.16]],[...C,'#5a7f9e'][i],'paint',14));b.at(0,.84,.235,0,()=>b.cyl(0,0,0,.115,.1,.035,'#111314','matte',12),1,PI/2);wrap(q,.45,.254,.3,.3)}))},
   post_box(){
    const box=()=>{b.box(0,0,0,.5,.66,.34,YELLOW,'paint');b.at(0,.66,0,PI/2,()=>b.slab([[-.2,0],[.19,0],[.17,.05],[-.02,.085],[-.17,.05]],.265,.53,'#f2bf00','paint'));b.box(0,.5,.175,.36,.045,.02,'#1a1a1a').box(0,.55,.195,.4,.02,.06,'#d9aa00','paint');put('post',0,.36,.18,.36,.18);put('times',-.09,.14,.18,.18,.18);b.cyl(.16,.12,.17,.02,.02,.012,'#777','metal',8)};
    if(v===0){b.box(0,-.05,0,.36,.09,.3,'#5b6163').box(0,.04,-.05,.13,.8,.11,'#5b6163','metal');b.at(0,.82,0,box)}
    else{for(const s of[-.2,.2])b.box(s,-.05,-.14,.05,1.6,.04,'#6b7376','metal');b.at(0,.86,.06,box)}},
   waste_disposal(){
    const bag=(x,z,s,r)=>b.at(x,0,z,r,()=>{b.lathe(0,0,0,[[.001,0],[.2,.01],[.26,.14],[.24,.32],[.13,.47],[.035,.54],[.09,.63]],'#eef0ee','paint',9);wrap('sack',.23,.27,.2,.2)},s);
    if(v===0){b.at(0,.18,0,PI/2,()=>b.slab([[-.32,0],[.32,0],[.42,.95],[-.42,.95]],.6,1.2,'#5b666a','paint'));b.at(0,1.13,0,PI/2,()=>b.slab([[-.45,0],[.45,0],[.38,.09],[-.05,.15],[-.42,.1]],.65,1.3,'#3f484b','paint'));for(const x of[-.48,.48])for(const z of[-.26,.26])b.at(x-.03,.1,z,PI/2,()=>b.cyl(0,0,0,.1,.1,.06,'#1b1d1e','matte',8),1,PI/2);b.box(0,.98,.425,1.0,.04,.05,'#2b3134');put('sack',0,.66,.385,.3,.3);bag(1,.05,1,.3);return}
    bag(-.3,0,1,.2);bag(.24,.06,.95,-.35);bag(0,-.36,1.08,.1)},
   vending_machine(){
    if(v===0){b.box(0,.06,0,.98,1.78,.78,'#a4262c','paint').box(0,-.03,0,.9,.09,.7,'#1d1f21');b.box(-.1,.36,.375,.7,1.22,.05,'#15181b');put('snack',-.1,1.0,.408,.62,1.14,'lit');b.box(.37,.9,.385,.17,.5,.03,'#2a2e31').box(.37,1.24,.4,.12,.09,.02,'#8fe0b0','glow').box(-.1,.14,.385,.62,.15,.03,'#0e1011');for(let i=0;i<3;i++)b.box(.37,1.12-i*.055,.402,.1,.035,.015,STEEL,'metal');b.box(0,1.64,.39,.96,.17,.03,'#f3eee0');word('Znüni & Zvieri',0,1.725,.41,.8,.13);return}
    b.box(0,-.05,0,.6,.12,.36,'#3b4346').box(0,.07,0,.8,1.75,.46,'#c3cacc','paint').box(0,1.82,.02,.86,.07,.56,BLUE,'paint');put('ticket',0,1.02,.242,.74,1.5,'lit')},
   bollard(){
    if(v===0)b.lathe(0,-.05,0,[[.1,0],[.1,.12],[.062,.17],[.055,.72],[.078,.75],[.078,.78],[.04,.81],[.078,.86],[.085,.9],[.06,.96],[0,.985]],IRON,'paint',12);
    else if(v===1){b.cyl(0,-.05,0,.05,.05,1.0,'#a8afb1','metal',12).cyl(0,.95,0,.05,.03,.02,'#a8afb1','metal',12).cyl(0,.74,0,.053,.053,.09,'#f2f2ee','paint',12,true).cyl(0,.65,0,.053,.053,.09,RED,'paint',12,true)}
    else b.lathe(0,-.1,0,[[.17,0],[.155,.7],[.13,.78],[.07,.82],[0,.83]],GRANITE,'stone',10)},
   fire_hydrant(){
    const cap=(y,s,r=.05)=>b.at(s*.1,y,0,s*PI/2,()=>{b.cyl(0,0,0,r,r,.075,RED,'paint',9).cyl(0,.07,0,r*1.2,r*1.2,.045,'#b9bfc1','metal',6)},1,PI/2);
    if(v===0){b.lathe(0,-.05,0,[[.17,0],[.17,.09],[.115,.11],[.1,.2],[.1,.66],[.13,.67],[.13,.72]],RED,'paint',12);b.lathe(0,.67,0,[[.13,0],[.125,.09],[.09,.16],[.035,.19],[.035,.24],[0,.245]],YELLOW,'paint',12);cap(.53,1);cap(.53,-1)}
    else if(v===1){b.lathe(0,-.05,0,[[.14,0],[.14,.07],[.085,.09],[.085,.62]],RED,'paint',12);b.lathe(0,.57,0,[[.12,0],[.13,.03],[.13,.24],[.1,.3],[0,.33]],YELLOW,'paint',12);b.box(0,.89,0,.05,.05,.05,'#8b9294','metal');cap(.68,1,.045);cap(.68,-1,.045);b.at(0,.68,.11,0,()=>b.cyl(0,0,0,.055,.055,.08,YELLOW,'paint',9).cyl(0,.075,0,.066,.066,.04,'#b9bfc1','metal',6),1,PI/2)}
    else{b.lathe(0,-.05,0,[[.18,0],[.18,.06],[.13,.09],[.12,.5],[.145,.52],[.145,.8]],RED,'paint',12);b.lathe(0,.75,0,[[.15,0],[.15,.04],[.11,.1],[0,.13]],YELLOW,'paint',12);b.cyl(0,.3,0,.128,.127,.08,YELLOW,'paint',12,true);b.box(0,.87,0,.2,.03,.045,'#8b9294','metal');cap(.64,1,.055);cap(.64,-1,.055)}},
   toilets(){
    b.box(0,-.4,0,3.1,.5,2.2,'#8a8a85','stone').box(0,.1,0,3,2.45,2.1,'#4d5250','paint').box(0,2.55,0,3.24,.14,2.34,'#2f3432','paint');
    for(let i=0;i<15;i++)if(i<5||i>9)b.box(-1.4+i*.2,.16,1.06,.06,2.34,.05,'#6a706c','paint');
    b.box(0,.12,1.055,1.06,2.12,.04,'#b7bdbc','metal').box(0,.14,1.08,.94,2.04,.03,'#d2d6d4','paint').box(.36,1.05,1.12,.05,.28,.04,'#4a5052','metal').box(.36,1.42,1.1,.08,.05,.025,'#46d17e','light');
    put('man',-.02,1.72,1.105,.34,.34,'lit');put('wc',0,2.4,1.1,1,.25,'lit');b.box(0,2.5,1.25,.9,.04,.12,'#fff1d0','glow');
    for(const s of[-1,1])b.box(s*1.505,1.95,0,.03,.3,1.5,'#dfe8e6','glow')},
   street_cabinet(){
    const w=v?.76:1.3,h=v?1.05:1.25,c=v?'#8e9a90':'#b9beb6';b.box(0,-.1,0,w-.04,.2,.36,'#77776f','stone').box(0,.1,0,w,h,.4,c,'paint');b.at(0,.1+h,0,PI/2,()=>b.slab([[-.24,0],[.24,0],[.24,.03],[-.22,.075]],w/2+.04,w+.08,c,'paint'));
    for(const s of v?[0]:[-1,1]){const x=s*w/4,W=v?w:w/2;b.box(x,.15,.203,W-.05,h-.1,.018,c,'paint');b.box(x+(s||1)*-W*.36,.72,.215,.03,.14,.03,'#33393a','metal');for(let i=0;i<3;i++)b.box(x,h-.08-i*.035,.214,W*.5,.012,.012,'#4c524f')}
    put('volt',v?.12:.42,.82,.224,.13,.13);put('ewz',v?-.02:-.4,.42,.224,.12,.12)},
   atm(){b.box(0,-.05,0,.8,1.95,.42,'#59666d','paint').box(0,1.88,.06,.9,.08,.6,'#113f7c','paint').box(0,.72,.24,.72,.05,.12,'#9aa4a8','metal').box(0,1.86,.2,.7,.025,.1,'#fff1d0','glow');for(const s of[-1,1])b.box(s*.385,.78,.25,.03,1.1,.12,'#113f7c','paint');put('atm',0,1.32,.222,.72,1.08,'lit')},
   flagpole(){b.cyl(0,-.1,0,.16,.16,.14,'#8d9392','stone',10).cyl(0,0,0,.065,.035,8.5,'#eceeec','paint',10).sphere(0,8.56,0,.075,'#d9ad3c','gold',8).box(.055,1.2,0,.04,.16,.05,'#777f82','metal').tube([[.075,1.3,0],[.06,8.4,0]],.006,'#d8d8d0','matte',3);put(v?'ch':'zh',.97,7.42,0,1.8,1.8,'flag',14,5)},
   viewpoint(){
    b.at(-.62,0,0,()=>{b.lathe(0,-.05,0,[[.2,0],[.2,.07],[.07,.1],[.06,1.12],[.1,1.16],[.1,1.2]],'#3f5a4c','paint',10);b.box(0,.82,.085,.17,.24,.08,'#8f989a','metal');put('coin',0,.95,.13,.14,.14);b.tube([[-.13,1.2,0],[-.13,1.42,0]],.022,'#3f5a4c','paint',5).tube([[.13,1.2,0],[.13,1.42,0]],.022,'#3f5a4c','paint',5).box(0,1.17,0,.3,.05,.08,'#3f5a4c','paint');b.at(0,1.42,.02,0,()=>{b.cyl(0,-.34,0,.085,.105,.62,'#b6bdbf','metal',12).cyl(0,.25,0,.115,.115,.08,'#3f5a4c','paint',12,true).cyl(0,.27,0,.09,.09,.02,'#1b2c38','glass',12).cyl(0,-.44,0,.05,.06,.1,'#1b1d1e','matte',10)},1,-PI/2+.06)});
    b.at(.62,0,0,()=>{for(const s of[-.55,.55])b.box(s,-.1,-.05,.09,.98,.09,IRON,'metal');b.at(0,.98,0,0,()=>{b.box(0,-.03,0,1.5,.05,.42,'#77736a','stone');b.at(0,.028,0,0,()=>put('pano',0,0,0,1.42,.34),1,-PI/2)},1,.55)})},
   artwork(){
    if(v===0){ // endless ribbon in polished granite, in the spirit of Zurich's concrete artists
     b.box(0,-.2,0,1.1,.65,.8,'#77766f','stone');const q=[[.3,.05],[-.3,.05],[-.3,-.05],[.3,-.05]],f=(u,a,s)=>{const t=u*2*PI-PI/2,h=t/2+.6,x=a*Math.cos(h)-s*Math.sin(h),z=a*Math.sin(h)+s*Math.cos(h),r=.72+x;return[Math.cos(t)*r,1.42+Math.sin(t)*r,z]};
     for(let k=0;k<4;k++){const[a,c]=[q[k],q[(k+1)%4]];grid((u,w)=>f(u,a[0]+(c[0]-a[0])*w,a[1]+(c[1]-a[1])*w),44,1,'#b9b4ab','paint')}}
    else if(v===1){[['#d8261c',1.2,.4],['#f2c40f',.8,.55],['#1c55a5',1.0,.3],['#f1efe8',.5,.62],['#1f8a4c',.72,.36]].reduce((y,[c,w,h],i)=>{b.at((i%2?.14:-.1),y,(i%3-1)*.07,i*.35,()=>b.box(0,0,0,w,h,.5,c,'paint'));return y+h+.0},.1);b.box(0,-.15,0,1.5,.25,1.1,'#9b9a94','stone')}
    else if(v===2){b.box(0,-.2,0,1.5,.5,.8,GRANITE,'stone'); // two pierced bronze figures leaning together
     for(const[x,s,z]of[[-.32,1,0],[.34,.78,.08]])b.at(x,.28,z,x<0?.3:-.4,()=>{const n=14;grid((u,w)=>{const t=u*2*PI,p=w*2*PI,e=.12+.075*Math.sin(t+.5),R=.3+e*Math.cos(p);return[-Math.sin(t)*R,.82-Math.cos(t)*R*2,Math.sin(p)*e*1.15]},n,6,'#8a6a3c','gold')},s)}
    else if(v===3){b.cyl(0,-.1,0,.75,.75,.22,'#6e6d68','stone',16); // steel rods turning up into the wind
     for(let i=0;i<15;i++){const a=i*.21,h=.8+i*.13,r=.52;b.at(0,.1,0,a,()=>b.tube([[-r,0,0],[r*(1-i*.03),h,.1]],.022,i%5?'#cfd5d7':RED,i%5?'metal':'paint',5))}}
    else{b.box(0,-.15,0,1,.25,1,'#8b8a84','stone');const R=kit.rng(19);let y=.1;[[.42,.3],[.34,.42],[.38,.22],[.24,.34],[.17,.2]].forEach(([r,h],i)=>{const g=new T.IcosahedronGeometry(1,1);b.geo(g,['#8f8d86','#b3aea2','#6e716f','#a8a49b','#c0b9a9'][i],'stone',new T.Matrix4().makeRotationY(R()*6).scale(new T.Vector3(r,h/1.8,r*.85)).setPosition((R()-.5)*.1,y+h/2,(R()-.5)*.08));y+=h*.95})}}};
  // one-off lettering for the snack machine: its own small texture, invented name
  let extra;const word=(s,x,y,z,w,h)=>{const c=document.createElement('canvas');c.width=384;c.height=62;const g=c.getContext('2d');g.fillStyle='#f3eee0';g.fillRect(0,0,384,62);g.fillStyle='#a4262c';g.font=`800 46px ${F}`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,192,33,370);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const G=new T.PlaneGeometry(w,h);G.translate(x,y,z);extra={geometry:G,material:kit.patch(new T.MeshStandardMaterial({map:t,roughness:.5}),{emit:'totalEmissiveRadiance+=diffuseColor.rgb*uNight*.8;'}),mat:'sign'}};
  make[name]();
  const parts=Object.entries(b.geometries()).map(([k,g])=>({geometry:g,material:kit.MAT[k],mat:k}));
  for(const k in L)if(L[k].length){const G=new T.BufferGeometry();for(const[a,n]of[['position',3],['normal',3],['uv',2]])G.setAttribute(a,new T.Float32BufferAttribute(L[k].flatMap(g=>[...g.attributes[a].array]),n));parts.push({geometry:G,material:A[k],mat:k})}
  if(extra)parts.push(extra);
  return{parts,dist:name==='flagpole'||name==='toilets'||name==='artwork'?450:name==='bollard'?140:200}}};
