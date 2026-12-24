// Works out where the signals stand and writes systems/traffic-lights-data.js. Run again only when data/ changes: node systems/traffic-lights-make.mjs
import fs from 'fs';import zlib from 'zlib';import path from 'path';
const D=path.resolve(import.meta.dirname,'../data')+'/',{hypot,min,max,abs,floor,PI,atan2}=Math,clamp=(v,a,b)=>max(a,min(b,v)),r1=v=>Math.round(v*10)/10,r2=v=>Math.round(v*100)/100;
const load=f=>{const u=zlib.gunzipSync(fs.readFileSync(D+f)),b=u.buffer.slice(u.byteOffset,u.byteOffset+u.length),n=new DataView(b).getUint32(0,true),h=JSON.parse(Buffer.from(b,4,n).toString());for(const[k,t,o,l]of h.arr)h[k]=new globalThis[t+'Array'](b,4+n+o,l);return h};
const city=load('city.bin'),N=city.nodes,E=city.edges,sig=[],pt=[],ways=[],roads=[],seen=new Set();
for(const f of fs.readdirSync(D)){const m=f.match(/^b_(-?\d+)_(-?\d+)/);if(!m)continue;const h=load(f),X=m[1]*1e3,Z=m[2]*1e3;
 for(let i=0;i<h.p.length;i+=5){const x=h.p[i+1]/10,z=h.p[i+2]/10;if(x<0||x>=1e3||z<0||z>=1e3)continue;if(h.p[i]===9)sig.push([x+X,z+Z]);if(h.p[i]===10)pt.push([x+X,z+Z])}
 for(const r of h.r){const q=r[4].map((v,i)=>v+(i&1?Z:X)),k=r[0]+'|'+q.map(v=>v.toFixed(0)).join();if(seen.has(k))continue;seen.add(k);if(r[3]&8)ways.push(q);if(r[0]<=7&&!(r[3]&1))roads.push([q,r[1],r[0],r[3]])}}
