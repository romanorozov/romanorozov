// Bahnhofstrasse, lower part: the banks and watchmakers from Pelikanstrasse to the Peterhof before Paradeplatz.
import {street,postClock} from './bahnhofstrasse-lib.js';
const H=[
 [42.6,56.3,1.61,44.9,4.55,{kind:'bank',name:'Bank Zinseszins',c:'#c6c2ae',tr:'#d6d2c0',H:17,bay:4,pil:1,pair:1,size:.42,flags:['zh','ch','ch','zh']}],
 [65.4,71.2,-1.52,17,4.53,{kind:'choc',name:'Chocolaterie Nougatine',c:'#d9d2c1',aw:'#5b3524',H:16,ped:1,bal:[1,3]}],
 [83.1,149.6,-1.39,10.3,4.17,{kind:'jewel',name:'Rubin Rot',c:'#cbbd9f',H:15.6,arch:0}],
 [91.3,180.1,-1.31,16.1,4.17,{kind:'watch',name:'Répétition Minute',c:'#d6cdbb',H:16.8,pil:1,flags:['ch','zh']}],
 [72.3,189.4,1.82,15,4.07,{kind:'bank',name:'Bankhaus Diskret & Erben',c:'#b9b7a2',tr:'#cfccb8',H:16.6,ped:1,size:.34,flags:['ch']}],
 [95.7,196.1,-1.31,18.3,4.09,{kind:'fashion',name:'Atelier Plissée',c:'#ddd7c8',H:14.6,up:3,aw:'#3a3d40'}],
 [75.6,201.9,1.83,10.8,4.03,{kind:'choc',name:'Gianduja',c:'#c9b899',aw:'#7a2230',H:16.4,bal:[1]}],
 [78.5,211.8,1.84,9.8,3.93,{kind:'watch',name:'Zeiger & Söhne',c:'#d9d2c1',H:17,arch:'top',flags:['zh']}],
 [100.3,212.4,-1.3,18.2,4.05,{kind:'bags',name:'Koffer Kompass',c:'#c4bca9',H:17,pil:1,up:3,flags:['ch','zh']}],
 [121.5,292.2,-1.31,45.4,3.65,{kind:'fashion',name:'Seidenhaus Kokon',style:'gothic',c:'#aeab96',tr:'#c2bfa9',H:17.6,bay:4.1,pil:1,pair:1,house:'PETERHOF',size:.42,flags:['zh','ch','ch','zh']}]];
const mod={id:'bahnhofstrasse-sued',name:'Bahnhofstrasse, Peterhof',x:85,z:180,y:0,radius:420,build(ctx,kit){return street(kit,ctx,mod,H,b=>postClock(b,105.6,3.9,243,-.26))}};
export default mod;
