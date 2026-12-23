// Bahnhofstrasse, upper part: Bahnhofplatz to the Pestalozzi meadow, with the statue, a clock and the flower stall.
import {street,postClock} from './bahnhofstrasse-lib.js';
const H=[
 [172.3,-409.6,-1.86,9.9,1.68,{kind:'watch',name:'Viertel nach Zwölf',c:'#cfc6b2',H:16.6,ped:1,flags:['ch']}],
 [146.9,-405.8,1.23,33.6,1.82,{kind:'travel',name:'HOTEL',size:.5,c:'#e3ddcd',style:'arch',H:17.2,pil:1,flags:['ch','zh','ch'],bal:[1,3,5,7],fr:1}],
 [169.4,-398.9,-1.89,12.1,1.78,{kind:'choc',name:'Confiserie Schmelz',c:'#c9beaa',aw:'#7a2230',H:16.8,arch:'top'}],
 [164.9,-387.4,-1.9,12.6,1.86,{kind:'bags',name:'Maison Tasch',c:'#dcd6c6',H:16.4,pil:1,bal:[1]}],
 [140,-385.5,1.26,9.1,1.98,{kind:'jewel',name:'Klunker & Co.',c:'#b9b7a2',H:16.6,arch:0}],
 [161,-376.9,-1.97,9.9,1.98,{kind:'travel',name:'Reisebüro Fernweh',c:'#d0c4a8',aw:'#28506e',H:16.6}],
 [154.1,-355.3,-1.88,10.6,2.28,{kind:'watch',name:'Tourbillon Dreher',c:'#d9d2c1',H:16.8,ped:1,flags:['zh']}],
 [128.4,-351.5,1.25,33.1,2.46,{kind:'fashion',name:'Modehaus Seidenfaden',c:'#b9b7a2',tr:'#cfccb8',H:16.8,pil:1,pair:1,flags:['ch','zh','ch'],house:'1912'}],
 [151.2,-344.8,-1.9,11.1,2.42,{kind:'choc',name:'Praliné Royal',c:'#c9b899',aw:'#2e4a3c',H:16.8,bal:[1]}],
 [147.7,-334.2,-1.89,11.2,2.54,{kind:'bags',name:'Leder Sattler',c:'#dfd9ca',H:17.2,arch:'top'}],
 [120.7,-328.6,1.25,15.2,2.68,{kind:'jewel',name:'Perle Noire',c:'#d6cdbb',H:16.8,ped:1,bal:[0,3]}],
 [143.4,-321.6,-1.9,15.4,2.74,{kind:'watch',name:'Ankergang Genève',c:'#c4bca9',H:16.8,pil:1,flags:['ch','zh']}],
 [115.5,-312.5,1.25,18.7,2.86,{kind:'fashion',name:'Kaschmir & Cie',c:'#cbbd9f',aw:'#3a3d40',H:16.6,arch:0}],
 [137.7,-305.8,-1.89,18.4,2.86,{kind:'toys',name:'Spielwaren Kreisel',c:'#d9d3c4',aw:'#a5302c',H:16.8,flags:['zh','ch']}],
 [127.8,-275.6,-1.9,22.1,3.08,{kind:'fashion',name:'LAUFSTEG',sans:1,style:'iron',metal:'#5d6062',fas:'#c8c6be',col:'#f1eee6',H:16.8,bay:4.2}],
 [121,-255.6,-1.9,17.7,3.3,{kind:'choc',name:'Schoggihaus Bittersüss',c:'#d3c8b0',aw:'#5b3524',H:16.8,ped:1,bal:[1,3],flags:['ch']}]];
for(const h of H)delete h[5].fr;

