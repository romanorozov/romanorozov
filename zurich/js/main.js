// Start-up and the main loop. Everything else is a module that receives ctx.
import * as THREE from 'three';
import * as kit from './kit.js';
import {World} from './world.js';
import {Registry,Scatter} from './registry.js';
import {Batches} from './batch.js';
import {Player} from './player.js';
import {Quarters} from './quarters.js';
const cfg=window.__cfg||={};
const man=await (await fetch(new URL('../manifest.json',import.meta.url))).json();
const store={get(k,d){try{return JSON.parse(localStorage.getItem('zvelo.'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('zvelo.'+k,JSON.stringify(v))}catch{}}};
const Q={low:{view:420,nearR:200,nearPaint:1024,farPaint:512,shadow:1024,dpr:.8,life:.4},medium:{view:650,nearR:260,nearPaint:2048,farPaint:512,shadow:2048,dpr:1,life:.7},high:{view:900,nearR:320,nearPaint:2048,farPaint:512,shadow:4096,dpr:1.5,life:1}};
const phone=matchMedia('(pointer:coarse)').matches;let qn=cfg.quality||store.get('quality',phone?'low':'medium');
const canvas=document.getElementById('view');const renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:!!cfg.shot});
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.AgXToneMapping;renderer.toneMappingExposure=1.15;
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(68,1,.08,30000);scene.add(camera);
/** ctx: what every module gets. See AGENTS.md. */
const ctx=window.ctx={THREE,kit,scene,camera,renderer,canvas,cfg,store,man,quality:{name:qn,...Q[qn]},ui:document.getElementById('ui'),focus:{x:0,z:0},
 time:{hour:cfg.hour??15,season:cfg.season||(()=>{const m=new Date().getMonth();return m>10||m<2?'winter':'summer'})(),speed:0,elapsed:0},weather:{kind:cfg.weather||'clear',rain:0,snow:0,fog:0},
 input:{keys:new Set(),pedal:0,steer:0,brake:0},mode:'ride',systems:[],sys:{},handlers:{},
 on(e,f){(this.handlers[e]??=[]).push(f);return()=>this.handlers[e]=this.handlers[e].filter(g=>g!==f)},emit(e,d){for(const f of this.handlers[e]||[])try{f(d)}catch(x){console.error(e,x)}},
 say(t,ms=3500){this.emit('say',{text:t,ms})}};
ctx.batches=new Batches(ctx);const world=ctx.world=new World(ctx);const reg=ctx.registry=new Registry(ctx,man);
for(const l of man.landmarks){for(const h of l.hide||[])world.hide.push(h)}
const status=document.getElementById('status');const st=t=>status&&(status.textContent=t);
st('Unrolling the map');await world.loadCity();
ctx.scatter=new Scatter(ctx);for(const l of man.landmarks)for(const s of l.clear||[])ctx.scatter.skip.push(s);
const player=ctx.player=new Player(ctx);
ctx.quarters=new Quarters(ctx);
const order=[...man.systems].filter(s=>!cfg.systems||cfg.systems.includes(s.id)).sort((a,b)=>(a.order??50)-(b.order??50));
st('Waking the city');
for(const s of order){try{const m=(await import('../'+s.file)).default;await m.init?.(ctx);ctx.systems.push(m);ctx.sys[m.id]=m}catch(e){console.error('system',s.id,e)}}
function size(){const w=innerWidth,h=innerHeight;renderer.setPixelRatio(cfg.dpr||Math.min(devicePixelRatio,ctx.quality.dpr));renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();ctx.emit('resize',{w,h})}
addEventListener('resize',size);size();
ctx.setQuality=n=>{Object.assign(ctx.quality,Q[n],{name:n});store.set('quality',n);size();ctx.emit('quality',n)};
let last=performance.now(),acc=0,frames=0;
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;step(dt);requestAnimationFrame(frame)}
function step(dt){ctx.time.elapsed+=dt;kit.U.time.value=ctx.time.elapsed;if(ctx.time.speed)ctx.time.hour=(ctx.time.hour+dt*ctx.time.speed/3600+24)%24;
 if(!cfg.cam)player.update(dt);for(const s of ctx.systems)if(!s.bad||s.bad<5)try{s.update?.(dt,ctx)}catch(e){s.bad=(s.bad||0)+1;console.error('system',s.id,e)}
 if(cfg.cam){camera.position.set(...cfg.cam);camera.lookAt(...cfg.look)}
 const f=ctx.focus;if(!ctx.freeFocus){const p=cfg.cam?camera.position:player.pos;f.x=p.x;f.z=p.z}
 acc-=dt;if(acc<=0){acc=.2;world.update(f.x,f.z);reg.update();ctx.scatter.update();ctx.quarters.update()}world.tell();reg.tick(dt);ctx.batches.update(dt);
 ctx.render?ctx.render(dt):renderer.render(scene,camera);frames++;
 if(!ctx.started&&world.ready)ctx.readyAt||=performance.now(); // slow machines: don't wait for every landmark
 if(!ctx.started&&world.ready&&frames>3&&(!reg.busy||performance.now()-ctx.readyAt>8000)){ctx.started=true;ctx.emit('start');document.getElementById('cover')?.classList.add('gone');setTimeout(()=>document.getElementById('cover')?.remove(),900)}}
ctx.step=step;ctx.stats=()=>({calls:renderer.info.render.calls,tris:renderer.info.render.triangles,geos:renderer.info.memory.geometries,tex:renderer.info.memory.textures,tiles:world.tiles.size});
if(cfg.manual){window.__booted=true}else requestAnimationFrame(frame);
st('Laying the tram tracks');
