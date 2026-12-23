// VBZ "Tram 2000": Be 4/6 (cars 2001-2098, two bodies on three bogies, 21.4 m) with a Be 2/4 "Pony" (2401-2435, 15.4 m) coupled behind.
// 2.20 m wide, 3.6 m high over the roof gear, high floor with steps behind folding doors, all doors on the right, tapered ends.
// Sections: a = front body, b = rear body (carries the bogie under the joint), c = Pony. Origin = middle of the section on the rail top, front towards -z.
// Variant = line; use the same variant for every section of one tram.
const LINES=[['7','Wollishofen',2057,2403,'#111111','#fff'],['9','Hirzenbach',2071,2412,'#54308a','#fff'],['13','Frankental',2034,2419,'#ffd500','#111'],['14','Triemli',2088,2427,'#1ba0dc','#fff'],['7','Stettbach',2063,2408,'#111111','#fff'],['9','Heuried',2079,2415,'#54308a','#fff'],['13','Albisgütli',2042,2422,'#ffd500','#111'],['14','Seebach',2095,2431,'#1ba0dc','#fff']];
const LEN={a:10.7,b:10.7,c:15.4},BODY=10.15,PONY=7.5;
const BLUE='#0d53a6',WHITE='#eff1ef',BLACK='#101417',DARK='#25292c',GREY='#a3a9ab',TINT='#1b2a30',STEEL='#bfc5c7',YEL='#e8b92c',LINE='#08386f';
const BELT=1.5,W0=1.6,W1=2.62,SILL=.32,FLOOR=.86;
const ip=(t,v,k)=>{let i=1;while(i<t.length-1&&v>t[i][0])i++;const a=t[i-1],b=t[i],f=Math.min(1,Math.max(0,(v-a[0])/(b[0]-a[0])));return a[k]+(b[k]-a[k])*f};
// height -> [half width, how far the end leans back]
const PROF=[[.2,1.06,.1],[.75,1.1,0],[1.5,1.1,0],[2.75,1.035,.17],[2.95,.97,.24],[3.1,.8,.36]],PB=PROF.map(p=>p[0]);
// way round the end: u 0 = middle of the front, 1 = behind the corner -> [share of the width, distance from the tip]
const PLAN=[[0,0,0],[.5,.5,.035],[.8,.79,.11],[1,.88,.3]],UB=[.5,.8,1,1.45,3.3];
const U=e=>e+.7; // position on the flank (metres from the tip) -> u
let T3,inside;

function builder(kit){T3=kit.THREE;const B=new kit.Builder(),dec={pos:[],nor:[],uv:[]};
 B.tube=(pts,r,col,mat,seg=5)=>{const up=new T3.Vector3(0,1,0);for(let i=1;i<pts.length;i++){const a=new T3.Vector3(...pts[i-1]),b=new T3.Vector3(...pts[i]),d=b.clone().sub(a),l=d.length();if(l<1e-4)continue;B.geo(new T3.CylinderGeometry(r,r,l,seg,1,true),col,mat,new T3.Matrix4().compose(a.add(b).multiplyScalar(.5),new T3.Quaternion().setFromUnitVectors(up,d.normalize()),new T3.Vector3(1,1,1)))}return B};
 /** quad A,B (bottom) B1,A1 (top), turned so that it is seen from the side the vector n points to */
 const quad=(A,C,C1,A1,n,col,mat)=>{const r=(C[0]-A[0])*n[2]-(C[2]-A[2])*n[0];if(r<0)[A,C,C1,A1]=[C,A,A1,C1];B.face([A,C,C1,A1],col,mat)};
 const decal=(A,C,C1,A1,n,[x,y,w,h])=>{if((C[0]-A[0])*n[2]-(C[2]-A[2])*n[0]<0)[A,C,C1,A1]=[C,A,A1,C1];const l=Math.hypot(...n);for(const[p,u,v]of[[A,0,1],[C,1,1],[C1,1,0],[A,0,1],[C1,1,0],[A1,0,0]]){dec.pos.push(...p);dec.nor.push(...n.map(q=>q/l));dec.uv.push((x+u*w)/1024,1-(y+v*h)/1024)}};
 return{B,dec,quad,decal}}

