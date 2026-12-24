// Paints the ground of one 250 m tile: a colour picture and a half-size mask that tells the shader what lies where. Owner: cobbles.
// mask G = grass. B = kind of paving, see CODE (paving.glsl has the same steps; neighbours in the list blend well).
// mask R = 1 water; below .4 it is the nearness to a tram track's middle: .4*(1-d/1.25 m), from which the shader draws crisp rails.
const T=250,K=1000;
const CODE={none:0,gravel:0x4c,pave:0x6b,road:0x8a,rows:0xa8,fan:0xc7,slab:0xe3,quartz:0xff};
const M=(k,gr=0)=>`rgb(0,${gr},${CODE[k]})`;
const ROAD='#626366',PAVE='#86847f',WHITE='#e4e2da',YEL='#e5b020',BLUE='#3f74b5',FAN='#8b867d',SLAB='#a19d94',GRAV='#a39678';
const AC={1:'#2f5560',2:'#4a5136',3:'#5d6640',4:'#6d8045',5:'#8a8a55',6:'#74784a',7:'#4f8a4a',8:'#a5523c',9:'#b59a6e',10:SLAB,11:'#6c6c6d',12:'#66774a',13:'#6e5a45',14:'#d8c69c',15:'#7b7068',16:'#94866f',17:'#8b8983',18:'#a5a29b',19:'#8c7760'};
const AM={1:'#ff0000',2:'#00b000',3:'#00d000',4:'#00ff00',5:'#00e000',6:'#00c000',7:'#00a000',8:'#000000',9:M('gravel'),10:M('slab'),11:M('road'),12:'#00ff00',13:'#006000',14:M('gravel'),15:M('gravel'),16:M('gravel'),17:M('pave'),18:M('slab'),19:'#000000'};
const ORD=[17,16,15,5,4,12,2,3,6,11,10,7,8,9,13,14,1,19,18];
// the old town: right bank inside Limmatquai and the Graben streets, left bank between Bahnhofstrasse and the river (world metres)
const OLD=[[[462,-440],[452,-330],[408,-57],[404,15],[418,209],[450,331],[474,436],[566,574],[640,566],[712,233],[744,29],[616,-178],[518,-396]],[[75,-80],[170,-145],[322,-140],[322,110],[305,210],[322,440],[150,390],[95,168]]];
// squares that stand on piers above the river (world metres): paved after the water. Owner: rathaus.
const PLAZA=[[[323,122.2],[373.2,119.4],[373.2,134.3],[390.3,134.3],[390.3,152.6],[374.8,155.4],[376.5,161],[365.2,161.9],[365.8,169.3],[343.1,170.7],[343.7,178],[327.4,178],[324.3,144.2]]];
// the whole Rathausbrücke with the house on it: neither water nor separate decks belong inside
const SQUARE=[[323,123.8],[376.5,120.4],[376.5,159.6],[363.7,160.5],[364.2,167.8],[341.6,169.2],[342.1,178],[326,178]];
export const onSquare=(x,z)=>x>320&&x<378&&z>118&&z<179&&inP(SQUARE,x,z);
// its rim out to the railing, and the even rise of the paving towards the town hall
const RIM=[[326,121],[371,118.2],[371,158.3],[366.3,158.7],[366.8,170.3],[344.2,171.8],[344.5,177],[340,177],[340,166],[330,140],[326,140]];
export const onBridge=(x,z)=>x>326&&x<371&&z>118&&z<177&&inP(RIM,x,z);
export const bridgeLevel=x=>2.5+(Math.max(326,x)-326)*.0096;
// surveyed as parking, but closed to cars today: no blue bays there (x,z,r)
const NOBAY=[[380.6,142.5,8]];
const inP=(p,x,z)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>z)!==(p[j][1]>z)&&x<(p[j][0]-p[i][0])*(z-p[i][1])/(p[j][1]-p[i][1])+p[i][0])c=!c;return c};
const old=(h,x,z)=>{x+=h.cx*K;z+=h.cz*K;return x>70&&x<750&&z>-445&&z<580&&(inP(OLD[0],x,z)||inP(OLD[1],x,z))};
const rng=s=>()=>{s=Math.imul(s^s>>>15,0x2c1b3c6d)+0x9e3779b9|0;let t=Math.imul(s^s>>>13,0x297a2d39);return((t^t>>>16)>>>0)/4294967296};
const pathOf=(q,p=new Path2D)=>{for(let i=0;i<q.length;i+=2)i?p.lineTo(q[i],q[i+1]):p.moveTo(q[i],q[i+1]);return p};
const box=(o,q)=>{o.x0=o.z0=1e9;o.x1=o.z1=-1e9;for(let i=0;i<q.length;i+=2){o.x0=Math.min(o.x0,q[i]);o.x1=Math.max(o.x1,q[i]);o.z0=Math.min(o.z0,q[i+1]);o.z1=Math.max(o.z1,q[i+1])}return o};
const grow=(o,m)=>{o.x0-=m;o.x1+=m;o.z0-=m;o.z1+=m;return o};
// a line moved sideways: d > 0 is to the right when following it
const shift=(q,d)=>{const n=q.length/2,o=[];for(let i=0;i<n;i++){const a=Math.max(0,i-1),b=Math.min(n-1,i+1),dx=q[b*2]-q[a*2],dz=q[b*2+1]-q[a*2+1],l=Math.hypot(dx,dz)||1;o.push(q[i*2]-dz/l*d,q[i*2+1]+dx/l*d)}return o};
// points every `st` metres: [x,z,dx,dz]
const walk=(q,st)=>{const o=[];let left=0;for(let i=0;i+3<q.length;i+=2){const dx=q[i+2]-q[i],dz=q[i+3]-q[i+1],l=Math.hypot(dx,dz);if(l<1e-3)continue;let d=left;for(;d<=l;d+=st)o.push([q[i]+dx*d/l,q[i+1]+dz*d/l,dx/l,dz/l]);left=d-l}return o};
function hull(P){P.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const f=A=>{const s=[];for(const p of A){while(s.length>1){const a=s[s.length-2],b=s[s.length-1];if((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])<=0)s.pop();else break}s.push(p)}s.pop();return s};return[...f(P),...f(P.slice().reverse())]}
// --- once per 1 km block -------------------------------------------------------------------------------------------
function houses(h){const v=h.bv,ix=h.bi;if(!v)return[];const L=[];
 for(const b of h.b){const cl=b[10];if(cl===8)continue;const P=[],e=(b[1]+b[2]+b[3])*3;let n=b[1]*3,seen=new Set;for(;n<e;n++){const a=ix[n];if(seen.has(a))continue;seen.add(a);const o=(b[0]+a)*3;P.push([v[o]/50-100,v[o+2]/50-100])}
  if(P.length<3)continue;const H=hull(P),q=H.flat();let s=0;for(let i=0;i<H.length;i++){const j=(i+1)%H.length;s+=H[i][0]*H[j][1]-H[j][0]*H[i][1]}const p=pathOf(q);p.closePath();L.push(grow(box({p,cl,x:b[4],z:b[5],area:Math.abs(s)/2},q),9))}
 for(const a of L){let s=0;for(const b of L)if(b.cl!==6&&Math.abs(a.x-b.x)<55&&Math.abs(a.z-b.z)<55&&(a.x-b.x)**2+(a.z-b.z)**2<3025)s+=b.area;const edge=Math.max(.45,Math.min(1,(Math.min(a.x,K-a.x)+55)/110)*Math.min(1,(Math.min(a.z,K-a.z)+55)/110));a.dense=s/9503/edge;a.old=old(h,a.x,a.z)}
 return L}
