// Hallenstadion (1939, Karl Egender; foyer of 2005), Messe Zürich halls and Theater 11 (EM2N): official shapes, fronts by hand.
import {shape,walls,drape,G0} from './oerlikon-lib.js';
const CON='#b9b5a8',BRICK='#c8b48c',WHITE='#dcdcd4',STEEL='#8d979c',DARK='#33373a';
const each=(b,s,fn)=>b.at(s.x,0,s.z,s.ry,()=>fn(s.l,s.y0,s.y1,s));
export default{id:'oerlikon',name:'Hallenstadion',x:1004,z:-4277,radius:1300,
 hide:['3663AAF3','06BBC08E','0DA7951F','1BFB1B8E','DA2B412C','C105A4F0'].map(id=>({id})),
 clear:[{x:922,z:-4210,r:19}],
 build(ctx,kit){const b=new kit.Builder(),T=(x,z)=>ctx.world.terrain(1004+x,z-4277)-G0;
  // --- Hallenstadion: concrete frame, pale brick between, a band of glass under the flat eaves
  const foyer=z=>z>51.5;
  shape(b,'halle',(x,y,z)=>foyer(z)?[WHITE,'matte']:[BRICK,'brick'],(x,y,z)=>y>18.3?['#c3c2ba','matte']:foyer(z)?['#8a8674','matte']:['#8f8b7c','matte']);
  for(const s of walls('halle')){const h=s.y1-s.y0;if(h<2.2||s.l<1.5)continue;each(b,s,(l,y0,y1)=>{
   if(foyer(s.z)){if(h<5)return;const g=Math.max(y0,T(s.x,s.z)-.2),n=Math.max(1,Math.round(l/2.7));                                     // foyer: two glass storeys between white bands
    b.box(0,g,.05,l-.3,y1-g-1.9,.1,'#3d4d55','glass');for(let i=0;i<=n;i++)b.box(-l/2+.1+i*(l-.2)/n,g,.14,.1,y1-g-1.9,.16,DARK);
    b.box(0,g+4.6,.25,l,.8,.5,WHITE);b.box(0,g,.13,l,.35,.24,CON,'stone');b.box(0,y1-1.9,.12,l+.1,2.1,.24,WHITE);return}
   const top=y1>17,n=Math.max(1,Math.round(l/5.4)),lo=Math.max(y0,T(s.x,s.z)-1.5);
   if(!top)return;
   for(let i=0;i<=n;i++)b.box(-l/2+i*l/n,lo,.18,.5,y1-lo-.5,.42,CON,'stone');
   b.box(0,y1-.75,.42,l+.5,.85,1,'#cbc8bd','stone');                                                                                    // eaves
   b.box(0,y1-5.3,.12,l,.4,.26,CON,'stone');
   for(let i=0;i<n;i++){const x=-l/2+(i+.5)*l/n,w=l/n-.55;if(w<.6)continue;b.box(x,y1-4.9,.04,w,4.1,.1,'#45565e','glass');const m=Math.max(1,Math.round(w/1.2));for(let k=1;k<m;k++)b.box(x-w/2+k*w/m,y1-4.9,.11,.06,4.1,.06,'#d8d6cc');b.box(x,y1-3,.11,w,.07,.06,'#d8d6cc');
    if(y1-lo>14){b.box(x,lo+7.2,.12,w+.1,.35,.24,CON,'stone');b.box(x,lo+8.3,.04,w-.5,1.5,.1,'#45565e','glass');b.box(x,lo+1.5,.05,Math.min(w-.4,3.4),2.9,.12,i%3?'#58646a':'#8b3a2c','metal')}}})}
  // stair towers on the car-park side
  for(const[x,z]of[[-57.2,-4.6],[-58,-13.1]])b.box(x,-3,z,4.4,15.6,4.2,CON,'stone').box(x-2.24,2,z,.06,9.6,1.1,'#45565e','glass').box(x,12.6,z,4.8,.25,4.6,'#8c8a80','stone');
  // foyer front to Wallisellenstrasse: doors, canopy, name
  const front=walls('halle').filter(s=>s.z>69&&s.l>20&&Math.cos(s.ry)>.8).sort((p,q)=>q.l-p.l)[0];
  if(front)each(b,front,(l,y0,y1)=>{const g=T(front.x,front.z+2);b.box(0,g+3.6,1.7,l*.62,.3,3.3,WHITE).box(0,g+3.52,1.7,l*.6,.06,2.6,'#ffe3b0','glow');
   for(let i=0;i<12;i++)b.box((i-5.5)*3,g,.3,2.1,2.7,.12,'#22282b').box((i-5.5)*3,g+.1,.38,1.9,2.5,.05,'#5b7078','glass').box((i-5.5)*3,g+1.05,.44,.06,.4,.08,STEEL,'metal');
   b.text('HALLENSTADION',-l*.12,y1-.85,.32,{size:1.35,color:'#1d2226',glow:0});
   b.text('Hallenstadion Zürich',l*.18,g+3.75,3.42,{size:.26,color:'#22282b'})});
  const west=walls('halle').filter(s=>s.x<-20&&s.z>0&&s.z<51&&s.l>9&&s.y1>17&&Math.sin(s.ry)<-.3).sort((p,q)=>q.l-p.l)[0];
  if(west)each(b,west,(l,y0,y1)=>b.text('HALLENSTADION',0,y1-7,.62,{size:Math.min(1.7,l*.085),color:'#f4f1e6',bg:'#8b2f24'}));
  // --- Messe Zürich, halls 1 to 7: metal and glass, the high glass roof over the forecourt on thin columns
  shape(b,'messe',()=>['#b3bbbd','paint'],(x,y,z,n)=>z>41.3?['#7f9ea1','glass']:y>26.2&&z>23?['#5f8f93','glass']:y>27.3?['#59666c','metal']:['#6d5a45','matte']);
  for(const s of walls('messe')){const h=s.y1-s.y0;if(h<8||s.l<9)continue;each(b,s,(l,y0,y1)=>{const g=Math.max(y0,T(s.x,s.z)),n=Math.round(l/6),south=Math.cos(s.ry)>.8;
   if(y1-g<6)return;
   if(south){b.box(0,g,.06,l-.4,y1-g-.8,.12,'#54707a','glass');for(let i=0;i<=n*2;i++)b.box(-l/2+i*l/n/2,g,.16,.09,y1-g-.8,.2,'#d5dadb');for(let y=g+3.3;y<y1-1;y+=3.3)b.box(0,y,.15,l,.12,.16,'#d5dadb');
    if(s.y0<5){for(let i=0;i<8;i++)b.box((i-3.5)*l/9,g,.4,4.2,2.9,.7,'#e4e6e4').box((i-3.5)*l/9,g+.05,.78,3.6,2.5,.05,'#3e5560','glass')}}
   else{for(let i=0;i<=n;i++)b.box(-l/2+i*l/n,g,.12,.16,y1-g,.24,'#8f999d','metal');for(let y=g+1.6;y<y1-1;y+=1.6)b.box(0,y,.02,l,.05,.08,'#8d979a');
    b.box(0,y1-3.1,.07,l-.5,1.9,.14,'#4c626b','glass');for(let i=1;i<n;i+=4)b.box(-l/2+(i+.5)*l/n,g,.06,4.6,4.6,.14,'#5e6a70','metal')}
   b.box(0,y1-.2,.1,l,.35,.3,'#d5dadb')})}
  for(let i=0;i<=10;i++){const x=72.5+i*11.4,z=63-i*.42,g=T(x,z);b.cyl(x,g-.5,z,.2,.2,19.2-g,'#dfe3e3','paint',10);b.tube([[x,18.7,z],[x-.3,19,z-22]],.16,'#dfe3e3','paint',6);for(const s of[-1,1])b.tube([[x,15.6,z],[x+s*2.6,18.8,z-.2]],.08,'#dfe3e3','paint',5)}
  b.at(129,15.2,41.9,.035,()=>b.text('MESSE ZÜRICH',0,0,.35,{size:2.1,color:'#ffffff',glow:0}));
  for(let i=0;i<5;i++){const x=82+i*21,z=68.5,g=T(x,z);b.cyl(x,g-.3,z,.07,.05,9.3,'#cfd4d6','metal',8);b.box(x+.62,g+4.6,z,1.1,4,.03,['#c5281c','#1f5fa8','#f2f2ee','#1f5fa8','#c5281c'][i])}
  // --- hall 9 along the tram stop
  shape(b,'halle9',()=>['#a9afae','paint'],()=>['#8b8b83','matte']);
  for(const s of walls('halle9')){if(s.l<6)continue;each(b,s,(l,y0,y1)=>{const g=Math.max(y0,T(s.x,s.z));if(y1-g<3)return;const n=Math.round(l/5);b.box(0,y1-2.5,.05,l-.6,1.6,.1,'#475a62','glass');for(let i=0;i<=n;i++)b.box(-l/2+i*l/n,g,.1,.22,y1-g,.2,'#7d8688','metal');for(let i=1;i<n;i+=3)b.box(-l/2+(i+.5)*l/n,g,.06,3.6,3.6,.12,'#60707a','metal')})}
  // --- Theater 11: a dark folded steel box, glowing foyer at its foot
  shape(b,'theater',()=>['#3f4142','metal'],(x,y,z)=>z>86&&y<26?['#69713f','matte']:['#6a6b66','matte']);
  for(const s of walls('theater')){const h=s.y1-s.y0;if(s.l<5||h<3)continue;each(b,s,(l,y0,y1)=>{const g=Math.max(y0,T(s.x,s.z));const n=Math.round(l/.9),low=y0<3&&(s.x>-150||s.z>85),f=low?g+4.6:g;
   if(y1-f>1)for(let i=0;i<n;i++)b.box(-l/2+(i+.5)*l/n,f,.06,l/n*.45,y1-f,.13,'#2f3132','metal');
   if(low){b.box(0,g,.06,l-.6,4.3,.12,'#8a5548','glass');for(let i=0;i<=n/3;i++)b.box(-l/2+.3+i*(l-.6)/Math.floor(n/3),g,.14,.09,4.3,.12,'#1c1e1f');b.box(0,g+4.3,.3,l,.3,.7,'#1c1e1f').box(0,g+4.22,.35,l-1,.05,.3,'#ffb27a','glow')}})}
  const th=walls('theater').filter(s=>s.x>-150&&s.l>20&&s.y1>8).sort((p,q)=>q.l-p.l)[0];
  if(th)each(b,th,(l,y0,y1)=>b.text('THEATER 11',0,Math.min(y1-2.2,9.5),.45,{size:2.2,color:'#fff4e2',glow:0}));
  // --- the round forecourt with its curved benches
  const ring=(r,n=40)=>[...Array(n)].map((_,i)=>[-82+Math.sin(i/n*6.2832)*r,67+Math.cos(i/n*6.2832)*r]);
  drape(b,ring(18.5),T,.07,'#77767a','matte',8);drape(b,ring(4.8,28),T,.16,'#3f9a78','paint',3);
  for(let i=0;i<9;i++){const a=2.2+i*.24,x=-82+Math.sin(a)*15,z=67+Math.cos(a)*15;b.at(x,T(x,z),z,a,()=>b.box(0,0,0,3.4,.46,.55,CON,'stone').box(0,.46,0,3.4,.06,.6,'#8a6a45','wood'))}
  b.at(-82,T(-82,67)+.1,67,()=>{b.cyl(0,0,0,.09,.07,3.4,'#e8e4d8','paint',8);b.cone(0,2.7,0,2.7,.9,'#e8a52a','matte',10);b.ring(5,2,()=>b.cyl(0,0,0,.3,.3,.45,'#f0ede2','paint',10))});
  const o=b.build();o.traverse(m=>{if(m.isMesh&&m.material.map){m.material.emissive.set('#fff');m.material.emissiveMap=m.material.map;m.material.emissiveIntensity=0;(o.userData.signs??=[]).push(m.material)}});return o},
 update(dt,ctx,o){const n=o.userData.U??=ctx.kit?.U;const v=n?n.night.value:(ctx.time.hour<7||ctx.time.hour>19?1:0);for(const m of o.userData.signs||[])m.emissiveIntensity=v*1.1}};