/** one end with its flanks. k=+1: tip at -z (front), k=-1: tip at +z. tip = z of the tip, L = length */
function half(T,k,tip,L,o){const{B,quad,decal}=T;
 const pt=(s,u,y,out=0)=>{const w=ip(PROF,y,1),r=ip(PROF,y,2),e=u<=1?ip(PLAN,u,2):.3+u-1,xf=u<=1?ip(PLAN,u,1):.88+.12*Math.min(1,(e-.3)/2.3),lean=u<=1?1:Math.max(0,1-(u-1)/.45),nx=u<.5?0:Math.min(1,(u-.5)/.45),nz=u<1?1-nx*.5:0;return[s*(xf*w+out*nx),y,tip+k*(e+r*lean-out*nz)]};
 const nrm=(s,u,i)=>{const f=u<.5?.1:u<.8?.6:u<1?2:9;return[s*f*(i?-1:1),0,-k*(u<1?1:0)*(i?-1:1)]};
 const cut=(a,b,t)=>[a,...t.filter(q=>q>a+1e-4&&q<b-1e-4),b];
 const pan=(s,u0,u1,y0,y1,col,mat,out=0,inn=false)=>{const us=cut(u0,u1,UB),ys=cut(y0,y1,PB);for(let i=1;i<us.length;i++)for(let j=1;j<ys.length;j++){const a=us[i-1],b=us[i],c=ys[j-1],d=ys[j];quad(pt(s,a,c,out),pt(s,b,c,out),pt(s,b,d,out),pt(s,a,d,out),nrm(s,(a+b)/2,inn),col,mat)}};
 const sign=(s,u0,u1,y0,y1,uv,out=.012)=>decal(pt(s,u0,y0,out),pt(s,u1,y0,out),pt(s,u1,y1,out),pt(s,u0,y1,out),nrm(s,(u0+u1)/2),uv);
 /** sign across the middle of the end */
 const front=(w,y0,y1,uv,out=.014)=>{const ue=ip([[0,0],[.5,.5],[.79,.8],[.88,1]],w/2/ip(PROF,(y0+y1)/2,1),1),fe=ip(PLAN,ue,1),us=cut(0,ue,UB),ys=cut(y0,y1,PB);for(const s of[-1,1])for(let i=1;i<us.length;i++)for(let j=1;j<ys.length;j++){const[a,b]=[us[i-1],us[i]],[c,d]=[ys[j-1],ys[j]],f=u=>.5-.5*ip(PLAN,u,1)/fe*s*k,l=Math.min(f(a),f(b)),r=Math.max(f(a),f(b));decal(pt(s,a,c,out),pt(s,b,c,out),pt(s,b,d,out),pt(s,a,d,out),[0,0,-k],[uv[0]+l*uv[2],uv[1]+(y1-d)/(y1-y0)*uv[3],(r-l)*uv[2],(d-c)/(y1-y0)*uv[3]])}};
 const glass=(s,a,b,y0,y1,tilt)=>{const r=.035,q=(c,d,e,f)=>pan(s,c,d,e,f,BLACK,'matte');q(a,b,y0,y0+r);q(a,b,y1-r,y1);q(a,a+r,y0+r,y1-r);q(b-r,b,y0+r,y1-r);pan(s,a+r,b-r,y0+r,y1-r,TINT,'pane',-.012);
  // rounded corners of the rubber frame
  const c=.085,A=a+r,D=b-r,E=y0+r,F=y1-r;for(const[x,y,dx,dy]of[[A,E,c,c],[D,E,-c,c],[A,F,c,-c],[D,F,-c,-c]]){const t=[pt(s,x,y),pt(s,x+dx,y),pt(s,x,y+dy)];const flip=(dx*dy>0)===(s*k>0);B.face(flip?[t[0],t[2],t[1]]:t,BLACK,'matte')}
  if(tilt){pan(s,a+r,b-r,2.29,2.325,BLACK,'matte',.004);pan(s,(a+b)/2-.06,(a+b)/2+.06,2.335,2.355,STEEL,'metal',.012)}};
 // ---- flanks
 for(const s of[-1,1]){const list=(s>0?o.right:o.left).map(([a,b,t])=>[U(a),U(b),t]),end=U(L),bog=o.bogies.map(([a,b])=>[U(a),U(b)]);let u=1;const seg=[];for(const q of list){if(q[0]>u+1e-3)seg.push([u,q[0],'post']);seg.push(q);u=q[1]}if(u<end-1e-3)seg.push([u,end,'post']);
  pan(s,1,end,2.76,3.1,WHITE,'paint');pan(s,1,end,2.745,2.76,STEEL,'metal',.012);
  for(const[a,b,t]of seg){
   if(t==='door'){const n=b-a>1?4:2,w=(b-a)/n;pan(s,a,b,2.68,2.745,WHITE,'paint');
    for(let i=0;i<n;i++){const p=a+i*w+.008,q=p+w-.016,x=i%2?[-.02,-.055]:[-.055,-.02],P=(uu,y)=>pt(s,uu,y,x[0]+(x[1]-x[0])*(uu-p)/(q-p)),Q=(c,d,y0,y1,col,mat)=>quad(P(c,y0),P(d,y0),P(d,y1),P(c,y1),[s,0,0],col,mat),f=.05;
     Q(p,q,.4,.72,BLUE,'paint');Q(p,q,2.56,2.68,WHITE,'paint');for(const[g,h]of[[p,p+f],[q-f,q]]){Q(g,h,.72,BELT,BLUE,'paint');Q(g,h,BELT,2.56,WHITE,'paint')}Q(p+f,q-f,.72,2.56,TINT,'pane');Q(p+f,q-f,.72,.75,BLACK,'matte');Q(p+f,q-f,2.53,2.56,BLACK,'matte')}
    for(let i=1;i<n;i+=2)pan(s,a+i*w-.012,a+i*w+.012,.4,2.68,'#3b4043','matte',-.023);for(let i=0;i<=n;i+=2){const c=a+i*w;pan(s,Math.max(a,c-.018),Math.min(b,c+.018),.4,2.68,BLACK,'matte',i&&i<n?-.018:-.004)}
    // sill, two steps up to the floor, yellow edges and grab rails
    const z=pt(s,(a+b)/2,1)[2],X=pt(s,(a+b)/2,.4)[0];pan(s,a,b,SILL,.4,STEEL,'metal',.01);
    for(const[y,d]of[[.4,.14],[.63,.42]]){B.box(X-s*(d+.12),y-.04,z,.34,.04,b-a,'#4b5155','inside').box(X-s*(d-.04),y,z,.03,.008,b-a,YEL,'inside').box(X-s*(d+.29),y,z,.02,.23,b-a,'#6d7477','inside')}
    for(const c of[a+.05,b-.05]){const p=pt(s,c,1.2,-.16);B.tube([[p[0],.75,p[2]],[p[0],2.3,p[2]]],.017,YEL,'inside',4)}B.box(X-s*.2,2.6,z,.08,.04,b-a-.1,'#fff1d2','light');continue}
   // skirt, cut out over the wheels
   for(const[c,d]of(()=>{const r=[a,b];for(const g of bog)for(const x of g)if(x>a&&x<b)r.push(x);r.sort((x,y)=>x-y);return r.slice(1).map((x,i)=>[r[i],x])})()){const m=(c+d)/2,w=bog.some(g=>m>g[0]&&m<g[1]),lo=w?.66:SILL+.05;pan(s,c,d,lo,BELT,BLUE,'paint');pan(s,c,d,lo-.05,lo,DARK,'matte',.008)}
   pan(s,a,b,FLOOR,BELT,'#c6c8c2','inside',-.05,true);
   if(t==='win'||t==='cab'){const y0=t==='cab'?1.5:W0;if(y0>BELT)pan(s,a,b,BELT,y0,WHITE,'paint');glass(s,a,b,y0,W1,t==='win');pan(s,a,b,W1,2.745,WHITE,'paint')}
   else{pan(s,a,b,BELT,2.745,WHITE,'paint');pan(s,a,b,BELT,2.745,'#dcdcd4','inside',-.05,true)}
   if(b-a>1.1){pan(s,b-.014,b,.7,BELT,LINE,'matte',.003)}}
  pan(s,1,end,BELT-.012,BELT+.012,STEEL,'metal',.006);
  // ---- half of the end
  pan(s,0,1,SILL,1.4,BLUE,'paint');pan(s,.8,1,1.4,BELT,BLUE,'paint');pan(s,.8,1,BELT,2.95,WHITE,'paint');pan(s,0,.8,1.4,1.44,BLACK,'matte');pan(s,0,.76,1.44,2.56,TINT,'pane',-.01);pan(s,.76,.8,1.44,2.6,BLACK,'matte');pan(s,0,.76,2.56,2.6,BLACK,'matte');
  pan(s,0,.8,2.6,2.92,BLACK,'paint');pan(s,0,.8,2.92,2.95,WHITE,'paint');pan(s,0,1,2.95,3.1,WHITE,'paint');pan(s,0,.8,1.1,1.44,o.cab?'#363b3e':'#c6c8c2','inside',-.06,true);pan(s,.8,1,FLOOR,2.9,'#c9cac4','inside',-.05,true);
  // rubber buffer, its ribs wrap round the corners
  pan(s,0,1,.46,.68,'#1a1d1f','matte',.07);quad(pt(s,0,.68,.07),pt(s,.8,.68,.07),pt(s,.8,.68),pt(s,0,.68),[0,0,-k],'#2a2e30','matte');quad(pt(s,.8,.68,.07),pt(s,1,.68,.07),pt(s,1,.68),pt(s,.8,.68),[s,0,-k],'#2a2e30','matte');
  for(let i=0;i<4;i++){const y=.48+i*.05;pan(s,.62,1,y,y+.022,'#3b4043','matte',.088)}for(let i=0;i<6;i++){const y=.76+i*.075;pan(s,.86,.985,y,y+.03,LINE,'matte',.006);pan(s,.86,.985,y+.03,y+.04,'#3f7cc4','paint',.01)}
  // lamps in a black bezel
  pan(s,.4,.74,.8,1.02,'#0c0f11','matte',.012);const lamp=(u,r,col,mat)=>{const p=pt(s,u,.91,.013);B.at(p[0],p[1],p[2],k>0?Math.PI:0,()=>{B.geo(new T3.CylinderGeometry(r+.012,r+.012,.03,14).rotateX(Math.PI/2),STEEL,'metal').geo(new T3.SphereGeometry(r,12,2,0,7,0,Math.PI/2).rotateX(Math.PI/2).scale(1,1,.35).translate(0,0,.014),col,mat)})};
  if(o.lead){lamp(.475,.075,'#fff4dc','light');lamp(.645,.075,'#e9e4d6','glow')}else if(k<0){lamp(.475,.075,'#e01414','light');lamp(.645,.075,o.last?'#ff2a1a':'#7d0d0d',o.last?'light':'paint')}else{lamp(.475,.075,'#c9ced0','glass');lamp(.645,.075,'#c9ced0','glass')}
  pan(s,.755,.84,.82,1,'#c25f0c','paint',.014);
  // foot step and grab bar under the windscreen, mirror
  B.tube([pt(s,.3,1.3,.01),pt(s,.32,1.3,.06),pt(s,.7,1.3,.06),pt(s,.72,1.3,.01)],.012,STEEL,'metal',4);
  if(o.cab||o.last){const m=pt(s,1.12,2.45);B.tube([m,[m[0]+s*.17,2.5,m[2]-k*.16]],.014,BLACK,'paint',4).box(m[0]+s*.18,2.12,m[2]-k*.17,.15,.36,.05,BLACK,'paint').box(m[0]+s*.18,2.14,m[2]-k*.142,.125,.32,.01,'#aebac0','metal')}
  if(!s||s>0)B.tube([pt(-1,.1,1.43,.03),pt(1,.16,2.3,.03)],.011,'#0b0d0e','matte',4),B.tube([pt(1,.05,1.6,.022),pt(1,.36,2.44,.022)],.013,'#0b0d0e','matte',4);
  // roof skin
  const us=[0,.5,.8,1,1.45,3.3,end];for(let i=1;i<us.length;i++){const a=pt(s,us[i-1],3.1),b=pt(s,us[i],3.1),A=[0,3.19,a[2]+k*(i<4?.12:0)],C=[0,3.19,b[2]+k*(i<3?.12:0)];const q=(s*k>0)?[a,A,C,b]:[a,b,C,A];const v=new T3.Vector3(...q[1]).sub(new T3.Vector3(...q[0])).cross(new T3.Vector3(...q[2]).sub(new T3.Vector3(...q[0])));B.face(v.y>0?q:q.reverse(),i<4?WHITE:'#c9cecd','paint')}
  // edge at the open end
  if(o.joint)for(let i=1;i<PB.length;i++){const a=pt(s,end,Math.max(SILL,PB[i-1])),b=pt(s,end,PB[i]),n=(p,d)=>[Math.max(0,p[0]*s-d)*s,p[1],p[2]];quad(a,n(a,.14),n(b,.14),b,[0,0,k],DARK,'matte')}
 }
 front(1.5,2.625,2.9,o.num?[0,560,1024,168]:[0,0,1024,168]);front(.46,1.08,1.25,[180,o.pony?450:330,256,100],.016);
 // coupler with its electric contact box
 const z=d=>tip+k*d;B.box(0,.4,z(.12),.18,.16,.5,'#33373a','metal').box(0,.36,z(-.12),.32,.24,.1,'#55595b','metal').box(0,.6,z(-.11),.24,.08,.12,'#22262a','matte');
 if(o.cab){// desk, driver, partition
  B.box(0,FLOOR,z(.62),1.45,.5,.4,'#33383b','inside').box(0,1.36,z(.62),1.5,.05,.5,'#24282a','inside').box(.35,1.41,z(.6),.26,.16,.05,'#14181a','inside').box(.35,1.42,z(.63),.22,.12,.01,'#69b4dc','light');
  B.box(-.18,FLOOR,z(1.4),.14,.4,.14,'#222','inside').box(-.18,1.22,z(1.4),.46,.1,.46,'#2c3f63','inside').box(-.18,1.32,z(1.62),.44,.66,.08,'#2c3f63','inside');person(B,-.18,1.32,z(1.42),'#1d3560','#c99676','#3a2a20',true,k<0?Math.PI:0);
  B.box(-.45,FLOOR,z(1.92),1.15,.95,.04,'#b48f5c','inside').box(-.45,1.81,z(1.92),1.1,.8,.02,TINT,'pane').box(.13,FLOOR,z(1.92),.04,1.8,.05,GREY,'inside')}
 return{pt,sign,z}}