function marks(h){const Rd=h.rp.filter(r=>r.c<=7),grid=new Map(),C=8;
 for(const r of Rd)for(let i=0;i+3<r.q.length;i+=2){const q=r.q,s=[q[i],q[i+1],q[i+2],q[i+3],r],m=r.w/2+4;for(let a=Math.floor((Math.min(s[0],s[2])-m)/C);a<=Math.floor((Math.max(s[0],s[2])+m)/C);a++)for(let b=Math.floor((Math.min(s[1],s[3])-m)/C);b<=Math.floor((Math.max(s[1],s[3])+m)/C);b++){const k=a*4096+b;let l=grid.get(k);l||grid.set(k,l=[]);l.push(s)}}
 // smallest distance to the edge of a carriageway (negative = on it)
 const edge=(x,z,skip)=>{let bd=9,br=null,bs=null;const l=grid.get(Math.floor(x/C)*4096+Math.floor(z/C));if(l)for(const s of l){if(skip&&skip(s[4]))continue;const dx=s[2]-s[0],dz=s[3]-s[1],L=dx*dx+dz*dz||1,t=Math.max(0,Math.min(1,((x-s[0])*dx+(z-s[1])*dz)/L)),d=Math.hypot(s[0]+dx*t-x,s[1]+dz*t-z)-s[4].w/2;if(d<bd){bd=d;br=s[4];bs=s}}return[bd,br,bs]};
 const pts=k=>{const o=[];for(let i=0;i<h.p.length;i+=5)if(k.includes(h.p[i]))o.push([h.p[i+1]/10,h.p[i+2]/10,h.p[i]]);return o};
 const near=(L,x,z,d)=>L.find(p=>(p[0]-x)**2+(p[1]-z)**2<d*d);
 const out=[],add=(col,w,q,dash,o={})=>{if(q.length>3)out.push(grow(box({col,w,p:pathOf(q),dash,...o},q),w+1))};
 const tram=h.rp.filter(r=>r.c===15),tg=new Set;for(const t of tram)for(const p of walk(t.q,2))tg.add(Math.floor(p[0]/3)*4096+Math.floor(p[1]/3));const onTram=(x,z)=>tg.has(Math.floor(x/3)*4096+Math.floor(z/3));
 // zebra crossings, cut to the carriageway
 const Z=[],cuts=[];for(const r of h.rp)if(r.f&8){let run=[];const end=()=>{const n=run.length;if(n>7){const a=run[0],b=run[n-1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L>2&&L<26)Z.push([a,b,L])}run=[]};for(const p of walk(r.q,.25))edge(p[0],p[1])[0]<-.2?run.push(p):end();end()}
 for(const[x,z]of pts([10])){if(Z.some(([a,b])=>Math.hypot((a[0]+b[0])/2-x,(a[1]+b[1])/2-z)<9))continue;const[d,r,s]=edge(x,z);if(!r||d>-.5||r.c===7)continue;const l=Math.hypot(s[2]-s[0],s[3]-s[1])||1,nx=-(s[3]-s[1])/l,nz=(s[2]-s[0])/l,e=r.w/2-.25,t=(x-s[0])*nx+(z-s[1])*nz;Z.push([[x-nx*(t+e),z-nz*(t+e)],[x+nx*(e-t),z+nz*(e-t)],2*e])}
 for(const[a,b,L]of Z){const n=Math.max(2,Math.round(L-.5)),st=L/(n-.5);add(YEL,3.8,[a[0],a[1],b[0],b[1]],[st*.5,st*.5]);cuts.push([(a[0]+b[0])/2,(a[1]+b[1])/2])}
 // centre lines, cycle lanes and stop lines between the junctions
 const sig=pts([9]),stop=pts([19]),give=pts([20]);
 for(const r of Rd){if(r.c>5||r.c<1||r.w<4.4)continue;const q=r.q,n=q.length,two=!(r.f&2);
  const cont=s=>{if(s===r)return true;const u=s.q,m=u.length;for(const[ex,ez,dx,dz]of[[q[0],q[1],q[0]-q[2],q[1]-q[3]],[q[n-2],q[n-1],q[n-2]-q[n-4],q[n-1]-q[n-3]]])for(const[fx,fz,gx,gz]of[[u[0],u[1],u[2]-u[0],u[3]-u[1]],[u[m-2],u[m-1],u[m-4]-u[m-2],u[m-3]-u[m-1]]])if(Math.abs(ex-fx)+Math.abs(ez-fz)<.5&&(dx*gx+dz*gz)/(Math.hypot(dx,dz)*Math.hypot(gx,gz)||1)>.8)return true;return false},memo=new Map,sk=s=>{let v=memo.get(s);if(v===undefined)memo.set(s,v=cont(s));return v};
  let run=[];const runs=[],W=walk(q,1);for(const p of W){const free=edge(p[0],p[1],sk)[0]>2.2&&!cuts.some(c=>(c[0]-p[0])**2+(c[1]-p[1])**2<16);if(free)run.push(p);else{if(run.length>7)runs.push(run);run=[]}}if(run.length>7)runs.push(run);
  for(const R of runs){const f=R.flatMap(p=>[p[0],p[1]]),tr=R.filter(p=>onTram(p[0],p[1])||onTram(p[0]-p[3]*3,p[1]+p[2]*3)||onTram(p[0]+p[3]*3,p[1]-p[2]*3)).length>R.length*.15;
   if(two&&r.w>5.8&&!tr)add(WHITE,.2,f,[3,3]);
   const lane=r.w>=7&&r.c<5&&(!tr||r.w>=10)||!two&&r.w>=6.5&&r.c<4&&!tr;
   if(lane)for(const s of two?[1,-1]:[1]){const off=r.w/2-1.5,e=shift(f,s*off);add(YEL,.2,e,[1.5,1.5]);for(let i=3;i<R.length-3;i+=70)out.push({bike:1,x:R[i][0]-R[i][3]*s*(off+.72),z:R[i][1]+R[i][2]*s*(off+.72),a:Math.atan2(R[i][2]*s,-R[i][3]*s),x0:R[i][0]-9,x1:R[i][0]+9,z0:R[i][1]-9,z1:R[i][1]+9})}
   for(const[p,s]of[[R[R.length-1],1],[R[0],-1]]){if(s<0&&!two)continue;const lights=near(sig,p[0],p[1],15),st=near(stop,p[0],p[1],14),gv=near(give,p[0],p[1],14);if(!lights&&!st&&!gv)continue;const nx=-p[3]*s,nz=p[2]*s,a=two?.2:-r.w/2+.3,b=r.w/2-.3,l=[p[0]+nx*a,p[1]+nz*a,p[0]+nx*b,p[1]+nz*b];
    if(lights||st)add(WHITE,.5,l,null);else{const P=new Path2D;for(let t=a;t+.5<=b;t+=.75){const x=p[0]+nx*t,z=p[1]+nz*t;P.moveTo(x,z);P.lineTo(x+nx*.5,z+nz*.5);P.lineTo(x+nx*.25-p[2]*s*.7,z+nz*.25-p[3]*s*.7);P.closePath()}out.push(grow(box({fill:P,col:WHITE},l),2))}}}}
 // bus stops: the yellow zigzag at the kerb with BUS written in it
 for(const[x,z]of pts([11])){const[d,r,s]=edge(x,z);if(!r||r.c>6||d>5||onTram(x,z))continue;const l=Math.hypot(s[2]-s[0],s[3]-s[1])||1;let dx=(s[2]-s[0])/l,dz=(s[3]-s[1])/l;const t=(x-s[0])*dx+(z-s[1])*dz,side=(x-s[0])*-dz+(z-s[1])*dx;if(side<0){if(!(r.f&2)){dx=-dx;dz=-dz}}const nx=side<0&&r.f&2?dz:-dz,nz=side<0&&r.f&2?-dx:dx,cx=s[0]+(s[2]-s[0])/l*t+nx*(r.w/2-1.45),cz=s[1]+(s[3]-s[1])/l*t+nz*(r.w/2-1.45);out.push({bus:1,x:cx,z:cz,a:Math.atan2(dx,-dz),x0:cx-12,x1:cx+12,z0:cz-12,z1:cz+12})}
 // parking bays from the surveyed outlines
 for(const a of h.a){if(a[0]!==11)continue;const r=a[1][0].map(v=>v/10),n=r.length;let bl=0,ux=1,uz=0;for(let i=0;i<n;i+=2){const j=(i+2)%n,dx=r[j]-r[i],dz=r[j+1]-r[i+1],l=Math.hypot(dx,dz);if(l>bl){bl=l;ux=dx/l;uz=dz/l}}let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9;for(let i=0;i<n;i+=2){const u=r[i]*ux+r[i+1]*uz,v=-r[i]*uz+r[i+1]*ux;a0=Math.min(a0,u);a1=Math.max(a1,u);b0=Math.min(b0,v);b1=Math.max(b1,v)}
  const L=a1-a0,w=b1-b0;if(NOBAY.some(q=>Math.hypot(r[0]+h.cx*K-q[0],r[1]+h.cz*K-q[1])<q[2]))continue;if(w<1.5||w>7||L<3)continue;const m=Math.max(1,Math.round(L/(w<3.3?5.6:2.5))),pt=(u,v)=>[u*ux-v*uz,u*uz+v*ux],p=new Path2D,ln=(...e)=>{p.moveTo(e[0],e[1]);p.lineTo(e[2],e[3])};b0+=.12;b1-=.12;ln(...pt(a0,b0),...pt(a1,b0));ln(...pt(a0,b1),...pt(a1,b1));for(let i=0;i<=m;i++)ln(...pt(a0+L*i/m,b0),...pt(a0+L*i/m,b1));out.push(grow(box({col:BLUE,w:.2,p},r),1))}
 // the row of setts along the kerb, on the street's side
 const gut=[];for(const k of h.k){const q=k.map(v=>v/10);if(q.length<4)continue;const a=shift(q,.4),i=(q.length>>2)<<1,x=a[i],z=a[i+1],s=edge(x,z)[0]<edge(2*q[i]-x,2*q[i+1]-z)[0]?1:-1,g=shift(q,.25*s),G=new Path2D;for(const p of walk(shift(q,.42*s),1).filter((_,i)=>i%31===14)){const c=[p[0]-p[2]*.22,p[1]-p[3]*.22];G.moveTo(...c);G.lineTo(p[0]+p[2]*.22,p[1]+p[3]*.22)}gut.push(grow(box({p:pathOf(g),G},q),2))}
 return{out,gut,Rd}}