// every road piece and every track in a grid
const C=10,grid=new Map(),put=(s,m)=>{for(let a=floor((min(s[0],s[2])-m)/C);a<=floor((max(s[0],s[2])+m)/C);a++)for(let b=floor((min(s[1],s[3])-m)/C);b<=floor((max(s[1],s[3])+m)/C);b++){const k=a+'_'+b;let l=grid.get(k);l||grid.set(k,l=[]);l.push(s)}};
for(const[q,w,c,f]of roads)for(let i=0;i+3<q.length;i+=2)put([q[i],q[i+1],q[i+2],q[i+3],w,c,f],w/2+5);
for(const r of city.rails)if(r[0]===15)for(let i=0;i+3<r[2].length;i+=2)put([r[2][i],r[2][i+1],r[2][i+2],r[2][i+3],2.9,15,0],6);
const edge=(x,z,rail)=>{let bd=9,bs=null;for(const s of grid.get(floor(x/C)+'_'+floor(z/C))||[]){if(s[5]===15&&!rail)continue;const dx=s[2]-s[0],dz=s[3]-s[1],t=clamp(((x-s[0])*dx+(z-s[1])*dz)/(dx*dx+dz*dz||1),0,1),d=hypot(s[0]+dx*t-x,s[1]+dz*t-z)-s[4]/2;if(d<bd){bd=d;bs=s}}return[bd,bs]};
// zebra crossings exactly as js/paint.js paints them
const walk=(q,st)=>{const o=[];for(let i=0;i+3<q.length;i+=2){const l=hypot(q[i+2]-q[i],q[i+3]-q[i+1]),n=max(1,Math.round(l/st));for(let k=0;k<n;k++)o.push([q[i]+(q[i+2]-q[i])*k/n,q[i+1]+(q[i+3]-q[i+1])*k/n])}o.push(q.slice(-2));return o};
const Z=[];for(const q of ways){let run=[];const end=()=>{if(run.length>7){const a=run[0],b=run.at(-1),L=hypot(b[0]-a[0],b[1]-a[1]);if(L>2&&L<26&&!Z.some(z=>hypot((z[0][0]+z[1][0]-a[0]-b[0])/2,(z[0][1]+z[1][1]-a[1]-b[1])/2)<1))Z.push([a,b])}run=[]};for(const p of walk(q,.25))edge(...p)[0]<-.2?run.push(p):end();end()}
for(const[x,z]of pt){if(Z.some(([a,b])=>hypot((a[0]+b[0])/2-x,(a[1]+b[1])/2-z)<9))continue;const[d,s]=edge(x,z);if(!s||d>-.5||s[5]===7)continue;const l=hypot(s[2]-s[0],s[3]-s[1])||1,nx=-(s[3]-s[1])/l,nz=(s[2]-s[0])/l,e=s[4]/2-.25,t=(x-s[0])*nx+(z-s[1])*nz;Z.push([[x-nx*(t+e),z-nz*(t+e)],[x+nx*(e-t),z+nz*(e-t)]])}
// junctions
const deg=new Uint8Array(N.length),arms=new Uint8Array(N.length),rad=new Float32Array(N.length),at=N.map(()=>[]);
E.forEach((e,i)=>{for(const n of[e[0],e[1]]){if(e[2]<=8)deg[n]++;if(e[2]<=6)arms[n]++;rad[n]=max(rad[n],e[3]);at[n].push(i)}});
const near=(x,z,r,f)=>{let b=-1,bd=r;for(let i=0;i<N.length;i++)if(f(i)){const d=hypot(N[i][0]-x,N[i][1]-z);if(d<bd){bd=d;b=i}}return b};
const lit=new Set(),alone=[];for(const[x,z]of sig){let n=near(x,z,34,i=>arms[i]>2);if(n<0)n=near(x,z,18,i=>deg[i]>2);n<0?alone.push([x,z]):lit.add(n)}
for(const n of[...lit])for(const i of at[n]){const o=E[i][0]===n?E[i][1]:E[i][0];if(deg[o]>2&&E[i][2]<=7&&hypot(N[o][0]-N[n][0],N[o][1]-N[n][1])<16)lit.add(o)}
const par=new Map([...lit].map(n=>[n,n])),root=n=>par.get(n)===n?n:root(par.get(n)),J=[...lit];
for(let i=0;i<J.length;i++)for(let j=0;j<i;j++)if(hypot(N[J[i]][0]-N[J[j]][0],N[J[i]][1]-N[J[j]][1])<30)par.set(root(J[i]),root(J[j]));
const groups=new Map();for(const n of J){const r=root(n);groups.has(r)||groups.set(r,[]);groups.get(r).push(n)}
const poly=(i,n)=>{const e=E[i],p=[N[e[0]]];for(let k=0;k<e[6].length;k+=2)p.push([e[6][k],e[6][k+1]]);p.push(N[e[1]]);return e[0]===n?p:p.reverse()}; // begins at the junction
const along=(p,s)=>{for(let i=1;i<p.length;i++){const l=hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(s<=l||i===p.length-1){const f=min(1,s/(l||1)),dx=(p[i][0]-p[i-1][0])/(l||1),dz=(p[i][1]-p[i-1][1])/(l||1);return{x:p[i-1][0]+dx*l*f,z:p[i-1][1]+dz*l*f,hx:-dx,hz:-dz}}s-=l}};
/** a free spot for a pole: from x,z outwards until it stands off the carriageway and the tracks */
const spot=(x,z,ox,oz,m=3.4)=>{for(let t=0;t<=m;t+=.2)if(edge(x+ox*t,z+oz*t,1)[0]>.4)return[r1(x+ox*t),r1(z+oz*t)];return null};
const used=new Set(),out=[];
for(const L of groups.values()){const S=new Set(L),g={x:0,z:0,a:[],m:[],p:[],s:[]};for(const n of L){g.x+=N[n][0]/L.length;g.z+=N[n][1]/L.length}
 const arr=[];for(const n of L)for(const i of new Set(at[n])){const e=E[i];if(e[2]>7)continue;if(S.has(e[0])&&S.has(e[1])){g.a.push([n,i,-1,0]);continue}const p=poly(i,n);let len=0;for(let k=1;k<p.length;k++)len+=hypot(p[k][0]-p[k-1][0],p[k][1]-p[k-1][1]);arr.push({n,i,e,p,len,h:along(p,min(12,len*.8)),in:e[1]===n||!(e[4]&2)})}
 if(arr.length<2)continue;let c=0,s=0;const best=min(...arr.map(a=>a.e[2]));for(const a of arr)if(a.e[2]===best){c+=a.h.hx**2-a.h.hz**2;s+=2*a.h.hx*a.h.hz}const ref=atan2(s,c)/2;
 for(const a of arr)a.ph=abs(Math.cos(atan2(a.h.hz,a.h.hx)-ref))>.72?0:1;
 for(const a of arr){const trim=clamp(rad[a.n]/2+1.4,3.6,9);a.stop=min(trim+.8,a.len*.7);
  Z.forEach(([A,B],zi)=>{const mx=(A[0]+B[0])/2,mz=(A[1]+B[1])/2;if(used.has(zi)||hypot(mx-N[a.n][0],mz-N[a.n][1])>30)return;const zl=hypot(B[0]-A[0],B[1]-A[1]);let hit=null;for(let q=2;q<min(27,a.len);q+=.5){const o=along(a.p,q),t=((o.x-A[0])*(B[0]-A[0])+(o.z-A[1])*(B[1]-A[1]))/zl,d=abs((o.x-A[0])*(B[1]-A[1])-(o.z-A[1])*(B[0]-A[0]))/zl,cr=abs(o.hx*(B[0]-A[0])+o.hz*(B[1]-A[1]))/zl;if(t>0&&t<zl&&d<.5&&cr<.6){hit={q,o};break}}if(!hit)return;used.add(zi);(a.z??=[]).push({A,B,zl,q:hit.q});if(hit.q<24)a.stop=max(a.stop,min(hit.q+2.9,a.len-.3))});}
 for(const a of arr){if(a.in){g.a.push([a.n,a.i,a.ph,r1(max(0,a.stop-min(clamp(rad[a.n]/2+1.4,3.6,9),a.len*.4)))]);const o=along(a.p,a.stop),w=a.e[3],rx=-o.hz,rz=o.hx;const right=arr.some(b=>b!==a&&(b.e[0]===b.n||!(b.e[4]&2))&&(-b.h.hx*rx-b.h.hz*rz)>.75);
   if(a.e[2]<=6){const q=spot(o.x+rx*(w/2+.45),o.z+rz*(w/2+.45),rx,rz);if(q){const two=!(a.e[4]&2),half=two?w/2:w,arm=a.e[2]<=4&&w>=6.5?(half>5?2:1):0,big=a.e[2]<=5;a.mast=[...q,r2(atan2(-o.hx,-o.hz)),a.ph,arm,(big&&w>=6?1:0)|(right&&(a.n*7+a.i)%5<2?2:0)];g.m.push(a.mast);
    g.s.push([r1(o.x),r1(o.z),r2(o.hx),r2(o.hz),two?0:-r1(w/2),r1(w/2+1.5),a.ph,a.mast[5]&2?1:0])}}}
  for(const{A,B,zl}of a.z||[]){const ux=(B[0]-A[0])/zl,uz=(B[1]-A[1])/zl,o=along(a.p,a.stop);let nx=-uz,nz=ux;if(nx*o.hx+nz*o.hz>0){nx=-nx;nz=-nz} // poles on the side away from the junction
   for(const[P,s]of[[A,-1],[B,1]]){const ry=r2(atan2(-ux*s,-uz*s)),x=P[0]+ux*s*.65+nx*2.35,z=P[1]+uz*s*.65+nz*2.35,m=a.mast;if(m&&hypot(m[0]-x,m[1]-z)<2.2){g.p.push([m[0],m[1],ry,a.ph,0]);continue}const q=spot(x,z,ux*s,uz*s,2.4);if(q)g.p.push([...q,ry,a.ph,1])}}}
 g.x=r1(g.x);g.z=r1(g.z);if(g.m.length)out.push(g)}
