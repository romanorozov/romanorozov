// Trains of Zurich: SBB RABe 514 (DTZ, S-Bahn double-decker, 4 cars = 100 m, 2.78 m wide, 4.60 m high, low floor 0.6 m),
// SBB RABe 502 (long-distance double-decker, 8 cars = 200 m) and the SZU's red three-part Be 510 (S4 and S10).
// Sections: a = leading cab, b = middle, c = trailing cab (same car turned round, red lamps), train_ic_d = first class.
// Origin = middle of the section on the rail top, front towards -z. Use the same variant for all sections of one train.
let THREE,inside;
const WHITE='#f0f2f1',BLACK='#0f1316',DARK='#24292d',GREY='#9aa1a5',TINT='#1a2830',RED='#d5121b';
const DD=(d)=>[[1.3,.25],[1.36,.65],[1.39,1.2],[1.39,2.1],[1.39,2.9],[1.345,3.45],[1.22,3.95],[.98,4.3],[.6,4.5],[0,4.56]].map((p,i)=>[...p,d[i]]);
const KIND={
 train_sbahn:{K:DD([1.36,1.5,1.55,1.42,1.12,.8,.5,.26,.1,0]),dd:1,L:{a:25,b:25,c:25},floor:.6,
  body:[[.25,'#30363b'],[.5,'#16387f'],[2.16,WHITE],[2.9,'#16387f'],[3.92,'#c3c9cc']],post:null,door:RED,head:RED,seat:'#2c4d8c',ink:'#fff',row:[1.12,2.02],
  lines:[['S6','Uetikon','514 012'],['S7','Rapperswil','514 027'],['S16','Herrliberg-Feldmeilen','514 041'],['S8','Pfäffikon SZ','514 005']]},
 train_ic:{K:DD([1.55,1.8,1.9,1.72,1.24,.86,.52,.26,.1,0]),dd:1,L:{a:25,b:25,c:25,d:25},floor:.6,
  body:[[.25,'#3a4045'],[.5,WHITE],[1.04,BLACK],[2.1,WHITE],[2.96,BLACK],[3.88,'#d9dddd']],post:1,door:RED,head:RED,seat:'#7b2733',ink:'#d5121b',row:[1.12,2.02],
  lines:[['IC 1','St. Gallen','502 207'],['IC 3','Chur','502 214'],['IC 1','Genève-Aéroport','502 219']]},
 train_szu:{K:[[1.2,.25,1.2],[1.29,.6,1.36],[1.325,1.1,1.42],[1.325,1.7,1.3],[1.315,2.3,1.02],[1.28,2.8,.72],[1.16,3.2,.44],[.9,3.5,.22],[.5,3.64,.08],[0,3.7,0]],L:{a:17.6,b:14.8,c:17.6},floor:.6,
  body:[[.25,'#2b3034'],[.5,'#d92a1c'],[1.24,BLACK],[2.56,'#d92a1c'],[3.02,'#c9cdce']],post:1,door:'#f0641e',head:'#d92a1c',seat:'#b5372a',ink:'#fff',row:[1.3,2.46],
  lines:[['S10','Uetliberg','510 511'],['S4','Langnau-Gattikon','510 514']]}};

