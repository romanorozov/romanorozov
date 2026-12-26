// The instruments: every sound of the city computed as samples from sines and noise. Pure maths, runs in a worker (or in the page if there is none).
// make(name) → Float32Array at SR. Loops join seamlessly: noises are filtered round and round, tones have whole numbers of cycles.
// Bells: the Grossmünster's c' e' g' c'' (Jakob Keller 1889) are documented; the notes of the other three towers are chosen by ear.
export const SR=22050;
const {sin,cos,PI,exp,max,min,abs,round,floor,pow,sqrt}=Math,TAU=PI*2;
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const buf=t=>new Float32Array(round(t*SR));
const noise=(n,R)=>{const a=new Float32Array(n);for(let i=0;i<n;i++)a[i]=R()*2-1;return a};
/** two-pole filter; loop = run twice so that the end meets the beginning */
function filt(a,type,f,q=.7,loop=true){const w=TAU*min(f,SR*.47)/SR,c=cos(w),al=sin(w)/(2*q),a0=1+al;let b0,b1,b2;if(type==='lp'){b1=1-c;b0=b2=b1/2}else if(type==='hp'){b1=-1-c;b0=b2=(1+c)/2}else{b0=al;b1=0;b2=-al}
 const A1=-2*c/a0,A2=(1-al)/a0;b0/=a0;b1/=a0;b2/=a0;const n=a.length,o=new Float32Array(n);let x1=0,x2=0,y1=0,y2=0;for(let p=loop?0:1;p<2;p++)for(let i=0;i<n;i++){const x=a[i],y=b0*x+b1*x1+b2*x2-A1*y1-A2*y2;x2=x1;x1=x;y2=y1;y1=y;o[i]=y}return o}
const mix=(o,a,g)=>{for(let i=0;i<o.length;i++)o[i]+=a[i%a.length]*g;return o};
/** adds a sound of `dur` seconds at t, wrapping round the end */
const put=(o,t,dur,fn,wrap=true)=>{const n=o.length,i0=floor(t*SR),m=floor(dur*SR);for(let i=0;i<m;i++){let j=i0+i;if(j>=n){if(!wrap)return;j%=n}o[j]+=fn(i/SR,i/m)}};
const level=(a,peak)=>{let m=1e-9;for(const v of a)m=max(m,abs(v));m=peak/m;for(let i=0;i<a.length;i++)a[i]*=m;return a};
const loud=(a,r=.13)=>{let s=0;for(const v of a)s+=v*v;const k=r/sqrt(s/a.length+1e-12);for(let i=0;i<a.length;i++){const v=a[i]*k;a[i]=v/(1+max(0,abs(v)-.6))}return a};
const whole=(f,T)=>round(f*T)/T;
/** a pitched slide: f(t) is integrated so that bends stay clean */
const slide=(o,t,dur,f,amp,h=[1])=>{let ph=0;put(o,t,dur,(s,u)=>{ph+=TAU*f(u)/SR;let v=0;for(let k=0;k<h.length;k++)v+=h[k]*sin(ph*(k+1));return v*amp(u)},false)};
const hump=u=>sin(PI*min(1,max(0,u)));
const strike=(o,t,parts,dur,g=1)=>{for(const[f,a,d]of parts)put(o,t,dur,s=>g*a*sin(TAU*f*s)*exp(-s/d)*min(1,s*900)*(s>dur-.05?(dur-s)/.05:1),false)};
// church bell: hum, prime, minor third, fifth, nominal and the bright partials above, each pair slightly split so that the note beats
const church=(f,big)=>{const T=6.5+big*2.5,o=buf(T),R=rng(round(f*10));strike(o,0,[[.5,.42,3.4],[.5023,.2,3.1],[1,.6,1.9],[1.0031,.25,1.8],[1.19,.55,1.5],[1.193,.2,1.4],[1.5,.18,.7],[2,1,1.05],[2.006,.35,1],[2.51,.3,.5],[2.67,.22,.42],[3.01,.42,.42],[4.17,.3,.26],[5.44,.2,.15],[6.8,.12,.08]].map(p=>[p[0]*f,p[1],p[2]*(.75+big*.5)]),T);
 const n=filt(noise(1400,R),'bp',1500,1,false);put(o,0,.06,(s)=>n[floor(s*SR)]*.9*exp(-s*70),false);return level(o,.85)};
