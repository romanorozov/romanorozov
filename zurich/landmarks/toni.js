// Toni-Areal: Europe's once largest milk plant (1977), since 2014 home of the arts university ZHdK and of ZHAW, by EM2N. Outline, courtyards and heights from the official model; skin of corrugated expanded metal drawn by a shader.
import * as THREE from 'three';import {MESH} from './toni-data.js';
const HEAD=`float gW=0.,gL=0.;float bandT(float x,float a,float b,float w){return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x));}`;
// storeys: 4.5 m in the dairy (levels 1.7, 6.2, 10.7, 15.2 as on the ramp), 3.1 m in the tower
const COLOR=`{float far=length(wp-cameraPosition);
if(wn.y>.5){diffuseColor.rgb=mix(vec3(.33,.33,.3),vec3(.24,.27,.17),smoothstep(.45,.62,n3(wp*.16)))*(.8+.35*n3(wp*1.7));}
else{float u=wp.z*wn.x-wp.x*wn.z,pu=fwidth(u),py=fwidth(wp.y);
if(wp.y<1.7){diffuseColor.rgb=vec3(.52,.505,.47)*(.8+.22*n3(vec3(u*.7,wp.y*.35,3.))+.06*n3(wp*6.));float j=min(abs(fract(u/2.4)-.5)*2.4,abs(fract(wp.y/1.25)-.5)*1.25);diffuseColor.rgb*=1.-.28*(1.-smoothstep(.008,.03,j))*clamp(1.-far/70.,0.,1.);}
else{bool tw=wp.y>21.15;float fh=tw?3.1:4.5,y=(wp.y-(tw?21.1:1.7))/fh,fl=floor(y),f=fract(y),bw=tw?3.4:2.75,b=u/bw,bi=floor(b),bf=fract(b);
 float r=h31(vec3(bi,fl,tw?7.:2.)),r2=h31(vec3(floor(b/3.),fl,5.));
 float ph=fract(u/.3),corr=.5+.5*sin(u/.3*6.2832),k=1.-smoothstep(.12,.5,pu/.3);corr=mix(.5,corr,k);
 float mesh=mix(1.,.72+.28*step(.32,fract((u+wp.y*.5)*22.))*step(.3,fract((u-wp.y*.5)*22.)),clamp(1.-far/14.,0.,1.));
 vec3 metal=vec3(.50,.515,.52)*(.7+.42*corr)*mesh*(.93+.12*h31(vec3(floor(u/1.2),fl,1.)));metal*=1.-.3*(1.-smoothstep(.0,.03,abs(fract(u/1.2)-.5)*1.2))*k;
 float lo=tw?.2:.25,hi=tw?.86:.8,e=py/fh+.002;float win=bandT(f,lo,hi,e)*((!tw||r>.13)?1.:0.);
 if(!tw&&fl>3.5)win=0.;
 float fw=pu/bw+.004,mul=1.-bandT(bf,.035,.965,fw);float mid=(1.-smoothstep(.01,.01+fw,abs(bf-.62)))*step(.3,r);
 vec3 gl=mix(vec3(.045,.06,.07),vec3(.2,.26,.3),clamp(.25+.5*r+.35*f,0.,1.));
 float cur=step(.72,h31(vec3(bi,fl,9.)))*step(bf,.2+.6*r);gl=mix(gl,vec3(.36,.35,.32),cur*.7);
 float fr=max(mul,mid);gl=mix(gl,vec3(.2,.21,.215),fr);
 float scr=(tw?step(.86,r):step(.56,r2))*win;                    // panels of the mesh run on in front of some windows
 float open=win*(1.-fr);gW=open*(1.-scr*.75);gL=open*(1.-scr*.6)*step(.52,h31(vec3(bi,fl,21.)))*(.45+.55*r);
 vec3 c=mix(metal,mix(gl,metal*.62+gl*.3,scr),win);
 c*=1.-.55*smoothstep(hi-.07,hi,f)*win;                           // shade under the head of the window
 c=mix(c,vec3(.27,.28,.285),(1.-smoothstep(.012,.022+e,f)));      // joint at each storey
 diffuseColor.rgb=c;}}}`;