function prep(h){
 h.ap=h.a.filter(a=>!basin(h,a)).map(([c,rs])=>{const p=new Path2D,o={c,p};box(o,rs[0].map(v=>v/10));for(const r of rs){for(let i=0;i<r.length;i+=2)i?p.lineTo(r[i]/10,r[i+1]/10):p.moveTo(r[0]/10,r[1]/10);p.closePath()}
  const mx=(o.x0+o.x1)/2,mz=(o.z0+o.z1)/2,X=mx+h.cx*K,Z=mz+h.cz*K;if(c===10){if(X>585&&X<715&&Z>745&&Z<920)o.quartz=1;else if(old(h,mx,mz))o.old=1}return o});
 h.rp=h.r.filter(r=>!(r[3]&1)).map(r=>{const q=r[4],m=(q.length>>2)<<1;return grow(box({c:r[0],w:r[1],f:r[3],sf:r[6],n:r[2],p:pathOf(q),q,old:old(h,q[m],q[m+1])},q),9)})}
const BIKE=c=>{c.lineWidth=.17;c.beginPath();c.arc(-.43,.38,.3,0,7);c.moveTo(.73,.38);c.arc(.43,.38,.3,0,7);c.moveTo(-.43,.38);c.lineTo(-.18,-.2);c.lineTo(.27,-.2);c.lineTo(0,.38);c.lineTo(-.43,.38);c.moveTo(0,.38);c.lineTo(-.24,-.38);c.moveTo(.43,.38);c.lineTo(.2,-.48);c.lineTo(.42,-.48);c.stroke()};
// --- one tile ------------------------------------------------------------------------------------------------------
// small fountain basins (under 60 m2, in the old town or with a mapped fountain in them) are not painted as water: models/fountains.js builds them. Garden pools stay.
function basin(h,[c,rs]){if(c!==1)return false;const r=rs[0],n=r.length;let s=0,x=0,z=0;for(let i=0;i<n;i+=2){const j=(i+2)%n;s+=r[i]*r[j+1]-r[j]*r[i+1];x+=r[i]/n*2;z+=r[i+1]/n*2}if(Math.abs(s)/200>=60)return false;if(old(h,x/10,z/10))return true;for(let i=0;i<h.p.length;i+=5)if((h.p[i]===5||h.p[i]===6)&&Math.hypot(h.p[i+1]-x,h.p[i+2]-z)<40)return true;return false}
export function paint(h,ox,oz,size){const cv=new OffscreenCanvas(size,size),mk=new OffscreenCanvas(Math.max(1,size>>1),Math.max(1,size>>1)),g=cv.getContext('2d',{alpha:false}),m=mk.getContext('2d',{alpha:false});
 if(!h.ap)prep(h);if(size>=256&&!h.hs){h.hs=houses(h);h.mk=marks(h)}
 const k=size/T,fine=size>=1024;g.setTransform(k,0,0,k,-ox*k,-oz*k);m.setTransform(k/2,0,0,k/2,-ox*k/2,-oz*k/2);g.fillStyle='#74804f';g.fillRect(ox,oz,T,T);m.fillStyle='#00c800';m.fillRect(ox,oz,T,T);if(size<256)return[cv.transferToImageBitmap(),mk.transferToImageBitmap()];
 const vis=a=>a.x1>ox&&a.x0<ox+T&&a.z1>oz&&a.z0<oz+T,A=h.ap.filter(vis),R=h.rp.filter(vis),H=h.hs.filter(vis);
 const both=(f,c,q)=>{g.fillStyle=g.strokeStyle=c;f(g);m.fillStyle=m.strokeStyle=q;f(m)},st=(r,w)=>c=>{c.lineWidth=w;c.stroke(r.p)};
 m.lineJoin=g.lineJoin='round';
 // around the houses: courtyards in the dense town, a narrow edge of gravel in the suburbs
 for(const pass of[0,1,2])for(const b of H){const d=b.dense>.3||b.old?2:b.dense>.19&&b.cl!==4?1:0;if(d!==pass)continue;const w=d===2?16:d===1?6:1.3,c=b.old?[FAN,M('fan')]:d?(b.dense>.42||b.x*7+b.z*3&3?['#8b8983',M('pave')]:[GRAV,M('gravel')]):['#96907f',M('gravel')];both(q=>{q.fill(b.p);q.lineWidth=w;q.stroke(b.p)},...c)}
 for(const c of ORD)for(const a of A)if(a.c===c)both(q=>q.fill(a.p,'evenodd'),a.quartz?'#6f7370':a.old?FAN:AC[c],a.quartz?M('quartz'):a.old?M('fan'):AM[c]);
 g.lineCap=m.lineCap='butt';
 const bhf=r=>r.n==='Bahnhofstrasse'&&!h.cx&&r.q[0]<260||r.n==='Bahnhofstrasse'&&h.cx===-1&&h.cz<1&&h.cz>-2;
 for(const r of R)if(r.c<8&&r.c>1)both(st(r,r.w+4.6),r.old?FAN:PAVE,M(r.old?'fan':'pave'));
 for(const r of R)if(r.c<9&&bhf(r))both(st(r,r.w+13),SLAB,M('slab'));
 g.lineCap=m.lineCap='round';
 for(const r of R)if((r.c===11||r.c===12||r.c===14)&&!(r.f&8)){if(h.cx===0&&h.cz===0&&r.x0>585&&r.x1<705&&r.z0>748&&r.z1<890)continue;const un=r.sf==='gra'||r.sf==='unp'||r.sf==='dir'||r.c!==11&&!r.sf,side=r.f&4;if(side&&(r.old||h.cz>-2&&h.cx===0&&r.x0<230&&r.x1<260))continue;both(st(r,r.w),r.old?FAN:un?GRAV:PAVE,M(r.old?'fan':un?'gravel':'pave'))}
 for(const r of R)if(r.c===8||r.c===10)both(st(r,r.w),r.old?FAN:r.c===10?'#737375':'#6e6e70',M(r.old?'fan':'road'));
 for(const r of R)if(r.c===9||r.c===7&&r.old)both(st(r,r.w),r.old?FAN:SLAB,M(r.old?'fan':'slab'));
 for(let c=7;c>=0;c--)for(const r of R)if(r.c===c&&!(c===7&&r.old))both(st(r,r.w),c<6?ROAD:'#67686a',M('road'));
 g.lineCap=m.lineCap='butt';
 // repaired trenches and patches, the seam between two lanes, oil and tyre wear
 if(fine)for(const r of R)if(r.c<9&&!r.old){const W=walk(r.q,1),q=rng(Math.round(r.q[0]*10)*31+Math.round(r.q[1]*10));
  g.globalAlpha=.16;g.strokeStyle='#2c2c2f';if(r.c<8)for(const s of[-1,1]){g.lineWidth=.55;g.stroke(pathOf(shift(r.q,s*r.w*.25+.75*s)));g.stroke(pathOf(shift(r.q,s*r.w*.25-.75*s)))}
  for(let i=4+q()*20|0;i<W.length;i+=9+q()*34|0){const p=W[i],l=1+q()*q()*9,w=.7+q()*1.3,o=(q()-.5)*(r.w-w);g.globalAlpha=.25+q()*.4;g.fillStyle=q()<.7?'#454649':'#7b7b7c';g.save();g.translate(p[0]-p[3]*o,p[1]+p[2]*o);g.rotate(Math.atan2(p[3],p[2]));g.fillRect(-l/2,-w/2,l,w);g.globalAlpha=.7;g.strokeStyle='#38383a';g.lineWidth=.07;g.strokeRect(-l/2,-w/2,l,w);g.restore()}g.globalAlpha=1}
 for(const P of PLAZA)if(P.some(p=>Math.abs(p[0]-h.cx*K-ox-T/2)<T&&Math.abs(p[1]-h.cz*K-oz-T/2)<T)){const q=pathOf(P.flatMap(p=>[p[0]-h.cx*K,p[1]-h.cz*K]));q.closePath();both(c=>c.fill(q),SLAB,M('slab'))}
 const vg=fine?h.mk.gut.filter(vis):[];
 for(const e of vg)both(st(e,.34),'#8b8983',M('rows'));for(const e of vg){g.strokeStyle='#3c3c3d';g.lineWidth=.36;g.stroke(e.G)}
 // steps
 for(const r of R)if(r.c===13){both(st(r,r.w),'#a19c92',M('pave'));g.setLineDash([.09,.27]);g.strokeStyle='#4f4b46';g.lineWidth=r.w;g.stroke(r.p);g.setLineDash([])}
 // railway: ballast and sleepers; trams: a bed of concrete, its rails come from the mask
 for(const r of R)if(r.c>15)both(st(r,3.6),'#6f655d',M('gravel'));
 for(const r of R)if(r.c>15){g.setLineDash([.26,.34]);g.strokeStyle='#8f887d';g.lineWidth=2.5;g.stroke(r.p);g.setLineDash([]);g.strokeStyle='#c0c2c4';g.lineWidth=1.58;g.stroke(r.p);g.strokeStyle='#6a6058';g.lineWidth=1.36;g.stroke(r.p)}
 const V=R.filter(r=>r.c===15);for(const r of V)both(st(r,2.4),'#767571',M('road'));
 if(fine)for(const r of V){g.setLineDash([.1,5.9]);g.strokeStyle='#4c4b49';g.lineWidth=2.4;g.stroke(r.p);g.setLineDash([])}
 // markings
 for(const o of h.mk.out){if(!vis(o))continue;if(o.p){if(o.w<.3&&!fine)continue;g.strokeStyle=o.col;g.lineWidth=o.w;if(o.dash)g.setLineDash(o.dash);g.stroke(o.p);g.setLineDash([])}
  else if(o.fill){g.fillStyle=o.col;g.fill(o.fill)}
  else if(fine){g.save();g.translate(o.x,o.z);g.rotate(o.a);g.strokeStyle=g.fillStyle=YEL;if(o.bike){g.scale(1,1.35);BIKE(g)}else{g.lineWidth=.2;g.beginPath();g.moveTo(1.15,-9);for(let i=0;i<=6;i++)if(i<2||i>4)g.lineTo(i&1?-1.15:1.15,-9+i*3);else g.moveTo(1.15,-9+i*3);g.stroke();g.scale(.02,.045);g.font='bold 70px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('BUS',0,0)}g.restore()}}
 // earth around street trees
 if(fine){g.fillStyle='#75654f';m.fillStyle=M('gravel');for(let i=0;i<h.p.length;i+=5)if(h.p[i]===0){const x=h.p[i+1]/10,z=h.p[i+2]/10;if(x<ox-1||x>ox+T+1||z<oz-1||z>oz+T+1)continue;for(const c of[g,m]){c.beginPath();c.arc(x,z,.85,0,7);c.fill()}}
  // nearness to the tram tracks
  m.lineCap='round';m.globalCompositeOperation='lighten';for(let i=1;i<=10;i++){m.strokeStyle=`rgb(${Math.round(10.2*(i-.5))},0,0)`;m.lineWidth=2.5*(1-(i-1)/10);for(const r of V)m.stroke(r.p)}m.globalCompositeOperation='source-over'}
 else{g.strokeStyle='#a7a8a8';g.lineWidth=.12;for(const r of V)for(const s of[-.5,.5])g.stroke(pathOf(shift(r.q,s)))}
 return[cv.transferToImageBitmap(),mk.transferToImageBitmap()]}
