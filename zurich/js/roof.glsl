// roof(col): vU = metres along the eaves and up the slope (flat roofs: x,z); vW.y = steepness (1 = flat), vW.z = random seed, vW.w = kind. Owner: roofs.
void roof(inout vec3 c){float sd=vW.z,cl=floor(vW.w+.5),nr=clamp(1.-length(wp-cameraPosition)/70.,0.,1.);
  if(vW.y<.985){float r=vU.y*5.5,row=floor(r),k=vU.x*4.+mod(row,2.)*.5;c*=.82+.3*h31(vec3(row,floor(k),sd*9.));c*=1.-.4*nr*smoothstep(.75,1.,fract(r));c*=.9+.2*n3(wp*.6);}
  else{c*=.85+.25*n3(wp*vec3(.5,.1,.5))+.12*(n3(wp*9.)-.5)*nr;}
}
