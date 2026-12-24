// Tram and bus stops: raised platforms along the rails, shelters, ticket machines, signs with coloured line plates, and departure boards that count down.
import * as THREE from 'three';
import {patch,rng} from '../js/kit.js';
import {STOPS,LINES,PLATFORMS,BUSES} from './tram-stops-data.js';
// line colours [ground, figure]
const COL={2:['#e2231a','#fff'],3:['#009640','#fff'],4:['#10427f','#fff'],5:['#794d1f','#fff'],6:['#ca7d3c','#fff'],7:['#17171a','#fff'],8:['#8cc63e','#111'],9:['#48429a','#fff'],10:['#e0368c','#fff'],11:['#009f4d','#fff'],12:['#78d0e2','#111'],13:['#fed100','#111'],14:['#00a1df','#fff'],15:['#dc241f','#fff'],17:['#8e2246','#fff'],20:['#5b6770','#fff']};
// buses whose streets are certain: line -> streets, ends with their rough place
const BUS={32:{s:['Langstrasse','Röschibachstrasse','Wehntalerstrasse'],e:[['Holzerhurd',-2400,-5600],['Strassenverkehrsamt',-1990,2250]]},33:{s:['Hardbrücke','Rosengartenstrasse'],e:[['Triemli',-3190,598],['Bahnhof Tiefenbrunnen',1740,2420]]},46:{s:['Nordstrasse','Rütihofstrasse'],e:[['Rütihof',-5000,-4300],['Bahnhofquai/HB',285,-530]]},69:{s:['Emil-Klöti-Strasse'],e:[['ETH Hönggerberg',-2600,-4000],['Milchbuck',480,-2700]]},72:{s:['Hardbrücke','Rosengartenstrasse','Schimmelstrasse'],e:[['Milchbuck',480,-2700],['Morgental',-340,3060]]},34:{s:['Witikonerstrasse'],e:[['Witikon',4500,1500],['Klusplatz',2180,920]]}};
const SW=512,SH=340,NX=4,NY=6,TW=2048,TH=2048,F='"Helvetica Neue",Helvetica,Arial,sans-serif',{min,max,abs,hypot,floor,atan2}=Math;
const hash=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);h^=h>>>15;h=Math.imul(h,2246822519);return((h^h>>>13)>>>0)/4294967296};
const PARTS=['stop_shelter0','stop_shelter1','stop_shelter2','stop_ticket','stop_board','bus_stop'];
export default{id:'tram-stops',order:44,
async init(ctx){this.ctx=ctx;this.w=ctx.world;const R=ctx.registry;this.fleet={};
 for(const n of PARTS){const m=n.match(/^(.*?)(\d?)$/);if(R.has(m[1]))this.fleet[n]=await R.fleet(m[1],+(m[2]||0),n==='bus_stop'?420:200)}
 R.models.delete('bus_stop'); // this system stands the mapped signs too and merges doubles
 this.stops=[];this.tiles=new Map();this.dirty=true;this.lx=1e9;this.lz=1e9;this.t=9;this.slots=[];
 this.pl=PLATFORMS.map((q,i)=>{const p=q[4],m=(p.length>>2)*2;return{i,name:STOPS[q[0]],w:q[1],isl:q[2],p,x:p[m],z:p[m+1],lines:q[3].map(([l,e])=>({n:l,to:LINES[l][e],c:COL[l]}))}});
 const c=this.cv=document.createElement('canvas');c.width=TW;c.height=TH;this.g=c.getContext('2d');this.g.fillStyle='#0a5fa8';this.g.fillRect(0,0,TW,TH);
 const t=this.tex=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
 this.sign=new THREE.Mesh(new THREE.BufferGeometry(),patch(new THREE.MeshStandardMaterial({map:t,roughness:1,envMapIntensity:.6}),{emit:'totalEmissiveRadiance+=diffuseColor.rgb*uNight*.4;'}));
 this.led=new THREE.Mesh(new THREE.BufferGeometry(),patch(new THREE.MeshStandardMaterial({map:t,roughness:.9,envMapIntensity:.4}),{emit:'totalEmissiveRadiance+=diffuseColor.rgb*1.5;'}));
 this.plat=new THREE.Mesh(new THREE.BufferGeometry(),patch(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.92}),{color:'diffuseColor.rgb*=.8+.2*n3(wp*vec3(.8,1.,.8))+.14*n3(wp*9.);'}));this.plat.receiveShadow=true;
 for(const m of[this.sign,this.led,this.plat]){m.frustumCulled=false;m.visible=false;ctx.scene.add(m)}
 this.w.onTile((e,t)=>{const k=t.i+'_'+t.j;if(e==='add')this.tiles.set(k,{t,n:0});else this.tiles.delete(k);this.dirty=true})},
