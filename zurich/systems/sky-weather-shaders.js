// Shaders of the sky: haze for every material, tone curve, dome with clouds, stars, falling rain and snow.
import * as THREE from 'three';
/** Values shared by all materials. Plain objects on purpose: three.js clones colours and vectors, but keeps these by reference. */
export const A={fogC:{x:0,y:0,z:0},fogSunC:{x:0,y:0,z:0},fogSunD:{x:0,y:1,z:0},fogLay:{x:130,y:330,z:0,w:0},fogLayC:{x:1,y:1,z:1}};
/** Haze is mixed in before the tone curve (three.js does it afterwards, which makes distance milky). */
export function patchChunks(){const C=THREE.ShaderChunk;if(C.zhSky)return;C.zhSky='';
 C.fog_pars_vertex='#ifdef USE_FOG\nvarying float vFogDepth;varying vec3 vFogP;\n#endif';
 C.fog_vertex='#ifdef USE_FOG\nvFogDepth=-mvPosition.z;vFogP=mvPosition.xyz;\n#endif';
 C.fog_pars_fragment=`#ifdef USE_FOG
varying float vFogDepth;varying vec3 vFogP;uniform vec3 fogColor;
#ifdef FOG_EXP2
uniform float fogDensity;
#else
uniform float fogNear,fogFar;
#endif
uniform vec3 fogC,fogSunC,fogSunD,fogLayC;uniform vec4 fogLay; // fogLay: underside, top, density of the high fog, snow on the hills
vec3 zhHaze(vec3 c){vec3 w=vFogP*mat3(viewMatrix);float d=max(length(w),1e-3);w/=d;float y0=cameraPosition.y,dy=w.y*d,k=dy/1400.;
#ifdef FOG_EXP2
 float tau=d*fogDensity*exp(-max(y0,0.)/1400.)*(abs(k)<1e-3?1.:(1.-exp(-k))/k);
#else
 float tau=3.*smoothstep(fogNear,fogFar,d);
#endif
 float s=max(dot(w,fogSunD),0.);vec3 f=fogC+fogSunC*(.45*pow(s,4.)+.55*pow(s,24.));c=mix(f,c,exp(-tau));
 if(fogLay.z>0.){float a=min(y0,y0+dy),b=max(y0,y0+dy);float in_=max(0.,min(b,fogLay.y)-max(a,fogLay.x))/max(b-a,.01);c=mix(fogLayC,c,exp(-d*in_*fogLay.z));}
 return c;}
#endif`;
 C.fog_fragment='';
 C.tonemapping_fragment='#ifdef USE_FOG\nif(fogC.x+fogC.z>0.)gl_FragColor.rgb=zhHaze(gl_FragColor.rgb);\n#endif\n'+C.tonemapping_fragment;
 // light snow on the hills, only above about 250 m
 C.alphamap_fragment+=`\n#if defined(STANDARD)&&defined(USE_FOG)
 if(fogLay.w>0.){vec3 hp=vFogP*mat3(viewMatrix)+cameraPosition;float hs=smoothstep(215.,300.,hp.y)*fogLay.w;if(hs>0.){
#ifdef FLAT_SHADED
 vec3 hn=normalize(cross(dFdx(vFogP),dFdy(vFogP)))*mat3(viewMatrix);
#else
 vec3 hn=normalize(vNormal)*mat3(viewMatrix);
#endif
 float hq=.5+.25*sin(hp.x*.031+sin(hp.z*.043)*2.)+.25*sin(hp.z*.37+sin(hp.x*.29)*2.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.85,.93),hs*smoothstep(.35,.75,abs(hn.y))*(.5+.45*hq));}}
#endif`;
 // AgX with a photographic look: a little more contrast and colour than the neutral curve
 const t=C.tonemapping_pars_fragment,n=t.replace(/color\s*=\s*agxDefaultContrastApprox\(\s*color\s*\);/,'$&\n color=pow(max(color,vec3(0.)),vec3(1.22));{float l=dot(color,vec3(.2126,.7152,.0722));color=max(vec3(0.),l+1.3*(color-l));}');
 if(n===t)console.warn('sky-weather: tone curve not found');C.tonemapping_pars_fragment=n;
 const add=u=>{for(const k in A)u[k]={value:A[k]}};add(THREE.UniformsLib.fog);for(const k in THREE.ShaderLib)if(THREE.ShaderLib[k].uniforms?.fogColor)add(THREE.ShaderLib[k].uniforms)}