/** surface pieces are collected per colour and material, with smooth normals */
function skin(kit,K){const B=new kit.Builder(),acc={},dec={pos:[],nor:[],uv:[]},V3=THREE.Vector3;
 const P=v=>{const n=K.length-1;v=Math.min(n-1e-6,Math.max(0,v));const i=Math.floor(v),f=v-i,g=j=>K[Math.min(n,Math.max(0,j))];return[0,1,2].map(k=>{const a=g(i-1)[k],b=g(i)[k],c=g(i+1)[k],d=g(i+2)[k];return b+.5*f*(c-a+f*(2*a-5*b+4*c-d+f*(3*(b-c)+d-a)))})};
 const V=y=>{let a=0,b=K.length-1;for(let i=0;i<26;i++){const m=(a+b)/2;P(m)[1]<y?a=m:b=m}return a};
 const tri=(q,col,mat,flip,uv)=>{const f=q[1].p.clone().sub(q[0].p).cross(q[2].p.clone().sub(q[0].p)),n=q[0].n.clone().add(q[1].n).add(q[2].n);if(flip)n.negate();const o=f.dot(n)<0?[0,2,1]:[0,1,2],t=uv?dec:(acc[col+'|'+mat]??={pos:[],nor:[]});
  for(const i of o){const p=q[i].p,m=q[i].n,s=flip?-1:1;t.pos.push(p.x,p.y,p.z);t.nor.push(m.x*s,m.y*s,m.z*s);if(uv)t.uv.push(...uv[i])}};
 const quad=(a,b,c,d,col,mat,flip,uv)=>{tri([a,b,c],col,mat,flip,uv&&[uv[0],uv[1],uv[2]]);tri([a,c,d],col,mat,flip,uv&&[uv[0],uv[2],uv[3]])};
 /** point of the flank: side s, height y, place z */
 const F=(s,y,z,out=0)=>{const v=V(y),p=P(v),a=P(v-.02),b=P(v+.02),n=new V3(s*(b[1]-a[1]),a[0]-b[0],0).normalize();return{p:new V3(s*Math.max(0,p[0]+out),p[1],z),n}};
 const wall=(s,y0,y1,z0,z1,col,mat='paint',out=0,flip=false)=>quad(F(s,y0,z0,out),F(s,y0,z1,out),F(s,y1,z1,out),F(s,y1,z0,out),col,mat,flip);
 const uvq=([x,y,w,h])=>[[x,y+h],[x+w,y+h],[x+w,y],[x,y]].map(q=>[q[0]/1024,1-q[1]/1024]);
 const label=(s,y0,y1,z0,z1,r,out=.012)=>{const[l,e]=s>0?[z1,z0]:[z0,z1];quad(F(s,y0,l,out),F(s,y0,e,out),F(s,y1,e,out),F(s,y1,l,out),0,0,false,uvq(r))};
 const flush=()=>{for(const k in acc){const[c,m]=k.split('|'),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(acc[k].pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(acc[k].nor,3));B.geo(g,c,m);delete acc[k]}};
 return{B,P,V,F,wall,quad,tri,label,uvq,dec,flush,V3}}

const PEOPLE=[['#7a2f36','#d6a583','#2a201b'],['#2f4d42','#8a5a3e','#1a1614'],['#c7b38a','#c28e6c','#6b4a2c'],['#39404f','#e0b594','#b9b2a6'],['#59708c','#a97452','#3a2a20'],['#b8862f','#dcae8c','#8a5b30']];
function person(B,x,y,z,k,dir){const[c,s,h]=PEOPLE[k%6];B.at(x,y,z,dir>0?Math.PI:0,()=>{B.geo(new THREE.CylinderGeometry(.13,.2,.54,5,1,true).scale(1,1,.7).translate(0,.27,0),c,'inside').geo(new THREE.SphereGeometry(.105,6,3).scale(.9,1.15,1).translate(0,.68,0),s,'inside').geo(new THREE.SphereGeometry(.115,5,2,0,7,0,1.5).scale(.95,1.1,1).rotateX(.5).translate(0,.71,.015),h,'inside').face([[-.17,.09,-.02],[.17,.09,-.02],[.17,.09,-.46],[-.17,.09,-.46]],'#2a2e38','inside')})}
/** two-seat bench; dir -1 looks forward */
function seat(B,x,y,z,dir,col,up){const a=x-.47,b=x+.47,q=(y0,z0,y1,z1)=>{const p=[[a,y0,z0],[b,y0,z0],[b,y1,z1],[a,y1,z1]];B.face(dir>0?p:p.reverse(),col,'inside')};
 const e=z+dir*.22,k=z-dir*.18,o=z-dir*.27;if(!up){q(y+.18,e,y+.43,e);q(y+.43,e,y+.41,k)}q(y+.41,k,y+1.1,o+dir*.04);q(y+1.1,o+dir*.04,y+1.1,o);q(y+1.1,o,y+.18,o)}

