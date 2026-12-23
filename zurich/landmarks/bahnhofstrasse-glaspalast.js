// The glass-and-iron department store of 1899 (Stadler & Usteri) between Seidengasse and Bahnhofstrasse, and the houses in front of it.
import {street} from './bahnhofstrasse-lib.js';
const wall=(x0,z0,x1,z1,g,o)=>[(x0+x1)/2,(z0+z1)/2,Math.atan2(z1-z0,-(x1-x0)),Math.hypot(x1-x0,z1-z0),g,o];   // walls run clockwise seen from above: the street is on their left
const iron=o=>({style:'iron',metal:'#66766c',fas:'#c4b999',H:19.4,G:5.2,up:3,bay:4.6,green:false,col:'#3a3022',kind:'fashion',...o});
const H=[
 [86.2,-135.3,-1.89,23.5,4.52,{kind:'toys',name:'Warenhaus Allerlei',c:'#c9c0ab',H:17,pil:1,pair:1,flags:['ch','zh','ch']}],
 [56.5,-133.1,1.25,18,4.66,{kind:'fashion',name:'Seide & Samt',c:'#dcd6c6',H:15.6,arch:'top',aw:'#54404f'}],
 [51.5,-118.8,1.26,12.5,4.76,{kind:'jewel',name:'Collier Colibri',c:'#c9b899',H:15.6,ped:1}],
 [47.5,-106.8,1.25,12.8,4.84,{kind:'choc',name:'Trüffel zur Trülle',c:'#b9b7a2',tr:'#cfccb8',style:'arch',H:17.2,flags:['zh','ch'],size:.36}],
 // the glass palace
 wall(8.8,-158.1,13.3,-138.6,4.28,iron({name:'WARENHAUS',flags:['zh']})),wall(-21.1,-165.6,6.4,-168.1,3.86,iron({name:'GLASPALAST',size:.6,kind:'toys',house:'SEIT 1899',flags:['ch','zh','ch']})),
 wall(6.4,-168.1,8.8,-158.1,4.1,iron({kind:'watch',bay:5})),wall(-44.1,-153.3,-34.8,-157.7,3.84,iron({kind:'bags',door:-1})),wall(-68.1,-132.3,-60.5,-141,4.1,iron({kind:'choc',door:-1})),wall(-76,-120.5,-68.1,-132.3,4.1,iron({kind:'fashion',name:'WARENHAUS'}))];
const mod={id:'bahnhofstrasse-glaspalast',name:'Glaspalast',x:-20,z:-140,y:0,radius:380,build(ctx,kit){return street(kit,ctx,mod,H)}};
export default mod;
