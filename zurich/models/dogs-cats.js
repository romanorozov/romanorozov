// Dogs and cats of Zurich. dog: 0 Bernese mountain dog, 1 Labrador, 2 border collie, 3 French bulldog, 4 dachshund, 5 poodle. cat: 0 grey tabby, 1 ginger, 2 black, 3 black and white, 4 three-coloured lucky cat.
// One mesh per breed holds three poses (standing, sitting, lying); the vertex shader blends them, walks the legs, turns the head and wags the tail. The coat is painted in the fragment shader.
// Per animal: ga=(gait phase, stride, gallop 0..1, wag), gb=(head yaw, head pitch, sitting, lying), gc=coat (cats) or collar colour (dogs) as a whole number. Used by systems/dogs-cats.js.
import * as THREE from 'three';
import {U} from '../js/kit.js';
const {sin,cos,PI,min,max,floor,hypot,asin}=Math;
/* H withers, L length of the trunk; chest/waist/hip = [half width, half height]; head = [height/H, forward/L, length, half width, half height, muzzle half width, muzzle half height, muzzle length share]; leg radius; ear, tail kind */
export const BREEDS=[
 {id:'bernese',H:.66,L:.74,chest:[.15,.2],waist:[.13,.15],hip:[.135,.155],neck:.115,head:[1.1,.64,.31,.088,.082,.046,.045,.5],leg:.045,ear:'drop',es:1,tail:'plume',fur:1},
 {id:'labrador',H:.57,L:.64,chest:[.115,.155],waist:[.092,.108],hip:[.1,.12],neck:.08,head:[1.13,.66,.265,.07,.068,.04,.038,.55],leg:.034,ear:'drop',es:.95,tail:'otter',fur:.2},
 {id:'collie',H:.52,L:.6,chest:[.105,.15],waist:[.085,.108],hip:[.09,.118],neck:.088,head:[1.13,.67,.235,.058,.055,.028,.028,.62],leg:.027,ear:'semi',es:1,tail:'plume',fur:.9},
 {id:'frenchie',H:.3,L:.36,chest:[.1,.1],waist:[.072,.07],hip:[.07,.075],neck:.068,head:[1.17,.6,.16,.074,.066,.052,.042,.2],leg:.027,ear:'bat',es:1,tail:'stub',fur:0},
 {id:'dachshund',H:.24,L:.5,chest:[.068,.085],waist:[.056,.062],hip:[.06,.066],neck:.044,head:[1.42,.61,.19,.043,.04,.022,.021,.68],leg:.022,ear:'drop',es:1.15,tail:'thin',fur:0},
 {id:'poodle',H:.42,L:.42,chest:[.098,.112],waist:[.078,.085],hip:[.088,.098],neck:.066,head:[1.22,.62,.2,.06,.066,.024,.024,.62],leg:.031,ear:'drop',es:1.15,tail:'pom',fur:2}];