/** one flank. cols: [z0,z1,type,cut]; types dd, mid, door, cab, solid */
function flank(T,D,s,cols,head){const{wall,B}=T,top=T.P(99)[1],[w0,w1]=D.row;
 const paint=(y,z)=>z<head&&y>.5?D.head:D.body.filter(b=>b[0]<=y).pop()[1];
 for(const[z0,z1,type,cut]of cols){const m=(z0+z1)/2,e=type==='solid'||type==='post'?.003:0,bot=cut?1:.25,win=[],hd=m<head;
  if(type==='dd')win.push([w0,w1],[3.04,3.8]);else if(type==='win')win.push([w0,w1]);else if(type==='mid')win.push([1.72,2.5]);else if(type==='cab')win.push(D.dd?[2.3,3.05]:[1.6,2.4]);
  const door=type==='door',dy=[.52,2.42];const br=[bot,...D.body.map(b=>b[0]),...win.flat(),...(door?dy:[]),...D.row,...(D.dd?[3.04,3.8]:[]),4.12,4.35,top-.12,top].filter(y=>y>=bot&&y<=top).sort((a,b)=>a-b).filter((y,i,a)=>!i||y-a[i-1]>.004);
  for(let i=1;i<br.length;i++){const a=br[i-1],b=br[i],c=(a+b)/2;if(door&&c>dy[0]&&c<dy[1])continue;if(win.some(w=>c>w[0]&&c<w[1]))continue;
   let col=paint(c,m);if(D.post&&!hd&&col===BLACK&&!['dd','win','post'].includes(type))col=D.body[1][1];if(D.post&&type==='mid'&&c>1.6&&c<2.6)col=BLACK;
   wall(s,a,b,z0-e,z1+e,col)}
  // lining: coarse, only where there is wall
  const li=[cut&&D.dd?1.2:.55,...win.flat(),...(door?dy:[]),D.dd?3.9:2.9,top-.25].sort((a,b)=>a-b);for(let i=1;i<li.length;i++){const a=li[i-1],b=li[i],c=(a+b)/2;if(b-a>.02&&!(door&&c>dy[0]&&c<dy[1])&&!win.some(w=>c>w[0]&&c<w[1]))wall(s,a,b,z0,z1,'#dcddd8','inside',-.08,true)}
  for(const[a,b]of win){const f=.045,g=.075,h=D.post?0:f;for(const q of[[a,a+f,z0,z1],[b-f,b,z0,z1],...(h?[[a+f,b-f,z0,z0+f],[a+f,b-f,z1-f,z1]]:[])])wall(s,...q,BLACK);
   wall(s,a+f,b-f,z0+h,z1-h,TINT,'pane',-.008);
   for(const[y,e]of[[a+f,1],[b-f,-1]])for(const[z,d]of[[z0+h,1],[z1-h,-1]]){const A=T.F(s,y,z),C=T.F(s,y+e*g,z),E=T.F(s,y,z+d*g);T.tri([A,C,E],BLACK,'paint')}}
  if(door){for(const[p,q]of[[z0+.02,m-.008],[m+.008,z1-.02]]){const o=-.04,a=1.12,b=2.24;wall(s,dy[0],a,p,q,D.door,'paint',o);wall(s,b,dy[1],p,q,D.door,'paint',o);wall(s,a,b,p,p+.12,D.door,'paint',o);wall(s,a,b,q-.12,q,D.door,'paint',o);wall(s,a,b,p+.12,q-.12,TINT,'pane',o);wall(s,dy[0],a,p,q,'#b9bdbb','inside',-.09,true)}
   const e=T.F(s,1.3,m).p.x;B.box(e-s*.02,.44,m,.16,.05,z1-z0-.04,'#c3c8ca','metal').box(e-s*.03,1.32,m+.09,.03,.13,.07,'#20262a','paint').box(e-s*.012,1.36,m+.09,.012,.05,.05,'#43d676','light');
   for(const z of[z0,z1])wall(s,dy[0],dy[1],z-.012,z+.012,BLACK,'paint',.003);wall(s,dy[1],dy[1]+.03,z0,z1,BLACK,'paint',.003);
   B.box(s*1.2,2.36,m,.08,.04,z1-z0,'#fff3d8','light');for(const z of[z0,z1])B.box(s*1.12,.6,z,.035,1.75,.035,'#e8c22e','inside')}
  else if(z1-z0>1.2&&!cut)wall(s,.5,type==='solid'?2.1:w0-.09,z1-.012,z1,'#0a1020','matte',.003)}}