function person(B,x,y,z,coat,skin,hair,drive,ry=0){B.at(x,y,z,ry,()=>{B.geo(new T3.CylinderGeometry(.13,.19,.54,7,1,true).scale(1,1,.72).translate(0,.27,0),coat,'inside').geo(new T3.SphereGeometry(.105,7,5).scale(.88,1.15,1).translate(0,.7,0),skin,'inside').geo(new T3.SphereGeometry(.112,7,2,0,7,0,1.55).scale(.95,1.1,1).rotateX(.55).translate(0,.72,.014),hair,'inside');
 for(const s of[-1,1]){B.tube([[s*.18,.46,0],[s*.23,.24,-.1],[s*.13,drive?.22:.12,-.42]],.045,coat,'inside',4);if(drive)B.tube([[s*.09,.05,0],[s*.1,.04,-.4],[s*.1,-.36,-.42]],.062,'#2a2e38','inside',4)}})}
/** moulded wooden seat shell on a foot */
function seat(B,x,z,d){B.box(x,FLOOR+.4,z,.42,.05,.42,'#b27a43','inside');B.at(x,FLOOR+.42,z-d*.2,0,()=>B.box(0,0,0,.42,.5,.04,'#b27a43','inside').box(0,.52,0,.3,.03,.03,STEEL,'inside'),1,-d*.14)}
/** two axles with frame, springs and rail brake */
function bogie(B,z){const w=.93;for(const s of[-1,1]){for(const e of[-w,w]){B.at(s*.5,.33,z+e,0,()=>B.geo(new T3.CylinderGeometry(.33,.33,.1,14).rotateZ(Math.PI/2),'#77736d','metal').geo(new T3.CylinderGeometry(.24,.24,.112,9).rotateZ(Math.PI/2),'#34383a').geo(new T3.CylinderGeometry(.09,.11,.4,6,1,true).rotateZ(-s*Math.PI/2).translate(s*.18,0,0),'#4c5153'));B.box(s*.8,.2,z+e,.16,.24,.26,'#2b2f31')}
  B.box(s*.8,.4,z,.13,.15,2.3,'#303538').box(s*.5,.05,z,.07,.1,.9,'#5a5550','metal').box(s*.8,.24,z,.18,.18,.5,'#26292b');for(const e of[-.32,.32])B.cyl(s*.8,.54,z+e,.075,.075,.14,'#1a1c1e','matte',8)}
 B.box(0,.3,z,1.1,.3,.5,'#232628').box(0,.3,z-w,.95,.1,.1,'#3a3e40').box(0,.3,z+w,.95,.1,.1,'#3a3e40')}
