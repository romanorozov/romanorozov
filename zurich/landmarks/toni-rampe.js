// The lorry ramp of the former Toni dairy: a long oval of raw concrete at the north end, today the way up to the entrance hall. Line and heights from the federal survey. It can be ridden to the top.
import {curve,sweep,rect} from './toni-lib.js';
const X=-1974,Z=-1840,W=7.4;
const LOW=[[-6,-186,-4.4,W],[1,-202,-3,W],[7.5,-212.5,-1.95,W],[15,-220,-1.8,W],[25,-224,-1.7,W],[36,-222.8,-1.1,W],[49,-218,-.2,W],[57.3,-215.3,.4,W],[65.7,-211.7,1.1,W],[74,-207.5,1.8,W],[80.7,-202.3,2.5,W],[84.8,-195.8,3.2,W],[86.3,-189,3.9,W],[85.6,-182,4.8,W],[81.5,-176.8,5.7,W],[75,-175.6,6.2,8],[65.7,-178.8,6.2,9],[49,-185.6,6.2,9],[34,-192,6.2,9],[24,-195.8,6.2,9]];
const UP=[[24,-195.8,6.2,9],[19.6,-200.5,6.2,8.4],[20.4,-206.5,6.3,W],[25.5,-212.6,6.6,W],[32.3,-216.8,7.2,W],[40.7,-218.8,8,W],[49,-218,8.8,W],[57.3,-215.3,9.6,W],[65.7,-211.7,10.5,W],[74,-207.5,11.4,W],[80.7,-202.3,12.1,W],[84.8,-195.8,12.8,W],[86.3,-189,13.5,W],[85.8,-182,14.2,W],[83.8,-174,14.9,W],[80.9,-167,15.2,W]];
const L=curve(LOW),H=curve(UP),GROUND=-4.7;
// which piece of the ramp lies over each square metre
const CX=42,CZ=-203,R=54,N=R*2,grid=[L,H].map(S=>{const g=new Int16Array(N*N).fill(-1);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=CX-R+i+.5,z=CZ-R+j+.5;let m=1e9,k=-1;for(let e=0;e<S.length;e++){const d=(S[e][0]-x)**2+(S[e][1]-z)**2;if(d<m){m=d;k=e}}if(m<30)g[j*N+i]=k}return g});
function at(S,g,x,z){const i=Math.floor(x-CX+R),j=Math.floor(z-CZ+R);if(i<0||j<0||i>=N||j>=N)return-99;const k=g[j*N+i];if(k<0)return-99;const p=S[k],dx=x-p[0],dz=z-p[1],a=dx*p[4]+dz*p[5],s=dz*p[4]-dx*p[5];if(Math.abs(s)>p[3]/2+.15||(k===0&&a<-.6)||(k===S.length-1&&a>1.6))return-99;const q=S[Math.max(0,Math.min(S.length-1,k+(a>0?1:-1)))],l=Math.abs(q[6]-p[6])||1;return p[2]+(q[2]-p[2])*Math.min(1,Math.abs(a)/l)}
const side=(S,s,a,b,step)=>{const o=[];let l=null;for(let i=a;;i=Math.min(b,i+step)){const p=S[i],e=(p[3]/2-.15)*s,q=[+(X+p[0]-p[5]*e).toFixed(2),+(Z+p[1]+p[4]*e).toFixed(2)];if(l)o.push([...l,...q,.12]);l=q;if(i>=b)break}return o};
const idx=(S,x,z)=>{let m=1e9,k=0;S.forEach((p,i)=>{const d=(p[0]-x)**2+(p[1]-z)**2;if(d<m){m=d;k=i}});return k};
const i0=idx(L,30,-224),i1=idx(L,47,-219),i2=idx(L,78,-175.6),i3=idx(H,31,-216),i4=idx(H,20,-200);
// left is the outside of the oval, right the inside. Openings: the terrace to the building, and where the lower way slips under the upper one
const wallL=(p,i)=>!(i>i2-3),wallR=(p,i)=>!(i>i0+1&&i<i1),upR=(p,i)=>i>2;
export default{id:'toni-rampe',name:'Rampe Toni-Areal',x:X+CX,z:Z+CZ,y:0,radius:900,hide:[{id:'B7BCA4B5'}],clear:[{x:X+45,z:Z-203,r:20},{x:X+16,z:Z-212,r:17},{x:X+76,z:Z-195,r:18}],floorR:R,
floor(x,z,y){x-=X;z-=Z;const b=at(H,grid[1],x,z);if(b>-90&&b<=y+1.3)return b;const a=at(L,grid[0],x,z);return a>-90&&a<=y+1.3?a:undefined},
solid:[...side(L,-1,0,i0,5),...side(L,1,0,i0,5),...side(L,-1,i1,i2-3,3),...side(L,1,i1,i2,3),...side(L,1,i2,L.length-1,6),...side(H,1,3,i3,3),...side(H,-1,i4,i3,3)],
build(ctx,kit){const b=new kit.Builder(),CON='#b3aea2',RAW='#a39e92',ox=X-this.x,oz=Z-this.z;b.at(ox,0,oz,0,()=>{
 const deck=(S)=>{sweep(b,S,p=>rect(-p[3]/2,p[3]/2,-.5,-.04),CON,'stone');sweep(b,S,p=>rect(-p[3]/2+.28,p[3]/2-.28,-.1,0),'#6d6b67','matte');
  sweep(b,S,p=>[[-1,-.48],[1,-.48],[.75,-1],[-.75,-1]].map(([s,y])=>[s*p[3]*.36,y]),RAW,'stone')};
 deck(L);deck(H);
 const parapet=(S,s,ok)=>{sweep(b,S,(p,i)=>ok(p,i)?rect(s*(p[3]/2-.26),s*(p[3]/2+.06),-.62,1):null,CON,'stone');sweep(b,S,(p,i)=>ok(p,i)?rect(s*(p[3]/2-.14),s*(p[3]/2-.07),1.16,1.23):null,'#6f767a','metal');
  S.forEach((p,i)=>{if(!ok(p,i))return;const x=p[0]-p[5]*s*(p[3]/2-.105),z=p[1]+p[4]*s*(p[3]/2-.105);if(i%2===0)b.box(x,p[2]+.98,z,.04,.2,.04,'#6f767a','metal');if(i%5===2)b.at(p[0]-p[5]*s*(p[3]/2-.29),p[2]+.55,p[1]+p[4]*s*(p[3]/2-.29),Math.atan2(p[4],p[5]),()=>b.box(0,0,0,.05,.09,.5,'#ffd9a0','glow'))})};
 parapet(L,-1,wallL);parapet(L,1,wallR);parapet(H,-1,()=>true);parapet(H,1,upR);
 // the first metres are a solid wedge; beyond, both ways stand on slabs of concrete outside the lane
 for(const s of[-1,1])sweep(b,L,(p,i)=>i<=i1&&p[2]<.1?rect(s*(p[3]/2-.3),s*(p[3]/2-.02),GROUND-1.6-p[2],-.45):null,CON,'stone');
 const pier=(p,s,y0,y1,w=.85)=>b.at(p[0]-p[5]*s*(p[3]/2+.24),y0,p[1]+p[4]*s*(p[3]/2+.24),Math.atan2(p[4],p[5]),()=>b.box(0,0,0,.44,y1-y0,w,RAW,'stone'));
 for(let i=idx(H,38,-218.6);i<H.length-4;i+=6)for(const s of[-1,1])pier(H[i],s,GROUND-1.5,H[i][2]-.05);
 for(const i of[i4,i4+3,i3-1])for(const s of[-1,1])if(!(s>0&&i<=2))pier(H[i],s,GROUND-1.5,H[i][2]-.05);
 for(let i=i2+3;i<L.length-1;i+=4)pier(L[i],1,GROUND-1.5,L[i][2]-.05);
 // low podium under the bend, with a planted roof
 const Q=[[66,-189.8],[66.2,-192.9],[75.6,-212.8],[80.3,-210.6],[112,-195.8],[102.2,-174.7],[99.2,-168.4],[68.9,-182.6],[67.6,-184.7]];b.prism(Q,-8,8,CON,'stone').prism(Q.map(([x,z])=>[x+(88-x)*.03,z+(-191-z)*.03]),-.1,.16,'#7b8058','matte');
 // clearance bar and signs at the foot
 const f=L[2];b.at(f[0],f[2],f[1],Math.atan2(-f[4],-f[5]),()=>{for(const s of[-1,1])b.cyl(s*3.9,-1,0,.08,.08,5.3,'#73797c','metal',8);b.box(0,4.1,0,7.9,.22,.12,'#e9e6dc','paint');for(let i=0;i<8;i+=2)b.box(-3.4+i,4.1,.07,.9,.22,.03,'#c23a2e','paint');b.box(0,3.3,.02,4.6,.62,.06,'#20282c','paint').text('Toni-Areal  Eingang Ebene 3',0,3.61,.06,{size:.27,color:'#ffffff'})});
 });return b.build()}};
