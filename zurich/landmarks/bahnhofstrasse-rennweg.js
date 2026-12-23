// Bahnhofstrasse between Rennweg and Pelikanstrasse, with the arcades of the St. Annahof.
import {street} from './bahnhofstrasse-lib.js';
const H=[
 [61,-72.5,-1.65,10.2,5,{kind:'watch',name:'Pendule d’Or',c:'#d9d2c1',H:17,arch:'top'}],
 [37.4,-65.1,1.58,13.4,4.98,{kind:'bank',name:'Privatbank Gnomengold',c:'#b9b7a2',tr:'#cfccb8',H:15.8,ped:1,flags:['ch']}],
 [60.6,-52,-1.53,19,4.96,{kind:'fashion',name:'Manteau Matterhorn',c:'#cbbd9f',H:17.2,pil:1,bal:[1,3],flags:['zh','ch']}],
 [38.7,-49.4,1.61,18,4.92,{kind:'watch',name:'Gangreserve',c:'#ddd7c8',aw:'#22354e',H:15.6,up:3,ped:1}],
 [60.9,-37.6,-1.52,10.5,4.84,{kind:'choc',name:'Mandelsplitter',c:'#c4bca9',aw:'#8a5a2c',H:16.8,bal:[1]}],
 [39.1,-31.5,1.6,17.7,4.86,{kind:'fashion',name:'Krawatten Knopf',c:'#d3c8b0',H:16.6,pil:1,flags:['ch','zh']}],
 [39.6,-18,1.62,9.4,4.78,{kind:'jewel',name:'Saphir & Sohn',c:'#b9b7a2',H:17,arch:0}],
 [61.5,-16.9,-1.53,18.9,4.78,{kind:'bags',name:'Reisetasche Wanderlust',c:'#d9d2c1',aw:'#7a2230',H:16.8,ped:1,flags:['zh']}],
 [62.5,3.2,-1.52,21.4,4.65,{kind:'fashion',name:'ZÜRISTYLE',sans:1,style:'iron',metal:'#4c4a46',fas:'#d2ccbd',col:'#f1eee6',H:16.8,bay:4.2}],
 [63.5,19.4,-1.53,11.2,4.59,{kind:'watch',name:'Chronik',c:'#cfc6b2',H:16.4,bal:[1]}],
 [41,20.5,1.62,26.8,4.63,{kind:'choc',name:'Lebensmittel & Feinkost',style:'arch',c:'#bdb9a3',tr:'#d0ccb8',H:17.6,bay:4.4,pil:1,pair:1,flags:['ch','zh','ch'],house:'ST. ANNAHOF',size:.44}],
 [64,31.7,-1.53,13.4,4.57,{kind:'jewel',name:'Brillant & Beryll',c:'#ddd6c4',H:16,ped:1,flags:['ch']}]];
const mod={id:'bahnhofstrasse-rennweg',name:'Bahnhofstrasse, St. Annahof',x:51,z:-20,y:0,radius:380,build(ctx,kit){return street(kit,ctx,mod,H)}};
export default mod;
