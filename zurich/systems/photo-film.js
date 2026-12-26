// Film looks, the postcard and the styles of photo mode.
import * as THREE from 'three';
export const FILMS={clean:'Clean',slide:'Slide film',bw:'Black and white',card:'Postcard'};
export const filmMaterial=()=>new THREE.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,uniforms:{m:{value:null},res:{value:new THREE.Vector2()},film:{value:0},s:{value:1}},
vertexShader:'varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',
fragmentShader:`varying vec2 u;uniform sampler2D m;uniform vec2 res;uniform float film,s;
float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*17.);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y)-.5;}
float lum(vec3 c){return dot(c,vec3(.299,.587,.114));}
void main(){vec3 c=texture2D(m,u).rgb;vec2 p=u*res/s,q=u-.5;float v=dot(q,q);
 if(film<1.5){ // slide film: deep reds, warm light, blue only in the shadows
  c=mix(vec3(lum(c)),c,1.2);c=clamp(c,0.,1.);c=mix(c,c*c*(3.-2.*c),.42);float l=lum(c);c*=mix(vec3(.97,.99,1.06),vec3(1.07,1.01,.87),smoothstep(.08,.65,l));c.r+=.03*smoothstep(.1,.5,c.r-c.b);c*=1.-.5*v;c+=n(p*.8)*.028;}
 else if(film<2.5){ // panchromatic film behind an orange filter: dark sky, bright stone
  float l=clamp(dot(c,vec3(.56,.40,.04)),0.,1.);l=mix(l,l*l*(3.-2.*l),.6);l*=1.03-.62*v;l+=(n(p*.62)*.6+n(p*1.3)*.5)*.13*(1.-.55*abs(l*2.-1.));c=l*vec3(1.,.985,.955)+vec3(.012,.011,.012);}
 else{ // offset print: inks a little out of register, coarse screen, yellowed paper
  vec2 o=vec2(1.3,.7)*s/res;c=vec3(texture2D(m,u+o).r,c.g,texture2D(m,u-o).b);float l=lum(c);c=mix(vec3(l),c,.86);c=mix(c,c*c*(3.-2.*c),.35);c=mix(c,vec3(.36,.68,.74),.22*smoothstep(.02,.25,c.b-c.r));c.r+=.07*smoothstep(.06,.3,c.r-c.b);
  vec2 a=mat2(.79,-.61,.61,.79)*p*1.75;float d=sin(a.x)*sin(a.y);c+=d*.055*smoothstep(1.,.45,l);c=mix(vec3(.17,.125,.13),vec3(.975,.925,.79),clamp(c,0.,1.));c+=n(p*.5)*.02;}
 gl_FragColor=vec4(clamp(c,0.,1.),1.);}`});
