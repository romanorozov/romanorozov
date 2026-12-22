#!/usr/bin/env node
/* Take a picture of the city.
 node tools/shot.cjs out.jpg --at x,z [--heading deg] [--view bars|behind]      from the bike
 node tools/shot.cjs out.jpg --cam x,h,z --look x,h,z                            free camera; h = metres above the ground there
 options: --hour 15 --season summer|winter --weather clear --only id,id (only these landmarks/quarters) --quality low|medium|high --size 960x540 --secs 1.5 (time to simulate) --keys KeyW,KeyA (held) --eval "js" (prints result) --systems a,b --more "x,h,z>x,h,z;…" (extra cameras, saved as out-2.jpg …) */
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..'),a=process.argv.slice(2),o={};let out;for(let i=0;i<a.length;i++)a[i].startsWith('--')?o[a[i].slice(2)]=a[++i]:out=a[i];
const MT={'.html':'text/html','.js':'text/javascript','.json':'application/json','.glsl':'text/plain'};
// at most two browsers at once on this machine
const slot=async()=>{const t0=Date.now();for(;;){for(let i=0;i<3;i++){const f=`/tmp/zurich-shot-${i}.lock`;try{fs.writeFileSync(f,String(process.pid),{flag:'wx'});process.on('exit',()=>{try{fs.unlinkSync(f)}catch{}});return}catch{try{const p=+fs.readFileSync(f,'utf8');if(p)try{process.kill(p,0)}catch{fs.unlinkSync(f)}}catch{}}}if(Date.now()-t0>400000){console.log('Gave up waiting for a free browser; try again.');process.exit(3)}await new Promise(r=>setTimeout(r,400+Math.random()*500))}};
(async()=>{await slot();for(const s of['SIGINT','SIGTERM'])process.on(s,()=>process.exit(1));
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':MT[path.extname(f)]||'application/octet-stream','cache-control':'no-store'});r.end(b)})}).listen(0);await new Promise(r=>srv.on('listening',r));
const [w,h]=(o.size||'960x540').split('x').map(Number);const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:w,height:h}});const seen=new Set();p.on('console',m=>{if(['error','warning'].includes(m.type())&&!/GPU stall|GL Driver|favicon/.test(m.text())&&!seen.has(m.text())&&seen.size<25){seen.add(m.text());console.log(m.type().toUpperCase(),m.text().slice(0,600))}});p.on('pageerror',e=>console.log('ERROR',e.message));
const N=s=>s.split(',').map(Number),cams=o.cam?[[N(o.cam),N(o.look)],...(o.more||'').split(';').filter(Boolean).map(s=>s.split('>').map(N))]:null;
const cfg={manual:true,shot:true,dpr:1,quality:o.quality||'medium',hour:o.hour?+o.hour:15};if(o.at)cfg.at=N(o.at);else if(cams)cfg.at=[cams[0][1][0],cams[0][1][2]];if(o.heading)cfg.heading=+o.heading;for(const k of['view','season','weather'])if(o[k])cfg[k]=o[k];if(o.only)cfg.only=o.only.split(',');if(o.systems)cfg.systems=o.systems.split(',');
await p.addInitScript(c=>{window.__cfg=c},cfg);await p.goto(`http://localhost:${srv.address().port}/index.html`);
try{await p.waitForFunction(()=>window.__booted,null,{timeout:90000})}catch{console.log('The game did not start.');process.exit(2)}
const go=(cam)=>p.evaluate(async([cam,secs,keys])=>{const c=window.ctx;if(cam){const g=q=>[q[0],q[1]+c.world.terrain(q[0],q[2]),q[2]];c.cfg.cam=[...cam[0]];c.cfg.look=[...cam[1]];c.focus.x=cam[0][0];c.focus.z=cam[0][2];window.__fix=()=>{c.cfg.cam=g(cam[0]);c.cfg.look=g(cam[1])};window.__fix()}
 const t0=performance.now(),R=c.renderer.render;c.renderer.render=()=>{};const rr=c.render;c.render=()=>{};let calm=0;c.world.ready=false;while(performance.now()-t0<60000){window.__fix?.();if(!cam)c.player.pos.y=c.world.ground(c.player.pos.x,c.player.pos.z);c.step(.02);await new Promise(r=>setTimeout(r,40));if(c.world.ready&&!c.registry.busy)calm++;else calm=0;if(calm>12)break}
 keys.forEach(k=>c.input.keys.add(k));const n=Math.max(1,Math.round(secs*30));for(let i=0;i<n;i++){window.__fix?.();c.step(1/30);if(i%5===0)await new Promise(r=>setTimeout(r,0))}
 c.renderer.render=R;if(rr)c.render=rr;else delete c.render;const t=performance.now();c.step(.001);c.step(.001);return{ready:c.world.ready,loadMs:Math.round(t-t0),drawMs:Math.round((performance.now()-t)/2),...c.stats()}},[cam,+(o.secs||1),(o.keys||'').split(',').filter(Boolean)]);
const L=cams||[null];for(let i=0;i<L.length;i++){const s=await go(L[i]);const f=i?out.replace(/(\.\w+)$/,`-${i+1}$1`):out;if(out)await p.screenshot({path:f,...(/jpe?g$/.test(f)?{type:'jpeg',quality:88}:{})});console.log(f,JSON.stringify(s))}
if(o.eval)console.log('eval:',JSON.stringify(await p.evaluate(o.eval)));await b.close();process.exit(0)})().catch(e=>{console.log('FAILED',e.message);process.exit(1)});
