// Bahnhofstrasse, first houses after Bahnhofplatz.
import {street,postClock} from './bahnhofstrasse-lib.js';
const H=[
 [172.3,-409.6,-1.86,9.9,1.68,{kind:'watch',name:'Viertel nach Zwölf',c:'#cfc6b2',H:16.6,ped:1,flags:['ch']}],
 [146.9,-405.8,1.23,33.6,1.82,{kind:'travel',name:'HOTEL',size:.5,c:'#e3ddcd',style:'arch',H:17.2,pil:1,flags:['ch','zh','ch'],bal:[1,3,5,7]}],
 [169.4,-398.9,-1.89,12.1,1.78,{kind:'choc',name:'Confiserie Schmelz',c:'#c9beaa',aw:'#7a2230',H:16.8,arch:'top'}],
 [164.9,-387.4,-1.9,12.6,1.86,{kind:'bags',name:'Maison Tasch',c:'#dcd6c6',H:16.4,pil:1,bal:[1]}],
 [140,-385.5,1.26,9.1,1.98,{kind:'jewel',name:'Klunker & Co.',c:'#b9b7a2',H:16.6,arch:0}],
 [161,-376.9,-1.97,9.9,1.98,{kind:'travel',name:'Reisebüro Fernweh',c:'#d0c4a8',aw:'#28506e',H:16.6}],
 [154.1,-355.3,-1.88,10.6,2.28,{kind:'watch',name:'Tourbillon Dreher',c:'#d9d2c1',H:16.8,ped:1,flags:['zh']}],
 [128.4,-351.5,1.25,33.1,2.46,{kind:'fashion',name:'Modehaus Seidenfaden',c:'#b9b7a2',tr:'#cfccb8',H:16.8,pil:1,pair:1,flags:['ch','zh','ch'],house:'1912'}]];
const mod={id:'bahnhofstrasse-bahnhofplatz',name:'Bahnhofstrasse, Bahnhofplatz',x:150,z:-385,y:0,radius:380,build(ctx,kit){return street(kit,ctx,mod,H,b=>postClock(b,141.5,1.78,-399,-.32))}};
export default mod;
