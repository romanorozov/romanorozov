// paving(colour from the painted map, kind of paving 0..1, nearness 0..1, noise): what lies under the wheels. Owner: cobbles.
// Kinds as in paint.js: gravel .30, pavement asphalt .42, road .54, rows of setts .66, fans of setts .78, slabs .89, Vals quartzite 1.
float pvE(float d,float w,float px){return 1.-smoothstep(w-px*.5,w+px*.5+.001,d);}
vec3 setts(vec3 c,vec2 q,float px,float s){vec2 i=floor(q),f=abs(fract(q)-.5);float t=h31(vec3(i,3.)),k=clamp(1.25-px/s*1.6,0.,1.),j=smoothstep(.33,.47,length(pow(f*1.02,vec2(3.)))>0.?pow(pow(f.x,5.)+pow(f.y,5.),.2):0.);
 vec3 st=c*mix(1.,.72+.56*t,k*.85+.1);st*=mix(vec3(1.),mix(vec3(1.07,1.,.92),vec3(.95,1.,1.05),step(.45,fract(t*7.))),k);st*=1.+k*.16*(.5-fract(q.y));return mix(st*mix(.9,1.,k),c*vec3(.36,.34,.31),j*k);}
vec3 paving(vec3 c,float pv,float nr,float b){vec2 p=wp.xz,fw=fwidth(p);float px=max(max(fw.x,fw.y),.002),fine=clamp(1.3-px*28.,0.,1.),gr=h31(vec3(floor(p*85.),1.))-.5,big=n3(vec3(p*.23,4.));
 if(pv<.36){float s=n3(vec3(p*34.,1.)),t=n3(vec3(p*75.,2.));return c*(.86+.22*big+.1*b)*(1.+fine*(.75*(s-.5)+.5*(t-.5)));}
 if(pv<.6){bool road=pv>=.48;vec3 rd=vec3(.123,.125,.133);float mk=0.;vec3 col=vec3(0.),o=c;
  if(road){float ty=(c.r-c.b)/.766,tb=(c.b-c.r-.012)/.4,tw=(min(c.r,c.b)-.125)/.6,t=max(ty,max(tb,tw)),e=clamp(px*4.,.05,.45);
   col=ty>=max(tb,tw)?vec3(.76,.42,.016):tb>tw?vec3(.05,.17,.46):vec3(.7,.69,.65);mk=smoothstep(.42-min(e,.41),.42+e,t);o=mix(c,rd,smoothstep(.05,.24,t));}
  float s=n3(vec3(p*55.,3.));o*=(.86+.2*big+.12*b)*(1.+fine*(.34*(s-.5)+.45*gr));
  // hairline cracks, sealed with tar here and there
  float cr=abs(n3(vec3(p*.55,9.))+.22*n3(vec3(p*3.1,2.))-.61),w=px*.35;o*=1.-.5*pvE(cr,.004,.006+w)*smoothstep(.6,.72,n3(vec3(p*.09,5.)))*nr;
  if(road){vec2 ce=floor(p/13.),q=p-(ce+.2+.6*vec2(h31(vec3(ce,1.)),h31(vec3(ce,2.))))*13.;float d=length(q);
   if(d<.5&&h31(vec3(ce,6.))>.45&&gK.r<.02){vec2 z=abs(fract(q*9.)-.5);float in_=pvE(d,.31,px);vec3 iron=vec3(.105,.098,.09)*(1.+fine*.7*(step(.25,z.x)*step(.25,z.y)-.4));iron=mix(iron,vec3(.035),pvE(abs(d-.3),.012,px));vec3 ring=mix(vec3(.2,.197,.187),o,.35);o=mix(o,mix(ring,iron,in_),pvE(d,.42,px));mk*=1.-in_;}
   mk*=1.-.55*smoothstep(.52,.8,n3(vec3(p*7.,8.)))*(.4+.6*big);o=mix(o,col*(.9+.2*s),mk*.94);
   // tram rails from the nearness in the red channel; a shore has a much steeper step
   float R=gK.r;if(R>.02&&R<.43&&fwidth(R)<1.3*(fw.x+fw.y)+.004){float d2=abs((1.-R/.4)*1.25-.5),far=1.-smoothstep(.12,.4,px);o=mix(o,vec3(.045,.043,.042),pvE(d2,.06,px)*.8*far);o=mix(o,vec3(.4,.41,.43),pvE(abs((1.-R/.4)*1.25-.512),.024,px)*far*.9);}}
  return o;}
 if(pv<.72){float a=.3;vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*p/.13;q.x+=.5*mod(floor(q.y),2.);return setts(c*(.9+.2*big),q,px,.13);}
 if(pv<.835){float W=1.35,r=.98,u=p.x/W,x=(fract(u)-.5)*W,a=asin(clamp(x/r,-1.,1.)),z=p.y+sqrt(max(r*r-x*x,0.)),s=.098;vec2 q=vec2(a*r/s+.5+7.*floor(u)*3.,z/s);q.x+=.5*mod(floor(q.y),2.);
  vec3 o=setts(c*(.84+.3*big),q,px,s);float ed=abs(abs(x)-W*.5);return o*(1.-.16*(1.-smoothstep(.0,.07+px,ed))*clamp(1.4-px*6.,0.,1.));}
 float a=p.x<235.&&p.y<720.?.26:0.;vec2 q=mat2(cos(a),sin(a),-sin(a),cos(a))*p;
 if(pv<.945){vec2 s=vec2(1.,.62);q/=s;q.x+=.37*mod(floor(q.y),3.);vec2 i=floor(q),f=(.5-abs(fract(q)-.5))*s;float t=h31(vec3(i,2.));vec3 o=c*(.86+.2*t+.12*big)*(1.+fine*.3*gr);return o*(1.-.5*pvE(min(f.x,f.y),.006,px+.004)*clamp(1.2-px*7.,0.,1.));}
 // Vals quartzite: long strips of grey-green stone with pale veins
 float row=floor(q.y/.4),l=1.1+.9*h31(vec3(row,0.,5.)),X=q.x/l+h31(vec3(row,1.,5.)),t=h31(vec3(floor(X),row,2.));vec2 f=vec2((.5-abs(fract(X)-.5))*l,(.5-abs(fract(q.y/.4)-.5))*.4);
 float v=n3(vec3(p*vec2(1.3,5.)+t*40.,t*9.)),ve=pvE(abs(v-.5),.018,.03+px*.6);vec3 o=c*mix(vec3(.8,.86,.84),vec3(1.12,1.1,1.05),t)*(.8+.35*n3(vec3(p*vec2(2.,11.),t*20.)))*(1.+fine*.35*gr);o=mix(o,vec3(.5,.51,.48),ve*.35*nr);
 return o*(1.-.55*pvE(min(f.x,f.y),.005,px+.004)*clamp(1.2-px*7.,0.,1.));}
