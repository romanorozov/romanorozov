// roof(col): vU = metres along the eaves and up the slope (flat roofs: x,z); vW.y = steepness (1 = flat), vW.z = random seed, vW.w = kind. Owner: roofs.
// systems/roofs.js later sets vU.y to metres above the eaves and vW.x to -1 minus the length of the slope. The palette and picks are repeated in systems/roofs-worker.js.
const vec3 RCL[10]=vec3[10](vec3(0.132,0.085,0.066),vec3(0.180,0.105,0.078),vec3(0.219,0.128,0.093),vec3(0.115,0.088,0.074),vec3(0.164,0.115,0.092),vec3(0.253,0.142,0.098),vec3(0.098,0.068,0.057),vec3(0.191,0.132,0.104),vec3(0.145,0.084,0.064),vec3(0.072,0.070,0.070));
float rgrid(float x,float w,float e){float f=abs(fract(x+.5)-.5);return mix(1.-smoothstep(w*.5,w*.5+e,f),w,smoothstep(.25,.6,e));}
void seams(inout vec3 c,float u,float v,float P,float ex,float dk){float s=rgrid(u/P,.07,ex/P);c*=1.-dk*s;c*=1.+.22*rgrid(u/P-.075,.06,ex/P);c*=.92+.12*h31(vec3(floor(u/P),floor(v/3.1),2.));}
void roof(inout vec3 c){
 float sd=vW.z,cl=floor(vW.w+.5),D=length(wp-cameraPosition),nr=clamp(1.-D/70.,0.,1.);
 vec2 e=max(vec2(length(vec2(dFdx(vU.x),dFdy(vU.x))),length(vec2(dFdx(vU.y),dFdy(vU.y)))),.002);
 float r2=fract(sd*13.7),big=n3(wp*.22+sd*40.),mid=n3(wp*vec3(.9,.7,.9)),fin=n3(wp*7.);
 bool grey=c.g>c.r*.8;
 if(cl>9.5){float g=max(rgrid(vU.x/1.1,.06,e.x/1.1),rgrid(vU.y/1.6,.05,e.y/1.6));c=mix(vec3(.10,.15,.15),vec3(.62,.66,.64),g);gGlass=.8*(1.-g);return;}
 if(vW.y<.985){
  float u=vU.x,v=vU.y;bool info=vW.x<-1.01;float top=info?-vW.x-1.-v:9.;
  bool mans=vW.y<.52&&(cl<.5||cl==2.||cl==7.);
  if(mans&&r2<.38){ // slate
   c=mix(vec3(.052,.056,.064),vec3(.085,.082,.088),fract(sd*31.));float w=smoothstep(.05,.2,e.y),r=v/.16,row=floor(r),k=u/.24+mod(row,2.)*.5;
   c*=mix(.78+.5*h31(vec3(floor(k),row,sd*9.)),1.,w);c*=1.-.45*(1.-w)*max(smoothstep(.8,1.,1.-fract(r)),rgrid(k,.05,e.x/.24));gGlass=.25;c*=.85+.3*mid;
  }else if(grey||(mans&&r2<.62)){ // standing seam sheet: zinc, weathered copper, painted steel
   vec3 m=grey?c*.8:fract(sd*31.)<.3?vec3(.16,.27,.22):fract(sd*31.)<.6?vec3(.13,.085,.06):vec3(.19,.195,.19);c=m*(.8+.25*big+.2*mid);
   c*=.9+.2*n3(vec3(u*3.,v*.25,sd));seams(c,u,v,cl==3.?.33:.55,e.x,.45);gGlass=.18;
  }else{ // clay Biberschwanz
   vec3 b=RCL[int(fract(sd*7.31)*10.)];
   float mix2=fract(sd*17.9);vec3 b2=RCL[int(fract(sd*23.3)*9.)];
   float w=smoothstep(.06,.24,max(e.x,e.y)),r=v/.165,x0=u/.18,row=floor(r),fx=fract(x0+mod(row,2.)*.5)-.5;
   r+=fx*fx*1.5*(1.-w);row=floor(r);float k=floor(x0+mod(row,2.)*.5),h=h31(vec3(k,row,floor(sd*999.)));
   // single tiles of the second firing, more of them in patches
   float am=mix2*.45+.5*smoothstep(.45,.75,big);b=mix(b,b2,mix(step(h,am)*.85,am*.85,w));
   b*=mix(.78+.44*fract(h*57.3),1.,w);
   b*=.8+.4*mix(mid,n3(vec3(u*1.6,v*.35,sd*30.)),.5);
   // a newly laid patch here and there
   vec2 pq=vec2(floor(u/4.7+sd*9.),floor(v/3.3));if(h31(vec3(pq,floor(sd*777.)))>.965)b=mix(b,vec3(.27,.135,.085),.6);
   float fr=fract(r);b*=1.-(1.-w)*(.5*smoothstep(.80,1.,1.-fr)+.28*rgrid(x0+mod(row,2.)*.5,.07,e.x/.18));b*=1.+(1.-w)*.12*smoothstep(.75,1.,fr);
   // moss and lichen: damp north sides, more towards the eaves
   float age=fract(sd*41.7),north=.5-.5*wn.z,mo=smoothstep(.55,.95,mid*.55+fin*.3+north*.28+age*.25-.12+(info?.15*exp(-v*.7):0.));
   b=mix(b,vec3(.085,.10,.038),mo*.6);b=mix(b,vec3(.30,.29,.24),smoothstep(.68,.8,fin)*.3*age*nr);
   if(info){b*=1.-.28*exp(-v*2.5)-.25*exp(-max(top,0.)*3.);}
   c=b;
  }
 }else{ // flat
  float r3=fract(sd*5.13),t=n3(wp*vec3(.35,.1,.35));bool old=cl==1.;
  if(vW.x<-1.002||(old?r3<.55:r3<.12)){c=vec3(.20,.21,.21)*(.75+.35*t+.15*mid);seams(c,vU.x,vU.y,.6,e.x,.4);gGlass=.15;}
  else if(!old&&r3<.48){ // sedum
   float a=n3(wp*vec3(1.7,.2,1.7)),b=n3(wp*vec3(.5,.2,.5)+7.);c=mix(vec3(.105,.125,.045),vec3(.20,.18,.075),a);c=mix(c,vec3(.20,.085,.06),smoothstep(.55,.75,b)*.6);c=mix(c,vec3(.30,.28,.25),smoothstep(.62,.72,t)*.6);c*=.7+.6*mix(.5,n3(wp*11.),nr);
  }else if(r3<.84){ // round gravel
   float g=mix(.5,h31(floor(wp*22.)),clamp(1.-e.x*14.,0.,1.));c=mix(vec3(.24,.235,.215),vec3(.34,.325,.29),fract(sd*31.))*(.72+.3*t+.12*mid)*(.65+.7*g);c=mix(c,vec3(.12,.13,.07),smoothstep(.62,.85,mid*.6+t*.45)*.45);
  }else{ // bitumen sheets
   c=mix(vec3(.10,.10,.105),vec3(.19,.19,.185),fract(sd*31.))*(.8+.3*t+.15*mid);c*=1.-.3*rgrid(vU.x,.05,e.x);c=mix(c,vec3(.05),smoothstep(.72,.78,t)*.35);gGlass=.12*uWet;}
 }
}
