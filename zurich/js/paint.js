// Paints the ground of one 250 m tile: a colour picture and a mask (red water, green grass, blue stone paving). Owner: cobbles.
const T=250,K=1000;
// ---- painted ground -------------------------------------------------------------------------------------------------
const AC={1:'#2f5560',2:'#4a5136',3:'#5d6640',4:'#6d8045',5:'#8a8a55',6:'#74784a',7:'#4f8a4a',8:'#a5523c',9:'#b59a6e',10:'#a9a49a',11:'#6b6b6b',12:'#66774a',13:'#6e5a45',14:'#d8c69c',15:'#7b7068',16:'#94866f',17:'#98958c',18:'#a5a29b',19:'#8c7760'};
// mask: R water, G grass, B stone paving
const AM={1:'#ff0000',2:'#00b000',3:'#00d000',4:'#00ff00',5:'#00e000',6:'#00c000',7:'#00a000',12:'#00ff00',10:'#0000ff',13:'#006000',18:'#000080',17:'#000030'};
const ORD=[17,16,15,5,4,12,2,3,6,11,10,7,8,9,13,14,1,19,18];
export function paint(h,ox,oz,size){const cv=new OffscreenCanvas(size,size),mk=new OffscreenCanvas(size>>1,size>>1),g=cv.getContext('2d',{alpha:false}),m=mk.getContext('2d',{alpha:false});
 const pad=0,k=size/T;g.setTransform(k,0,0,k,-ox*k,-oz*k);m.setTransform(k/2,0,0,k/2,-ox*k/2,-oz*k/2);g.fillStyle='#7f8260';g.fillRect(ox,oz,T,T);m.fillStyle='#008800';m.fillRect(ox,oz,T,T);
 const both=(f,c,q)=>{g.fillStyle=g.strokeStyle=c;f(g);m.fillStyle=m.strokeStyle=q||'#000';f(m)};
 if(!h.ap){h.ap=h.a.map(([c,rs])=>{const p=new Path2D;let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const r of rs){for(let i=0;i<r.length;i+=2){const x=r[i]/10,z=r[i+1]/10;x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z);i?p.lineTo(x,z):p.moveTo(x,z)}p.closePath()}return{c,p,x0,x1,z0,z1}});
  h.rp=h.r.filter(r=>!(r[3]&1)).map(r=>{const p=new Path2D,q=r[4];let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(let i=0;i<q.length;i+=2){i?p.lineTo(q[i],q[i+1]):p.moveTo(q[i],q[i+1]);x0=Math.min(x0,q[i]);x1=Math.max(x1,q[i]);z0=Math.min(z0,q[i+1]);z1=Math.max(z1,q[i+1])}return{c:r[0],w:r[1],f:r[3],sf:r[6],n:r[2],p,q,x0:x0-9,x1:x1+9,z0:z0-9,z1:z1+9}})}
 const vis=a=>a.x1>ox&&a.x0<ox+T&&a.z1>oz&&a.z0<oz+T,A=h.ap.filter(vis),R=h.rp.filter(vis);
 // the ground around houses is paved in the dense town
 m.lineJoin=g.lineJoin='round';
 for(const b of h.b){if(b[4]<ox-30||b[4]>ox+T+30||b[5]<oz-30||b[5]>oz+T+30)continue;const cl=b[10];if(cl===4||cl===6)continue;both(c=>{c.beginPath();c.arc(b[4],b[5],cl===1?22:13,0,7);c.fill()},cl===1?'#97928a':'#8d8c84',cl===1?'#0000c0':'#000020')}
 for(const c of ORD)for(const a of A)if(a.c===c)both(q=>q.fill(a.p,'evenodd'),AC[c],AM[c]);
 const st=(r,w)=>c=>{c.lineWidth=w;c.stroke(r.p)};g.lineCap=m.lineCap='butt';const old=(x,z)=>{x+=h.cx*K;z+=h.cz*K;return((x-60)/430)**2+((z+150)/800)**2<1};
 for(const r of R)if(r.c<8&&r.c>1){both(st(r,r.w+4.6),'#9b9890','#000040')}
 g.lineCap=m.lineCap='round';
 for(const r of R)if(r.c===11||r.c===12||r.c===14){const un=r.sf==='gra'||r.sf==='unp'||r.sf==='dir'||r.c!==11&&!r.sf;both(st(r,r.w),r.f&4?'#9b9890':un?'#9a8c70':'#96938b',un?'#002000':'#000040')}
 for(const r of R)if(r.c===8||r.c===10)both(st(r,r.w),r.c===10?'#77746f':'#6f6e6b','#000');
 for(const r of R)if(r.c===9||r.c===7&&old(r.q[0],r.q[1]))both(st(r,r.w),'#8d877e','#0000ff');
 for(let c=7;c>=0;c--)for(const r of R)if(r.c===c){const o=c>=6&&r.sf==='pav'&&0;both(st(r,r.w),c<5?'#56575a':'#5e5e5f','#000')}
 g.lineCap='butt';
 for(const r of R)if(r.c>=2&&r.c<=4&&r.w>6.5){g.setLineDash([1.5,1.1]);g.strokeStyle='#d9b23c';g.lineWidth=r.w-2.9;g.stroke(r.p);g.setLineDash([]);g.strokeStyle='#56575a';g.lineWidth=r.w-3.15;g.stroke(r.p)}
 for(const r of R)if(r.c<=4&&!(r.f&2)&&r.w>6){g.setLineDash([3,4]);g.strokeStyle='#dcdad2';g.lineWidth=.14;g.stroke(r.p)}
 g.setLineDash([]);
 for(const r of R)if(r.c===13){both(st(r,r.w),'#a8a399','#000060');g.setLineDash([.06,.3]);g.strokeStyle='#5e5a54';g.lineWidth=r.w;g.stroke(r.p);g.setLineDash([])}
 for(const r of R)if(r.c===16)both(st(r,3.6),'#6f655d','#000020');
 for(const r of R)if(r.c===16){g.setLineDash([.24,.36]);g.strokeStyle='#8f887d';g.lineWidth=2.4;g.stroke(r.p);g.setLineDash([])}
 for(const r of R)if(r.c>=15){const w=r.c===15?1:1.435;if(r.c===15){g.strokeStyle='#62615f';g.lineWidth=2.5;g.stroke(r.p);g.strokeStyle='#3b3a39';g.lineWidth=w+.32;g.stroke(r.p);g.strokeStyle='#62615f';g.lineWidth=w-.2;g.stroke(r.p)}
  g.strokeStyle='#b9bcbf';g.lineWidth=w+.14;g.stroke(r.p);g.strokeStyle=r.c===15?'#62615f':'#7a7067';g.lineWidth=w;g.stroke(r.p)}
 for(const r of R)if(r.f&8){g.setLineDash([.5,.5]);g.strokeStyle='#e8bb2e';g.lineWidth=3.6;g.stroke(r.p);g.setLineDash([])}
 return[cv.transferToImageBitmap(),mk.transferToImageBitmap()]}
