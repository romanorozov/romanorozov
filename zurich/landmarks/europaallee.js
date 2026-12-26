// Europaallee between Kasernenstrasse and Gustav-Gull-Platz, the old Sihlpost (Adolf and Heinrich Bräm, 1927-1930) and the Negrellisteg (2021).
// Walls, roofs and heights come from the official 3D buildings (europaallee-data.js); every block gets its own window grid here.
// Coordinates: relative to -241,-529; y = metres above the lake.
import DATA from './europaallee-data.js';
const OX=-241,OZ=-529,G=2.5,PI=Math.PI;
// col stone, d depth of the piers, bay, pw pier width, bh height of the floor bands, fh storey, gf ground floor, gl glass, m mullions per bay, tr transom height (share of storey), cap [height, projection]
const pale={mat:'stone',d:.42,bay:3.1,pw:.85,bh:.75,fh:3.6,gf:5,gl:'#4b5d66',fr:'#3a3a38',m:1,cap:[.55,0],roof:'#8b8981'};
const ST={
 CE450505:{...pale,col:'#d9cdb2',d:.34,bay:2.72,pw:.62,bh:1.15,fh:4.05,gf:4.5,gl:'#4c5b60',fr:'#e8e2d2',m:3,tr:.62,cap:[.3,.55],roof:'#7d5a48',rm:'tile'},
 AF3E9C29:{...pale,col:'#cbc9c2',bay:2.9,pw:.95},
 '0DA3ECCD':{...pale,col:'#cbc3ae',pw:1,bh:.95},'163E55B1':{...pale,col:'#c7bfab',pw:1,bh:.95},'973F3E4D':{...pale,col:'#cbc3ae',pw:1,bh:.95},A8038C33:{...pale,col:'#d2cab7',pw:1,bh:.95},
 A3796BCC:{...pale,col:'#b5b0a6',bay:2.7,pw:.7},A18A79B5:{...pale,col:'#ddd8cb',bay:3.6,pw:.6,bh:.6,d:.55},A88EC571:{...pale,col:'#5f5b55',bay:3.3,pw:.75},'16DB98D3':{...pale,col:'#8f8069',bay:2.7,pw:.7},
 E0BA100F:{...pale,col:'#e2e4e0',mat:'paint',bay:2.7,pw:.14,bh:.42,d:.3,gl:'#71858a',fr:'#dfe3e1',m:1,tr:.3},
 '3FE6A545':{...pale,col:'#2f3032',mat:'stone',bay:3.3,pw:.62,bh:.6,d:.5,gl:'#46565d',fr:'#6d6659',roof:'#6f706c'},   // Swedish black granite
 '1FA53769':{...pale,col:'#b7a78c',bay:3.4,pw:1.05,bh:.8,fh:3.2,gl:'#3b464a',fr:'#6a4e3a',tr:.3},
 C89B04B3:{...pale,col:'#a39c90',bay:4.4,pw:2.1,bh:1.9,fh:3.7,gf:4,d:.3}};
// signs on the nearest wall: [text, near x, near z (absolute), height above street, letter height, colour, background, awning colour]
const SIGN=[
 ['Kafi Gleis Null',-316,-612,3.95,.42,'#f6efdc','#7b2f26','#8d3a2e'],['Velo Zwänzg',-352,-618,3.95,.42,'#1d2a2c','#e0b63c','#2d4a4c'],['Brot & Stein',-283,-617,3.95,.42,'#f6efdc','#2f4438','#38574a'],
 ['Buchhandlung Weichenstellung',-236,-593,3.95,.38,'#f4ecd8','#1f3044','#274059'],['Glace Rangierer',-186,-578,3.95,.42,'#ffffff','#b4506a','#d98aa0'],['Nudelbar Perron',-372,-638,3.95,.42,'#1c1c1c','#e9dfc6','#b8452f'],['Blumen Sihlquelle',-412,-628,3.95,.4,'#f5f2e6','#4a5f3a','#6d8650'],['Coiffeur Scherenbahn',-275,-566,3.95,.38,'#f4ecd8','#333638','#565b5e'],
 ['Europaallee',-262,-600,3.1,.2,'#ffffff','#1c4797'],['Europaallee',-334,-612,3.1,.2,'#ffffff','#1c4797'],['Europaallee',-160,-552,3.1,.2,'#ffffff','#1c4797'],['Gustav-Gull-Platz',-470,-633,3.1,.2,'#ffffff','#1c4797'],['Kasernenstrasse',-200,-415,3.1,.2,'#ffffff','#1c4797'],
 ['Pädagogische Hochschule Zürich',-215,-562,6.05,.42,'#3a3833'],['Zentralstellwerk',-487,-729,6.2,.6,'#38352f']];