function pantograph(B,z){const y=3.46,R='#8f2f26';for(const s of[-1,1])for(const e of[-.5,.5])B.cyl(s*.42,3.16,z+e,.055,.045,.3,'#8c4a35','paint',8);for(const e of[-.5,.5])B.box(0,y,z+e,.95,.05,.06,DARK,'metal');for(const s of[-1,1])B.box(s*.42,y,z,.05,.05,1.05,DARK,'metal').tube([[s*.34,y+.05,z+.45],[s*.12,4.5,z-.72]],.03,R,'paint').tube([[s*.12,4.5,z-.72],[s*.3,5.42,z+.12]],.02,R,'paint');
 B.tube([[0,y+.05,z+.2],[0,4.42,z-.68]],.016,DARK,'metal').box(0,4.47,z-.72,.36,.05,.05,R,'paint');for(const e of[0,.26])B.tube([[-.82,5.33,z+e],[-.6,5.48,z+e],[.6,5.48,z+e],[.82,5.33,z+e]],.022,'#3a3d3f','metal');for(const s of[-1,1])B.box(s*.3,5.42,z+.13,.03,.03,.3,DARK,'metal')}
/** ribbed resistor or converter box on the roof */
function roofBox(B,z,w,d,h,vent){B.box(0,3.16,z,w-.2,.08,d-.2,DARK).box(0,3.22,z,w,h,d,'#b3b9ba','paint').box(0,3.22+h,z,w+.05,.025,d+.05,'#c6cbcb','paint');if(vent){const n=Math.floor(d/.16);for(const s of[-1,1])for(let i=0;i<n;i++)B.at(s*(w/2+.004),0,z-d/2+.1+i*.16,s*Math.PI/2,()=>B.face([[-.035,3.26,0],[.035,3.26,0],[.035,3.18+h,0],[-.035,3.18+h,0]],'#4e5558'))}}
function bellows(T,z,d,len){const n=8,st=len/n;for(let i=0;i<n;i++){const a=z+d*st*i,b=a+d*st,x=i%2?-.11:-.03,y=i%2?-.03:-.11;for(const s of[-1,1]){const P=(v,o,q)=>[s*(ip(PROF,v,1)+o),v-.04,q];for(const[c,e]of[[.42,1.5],[1.5,2.75],[2.75,3.1]])T.quad(P(c,x,a),P(c,y,b),P(e,y,b),P(e,x,a),[s,0,d*.001],i%2?'#2b2f31':'#3a3f42','matte');
  const p=P(3.1,x,a),q=P(3.1,y,b),f=[p,q,[0,3.1,b],[0,3.1,a]];T.B.face(s*d>0?f.reverse():f,'#33383a','matte')}}for(const s of[-1,1])T.quad([s*.9,FLOOR,z],[s*.9,FLOOR,z+d*len],[s*.9,2.9,z+d*len],[s*.9,2.9,z],[-s,0,0],'#6e7577','inside');T.B.box(0,FLOOR-.06,z+d*len/2,1.8,.06,len,'#4c5256','inside')}

