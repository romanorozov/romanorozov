// Owner: facades.
// facade(col): paints a wall or roof. vU = metres along the wall and above the ground; vW = wall width (-1 = roof), eaves height (or steepness), random seed, building kind.
// kinds: 0 homes,1 old town,2 office,3 industry,4 house,5 church,6 shed,7 public,8 open roof,9 tower/tank,10 glasshouse
// Styles (st): 0 old town, 1 Gründerzeit plaster, 2 Gründerzeit brick, 3 1950s housing, 4 modern housing, 5 stone commercial, 6 curtain wall,
//              7 industry, 8 timber house, 9 plastered house, 10 public, 11 church, 12 glasshouse, 13 ribbon windows in concrete.
// Every edge is box filtered with the size of a pixel on the wall (gE), and cells smaller than a few pixels fade to their mean, so nothing shimmers.
#if NUM_DIR_LIGHTS>0
#define facade(c) facadeL(c,normalize((vec4(directionalLights[0].direction,0.)*viewMatrix).xyz))
#else
#define facade(c) facadeL(c,vec3(0.,1.,0.))
#endif
vec2 gE;
float iv(float x,float a,float b,float e){return clamp((x-a)/e+.5,0.,1.)-clamp((x-b)/e+.5,0.,1.);}
float rc(vec2 p,vec2 a,vec2 b){return iv(p.x,a.x,b.x,gE.x)*iv(p.y,a.y,b.y,gE.y);}
// repeated line of width w every P metres, centred on 0
float rep(float x,float P,float w,float e){float f=(fract(x/P+.5)-.5)*P;return mix(iv(f,-w*.5,w*.5,e),w/P,smoothstep(.3,.7,e/P));}
float ell(vec2 p,vec2 r){float l=length(p/r);return clamp((1.-l)*min(r.x,r.y)/max(gE.x,gE.y)+.5,0.,1.);}
const int DG[10]=int[10](6920598,4609092,6915119,16279702,4611908,15825046,6388118,16270370,6908310,6921862);
float dbit(ivec2 q,int d){return q.x<0||q.x>3||q.y<0||q.y>5?0.:float((DG[d]>>(q.y*4+q.x))&1);}
float digit(vec2 p,int d){vec2 q=p*vec2(4.,6.)-.5,i=floor(q),f=q-i;ivec2 k=ivec2(i);
 return smoothstep(.36,.62,mix(mix(dbit(k,d),dbit(k+ivec2(1,0),d),f.x),mix(dbit(k+ivec2(0,1),d),dbit(k+ivec2(1,1),d),f.x),f.y));}
// number of n digits centred on p=0, each .7*h wide and h high
float number(vec2 p,int v,int n,float h){float a=h*.8,x=p.x/a+float(n)*.5,i=floor(x);if(i<0.||i>=float(n)||abs(p.y)>h*.5)return 0.;
 int k=n-1-int(i);for(int j=0;j<k;j++)v/=10;return digit(vec2((fract(x)-.5)*a/(h*.62)+.5,p.y/h+.5),v%10);}
vec3 brickwork(vec3 c,vec2 p){float r=floor(p.y/.077),k=p.x/.25+mod(r,2.)*.5,f=1.-smoothstep(.02,.07,max(gE.x*.4,gE.y));
 c*=mix(1.,.86+.26*h31(vec3(floor(k),r,3.)),f);return mix(c,vec3(.42,.39,.34),f*.75*max(iv(fract(p.y/.077)*.077,0.,.011,gE.y),iv(fract(k)*.25,0.,.011,gE.x)));}
// cut stone blocks: dark joint, light lower edge
vec3 ashlar(vec3 c,vec2 p,float bw,float bh,float g){float r=floor(p.y/bh),k=p.x/bw+mod(r,2.)*.5;float f=1.-smoothstep(.1,.3,max(gE.x,gE.y));
 c*=mix(1.,.9+.2*h31(vec3(floor(k),r,9.)),f);float y=fract(p.y/bh)*bh,x=fract(k)*bw;
 c*=1.-.5*max(iv(y,0.,g,gE.y),iv(x,0.,g,gE.x));return c*(1.+.16*iv(y,bh-.03,bh,gE.y));}