export const CAT={id:'cat',H:.25,L:.33,chest:[.055,.068],waist:[.056,.064],hip:[.056,.068],neck:.038,head:[1.18,.62,.108,.05,.045,.021,.019,.24],leg:.0155,ear:'prick',es:1,tail:'cat',fur:.15,cat:true};
const V=(x,y,z)=>[x,y,z],mixC=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
const GEO=new Map();
export function petGeometry(B){if(GEO.has(B.id))return GEO.get(B.id);const{H,L}=B,P=[[],[],[]],Q=[],I=[];
 /** a skin over rings [x,y,z,half width,half height,weight,knee] given for the three poses; ref = direction of the half width */
 const loft=(poses,seg,sub,type,o={})=>{const n=poses[0].length,N=(n-1)*sub+1,base=Q.length/4;poses.forEach((K,pi)=>{const R=[];for(let i=0;i<N;i++){const t=i/sub,a=min(n-2,floor(t)),f=t-a,g=k=>K[max(0,min(n-1,k))];R.push([0,1,2,3,4,5,6].map(e=>{const l=(g(a)[e]||0)+((g(a+1)[e]||0)-(g(a)[e]||0))*f;if(e>4)return l;const v=mixC(g(a-1)[e],g(a)[e],g(a+1)[e],g(a+2)[e],f);return e>2?max(v,.0015):v}))}
   let S=o.ref||[1,0,0];R.forEach((q,i)=>{const u=R[max(0,i-1)],w=R[min(N-1,i+1)];let T=[w[0]-u[0],w[1]-u[1],w[2]-u[2]],l=hypot(...T)||1;T=T.map(v=>v/l);const d=S[0]*T[0]+S[1]*T[1]+S[2]*T[2];S=S.map((v,k)=>v-d*T[k]);l=hypot(...S)||1;S=S.map(v=>v/l);const M=[T[1]*S[2]-T[2]*S[1],T[2]*S[0]-T[0]*S[2],T[0]*S[1]-T[1]*S[0]];
    for(let e=0;e<seg;e++){const a=e/seg*PI*2,r=o.fur?1+o.fur*(((e*7+i*5)%4)/3-.5)*(i&&i<N-1?1:0):1,c=cos(a)*q[3]*r,s=sin(a)*q[4]*r;P[pi].push(q[0]+S[0]*c+M[0]*s,q[1]+S[1]*c+M[1]*s,q[2]+S[2]*c+M[2]*s);if(!pi)Q.push(type,q[5],o.leg||0,q[6])}})});
  for(let i=0;i<N-1;i++)for(let e=0;e<seg;e++){const a=base+i*seg+e,c=base+i*seg+(e+1)%seg;I.push(a,c,a+seg,c,c+seg,a+seg)}};
 // ---- trunk
 const zf=-L*.37,zh=L*.36,[wc,dc]=B.chest,[ww,dw]=B.waist,[wh,dh]=B.hip,yc=H-dc*.98,yh=H*.985-dh,piv=[yc,zf];
 const trunk=[[0,yh+dh*.35,L*.52,.004,.004],[0,yh+dh*.1,L*.48,wh*.68,dh*.68],[0,yh,zh,wh,dh],[0,H*.985-dw,L*.1,ww,dw],[0,yc+dc*.02,-L*.14,wc,dc],[0,yc,zf,wc*.97,dc],[0,yc+dc*.12,-L*.47,wc*.72,dc*.7],[0,yc+dc*.2,-L*.53,.01,.01]];
 const hipSit=B.cat?.066:max(dh*.92,H*.2),dist=zh-zf,th=asin(min(.93,(yh-hipSit)/dist)),turn=q=>{const y=q[1]-piv[0],z=q[2]-piv[1];return[q[0],piv[0]+y*cos(th)-z*sin(th),piv[1]+z*cos(th)+y*sin(th),...q.slice(3)]};
 const D=yc-dc*.93,down=q=>[q[0],q[1]-D-(q[2]>0?(yh-dh-yc+dc)*q[2]/zh:0),...q.slice(2)];
 const sitT=trunk.map((q,i)=>{const r=turn(q);if(i&&i<4)r[4]*=1.08;return r}),S2=q=>turn(q);
 loft([trunk,sitT,trunk.map(down)],12,2,0,{fur:B.fur>1.5?.09:B.fur*.05});
 // ---- neck and head: weight 0 at the shoulders, 1 at the skull
 const[hy,hz,hl,hw,hh,mw,mh,ms]=B.head,HY=hy*H,HZ=-hz*L,nb=[0,yc+dc*.32,-L*.36],nk=B.neck,hb=[0,HY-hh*.25,HZ+hl*.2];
 const base2=S2(nb),dSit=[0,base2[1]-nb[1]+H*(B.cat?.06:.07),base2[2]-nb[2]+(B.cat?.03:.05)*L],dLie=[0,-D+H*(B.cat?-.06:.02),B.cat?.035:0];
 const neck=(h,b)=>[[0,b[1]-nk*.2,b[2]+nk*.7,nk*.9,nk*1.1,0],[...b,nk*1.08,nk*1.25,.05],[0,(b[1]+h[1])/2,(b[2]+h[2])/2,nk*.92,nk*1.04,.45],[...h,nk*.8,nk*.86,.95]],mv=(p,d)=>[p[0]+d[0],p[1]+d[1],p[2]+d[2]];
 const NB=[nb,base2,down(nb)],HB=[hb,mv(hb,dSit),mv(hb,dLie)];loft([0,1,2].map(i=>neck(HB[i],NB[i])),10,2,2,{fur:B.fur>1.5?.08:B.fur*.05});
 const DS=[[0,0,0],dSit,dLie],face=(L0)=>DS.map(d=>L0.map(q=>[q[0]+d[0],q[1]*1+d[1],q[2]+d[2],...q.slice(3)])),hp=(x,y,z,a,b)=>[x,HY+y,HZ-z*hl,a,b,1];
 const m0=.6-ms*.8,short=ms<.3; // where the muzzle starts
 loft(face([hp(0,-hh*.1,-.44,.004,.004),hp(0,0,-.39,hw*.6,hh*.6),hp(0,hh*.04,-.2,hw*.95,hh*.95),hp(0,hh*.06,0,hw,hh),hp(0,-hh*.02,short?.2:min(.2,m0+.08),hw*.86,hh*.84),hp(0,-hh*.3,short?.36:m0+.2,mw*1.12,mh*1.15),hp(0,-hh*.4,.5,mw,mh),hp(0,-hh*.4,.575,mw*.72,mh*.72),hp(0,-hh*.38,.6,.003,.003)]),12,2,2);
 if(B.fur>1.5)loft(face([hp(0,hh*.3,-.42,.01,.01),hp(0,hh*.75,-.3,hw*.85,hh*.6),hp(0,hh*.98,-.06,hw*1.02,hh*.72),hp(0,hh*.8,.14,hw*.75,hh*.5),hp(0,hh*.6,.22,.01,.01)]),9,1,2,{fur:.1});
 const ns=B.cat?.0055:short?.015:mw*.42;loft(face([hp(0,-hh*.4+mh*.5,.555-ns*.8/hl,.002,.002),hp(0,-hh*.4+mh*.48,.57,ns*1.15,ns*.85),hp(0,-hh*.4+mh*.4,.61+(B.cat?.0:.02),ns*.8,ns*.6),hp(0,-hh*.4+mh*.36,.63+(B.cat?0:.02),.002,.002)]),6,1,6);
 // ---- ears
 for(const s of[1,-1]){const e=B.es,x=v=>s*v*hw;let E;
  if(B.ear==='drop')E=[hp(x(.5),hh*.72,-.12,.02*e,.006),hp(x(.93),hh*.72,-.1,hl*.1*e,.009),hp(x(1.13),hh*.2,-.08,hl*.14*e,.009),hp(x(1.16),-hh*.45*e,-.05,hl*.13*e,.008),hp(x(1.1),-hh*1.05*e,-.02,.004,.003)];
  else if(B.ear==='semi')E=[hp(x(.5),hh*.6,-.14,hl*.09,.008),hp(x(.72),hh*1.15,-.15,hl*.095,.008),hp(x(.95),hh*1.55,-.13,hl*.08,.007),hp(x(1.2),hh*1.45,-.04,hl*.05,.006),hp(x(1.3),hh*1.1,.02,.003,.003)];
  else{const b=B.ear==='bat';E=[hp(x(.56),hh*.62,-.1,hw*(b?.34:.4),hw*.16),hp(x(b?.66:.64),hh*1.05,-.1,hw*(b?.34:.33),hw*.12),hp(x(b?.74:.7),hh*(b?1.6:1.42),-.1,hw*(b?.27:.19),hw*.08),hp(x(b?.78:.75),hh*(b?2.05:1.78),-.1,.0025,.0025)]}
  loft(face(E),6,B.cat?1:2,4,{ref:B.ear==='drop'||B.ear==='semi'?[0,0,1]:[1,0,0]});
  const er=B.cat?.0088:hw*.15+.0015,ez=short&&!B.cat?.22:B.cat?.27:min(.15,m0+.05),ex=B.cat?.5:short?.66:.57,ey=B.cat?.2:.27;loft(face([hp(x(ex),hh*ey,ez-er*.9/hl,.001,.001),hp(x(ex+.02),hh*ey,ez-er*.3/hl,er,er*.95),hp(x(ex+.03),hh*ey,ez+er*.45/hl,er*.8,er*.78),hp(x(ex+.03),hh*ey,ez+er*.8/hl,.001,.001)]),7,1,5)}
 // collar
 if(!B.cat){const c=(h,b)=>[-.09,-.03,.03,.09].map((t,i)=>{const k=.56+t*.9,g=i%3?1.13:1;return[0,b[1]+(h[1]-b[1])*k,b[2]+(h[2]-b[2])*k,nk*.89*g,nk*1.0*g,.5]});loft([0,1,2].map(i=>c(HB[i],NB[i])),10,1,7)}
 // ---- legs
 const r=B.leg,paw=r*.82,fluff=B.fur>1.5?1.35:1;for(const s of[1,-1]){const xf=s*(wc-r*1.05),xh=s*(wh-r*1.1),ko=[[0,0],[.3,0],[.62,.5],[.85,1],[1,1],[1,1],[1,1]],leg=(x,K)=>K.map((q,i)=>[x+(q[4]||0)*s,q[0],q[1],q[2],q[3],...ko[i]]);
  const st=[[yc-dc*.05,zf,r*1.5,r*2.4],[yc-dc*.72,zf+H*.03,r*1.3,r*1.75],[H*.33,zf+H*.01,r*fluff,r*1.05*fluff],[H*.13,zf,r*.8*fluff,r*.85*fluff],[paw*1.15,zf-H*.01,r*.98,r],[paw,zf-r*1.5,r*1.08,paw],[paw*.8,zf-r*2.7,.004,.004]],ly=yc-D;
  const pl=B.cat?-.05:-H*.42,lie=[[ly,zf,r*1.5,r*2.4],[ly-dc*.45,zf+H*.03,r*1.3,r*1.8],[r*1.15,zf+H*.03,r,r*1.05],[r,zf+pl*.4,r*.85,r*.85],[paw,zf+pl*.8,r*.95,r*.9],[paw,zf+pl-r,r*1.05,paw],[paw*.8,zf+pl-r*2.2,.004,.004]];
  loft([leg(xf,st),leg(xf,st),leg(xf*(B.cat?.72:1),lie)],8,1,1,{leg:s<0?0:1});
  const hst=[[yh,zh,r*1.6,dh*.82],[yh-dh*.85,zh-H*.05,r*1.5,dh*.68],[H*.4,zh-H*.05,r*1.12*fluff,r*1.55*fluff],[H*.22,zh+H*.09,r*.76*fluff,r*.9*fluff],[paw*1.2,zh+H*.05,r*.95,r],[paw,zh+H*.05-r*1.6,r*1.05,paw],[paw*.8,zh+H*.05-r*2.8,.004,.004]];
  const hs=turn([0,yh,zh]),sy=hs[1],sz=hs[2],sit=[[sy,sz,r*1.6,dh*.85],[sy+H*.02,sz-H*.13,r*1.6,dh*.72,r*.5],[max(sy*.95,H*.26),sz-H*.29,r*1.2,r*1.7,r*.8],[H*.1,sz-H*.12,r*.9,r*1.1,r*.8],[paw,sz-H*.16,r,r*.95,r*.8],[paw,sz-H*.16-r*2.4,r*1.08,paw,r*.8],[paw*.8,sz-H*.16-r*3.7,.004,.004,r*.8]];
  const ty=down([0,yh,zh])[1],hl2=[[ty,zh,r*1.6,dh*.85],[ty*.9,zh-H*.13,r*1.7,dh*.7,r*.6],[ty*.72,zh-H*.27,r*1.2,r*1.6,r*.9],[r*1.1,zh-H*.08,r*.9,r,r*1.1],[paw,zh-H*.12,r,r*.9,r*1.1],[paw,zh-H*.12-r*2.4,r*1.05,paw,r*1.1],[paw*.8,zh-H*.12-r*3.7,.004,.004,r*1.1]];
  loft([leg(xh,hst),leg(xh,sit),leg(xh,hl2)],8,1,1,{leg:s<0?2:3})}
 // ---- tail: [along, up, thickness]
 const t0=[0,yh+dh*.42,L*.485],T={plume:[[0,0,.03],[.13,-.05,.05],[.27,-.08,.066],[.4,-.03,.06],[.5,.07,.036],[.55,.13,.003]],otter:[[0,0,.032],[.12,-.01,.031],[.26,.0,.024],[.38,.04,.017],[.47,.08,.01],[.5,.1,.002]],thin:[[0,0,.017],[.1,.02,.015],[.2,.05,.011],[.3,.1,.008],[.36,.14,.005],[.38,.16,.001]],stub:[[0,0,.016],[.015,.002,.014],[.028,.002,.01],[.036,0,.005],[.04,0,.003],[.042,0,.001]],pom:[[0,0,.014],[.03,.05,.012],[.05,.1,.016],[.065,.15,.044],[.075,.2,.042],[.08,.235,.004]],cat:[[0,0,.013],[.06,.0,.0125],[.13,.03,.012],[.19,.09,.0115],[.225,.16,.0105],[.245,.215,.002]]}[B.tail],k=B.tail==='plume'?H/.66:1;
 const ts=turn(t0),tl=down(t0),lay=(b,q,i)=>{const l=q[0]*k,g=q[2]*k;return[0,max(g*.9+.004,b[1]-l*.9),b[2]+l*.96,g,g,i/5]};
 const wrap=(b,z1)=>[[0,b[1],b[2]],[.03,max(.03,b[1]*.55),b[2]+.035],[.085,.014,b[2]+.0],[.103,.0135,b[2]-.08],[.09,.013,b[2]-.16],[.055,.012,z1]].map((q,i)=>[...q,T[i][2],T[i][2],i/5]);
 loft([T.map((q,i)=>[0,t0[1]+q[1]*k,t0[2]+q[0]*k,q[2]*k,q[2]*k,i/5]),B.cat?wrap(ts,ts[2]-.215):T.map((q,i)=>lay(ts,q,i)),B.cat?wrap(tl,tl[2]-.23):T.map((q,i)=>lay(tl,q,i))],7,2,3,{fur:B.tail==='plume'||B.tail==='pom'?.12:0});
 const g=new THREE.BufferGeometry(),at=(k,a,m=3)=>g.setAttribute(k,new THREE.Float32BufferAttribute(a,m)),nor=p=>{const t=new THREE.BufferGeometry();t.setAttribute('position',new THREE.Float32BufferAttribute(p,3));t.setIndex(I);t.computeVertexNormals();return t.attributes.normal};
 g.setIndex(I);at('position',P[0]);at('ps',P[1]);at('pl',P[2]);g.setAttribute('normal',nor(P[0]));g.setAttribute('ns',nor(P[1]));g.setAttribute('nl',nor(P[2]));at('part',Q,4);
 const v3=a=>new THREE.Vector3(...a),v4=(...a)=>new THREE.Vector4(...a);
 g.userData={H,L,leg:H*.72,collar:[0,1,2].map(i=>[0,NB[i][1]+(HB[i][1]-NB[i][1])*.6+nk*.6,NB[i][2]+(HB[i][2]-NB[i][2])*.6+nk*.5]),eye:HY,u:{uHip:{value:v4(yc-dc*.05,zf,yh,zh)},uKnee:{value:v4(H*.33,zf+H*.01,H*.4,zh-H*.05)},uNb:{value:NB.map(v3)},uTb:{value:[t0,ts,tl].map(v3)},uHead:{value:v4(HY,HZ,hl,hw)},uDim:{value:v4(H,L,wc,B.cat?9:BREEDS.indexOf(B))},uTime:U.time}};GEO.set(B.id,g);return g}