const RAD=t=>{const n=3.1,a=Math.abs(Math.sin(t)),b=Math.max(0,Math.cos(t)),r=(a**n+b**n)**(-1/n);return[Math.sign(t)*r*a,r*b]};
/** cab end at -z, the flanks begin at zb */
function nose(T,D,zb,rear){const{B,P,V,quad,V3}=T,H=Math.PI/2,dd=D.dd,top=P(99)[1];
 const N=(t,y,out=0)=>{const S=(t,v)=>{const p=P(v),[x,d]=RAD(t);return new V3(x*(p[0]+out),p[1],zb-d*(p[2]+out))},v=Math.min(V(y),V(top)-.04),p=S(t,v),n=S(t+.01,v).sub(S(t-.01,v)).cross(S(t,v+.02).sub(S(t,v-.02)));if(n.lengthSq()<1e-14)n.set(0,1,0);n.normalize();if(n.dot(new V3(p.x,p.y-1.8,p.z-zb-.6))<0)n.negate();return{p:out||y<top-.05?p:S(t,V(top)),n}};
 const w0=dd?2.02:1.5,w1=dd?3.22:2.62,d1=dd?3.56:2.94,l0=dd?1.36:.98,l1=dd?1.66:1.24;
 // half width (angle) of the black mask at each height: narrows downwards like a visor
 const A=y=>dd?(y<w0?.62+.2*(y-l0)/(w0-l0):.82-.06*(y-w0)):(y<w0?.6+.2*(y-l0)/(w0-l0):.8);
 const us=[-1,-.85,-.72,-.6,-.45,-.3,-.15,0,.15,.3,.45,.6,.72,.85,1],th=(u,y)=>{const a=Math.min(1,Math.max(.5,A(Math.max(l0,y)))),m=Math.abs(u);return Math.sign(u)*(m<=.6?a*m/.6:a+(H-a)*(m-.6)/.4)};
 const ys=[.25,.5,.8,1.1,l0,l1,w0,w0+.3,w0+.6,w0+.9,w1,d1,d1+.18,d1+.4,d1+.65,top-.12,top].filter(y=>y<=top).sort((a,b)=>a-b).filter((y,i,a)=>!i||y-a[i-1]>.03);
 for(let j=1;j<ys.length;j++)for(let i=1;i<us.length;i++){const a=ys[j-1],b=ys[j],u=(us[i-1]+us[i])/2,c=(a+b)/2,q=[N(th(us[i-1],a),a),N(th(us[i],a),a),N(th(us[i],b),b),N(th(us[i-1],b),b)],mu=Math.abs(u);
  let col=D.head,mat='paint';if(c<.5)col='#24292d';else if(c>d1+.4)col=D.body[D.body.length-1][1];
  if(mu<.6&&c>w0&&c<w1){col=TINT;mat='pane'}else if(mu<.6&&c>l1&&c<d1)col=BLACK;else if(mu<.6&&mu>.3&&c>l0&&c<l1)col=BLACK;else if(mu>.6&&mu<.72&&c>w0&&c<d1)col=BLACK;
  quad(...q,col,mat);if(mat==='paint'&&c>.8)quad(...[...q].map(k=>({p:k.p.clone().add(k.n.clone().multiplyScalar(-.07)),n:k.n})),'#4a5054','inside',true)}
 const on=(t,y,out,fn)=>{const q=N(t,y,out);B.at(q.p.x,q.p.y,q.p.z,Math.atan2(q.n.x,q.n.z),fn,1,-Math.asin(q.n.y))};
 const lens=(r,col,mat)=>B.geo(new THREE.CylinderGeometry(r,r*1.12,.03,12).rotateX(Math.PI/2),col,mat);
 const ly=(l0+l1)/2,la=A(ly);for(const s of[-1,1]){on(s*la*.86,ly,.008,()=>{lens(.105,'#aab2b6','metal')});on(s*la*.86,ly,.026,()=>lens(.082,rear?'#ff0808':'#fff8e8','light'));on(s*la*.63,ly,.008,()=>lens(.07,rear?'#5a0d0d':'#e9eef0','paint'))}
 on(0,d1+.14,.01,()=>{B.box(0,-.06,0,.36,.12,.03,BLACK,'paint');lens(.045,rear?'#6d7478':'#fff8e8',rear?'paint':'light')});
 // line and destination behind the glass above the windscreen
 {const y0=w1+.05,y1=d1-.05,n=8,a=.5;for(let i=0;i<n;i++){const u=k=>a-2*a*k/n,r=T.uvq([1024*i/n,0,1024/n,128]);quad(N(u(i),y0,.012),N(u(i+1),y0,.012),N(u(i+1),y1,.012),N(u(i),y1,.012),0,0,false,r)}}
 // number or emblem on the red front
 {const a=.78,b=.36,y0=dd?1.0:.68,y1=dd?1.17:.85,Q=(t,y)=>N(t,y,.01);for(let i=0;i<5;i++){const u=k=>a+(b-a)*k/5,R=T.uvq([80*i,388,80,120]);quad(Q(u(i),y0),Q(u(i+1),y0),Q(u(i+1),y1),Q(u(i),y1),0,0,false,R)}}
 for(const s of[-1,1])B.tube([0,1,2,3].map(i=>{const p=N(s*(.1+.13*i),w0+.02+.26*i,.025).p;return[p.x,p.y,p.z]}),.012,'#0a0c0d','matte',4);
 // coupling, snow plough, rail guards
 const zf=zb-P(V(.5))[2];B.box(0,.7,zf-.12,.24,.26,.5,'#1c2023','metal').box(0,.66,zf-.4,.34,.34,.08,'#3a4146','metal').box(0,.14,zf+.42,1.7,.3,.1,'#1f2428','matte');for(const s of[-1,1])B.box(s*.76,.06,zf+.6,.08,.3,.06,'#8d8a3a','paint');
 // cab: desk, screens, driver
 const f=dd?1.25:.85;B.box(0,f-.1,zb-.2,2.4,.1,1.6,'#3b4145','inside').box(0,f,zb-.72,2.1,.72,.42,'#2b3034','inside').box(0,f,zb+.55,2.5,dd?2.1:1.9,.05,'#8d9497','inside');for(const x of[-.45,0,.45])B.box(x,f+.74,zb-.62,.34,.22,.03,'#4b9ccb','light');
 if(!rear){B.box(0,f+.42,zb+.12,.46,.72,.1,'#22262a','inside');person(B,0,f+.5,zb-.05,3,-1)}}

