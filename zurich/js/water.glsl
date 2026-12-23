// Owner: water. wav(p) = wave height at world x,z; waterColor(p) = the colour of the water itself (reflections come on top).
// With systems/water.js (WATER_SYS) each point also knows gQ = (side of the quay line, nearness to the bank 0..1 within 12 m, flow direction x,z); without it everything is calm lake.
vec4 gQ=vec4(0.);vec4 gWC=vec4(0.);float gFoam=0.;
#ifdef WATER_SYS
uniform vec4 uWk[24],uLp[16];uniform int uWn,uLn;uniform vec3 uSunD;uniform float uDayW;
float wakeH(vec2 p){float h=0.;for(int i=0;i<24;i++){if(i>=uWn)break;vec4 w=uWk[i];float d=distance(p,w.xy)-w.z*1.1;h+=w.w*exp(-w.z*.45-abs(d)*1.3)*sin(d*4.2);}return h;}
float wakeF(vec2 p){float h=0.;for(int i=0;i<24;i++){if(i>=uWn)break;vec4 w=uWk[i];float d=distance(p,w.xy)/(.5+w.z*.35);h+=max(w.w-.35,0.)*exp(-w.z*.8-d*d);}return h;}
#else
float wakeH(vec2 p){return 0.;}
float wakeF(vec2 p){return 0.;}
#endif
float wLake(vec2 p,float ld){vec2 a=mat2(.86,.5,-.5,.86)*p;float t=uTime,g=.55+.9*n3(vec3(p*.06-t*.05,2.));
 float h=.42*n3(vec3(a*vec2(.7,.26)+vec2(-t*.5,0.),t*.3))+g*.27*n3(vec3(a*vec2(2.3,1.1)+vec2(-t*.9,t*.1),t*.5));
 if(ld<90.)h+=g*(1.-ld/90.)*(.1*n3(vec3(mat2(.8,-.6,.6,.8)*p*vec2(5.2,3.4)+vec2(-t*1.3,t*.4),t*.9))+(ld<25.?.034*n3(vec3(p*13.+vec2(-t*1.5,t),t*1.6))*(1.-ld/25.):0.));return h;}
float wFlow(vec2 p,vec2 f){float t=uTime,ld=distance(wp,cameraPosition);vec2 s=vec2(-f.y,f.x);vec2 q=vec2(dot(p,s),dot(p,f));
 return .3*n3(vec3(q*vec2(.55,.45),t*.3))+.2*n3(vec3(q*vec2(1.9,1.7)+7.,t*.6))+.11*n3(vec3(q*vec2(4.6,4.1),t*1.1))+(ld<25.?.035*n3(vec3(q*12.,t*1.7))*(1.-ld/25.):0.);}
float wRiver(vec2 p){vec2 v=gQ.zw;float t=uTime*.25,a=fract(t),b=fract(t+.5);vec2 f=normalize(v+1e-5);
 // two layers drift downstream and take turns, so the pattern never tears
 return mix(wFlow(p-v*a*3.4,f),wFlow(p-v*b*3.4+31.7,f),abs(a*2.-1.));}
float wav(vec2 p){float ld=distance(wp,cameraPosition),s=smoothstep(.12,.45,length(gQ.zw)),h=0.;
 if(s<.99)h+=(1.-s)*wLake(p,ld);if(s>.01)h+=s*wRiver(p);return h+wakeH(p);}
