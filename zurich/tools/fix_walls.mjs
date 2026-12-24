#!/usr/bin/env node
// The official buildings contain walls wound the wrong way (they face into the house and vanish). Finds them with level rays and turns them round.
// node tools/fix_walls.mjs [--write] [block …]     run once after tools/build_tiles.py
import fs from 'fs';import zlib from 'zlib';import path from 'path';
const dir=path.resolve(import.meta.dirname,'../data'),a=process.argv.slice(2),write=a.includes('--write'),only=a.filter(s=>!s.startsWith('--'));
const files=fs.readdirSync(dir).filter(f=>/^b_-?\d+_-?\d+\.bin$/.test(f)&&(!only.length||only.includes(f.slice(2,-4))));
const RAYS=[.37,1.71,2.93,4.12,5.51].map(q=>[Math.cos(q),Math.sin(q)]);let nb=0,hb=0,nt=0,ht=0,unsure=0;const t0=Date.now();
for(const f of files){const raw=zlib.gunzipSync(fs.readFileSync(path.join(dir,f))),b=raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.length),n=new DataView(b).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n))),A={};
 for(const[k,t,o,l]of h.arr)A[k]=new globalThis[t+'Array'](b,4+n+o,l);const v=A.bv,ix=A.bi;let ch=0;
 for(const B of h.b){const[vs,ts,nw,nr]=B,T=[];if(!v||nw+nr>6000)continue;nb++;
  for(let t=0;t<nw+nr;t++){const p=[0,1,2].map(q=>{const o=(vs+ix[(ts+t)*3+q])*3;return[v[o]/50,v[o+1]/50,v[o+2]/50]}),[c,d,e]=p,x=(d[1]-c[1])*(e[2]-c[2])-(d[2]-c[2])*(e[1]-c[1]),y=(d[2]-c[2])*(e[0]-c[0])-(d[0]-c[0])*(e[2]-c[2]),z=(d[0]-c[0])*(e[1]-c[1])-(d[1]-c[1])*(e[0]-c[0]),l=Math.hypot(x,y,z);T.push({p,l,x:x/l,y:y/l,z:z/l,t,lo:Math.min(c[1],d[1],e[1]),hi:Math.max(c[1],d[1],e[1])})}
  let flips=0;for(const w of T){if(w.l<.05||Math.abs(w.y)>.08)continue;nt++;const cx=(w.p[0][0]+w.p[1][0]+w.p[2][0])/3+w.x*.12,cy=(w.p[0][1]+w.p[1][1]+w.p[2][1])/3+.0137,cz=(w.p[0][2]+w.p[1][2]+w.p[2][2])/3+w.z*.12;
   // the outline of the whole house at this height
   const S=[];for(const q of T){if(q.l<.001||cy<=q.lo||cy>=q.hi)continue;const s=[];for(let i=0;i<3;i++){const m=q.p[i],o=q.p[(i+1)%3];if((m[1]>cy)!==(o[1]>cy)){const k=(cy-m[1])/(o[1]-m[1]);s.push(m[0]+(o[0]-m[0])*k-cx,m[2]+(o[2]-m[2])*k-cz)}}if(s.length===4)S.push(s)}
   let odd=0;for(const[dx,dz]of RAYS){let c=0;for(const s of S){const u0=s[0]*dz-s[1]*dx,u1=s[2]*dz-s[3]*dx;if((u0>0)===(u1>0))continue;const k=u0/(u0-u1);if((s[0]+(s[2]-s[0])*k)*dx+(s[1]+(s[3]-s[1])*k)*dz>0)c++}odd+=c&1}
   if(odd===5){flips++;const i=(ts+w.t)*3;const m=ix[i+1];ix[i+1]=ix[i+2];ix[i+2]=m}else if(odd)unsure++}
  if(flips){hb++;ht+=flips;ch=1}}
 if(ch&&write)fs.writeFileSync(path.join(dir,f),zlib.gzipSync(new Uint8Array(b),{level:9}))}
console.log({blocks:files.length,houses:nb,repaired:hb,walls:nt,turned:ht,unsure,seconds:(Date.now()-t0)/1000,written:write});