const HEAD=`attribute vec3 ps,pl,ns,nl;attribute vec4 part,ga,gb;attribute float gc;uniform vec4 uHip,uKnee,uDim;uniform vec3 uNb[3],uTb[3];uniform float uTime;
varying vec3 vP,vNr;varying vec4 vPt;flat varying float vC;
vec2 rt(vec2 v,float a){float c=cos(a),s=sin(a);return vec2(c*v.x-s*v.y,s*v.x+c*v.y);}
void pet(inout vec3 p,inout vec3 n){float si=gb.z,li=gb.w,st=1.-si-li;p=position*st+ps*si+pl*li;n=normal*st+ns*si+nl*li;int t=int(part.x+.5);
 if(t==1){int k=int(part.z+.5);float o=mix(k==0?.25:k==1?.75:k==2?0.:.5,k==0?.5:k==1?.62:k==2?0.:.1,ga.z)*6.2832,A=ga.y*st,f=ga.x+o;vec4 J=k<2?vec4(uHip.yx,uKnee.yx):vec4(uHip.wz,uKnee.wz);
  float b=max(0.,-cos(f))*A*(k<2?1.25:.95)*part.w,q=A*(.45*sin(f)-(k<2?.05:.0))*min(1.,part.y*1.7);p.zy=J.zw+rt(p.zy-J.zw,b);n.zy=rt(n.zy,b);p.zy=J.xy+rt(p.zy-J.xy,q);n.zy=rt(n.zy,q);}
 else if(t==3){vec3 b=uTb[0]*st+uTb[1]*si+uTb[2]*li;float q=ga.w*sin(uTime*(uDim.w>8.?1.7:12.)+uDim.x*50.+gc)*part.y*.75,u=st*(ga.w*.35+ga.z*.4)*part.y*(uDim.w>8.?.3:1.);p.zy=b.zy+rt(p.zy-b.zy,u);n.zy=rt(n.zy,u);p.xz=b.xz+rt(p.xz-b.xz,q);n.xz=rt(n.xz,q);}
 else if(t!=0){vec3 b=uNb[0]*st+uNb[1]*si+uNb[2]*li;float w=part.y,y=-gb.x*w,x=gb.y*w;p.zy=b.zy+rt(p.zy-b.zy,-x);n.zy=rt(n.zy,-x);p.xz=b.xz+rt(p.xz-b.xz,y);n.xz=rt(n.xz,y);
  if(t==4&&uDim.w<8.)p.y+=ga.z*abs(sin(ga.x+.6))*.03*step(position.y,uDim.x*1.2);}
 else p.x*=1.+.022*sin(uTime*(3.+ga.z*8.)+gc*2.)*smoothstep(uDim.x*.3,uDim.x*.6,position.y);
 float r=ga.z*ga.y*st*.075*sin(ga.x+.4);vec2 c=vec2(0.,uDim.x*.7);p.zy=c+rt(p.zy-c,r);p.y+=st*ga.y*(.012*uDim.x*cos(ga.x*2.)+ga.z*uDim.x*.09*max(0.,sin(ga.x+2.6)));
 vP=position;vNr=normal;vPt=part;vC=gc;}\n`;
