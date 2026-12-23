// Bahnhofstrasse, middle part: Usteristrasse to Rennweg.
import {street,postClock} from './bahnhofstrasse-lib.js';
const H=[
 [115.3,-238.6,-1.9,18.2,3.46,{kind:'watch',name:'Zeitgeist Chronometer',c:'#d6cebd',H:16.6,ped:1,pil:1,flags:['ch','zh']}],
 [87.6,-229.1,1.25,16.8,3.64,{kind:'bags',name:'Valise & Fils',c:'#c4bca9',aw:'#6a4a2c',H:17.2,arch:'top',bal:[1,3]}],
 [82.6,-214.2,1.25,14.5,3.84,{kind:'fashion',name:'Herrenmode Zwirn',c:'#b9b7a2',tr:'#cdcab6',H:17.2,ped:1}],
 [106.7,-213.6,-1.89,10.8,3.58,{kind:'jewel',name:'Goldchörnli',c:'#dfd9ca',H:16.6,bal:[1]}],
 [103.8,-202.8,-1.89,11.3,3.9,{kind:'choc',name:'Truffes du Lac',c:'#cdb994',aw:'#7a2230',H:17.2,arch:0}],
 [75,-191.7,1.25,32.9,4.1,{kind:'fashion',name:'Modehaus zur Nadel',style:'arch',c:'#c3bfaa',tr:'#d4d0bc',H:17.4,pil:1,pair:1,flags:['zh','ch','zh'],house:'BRANNHOF',size:.42}],
 [100.1,-191.6,-1.9,12.6,4,{kind:'fashion',name:'Couture Falbala',c:'#d9d2c1',H:16.8,ped:1,flags:['ch']}],
 [96,-180.8,-1.98,10.4,4.1,{kind:'watch',name:'Uhren Sekunda',c:'#bfb7a6',H:17.4,pil:1}],
 [105.8,-168.4,-.1,12.8,3.98,{kind:'jewel',name:'Zum Silberhof',c:'#bfb7a6',H:17.4,pil:1}],
 [62.3,-149.6,1.21,17,4.54,{kind:'bags',name:'Handschuh Fingerspitz',c:'#d8cdb4',aw:'#2e4a3c',H:15.4,flags:['zh'],bal:[2]}]];
const mod={id:'bahnhofstrasse',name:'Bahnhofstrasse',x:51,z:-122,y:0,radius:400,build(ctx,kit){return street(kit,ctx,mod,H,b=>postClock(b,69.6,4.62,-102.6,-.33))}};
export default mod;