vec3 waterColor(vec2 p){
 if(gK.r<.02)return vec3(0.);if(gWC.w>.5)return gWC.rgb;
 float s=smoothstep(.12,.45,length(gQ.zw)),big=n3(vec3(p*.045,uTime*.02)),mid=n3(vec3(p*.3,3.));
 vec3 c=mix(vec3(.016,.082,.092),vec3(.026,.098,.062),s)*(.72+.5*big);
 // clear water: the gravelly bed shows near the bank and when you look steeply down
 vec3 V=cameraPosition-wp;float dn=clamp(V.y/length(V),0.,1.),sh=smoothstep(.35,1.,gQ.y+mid*.25-.12);
 float peb=length(V)<60.?n3(vec3(p*3.2+(wav(p)-.4)*.5,1.))*.6+n3(vec3(p*9.,2.))*.4:.5;
 vec3 bed=mix(vec3(.085,.115,.06),vec3(.23,.225,.14),peb*peb*1.4);
 c=mix(c,bed*mix(vec3(.75,1.,.85),vec3(1.),sh),sh*(.25+.6*dn));
 // foam: steps and weirs (sloping water), the lapping edge, wakes
 vec2 f=normalize(gQ.zw+vec2(1e-4,0.)),q=vec2(dot(p,vec2(-f.y,f.x)),dot(p,f));
 float sl=smoothstep(.0012,.02,1.-wn.y)*smoothstep(.1,.3,length(gQ.zw));
 float st=n3(vec3(q.x*2.6,q.y*.7-uTime*2.2,uTime*.7))*.6+n3(vec3(q.x*8.,q.y*2.6-uTime*4.,uTime))*.4;
 float lap=smoothstep(.955+.03*sin(uTime*.9+mid*9.),1.,gQ.y)*smoothstep(.5,.75,n3(vec3(p*4.,uTime*.6)))*.35;
 gFoam=clamp(sl*smoothstep(.62-.42*sl,.8-.3*sl,st)+lap+wakeF(p)*smoothstep(.25,.7,n3(vec3(p*4.5,uTime*.8))),0.,1.);
 c=mix(c,vec3(.68,.74,.72),gFoam*.85);gWC=vec4(c,1.);return c;}
#ifdef WATER_SYS
// what the ripples mirror besides the sky: the houses along the river, the sun's glitter, the lamps at night
void waterLight(inout vec3 c,vec3 N){
 vec3 v=wp-cameraPosition;float ld=length(v);vec3 I=v/ld,R=reflect(I,N);R.y=abs(R.y);
 float F=(.02+.98*pow(1.-clamp(dot(-I,N),0.,1.),5.))*(1.-gFoam)*gK.r,s=smoothstep(.12,.45,length(gQ.zw));
 if(s>.01){float D=30.,l=max(length(R.xz),.02),hh=R.y/l*D;vec2 hit=wp.xz+R.xz/l*D;float H=8.+9.*n3(vec3(hit*.08,1.)),k=n3(vec3(hit*.11,5.));
  vec3 w=mix(vec3(.36,.31,.22),vec3(.47,.44,.37),k);w=mix(w,vec3(.09,.13,.07),smoothstep(.62,.72,n3(vec3(hit*.06,9.))));w*=.72+.28*smoothstep(-.2,.3,sin(hh*2.05));w=mix(vec3(.13,.13,.11),w,smoothstep(1.2,2.6,hh));
  vec3 e=w*(uDayW*.75+.015)+vec3(1.,.62,.28)*uNight*.5*smoothstep(.62,.8,n3(vec3(hit*.55,floor(hh/3.))))*step(2.6,hh);
  c=mix(c,e,s*F*.85*smoothstep(H+1.5,H-1.5,hh));}
 if(uDayW>.05&&uSunD.y>0.){float z=exp2(floor(log2(max(ld*.012,.06))));vec3 g=vec3(floor(wp.xz/z),floor(uTime*7.));float r=h31(g);
  vec2 j=vec2(h31(g+3.7),h31(g+9.1))-.5;vec3 Q=reflect(I,normalize(N+vec3(j.x,0.,j.y)*.28));c+=vec3(1.,.93,.8)*step(.9,r)*pow(max(dot(Q,uSunD),0.),260.)*9.*uDayW*gK.r*(1.-uWet*.9);}
 if(uNight>.05){vec2 a=normalize(I.xz),n=N.xz;for(int i=0;i<16;i++){if(i>=uLn)break;vec3 L=uLp[i].xyz-wp;float d=length(L.xz);vec2 b=L.xz/d;if(dot(a,b)<.8)continue;
   float x=(a.x*b.y-a.y*b.x)+dot(n,vec2(-a.y,a.x))*.35,el=L.y/d-I.y/-length(I.xz)*1.;el+=dot(n,a)*.9;
   c+=vec3(1.,.72,.42)*uNight*F*uLp[i].w*exp(-x*x*2600.-el*el*28.)*4.5;}}
}
#endif
