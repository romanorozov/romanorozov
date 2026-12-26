// Pavillon Le Corbusier (1967): steel cubes of 2.26 m with enamel panels under a free-standing roof of two folded square parasols. Position, turn and roof heights as surveyed.
const PI=Math.PI,X=1034.5,Z=1880.4,ROT=-.227,Y0=3.7,M=2.26,FR='#2b2d30';
const C={R:'#c8261d',Y:'#f0b90f',G:'#17764a',K:'#17181a',W:'#eeeeea'};
// one letter per bay from left to right seen from outside; capital = full panel, small = panel below, glass above, '.' = glass, '_' = open
const FACES={s:['..w.y...__','W.G..R.W.Y'],n:['W.R.WKGYwW','GWY.KW.RWG'],w:['R.WK','WYG.'],e:['_w.G','YWKR']};
const LP=[[95,300],[122,296],[146,315],[132,400],[130,455],[160,476],[430,532],[458,548],[455,600],[437,664],[415,681],[330,655],[190,590],[60,545],[34,520],[40,440],[62,360]].map(([x,y])=>[1010+x*.0641-X,1855+y*.0641-Z]);
export default{id:'seefeld-corbusier',name:'Pavillon Le Corbusier',x:X,z:Z,y:Y0,rot:ROT,radius:800,hide:[{id:'93B56674'}],clear:[{x:X,z:Z,r:12}],
 solid:(()=>{const c=Math.cos(ROT),s=Math.sin(ROT),W=(u,v)=>[X+u*c+v*s,Z-u*s+v*c],q=[[-11.3,-4.52],[11.3,-4.52],[11.3,4.52],[-11.3,4.52]];return[...q.map((p,i)=>[...W(...p),...W(...q[(i+1)%4]),.1]),[...W(0,-5),...W(0,-14.6),1.1]]})(),
 build(ctx,kit){const b=new kit.Builder(),r=kit.rng('corbu');
  b.box(0,-1.2,0,23.6,1.22,10,'#a9a8a2','stone');
  // roof: each parasol has two raised and two lowered edge middles, folded along diagonals and cross lines
  const S=6.05,hi=5.5,mid=4.35,lo=3.2;for(const k of[-1,1]){const cx=k*7.05,P=[];for(let i=0;i<8;i++){const a=i*PI/4,c=Math.abs(Math.cos(a))<.1?0:Math.sign(Math.cos(a)),s=Math.abs(Math.sin(a))<.1?0:Math.sign(Math.sin(a));P.push([cx+c*S,i%2?mid:(k<0?c:s)?hi:lo,s*S])}
   const o=[cx,mid,0],U=[0,1.0,0],up=p=>[p[0],p[1]+1.35,p[2]],q=P.map(up),m=up(o);
   for(let i=0;i<8;i++){const a=q[i],c=q[(i+1)%8],d=p=>[p[0],p[1]-.07,p[2]];b.face([m,c,a],'#9a9fa3','enamel').face([d(m),d(a),d(c)],'#8d9296','enamel');b.tube([a,c],.085,'#7f858a','paint',5);b.tube([[m[0],m[1]-.1,m[2]],[a[0],a[1]-.1,a[2]]],i%2?.05:.1,'#787e83','paint',5)}
   // the posts stand under the middles of the lowered and raised edges
   for(let i=0;i<8;i+=2){const p=q[i];b.box(p[0],-.5,p[2]*(k<0||i%4===0?1:1),.26,p[1]+.45,.26,'#6e7479','paint').box(p[0],0,p[2],.42,.06,.42,'#6e7479','paint')}}
  b.box(0,5.6,0,2.1,.12,12.1,'#8d9296','enamel').box(0,5.5,0,27.6,.2,.2,'#787e83','paint');
  // steel frames and panels
  const face=(rows,n,z)=>{const L=n*M;for(let j=0;j<2;j++)for(let i=0;i<n;i++){const ch=rows[j][i],x=-L/2+(i+.5)*M,y=j*M+.06,w=M-.14,h=M-.12,u=ch.toUpperCase();if(ch==='_')continue;
    if(C[ch]){b.box(x,y,z,w,h,.05,C[ch],'enamel')}else{const p=C[u]?h*.42:0;if(p)b.box(x,y,z,w,p,.05,C[u],'enamel');b.box(x,y+p,z-.03,w,h-p,.03,'#4a5a62','glass');if(p)b.box(x,y+p-.03,z,w,.06,.09,FR,'paint');else if((i+j)%2)b.box(x,y,z,.06,h,.09,FR,'paint')}
    // bolts of the panels, two by two
    for(const s of[-1,1])for(const t of[.25,.75])b.box(x+s*(w/2-.05),y+h*t,z+.035,.035,.035,.03,'#c9ccce','metal')}
   for(let i=0;i<=n;i++)b.box(-L/2+i*M,0,z,.11,2*M+.1,.13,FR,'paint');for(let j=0;j<3;j++)b.box(0,j*M-(j?0:.02),z,L+.11,.11,.14,FR,'paint')};
  b.at(0,0,4.52,0,()=>face(FACES.s,10,0));b.at(0,0,-4.52,PI,()=>face(FACES.n,10,0));b.at(-11.3,0,0,-PI/2,()=>face(FACES.w,4,0));b.at(11.3,0,0,PI/2,()=>face(FACES.e,4,0));
  // open corner in the south-east: set-back wall, white ceiling, post
  b.box(9.04,.02,2.26,.1,M,4.5,C.W,'enamel').box(9.04,.02,0,4.5,M,.1,C.R,'enamel').box(9.04,M-.08,2.3,4.4,.06,4.4,'#f2f2ee','matte').box(9.04,.02,2.2,.06,1.9,1.4,C.G,'enamel');b.box(9,M-.15,2.4,1.6,.05,.12,'#ffe2ae','glow');
  // inside: floor, ceiling lamps, oak
  b.box(0,M-.08,0,22,.12,8.8,'#d9d6cc','matte').box(-3,.03,0,.12,2.1,6,'#a87b4c','wood').box(3,M+.1,.6,5,2,.12,C.Y,'enamel').box(-6,M+.1,-.5,.12,2,6,C.R,'enamel');
  // roof terrace with panel parapet
  b.box(0,2*M+.02,0,22.6,.14,9.04,'#8c8f90','matte');for(let i=0;i<10;i++)for(const s of[-1,1])if((i+(s>0?1:0))%3)b.box(-10.17+i*M,2*M+.2,s*4.5,M-.16,.62,.05,'WKWRWYWGW'.split('').map(c=>C[c])[(i*2+(s>0?3:0))%9],'enamel');
  b.railing([[-11.3,2*M+.1,-4.52],[-11.3,2*M+.1,4.52],[11.3,2*M+.1,4.52],[11.3,2*M+.1,-4.52],[-11.3,2*M+.1,-4.52]],1.0,'#5a6065',2.26,1);
  // concrete ramp folded back on itself in front of the north side
  const con='#b3afa6',zA=-5.2,zB=-13;b.box(0,-.8,-13.9,2.5,5.4,.24,con,'stone');for(const s of[-1,1])b.box(s*1.14,-.8,-13.4,.2,5.4,1.2,con,'stone');
  for(let i=0;i<4;i++){const y0=i*1.13,y1=y0+1.13,a=i%2?zB:zA,c=i%2?zA:zB,sl=(x0,x1,d0,d1)=>{const q=(x,z,y)=>[x,y,z],A=[x0,x1],lo0=y0+d0,hi0=y0+d1,lo1=y1+d0,hi1=y1+d1,p=(z,y,x)=>q(x,z,y),F=a<c;const quad=(m,n,o,k)=>b.face(F?[m,n,o,k]:[k,o,n,m],con,'stone');
     quad(p(a,hi0,A[1]),p(a,hi0,A[0]),p(c,hi1,A[0]),p(c,hi1,A[1]));quad(p(a,lo0,A[0]),p(a,lo0,A[1]),p(c,lo1,A[1]),p(c,lo1,A[0]));quad(p(a,lo0,A[1]),p(a,hi0,A[1]),p(c,hi1,A[1]),p(c,lo1,A[1]));quad(p(a,hi0,A[0]),p(a,lo0,A[0]),p(c,lo1,A[0]),p(c,hi1,A[0]))};
    sl(-1.24,1.24,-.18,0);if(i%2||i===0)for(const s of[-1,1])sl(s*1.14-.1,s*1.14+.1,-.18,.85);b.box(0,y1-.18,i%2?-4.9:-13.4,2.48,.18,i%2?.9:1.2,con,'stone')}
  // shallow basin set with pebbles, in world directions
  b.at(0,0,0,-ROT,()=>{const T=kit.THREE,g=(x,z)=>ctx.world.terrain(X+x,Z+z)-Y0,y=Math.max(...LP.map(p=>g(...p)))+.05;b.prism(LP,y-1.4,1.4,'#c9c1ac','stone');const n=LP.length;b.tube([...LP,LP[0]].map(p=>[p[0],y+.02,p[1]]),.12,'#b5ad9b','stone',6);let k=0,q=0;const ins=(x,z)=>{let c=false;for(let i=0,j=n-1;i<n;j=i++)if(LP[i][1]>z!==LP[j][1]>z&&x<(LP[j][0]-LP[i][0])*(z-LP[i][1])/(LP[j][1]-LP[i][1])+LP[i][0])c=!c;return c};while(k<130&&q++<2000){const x=-24+r()*30,z=-8+r()*28;if(!ins(x,z))continue;k++;const s=.07+r()*.1;b.at(x,y,z,r()*6,()=>b.geo(new T.IcosahedronGeometry(1,0),r()<.5?'#e6e0d0':'#a39c8d','stone'),[s*1.3,s*.6,s])}
   b.at(9.5,g(9.5,-12),-12,.5+PI,()=>b.box(0,-.4,0,.9,1.75,.07,C.W,'enamel').text('Pavillon\nLe Corbusier',0,1.02,.05,{size:.1,color:'#17181a'}))});
  const o=b.build(),m=kit.patch(new kit.THREE.MeshStandardMaterial({vertexColors:true,roughness:.22,metalness:.05,side:2}),{color:'diffuseColor.rgb*=.96+.06*n3(wp*.7);'});Object.keys(b.p).forEach((k,i)=>{if(k==='enamel')o.children[i].material=m});return o}};