/** tileable noise: r = cloud fields (evenly spread 0..1, so a threshold is a cover), g = puffy detail */
export function cloudTexture(){const N=512,P=new Uint8Array(512);let s=11;const r=()=>(s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296;for(let i=0;i<256;i++)P[i]=i;for(let i=255;i>0;i--){const j=r()*(i+1)|0,t=P[i];P[i]=P[j];P[j]=t}for(let i=0;i<256;i++)P[i+256]=P[i];
 const GX=[],GY=[];for(let i=0;i<256;i++){const a=i/256*Math.PI*2;GX.push(Math.cos(a));GY.push(Math.sin(a))}
 const pn=(x,y,m)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*f*(f*(f*6-15)+10),v=g*g*g*(g*(g*6-15)+10),h=(a,b)=>P[P[a%m]+b%m],d=(a,b,c,e)=>{const q=h(a,b);return GX[q]*c+GY[q]*e};const a=d(i,j,f,g),b=d(i+1,j,f-1,g),c=d(i,j+1,f,g-1),e=d(i+1,j+1,f-1,g-1);return(a+(b-a)*u+(c-a)*v+(a-b-c+e)*u*v)*1.5};
 const R=new Float32Array(N*N),G=new Float32Array(N*N);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=i/N,y=j/N;let a=0,b=0,w=1;for(let o=0,f=4;o<5;o++,f*=2){const n=pn(x*f,y*f,f);a+=w*(o<1?n:.72*n+.28*(.35-Math.abs(n)));w*=.52}w=1;for(let o=0,f=14;o<4;o++,f*=2){b+=w*(.5-Math.abs(pn(x*f+.3,y*f+.7,f)));w*=.55}R[j*N+i]=a;G[j*N+i]=b}
 const even=a=>{const n=a.length,o=Float32Array.from(a).sort();return v=>{let l=0,h=n-1;while(l<h){const m=(l+h)>>1;o[m]<v?l=m+1:h=m}return l/n}},er=even(R),eg=even(G),D=new Uint16Array(N*N*2),H=THREE.DataUtils.toHalfFloat;for(let i=0;i<N*N;i++){D[i*2]=H(er(R[i]));D[i*2+1]=H(eg(G[i]))}
 const t=new THREE.DataTexture(D,N,N,THREE.RGFormat,THREE.HalfFloatType);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t}

