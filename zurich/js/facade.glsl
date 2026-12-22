// Owner: facades.
// facade(col): paints a wall or roof. vU = metres along the wall and above the ground; vW = wall width (-1 = roof), eaves height (or steepness), random seed, building kind.
// kinds: 0 homes,1 old town,2 office,3 industry,4 house,5 church,6 shed,7 public,8 open roof,9 tower/tank,10 glasshouse
void facade(inout vec3 c){
 float cl=floor(vW.w+.5),sd=vW.z,dist=length(wp-cameraPosition),nr=clamp(1.-dist/70.,0.,1.);
 if(vW.x<0.){roof(c);return;}
 float u=vU.x,v=vU.y,W=vW.x,H=vW.y;
 c*=.93+.1*n3(wp*vec3(.7,.35,.7));c*=1.-.12*smoothstep(1.2,0.,v);c*=.97+.06*n3(wp*11.)*nr;
 if(cl==6.||cl==8.||cl==9.){if(cl==6.&&W>3.){float g=step(abs(fract(u/3.)-.5),.4)*step(v,2.1);c=mix(c,c*.7+.05*step(.9,fract(v*4.)),g);}return;}
 float ff=cl==1.?3.3:cl==2.?3.7:cl==5.?9.:3.; float fh=max(2.5,H/max(1.,floor(H/ff+.35)));
 float bay=cl==1.?2.1+sd*.6:cl==2.?1.5+floor(sd*3.)*.6:cl==3.?4.2:cl==5.?5.5:2.4+sd*1.1;
 float n=floor(max(0.,W-.5)/bay);if(n<1.||W<1.4)return;
 float m=(W-n*bay)*.5,x=(u-m)/bay,y=v/fh,ix=floor(x),iy=floor(y);if(x<0.||x>=n||v>H-.25||v<0.)return;
 float fx=(fract(x)-.5)*bay,fy=fract(y)*fh;vec3 id=vec3(ix+floor(wp.x*.02),iy,sd*91.);float r1=h31(id),r2=h31(id+7.);
 float w=cl==2.?bay*.94:cl==1.?.95:cl==3.?3.2:cl==5.?1.2:1.15+step(.6,sd)*.45,h=cl==2.?fh*.72:cl==1.?1.65:cl==3.?fh*.6:cl==5.?5.:1.45,s=cl==2.?fh*.16:cl==5.?2.2:.95;
 bool shop=iy<1.&&(cl==1.||cl==2.||cl==0.&&sd>.55)&&W>5.;
 vec3 trim=cl==1.||cl==7.?vec3(.62,.58,.5):cl==2.?vec3(.17,.18,.19):vec3(.8,.79,.76);
 if(shop){w=bay*.84;h=fh*.74;s=.35;trim=mix(vec3(.12,.13,.13),vec3(.3,.2,.14),step(.5,h31(vec3(sd,1.,2.))));}
 float ax=abs(fx),ay=fy-s;float inW=step(ax,w*.5)*step(0.,ay)*step(ay,h),inF=step(ax,w*.5+.13)*step(-.13,ay)*step(ay,h+.13);
 if(cl==5.&&ay>h-w*.8)inW=inF=0.;
 // shutters: green, brown, grey or blue, some closed
 if((cl==1.||cl==4.||cl==0.&&sd<.35)&&!shop){float q=step(ax,w*1.02)*step(w*.5+.05,ax)*step(0.,ay)*step(ay,h);vec3 sc=sd<.12?vec3(.1,.2,.14):sd<.3?vec3(.27,.16,.1):sd<.6?vec3(.33,.35,.34):sd<.8?vec3(.13,.25,.2):vec3(.17,.25,.33);if(ax<w*.5+w*.5&&w*2.05<bay)c=mix(c,sc*(.8+.3*step(.5,fract(ay*9.))*nr+.1),q);}
 // balconies on newer homes
 if(cl==0.&&sd>.5&&iy>.5){float b=step(.5,fract(ix*.5+sd));if(b>.5){float q=step(ax,bay*.48);c=mix(c,vec3(.5,.52,.52)*(.7+.3*step(.5,fract(fx*7.))),q*step(fy,.95)*step(.12,fy)*.8);c*=1.-.35*q*step(fh-.35,fy);}}
 if(inF>.5&&inW<.5)c=trim*(.9+.1*r1);
 if(inW>.5){float bar=min(abs(fx),min(abs(ax-w*.5),min(ay,h-ay)));float mb=1.-smoothstep(.025,.045,shop?abs(ax-w*.5):bar);mb=max(mb,shop?0.:1.-smoothstep(.02,.04,abs(ay-h*.68)));
  float cur=step(.55,r1)*smoothstep(.55,.95,ax/(w*.5));vec3 g=mix(vec3(.035,.05,.06),vec3(.36,.34,.31),cur*.7+.12*step(.85,r2));if(shop)g=mix(vec3(.09,.08,.07),vec3(.4,.33,.25)*r2,step(ay,h*.45)*step(.3,h31(floor(vec3(fx*3.,ay*3.,ix)))));
  c=mix(g,trim,mb*nr);gGlass=(1.-mb*nr)*(1.-cur*.5);
  float on=shop?1.:step(cl==2.?.62:.58,r2);vec3 lc=mix(vec3(1.,.62,.3),vec3(1.,.82,.6),r1);gEm=lc*on*uNight*(shop?1.25:.8)*(1.-mb)*(.55+.45*n3(vec3(fx*2.,ay*2.,r1*40.)));}
 // soft shadow under the head of each opening and a string course per storey on old houses
 c*=1.-.45*inW*smoothstep(.35,0.,h-ay)*(1.-uNight);
 if((cl==1.||cl==7.)&&abs(v-fh)<.12)c=trim;
 if(v<.6&&cl!=2.&&!shop)c=mix(c,c*.72,.8);
}
