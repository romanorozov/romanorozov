// The round map: a crisp patch of streets, houses and water around you, redrawn only when you have moved on, then turned under the arrow every frame.
const SIZE=1024,SPAN=720,K=SIZE/SPAN; // pixels and metres of the patch
export class RoundMap{
 constructor(ctx,cv){this.ctx=ctx;this.cv=cv;this.g=cv.getContext('2d');this.patch=document.createElement('canvas');this.patch.width=this.patch.height=SIZE;this.px=1e9;this.pz=1e9;this.grid=null;this.dirty=true;this.t=0;this.px0=0;
  ctx.world.onTile?.((e,t)=>{const T=250;if(!t||(Math.abs((t.i+.5)*T-this.px)<SPAN/2+T/2&&Math.abs((t.j+.5)*T-this.pz)<SPAN/2+T/2))this.dirty=true});}
 index(){const c=this.ctx.world.city,G=this.grid=new Map();c.edges.forEach((e,i)=>{const a=c.nodes[e[0]],b=c.nodes[e[1]],m=e[6]||[];let x0=Math.min(a[0],b[0]),x1=Math.max(a[0],b[0]),z0=Math.min(a[1],b[1]),z1=Math.max(a[1],b[1]);for(let n=0;n<m.length;n+=2){x0=Math.min(x0,m[n]);x1=Math.max(x1,m[n]);z0=Math.min(z0,m[n+1]);z1=Math.max(z1,m[n+1])}
   for(let u=Math.floor(x0/500);u<=Math.floor(x1/500);u++)for(let v=Math.floor(z0/500);v<=Math.floor(z1/500);v++){const k=u+'_'+v;let L=G.get(k);L||G.set(k,L=[]);L.push(i)}});
  const box=L=>(L||[]).map(p=>{let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;const r=p[0]||[];for(let i=0;i<r.length;i+=2){const x=r[i]/10,z=r[i+1]/10;x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)}return{p,x0,x1,z0,z1}});
  this.areas=[[box(c.woods),'#b9cfa6'],[box(c.parks),'#cfe0b8'],[box(c.water),'#8fc3dd']]}
 draw(x,z){const w=this.ctx.world,c=w.city,g=this.patch.getContext('2d'),R=SPAN/2;if(!this.grid)this.index();this.px=x;this.pz=z;this.dirty=false;
  g.setTransform(1,0,0,1,0,0);g.fillStyle='#ece9e1';g.fillRect(0,0,SIZE,SIZE);
  const k=w.mapCanvas.width/11000; // ground tone of the engine's own town map, very light, so built-up land and slopes keep their tint
  g.globalAlpha=.1;g.drawImage(w.mapCanvas,(x-R-c.x0)*k,(z-R-c.z0)*k,SPAN*k,SPAN*k,0,0,SIZE,SIZE);g.globalAlpha=1;
  g.setTransform(K,0,0,K,(R-x)*K,(R-z)*K);
  for(const[L,col]of this.areas){g.fillStyle=col;for(const a of L){if(a.x1<x-R||a.x0>x+R||a.z1<z-R||a.z0>z+R)continue;g.beginPath();for(const r of a.p){for(let i=0;i<r.length;i+=2)g[i?'lineTo':'moveTo'](r[i]/10,r[i+1]/10);g.closePath()}g.fill('evenodd')}}
  const E=new Set();for(let u=Math.floor((x-R)/500);u<=Math.floor((x+R)/500);u++)for(let v=Math.floor((z-R)/500);v<=Math.floor((z+R)/500);v++)for(const i of this.grid.get(u+'_'+v)||[])E.add(i);
  const line=e=>{const a=c.nodes[e[0]],b=c.nodes[e[1]],m=e[6]||[];g.beginPath();g.moveTo(a[0],a[1]);for(let i=0;i<m.length;i+=2)g.lineTo(m[i],m[i+1]);g.lineTo(b[0],b[1]);g.stroke()};
  g.lineCap=g.lineJoin='round';const S=[...E].map(i=>c.edges[i]);
  g.strokeStyle='#b7b2a6';for(const e of S){g.lineWidth=Math.max(5,e[3])+2.6;line(e)}
  // houses: walls come one after the other round each building
  g.fillStyle='#c6beb0';g.beginPath();for(const t of w.tiles.values()){const s=t.solid;if(!s||Math.abs((t.i+.5)*250-x)>R+130||Math.abs((t.j+.5)*250-z)>R+130)continue;let ex=1e9,ez=1e9;for(let n=0;n<s.length;n+=4){if(Math.abs(s[n]-ex)>.06||Math.abs(s[n+1]-ez)>.06)g.moveTo(s[n],s[n+1]);g.lineTo(s[n+2],s[n+3]);ex=s[n+2];ez=s[n+3]}}g.fill('evenodd');
  for(const main of[0,1]){g.strokeStyle=main?'#fbe08a':'#fff';for(const e of S)if((e[2]<=3)==!!main){g.lineWidth=Math.max(5,e[3]);line(e)}}
  g.lineCap='butt';for(const r of c.rails||[]){if(r[1]&2)continue;const p=r[2];if(!p||p.length<4)continue;let near=false;for(let i=0;i<p.length&&!near;i+=2)near=Math.abs(p[i]-x)<R+60&&Math.abs(p[i+1]-z)<R+60;if(!near)continue;g.strokeStyle=r[0]===15?'#6f8fbf':'#4b5258';g.lineWidth=r[0]===15?1.1:2.2;g.beginPath();for(let i=0;i<p.length;i+=2)g[i?'lineTo':'moveTo'](p[i],p[i+1]);g.stroke()}
 }
 update(dt,x,z,yaw,finds,isFound){this.t-=dt;if(this.t>0)return;this.t=1/40;this.wait=(this.wait||0)-1;
  if(Math.hypot(x-this.px,z-this.pz)>130||(this.dirty&&this.wait<0)){this.wait=60;this.draw(x,z)}
  const cv=this.cv,s=Math.round(cv.clientWidth*Math.min(2,devicePixelRatio||1));if(!s)return;if(cv.width!==s)cv.width=cv.height=s;
  const g=this.g,h=s/2,rm=165,q=h/rm; // 165 m from centre to rim
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,s,s);g.save();g.beginPath();g.arc(h,h,h-1,0,7);g.clip();g.translate(h,h);g.rotate(yaw);g.scale(q/K,q/K);g.drawImage(this.patch,(this.px-x)*K-SIZE/2,(this.pz-z)*K-SIZE/2);g.restore();
  const u=s/150,C=Math.cos(yaw),S=Math.sin(yaw);
  for(const f of finds||[]){let dx=f.x-x,dz=f.z-z;const d=Math.hypot(dx,dz);if(d>420)continue;const rim=(h-9*u)/q,m=d>rim?rim/d:1,got=isFound(f);if(m<1&&got)continue;dx*=m;dz*=m;const X=h+(dx*C-dz*S)*q,Y=h+(dx*S+dz*C)*q;g.beginPath();g.arc(X,Y,(m<1?3:4.6)*u,0,7);g.fillStyle=got?'#fff':'#ffc800';g.fill();g.lineWidth=1.5*u;g.strokeStyle='#14212b';g.stroke()}
  g.save();g.translate(h,h);g.beginPath();g.moveTo(0,-10*u);g.lineTo(7*u,8*u);g.lineTo(0,4.4*u);g.lineTo(-7*u,8*u);g.closePath();g.fillStyle='#17479e';g.strokeStyle='#fff';g.lineWidth=3.4*u;g.lineJoin='round';g.stroke();g.fill();g.restore();
  // north on the rim: canvas "up in the world" is (0,-1) turned by yaw
  const nx=h+S*(h-10*u),ny=h-C*(h-10*u);g.beginPath();g.arc(nx,ny,8.5*u,0,7);g.fillStyle='#14212b';g.fill();g.fillStyle='#fff';g.font=`700 ${11*u}px "Helvetica Neue",Helvetica,Inter,Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText('N',nx,ny+.6*u)}
}