// ---- bus stops of a tile, doubles merged, moved to the roadside ----
bus(o){const w=this.w,L=[];for(const[name,x,z]of BUSES){if(floor(x/250)!==o.t.i||floor(z/250)!==o.t.j)continue;const s=w.street(x,z,22,s=>s.c<=8);if(!s)continue;
  if(this.pl.some(q=>{if(abs(q.x-x)>45||abs(q.z-z)>45)return false;for(let k=0;k<q.p.length;k+=2)if(hypot(q.p[k]-x,q.p[k+1]-z)<11)return true}))continue; // the tram stop has its own sign
  let dx=s.dx,dz=s.dz;if((x-s.x)*-dz+(z-s.z)*dx<0){dx=-dx;dz=-dz}const off=max(s.d,s.w/2+.55),X=s.x-dz*off,Z=s.z+dx*off;
  if(L.some(q=>q.name===name&&hypot(q.x-X,q.z-Z)<26&&q.dx*dx+q.dz*dz>.6))continue;
  const lines=[];for(const n in BUS)if(BUS[n].s.includes(s.name)){const e=BUS[n].e.map(q=>[q[0],((q[1]-X)*dx+(q[2]-Z)*dz)/hypot(q[1]-X,q[2]-Z)]).sort((a,b)=>b[1]-a[1])[0];lines.push({n:+n,to:e[0],c:['#1d2226','#fff']})}
  L.push({x:X,z:Z,dx,dz,name,lines,bus:1,i:'b'+(x|0)+','+(z|0)})}
 return L},