function bogie(B,z,wb,r){for(const e of[-wb/2,wb/2]){for(const s of[-1,1]){B.geo(new THREE.CylinderGeometry(r,r,.12,16,1,true),'#77736d','metal',new THREE.Matrix4().makeRotationZ(Math.PI/2).setPosition(s*.76,r,z+e)).geo(new THREE.CircleGeometry(r,16),'#5b5651','matte',new THREE.Matrix4().makeRotationY(s*Math.PI/2).setPosition(s*.82,r,z+e)).box(s*1.02,r-.16,z+e,.22,.32,.36,'#3a4043','paint').cyl(s*1.02,r+.16,z+e,.09,.09,.2,'#1a1d1f','matte',7,true)}
  B.geo(new THREE.CylinderGeometry(.08,.08,1.6,6,1,true),'#4d4a47','matte',new THREE.Matrix4().makeRotationZ(Math.PI/2).setPosition(0,r,z+e))}
 for(const s of[-1,1])B.box(s*1.02,r+.02,z,.18,.26,wb-.5,'#2c3135','paint').box(s*1.02,r+.28,z,.2,.12,wb+.5,'#2c3135','paint').cyl(s*1.0,r+.32,z,.2,.2,.28,'#15181a','matte',9,true).box(s*.76,.05,z,.09,.12,1.1,'#5a4f46','matte').tube([[s*1.16,r+.1,z-.5],[s*1.16,r+.42,z+.1]],.04,'#c9a227','paint',5)}
function pantograph(B,z,y){const top=5.5,h=top-y;for(const s of[-1,1])for(const e of[-.5,.5])B.cyl(s*.5,y-.06,z+e,.07,.05,.22,'#8c4a35','paint',6);const b=y+.16;for(const s of[-1,1])B.box(s*.5,b,z,.06,.06,1.2,DARK,'metal');for(const e of[-.5,.5])B.box(0,b,z+e,1.1,.06,.06,DARK,'metal');
 const k=[0,b+(h-.16)*.5,z-1.0];B.tube([[0,b+.05,z+.45],k],.05,'#9b2f25','paint',6).tube([[.16,b+.05,z+.1],[.05,k[1]-.08,z-.85]],.018,DARK,'metal',4);for(const s of[-1,1])B.tube([k,[s*.42,top-.1,z+.15]],.026,'#9b2f25','paint',5);
 for(const e of[0,.34])B.tube([[-.8,top-.2,z+e],[-.55,top-.02,z+e],[.55,top-.02,z+e],[.8,top-.2,z+e]],.024,'#3a3d3f','metal',5);for(const s of[-1,1])B.box(s*.42,top-.1,z+.17,.04,.05,.38,DARK,'metal')}