const vs=(s,n,u)=>{Object.assign(s.uniforms,u);s.vertexShader=HEAD+s.vertexShader.replace('#include <beginnormal_vertex>',n?'vec3 objectNormal,pp0;pet(pp0,objectNormal);':'').replace('#include <begin_vertex>',n?'vec3 transformed=pp0;':'vec3 transformed,nn0;pet(transformed,nn0);')};
const FR=`varying vec3 vP,vNr;varying vec4 vPt;flat varying float vC;uniform vec4 uHead,uDim;
float ph(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float pn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(ph(i),ph(i+vec3(1,0,0)),f.x),mix(ph(i+vec3(0,1,0)),ph(i+vec3(1,1,0)),f.x),f.y),mix(mix(ph(i+vec3(0,0,1)),ph(i+vec3(1,0,1)),f.x),mix(ph(i+vec3(0,1,1)),ph(i+vec3(1,1,1)),f.x),f.y),f.z);}
float sm(float a,float b){return smoothstep(a-.025,a+.025,b);}
vec3 coat(){int t=int(vPt.x+.5),B=int(uDim.w+.5);vec3 p=vP;float H=uDim.x,L=uDim.y,w=vPt.y,k=1./H,n=pn(p*k*9.)-.5,m=pn(p*k*4.+7.)-.5,h=p.y/H+n*.09,l=-p.z/L+n*.05,x=abs(p.x)/uHead.w+n*.12;
 vec3 q=vec3(abs(p.x)/uHead.w,(p.y-uHead.x)/uHead.w,(uHead.y-p.z)/uHead.z);bool hd=(t==2&&w>.97),nk=(t==2&&!hd);float front=sm(.32,-vNr.z+n*.4),low=sm(.15,-vNr.y+n*.3);
 vec3 wh=vec3(.93,.91,.87),c;
 if(t==7){int c7=int(mod(vC,5.));return c7==0?vec3(.7,.1,.1):c7==1?vec3(.12,.28,.55):c7==2?vec3(.42,.25,.12):c7==3?vec3(.9,.45,.08):vec3(.1,.38,.28);}
 if(B<8){
  if(t==6)return B==1||B==5?vec3(.16,.1,.09):vec3(.06,.055,.06);
  if(t==5)return vec3(.13,.07,.035);
  if(B==0){vec3 bk=vec3(.085,.08,.085),ru=vec3(.56,.27,.1);c=bk;
   if(t==0)c=mix(c,wh,sm(.4,l)*sm(uHead.w*.0-.0,.62-abs(p.x)/uDim.z)*sm(h,.88));
   if(t==1){c=mix(bk,ru,sm(h,.46));c=mix(c,wh,sm(h,p.z<0.?.2:.13));}
   if(nk)c=mix(c,wh,front*sm(x,.62));
   if(hd){c=mix(c,ru,sm(q.y,-.12)*sm(.02,q.z)*sm(.38,x));c=mix(c,ru,1.-smoothstep(.12,.17,length(vec2(q.x-.45,(q.y-.6)))+step(q.z,-.05)));c=mix(c,wh,sm(x,.17+max(0.,q.z-.12)*1.5));}
   if(t==3)c=mix(c,wh,sm(.88,w+n*.1));}
  else if(B==1){c=mix(vec3(.93,.83,.65),vec3(.83,.65,.41),smoothstep(-.5,.9,vNr.y+m*.5));if(t==4)c=vec3(.76,.55,.32);if(hd)c=mix(c,vec3(.9,.79,.6),sm(.3,q.z));}
  else if(B==2){vec3 bk=vec3(.075,.075,.085);c=bk;if(t==0)c=mix(c,wh,max(sm(.37,l),sm(h,.5)*sm(-.1,l)));if(t==1)c=mix(c,wh,sm(h,p.z<0.?.6:.24));if(nk)c=mix(c,wh,max(front,sm(.12,w)*sm(w,.62)));if(hd)c=mix(c,wh,sm(x,.13+max(0.,q.z-.12)*2.2));if(t==3)c=mix(c,wh,sm(.76,w+n*.1));}
  else if(B==3){c=mix(vec3(.84,.7,.52),vec3(.72,.52,.33),smoothstep(-.6,.8,vNr.y+m*.4));if(t==0)c=mix(c,wh,.8*sm(.41,l)*sm(h,.75));if(hd){c=mix(c,vec3(.13,.105,.1),sm(.19,q.z-max(0.,q.y)*.32));c*=1.-.3*smoothstep(.04,.0,abs(q.y-.55-.1*q.x))*step(q.x,.4);}if(t==4)c=vNr.z<-.3?vec3(.66,.42,.36):vec3(.3,.21,.17);}
  else if(B==4){vec3 re=vec3(.42,.215,.11);c=mix(re*1.25,re*.72,smoothstep(-.4,.9,vNr.y+m*.4));if(t==4)c=re*.62;if(t==1)c=re*1.15;if(hd&&q.z>.42)c*=.75;}
  else{c=vec3(.8,.58,.39)*(.84+.3*pn(p*110.))*(1.+m*.12);if(hd&&q.z>.28&&q.y<.1)c=vec3(.84,.64,.45);}
 }else{int C=int(vC+.5);float s=0.;
  if(t==6)return C==2?vec3(.1,.08,.08):vec3(.78,.47,.43);
  if(t==5){vec3 ey=C==1||C==2?vec3(.86,.6,.12):C==3?vec3(.62,.7,.2):vec3(.5,.66,.28);vec2 z=vec2((q.x-.53)*uHead.w,(q.y-.18)*uHead.w);return mix(vec3(.02),ey,smoothstep(.0015,.0028,abs(z.x)+abs(z.y)*.28));}
  if(t==0)s=sin(p.z*118.+sin(p.y*42.)*1.4+n*3.)*.9+smoothstep(.93,1.,h)*.8;
  if(t==1)s=sin(p.y*190.+n*2.);if(t==3)s=sin(w*30.);if(nk)s=sin(w*17.);if(hd)s=q.y>.3?sin(p.x*300.):sin((q.y-q.x*.2)*17.)*step(.6,q.x);if(t==4)s=-.3;
  s=smoothstep(-.1,.55,s);float bib=max(max((t==0?sm(.43,l)*sm(h,.88):0.),nk?front*sm(x,.75):0.),max(hd?sm(q.y+x*.35,.02)*sm(.2,q.z):0.,t==1?sm(h,.17):0.));
  if(C==0){c=mix(vec3(.6,.55,.47),vec3(.2,.18,.16),s*.85);c=mix(c,wh,bib);}
  else if(C==1){c=mix(vec3(.9,.62,.34),vec3(.72,.36,.12),s*.8);c=mix(c,vec3(.95,.86,.74),bib*.85);}
  else if(C==2)c=vec3(.075,.068,.07);
  else if(C==3){c=vec3(.08,.078,.085);if(t==1)bib=sm(h,p.z<0.?.45:.3);if(t==0)bib=max(bib,sm(h,.5));if(hd)bib=max(bib,sm(x,.1+.75*max(0.,q.z-.05))*sm(-.05,q.z));c=mix(c,wh,bib);if(t==3)c=mix(c,wh,sm(.93,w));}
  else{float a=pn(p*17.+3.),b=pn(p*15.+31.);c=mix(vec3(.93,.9,.85),vec3(.8,.42,.15),smoothstep(.5,.54,a));c=mix(c,vec3(.09,.08,.08),smoothstep(.55,.59,b));if(t==1&&h<.4||bib>.5)c=wh;if(t==3)c=w>.5?vec3(.09,.08,.08):vec3(.8,.42,.15);if(t==4)c=p.x>0.?vec3(.8,.42,.15):vec3(.1);}
  if(t==4&&vNr.z<-.35)c=mix(c,vec3(.75,.5,.46),.6);
 }
 return c*(.86+.28*pn(vec3(p.x*k*50.,p.y*k*26.,p.z*k*16.)))*mix(1.,.72,low*step(float(t),1.5));}\n`;