// ---- everything that stands still ----
*rebuild(){const w=this.w,{x:fx,z:fz}=this.ctx.focus,skip=this.ctx.scatter?.skip||[],N={},pos=[],nor=[],col=[],S=[],put_=[];for(const n of PARTS)N[n]=0;
 const put=(n,x,y,z,ry)=>{const f=this.fleet[n];if(f&&N[n]<f.max)put_.push([f,N[n]++,x,y,z,ry])},free=(x,z)=>!skip.some(s=>hypot(s.x-x,s.z-z)<s.r);
 const V=new THREE.Vector3(),A=new THREE.Vector3(),quad=(a,b,c,d,k)=>{V.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);A.set(c[0]-a[0],c[1]-a[1],c[2]-a[2]);V.cross(A).normalize();for(const q of[a,b,c,a,c,d]){pos.push(...q);nor.push(V.x,V.y,V.z);col.push(...k)}};
 const TOP=[.36,.355,.335],KERB=[.56,.55,.52],LINE=[.86,.86,.83],T=250;
 for(const s of this.pl){if(hypot(s.x-fx,s.z-fz)>460)continue;const tile=this.tiles.get(floor(s.x/T)+'_'+floor(s.z/T));if(!tile)continue;yield;
  const p=s.p,n=p.length/2,R=[],W=s.w,up=s.isl===2?.02:.2;
  for(let i=0;i<n;i++){const a=max(0,i-1),b=min(n-1,i+1),l=hypot(p[b*2]-p[a*2],p[b*2+1]-p[a*2+1])||1,dx=(p[b*2]-p[a*2])/l,dz=(p[b*2+1]-p[a*2+1])/l,x=p[i*2],z=p[i*2+1],at=o=>[x-dz*o,z+dx*o];
   const g=w.ground(x,z),o=at(W),go=w.ground(...o),y=g+up;R.push({x,z,dx,dz,y,yo:max(y,min(go+.03,y+.5)),at,g,go})}
  // the ends slope down to the street
  const P=(r,o,dy=0)=>{const q=r.at(o);return[q[0],r.y+(r.yo-r.y)*o/W+dy,q[1]]},G=(r,o)=>{const q=r.at(o);return[q[0],min(r.g,r.go)-.4,q[1]]};
  if(s.isl!==2)for(let i=1;i<n;i++){const a=R[i-1],b=R[i];quad(P(a,.3),P(a,W),P(b,W),P(b,.3),TOP);quad(P(a,0),P(a,.3),P(b,.3),P(b,0),KERB);quad(G(a,0),P(a,0),P(b,0),G(b,0),KERB);quad(P(a,W),G(a,W),G(b,W),P(b,W),KERB);
   quad(P(a,.5,.012),P(a,.62,.012),P(b,.62,.012),P(b,.5,.012),LINE);quad(P(a,.7,.012),P(a,.74,.012),P(b,.74,.012),P(b,.7,.012),LINE)}
  if(s.isl!==2)for(const[r,k]of[[R[0],-1],[R[n-1],1]]){const E=o=>{const q=r.at(o),x=q[0]+r.dx*k*1.3,z=q[1]+r.dz*k*1.3;return[x,w.ground(x,z)-.03,z]},a=P(r,0),b=P(r,W),c=E(.1),d=E(W-.1);k>0?quad(a,b,d,c,TOP):quad(c,d,b,a,TOP);k>0?quad(a,c,G(r,0),G(r,0),KERB):quad(a,G(r,0),c,c,KERB);k>0?quad(b,G(r,W),d,d,KERB):quad(b,d,G(r,W),G(r,W),KERB)}
  if(s.isl!==2){const dp=[],dy=[];for(const r of R){const m=r.at(W/2);dp.push(...m);dy.push((r.y+r.yo)/2)}s._d={p:dp,y:dy,w:W-.2,c:9,f:0,stop:1,x0:min(...dp.filter((v,i)=>!(i&1)))-W,x1:max(...dp.filter((v,i)=>!(i&1)))+W,z0:min(...dp.filter((v,i)=>i&1))-W,z1:max(...dp.filter((v,i)=>i&1))+W};s._t=tile.t}
  // furniture: s metres from the middle, o metres from the edge
  const len=(n-1)*3,spot=(q,o)=>{const u=max(0,min(n-1.001,q/3+(n-1)/2)),i=floor(u),f=u-i,a=P(R[i],o),b=P(R[i+1],o);return{x:a[0]+(b[0]-a[0])*f,y:a[1]+(b[1]-a[1])*f,z:a[2]+(b[2]-a[2])*f,dx:R[i].dx,dz:R[i].dz}};
  const face=q=>atan2(q.dz,-q.dx),ok=(q,r)=>{const h=w.wall(q.x,q.z,r);return!h};
  const pole=spot(len/2-1.2,W>2?.95:.62),e={...s,signs:[],boards:[],lab:[]};const ra=q=>atan2(-q.dx*1,-q.dz*1);// +x of the sign points away from the rails
  put('bus_stop',pole.x,pole.y,pole.z,ra(pole));e.signs.push([pole.x,pole.y,pole.z,ra(pole)]);
  if(len>13&&s.lines.length){const q=spot(len/2-5.4,W>2?.8:.4);put('stop_board',q.x,q.y,q.z,ra(q));e.boards.push([q.x,q.y,q.z,ra(q)])}
  const v=W<2?-1:W<2.4?2:len>24?0:1,D=[1.5,1.4,1.05][v];if(v>=0&&len>14&&s.name!=='Paradeplatz'&&s.name!=='Bellevue'){const q=spot(-len*.1,W-D/2-.08);if(free(q.x,q.z)&&ok(q,D/2+.25)){put('stop_shelter'+v,q.x,q.y,q.z,face(q));e.lab.push([q.x,q.y+2.47,q.z,face(q),D/2+.342])}}
  if(W>=2&&len>17){const q=spot(-len*.1-[4.2,3.2,2.7][max(0,v)],W-.4);let own=false;const V2=tile.t.pts;for(let i=0;i<V2.length;i+=6)if(V2[i]===14&&hypot(V2[i+1]-s.x,V2[i+3]-s.z)<25)own=true;if(!own&&ok(q,.5))put('stop_ticket',q.x,q.y,q.z,face(q))}
  S.push(e)}
 const fresh=[];for(const s of this.pl)if(s._d){if(this.tiles.get(s._t.i+'_'+s._t.j)?.t===s._t&&hypot(s.x-fx,s.z-fz)<=460)fresh.push([s._t,s._d]);s._d=null}
 for(const o of this.tiles.values()){if(hypot((o.t.i+.5)*T-fx,(o.t.j+.5)*T-fz)>620)continue;yield;o.bus||=this.bus(o);for(const s of o.bus){yield;const y=w.ground(s.x,s.z),ra=atan2(-s.dx,-s.dz),e={...s,signs:[[s.x,y,s.z,ra]],boards:[],lab:[]};put('bus_stop',s.x,y,s.z,ra);
   if(hash(s.i)<.6)for(const v of[1,2]){const D=v>1?1.05:1.4,x=s.x-s.dx*5-s.dz*(1.15+D/2),z=s.z-s.dz*5+s.dx*(1.15+D/2),h=w.wall(x,z,2.4),r=w.street(x,z,12,q=>q.c<=8);if(h||r&&r.d<r.w/2+D/2+.3||!free(x,z))continue;const Y=w.ground(x,z),ry=atan2(s.dz,-s.dx);if(abs(Y-y)>.35)continue;put('stop_shelter'+v,x,Y,z,ry);e.lab.push([x,Y+2.47,z,ry,D/2+.342]);break}
   S.push(e)}}
 for(const[t,d]of fresh)(t.decks||(t.decks=[])).push(d);for(const[f,...a]of put_)f.set(...a);this.stops=S;for(const n of PARTS)this.fleet[n]?.commit(N[n]);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(pos),3));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(nor),3));g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(col),3));this.plat.geometry.dispose();this.plat.geometry=g;this.plat.visible=pos.length>0},