const sheets=new Map();
/** lettering of one line: lit blinds, car numbers, coat of arms */
function sheet(v){if(sheets.has(v))return sheets.get(v);const[no,to,car,pony,bg,fg]=LINES[v],mk=()=>{const c=document.createElement('canvas');c.width=c.height=1024;return c},c=mk(),e=mk(),g=c.getContext('2d'),h=e.getContext('2d'),F='"Helvetica Neue",Arial,sans-serif';h.fillRect(0,0,1024,1024);
 for(const q of[g,h]){q.textBaseline='middle';const box=(x,y,w,H,f)=>{q.fillStyle='#e8e8e0';q.fillRect(x,y,w,H);q.fillStyle=bg;q.fillRect(x+5,y+5,w-10,H-10);q.fillStyle=fg;q.textAlign='center';q.font=`700 ${f}px ${F}`;q.fillText(no,x+w/2,y+H/2+f*.05,w-20)};
  for(const[y,H,f,w]of[[0,168,118,232],[180,140,100,190]]){q.fillStyle='#0a0c0d';q.fillRect(0,y,1024,H);box(6,y+6,w,H-12,f*1.28);q.fillStyle='#fbf6e4';q.textAlign='left';q.font=`700 ${f}px ${F}`;q.fillText(to,w+36,y+H/2+f*.05,970-w)}
  q.fillStyle='#0a0c0d';q.fillRect(0,560,1024,168);box(396,566,232,156,150);box(0,330,160,160,130)}
 g.fillStyle='#fff';g.textAlign='center';g.font=`700 96px ${F}`;g.fillText(car,308,384);g.fillText(pony,308,504);
 const x=456,y=336,s=92;g.save();g.beginPath();g.moveTo(x,y);g.lineTo(x+s,y);g.lineTo(x+s,y+s*.62);g.quadraticCurveTo(x+s*.95,y+s*1.02,x+s/2,y+s*1.2);g.quadraticCurveTo(x+s*.05,y+s*1.02,x,y+s*.62);g.closePath();g.fillStyle='#fff';g.fill();g.save();g.clip();g.fillStyle='#1a7bd0';g.beginPath();g.moveTo(x,y);g.lineTo(x+s,y+s*1.2);g.lineTo(x,y+s*1.2);g.fill();g.restore();g.strokeStyle='#fff';g.lineWidth=6;g.stroke();g.restore();
 g.textAlign='left';g.font=`700 100px ${F}`;g.fillText('VBZ',576,394);g.font=`700 76px ${F}`;g.fillText('Züri-Linie',576,474,440);
 const t=q=>{const m=new T3.CanvasTexture(q);m.colorSpace=T3.SRGBColorSpace;m.anisotropy=8;return m},m=new T3.MeshStandardMaterial({map:t(c),alphaTest:.4,roughness:.4,emissive:'#ffffff',emissiveMap:t(e),emissiveIntensity:.75,polygonOffset:true,polygonOffsetFactor:-2});sheets.set(v,m);return m}

