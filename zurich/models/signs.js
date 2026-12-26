// Information boards of the city, and the stop and give way signs (systems/signs.js stands those at the roadside itself).
const P2=Math.PI*2,ngon=(n,r,a=0,cy=0)=>Array.from({length:n},(_,i)=>[Math.cos(a+i*P2/n)*r,cy+Math.sin(a+i*P2/n)*r]);
export default{id:'signs',provides:['information','stop','give_way'],variants:{information:2},
make(kit,name,v){const b=new kit.Builder(),GR='#8d9398',BL='#0f4da0';
 if(name!=='information'){b.cyl(0,-.3,0,.03,.03,3.15,GR,'metal',8);
  const S=name==='stop'?[[ngon(8,.33,Math.PI/8,2.5),'#fff'],[ngon(8,.31,Math.PI/8,2.5),'#c8141c']]:[[[[-.36,2.8],[0,2.18],[.36,2.8]].reverse(),'#c8141c'],[[[-.24,2.73],[0,2.32],[.24,2.73]].reverse(),'#fff']];
  b.slab(S[0][0],.05,.014,S[0][1],'paint');b.slab(S[1][0],.056,.01,S[1][1],'paint');if(name==='stop')b.text('STOP',0,2.5,.062,{size:.2,color:'#fff'});return b}
 if(v===0){ // stele with a map of the quarter, back and front
  b.box(0,-.3,0,.86,.36,.2,'#6f7376','stone');b.box(0,.06,0,.8,2.1,.1,'#2b3036','paint');b.box(0,1.86,0,.81,.31,.11,BL,'paint');
  for(const s of[0,Math.PI])b.at(0,0,0,s,()=>{const z=.052,q=(x,y,w,h,c,d=0)=>b.box(x,y,z+d,w,h,.006,c,'matte');q(0,.72,.7,1.04,'#efeadd');
   q(-.2,.98,.24,.3,'#b9d39a',.004);q(.2,.76,.2,.2,'#b9d39a',.004);
   b.face([[-.02,.73,.063],[.16,.73,.063],[.05,1.75,.063],[-.06,1.75,.063]],'#8fc4e0','matte');
   for(const y of[.9,1.2,1.5])q(0,y,.68,.022,'#fff',.012);for(const x of[-.24,.22])q(x,.74,.022,1,'#fff',.014);q(-.12,.74,.014,1,'#e7b62c',.014);
   for(let i=0;i<14;i++){const x=-.31+(i%7)*.1,y=1.03+(i/7|0)*.3;if(Math.abs(x)>.07)q(x,y,.055,.09,'#cdbfae',.01)}
   b.cyl(.1,1.3,z+.014,.02,.02,.012,'#d8232a','paint',10);
   b.box(0,1.93,.056,.036,.1,.008,'#fff','paint');b.box(0,2.06,.056,.042,.042,.008,'#fff','paint')});
  return b}
 // glazed notice case on two posts
 for(const x of[-.62,.62])b.cyl(x,-.3,0,.03,.03,2.35,'#4a5055','metal',8);b.box(0,.85,0,1.2,1.05,.08,'#4a5055','paint');b.box(0,.9,.032,1.1,.95,.02,'#d9d4c6','matte');b.box(0,1.92,0,1.34,.05,.2,'#4a5055','paint');
 const C=['#fff','#f3e6a6','#fff','#cfe0ee','#fff','#f0c8b8'];for(let i=0;i<6;i++){const x=-.37+(i%3)*.36,y=.95+(i/3|0)*.45;b.box(x,y,.044,.29,.4,.004,C[i],'matte');b.box(x,y+.31,.049,.22,.04,.003,i%2?BL:'#333','matte');for(let k=0;k<4;k++)b.box(x-.02*(k%2),y+.06+k*.055,.049,.2-.04*(k%2),.014,.002,'#8a8a88','matte')}
 return b}};
