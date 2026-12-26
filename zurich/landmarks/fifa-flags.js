// Flags of 32 football associations with simple flags, drawn into one picture (8 x 4). Correct layouts; coats of arms are left out only where the civil flag has none.
const W=192,H=128;
const v=(...c)=>g=>c.forEach((k,i)=>{g.fillStyle=k;g.fillRect(i*W/c.length,0,W/c.length+1,H)});
const h=(...c)=>g=>c.forEach((k,i)=>{g.fillStyle=k;g.fillRect(0,i*H/c.length,W,H/c.length+1)});
const hw=(...c)=>g=>{const T=c.reduce((s,q)=>s+q[1],0);let y=0;for(const[k,t]of c){g.fillStyle=k;g.fillRect(0,y*H/T,W,t*H/T+1);y+=t}};
const poly=(g,c,p)=>{g.fillStyle=c;g.beginPath();p.forEach(q=>g.lineTo(q[0]*W,q[1]*H));g.fill()};
const disc=(g,c,x,y,r)=>{g.fillStyle=c;g.beginPath();g.arc(x*W,y*H,r*H,0,7);g.fill()};
const star=(g,c,x,y,r,rot=0)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<10;i++){const a=rot-Math.PI/2+i*Math.PI/5,q=(i%2?.382:1)*r*H;g.lineTo(x*W+Math.cos(a)*q,y*H+Math.sin(a)*q)}g.fill()};
const cross=(bg,...arms)=>g=>{g.fillStyle=bg;g.fillRect(0,0,W,H);for(const[c,t]of arms){g.fillStyle=c;g.fillRect(W*.375-t*H/2,0,t*H,H);g.fillRect(0,H/2-t*H/2,W,t*H)}};
const sal=(g,c,t)=>{g.strokeStyle=c;g.lineWidth=t*H;g.beginPath();g.moveTo(-W*.1,-H*.1);g.lineTo(W*1.1,H*1.1);g.moveTo(W*1.1,-H*.1);g.lineTo(-W*.1,H*1.1);g.stroke()};
export const FLAGS=[
 {n:'Schweiz',square:1,d(g){g.fillStyle='#da291c';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.fillRect(W*13/32,H*6/32,W*6/32,H*20/32);g.fillRect(W*6/32,H*13/32,W*20/32,H*6/32)}},
 {n:'Deutschland',d:h('#000','#d00','#ffce00')},{n:'Frankreich',d:v('#000091','#fff','#e1000f')},{n:'Italien',d:v('#008c45','#f4f9ff','#cd212a')},
 {n:'Österreich',d:h('#c8102e','#fff','#c8102e')},{n:'Niederlande',d:h('#ae1c28','#fff','#21468b')},{n:'Belgien',d:v('#000','#fdda24','#ef3340')},{n:'Schweden',d:cross('#006aa7',['#fecc02',.2])},
 {n:'Brasilien',d(g){g.fillStyle='#009739';g.fillRect(0,0,W,H);poly(g,'#fedd00',[[.085,.5],[.5,.12],[.915,.5],[.5,.88]]);disc(g,'#012169',.5,.5,.25);g.save();g.beginPath();g.arc(W/2,H/2,H*.25,0,7);g.clip();g.strokeStyle='#fff';g.lineWidth=H*.04;g.beginPath();g.arc(W*.4,H*1.02,H*.56,0,7);g.stroke();g.restore()}},
 {n:'Argentinien',d:h('#74acdf','#fff','#74acdf')},{n:'Japan',d(g){g.fillStyle='#fff';g.fillRect(0,0,W,H);disc(g,'#bc002d',.5,.5,.3)}},{n:'Nigeria',d:v('#008753','#fff','#008753')},
 {n:'Côte d’Ivoire',d:v('#ff8200','#fff','#009a44')},{n:'Ghana',d(g){h('#ce1126','#fcd116','#006b3f')(g);star(g,'#000',.5,.5,.18)}},{n:'Kamerun',d(g){v('#007a5e','#ce1126','#fcd116')(g);star(g,'#fcd116',.5,.5,.16)}},{n:'Senegal',d(g){v('#00853f','#fdef42','#e31b23')(g);star(g,'#00853f',.5,.5,.16)}},
 {n:'Kolumbien',d:hw(['#fcd116',2],['#003893',1],['#ce1126',1])},{n:'Peru',d:v('#d91023','#fff','#d91023')},{n:'Chile',d(g){h('#fff','#d52b1e')(g);g.fillStyle='#0039a6';g.fillRect(0,0,W/3,H/2);star(g,'#fff',1/6,.25,.125)}},{n:'Jamaika',d(g){g.fillStyle='#000';g.fillRect(0,0,W,H);poly(g,'#009b3a',[[0,0],[1,0],[.5,.5]]);poly(g,'#009b3a',[[0,1],[1,1],[.5,.5]]);sal(g,'#fed100',.17)}},
 {n:'England',d(g){g.fillStyle='#fff';g.fillRect(0,0,W,H);g.fillStyle='#ce1124';g.fillRect(W/2-H*.1,0,H*.2,H);g.fillRect(0,H*.4,W,H*.2)}},{n:'Schottland',d(g){g.fillStyle='#005eb8';g.fillRect(0,0,W,H);sal(g,'#fff',.2)}},{n:'Dänemark',d:cross('#c8102e',['#fff',.143])},{n:'Finnland',d:cross('#fff',['#002f6c',.27])},
 {n:'Norwegen',d:cross('#ba0c2f',['#fff',.25],['#00205b',.125])},{n:'Island',d:cross('#02529c',['#fff',.22],['#dc1e35',.11])},{n:'Irland',d:v('#169b62','#fff','#ff883e')},{n:'Polen',d:h('#fff','#dc143c')},
 {n:'Ukraine',d:h('#0057b7','#ffd700')},{n:'Ungarn',d:h('#ce2939','#fff','#477050')},{n:'Marokko',d(g){g.fillStyle='#c1272d';g.fillRect(0,0,W,H);g.strokeStyle='#006233';g.lineWidth=H*.035;g.lineJoin='miter';g.beginPath();for(let i=0;i<5;i++){const a=-Math.PI/2+i*Math.PI*.8;g.lineTo(W/2+Math.cos(a)*H*.24,H/2+Math.sin(a)*H*.24)}g.closePath();g.stroke()}},{n:'Tschechien',d(g){h('#fff','#d7141a')(g);poly(g,'#11457e',[[0,0],[.5,.5],[0,1]])}}];
export function flagAtlas(THREE){const c=document.createElement('canvas');c.width=W*8;c.height=H*4;const g=c.getContext('2d');FLAGS.forEach((q,i)=>{g.save();g.translate(i%8*W,(i>>3)*H);g.beginPath();g.rect(0,0,W,H);g.clip();q.d(g);g.restore()});const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