function make(kit,name,variant=0){const w=name.slice(-1),T=builder(kit),{B}=T,R=kit.rng('tram2000'+w),coats=['#7a2f36','#2f4d42','#c7b38a','#39404f','#6d6a75','#b4552d'];
 const run=(z0,z1)=>{const l=z1-z0,m=(z0+z1)/2;B.box(0,FLOOR-.08,m,1.25,.08,l,'#565c5f','inside').box(0,2.86,m,1.7,.03,l,'#e9e8e0','inside').box(0,.5,m,1.3,.26,l-1,'#1d2022');for(const s of[-1,1])B.box(s*.42,2.82,m,.13,.035,l-.5,'#fff0d0','light').tube([[s*.62,2.3,z0+.3],[s*.62,2.3,z1-.3]],.014,STEEL,'inside',4)};
 // floor beside the aisle, left free where the steps are
 const side=(s,l)=>{for(const[a,b]of l)B.box(s*.775,FLOOR-.08,(a+b)/2,.33,.08,Math.abs(b-a),'#565c5f','inside')};
 const seats=(s,l,d=1)=>{for(const z of l){seat(B,s*.78,z,-d);if(s<0)seat(B,-.34,z,-d);if(R()<.45)person(B,s*.78,FLOOR+.45,z,coats[R()*6|0],['#d6a583','#8a5a3e','#c28e6c'][R()*3|0],['#2a201b','#6b4a2c','#b9b2a6'][R()*3|0],false,d<0?Math.PI:0)}};
 const poles=l=>{for(const[x,z]of l)B.tube([[x,FLOOR,z],[x,2.86,z]],.018,YEL,'inside',5)};
 const D1=[.78,1.9,'door'],long=[[1.98,3.28,'win'],[3.36,4.56,'win'],[4.64,5.84,'win'],[5.92,7.24,'door'],[7.32,8.64,'win'],[8.72,10.04,'win']],lft=[[1.98,3.3,'win'],[3.38,4.7,'win'],[4.78,6.1,'win'],[6.18,7.5,'win'],[7.58,8.74,'win'],[8.82,10.04,'win']];
 if(w!=='c'){const f=w==='a',k=f?1:-1,tip=-5.15*k,h=half(T,k,tip,BODY,{lead:f,cab:f,num:!f,joint:true,right:[D1,...long],left:[[.8,1.9,'cab'],...lft],bogies:[[2.45,5.05],[9.1,11]]}),z=h.z;
  const span=(a,b)=>[z(a),z(b)].sort((x,y)=>x-y);run(...span(.55,BODY));side(-1,[span(.75,BODY)]);side(1,[span(2.0,5.86),span(7.3,BODY)]);
  bogie(B,z(3.75));if(!f)bogie(B,-5.35);bellows(T,z(BODY),k,.35);
  seats(-1,[2.5,3.3,4.1,4.9,5.7,6.6,7.5,8.4,9.3].slice(f?0:0).map(z),k);seats(1,[2.5,3.3,4.1,4.9,7.9,8.7,9.5].map(z),k);poles([[.25,z(2.05)],[.3,z(5.8)],[.3,z(7.35)],[.0,z(6.58)]]);
  h.sign(1,U(7.42),U(8.54),2.36,2.535,[0,180,1024,140],.004);h.sign(-1,U(f?2.02:6.3),U(f?2.24:6.52),2.35,2.57,[0,330,160,160],.004);
  h.sign(1,U(3.0),U(4.5),.98,1.36,[440,325,584,190]);h.sign(-1,U(3.0),U(4.5),.98,1.36,[440,325,584,190]);for(const s of[-1,1])h.sign(s,U(9.0),U(9.5),1.12,1.31,[180,330,256,100]);
  if(f){pantograph(B,z(4.1));roofBox(B,z(6.4),1.25,1.7,.24,1);roofBox(B,z(8.4),1.3,1.5,.2)}else{roofBox(B,z(8.2),1.25,2,.24,1);roofBox(B,z(5.6),1.25,1.7,.24,1);roofBox(B,z(3.2),.8,.9,.16)}
  B.box(0,3.17,z(5.6),.5,.03,8,'#6f7678')}
 else{const M=[6.8,PONY,'door'],r=[D1,[1.98,3.5,'win'],[3.58,5.1,'win'],[5.18,6.7,'win'],M],l=[[.8,1.9,'win'],[1.98,3.3,'win'],[3.38,4.7,'win'],[4.78,6.1,'win'],[6.18,7.46,'win']];run(-6.95,6.95);side(-1,[[-6.75,6.75]]);side(1,[[-5.5,-.76],[.76,5.5]]);
  for(const k of[1,-1]){const h=half(T,k,-PONY*k,PONY,{num:true,pony:true,last:k<0,right:r,left:l,bogies:[[2.45,5.05]]}),z=h.z;bogie(B,z(3.75));seats(-1,[1.6,2.4,3.2,4,4.8,5.6,6.4].map(z),k);seats(1,[2.5,3.3,4.1,4.9,5.7].map(z),k);poles([[.25,z(2.05)],[.3,z(6.7)]]);
   for(const s of[-1,1])h.sign(s,U(3.0),U(4.5),.98,1.36,[440,325,584,190]);h.sign(1,U(k>0?5.32:2.1),U(k>0?6.5:3.28),2.36,2.545,[0,180,1024,140],.004);h.sign(-1,U(2.02),U(2.24),2.35,2.57,[0,330,160,160],.004);h.sign(1,U(5.7),U(6.2),1.12,1.31,[180,450,256,100])}
  pantograph(B,-3.4);roofBox(B,-.6,1.25,1.9,.24,1);roofBox(B,1.8,1.25,1.7,.24,1);roofBox(B,4.2,.9,1.1,.16);B.box(0,3.17,0,.5,.03,12.4,'#6f7678')}
 inside??=kit.patch(new T3.MeshStandardMaterial({vertexColors:true,roughness:.8}),{emit:'totalEmissiveRadiance+=diffuseColor.rgb*(.1+uNight*.75);'});
 const g=B.geometries(),order=['paint','inside',...Object.keys(g).filter(k=>!['paint','inside','pane'].includes(k)),'pane'],parts=order.filter(k=>g[k]).map(k=>({geometry:g[k],material:k==='inside'?inside:kit.MAT[k]||kit.MAT.matte,mat:k}));
 const d=new T3.BufferGeometry(),A=(n,a,s)=>d.setAttribute(n,new T3.Float32BufferAttribute(a,s));A('position',T.dec.pos,3);A('normal',T.dec.nor,3);A('uv',T.dec.uv,2);parts.push({geometry:d,material:sheet(((variant%LINES.length)+LINES.length)%LINES.length),mat:'sign'});
 return{parts}}
const S=k=>({model:'tram_2000_'+k,length:LEN[k]}),n=LINES.length;
export default{id:'tram-2000',provides:['tram_2000_a','tram_2000_b','tram_2000_c'],variants:{tram_2000_a:n,tram_2000_b:n,tram_2000_c:n},lines:LINES.map(l=>l.slice(0,2)),
 sets:{tram_2000:{sections:[S('a'),S('b'),S('c')],speed:9}},make};