// ---- lettering of the nearest stops ----
paint(i,s){const g=this.g,X=i%NX*SW,Y=floor(i/NX)*SH;g.save();g.beginPath();g.rect(X,Y,SW,SH);g.clip();g.translate(X,Y);
 g.fillStyle='#0a5fa8';g.fillRect(0,0,SW,150);g.fillStyle='#fff';g.textBaseline='middle';g.textAlign='left';let z=50;do g.font=`700 ${z}px ${F}`;while(g.measureText(s.name).width>SW-44&&--z>18);g.fillText(s.name,22,42);
 const n=s.lines.length,b=n?min(70,(SW-44)/n-8):0;s.lines.forEach((l,k)=>{const x=22+k*(b+8);g.fillStyle=l.c[0];g.fillRect(x,80,b,56);g.strokeStyle='#fff';g.lineWidth=2.5;g.strokeRect(x,80,b,56);g.fillStyle=l.c[1];g.textAlign='center';g.font=`700 ${min(44,b*.72)}px ${F}`;g.fillText(l.n,x+b/2,110)});
 if(!n){g.textAlign='left';g.font=`400 38px ${F}`;g.fillText(s.bus?'Bus':'Tram',22,108)}
 // timetable
 g.fillStyle='#f4f3ec';g.fillRect(0,150,170,190);g.fillStyle='#0a5fa8';g.fillRect(0,150,170,26);g.fillStyle='#fff';g.textAlign='left';g.font=`700 14px ${F}`;g.fillText(s.name.slice(0,20),6,164);
 const r=rng(s.name);g.font=`400 8px ${F}`;for(let h=0;h<17;h++){const y=184+h*9;if(h&1){g.fillStyle='#dfe6ea';g.fillRect(4,y-4.5,162,9)}g.fillStyle='#22272a';g.fillText(String(h+5).padStart(2,'0'),7,y);let m=floor(r()*7);for(let k=0;k<8;k++){g.fillText(String(m+floor(k*7.5)).padStart(2,'0'),26+k*17,y)}}
 g.restore();this.board(i,s)},
board(i,s){const g=this.g,X=i%NX*SW+170,Y=floor(i/NX)*SH+150,W=342,H=190,now=Date.now()/60000+(window.__cfg?.clock?0:0),D=[];
 for(const l of s.lines){const h=l.n===12||s.bus?10:7.5,ph=hash(s.name+l.n+l.to)*h;for(let k=0;k<3;k++)D.push([h-(now+ph)%h+k*h,l])}D.sort((a,b)=>a[0]-b[0]);
 const key=D.slice(0,5).map(d=>d[1].n+'.'+floor(d[0])).join();if(s.key===key)return false;s.key=key;
 g.save();g.translate(X,Y);g.beginPath();g.rect(0,0,W,H);g.clip();g.fillStyle='#090a0a';g.fillRect(0,0,W,H);g.textBaseline='middle';g.fillStyle='#ff9a1f';
 D.slice(0,5).forEach(([m,l],k)=>{const y=21+k*37;g.font=`700 29px ${F}`;g.textAlign='right';g.fillText(l.n,42,y);g.textAlign='left';let z=26;do g.font=`500 ${z}px ${F}`;while(g.measureText(l.to).width>222&&--z>14);g.fillText(l.to,56,y);
  if(m<1){g.fillRect(303,y-9,29,15);g.fillRect(315,y-13,5,4);g.fillStyle='#090a0a';for(let q=0;q<3;q++)g.fillRect(306+q*8.5,y-6,6,6);g.fillStyle='#ff9a1f';g.fillRect(307,y+7,5,3);g.fillRect(323,y+7,5,3)}else{g.textAlign='right';g.font=`700 28px ${F}`;g.fillText(floor(m)+"'",334,y)}});
 g.globalAlpha=.3;g.fillStyle='#000';for(let y=0;y<H;y+=3)g.fillRect(0,y,W,1);for(let x=0;x<W;x+=3)g.fillRect(x,0,1,H);g.restore();return true},