/** where the postcard lies in a window of W x H: {x,y,w,h} and the picture on it, 3:2 or upright on a phone */
export function cardRect(W,H){const r=W>=H?1.5:.72,m=Math.min(20,W*.03),e=.034,f=.074,s=r>1?1:1.3,k=1+2*e*s,j=1/r+(e+f)*s,w=Math.min((W-2*m)/k,(H-2*m)/j),R={w:w*k,h:w*j};R.x=(W-R.w)/2;R.y=(H-R.h)/2;R.pic={x:R.x+e*s*w,y:R.y+e*s*w,w,h:w/r};return R}
const SERIF='Georgia,"Times New Roman","Bitstream Charter",Caladea,serif';
export function paintCard(g,R,place,season){const P=R.pic,w=P.w,t=w>P.h?w:w*1.32;g.save();
 // cream board with a little age at the rim
 g.beginPath();g.rect(R.x,R.y,R.w,R.h);g.rect(P.x,P.y,P.w,P.h);g.fillStyle='#f4ecd8';g.fill('evenodd');g.save();g.clip('evenodd');const q=g.createRadialGradient(R.x+R.w/2,R.y+R.h/2,R.h*.55,R.x+R.w/2,R.y+R.h/2,R.w*.62);q.addColorStop(0,'#b98f4a00');q.addColorStop(1,'#b98f4a38');g.fillStyle=q;g.fillRect(R.x,R.y,R.w,R.h);g.restore();
 g.lineWidth=t*.0012;g.strokeStyle='#5b46387a';g.strokeRect(P.x,P.y,P.w,P.h);
 // lettering: red script-like italics with a cream edge, climbing gently
 g.save();g.translate(P.x+t*.05,P.y+t*.098);g.rotate(-.07);g.lineJoin='round';g.textBaseline='alphabetic';
 const word=(s,x,y,z)=>{g.font=`italic 700 ${z}px ${SERIF}`;g.fillStyle=g.strokeStyle='#3a1a1a8c';g.lineWidth=z*.13;g.strokeText(s,x+z*.035,y+z*.05);g.strokeStyle='#fbf3df';g.strokeText(s,x,y);g.fillStyle='#bf2a1e';g.fillText(s,x,y);return g.measureText(s).width};
 const y=t*.128,Z=t*.152;g.font=`italic 700 ${Z}px ${SERIF}`;const L=g.measureText('Zürich').width,x0=t*.035;
 const sw=(d,c)=>{g.beginPath();g.moveTo(x0+Z*.02,y+Z*.2+d);g.bezierCurveTo(x0+L*.3,y+Z*.06+d,x0+L*.7,y+Z*.1+d,x0+L*1.06,y+Z*.17+d);g.bezierCurveTo(x0+L*.7,y+Z*.17+d,x0+L*.3,y+Z*.15+d,x0+Z*.02,y+Z*.2+d);g.closePath();c()};
 sw(Z*.03,()=>{g.strokeStyle='#3a1a1a8c';g.lineWidth=Z*.075;g.stroke()});sw(0,()=>{g.strokeStyle='#fbf3df';g.lineWidth=Z*.08;g.stroke();g.fillStyle='#bf2a1e';g.fill()});
 word('Zürich',x0,y,Z);word('Grüsse aus',0,0,t*.064);g.restore();
 // the place, and the arms of the city: white above, blue below
 const m=(P.y+P.h+R.y+R.h)/2,z=t*.026;g.textBaseline='middle';g.fillStyle='#4a382e';g.font=`italic 400 ${z}px ${SERIF}`;g.fillText('Zürich'+(place?', '+place:'')+(season==='winter'?' im Winter':''),P.x,m+z*.05,P.w-z*3);
 const a=z*1.5,b=z*1.8,X=P.x+P.w-a,Y=m-b/2;g.beginPath();g.moveTo(X,Y);g.lineTo(X+a,Y);g.lineTo(X+a,Y+b*.5);g.quadraticCurveTo(X+a,Y+b*.86,X+a/2,Y+b);g.quadraticCurveTo(X,Y+b*.86,X,Y+b*.5);g.closePath();g.fillStyle='#fdfaf0';g.fill();g.save();g.clip();g.beginPath();g.moveTo(X,Y);g.lineTo(X+a,Y+b);g.lineTo(X,Y+b);g.closePath();g.fillStyle='#2f6ea8';g.fill();g.restore();g.lineWidth=t*.0016;g.strokeStyle='#4a382e';g.stroke();g.restore()}
