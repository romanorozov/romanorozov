// Bahnhof Enge (Otto and Werner Pfister, 1925–27): the concave arcade of Ticino gneiss on Tessinerplatz.
// The official model keeps its walls and roofs; it leaves the arcade as a bare overhang 4.3 m deep, and this file builds the front under that eave.
const PI=Math.PI,G='#a9a79f',G2='#b8b6ad',G3='#8c8a83',DK='#2c3033',X0=-480,Z0=990,Y=3.35;
const EAVE=[[24.9,-31.7],[18.8,-29.2],[13.1,-25.2],[7.9,-20.2],[3.9,-13.9],[1,-7.6],[-.5,-1.1],[-.9,6],[.2,12.7],[2.7,19.9],[6.2,26.2],[10.9,31.5],[17.4,35.6]],N=13;
const pts=(()=>{const L=[0];for(let i=1;i<EAVE.length;i++)L.push(L[i-1]+Math.hypot(EAVE[i][0]-EAVE[i-1][0],EAVE[i][1]-EAVE[i-1][1]));return Array.from({length:N+1},(_,k)=>{const d=L.at(-1)*k/N;let i=1;while(i<L.length-1&&L[i]<d)i++;const t=(d-L[i-1])/(L[i]-L[i-1]);return[0,1].map(e=>EAVE[i-1][e]+(EAVE[i][e]-EAVE[i-1][e])*t-(e?0:.35))})})();
const bays=pts.slice(1).map((q,i)=>{const p=pts[i],dx=q[0]-p[0],dz=q[1]-p[1],w=Math.hypot(dx,dz);return{x:(p[0]+q[0])/2,z:(p[1]+q[1])/2,w,a:Math.atan2(dz,-dx)}});
bays.forEach(b=>{if(Math.sin(b.a)*(30-b.x)+Math.cos(b.a)*(2-b.z)<0)b.a+=PI});
export default{id:'enge-bahnhof',name:'Bahnhof Enge',x:X0,z:Z0,y:Y,radius:900,hide:[],
solid:pts.map(p=>[X0+p[0],Z0+p[1],X0+p[0],Z0+p[1],.8]),
build(ctx,kit){const b=new kit.Builder();
 const arch=(w,y0,s,g=0)=>{const W=w/2+g,p=[[-W,y0],[W,y0]];for(let i=0;i<=16;i++){const a=i/16*PI;p.push([Math.cos(a)*W,s+Math.sin(a)*W])}return p};
 bays.forEach(({x,z,w,a},i)=>b.at(x,0,z,a,()=>{const h=w/2+.02,O=w-1.9,sp=3.75,top=10.62,mid=i===6;
  b.slab([[-h,-1.5],[h,-1.5],[h,top],[-h,top]],0,.85,G,'stone',[arch(O,-1.4,sp)]);
  // voussoirs
  const M=15;for(let k=0;k<M;k++){const c=(k+.5)/M*PI;b.at(Math.cos(c)*(O/2+.36),sp+Math.sin(c)*(O/2+.36),0,0,()=>b.box(0,-.34,.03,(O/2+.36)*PI/M-.04,k===7?.86:.68,.12,k%2?G2:'#9f9d95','stone'),1,0,c-PI/2)}
  // coursed ashlar piers, half to each side of the bay
  for(const s of[-1,1]){for(let y=0,k=0;y<sp-.2;y+=.62,k++)b.box(s*(h-.46),y,.03,.93,.58,.14,k%2?G2:'#a3a199','stone');b.box(s*(h-.5),-1.5,.05,1.05,1.95,.26,G3,'stone').box(s*(h-.48),sp-.2,.05,1.02,.24,.3,G2,'stone')}
  b.box(0,7.3,.05,w+.05,.3,.36,G2,'stone').box(0,7.6,.1,w+.08,.12,.5,G2,'stone').box(0,10.2,.08,w+.05,.42,.42,G2,'stone');
  // upper floor
  for(const s of mid?[-1,1]:[-1,0,1])b.window(s*w*.31,8.15,.02,1.1,1.75,{frame:G2,sill:G3,bars:1,glass:'#33424b'});
  if(mid){b.box(0,7.75,.1,2.5,2.45,.2,G2,'stone').clock(0,8.98,.23,1.02,{face:'#f5f4ee',mark:'#17191b',hand:'#17191b',roman:false}).torus(0,8.98,.2,1.06,.08,DK,'metal',32)}
  // vault, back wall, shop fronts and station doors behind the arches
  const bk=w+1.15,D=3.95;b.face([[-h,7,-.8],[h,7,-.8],[bk/2,7,-D-.3],[-bk/2,7,-D-.3]].reverse(),'#d9d3c3','matte').face([[-h,7,-.8],[h,7,-.8],[bk/2,7,-D-.3],[-bk/2,7,-D-.3]],'#d9d3c3','matte');
  b.box(0,-1.5,-D-.14,bk,8.5,.28,'#c9c0ab','stone').box(0,-1.5,-D+.04,bk,2,.14,G3,'stone');
  const door=i===5||i===6||i===7,W=door?3.7:3.2;b.slab(arch(W,.02,3.3,.22),-D+.13,.12,G2,'stone',[arch(W,.03,3.3)]).slab(arch(W,.03,3.3),-D+.06,.05,'#46545a','glass');
  for(const k of door?[-.5,-.25,0,.25,.5]:[-.5,-.17,.17,.5])b.box(k*(W-.08),.02,-D+.1,.08,3.3,.09,'#6b5333','metal');b.box(0,2.5,-D+.1,W,.1,.1,'#6b5333','metal').box(0,3.28,-D+.1,W,.12,.1,'#6b5333','metal');
  if(door){for(const k of[-.31,-.19,.19,.31])b.box(k*W,.95,-D+.17,.04,.5,.05,'#c9a765','gold')}else b.box(0,.02,-D+.1,W,.55,.1,'#6b5333','metal');
  b.tube([[0,7,-2.3],[0,5.5,-2.3]],.02,DK).lathe(0,5.05,-2.3,[[.1,0],[.3,.15],[.3,.4],[.08,.55]],'#ffe6b0','glow',12);
  if(i%3===1)b.box(-w*.42,.42,-D+.5,1.3,.07,.42,'#8a6440','wood').box(-w*.42,-.2,-D+.5,1.1,.62,.3,G3,'stone')
 }));
 // slate roof with its small round-topped dormers, a hand's breadth above the official one
 const RG=[[18.5,-37.1],[5.9,-28.4],[-1.1,-19.8],[-4.8,-12.5],[-6.7,-6.4],[-8,-.8],[-8.3,5.7],[-7.8,11.1],[-6.7,16],[-4.9,21],[-1.9,27.1],[3.4,34.1],[9.5,39.6]],SL='#4b4c50';
 for(let i=1;i<13;i++){const e=EAVE[i-1],f=EAVE[i],q=RG[i-1],r=RG[i];b.face([[e[0],10.95,e[1]],[q[0],16.5,q[1]],[r[0],16.5,r[1]],[f[0],10.95,f[1]]],SL,'tile');
  const mx=(e[0]+f[0])/2,mz=(e[1]+f[1])/2,nx=(q[0]+r[0])/2-mx,nz=(q[1]+r[1])/2-mz,t=.3;b.at(mx+nx*t,10.82+5.5*t,mz+nz*t,Math.atan2(-nx,-nz),()=>b.box(0,-.4,-.3,.9,1,1.3,'#8d9290','metal').slab([[-.33,-.1],[.33,-.1],[.33,.5],[-.33,.5]],.38,.04,'#33424b','glass').at(0,.6,-.95,0,()=>b.cyl(0,0,0,.45,.45,1.3,'#9aa09d','metal',12),1,PI/2))}
 // end piers against the wings
 for(const k of[0,N]){const q=bays[k?N-1:0],p=pts[k];b.at(p[0],0,p[1],q.a,()=>b.box((k?1:-1)*(Math.cos(q.a)*(k?1:-1)<9?.1:0),-1.5,-.3,1.5,12.1,1.3,G,'stone'))}
 // names in bronze letters over the middle doors
 const m=bays[6],T=(s,q,y,o)=>b.at(q.x,0,q.z,q.a,()=>b.text(s,0,y,.32,o));const o={size:.62,color:'#3b3226',weight:600,font:'Georgia,serif'};T('BAHNHOF',bays[7],6.7,o);T('ENGE',bays[5],6.7,o);
 // SBB sign on the pier
 b.at(m.x,0,m.z,m.a,()=>b.text('Zürich Enge',0,2.95,-3.7,{size:.26,color:'#ffffff',bg:'#1b3f94',glow:.6}));
 return b}};