// zebras without lights: the blue sign at the right-hand kerb for each direction; a few with a yellow flashing light
const signs=[];Z.forEach(([A,B],zi)=>{if(used.has(zi))return;const[,s]=edge((A[0]+B[0])/2,(A[1]+B[1])/2);if(!s||s[5]>6||alone.some(p=>hypot(p[0]-(A[0]+B[0])/2,p[1]-(A[1]+B[1])/2)<0))return;const l=hypot(B[0]-A[0],B[1]-A[1]),ux=(B[0]-A[0])/l,uz=(B[1]-A[1])/l,sl=hypot(s[2]-s[0],s[3]-s[1])||1,dx=(s[2]-s[0])/sl,dz=(s[3]-s[1])/sl;if(abs(ux*dx+uz*dz)>.7)return;const flash=s[5]<=4&&l>6&&zi%9===0?1:0;
 for(const k of s[6]&2?[1]:[1,-1]){const hx=dx*k,hz=dz*k,rx=-hz,rz=hx,e=ux*rx+uz*rz>0?1:-1,P=e>0?B:A,q=spot(P[0]+ux*e*.7-hx*2.2,P[1]+uz*e*.7-hz*2.2,ux*e,uz*e,2);if(q)signs.push([...q,r2(atan2(-hx,-hz)),flash])}});
fs.writeFileSync(path.resolve(import.meta.dirname,'traffic-lights-data.js'),`// Made by traffic-lights-make.mjs from the official map: junctions with signals and zebra crossings without.\n// J: {x,z, a:[node,edge,phase (-1 inside the junction),metres from traffic-brain's mark back to the stop line], m:masts [x,z,turn,phase,arm,1 bicycle light|2 right on red], p:walkers' lights [x,z,turn,phase of the street crossed,own pole], s:stop lines [x,z,dir x,dir z,from,to (metres right of the middle),phase,right on red]}\nexport const J=[\n${out.map(g=>JSON.stringify(g)).join(',\n')}];\n// [x,z,turn,flashing light]\nexport const Z=${JSON.stringify(signs)};\n`);
const show=(x,z)=>out.map(g=>[hypot(g.x-x,g.z-z)|0,g.x,g.z,g.m.length,g.p.length]).sort((a,b)=>a[0]-b[0]).slice(0,5).map(String).join(' | ');
console.log({signals:sig.length,alone:alone.length,zebras:Z.length,groups:out.length,masts:out.reduce((a,g)=>a+g.m.length,0),walkers:out.reduce((a,g)=>a+g.p.length,0),signs:signs.length,flash:signs.filter(s=>s[3]).length,onephase:out.filter(g=>new Set(g.m.map(m=>m[3])).size<2).length});console.log('centre',show(60,-400),'\nBellevue',show(520,650));
const b=out.filter(g=>hypot(g.x-60,g.z+400)<900).sort((a,b)=>b.m.length-a.m.length)[0];console.log(JSON.stringify(b));