/** rule of thirds */
export function paintGrid(g,F){for(const[c,w]of[['#0006',3],['#fffc',1]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(const i of[1,2]){const x=Math.round(F.x+F.w*i/3)+.5,y=Math.round(F.y+F.h*i/3)+.5;g.moveTo(x,F.y);g.lineTo(x,F.y+F.h);g.moveTo(F.x,y);g.lineTo(F.x+F.w,y)}g.stroke()}}
const FONT='"Helvetica Neue",Helvetica,Inter,Arial,sans-serif';
export const CSS=`
#ui.photo>*:not(#photo){opacity:0!important}#ui.photo>*:not(#photo),#ui.photo>*:not(#photo) *{pointer-events:none!important}
#ui.photo.photo>#photo{opacity:1!important}
.photo-open i{display:block;box-sizing:border-box;width:22px;height:15px;border:2px solid #fff;border-radius:3px;position:relative;margin-top:3px}.photo-open i::before{content:"";position:absolute;left:5.5px;top:2px;width:7px;height:7px;box-sizing:border-box;border:2px solid #fff;border-radius:50%}.photo-open i::after{content:"";position:absolute;left:5px;top:-5px;width:8px;height:3px;background:#fff;border-radius:1px 1px 0 0}
#photo{position:absolute;inset:0;z-index:40;font:500 15px/1.3 ${FONT};color:#fff;--blue:#17479e;-webkit-font-smoothing:antialiased}#photo[hidden],#photo [hidden]{display:none!important}
#photo .glass{position:absolute;inset:0;pointer-events:auto;touch-action:none;cursor:grab}#photo .glass:active{cursor:grabbing}
#photo .over{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#photo .tip{position:absolute;left:50%;top:max(16px,env(safe-area-inset-top));transform:translateX(-50%);margin:0;padding:8px 14px;background:#14212be6;border-radius:3px;max-width:calc(100vw - 56px);box-sizing:border-box;text-align:center;transition:opacity .5s;pointer-events:none;width:max-content}#photo .tip.gone{opacity:0}
#photo .bar{position:absolute;left:50%;bottom:max(12px,env(safe-area-inset-bottom));transform:translateX(-50%);box-sizing:border-box;width:min(980px,calc(100vw - 24px));display:flex;gap:20px;padding:14px 18px 12px;background:#14212be6;border-radius:4px;pointer-events:auto;transition:opacity .25s}
#photo.clean .bar,#photo.clean .pad{opacity:0;pointer-events:none;visibility:hidden}
#photo .sets{flex:1;min-width:0;display:grid;gap:12px}#photo .line{display:flex;gap:18px;align-items:center;justify-content:space-between}
#photo button{appearance:none;border:0;border-radius:3px;font:500 15px/1 ${FONT};color:#fff;background:none;cursor:pointer;min-height:34px;padding:0 11px;white-space:nowrap}
#photo .seg{display:flex;background:#ffffff1f;border-radius:3px}#photo .flips{display:flex;gap:6px}#photo .flip{background:#ffffff1f}
#photo button:hover{background:#ffffff33}#photo button[aria-pressed=true]{background:#fff;color:var(--blue)}
#photo :focus-visible{outline:3px solid #ffc800;outline-offset:2px}
#photo .sl{flex:1;min-width:0}#photo .sl.hour{flex:1.5}#photo .sl span{display:flex;justify-content:space-between}#photo .sl b{font-weight:700}#photo output{font-variant-numeric:tabular-nums}
#photo input{appearance:none;-webkit-appearance:none;display:block;width:100%;height:26px;margin:0;background:none;cursor:pointer;touch-action:none}
#photo input::-webkit-slider-runnable-track{height:6px;border-radius:3px;background:var(--track,#ffffff59)}#photo input::-moz-range-track{height:6px;border-radius:3px;background:var(--track,#ffffff59)}
#photo input::-webkit-slider-thumb{-webkit-appearance:none;width:20px;height:20px;margin-top:-7px;border-radius:50%;background:#fff;border:0;box-shadow:0 0 0 2px #14212b}#photo input::-moz-range-thumb{width:20px;height:20px;border-radius:50%;background:#fff;border:0;box-shadow:0 0 0 2px #14212b}
#photo .take{display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:4px}
#photo .shut{width:58px;height:58px;min-height:0;padding:0;border-radius:50%;background:#fff;box-shadow:inset 0 0 0 4px #fff,inset 0 0 0 6px #14212b}#photo .shut:hover{background:#ffc800}#photo .shut:active{transform:scale(.93)}#photo .leave{padding:0 6px;font-size:14px;min-height:30px}
#photo .pad{display:none}#photo .arr{display:block;width:0;height:0;margin:auto;border:9px solid transparent;border-top:0;border-bottom:13px solid #fff}
#photo .print{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:20px;box-sizing:border-box;background:#0b151df0;pointer-events:auto}
#photo .print img{display:block;min-height:0;max-width:100%;max-height:calc(100% - 66px);object-fit:contain;border:10px solid #fff;box-sizing:border-box;box-shadow:0 8px 34px #000a;user-select:auto;-webkit-user-select:auto;-webkit-touch-callout:default;animation:photo-print .45s cubic-bezier(.2,.8,.2,1)}#photo .print.card img{border:0}
#photo .under{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:10px}#photo .under p{margin:0 10px 0 0;font-size:16px}#photo .under button{min-height:42px;padding:0 16px;background:#ffffff24;font-size:16px}#photo .under .main{background:var(--blue)}#photo .under button:hover{background:#ffffff40}#photo .under .main:hover{background:#0f3680}
#photo .flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}#photo .flash.go{animation:photo-flash .4s ease-out}
@keyframes photo-flash{0%{opacity:.85}100%{opacity:0}}@keyframes photo-print{from{transform:translateY(24px) scale(.96);opacity:0}}
@media(prefers-reduced-motion:reduce){#photo .flash.go,#photo .print img{animation:none}}
@media(pointer:coarse){#photo .pad{position:absolute;left:12px;right:12px;bottom:calc(100% - 100vh + 210px);display:grid;grid-template:"a w d . e" 50px "a s d . q" 50px/50px 50px 50px 1fr 50px;gap:6px;pointer-events:none}#photo .pad button{pointer-events:auto;touch-action:none;background:#14212ba6;padding:0}#photo .KeyW{grid-area:w}#photo .KeyA{grid-area:a}#photo .KeyS{grid-area:s}#photo .KeyD{grid-area:d}#photo .KeyE{grid-area:e}#photo .KeyQ{grid-area:q}}
@media(max-width:860px){#photo .bar{flex-direction:column;gap:10px;padding:12px}#photo .line{flex-wrap:wrap;gap:8px 14px}#photo .line .film{flex:1 0 100%}#photo .film button{flex:1 1 auto;padding:0 7px}#photo .take{flex-direction:row-reverse;justify-content:center;position:relative}#photo .leave{position:absolute;left:0}#photo .shut{width:52px;height:52px}#photo .pad{bottom:266px}#photo .sl.hour{flex:1 0 100%}}
@media(max-height:460px){#photo .pad{bottom:150px}}
`;