const sheets=new Map();
/** all lettering of one train: 0-128 front display, 128-256 side display, 256-384 owner, 384-512 number, class signs, pictograms */
function sheet(kind,k){const key=kind+k;if(sheets.has(key))return sheets.get(key);const D=KIND[kind],[no,to,num]=D.lines[k],mk=()=>{const c=document.createElement('canvas');c.width=1024;c.height=512;c.width=c.height=1024;return c},c=mk(),e=mk(),g=c.getContext('2d'),h=e.getContext('2d'),FN='"Helvetica Neue",Arial,sans-serif';h.fillRect(0,0,1024,1024);
 for(const q of[g,h]){q.textBaseline='middle';q.fillStyle=q===g?'#090b0d':'#000';q.fillRect(0,0,1024,256);const col=kind==='train_ic'?'#ffffff':'#ffc552';
  for(const y of[66,194]){q.textAlign='left';let x=26;if(y===194){q.font=`700 88px ${FN}`;const w=q.measureText(no).width;q.fillStyle=kind==='train_ic'?'#e3131d':'#3f7fd6';q.beginPath();q.roundRect(20,142,w+44,104,14);q.fill();q.fillStyle='#fff';q.fillText(no,42,198);x=w+96}else{q.font=`700 104px ${FN}`;q.fillStyle=col;q.fillText(no,x,y);x+=q.measureText(no).width+44}q.fillStyle=col;q.font=`600 88px ${FN}`;q.fillText(to,x,y+2,1000-x)}}
 g.textAlign='left';g.fillStyle=D.ink;
 if(kind==='train_szu'){g.font=`800 118px ${FN}`;g.fillText('SZU',20,324);g.font=`600 46px ${FN}`;g.fillText('Sihltal Zürich',290,300);g.fillText('Uetliberg Bahn',290,350)}
 else{g.fillStyle='#e3000f';g.fillRect(16,268,190,104);g.strokeStyle=g.fillStyle='#fff';g.lineWidth=17;g.beginPath();g.moveTo(40,320);g.lineTo(182,320);g.moveTo(111,284);g.lineTo(111,356);g.moveTo(72,286);g.lineTo(38,320);g.lineTo(72,354);g.moveTo(150,286);g.lineTo(184,320);g.lineTo(150,354);g.stroke();g.fillStyle=kind==='train_ic'?'#1a1d20':'#0d1c3c';g.font=`700 104px ${FN}`;g.fillText('SBB CFF FFS',232,324,770)}
 g.fillStyle='#fff';g.font=`700 92px ${FN}`;g.textAlign='center';g.fillText(num,200,450,380);
 for(const[t,x]of[['1',464],['2',592]]){g.fillStyle=t==='1'?'#f7c600':'#fff';g.beginPath();g.roundRect(x-56,392,112,112,12);g.fill();g.fillStyle='#14181b';g.font=`800 104px ${FN}`;g.fillText(t,x,453)}
 for(const x of[720,848]){g.fillStyle='#1f5fb4';g.beginPath();g.roundRect(x-56,392,112,112,12);g.fill()}
 g.strokeStyle=g.fillStyle='#fff';g.lineWidth=8;g.lineCap='round';g.beginPath();g.arc(716,468,24,-.6,3.6);g.moveTo(712,424);g.lineTo(716,452);g.lineTo(742,452);g.lineTo(754,480);g.stroke();g.beginPath();g.arc(710,410,9,0,7);g.fill();
 g.lineWidth=6;g.beginPath();g.arc(822,466,20,0,7);g.moveTo(894,466);g.arc(874,466,20,0,7);g.moveTo(822,466);g.lineTo(836,432);g.lineTo(864,432);g.lineTo(848,466);g.lineTo(822,466);g.moveTo(848,466);g.lineTo(836,432);g.moveTo(860,420);g.lineTo(874,466);g.moveTo(828,424);g.lineTo(842,424);g.stroke();
 g.fillStyle='#fff';g.textAlign='left';g.font=`700 84px ${FN}`;if(kind==='train_sbahn')g.fillText('S-Bahn Zürich',20,580);
 const tx=q=>{const t=new THREE.CanvasTexture(q);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
 const m=new THREE.MeshStandardMaterial({map:tx(c),alphaTest:.4,roughness:.45,emissive:'#ffffff',emissiveMap:tx(e),emissiveIntensity:1.1,polygonOffset:true,polygonOffsetFactor:-2});sheets.set(key,m);return m}

function make(kit,name,variant=0){THREE=kit.THREE;const w=name.slice(-1),kind=name.slice(0,-2),D=KIND[kind],T=skin(kit,D.K),{B}=T,L=D.L[w],R=kit.rng(name),cab=w==='a'||w==='c',rear=w==='c',half=L/2,end=half-.3,dd=D.dd,top=T.P(99)[1];
 const span=(z0,z1,n,t)=>{const o=[],g=.12,l=(z1-z0+g)/n;for(let i=0;i<n;i++)o.push([z0+l*i,z0+l*(i+1)-g,t]);return o};
 let C,bog,zb=-half+D.K[2][2],head=-99;
 if(dd){const tail=[[6.4,7.75,'door'],[8.2,9.9,'mid',1],[10,11.7,'mid',1]];
  if(cab){head=-9.65;C=[[-10.55,-9.75,'cab',1],[-9.65,-7.15,'solid',1],[-6.45,-5.1,'door'],...span(-4.9,6.2,6,'dd'),...tail];bog=[-8.85,9.95]}
  else{C=[...tail.map(q=>[-q[1],-q[0],...q.slice(2)]),...span(-6.2,6.2,7,'dd'),...tail];bog=[-9.95,9.95]}}
 else if(cab){head=-6.6;C=[[-7.28,-6.7,'cab',1],[-6.6,-5.3,'win',1],[-5.18,-3.78,'win',1],[-3.45,-2.1,'door'],...span(-1.9,2.5,3,'win'),[2.7,4.05,'door'],[4.25,5.6,'win'],[5.72,7,'win'],[7.08,8.4,'win',1]];bog=[-5.4]}
 else{C=[[-7,-5.68,'win',1],[-5.56,-4.75,'win'],[-4.55,-3.2,'door'],...span(-3,3,4,'win'),[3.2,4.55,'door'],[4.75,5.56,'win'],[5.68,7,'win',1]];bog=[-7.4,7.4]}
 // fill the gaps between openings with plain wall; over the wheels the skirt is cut away
 const cutAt=z=>Math.abs(z)>(dd?11.7:cab?8.4:7)&&z>head||C.some((c,i)=>c[3]&&z>c[0]-.2&&z<c[1]+.2);const start=cab?zb:-end;C.sort((a,b)=>a[0]-b[0]);const full=[];let z=start;for(const c of[...C,[end,end]]){if(c[0]-z>.004)full.push([z,c[0],D.post&&c[0]-z<.3&&z>head+.2&&full.length&&['dd','win'].includes(full[full.length-1][2])&&['dd','win'].includes(c[2])?'post':'solid',cutAt((z+c[0])/2)]);if(c[2])full.push(c);z=c[1]}
 const turn=rear?Math.PI:0;const m0=B.m;B.at(0,0,0,turn,()=>{
  // posts between windows keep the dark band running
  for(const s of[-1,1])flank(T,D,s,full.map(c=>c),head);
  const z0=start,l=end-z0,m=(z0+end)/2,fl=D.floor,H=2.44;
  // floors, ceilings, light strips
  if(dd){const a=cab?-7.1:-8.1,b=8.1,lm=(a+b)/2;B.box(0,.42,lm,2.62,.16,b-a,'#5c656b','inside').box(0,H,lm,2.66,.1,b-a,'#d9dbd6','inside');for(const[p,q]of cab?[[8.1,end]]:[[-end,-8.1],[8.1,end]])B.box(0,1.12,(p+q)/2,2.62,.12,q-p,'#5c656b','inside');
   for(const z of[a,b])B.box(0,.3,z,2.6,.85,.05,'#1f2427','matte');
   for(const s of[-1,1])B.box(s*.55,H-.04,lm,.13,.03,b-a-.4,'#fff3d8','light').box(s*.5,4.2,m,.13,.03,l-1.6,'#fff3d8','light')}
  else{B.box(0,.45,m,2.5,.14,l,'#5c656b','inside').box(0,2.98,m,2,.05,l,'#e4e5e0','inside');for(const s of[-1,1])B.box(s*.5,2.93,m,.13,.03,l-.6,'#fff3d8','light')}
  const col=w==='d'?'#4a4f57':D.seat;
  for(const c of C){const n=c[1]-c[0],q=(c[0]+c[1])/2;if(!['dd','win','mid'].includes(c[2]))continue;for(const f of c[2]==='dd'?[fl,2.56]:c[2]==='mid'?[1.24]:[fl])for(const s of[-1,1])for(const d of[-1,1]){if(n<1&&d>0)continue;const zz=q+d*Math.min(.62,n/2-.16);seat(B,s*.84,f,zz,-d,col,f>2);if(R()<(f>2?.12:.24))person(B,s*(R()<.7?1.05:.62),f+.45,zz-d*.02,R()*6|0,-d)}}
  // open ends: dark wall in the shape of the body, gangway
  const cap=(z,d)=>{const pts=[];for(let i=0;i<=9;i++){const p=T.P(i);pts.push([p[0]-.004,Math.max(p[1],dd?1:.95)])}const o=[...pts,...pts.slice(0,-1).reverse().map(p=>[-p[0],p[1]])];B.slab(o.filter((p,i)=>!i||Math.hypot(p[0]-o[i-1][0],p[1]-o[i-1][1])>.01),z+(d>0?0:.05),.05,'#2a2f33','matte')};
  for(const d of cab?[1]:[-1,1]){cap(d*end,d);const h=dd?2.35:2.1,y=dd?1.1:.6;B.box(0,y,d*(end+.15),dd?1.7:2.1,h,.3,'#33393d','matte');for(const k of[.06,.18])B.box(0,y-.04,d*(end+k),dd?1.8:2.2,h+.08,.06,'#1d2124','matte');B.box(0,.8,d*(end+.1),.3,.22,.4,'#1c2023','matte')}
  // underframe and wheels
  B.box(0,.3,(bog[0]+(bog[1]??7))/2,2.2,.14,Math.abs((bog[1]??7)-bog[0])-3.6,'#1a1d1f','matte').box(0,dd?1.0:.62,m,1.9,.1,l,'#1a1d1f','matte');for(const b of bog)bogie(B,b,dd?2.5:2.1,dd?.46:.4);
  // roof equipment
  const ac=(z,d)=>{B.box(0,top-.1,z,1.5,.2,d,'#aeb5b8','paint');for(const e of[-.3,.3])B.cyl(0,top+.1,z+e*d,.34,.34,.02,'#2d3234','matte',10)};if(dd){ac(4.5,2.2);if(!cab)ac(-4.5,2.2)}else{ac(cab?-3.6:-3.4,2.4);ac(cab?4.8:3.4,2)}
  if(cab)pantograph(B,dd?-7.6:.8,top);
  if(cab)nose(T,D,zb,rear);
  // lettering
  for(const s of[-1,1]){const dz=C.filter(c=>c[2]==='door');for(const[i,c]of dz.entries()){const o=i||cab?1:-1,at=i?c[0]-.42:c[1]+.18+(cab?0:.24),y=dd?2.14:2.62;T.label(s,y+.05,y+.29,at,at+.24,w==='d'||(i&&w==='b'&&kind==='train_sbahn')?[404,388,120,120]:[532,388,120,120]);if(!i)T.label(s,y+.05,y+.29,at+.3,at+.54,cab?[660,388,120,120]:[788,388,120,120]);
    const ws=C.filter(q=>['dd','win'].includes(q[2])),q=i?ws.filter(q=>q[1]<c[0]).pop():ws.find(q=>q[0]>c[1]);if(q&&(i||cab)){const k=q[1]-q[0]-.16;T.label(s,D.row[1]-.08-k/8,D.row[1]-.08,q[0]+.08,q[1]-.08,[0,128,1024,128],.006)}}
   if(dd){if(cab)T.label(s,2.36,2.68,-9.5,-6.94,[0,264,1024,114]);else T.label(s,2.38,2.68,-1.2,1.2,[0,264,1024,114]);T.label(s,.66,.82,cab?-6.95:-3.2,cab?-6.5:-2.7,kind==='train_ic'?[0,1000,2,2]:[0,388,400,120]);if(kind==='train_sbahn'&&cab)T.label(s,.68,.92,-3.2,-.8,[0,530,680,100])}
   else T.label(s,.72,1.06,cab?-1.7:-1.36,cab?1.02:1.36,[0,264,1024,114]);
   // yellow line = first class
   if(w==='d')T.wall(s,3.9,3.97,-7.8,7.8,'#f7c600','paint',.004);else if(kind==='train_sbahn'&&w==='b')T.wall(s,3.94,4.01,.1,6.2,'#f7c600','paint',.004);else if(!dd&&w==='b')T.wall(s,2.72,2.79,-7,-4.75,'#f7c600','paint',.004)}
  T.flush()});
 if(turn)for(const a of[T.dec.pos,T.dec.nor])for(let i=0;i<a.length;i+=3){a[i]*=-1;a[i+2]*=-1}
 inside??=kit.patch(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.8}),{emit:'totalEmissiveRadiance+=diffuseColor.rgb*(.12+uNight*.5);'});
 const g=B.geometries(),order=['paint','inside',...Object.keys(g).filter(k=>!['paint','inside','pane'].includes(k)),'pane'];
 const parts=order.filter(k=>g[k]).map(k=>({geometry:g[k],material:k==='inside'?inside:kit.MAT[k]||kit.MAT.matte,mat:k}));
 const d=new THREE.BufferGeometry(),A=(n,a,s)=>d.setAttribute(n,new THREE.Float32BufferAttribute(a,s));A('position',T.dec.pos,3);A('normal',T.dec.nor,3);A('uv',T.dec.uv,2);const n=D.lines.length;parts.splice(parts.length-1,0,{geometry:d,material:sheet(kind,((variant%n)+n)%n),mat:'sign'});
 return{parts}}
const set=(kind,order,speed)=>({sections:[...order].map(k=>({model:kind+'_'+k,length:KIND[kind].L[k]})),speed}),provides=Object.entries(KIND).flatMap(([k,D])=>Object.keys(D.L).map(w=>k+'_'+w));
export default{id:'train-sbahn',provides:['train_sbahn_a','train_sbahn_b','train_sbahn_c','train_ic_a','train_ic_b','train_ic_c','train_ic_d','train_szu_a','train_szu_b','train_szu_c'],variants:Object.fromEntries(provides.map(p=>[p,KIND[p.slice(0,-2)].lines.length])),
 sets:{train_sbahn:set('train_sbahn','abbc',20),train_ic:set('train_ic','abbddbbc',24),train_szu:set('train_szu','abc',13)},make};