export const domeVert='varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}';
export const domeFrag=`varying vec3 d;uniform vec3 sun,moon,hor,zen,glow,pink,sunC,cAmb,grey,hazeC,ground,layC;uniform vec2 drift;uniform float cov,cir,over,rough,env,night,disc,above,time;uniform sampler2D noise;
#define BASE 1100.
#define TOP 1950.
float dens(vec3 p,float lod,float fine){float y=(p.y-BASE)/(TOP-BASE);if(y<0.||y>1.)return 0.;float n=textureLod(noise,(p.xz+drift)/11000.,lod+2.2).r,m=(n-1.+cov)/max(cov,.05);if(m<=0.)return 0.;
 float g=textureLod(noise,(p.xz+drift*1.1+p.y*vec2(.14,-.1)+55.*vec2(sin(p.y*.0083),cos(p.y*.0061)))/3100.,fine).g;g=.5*g+.5*textureLod(noise,vec2(dot(p.xz+drift,vec2(.8,.6)),p.y*1.7)/2900.,fine).g;g=clamp((g-.5)*1.3+.5,0.,1.);float e=sqrt(m)*1.15-y-.42*(1.-g)*(.35+y);return smoothstep(0.,.75,e)*smoothstep(0.,.05+.12*g,y);}
vec4 clouds(vec3 v,vec3 haze){if(v.y<.018||cov<.02)return vec4(0.);float t0=BASE/v.y,t1=min(TOP/v.y,t0+7000.),dt=(t1-t0)/float(STEPS),lod=max(0.,log2(t0/7000.)),fine=max(lod+2.,log2(dt/13.));
 float j=.2+.6*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float T=1.,mu=max(dot(v,sun),0.);vec3 c=vec3(0.);float ph=.75+1.5*pow(mu,10.)+.5*mu*mu;float t=t0+dt*j;
 for(int i=0;i<STEPS;i++){vec3 p=v*t;float q=dens(p,lod,fine);if(q>.01){float od=dens(p+sun*130.,lod+.5,fine+.5)*130.+dens(p+sun*380.,lod+1.,fine+1.)*330.;float L=exp(-od*.0075)*.8+.2*exp(-od*.0015);float a=1.-exp(-q*min(dt,160.)*.016),y=(p.y-BASE)/(TOP-BASE);
   c+=T*a*(sunC*L*ph*.3+cAmb*(.72+.5*y));T*=1.-a;if(T<.03)break;}t+=dt;}
 float al=1.-T;float hz=1.-exp(-t0/26000.);return vec4(mix(c,haze*al,hz),al)*smoothstep(.018,.07,v.y);}
void main(){vec3 v=normalize(d);float h=max(v.y,0.),s=max(dot(v,sun),0.);
 vec3 haze=hazeC+glow*(.45*pow(s,4.)+.55*pow(s,24.));
 vec3 c=mix(haze,mix(hor,zen,1.-exp(-h*2.6)),1.-exp(-h*16.));
 c+=glow*(.4*pow(s,5.)*exp(-h*4.)+.35*pow(s,60.)+.7*pow(s,700.));
 {float a=max(-dot(normalize(v.xz+1e-4),normalize(sun.xz+1e-4)),0.);c+=pink*pow(a,.8)*exp(-pow((h-.13)/.09,2.));}
 vec3 cd=zen;float vis=1.;
 if(env<.5){float r=length(v-sun);c+=sunC*disc*(1.-smoothstep(.0052,.0062,r))*12.;
  vec3 mq=v-moon;float mr=length(mq)/.0075;if(mr<1.3&&night>.02){vec3 up=normalize(cross(moon,vec3(.2,1.,.1))),rt=cross(up,moon);vec2 q=vec2(dot(mq,rt),dot(mq,up))/.0075;float z=sqrt(max(0.,1.-dot(q,q)));vec3 n=q.x*rt+q.y*up-moon*z;float lit=smoothstep(-.1,.35,dot(n,sun));float mar=texture2D(noise,q*.06+.37).r;c+=vec3(1.,.95,.85)*night*lit*(.75+.55*smoothstep(.3,.6,mar))*(1.-smoothstep(.94,1.,mr))*1.5;}
  if(night>.02)c+=vec3(.05,.055,.065)*night*(exp(-length(mq)*16.)*.35+exp(-length(mq)*60.)*.8);}
 if(v.y>.0){if(cir>.01){vec2 q=v.xz/(v.y+.09)*.16+drift*.00001;q=mat2(.8,.6,-.6,.8)*q;q.x*=.32;q+=.16*(textureLod(noise,q*.4,5.).rg-.5);float a=texture2D(noise,q,1.6).r*.6+texture2D(noise,q*vec2(1.6,4.1)+.4,1.2).r*.4;a=smoothstep(.95-cir*.6,1.1,a)*smoothstep(.02,.3,v.y);c=mix(c,sunC*(.17+.4*pow(s,12.))+cAmb*.75,a*.75);}
  vec4 k=clouds(v,haze);c=c*(1.-k.a)+k.rgb;
  if(over>.005){vec2 q=v.xz/(v.y+.16)*.11+drift*.00003;float a=texture2D(noise,q).r,b=texture2D(noise,q*3.1+.2,2.).g,m=mix(a,b,.35);vec3 o=grey*(1.+rough*(m-.5)*1.5+.25*h);o+=sunC*.02*pow(s,6.);float gap=smoothstep(.0,.16,m-1.+min(1.,over*1.12)+.02+.16*smoothstep(.8,1.,over));o=mix(o,hazeC,exp(-h*9.));c=mix(c,o,gap*smoothstep(.0,.5,over));}}
 else{c=mix(haze,ground,env*smoothstep(0.,-.12,v.y));if(above>.01&&v.y<0.){vec2 q=v.xz/max(-v.y,.01)*.02+drift*.00002;float m=texture2D(noise,q).r;c=mix(c,mix(layC*(.72+.5*m),haze,exp(v.y*22.)),above);}}
 gl_FragColor=vec4(min(c,vec3(80.)),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;

export const starVert='attribute float mag;attribute vec3 tint;varying vec3 c;uniform float px,gain;void main(){vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(mat3(modelMatrix)*position,1.);vec3 w=normalize(mat3(modelMatrix)*position);gl_Position=p.xyww;float b=pow(2.512,1.4-mag);gl_PointSize=px*clamp(1.3+1.5*sqrt(b)*.8,1.4,4.6);c=tint*gain*min(3.,.25+b*.9)*smoothstep(.02,.35,w.y);}';
export const starFrag='varying vec3 c;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*exp(-r*r*3.5),1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}';
/** drops and flakes live in a box around the camera and wrap round as it moves */
export const fallVert=`attribute vec4 seed;uniform vec3 box,vel,cv;uniform float t,amt,size,len,flake;uniform vec3 off;varying vec2 q;varying float a;void main(){q=position.xy;float k=.75+.5*fract(seed.w*7.3);vec3 p=seed.xyz*box+off*k;if(flake>.5)p.xz+=.35*vec2(sin(t*1.3*k+seed.w*40.),cos(t*1.1*k+seed.w*60.));
 p=mod(p-cameraPosition,box)-box*.5;float d=length(p);vec4 v=viewMatrix*vec4(p+cameraPosition,1.);
 if(flake>.5)v.xy+=position.xy*size*(.6+.8*fract(seed.w*3.1));else{vec3 w=mat3(viewMatrix)*(vel*k-cv)*len;vec2 s=normalize(vec2(-w.y,w.x)+1e-5);v.xyz+=w*position.y;v.xy+=s*position.x*size*max(1.,d*.22);}
 a=step(seed.w,amt)*smoothstep(.5,1.6,d)*(1.-smoothstep(box.x*.32,box.x*.5,d));gl_Position=projectionMatrix*v;if(a<=0.)gl_Position=vec4(2.,2.,2.,1.);}`;
export const fallFrag='varying vec2 q;varying float a;uniform vec3 col;uniform float flake,op;void main(){float m=flake>.5?smoothstep(1.,.25,length(q)):(1.-q.x*q.x)*(1.-q.y*q.y);gl_FragColor=vec4(col,a*op*m);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}';