/** Heinrich Pestalozzi leading a poor boy, after Hugo Siegwart's bronze of 1899 */
function statue(b,x,y,z,ry){const C='#46483a',M='copper',e=(x,y,z,a,c,d,rx=0,rz=0,s=12,col=C)=>b.at(x,y,z,0,()=>b.sphere(0,0,0,1,col,M,s),[a,c,d],rx,rz),t=(p,r)=>{b.tube(p,r,C,M,9,p.length>2);for(const q of[p[0],p.at(-1)])b.sphere(...q,r,C,M,8)};
 b.at(x,y,z,ry,()=>{const g='#9a958a';b.box(0,-.4,0,3,.55,2.7,g,'stone').box(0,.15,0,2.5,.25,2.2,'#a7a296','stone').slab([[-1,0],[1,0],[.88,1.75],[-.88,1.75]],-.75,1.5,g,'stone').box(0,.4,0,2.14,.2,1.68,'#a7a296','stone').box(0,2.15,0,2.02,.18,1.72,'#aaa598','stone');b.text('PESTALOZZI',0,1.5,.775,{size:.17,color:'#3c3a33',font:'Georgia,serif'}).text('1746 – 1827',0,1.16,.775,{size:.11,color:'#3c3a33',font:'Georgia,serif'});
  b.cyl(0,2.33,0,.85,.8,.08,C,M,18);
  b.at(-.22,2.4,0,.3,()=>{for(const s of[-1,1]){t([[s*.12,.08,s*.09],[s*.12,.5,s*.07+.03],[s*.1,.95,0]],.085);e(s*.12,.05,s*.09+.08,.07,.055,.16)}
   // long coat, open at the front, body bent towards the child
   b.at(0,.42,0,0,()=>b.lathe(0,0,0,[[.34,0],[.3,.25],[.25,.55],[.24,.75],[.27,1],[.25,1.18],[.12,1.3],[.01,1.32]],C,M,16),[1,1,.78],.16);for(const s of[-1,1])b.at(s*.12,.5,.24,0,()=>b.box(0,0,0,.05,1.05,.06,C,M),1,.02,s*-.05);
   e(0,1.62,.23,.13,.09,.12);e(.03,1.86,.32,.115,.15,.135,.35,-.1,14);e(.05,1.84,.46,.03,.04,.045);e(0,1.9,.25,.14,.13,.13);for(const s of[-1,1])e(s*.12,1.78,.25,.06,.12,.09);e(0,1.7,.36,.09,.05,.05);
   t([[.24,1.52,.16],[.42,1.32,.3],[.56,1.18,.42]],.078);t([[-.24,1.52,.16],[-.3,1.22,.36],[.1,1.12,.5],[.36,1.08,.52]],.075);e(.6,1.15,.46,.06,.05,.08);e(.4,1.07,.54,.06,.05,.07)});
  b.at(.42,2.4,.22,-.25,()=>{for(const s of[-1,1]){t([[s*.07,.05,s*-.08],[s*.075,.32,s*-.04],[s*.07,.62,0]],.052);e(s*.07,.035,s*-.08+.05,.045,.035,.1)}b.lathe(0,.55,0,[[.15,0],[.14,.12],[.13,.3],[.155,.46],[.06,.56],[.01,.57]],C,M,14);e(-.03,1.27,.03,.095,.125,.11,-.25,.15,14);e(-.03,1.32,-.01,.112,.1,.115);e(-.04,1.25,.13,.02,.025,.03);t([[.15,1,0],[.2,.8,.06],[.13,.66,.15]],.045);t([[-.15,1,0],[-.24,.86,.12],[-.2,.82,.24]],.045)})})}

function flowers(b,x,y,z,ry,winter,r){const C=winter?['#a8232b','#e9e4d8','#b8322f','#d9b04a']:['#d8436a','#f0c22e','#e9e4d8','#8a4fb0','#e2702a','#c42f36'];b.at(x,y,z,ry,()=>{
 for(const s of[-1,1])for(const q of[-1,1])b.cyl(s*1.9,-.1,q*.95,.035,.035,2.55,'#2c4a3a','paint',8);b.gable(0,2.42,0,3.9,.55,2,'#2f6a4a','matte',.25);both(b,[[-2.1,2.05,1.27],[2.1,2.05,1.27],[2.1,2.36,1.27],[-2.1,2.36,1.27]],'#2f6a4a');b.text('BLUEME',0,2.2,1.29,{size:.21,color:'#f4ecd2',font:'Georgia,serif'});b.box(0,.0,-.95,3.7,2,.04,'#3d5a48','wood');
 for(let k=0;k<3;k++){const h=.12+k*.33,Z=.95-k*.5;b.box(0,-.05,Z,3.6,h+.05,.48,'#7a5a3c','wood');for(let i=0;i<8;i++){const X=(i-3.5)*.44,c=C[(i+k*2)%C.length];b.cyl(X,h,Z,.11,.145,.27,i%3?'#5d6b70':'#2e3d44','paint',9);b.sphere(X,h+.38,Z,.15,winter&&i%3===0?'#234a2c':'#3f7038','leaf',7);if(!(winter&&i%3===0))for(let q=0;q<7;q++){const a=q*.9+k,R=q?.13:0;b.sphere(X+Math.sin(a)*R,h+.47+(q?0:.07),Z+Math.cos(a)*R,.055,c,'leaf',5)}}}
 if(winter)for(const X of[-1.2,0,1.2])b.torus(X,1.72,-.88,.2,.06,'#234a2c','leaf',14).sphere(X,1.54,-.8,.05,'#a8232b','matte',6);
 b.box(2.45,0,.2,.5,.85,.04,'#23302b','wood').text(winter?'Tannäscht\n12.–':'Tulpe\n10 für 12.–',2.45,.5,.24,{size:.09,color:'#f4f0e2'});b.cyl(0,2.3,.2,.09,.05,.12,'#e8c98a','glow',10)})}
const both=(b,q,c)=>b.face(q,c).face([...q].reverse(),c);
const mod={id:'bahnhofstrasse-nord',name:'Bahnhofstrasse, Pestalozziwiese',x:135,z:-330,y:0,radius:430,clear:[{x:109.5,z:-283.5,r:2.6},{x:92,z:-272,r:2.6}],
 build(ctx,kit){return street(kit,ctx,mod,H,b=>{statue(b,92,3.45,-272,1.25);flowers(b,109.5,2.98,-283.5,1.25,ctx.time?.season==='winter',kit.rng(3));postClock(b,141.5,1.78,-399,-.32)})}};
export default mod;