const at=(x,z,nx,nz)=>[x,0,z,Math.atan2(nx,nz)];
export default{id:'toni',name:'Toni-Areal',x:-1974,z:-1840,y:0,radius:1800,hide:[{id:'FCD700ED'},{id:'2AC6A614'}],clear:[],
build(ctx,kit){const G=new THREE.Group(),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(MESH.flat(),3));g.computeVertexNormals();
 const m=kit.patch(new THREE.MeshStandardMaterial({roughness:.6,metalness:.12}),{head:HEAD,color:COLOR,rough:'roughnessFactor=mix(roughnessFactor,.07,gW);',emit:'totalEmissiveRadiance+=vec3(1.,.8,.52)*gL*uNight*.75;'});
 const M=new THREE.Mesh(g,m);M.castShadow=M.receiveShadow=true;G.add(M);
 const b=new kit.Builder(),ALU='#8d9396',DK='#2b3033',CON='#a9a498';
 const glazing=(x,y,w,h,n)=>{b.box(x,y,.03,w,h,.1,'#39464c','glass');b.box(x,y-.12,.1,w+.3,.12,.3,CON,'stone').box(x,y+h,.12,w+.3,.16,.34,ALU,'metal');for(let i=0;i<=n;i++)b.box(x-w/2+w*i/n,y,.12,.08,h,.12,DK,'paint');b.box(x,y+h*.7,.12,w,.07,.1,DK,'paint')};
 const dock=(x,y,w,h,k)=>{b.box(x,y,.04,w,h,.12,'#8b9190','metal');for(let i=1;i<14;i++)b.box(x,y+h*i/14,.11,w-.2,.035,.04,'#666d6e','metal');for(const s of[-1,1])b.box(x+s*(w/2+.14),y-.9,.12,.28,h+1.1,.34,DK,'matte').box(x+s*(w/2-.35),y-.85,.25,.34,.5,.3,'#1c1e1f','matte');b.box(x,y+h+.05,.95,w+1.6,.16,1.9,ALU,'metal').box(x,y+h-.02,.95,.9,.06,.16,'#fff0d0','glow');b.box(x+w/2+.75,y+h-1,.05,.6,.6,.06,'#e9e6dc','paint').text(String(k),x+w/2+.75,y+h-.7,.1,{size:.4,color:'#23292c'})};
 const doors=(x,y,w,h,n)=>{b.box(x,y,-.02,w,h,.16,'#c9a56a','glow').box(x,y,.05,w,h,.1,'#3b4a50','glass');for(let i=0;i<=n;i++)b.box(x-w/2+w*i/n,y,.14,.09,h,.14,DK,'paint');b.box(x,y+2.35,.14,w,.1,.12,DK,'paint');for(let i=0;i<n;i++)if(i%2)for(const s of[-1,1])b.box(x-w/2+w*i/n+s*.16,y+.8,.26,.035,.7,.05,'#d5d8d8','metal')};
 const portal=(x,y,w,h,out)=>{for(const s of[-1,1])b.box(x+s*(w/2+.2),y-1,out/2,.4,h+1,out,CON,'stone');b.box(x,y+h,out/2+.1,w+1.6,.45,out+.4,CON,'stone');for(let i=0;i<5;i++)b.box(x-w/2+w*(i+.5)/5,y+h-.05,out*.6,.5,.05,.5,'#ffe7bd','glow')};
 // thin sills that catch the light at every storey
 const ledges=(l,ys)=>{for(const y of ys)b.box(l/2,y-.07,.07,l,.14,.18,'#7f8587','metal')};
 // Duttweilerstrasse, from the south corner northwards
 b.at(...at(22.6,-2.7,.899,.438),()=>{ledges(170,[1.7,6.2,10.7,15.2]);const y=-4.35;
  for(let i=0;i<19;i++){const x=6+i*8.8;if(i===6||i===7)continue;if(i===11||i===12||i===14)dock(x,y+.95,4.2,3.6,i-10);else glazing(x,y+.75,7.2,3.9,4)}
  doors(63.2,y-.3,13.5,4.4,9);portal(63.2,y-.3,14.2,4.55,2.6);b.text('Zürcher Hochschule der Künste',63.2,2.75,.32,{size:.95,color:'#f4f3ee',weight:500})});
 // Pfingstweidstrasse: under the tower
 b.at(...at(-28.1,-26.7,-.438,.899),()=>{ledges(56,[1.7,6.2,10.7,15.2]);const y=-4.2;for(const x of[5,13.4,46,52.2])glazing(x,y+.75,x>50?4:7,3.9,x>50?2:4);doors(29,y-.1,17,4.3,11);portal(29,y-.1,17.6,4.45,2.4);b.text('Museum für Gestaltung Zürich',29,2.75,.32,{size:.85,color:'#f4f3ee',weight:700})});
 // west side, by the railway: deliveries
 b.at(...at(11.1,-195.9,-.899,-.438),()=>{ledges(131,[1.7,6.2,10.7,15.2]);const y=-4.5;for(let i=0;i<15;i++){const x=5+i*8.6;i%5<2?dock(x,y+1,4.2,3.6,i+1):glazing(x,y+.9,7,3.7,4)}});
 // north side: hall doors on the ramp's terrace, and the gate at its upper end
 b.at(...at(77.4,-167,.438,-.899),()=>{ledges(61,[10.7,15.2]);doors(30,6.2,22,3.7,14);b.box(30,9.95,1.1,24,.18,2.2,ALU,'metal');for(let i=0;i<6;i++)b.box(20+i*4,9.9,1.1,.6,.05,.3,'#ffe7bd','glow');b.text('Toni-Areal',30,10.35,2.24,{size:.62,color:'#23292c',weight:700});glazing(8,7,8,3,5);glazing(52,7,10,3,6)});
 b.at(...at(80.6,-165.1,.5,-.866),()=>doors(0,15.2,5,3.3,4));
 // parapets with a rail, garden on the roof (grass, shrubs, small trees), plant on the tower
 const r=kit.rng(77),bush=(x,y,z,s)=>{b.geo(new THREE.IcosahedronGeometry(s,1),['#5f7340','#6f7f45','#4f6638','#8a8a4c'][Math.floor(r()*4)],'leaf',new THREE.Matrix4().makeScale(1,.75+.4*r(),1).setPosition(x,y+s*.55,z))};
 const A=[.438,-.899],Q=[.899,.438];for(let i=0;i<70;i++){const s=8+r()*88,t=r()*58,x=-22+A[0]*s+Q[0]*t,z=-72+A[1]*s+Q[1]*t;if(t>18&&t<46&&s>42&&s<78)continue;bush(x,t<8||t>52?24.6:21,z,.5+r()*1.1)}
 for(let i=0;i<26;i++){const s=r()*62,t=3+r()*13;bush(-31+Q[0]*s+A[0]*t,r()<.5?70.7:70.6,-40+Q[1]*s+A[1]*t,.4+r()*.7)}
 G.add(b.build());return G}};