vec3 goods(float h){return h<.2?vec3(.45,.05,.05):h<.36?vec3(.05,.12,.27):h<.5?vec3(.55,.42,.22):h<.65?vec3(.62,.58,.5):h<.8?vec3(.05,.05,.06):h<.9?vec3(.1,.25,.16):vec3(.6,.25,.05);}
void facadeL(inout vec3 c,vec3 L){
 vec2 P=vU;gE=max(vec2(length(vec2(dFdx(P.x),dFdy(P.x))),length(vec2(dFdx(P.y),dFdy(P.y)))),.0015);
 if(vW.x<0.){roof(c);return;}
 int cl=int(vW.w+.5);float u=P.x,v=P.y,W=vW.x,H=vW.y,q0=floor(vW.z*4095.+.5);
 // gs: the street at both ends of the wall, metres from the storey line (0 = level)
 vec2 gs=max(abs(vS.x),abs(vS.y))>.5?vS:vec2(0.);bool slo=gs.x!=0.||gs.y!=0.;float gy=mix(gs.x,gs.y,clamp(u/W,0.,1.));
 float a=h31(vec3(q0,3.,7.)),b=h31(vec3(q0*.37,11.,5.)),e=h31(vec3(q0*.71,1.,19.));
 float near=1.-smoothstep(25.,80.,length(wp-cameraPosition));
 // plaster: broad patches, fine grain, rain streaks, damp foot
 float patchy=n3(wp*vec3(.6,.3,.6));c*=.9+.16*patchy;if(near>0.)c*=1.+near*(.09*(n3(wp*24.)-.5)+.1*(n3(vec3(wp.x*3.,wp.y*.35,wp.z*3.))-.5));
 c*=1.-.2*smoothstep(1.+patchy,0.,v-gy);
 if(cl==6||cl==8||cl==9){if(cl==6){
   if(c.r>c.b*1.5){c*=1.-.45*rep(u,.16,.014,gE.x);c*=.85+.3*h31(vec3(floor(u/.16),q0,1.))*near;}
   if(W>2.8&&H>2.2){float n=max(1.,floor((W-.4)/2.9)),B=W/n,x=(fract(u/B)-.5)*B;float g=rc(vec2(x,v),vec2(-1.2,0.),vec2(1.2,2.1));vec3 d=mix(vec3(.4,.4,.38),vec3(.16,.2,.18),step(.5,b));d*=1.-.35*rep(v,.35,.02,gE.y);c=mix(c*(1.-.35*rc(vec2(x,v),vec2(-1.27,0.),vec2(1.27,2.19))),d,g);}}
  return;}
 vec3 N=normalize(wn),T=normalize(vec3(N.z,0.,-N.x)),V=normalize(wp-cameraPosition);
 float vn=max(-dot(V,N),.04);vec2 off=vec2(dot(V,T),V.y)/vn; // sideways travel per metre of depth
 float Ln=dot(L,N);vec2 so=vec2(dot(L,T),L.y)/max(Ln,.08);float sun=smoothstep(0.,.12,Ln)*(1.-uNight)*.58;
 // ---- which kind of house
 float inner=smoothstep(3300.,1700.,length(wp.xz-vec2(-450.,-400.))),core=smoothstep(1300.,900.,length(wp.xz-vec2(150.,150.)));
 int st;bool timber=c.r>c.b*2.2&&c.r<.4;
 if(cl==1)st=0;else if(cl==0)st=H>8.5&&H<24.&&a<inner*.82?(b>.8?2:1):H<26.&&b<.6?3:4;
 else if(cl==4)st=timber||a<.16?8:9;else if(cl==2)st=H<30.&&a<core*.8?5:b<.45?6:13;
 else if(cl==3)st=7;else if(cl==5)st=11;else if(cl==7)st=a<.7?10:13;else st=12;
 vec3 sand=mix(vec3(.43,.385,.29),vec3(.33,.335,.27),b),trim=vec3(.74,.73,.69),frame=vec3(.74,.73,.7);
 float gh=2.8,ff=2.8,bay=2.5,w=1.1,h=1.35,s=.9,rv=.14,sw=0.;
 if(st==0){gh=3.1;ff=2.85;bay=1.95+a*.6;w=.92;h=1.5;s=.8;sw=.15;trim=mix(sand,vec3(.5,.47,.41),e);rv=.17;}
 else if(st<=2){gh=3.9;ff=3.35;bay=2.15+a*.5;w=1.08;h=1.95;s=.72;sw=.17;trim=sand*1.08;rv=.2;if(st==2)c=(e>.6?vec3(.31,.105,.065):vec3(.47,.33,.18))*(.85+.2*patchy);}
 else if(st==3){bay=2.7+a*1.;w=1.45+.35*step(.5,e);h=1.4;sw=.05;}
 else if(st==4){gh=ff=3.;bay=3.3+a*1.2;w=2.1+a*.7;h=2.25;s=.12;rv=.2;frame=e<.5?vec3(.05,.052,.055):vec3(.3,.29,.28);}
 else if(st==5){gh=4.5;ff=3.7;bay=2.2+a*.8;w=1.35;h=2.35;s=.65;sw=.2;rv=.28;trim=sand*1.15;c=mix(c*.4,sand*(.85+.25*patchy),.85);frame=e<.5?vec3(.1,.075,.05):vec3(.5,.49,.46);}
 else if(st==6){gh=4.4;ff=3.6;bay=1.45+a*.5;w=bay-.07;h=2.7;s=.78;rv=.04;frame=e<.6?vec3(.06,.065,.07):vec3(.42,.43,.43);}
 else if(st==7){gh=4.6;ff=4.2;bay=4.4;w=3.3;h=2.5;s=1.15;frame=vec3(.09,.12,.12);rv=.12;}
 else if(st==8){gh=2.7;ff=2.6;bay=2.2+a*.5;w=1.;h=1.15;s=.95;sw=.09;trim=vec3(.6,.57,.5);}
 else if(st==9){bay=2.6+a*.9;w=1.05+.3*step(.6,e);h=1.3;sw=.08*step(.4,b);}
 else if(st==10){gh=4.;ff=3.8;bay=2.5+a*.6;w=1.45;h=2.35;s=.85;sw=.18;trim=sand*1.1;rv=.2;}
 else if(st==11){gh=H;bay=5.;w=1.35;h=min(H*.55,8.5);s=H*.26;sw=.22;rv=.35;trim=sand;frame=vec3(.05);}
 else if(st==12){gh=ff=2.4;bay=1.2;w=1.15;h=2.34;s=.03;rv=.02;frame=vec3(.6,.62,.6);}
 else{gh=3.9;ff=3.4;bay=1.3+a*.7;w=bay-.05;h=1.75;s=.9;rv=.12;frame=e<.5?vec3(.07):vec3(.35,.35,.34);}
 // ---- storeys and bays
 float nf=max(0.,floor((H-gh-.3)/ff+.35)),top=st==5||st==1||st==2||st==10?.6:.3;if(nf<.5)gh=min(gh,H-.05);float fh=nf>.5?(H-gh-top)/nf:ff;h*=min(1.12,fh/ff);
 bool shops=(st==0&&e<.62||st==5||(st==1||st==2)&&e<.42||(st==6||st==13)&&cl==2&&e<.45||st==3&&e<.07)&&W>4.6&&gh>2.9&&max(abs(gs.x),abs(gs.y))<1.3;
 float iy=v<gh?0.:1.+floor((v-gh)/fh),fy=v<gh?v:v-gh-(iy-1.)*fh,ch=iy<.5?gh:fh;
 bool g0=iy<.5,shop=shops&&g0;if(g0&&!shop){if(st<=2)s+=.35;if(st==11)s=s;}
 if(shop)bay=max(2.9,min(4.4,bay*(bay<2.4?2.:1.45)));
 float mg=st==6||st==12||st==13?.12:.45,n=floor((W-2.*mg)/bay+.35);bool cells=n>.5&&W>1.7&&gh>2.05&&v>min(-.6,gy-.6);float B=cells?(W-2.*mg)/n:bay;if(st==6||st==13||st==12)w+=B-bay;w=min(w,B-.08);
 float x=(u-mg)/B,ix=clamp(floor(x),0.,max(0.,n-1.)),fx=(x-ix-.5)*B;
 float gb=slo?mix(gs.x,gs.y,(ix+.5)/max(n,1.)):0.,di=!slo?floor(e*n*.999):gs.x*gs.y<0.?clamp(floor(gs.x/(gs.x-gs.y)*n),0.,n-1.):abs(gs.x)<abs(gs.y)?0.:n-1.;
 vec3 id=vec3(ix+floor(W*7.)*.13,iy,q0*.173+floor(N.x*3.+.5));float r1=h31(id),r2=h31(id+7.),r3=h31(id*1.7+3.);
 // above the eaves: windows only where a gable leaves room, all of them on tall wide walls
 if(iy>nf+.5){float cx=abs((ix+.5)*B+mg-W*.5),yt=gh+(iy-1.)*fh+s+h;if(st==11||nf<.5||W<14.&&cx+w*.5+.3>W*.5-(yt-H)*1.05)cells=false;}
 // ---- wall dress
 vec3 wall=c;bool grand=st==1||st==2||st==5||st==10;
 if(st==2&&!g0)c=brickwork(c,P);
 if(cl==3&&c.r>c.b*1.9)c=brickwork(c,P);
 if(st==8){bool wood=timber||v>gh;if(wood){vec3 k=timber?c:vec3(.2,.105,.055);k*=.7+.5*h31(vec3(floor(v/.17),q0,2.))*near+.2*(1.-near);c=k*(1.-.55*rep(v,.17,.018,gE.y));}else c=vec3(.66,.63,.56)*(.85+.2*patchy);}
 if(st==5)c=ashlar(c,P,.95,.46,.012);
 if(grand&&g0&&st!=5)c=ashlar(sand*(.88+.2*patchy),P,1.,.42,b<.6?.035:.012);
 if(st==5&&g0)c*=.93;
 if(st==4&&b>.8&&inner<.6){c=mix(c,vec3(.2,.135,.085)*(.75+.5*h31(vec3(floor(u/.13),1.,q0))*near+.25*(1.-near)),1.)*(1.-.5*rep(u,.13,.014,gE.x));}
 if(st==13)c*=(1.-.3*rep(u-mg,B*3.,.02,gE.x))*(1.-.3*rep(v-gh,fh,.02,gE.y));
 if(st==7&&c.r<c.b*1.9)c*=1.-.22*rep(u,.3,.05,gE.x);
 if(st==6)c=mix(c*.35,vec3(.05,.065,.075),.6);
 // corner stones, string courses, cornice, plinth
 if((grand||st==0&&b>.55)&&W>6.&&st!=5){float k=floor(v/.4),l=mod(k,2.)>.5?.62:.4,d=min(u,W-u);float qn=iv(d,-1.,l,gE.x);vec3 qc=trim*(.88+.24*h31(vec3(k,q0,4.)))*(1.-.45*iv(fract(v/.4)*.4,0.,.018,gE.y));c=mix(c,qc,qn);c*=1.-.25*iv(d,l,l+.03,gE.x);}
 if(grand&&nf>.5){float d=v-gh;c=mix(c,trim*1.05,iv(d,-.18,.12,gE.y));c*=1.-.5*iv(d,-.26,-.18,gE.y)-.0;c*=1.+.12*iv(d,.07,.12,gE.y);
  float t=v-(H-.62);c=mix(c,trim,iv(t,0.,.62,gE.y));c*=1.-.45*iv(t,-.06,0.,gE.y);c*=1.-.4*rep(u,.42,.17,gE.x)*iv(t,.2,.42,gE.y);}
 if(st==0&&e>.5&&nf>.5)c=mix(c,trim,iv(v-gh,-.08,.08,gE.y));
 if(!shop&&st!=6&&st!=12&&st!=4){float pl=st<=2||st==10?.75:.4;vec3 pc=st<=2||st==5||st==10?sand*.72:wall*.55;pl+=gb;c=mix(c,pc*(.85+.25*patchy),iv(v,-19.,pl,gE.y));c*=1.+.18*iv(v,pl-.03,pl,gE.y);}
 // rain pipe near one corner, gutter
 bool pitched=st!=4&&st!=6&&st!=13&&st!=7&&st!=12;
 if(W>7.&&pitched&&e+a*.4<.95){float d=(u-(b<.5?.24:W-.24))/.05;vec3 pc=(st==0||st==2?vec3(.2,.13,.09):vec3(.36,.36,.34))*(.55+.6*sqrt(max(0.,1.-d*d*.9)));c*=1.-.35*iv(d*.05+so.x*.02,-.08,.08,gE.x);c=mix(c,pc*(1.-.3*rep(v,2.,.06,gE.y)),iv(d*.05,-.05,.05,gE.x));}
 float eave=0.;if(pitched){float d=H-v;eave=iv(d,0.,grand?.28*max(so.y,0.):.55*max(so.y,0.),gE.y+.04)*sun;c*=1.-.35*smoothstep(.7,0.,d)*step(0.,d);c=mix(c,vec3(.17,.14,.12),iv(d,-.02,.1,gE.y));}
 float fade=cells?smoothstep(.22,.6,max(gE.x/B,gE.y/ch)):1.;
 float cv=cells?w*h/(B*ch):0.;vec3 lampAvg=vec3(1.,.66,.36);
 vec3 far=mix(c,vec3(.05,.06,.07),cv*.85);vec3 farE=lampAvg*cv*.32*uNight+vec3(.1,.125,.15)*cv*(1.-uNight)*.5;
 if(!cells){c*=1.-eave;return;}
 if(fade>=1.){c=far;gEm=farE;gGlass=cv*.3;return;}
 // ---- balconies: which columns have them
 float bw=min(B-.25,st==1||st==2?2.3:3.6),bd=0.;vec3 bc=vec3(.05,.055,.055);int bk=0; // bk 0 iron bars, 1 solid parapet, 2 glass
 if(n>1.5&&W>6.&&nf>1.5){if((st==1||st==2)&&a<.75)bd=1.;else if(st==3&&e<.75){bd=1.;bk=b<.35?1:0;bc=bk==1?mix(vec3(.55,.53,.48),vec3(.35,.42,.4),step(.5,r1*0.+a)):vec3(.3,.31,.31);}else if(st==4){bd=1.;bk=b<.35?2:b<.6?1:0;bc=bk==1?vec3(.6,.59,.56):vec3(.07);}}
 #define HASB(i,j) (bd>.5&&(j)>(st<=2?1.5:.5)&&(j)<=nf&&h31(vec3((i),q0*.31,floor(W)))<(st<=2?.24:.42))
 bool bal=HASB(ix,iy);if(bal){s=.03;h=min(2.3*fh/ff,fh-.35);w=st<=2?w:max(w,1.7);}
 // ---- entrance door
 bool door=g0&&!shop&&W>5.&&st!=11&&st!=12&&ix==di&&gh>2.4&&gb<gh-2.2;if(door){w=st==5||st==10?1.7:min(1.15,B-.2);s=.12+gb;h=min(2.35,gh-.4-gb);sw=max(sw,.1);rv=.3;}
 if(shop){w=B-.42;s=.42;h=gh-1.35;sw=0.;rv=.12;}
 bool sdoor=shop&&ix==di;
 if(slo&&g0&&!shop&&!door){float up=gb+.95-s;if(up>0.){if(h-up>.65){s+=up;h-=up;}else w=h=sw=0.;}} // rising street: windows get shorter, then stop
 vec2 p=vec2(fx,fy);float arch=0.;if(st==11||st==0&&shops&&g0&&b<.45||(st==10&&b<.4&&iy==nf))arch=w*.5;if(shop&&arch>0.)arch=min(w*.5,1.1);
 // surround
 if(sw>0.){vec2 z=p;float o=0.;if(arch>0.&&z.y>s+h-arch){float l=length(vec2(max(abs(z.x)-(w*.5-arch),0.),z.y-(s+h-arch)));o=iv(l,-9.,arch+sw,max(gE.x,gE.y));}else o=rc(z,vec2(-w*.5-sw,s-(door?.2:sw*.9)),vec2(w*.5+sw,s+h+sw));
  c=mix(c,trim*(.93+.14*r1),o);
  if(arch==0.){c*=1.-.35*rc(z,vec2(w*.5+sw,s-sw),vec2(w*.5+sw+.03,s+h+sw)); // sill and head throw a small shadow
   if(!door){c=mix(c,trim*1.12,rc(z,vec2(-w*.5-sw-.06,s-.13),vec2(w*.5+sw+.06,s)));c*=1.-.42*rc(z,vec2(-w*.5-sw-.05,s-.2),vec2(w*.5+sw+.05,s-.13));}
   if(grand&&iy>.5&&iy<2.5&&!bal){float yy=z.y-(s+h+sw);c=mix(c,trim*1.1,rc(z,vec2(-w*.5-sw-.1,s+h+sw),vec2(w*.5+sw+.1,s+h+sw+.13)));if(iy<1.5&&b>.4){float t=1.-abs(z.x)/(w*.5+sw+.1);c=mix(c,trim*.95,step(0.,t)*iv(yy,.13,.13+t*.3,gE.y));c*=1.-.3*step(0.,t)*iv(yy,.09+t*.3,.13+t*.3,gE.y);}c*=1.-.4*rc(z,vec2(-w*.5-sw,s+h+sw-.06),vec2(w*.5+sw,s+h+sw));}}}
 else if(!shop&&st!=6&&st!=12)c=mix(c,vec3(.5,.5,.48),rc(p,vec2(-w*.5-.05,s-.05),vec2(w*.5+.05,s))*.8);
 // streaks below sills
 if(near>0.&&!shop&&!door)c*=1.-.16*near*smoothstep(-1.1,0.,fy-s)*step(fy,s)*step(abs(fx),w*.5+.1)*n3(vec3(u*9.,q0,v*.5));
 // folding shutters, hinged open against the wall
 bool shut=(st==0||st==9&&b<.7||st==8||st==3&&a<.55||(st==1&&a>.55))&&!shop&&!door&&!bal&&w>0.&&B>w*2.+.16+2.*sw&&!(g0&&st<=1);
 bool closed=shut&&r3>.93;
 vec3 sc=a<.3?vec3(.035,.1,.06):a<.45?vec3(.16,.07,.035):a<.65?vec3(.27,.29,.28):a<.8?vec3(.04,.095,.075):a<.9?vec3(.09,.13,.2):vec3(.28,.06,.04);
 if(shut&&!closed){float lw=w*.5,x0=w*.5+max(sw-.05,.03),ax=abs(fx)-x0;vec2 z=vec2(ax,fy-s);
  c*=1.-.45*rc(vec2(abs(fx+so.x*.05*sun)-x0,fy-s+.05),vec2(0.),vec2(lw+.03,h)); // shadow
  float f=max(1.-rc(z,vec2(.05,.07),vec2(lw-.05,h-.07)),iv(abs(z.y-h*.5),-1.,.04,gE.y));float sl=fract(z.y/.052);
  vec3 k=sc*(.9+.15*r1)*mix(mix(.75,.55+.75*sl,1.-smoothstep(.012,.03,gE.y)),1.12,f);c=mix(c,k,rc(z,vec2(0.),vec2(lw,h)));}
 // house number and, on old houses, the year of building
 if(door&&near>0.){ // no number here: systems/signs.js hangs the real ones
  if(st==0&&b>.35){vec2 y=p-vec2(0.,s+h+sw+.16);c=mix(c,trim,rc(y,vec2(-.42,-.15),vec2(.42,.15)));c=mix(c,vec3(.07,.05,.04),.85*number(y,1380+int(a*410.),4,.17));}}
 // ---- the opening
 float inW=rc(p,vec2(-w*.5,s),vec2(w*.5,s+h));if(arch>0.&&p.y>s+h-arch)inW=iv(length(vec2(max(abs(p.x)-(w*.5-arch),0.),p.y-(s+h-arch))),-9.,arch,max(gE.x,gE.y));
 if(st==11&&n<1.5&&e<.5)inW=0.;
 vec3 em=vec3(0.),o=vec3(0.);float gl=0.;
 if(inW>0.){
  vec2 g=p+off*rv;float hx=w*.5-abs(g.x),y0=g.y-s,y1=s+h-g.y;if(arch>0.&&g.y>s+h-arch)hx=min(hx,arch-length(vec2(max(abs(g.x)-(w*.5-arch),0.),g.y-(s+h-arch))));
  float in2=clamp(hx/gE.x+.5,0.,1.)*clamp(y0/gE.y+.5,0.,1.)*clamp(y1/gE.y+.5,0.,1.);
  vec3 jamb=(sw>0.?trim:st==6||shop?frame*.8:c)*(y0<0.?1.05:y1<0.?.38:off.x*so.x<0.?.5:.8);
  // sun shadow of the opening's edge on the glass and frame
  vec2 z=g+so*rv;float sh=sun*(1.-rc(z,vec2(-w*.5,s),vec2(w*.5,s+h)));
  if(closed){o=sc*(.8+.4*fract(y0/.052)*near)*(1.-.5*iv(fx,-.012,.012,gE.x));}
  else if(door){vec2 d=vec2(g.x,y0);float glass=0.;vec3 k=e<.3?vec3(.2,.1,.045):e<.55?vec3(.035,.085,.06):e<.8?vec3(.11,.055,.03):vec3(.3,.31,.3);
   if(st==3||st==4||st==13||st==6){glass=rc(d,vec2(-w*.5+.1,.1),vec2(w*.5-.1,h-.1));k=vec3(.22,.22,.21);}
   else{glass=rc(d,vec2(-w*.5+.06,h-.42),vec2(w*.5-.06,h-.06));float m=(abs(d.x)-w*.21)*1.;float pa=rc(vec2(m,d.y),vec2(-w*.13,.2),vec2(w*.13,.85))+rc(vec2(m,d.y),vec2(-w*.13,1.),vec2(w*.13,h-.6));float pi=rc(vec2(m,d.y),vec2(-w*.1,.24),vec2(w*.1,.81))+rc(vec2(m,d.y),vec2(-w*.1,1.04),vec2(w*.1,h-.64));k*=1.-.55*(pa-pi);k*=1.+.15*pi;k*=1.-.6*iv(d.x,-.01,.01,gE.x);if(b>.5)glass=max(glass,rc(vec2(m,d.y),vec2(-w*.1,1.04),vec2(w*.1,h-.64)));}
   k=mix(k,vec3(.5,.42,.22),rc(d,vec2(w*.5-.2,.95),vec2(w*.5-.16,1.2)));o=mix(k,vec3(.03,.035,.04),glass);gl=glass*.8;em=vec3(1.,.72,.4)*.5*glass*uNight;}
  else{
   // glazing bars
   float fw=st==6?.03:shop?.045:.06,bars=1.-rc(vec2(g.x,y0),vec2(-w*.5+fw,fw),vec2(w*.5-fw,h-fw));
   if(shop){bars=max(bars,iv(y0,h-.62,h-.57,gE.y)*step(.4,b));if(!sdoor)bars=max(bars,iv(abs(g.x),-.02,.02,gE.x)*step(2.9,w));}
   else if(st==7)bars=max(rep(g.x,w/5.,.05,gE.x),max(bars,rep(y0,h/4.,.05,gE.y)));
   else if(st==11)bars=max(rep(g.x-w*.25,w*.5,.12,gE.x),max(bars*.0,rep(y0,.8,.03,gE.y)));
   else if(st==4||st==13&&w<1.6)bars=max(bars,iv(g.x-w*.16,-.04,.04,gE.x)*step(1.7,w));
   else if(st!=6&&st!=12&&st!=13){bars=max(bars,iv(g.x,-.045,.045,gE.x));if(st<=2||st==5||st==10)bars=max(bars,iv(y0-h*.7,-.035,.035,gE.y));if(st==0||st==8||st==9&&b<.5)bars=max(bars,.9*max(iv(y0-h*.35,-.013,.013,gE.y),st==0?0.:iv(y0-h*.68,-.013,.013,gE.y)));}
   // the room behind: walk the view ray to the walls, floor, ceiling or back
   bool lit=r2>(st==6||st==13?.62:st==5?.6:st==7?.8:st==11?2.:.6);if(st==6||st==13)lit=h31(vec3(iy,floor(ix/4.),q0))>.6;if(shop)lit=true;
   float D=shop?3.4:st==6||st==13?6.:3.8,rw=(shop?B:B*(st==6||st==13?3.:1.))*.5,rx=st==6||st==13?(mod(ix,3.)-1.)*B:0.;vec3 q=vec3(g.x+rx,g.y,0.),dr=vec3(off,1.);if(sdoor)q.z=0.;
   float ty=dr.y>0.?(ch-.22-q.y)/max(dr.y,1e-3):(q.y+.0)/max(-dr.y,1e-3),tx=(rw-q.x*sign(dr.x))/max(abs(dr.x),1e-3),t=max(0.,min(D,min(tx,ty)));vec3 hp=q+dr*t;
   vec3 wc=st==6||st==13?vec3(.55,.56,.55):mix(vec3(.62,.56,.46),r1<.3?vec3(.45,.52,.5):r1<.5?vec3(.6,.42,.32):vec3(.66,.64,.58),r3);
   vec3 rm=t==ty?(dr.y>0.?vec3(.7):(shop?vec3(.32,.27,.21):vec3(.24,.15,.09))):wc*(t==tx?.8:1.);
   if(t==D&&!shop){vec2 z2=vec2(hp.x-(r1-.5)*1.4,hp.y-1.55);rm=mix(rm,vec3(.12,.11,.1),step(abs(z2.x),.5)*step(abs(z2.y),.36));rm=mix(rm,goods(r3)*.8+.1,step(abs(z2.x),.43)*step(abs(z2.y),.29));if(r2>.7)rm=mix(rm,vec3(.12,.07,.04)+goods(h31(vec3(floor(hp.x*9.),floor(hp.y/.4),r1)))*.5,step(abs(hp.x+r1-.2),.8)*step(hp.y,2.1)*step(.05,fract(hp.y/.4)));}
   vec3 lp=vec3(0.,ch-.65,shop?1.:1.7);vec3 dl=hp-lp;float glow=1./(1.+dot(dl,dl)*.33);
   if(shop){ // stock on the back wall, then the display just behind the glass
    int kind=int(fract(b*7.3+ix*.013)*4.);
    if(t==D||t==tx){float hu=t==D?hp.x:hp.z,sy=.42,row=floor(hp.y/sy),it=floor(hu/.19+row*.37),hh=h31(vec3(it,row,q0));if(kind==0||kind==3){if(hp.y<1.75&&hp.y>.7&&kind==0){float hg=h31(vec3(floor(hu/.09),2.,q0));rm=mix(rm,goods(hg)*.5+.05,step(hp.y,1.68)*step(.75+.3*fract(hg*5.),hp.y)*step(.25,fract(hu*.31+a)));}if(kind==3)rm*=mix(vec3(1.),vec3(.45,.3,.2),step(hp.y,1.15));}
     else if(hp.y<2.3){vec3 k=mix(vec3(.2,.15,.1),goods(hh)*.45+.13,step(fract(hp.y/sy),.45+.45*fract(hh*7.))*step(.08,fract(hu/.19+row*.37))*step(.14,hh));rm=mix(k*.8,rm*.8,smoothstep(.03,.1,max(gE.x,gE.y)));}}
    if(!sdoor){vec2 z1=g+off*.55;float zc=kind==0?.95:.62,ci=floor(z1.x/zc+.5),h1=h31(vec3(ci,ix,q0+2.)),h2=h31(vec3(ci,ix,q0+5.));vec2 d=vec2(z1.x-ci*zc-(h1-.5)*.18,z1.y-s);vec3 k=goods(h1);float m=0.;
     if(kind==0&&h2>.18){ // clothes on figures
      float bw2=.17+.05*smoothstep(1.15,.35,d.y);float body=iv(abs(d.x),-1.,bw2*(1.-.35*smoothstep(1.05,1.25,d.y)),gE.x)*iv(d.y,h2>.6?.5:.35,1.27,gE.y);float legs=iv(abs(abs(d.x)-.075),-1.,.05,gE.x)*iv(d.y,.02,.6,gE.y);float hd=ell(d-vec2(0.,1.45),vec2(.085,.12));
      m=max(max(body,legs),max(hd,iv(d.x,-.035,.035,gE.x)*iv(d.y,1.2,1.4,gE.y)));k=mix(mix(vec3(.62,.58,.52),goods(fract(h1*5.))*.7,legs),k*(.85+.3*smoothstep(-.2,.2,d.x)),body);if(body>.5&&h2>.4)k*=1.-.35*iv(d.x,-.012,.012,gE.x);}
     else if(kind==1){float ph=.25+.45*h2;m=iv(d.x,-.2,.2,gE.x)*iv(d.y,0.,ph,gE.y);k=vec3(.55,.53,.49)*(d.x>.1?.75:1.);float it=h1<.5?ell(d-vec2(0.,ph+.13),vec2(.13,.13)):iv(d.x,-.12,.12,gE.x)*iv(d.y,ph,ph+.3,gE.y);k=mix(k,goods(fract(h1*9.)),it);m=max(m,it);if(it>.5)k*=.8+.5*smoothstep(-.12,.08,-d.x+d.y-ph-.1);}
     else if(kind==2){float ro=floor(d.y/.34),hi=h31(vec3(floor(z1.x/.15),ro,q0+ix));m=d.y<1.1?iv(fract(z1.x/.15)*.15,.012,.138,gE.x)*iv(fract(d.y/.34)*.34,.03,.14+.16*hi,gE.y):0.;m=max(m,step(d.y,1.1)*iv(fract(d.y/.34)*.34,0.,.03,gE.y));k=mix(vec3(.4,.27,.15),goods(hi),step(.03,fract(d.y/.34)*.34));}
     else{float tb=iv(d.x,-.27,.27,gE.x)*iv(d.y,.34,.38,gE.y),lg=iv(d.x,-.02,.02,gE.x)*iv(d.y,0.,.36,gE.y);float cp=ell(d-vec2(.05,.44),vec2(.05,.06));m=max(max(tb,lg),cp);k=mix(vec3(.2,.12,.07),vec3(.75),cp);float la=ell(d-vec2(0.,h-.55),vec2(.13,.1));m=max(m,max(la,iv(d.x,-.008,.008,gE.x)*iv(d.y,h-.5,9.,gE.y)));k=mix(k,vec3(.7,.5,.25),la);}
     if(t<.5)m=0.;rm=mix(rm*(.75),k,clamp(m,0.,1.));glow=mix(glow,.75,m);}
   }
   vec3 lc=st==6||st==13||st==7?vec3(.85,.93,1.):r1<.12?vec3(.55,.68,1.)*.6:mix(vec3(1.,.55,.24),vec3(1.,.78,.5),r1);lc*=.55+.6*h31(id+13.);if(shop)lc=mix(vec3(1.,.72,.42),vec3(1.,.9,.76),b);
   float day=(shop?.55:.42)/(1.+t*(shop?.35:.8));
   o=rm*day;em=rm*lc*(lit?(shop?2.1:1.7)*glow:.012)*uNight;if(shop)em+=rm*lc*.22*glow*(1.-uNight);
   // the lamp itself
   if(lit&&!shop&&st<=5){vec3 l0=lp-q;float tl=clamp(dot(l0,dr)/dot(dr,dr),0.,t);em+=lc*uNight*2.*smoothstep(.17,.13,length(q+dr*tl-lp));}
   // curtains and blinds a hand behind the glass
   if(!shop&&st!=7&&st!=11&&st!=12){vec2 z3=g+off*.1;float cu=0.;vec3 cc=mix(vec3(.72,.7,.65),r1>.8?vec3(.5,.3,.2):r1>.65?vec3(.3,.38,.42):vec3(.66,.6,.5),r3);float fo=.8+.2*sin(z3.x*46.+3.*sin(z3.x*11.+r1*9.))*(1.-smoothstep(.02,.06,gE.x));
    if(st==6||st==13||st==4||st==5&&r3<.5){float dn=r3<.35?h:h*r1*.8*step(.45,r3);cu=iv(s+h-z3.y,-1.,dn,gE.y)*.96;cc=vec3(.6,.61,.6);fo=mix(1.-.35*rep(z3.y,.07,.02,gE.y),.9,0.);if(st==4)cu*=step(r1,.5);}
    else if(r3<.62)cu=iv(abs(z3.x),w*(r3<.12?.02:.3),9.,gE.x);else if(r3<.8){cu=.78;}else if(r3<.88)cu=iv(z3.y-s,-1.,h*.45,gE.y)*.9;
    o=mix(o,cc*fo*.5,cu);em=mix(em,lit?cc*lc*fo*.62*uNight:em,cu);}
   // reflection: opposite houses below, sky above
   vec3 Nt=normalize(N+T*(r1-.5)*.035+vec3(0.,(r2-.5)*.03,0.)),R=reflect(V,Nt);float F=.05+.95*pow(1.-clamp(-dot(V,Nt),0.,1.),5.);if(st==6)F=F*.8+.16;
   float az=atan(R.x,R.z)*9.,ro=.16+.13*h31(vec3(floor(az),1.,q0))+.03*n3(vec3(az*6.,2.,q0));float sky=smoothstep(ro-.02,ro+.02,R.y/max(length(R.xz),.05));
   vec3 rf=mix(vec3(.2,.185,.16)*(.7+.5*n3(vec3(az*3.,R.y*14.,1.))),mix(vec3(.62,.71,.83),vec3(.2,.37,.68),clamp(R.y,0.,1.)),sky);
   float mb=clamp(bars,0.,1.);o=o*(1.-F);em=em*(1.-F*.8)+rf*(F+.045)*(1.-uNight)*(shop?.75:1.);
   em+=vec3(1.,.9,.7)*pow(max(dot(R,L),0.),900.)*6.*sun;
   if(st==11&&uNight>.1)em+=vec3(.5,.3,.12)*.12*uNight;
   vec3 fc=frame*(.9+.12*r1);if(shop)fc=e<.35?vec3(.04):e<.6?vec3(.16,.085,.04):e<.8?vec3(.05,.09,.075):vec3(.34,.33,.31);
   o=mix(o,fc,mb);em*=1.-mb;gl=(1.-mb)*sky*.8;
   if(sdoor){vec2 d=vec2(g.x,g.y);float jl=max(iv(abs(abs(d.x)-.52),-1.,.045,gE.x),max(iv(d.y-2.15,-.04,.04,gE.y)*step(abs(d.x),.55),0.));o=mix(o,fc,jl);em*=1.-jl;float hn=rc(vec2(abs(d.x),d.y),vec2(.38,.9),vec2(.41,1.4));o=mix(o,vec3(.6),hn);}
  }
  o*=1.-sh;o=mix(jamb*(1.-.5*sun),o,in2);em*=in2;gl*=in2;
 }
 if(shop){ // riser, fascia and side piers
  float rs=rc(p,vec2(-w*.5,.0),vec2(w*.5,s));vec3 rcg=mix(sand*.6,vec3(.05,.05,.055),step(.5,b));if(sdoor&&abs(fx)<.55)rcg=vec3(.03);c=mix(c,rcg*(.9+.2*patchy),rs);
  if(arch==0.){float fa=rc(p,vec2(-B*.5,s+h+.06),vec2(B*.5,gh-.22));vec3 fcg=st==5?sand*.9:e<.35?vec3(.05,.05,.055):e<.6?vec3(.17,.09,.045):e<.8?vec3(.05,.1,.08):vec3(.42,.4,.36);c=mix(c,fcg*(.92+.1*patchy),fa);c*=1.-.45*rc(p,vec2(-B*.5,s+h),vec2(B*.5,s+h+.06));c*=1.+.3*rc(p,vec2(-B*.5,gh-.25),vec2(B*.5,gh-.22));}
  gEm+=c*vec3(1.,.72,.42)*uNight*.35*smoothstep(.6,.0,abs(fx)-w*.5)*smoothstep(gh,1.,fy)*(1.-inW);}
 c=mix(c,o,inW);gEm=mix(gEm,em,inW);gGlass=gl*inW;
 // ---- balconies in front of the wall: the ray crosses their front plane before it reaches us
 float shb=0.;if(bd>.5&&!g0){
  float dp=1.05*smoothstep(.06,.55,vn);if(st<=2)dp*=.85;vec2 F0=P-off*dp,S0=P+so*dp;
  // shadow of the slab above or railing on the wall
  {float j=1.+floor((v-gh)/fh),y0=gh+j*fh;float i=ix;if(HASB(i,j+1.)&&Ln>.02){float t=(y0-v)/max(so.y*dp,1e-3);float xs=fx+so.x*dp*min(t,1.);shb=iv(xs,-bw*.5,bw*.5,gE.x+.05)*clamp((1.-t)*6.,0.,1.);}
   if(HASB(i,j)){float ys=S0.y-(gh+(j-1.)*fh);float xs=fx+so.x*dp;shb=max(shb,iv(xs,-bw*.5,bw*.5,gE.x+.03)*(iv(ys,-.2,0.,gE.y+.03)+iv(ys,0.,1.,gE.y)*(bk==1?1.:bk==2?.15:.3)));}}
  c*=1.-min(shb,1.)*sun;
  // underside of the slab overhead
  {float j=1.+floor((v-gh)/fh),y0=gh+(j-1.)*fh;float dv=P.y-F0.y;if(dv>1e-3&&F0.y<y0&&HASB(ix,j)){float t=(P.y-y0)/dv,xu=fx-off.x*dp*t;float m=iv(xu,-bw*.5,bw*.5,gE.x);c=mix(c,vec3(.34,.33,.3)*(.55+.3*t),m);gEm*=1.-m;gGlass*=1.-m;}}
  // front
  {float j=1.+floor((F0.y-gh)/fh+.0),xx=(F0.x-mg)/B,i=floor(xx),fz=(xx-i-.5)*B,yy=F0.y-gh-(j-1.)*fh;
   if(yy>fh-.17){j+=1.;yy-=fh;}
   if(i>=0.&&i<n&&HASB(i,j)){vec2 z=vec2(fz,yy);float sl=rc(z,vec2(-bw*.5,-.17),vec2(bw*.5,.0));float rl=iv(z.x,-bw*.5,bw*.5,gE.x);float m=0.;vec3 k=bc;
    if(bk==0){float in3=iv(z.y,.06,.95,gE.y);m=max(rep(z.x,.115,.018,gE.x)*in3,max(iv(z.y,.93,.98,gE.y),iv(z.y,.07,.1,gE.y)));if(st<=2){float cy=(fract(z.x/.23)-.5)*.23;float rg=abs(length(vec2(cy,z.y-.78))-.09);m=max(m,iv(rg,-1.,.011,max(gE.x,gE.y))*(1.-smoothstep(.02,.05,gE.x)));m=max(m,iv(z.y,.655,.675,gE.y));}
     m=max(m,iv(abs(z.x),bw*.5-.03,bw*.5,gE.x)*in3);m*=rl;}
    else if(bk==1){m=rl*iv(z.y,0.,.98,gE.y);k*=(.9+.15*patchy)*(1.-.3*rep(z.x,.9,.015,gE.x));k*=1.+.15*iv(z.y,.93,.98,gE.y);}
    else{m=rl*max(iv(z.y,.94,.99,gE.y),max(.22*iv(z.y,.05,.95,gE.y),rep(z.x+bw*.5,bw/3.,.04,gE.x)*iv(z.y,0.,.95,gE.y)));k=mix(vec3(.45,.55,.55),bc,step(.5,m));}
    if(bk!=1&&h31(vec3(i,j,q0+8.))>.6&&uSnow<.5){float bx=n3(vec3(z.x*13.,z.y*13.,i));float fl=rl*iv(z.y,.72,.93+.14*bx,gE.y);m=max(m,fl*step(.3,bx+.35*step(z.y,.86)));k=mix(k,z.y<.86?vec3(.25,.12,.07):bx>.58?vec3(.6,.04,.06):vec3(.06,.16,.04),fl);}
    k=mix(k,st<=2?trim*.95:vec3(.5,.49,.46),sl);m=max(m,sl);
    c=mix(c,k,m);gEm*=1.-m;gGlass*=1.-m;}}}
 c*=1.-eave*.9;
 if(fade>0.){c=mix(c,far,fade);gEm=mix(gEm,farE,fade);gGlass*=1.-fade;}
}