const S0=[-482.6,-713],N0=[-418.6,-860.2],DECK=9.7;   // lift towers of the Negrellisteg
const MAST=[[-474,-646],[-487,-655],[-474,-663],[-489,-672],[-475,-681]];
// rideable ground of the Negrellisteg: the winding stairs as smooth ramps, the landings and the deck; the stair data is filled in by build()
export const STAIRS=[];
const TAU=PI*2,BX=N0[0]-S0[0],BZ=N0[1]-S0[1],BL=Math.hypot(BX,BZ);
const floor=(x,z,y)=>{if(!STAIRS.length||x<-487||x>-414||z<-865||z>-708)return;const top=y+1.3;let h;
 const t=((x-S0[0])*BX+(z-S0[1])*BZ)/BL,q=Math.abs((x-S0[0])*BZ-(z-S0[1])*BX)/BL;if(q<1.75&&t>1.5&&t<BL-1.5&&DECK<top)return DECK;
 for(const c of STAIRS){const dx=x-c.x,dz=z-c.z,r=dx*dx+dz*dz;if(r<2.25||r>13.4)continue;const a=Math.atan2(dx,dz);
  if(DECK<top&&Math.cos(a-c.dir)>.54)return DECK;
  for(let u=((a-c.a0)%TAU+TAU)%TAU;u<=c.turn;u+=TAU){const k=c.g+u*c.rise;if(k<top&&!(h>k))h=k}}
 return h};