const TONES={gm_c:[261.63,1],gm_e:[329.63,.8],gm_g:[392,.6],gm_c2:[523.25,.4],fm_1:[293.66,.8],fm_2:[440,.5],sp_1:[207.65,1.2],sp_2:[415.3,.6],pr_1:[349.23,.7],pr_2:[523.25,.4]};
const horn=(fs,T,breath,sharp,start=.12)=>{const o=buf(T),R=rng(77),n=filt(noise(o.length,R),'bp',fs[0]*3,.8,false);for(const f of fs)slide(o,0,T,u=>f*(1-.09*exp(-u*T/.09)),u=>min(1,u*T/start)*min(1,(1-u)*T/.22),Array.from({length:9},(_,k)=>pow(sharp,k)));for(let i=0;i<o.length;i++){const s=i/SR;o[i]+=n[i]*breath*min(1,s/.05)*min(1,(T-s)/.3)*fs.length}return level(o,.85)};
const thud=(f,T,ring)=>{const o=buf(T),R=rng(f),n=filt(noise(o.length,R),'lp',f*7,.7,false);slide(o,0,T,u=>f*(1.5-u*.5),u=>exp(-u*7));for(let i=0;i<o.length;i++)o[i]+=n[i]*1.6*exp(-i/SR*38);if(ring)for(const[t,q]of[[.012,2130],[.03,3170],[.055,2740]])strike(o,t,[[q,ring,.035],[q*1.37,ring*.5,.02]],.16);return level(o,.8)};
const M={
// ---- the bicycle; loops are recorded "at 5 m/s" and played faster or slower
asphalt(R){const o=buf(2),n=noise(o.length,R);mix(o,filt(n,'bp',1250,.5),1);mix(o,filt(n,'lp',260),.9);return loud(o)},
cobbles(R){const o=buf(3);let t=0;while(t<3){const a=.35+R()*R()*1.1,f=115+R()*70,q=.007+R()*.007,b=filt(noise(1100,R),'bp',420+R()*700,1.1,false);put(o,t,.048,s=>a*(sin(TAU*f*s)*.55*exp(-s/.018)+b[floor(s*SR)]*2.3*exp(-s/q)));if(R()<.16)put(o,t+.004,.05,s=>a*.13*sin(TAU*(2350+a*500)*s)*exp(-s/.012));t+=.017+R()*.015}mix(o,M.asphalt(R),.35);return loud(o)},
gravel(R){const o=buf(2.5),n=noise(o.length,R);for(let k=0;k<1500;k++){const a=pow(R(),4)*1.4,i=floor(R()*o.length),m=30+R()*90;for(let j=0;j<m;j++)o[(i+j)%o.length]+=a*(R()*2-1)*(1-j/m)}const h=filt(o,'bp',2300,.45);mix(h,filt(n,'lp',240),.5);mix(h,filt(o,'lp',500),.5);return loud(h)},
grass(R){const o=buf(3),n=filt(noise(o.length,R),'bp',620,.5);for(let i=0;i<o.length;i++){const p=TAU*i/o.length;o[i]=n[i]*(1+.45*sin(p*13)+.3*sin(p*29+1))}return loud(o)},
wind(R){const o=buf(5),a=filt(noise(o.length,R),'lp',330),b=filt(noise(o.length,R),'bp',780,1.2);for(let i=0;i<o.length;i++){const p=TAU*i/o.length,g=1+.3*sin(p*2)+.25*sin(p*5+2)+.15*sin(p*11);o[i]=(a[i]+b[i]*.45*g)*g}return loud(o)},
freewheel(R){const o=buf(1);for(let k=0;k<54;k++){const a=.8+.2*sin(TAU*k/27)+R()*.12;put(o,k/54+R()*.0006,.012,s=>a*(sin(TAU*3150*s)*exp(-s/.0011)+.7*sin(TAU*5200*s)*exp(-s/.0007)+.35*sin(TAU*1240*s)*exp(-s/.0025)))}return loud(o,.07)},
chain(R){const o=buf(2),n=filt(noise(o.length,R),'bp',2700,1.4);for(let i=0;i<o.length;i++){const t=i/SR;o[i]=n[i]*.5*(1+.6*sin(TAU*3*t))+.05*sin(TAU*310*t)+.035*sin(TAU*620*t+.7*sin(TAU*3*t))+.02*sin(TAU*1240*t)}for(let k=0;k<60;k++){const a=.1+.09*R();put(o,k/30,.02,s=>a*sin(TAU*1850*s)*exp(-s/.003))}return loud(o,.09)},
brake(R){const o=buf(1.5),n=filt(noise(o.length,R),'bp',1700,.9),j=filt(noise(o.length,R),'lp',22),k=level(j,1);for(let i=0;i<o.length;i++){const t=i/SR;o[i]=(sin(TAU*whole(1386,1.5)*t+k[i]*1.6)+.4*sin(TAU*whole(2790,1.5)*t+k[i]*3)+.18*sin(TAU*whole(4160,1.5)*t))*(.6+.4*k[i])*.5+n[i]*.5}return loud(o)},
skid(R){const o=buf(1.5),n=noise(o.length,R),k=level(filt(noise(o.length,R),'lp',30),1);mix(o,filt(n,'bp',950,3),1);mix(o,filt(n,'bp',1750,5),.7);mix(o,filt(n,'lp',300),.4);for(let i=0;i<o.length;i++)o[i]*=1+.5*k[i];return loud(o)},
bell(){const o=buf(1.9),P=[[2093,.8,.42],[2101,.5,.38],[4320,.5,.2],[6480,.3,.1],[3310,.22,.24]];strike(o,0,P,1.7);strike(o,.16,P.map(p=>[p[0]*.84,p[1],p[2]*1.2]),1.7);return level(o,.8)},
ring(){const o=buf(1.6);for(let k=0;k<15;k++){const t=k*.036+(k>7?.12:0);strike(o,t,[[2790,.5,.11],[2818,.35,.1],[5230,.35,.05],[7100,.2,.03]],.6,.7+.3*(k%2))}return level(o,.7)},
kerb(){return thud(120,.28,.16)},bump(){return thud(80,.4,.35)},land(){return thud(95,.32,.22)},hop(){const o=thud(170,.2,.05);return level(o,.4)},
splash(R){const o=buf(1.8),n=noise(o.length,R),a=filt(n,'bp',700,.5,false),b=filt(n,'hp',1800,.7,false);for(let i=0;i<o.length;i++){const s=i/SR;o[i]=a[i]*1.6*exp(-s*5)*min(1,s*60)+b[i]*.4*exp(-s*3)*min(1,s*12)}for(let k=0;k<22;k++){const f=380+R()*900;slide(o,.15+R()*1.2,.07,u=>f*(1+u*.7),u=>.16*hump(u))}return level(o,.85)},
drink(){const o=buf(1.7);for(const t of[.05,.5,.95]){slide(o,t,.11,u=>210+u*260,hump);slide(o,t+.13,.09,u=>330+u*330,u=>.7*hump(u))}return level(filt(o,'lp',1400,.7,false),.5)},
dock(){const o=thud(210,.75,.5);slide(o,.3,.09,()=>1760,u=>.3*min(1,(1-u)*6));slide(o,.45,.16,()=>2349,u=>.3*min(1,(1-u)*6));return level(o,.55)},
find(){const o=buf(1.5);[[0,659.3],[.11,880],[.24,1318.5]].forEach(([t,f])=>strike(o,t,[[f,.6,.35],[f*3.93,.12,.06],[f*2,.12,.2]],1.2));return level(o,.4)},
stamp(){return level(thud(105,.3,.02),.7)},
// ---- streets and rails
car(R){const o=buf(2),n=noise(o.length,R);mix(o,filt(n,'bp',850,.55),1);mix(o,filt(n,'lp',190),1.6);for(let i=0;i<o.length;i++){const t=i/SR,p=TAU*41*t;o[i]+=.12*(sin(p)+.7*sin(p*2+1)+.4*sin(p*3)+.3*sin(p*4+2))*(1+.25*sin(TAU*20.5*t))}return loud(o)},
tram(R){const o=buf(2),n=noise(o.length,R),T=2;mix(o,filt(n,'lp',210),1.7);mix(o,filt(n,'bp',1150,1.5),.3);for(let i=0;i<o.length;i++){const t=i/SR;let v=0;for(const[f,a]of[[96,.12],[192,.12],[288,.07],[455,.1],[910,.055],[1365,.035],[461,.07]])v+=a*sin(TAU*whole(f,T)*t+.6*sin(TAU*3*t));o[i]+=v}for(const t of[.32,.47,1.31,1.46])put(o,t,.1,s=>.5*(sin(TAU*74*s)*exp(-s/.03)+(R()*2-1)*.4*exp(-s/.008)));return loud(o)},
squeal(R){const o=buf(3),T=3,k=level(filt(noise(o.length,R),'lp',5),1),j=level(filt(noise(o.length,R),'lp',35),1);for(let i=0;i<o.length;i++){const t=i/SR,g=max(0,.45+.75*k[i]),h=max(0,.35-.8*k[i]);o[i]=g*(sin(TAU*whole(1480,T)*t+j[i])+.45*sin(TAU*whole(2963,T)*t+j[i]*2))+h*(sin(TAU*whole(2210,T)*t+j[i]*1.4)+.3*sin(TAU*whole(4425,T)*t))+j[i]*.05}return loud(o,.1)},
gong(){const o=buf(1.9);for(const t of[0,.2,.4])strike(o,t,[[784,1,.34],[789,.4,.3],[1890,.5,.14],[3260,.35,.07],[4900,.2,.03]],1.4);return level(o,.8)},
door(R){const o=buf(1.3),n=filt(noise(o.length,R),'hp',2200,.7,false);for(let i=0;i<o.length;i++){const s=i/SR;o[i]=n[i]*.35*min(1,s*30)*exp(-max(0,s-.25)*9)}slide(o,.5,.35,u=>120-u*30,u=>.35*hump(u));return level(o,.35)},
horn(){return horn([415,523],.42,.02,.72,.02)},
steam(){return horn([220,277.2,329.6],2.1,.5,.42,.25)},
ship(){return horn([146.8,185],2,.06,.76,.1)},
siren(){const o=buf(4.8);for(let k=0;k<8;k++)slide(o,k*.6,.58,()=>k%2?415.3:554.4,u=>min(1,u*40)*min(1,(1-u)*30),[1,.7,.6,.45,.3,.2,.12]);return level(o,.7)},
posthorn(){const o=buf(1.7);[[0,.42,554.4],[.46,.42,659.3],[.92,.7,440]].forEach(([t,d,f])=>slide(o,t,d,()=>f,u=>min(1,u*30)*min(1,(1-u)*12),[1,.8,.6,.4,.25,.15]));return level(o,.7)},
// ---- water and weather
lake(R){const o=buf(9),w=filt(noise(o.length,R),'lp',420),h=filt(noise(o.length,R),'bp',1300,.6);for(let i=0;i<o.length;i++){const p=TAU*i/o.length,g=pow(max(0,.5+.5*sin(p*4+1.2*sin(p*3))),3),e=pow(max(0,.5+.5*sin(p*7+2)),5);o[i]=w[i]*(.12+1.1*g+.5*e)+h[i]*(.03+.28*g*g+.2*e)}for(let k=0;k<30;k++){const f=320+R()*520,a=.03+.1*R()*R();put(o,R()*9,.06+R()*.05,(s,u)=>a*sin(TAU*f*(s+s*u*.4))*hump(u))}return loud(o)},
fountain(R){const o=buf(4),n=noise(o.length,R);mix(o,filt(n,'bp',1700,.5),.45);for(let k=0;k<420;k++){const f=520+R()*R()*2400,a=.05+.3*R()*R()*R(),d=.012+R()*.035;put(o,R()*4,d,(s,u)=>a*sin(TAU*f*(s+s*u*.35))*(1-u)*min(1,u*8))}return loud(o)},
rain(R){const o=buf(4),n=noise(o.length,R);mix(o,filt(n,'hp',2600,.6),.4);mix(o,filt(n,'bp',900,.5),.35);for(let k=0;k<700;k++){const a=.06+.5*pow(R(),5),f=1100+R()*3800,d=.004+R()*.012;put(o,R()*4,d,(s,u)=>a*sin(TAU*f*s)*(1-u)*(1-u))}return loud(o)},
// ---- people and animals
murmur(R){const o=buf(9);for(let v=0;v<11;v++){const f0=v%2?95+R()*45:175+R()*60,sz=v%2?1:1.16,g=.35+R()*.65;let t=R()*2;while(t<9){let n=3+floor(R()*9);const drop=n;while(n-->0){const d=.09+R()*.15,F1=(280+R()*480)*sz,F2=(850+R()*1350)*sz,f=f0*(1+.16*(n/drop)+(R()-.5)*.14);let ph=R(),a1=0,a2=0,b1=0,b2=0;const r=.965,c1=2*r*cos(TAU*F1/SR),c2=2*r*cos(TAU*F2/SR),hiss=R()<.22?.12:0;put(o,t,d,(s,u)=>{ph+=f/SR;let x=0;if(ph>=1){ph-=1;x=1}x+=(R()-.5)*(.02+hiss);const y=x+c1*a1-r*r*a2;a2=a1;a1=y;const z=x+c2*b1-r*r*b2;b2=b1;b1=z;return g*hump(u)*(y+z*.55)});t+=d*.86+(R()<.12?.09:0)}t+=.5+R()*2.6}}return loud(filt(o,'lp',2300))},
gull(R){const o=buf(1.9);for(const[t,d]of[[0,.42],[.5,.3],[.86,.27],[1.18,.25],[1.48,.3]])slide(o,t,d,u=>(760+520*pow(sin(PI*min(1,u*1.25)),.8)+R()*16),u=>hump(pow(u,.7))*(.75+.25*sin(u*d*TAU*38)),[1,.9,.75,.4,.3,.15]);return level(o,.55)},
gull2(){const o=buf(.75);slide(o,0,.7,u=>980+430*hump(pow(u,.55))-u*180,u=>hump(pow(u,.6)),[1,.8,.7,.35,.2]);return level(o,.5)},
blackbird(R){const o=buf(3);let t=0;for(let k=0;k<8;k++){const d=.12+R()*.2,a=1700+R()*900,b=1700+R()*900;slide(o,t,d,u=>a+(b-a)*u+90*sin(u*9),u=>hump(u),[1,.08]);t+=d+.015+R()*.05}for(let k=0;k<9;k++){const f=4200+R()*2300;slide(o,t+k*.045,.04,u=>f*(1-.25*u),u=>.28*hump(u))}return level(o,.45)},
blackbird2(R){R();R();R();return M.blackbird(R)},
greattit(){const o=buf(1.9);for(let k=0;k<5;k++){slide(o,k*.35,.12,()=>5150,u=>hump(u));slide(o,k*.35+.15,.15,()=>3850,u=>.9*hump(u))}return level(o,.35)},
chaffinch(){const o=buf(2.4);let t=0;for(let k=0;k<14;k++){const f=k<5?5200:k<10?4200:3300,d=.105-k*.002;slide(o,t,d,u=>f*(1.18-.36*u),u=>(.4+k*.045)*hump(u));t+=d+.012}slide(o,t,.1,u=>2500+u*1100,hump);slide(o,t+.11,.2,u=>4900-u*2300,hump);return level(o,.35)},
sparrow(R){const o=buf(1.7);for(let k=0;k<5;k++){const f=3000+R()*900;slide(o,k*.31+R()*.06,.1,u=>f*(1+.35*sin(u*7)),hump,[1,.45,.2])}return level(o,.3)},
swift(){const o=buf(1.5);slide(o,0,1.4,u=>5300+500*sin(u*4)+260*sin(u*TAU*42),u=>hump(u)*(.7+.3*sin(u*TAU*84)),[1,.35]);return level(o,.3)},
crow(R){const o=buf(1.8);for(const t of[0,.55,1.1])slide(o,t,.32,u=>(520+70*hump(u))*(1+(R()-.5)*.35),u=>hump(pow(u,.6)),[1,1,.9,.8,.5,.4,.2]);return level(o,.4)},
wings(R){const o=buf(1.6),n=filt(noise(o.length,R),'bp',1100,.7,false);for(let b=0;b<9;b++){let t=R()*.25;const p=.085+R()*.03;while(t<1.5){const a=(1-t/1.6)*(.4+R()*.5);put(o,t,.035,(s,u)=>a*n[floor((t+s)*SR)%n.length]*hump(u)*3,false);t+=p}}return level(o,.55)},
crickets(){const o=buf(3);for(const[f,p,q,a]of[[4300,.6,0,1],[4720,.75,.21,.6],[3980,.5,.13,.45]])for(let t=q;t<3;t+=p)for(let k=0;k<4;k++)put(o,t+k*.042,.03,(s,u)=>a*sin(TAU*f*s)*hump(u));return loud(o,.08)}
};
for(const k in TONES)M[k]=()=>church(...TONES[k]);
export const NAMES=Object.keys(M);
export function make(name){let s=7;for(const c of name)s=s*31+c.charCodeAt(0)|0;return M[name](rng(s))}
if(typeof WorkerGlobalScope!=='undefined'&&self instanceof WorkerGlobalScope)onmessage=e=>{for(const n of e.data){const a=make(n);postMessage([n,a],[a.buffer])}};