const mats=new Map();
/** material and shadow material of a breed */
export function petMaterial(B){if(mats.has(B.id))return mats.get(B.id);const u=petGeometry(B).userData.u,m=new THREE.MeshStandardMaterial({roughness:.86}),d=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking});
 m.onBeforeCompile=s=>{vs(s,true,u);s.fragmentShader=FR+s.fragmentShader.replace('#include <color_fragment>','diffuseColor.rgb=pow(coat(),vec3(2.2));').replace('#include <roughnessmap_fragment>','float roughnessFactor=vPt.x>4.5&&vPt.x<6.5?.18:roughness;').replace('#include <emissivemap_fragment>','{float e=1.-max(0.,dot(normalize(vViewPosition),normal));diffuseColor.rgb+=(vPt.x<4.5?.12:0.)*e*e*(diffuseColor.rgb+.03);}')};
 m.customProgramCacheKey=()=>'pet';d.onBeforeCompile=s=>vs(s,false,u);d.customProgramCacheKey=()=>'pet-depth';m.userData.depth=d;mats.set(B.id,m);return m}
export default{id:'dogs-cats',provides:['dog','cat'],variants:{dog:6,cat:5},
 /** a dog standing or a cat sitting, for other modules */
 make(kit,name,v=0){const B=name==='cat'?CAT:BREEDS[v],g=petGeometry(B).clone(),n=g.attributes.position.count,a=new Float32Array(n*4),b=new Float32Array(n*4),c=new Float32Array(n).fill(v);if(name==='cat')for(let i=0;i<n;i++)b[i*4+2]=1;g.setAttribute('ga',new THREE.BufferAttribute(a,4));g.setAttribute('gb',new THREE.BufferAttribute(b,4));g.setAttribute('gc',new THREE.BufferAttribute(c,1));return{parts:[{geometry:g,material:petMaterial(B),mat:'matte'}],height:B.H*1.3,dist:90}}};