export default{id:'europaallee',floor,floorR:345,
 open:[[...S0,...N0,1.9,8]],   // the deck passes over the low wing of the Zentralstellwerk
 name:'Europaallee und Sihlpost',x:OX,z:OZ,y:0,radius:900,
 hide:Object.keys(DATA).map(id=>({id})),
 clear:[{x:S0[0],z:S0[1],r:5.5},{x:N0[0],z:N0[1],r:5.5},...MAST.map(p=>({x:p[0],z:p[1],r:1.6}))],
 build(ctx,kit){STAIRS.length=0;const{THREE,Builder,U,patch}=kit,b=new Builder(),A=new Map(),W=[],gnd=(x,z)=>ctx.world.terrain(x,z);
 const put=(mat,col,...p)=>{const k=mat+'|'+col;let a=A.get(k);if(!a)A.set(k,a=[]);const T=p.length===4?[p[0],p[1],p[2],p[0],p[2],p[3]]:p;for(const v of T)a.push(v[0],v[1],v[2])};
 const frame=w=>{const[x1,z1,x2,z2]=w,L=Math.hypot(x2-x1,z2-z1),tx=(x2-x1)/L,tz=(z2-z1)/L;return{L,tx,tz,P:(s,y,d)=>[x1+tx*s-tz*d,y,z1+tz*s+tx*d]}};
 // block in wall axes, only the sides that can be seen: f front, s sides, t top, u underside, k back
 const block=(P,s0,s1,y0,y1,d0,d1,mat,col,f='fstu')=>{for(const c of f){if(c==='f')put(mat,col,P(s0,y0,d1),P(s1,y0,d1),P(s1,y1,d1),P(s0,y1,d1));
  else if(c==='s'){put(mat,col,P(s0,y0,d0),P(s0,y0,d1),P(s0,y1,d1),P(s0,y1,d0));put(mat,col,P(s1,y0,d1),P(s1,y0,d0),P(s1,y1,d0),P(s1,y1,d1))}
  else if(c==='t')put(mat,col,P(s0,y1,d1),P(s1,y1,d1),P(s1,y1,d0),P(s0,y1,d0));else if(c==='u')put(mat,col,P(s0,y0,d0),P(s1,y0,d0),P(s1,y0,d1),P(s0,y0,d1));
  else put(mat,col,P(s1,y0,d0),P(s0,y0,d0),P(s0,y1,d0),P(s1,y1,d0))}};
 const wall=(id,w,st)=>{const[,,,,y0,y1]=w,{L,P,tx,tz}=frame(w),H=y1-y0,low=y0<G+1.5,tower=id==='CE450505'&&y1>38;
  if(L<3.2||H<3.1){block(P,0,L,y0-(low?1.5:0),y1,-.3,.03,st.mat,st.col,'fst');return}
  const d=st.d,e=d*.96,base=low?G:y0,yb=low?y0-1.5:y0;if(low)W.push({w,d,id,L});
  if(tower){ // stair tower: smooth concrete with narrow upright glazing
   const n=y0>5?1:3,sw=.62,gap=1.15,top=y1-5.9;block(P,-.05,L+.05,yb,y1+.35,-.4,.45,st.mat,st.col,'fstk');
   if(low)for(let i=0;i<n;i++){const s=L/2+(i-(n-1)/2)*gap-sw/2;block(P,s,s+sw,G+4.6,top,.45,.47,'glass',st.gl,'f');block(P,s-.1,s,G+4.5,top+.1,.45,.6,st.mat,'#e6dcc4','fs');block(P,s+sw,s+sw+.1,G+4.5,top+.1,.45,.6,st.mat,'#e6dcc4','fs');for(let y=G+6.5;y<top;y+=2.02)block(P,s,s+sw,y,y+.07,.47,.5,'matte',st.fr,'f')}
   return}
  block(P,0,L,yb,y1,-.1,0,'glass',st.gl,'f');
  const n=Math.max(1,Math.round(L/st.bay)),bw=L/n,gt=low?G+st.gf:base,ny=Math.max(1,Math.round((y1-gt)/st.fh)),fh=(y1-gt)/ny;
  for(let i=0;i<=n;i++){const s=i*bw,a=i?s-st.pw/2:-e,c=i<n?s+st.pw/2:L+e;block(P,a,c,yb,y1,0,d,st.mat,st.col,'fs');
   if(i<n)for(let k=1;k<=st.m;k++){const q=s+st.pw/2+(bw-st.pw)*k/(st.m+1);block(P,q-.035,q+.035,base,y1,0,.09,'matte',st.fr,'f')}}
  for(let j=0;j<=ny;j++){const y=gt+j*fh;if(j===ny){block(P,-e-st.cap[1],L+e+st.cap[1],y-st.bh*.6,y+st.cap[0],-.35,d+.05+st.cap[1],st.mat,st.col,'fstuk');continue}
   if(!low&&!j){block(P,-e,L+e,y,y+st.bh,0,d-.05,st.mat,st.col,'ft');continue}
   const h=j?st.bh:st.bh+.25;block(P,-e,L+e,y-h*.45,y+h*.55,0,d-(j?.05:-.04),st.mat,st.col,'ftu');
   if(st.tr)block(P,0,L,y+h*.55+(fh-st.bh)*st.tr,y+h*.55+(fh-st.bh)*st.tr+.07,0,.085,'matte',st.fr,'f')}
  // blinds half down behind some windows; paler panes behind the shop fronts
  if(H>5&&L>5){const r=kit.rng(id+w[0]+w[1]+w[4]);for(let j=0;j<ny;j++)for(let i=0;i<n;i++)if(r()<.17){const t=gt+(j+1)*fh-st.bh*.4,k=(fh-st.bh)*(.3+.6*r());block(P,i*bw+st.pw/2,(i+1)*bw-st.pw/2,t-k,t,0,.03,'matte',id==='CE450505'?'#d8d2c2':'#b9b6ab','f')}
   if(low&&id!=='CE450505')block(P,0,L,G+.3,gt,0,.02,'glass','#7f9194','f')}
  if(st.tr&&id==='CE450505'){for(let j=0;j<ny;j++)block(P,0,L,gt+j*fh+st.bh*.55,gt+j*fh+st.bh*.55+.09,0,.1,'matte',st.fr,'ft')}
  if(low&&L>8){const y=gt-(st.bh+.25)*.45;block(P,.3,L-.3,y-.1,y-.02,.1,.2,'glow','#ffd3a0','fu');
   if(id==='CE450505'){block(P,-e,L+e,yb,G+1.05,0,d+.06,st.mat,'#b5a98f','ft');}
   else{block(P,-e,L+e,yb,G+.32,0,d-.08,st.mat,'#6c6860','ft');block(P,0,L,G+3.05,G+3.13,0,.12,'matte',st.fr,'f');
    // lit shelves and counters behind the shop windows
    const r=kit.rng(id+L.toFixed(1));for(let i=0;i<n;i++){const s=i*bw+st.pw/2+.15,q=(i+1)*bw-st.pw/2-.15,k=r();if(k<.55)block(P,s,q,G+.35,G+.85+r()*.5,0,.05,'matte',['#8a6a48','#c9b28a','#5b6b62','#a5573f'][r()*4|0],'f');else if(k<.72)block(P,s+.1,q-.1,G+.32,G+3,0,.06,'matte','#26292a','f')}}}
 };
 for(const id in DATA){const st=ST[id]||pale,D=DATA[id];for(const w of D.w)wall(id,w,st);
  let big=0;for(let i=0;i<D.r.length;i+=9){const q=D.r.slice(i,i+9),p=[[q[0],q[1],q[2]],[q[3],q[4],q[5]],[q[6],q[7],q[8]]];put(st.rm||'stone',st.roof,...p);
   const ar=Math.abs((q[3]-q[0])*(q[8]-q[2])-(q[6]-q[0])*(q[5]-q[2]))/2;if(id!=='CE450505'&&ar>170&&big<4&&q[1]>15){big++;const w=D.w[0];b.at((q[0]+q[3]+q[6])/3,q[1]-.05,(q[2]+q[5]+q[8])/3,-Math.atan2(w[3]-w[1],w[2]-w[0]),()=>b.box(0,0,0,6.5,2.3,3.4,'#a7a8a4','stone').box(4.9,0,.4,1.9,1.4,1.9,'#8f9391','metal'))}}}
 // ---- signs: one picture for all lettering and clock faces ----
 const cv=document.createElement('canvas');cv.width=1024;cv.height=2048;const g=cv.getContext('2d'),sp=[],su=[],sn=[];let row=0;
 const plate=(at,str,size,col,bg,o)=>{const h=100;g.font='700 64px "Helvetica Neue",Arial,sans-serif';const tw=Math.min(980,g.measureText(str).width),w=bg?tw+44:tw+8,k=size/46;if(bg){g.fillStyle=bg;g.fillRect(0,row,w,h)}g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.fillText(str,w/2,row+h/2+4,980);stamp(at,w*k,h*k,0,row,w,h);row+=h+8};
 const stamp=(at,w,h,u,v,uw,vh)=>{const[P,s,y,d]=at,u0=u/1024,u1=(u+uw)/1024,v0=1-(v+vh)/2048,v1=1-v/2048,q=[[s-w/2,y-h/2,u0,v0],[s+w/2,y-h/2,u1,v0],[s+w/2,y+h/2,u1,v1],[s-w/2,y+h/2,u0,v1]];const p0=P(0,0,0),p1=P(0,0,1);for(const i of[0,1,2,0,2,3]){sp.push(...P(q[i][0],q[i][1],d));su.push(q[i][2],q[i][3]);sn.push(p1[0]-p0[0],0,p1[2]-p0[2])}};
 for(const[str,ax,az,hy,size,col,bg,aw]of SIGN){const x=ax-OX,z=az-OZ;let best=null,bd=1e9;for(const q of W){const f=frame(q.w),s=Math.max(3,Math.min(q.L-3,(x-q.w[0])*f.tx+(z-q.w[1])*f.tz)),p=f.P(s,0,0),dd=Math.hypot(p[0]-x,p[2]-z);if(dd<bd){bd=dd;best={...q,s,P:f.P}}}
  const{P,s,d}=best,y=G+hy;plate([P,s,y,d+.13],str,size,col,bg);
  if(aw){const a=2.7,y1=G+3.5,y2=G+2.9,o=d+1.55;put('paint',aw,P(s-a,y2,o),P(s+a,y2,o),P(s+a,y1,d+.05),P(s-a,y1,d+.05));put('paint',aw,P(s+a,y2-.02,o),P(s-a,y2-.02,o),P(s-a,y1-.02,d+.05),P(s+a,y1-.02,d+.05));put('paint',aw,P(s-a,y2-.22,o),P(s+a,y2-.22,o),P(s+a,y2,o),P(s-a,y2,o));put('paint',aw,P(s+a,y2-.22,o-.01),P(s-a,y2-.22,o-.01),P(s-a,y2,o-.01),P(s+a,y2,o-.01));
   block(P,s-1.1,s+1.1,G+.02,G+2.85,0,.16,'matte','#22282a','fs');block(P,s-.95,s+.95,G+.14,G+2.72,.16,.18,'glass','#5d6d70','f');block(P,s-.03,s+.03,G+.1,G+2.75,.18,.22,'matte','#22282a','f')}}
 // ---- Sihlpost: clocks and yellow letters on the stair tower, doorways to Kasernenstrasse ----
 const CX=700,CY=1700,R=150;g.fillStyle='#22262a';g.beginPath();g.arc(CX,CY,R,0,7);g.fill();g.fillStyle='#f2c230';for(let i=0;i<60;i++){g.save();g.translate(CX,CY);g.rotate(i*PI/30);const q=i%5===0;g.fillRect(q?-5:-1.5,-R+8,q?10:3,q?30:10);g.restore()}g.lineWidth=7;g.strokeStyle='#f2c230';g.beginPath();g.arc(CX,CY,R-4,0,7);g.stroke();
 const clocks=[],tw=DATA.CE450505.w.filter(w=>w[5]>38&&Math.hypot(w[2]-w[0],w[3]-w[1])>3);
 for(const w of tw){const{L,P,tx,tz}=frame(w),y=36.5,d=.53;stamp([P,L/2,y,d],3.9,3.9,CX-R-2,CY-R-2,2*R+4,2*R+4);clocks.push({p:P(L/2,y,d+.05),a:Math.atan2(-tz,tx)});if(w[4]<5)plate([P,L/2,33.1,d+.02],'SIHLPOST',1.15,'#d08f00')}
 for(const w of W)if(w.id==='CE450505'&&w.L>30&&w.w[0]>25){const{P}=frame(w.w),s=w.w[0]<50?w.L-6:7;block(P,s-2.3,s+2.3,G+3.5,G+3.72,.1,2.1,'stone','#c9bda1','fstu');block(P,s-1.9,s+1.9,G-.4,G+3.4,.1,.5,'wood','#5c3c26','fs');for(const k of[-1.25,0,1.25])block(P,s+k-.42,s+k+.42,G+1,G+2.9,.5,.52,'glass','#48565a','f');block(P,s-1.8,s+1.8,G+3.4,G+3.48,1,1.6,'glow','#ffd9a8','u')}
 // ---- Negrellisteg: slim box girder with wing plates, two double supports, round lifts with winding stairs ----
 const WH='#e6e8e6',GY='#aeb4b5',loc=p=>[p[0]-OX,p[1]-OZ],S=loc(S0),N=loc(N0),dx=S[0]-N[0],dz=S[1]-N[1],len=Math.hypot(dx,dz),ry=Math.atan2(dx,dz);
 b.at(S[0],DECK,S[1],ry,()=>{const z0=-1.75,l=len-3.5;b.slab([[-1.85,-.14],[-.5,-.5],[-.38,-1.35],[.38,-1.35],[.5,-.5],[1.85,-.14],[1.85,-.02],[-1.85,-.02]],z0,l,WH,'stone').box(0,-.03,z0-l/2,3.4,.05,l,'#8b8f90','stone');
  for(const s of[-1.8,1.8]){const n=Math.round(l/2.4);for(let i=0;i<=n;i++)b.box(s,0,z0-i*l/n,.04,1.25,.09,WH,'metal');b.box(s*.985,1.22,z0-l/2,.09,.06,l,WH,'metal').box(s*.965,1.17,z0-l/2,.04,.04,l,'#fff0cf','glow');for(let k=1;k<7;k++)b.box(s,k*.17,z0-l/2,.012,.012,l,GY,'metal')}});
 const rails=(ctx.world.city?.rails||[]).filter(r=>!(r[1]&2)),clearTo=(x,z)=>{let m=99;for(const r of rails){const p=r[2];for(let i=2;i<p.length;i+=2){const ax=p[i-2],az=p[i-1],ux=p[i]-ax,uz=p[i+1]-az,t=Math.max(0,Math.min(1,((x-ax)*ux+(z-az)*uz)/(ux*ux+uz*uz||1)));m=Math.min(m,Math.hypot(ax+ux*t-x,az+uz*t-z))}}return m};
 for(const t0 of[.33,.67]){let bt=t0,bm=-1;for(let t=t0-.1;t<=t0+.1;t+=.004){const m=Math.min(4,clearTo(S0[0]+(N0[0]-S0[0])*t,S0[1]+(N0[1]-S0[1])*t))-Math.abs(t-t0)*3;if(m>bm){bm=m;bt=t}}const x=S[0]-dx*bt,z=S[1]-dz*bt,y=gnd(x+OX,z+OZ),ux=dx/len,uz=dz/len;for(const s of[-1,1])b.tube([[x+ux*s*.45,y-1,z+uz*s*.45],[x+ux*s*1.7,DECK-1.3,z+uz*s*1.7]],.21,WH,'stone',12);b.at(x,y-.8,z,ry,()=>b.box(0,0,0,1.5,1.3,2.6,'#a5a197','stone'))}
 for(const[c,dir]of[[S,ry+PI],[N,ry]]){const g0=gnd(c[0]+OX,c[1]+OZ),H=DECK-g0,n=Math.round(H/.168),st=.118,a1=dir-1.0,a0=a1-n*st,ro=3.7,out=[],in_=[];STAIRS.push({x:c[0]+OX,z:c[1]+OZ,dir,a0,turn:n*st,g:g0,rise:H/(n*st)});
  b.at(c[0],0,c[1],()=>{b.cyl(0,g0-1,0,1.42,1.42,H+4.3,'#8fa3a8','glass',28).cyl(0,DECK+3.25,0,1.75,1.75,.22,WH,'stone',28).cyl(0,g0-.6,0,3.95,3.95,.66,'#9a978f','stone',32);
   for(let y=g0+2.6;y<DECK+3;y+=2.4)b.cyl(0,y,0,1.5,1.5,.12,WH,'metal',28);b.ring(6,1.47,()=>b.box(0,g0,0,.09,H+3.3,.09,WH,'metal'));b.cyl(0,DECK+3.12,0,1.6,1.6,.1,'#ffe6bd','glow',28);
   for(let i=0;i<n;i++){const a=a0+(i+.5)*st,y=g0+(i+1)*H/n-.07;b.at(0,y,0,a,()=>b.box(0,0,2.6,.46,.07,2.1,GY,'stone').box(0,.07,ro-.06,.025,1.1,.025,WH,'metal'))}
   for(let i=0;i<=n;i+=1){const a=a0+i*st,y=g0+i*H/n;out.push([Math.sin(a)*ro,y,Math.cos(a)*ro]);in_.push([Math.sin(a)*1.62,y,Math.cos(a)*1.62])}
   for(let i=1;i<=n;i++){const p=out[i-1],q=out[i],T=(h0,h1,r,u,v)=>{const f=(P0,h)=>[P0[0]+c[0]*0,P0[1]+h,P0[2]];b.face([f(u,h0),f(v,h0),f(v,h1),f(u,h1)],WH,'metal').face([f(v,h0),f(u,h0),f(u,h1),f(v,h1)],WH,'metal')};T(-.28,.06,0,p,q);T(1.12,1.2,0,p,q);T(.55,.58,0,p,q)}
   const w=[[0,0]],rl=[];for(let i=0;i<=16;i++){const a=dir-1+i/8;w.push([Math.sin(a)*ro,Math.cos(a)*ro]);const off=Math.abs(Math.sin(a-dir)*ro);if(off>1.8&&i>8)rl.push([Math.sin(a)*(ro-.05),DECK,Math.cos(a)*(ro-.05)])}
   b.prism(w,DECK-.24,.22,WH,'stone');if(rl.length>1)b.railing(rl,1.2,WH,1,5);const e=dir+1;b.railing([[Math.sin(e)*1.5,DECK,Math.cos(e)*1.5],[Math.sin(e)*(ro-.05),DECK,Math.cos(e)*(ro-.05)]],1.2,WH,1,5)});
  // name on the lift shaft, towards the square and towards Zollstrasse
  const a=dir+PI,nx=Math.sin(a),nz=Math.cos(a),P=(s,y,d)=>[c[0]+nx*d+nz*s,y,c[1]+nz*d-nx*s];b.at(c[0]+nx*1.55,DECK+1.35,c[1]+nz*1.55,a,()=>b.box(0,0,0,2.7,.62,.12,'#1c4797','stone'));plate([P,0,DECK+1.66,1.64],'Negrellisteg',.27,'#ffffff','#1c4797')}
 // ---- Gustav-Gull-Platz: tall masts with clustered lamps, round benches ----
 MAST.forEach((p,i)=>{const[x,z]=loc(p),y=gnd(...p);b.at(x,y,z,i*1.3,()=>{b.cyl(0,-.3,0,.15,.08,12.3,'#565b5c','metal',10).cyl(0,0,0,.24,.24,.1,'#565b5c','metal',12);for(let k=0;k<4;k++){const h=8.6+k*1,a=k*1.75;b.at(0,h,0,a,()=>b.box(0,.05,.45,.05,.05,.8,'#565b5c','metal').cyl(0,0,.95,.3,.24,.15,'#4a4f50','metal',14).cyl(0,-.03,.95,.25,.25,.04,'#ffe2b4','glow',14))}
   if(i%2===0){b.cyl(0,.38,0,1.35,1.35,.09,'#9a6f49','wood',28).cyl(0,-.2,0,1.05,1.05,.58,'#b5b1a6','stone',28)}})});
 for(const[k,a]of A){const[mat,col]=k.split('|'),q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.BufferAttribute(new Float32Array(a),3));q.computeVertexNormals();b.geo(q,col,mat)}
 const O=b.build(),tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
 const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(sp),3));sg.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(sn),3));sg.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(su),2));
 O.add(new THREE.Mesh(sg,patch(new THREE.MeshStandardMaterial({map:tex,alphaTest:.45,roughness:.6}),{emit:'totalEmissiveRadiance+=diffuseColor.rgb*uNight*.95;'})));
 // clock hands: one instanced mesh, set from the real time
 const hg=new THREE.BoxGeometry(1,1,.04);hg.translate(0,.42,0);const hands=new THREE.InstancedMesh(hg,patch(new THREE.MeshStandardMaterial({color:'#f2c230',roughness:.5}),{emit:'totalEmissiveRadiance+=diffuseColor.rgb*uNight*.9;'}),clocks.length*2);hands.frustumCulled=false;
 const m=new THREE.Matrix4(),r=new THREE.Matrix4(),z=new THREE.Matrix4();hands.userData.tick=()=>{const d=window.__cfg?.clock?new Date(window.__cfg.clock):new Date(),mi=d.getMinutes()+d.getSeconds()/60,hh=d.getHours()%12+mi/60;clocks.forEach((c,i)=>[[hh*PI/6,1.15,.17,0],[mi*PI/30,1.7,.11,.05]].forEach(([a,l,w,o],k)=>{r.makeRotationY(c.a).setPosition(...c.p);z.makeRotationZ(-a).setPosition(0,0,o);m.multiplyMatrices(r,z).scale(new THREE.Vector3(w,l,1));hands.setMatrixAt(i*2+k,m)}));hands.instanceMatrix.needsUpdate=true};hands.userData.tick();O.add(hands);
 return O}};