letter(){const{x:fx,z:fz}=this.ctx.focus,L=this.stops.map(s=>[hypot(s.signs[0][0]-fx,s.signs[0][2]-fz),s]).sort((a,b)=>a[0]-b[0]).slice(0,NX*NY).filter(a=>a[0]<190).map(a=>a[1]);
 const old=this.slots,ns=Array(NX*NY).fill(null),rest=[];for(const s of L){const k=old.findIndex(o=>o&&o.i===s.i);if(k>=0){s.key=old[k].key;ns[k]=s}else rest.push(s)}
 for(const s of rest){const k=ns.indexOf(null);ns[k]=s;s.key=null;this.paint(k,s)}if(rest.length)this.tex.needsUpdate=true;this.slots=ns;
 const mk=(mesh,fn)=>{const P=[],N=[],U=[];const q=(k,o,x0,x1,y0,y1,zz,u0,v0,u1,v1)=>{const X=k%NX*SW,Y=floor(k/NX)*SH,c=Math.cos(o[3]),s=Math.sin(o[3]),f=x1>x0?1:-1,p=(x,y)=>[o[0]+x*c+zz*s,o[1]+y,o[2]-x*s+zz*c],a=[p(x0,y0),p(x1,y0),p(x1,y1),p(x0,y1)],t=[[u0,v1],[u1,v1],[u1,v0],[u0,v0]].map(([u,v])=>[(X+u)/TW,1-(Y+v)/TH]);for(const e of[0,1,2,0,2,3]){P.push(...a[e]);N.push(s*f,0,c*f);U.push(...t[e])}};
  this.slots.forEach((s,k)=>{if(s)fn(s,k,q)});const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(N),3));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(U),2));mesh.geometry.dispose();mesh.geometry=g;mesh.visible=P.length>0};
 mk(this.sign,(s,k,q)=>{for(const o of s.signs){const I=1.5;q(k,o,.07,1.09,2.43,2.925,.03,I,I,SW-I,150-I);q(k,o,1.09,.07,2.43,2.925,-.03,I,I,SW-I,150-I);q(k,o,.08,.72,1.05,1.85,.042,I,150+I,170-I,SH-I);q(k,o,.72,.08,1.05,1.85,-.042,I,150+I,170-I,SH-I)}
  for(const o of s.lab)q(k,[o[0],o[1],o[2],o[3]],-1.2,1.2,-.19,.186,o[4],2,2,SW-2,78)});
 mk(this.led,(s,k,q)=>{for(const o of s.boards){q(k,o,.14,1.7,2.68,3.545,.105,171,151,SW-1,SH-1);q(k,o,1.7,.14,2.68,3.545,-.105,171,151,SW-1,SH-1)}})},
/** takes the platforms off the ground while it is measured, and returns them */
bare(){const L=[];for(const{t}of this.tiles.values()){const D=t.decks||(t.decks=[]);for(let i=D.length;i--;)if(D[i].stop)L.push([t,...D.splice(i,1)])}return L},
update(dt){const{x,z}=this.ctx.focus;this.t+=dt;const d=hypot(x-this.lx,z-this.lz);
 if((this.dirty&&this.t>1)||d>110){this.dirty=false;this.t=0;this.lx=x;this.lz=z;this.job=this.rebuild()}
 if(this.job){const t0=performance.now(),old=this.bare();let q;do q=this.job.next();while(!q.done&&performance.now()-t0<4);if(q.done){this.job=null;this.sx=null}else for(const[t,d]of old)t.decks.push(d)}
 if(this.sx==null||hypot(x-this.sx,z-this.sz)>14){this.sx=x;this.sz=z;this.letter()}
 this.c=(this.c||0)+dt;if(this.c>2){this.c=0;let ch=false;this.slots.forEach((s,k)=>{if(s&&s.boards.length&&this.board(k,s))ch=true});if(ch)this.tex.needsUpdate=true}}};
