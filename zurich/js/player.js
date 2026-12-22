// The rider: a bicycle that leans, climbs and coasts, and the camera on it.
import * as THREE from 'three';
export class Player{
 constructor(ctx){this.ctx=ctx;const c=ctx.cfg,s=c.at||[420,610];this.pos=new THREE.Vector3(s[0],0,s[1]);this.yaw=(c.heading??330)*-Math.PI/180;this.v=0;this.lean=0;this.steer=0;this.vy=0;this.pitch=0;this.wheelie=0;this.look=new THREE.Vector2();this.view=c.view||'bars';this.air=false;this.bob=0;this.dist=0;this.surface='asphalt';this.tilt=0;
  this.pos.y=ctx.world.ground(s[0],s[1]);
  const I=ctx.input;addEventListener('keydown',e=>{if(e.target.matches?.('input,select,textarea')||e.ctrlKey||e.metaKey)return;if(!e.repeat){I.keys.add(e.code);ctx.emit('key',e.code)}if(/Arrow|Space/.test(e.code))e.preventDefault()});addEventListener('keyup',e=>I.keys.delete(e.code));addEventListener('blur',()=>I.keys.clear());
  ctx.on('key',k=>{if(ctx.mode!=='ride')return;if(k==='KeyV'){this.view=this.view==='bars'?'behind':'bars';ctx.emit('view',this.view)}if(k==='Space'&&!this.air&&this.v>1){this.vy=3.6;this.air=true;ctx.emit('hop')}if(k==='KeyR')this.reset();if(k==='KeyB')ctx.emit('bell')})}
 /** forward direction: yaw 0 faces -z (north), positive yaw turns left (counter-clockwise from above) */
 get dir(){return{x:-Math.sin(this.yaw),z:-Math.cos(this.yaw)}}
 place(x,z,yaw){const w=this.ctx.world;this.pos.set(x,w.ground(x,z),z);if(yaw!=null)this.yaw=yaw;this.v=0;this.vy=0;this.air=false;this.ctx.emit('place',{x,z})}
 reset(){const s=this.ctx.world.street(this.pos.x,this.pos.z,150);if(s){const y=Math.atan2(-s.dx,-s.dz);this.place(s.x-s.dz*Math.min(2,s.w*.25),s.z+s.dx*Math.min(2,s.w*.25),y)}}
 update(dt){const{input:I,world:w}=this.ctx,K=I.keys,p=this.pos,ride=this.ctx.mode==='ride'&&this.ctx.started!==false;const k=(...a)=>ride&&a.some(q=>K.has(q))?1:0;
  const pedal=Math.max(k('KeyW','ArrowUp'),ride?I.pedal:0),brake=Math.max(k('KeyS','ArrowDown'),ride?I.brake:0),turn=(k('KeyA','ArrowLeft')-k('KeyD','ArrowRight'))-(ride?I.steer:0),sprint=k('ShiftLeft','ShiftRight');
  const d=this.dir,gy=w.ground(p.x,p.z,p.y),a=w.ground(p.x+d.x*.6,p.z+d.z*.6,p.y+.5),b=w.ground(p.x-d.x*.6,p.z-d.z*.6,p.y+.5),slope=Math.max(-.5,Math.min(.5,(a-b)/1.2));
  const top=sprint?11.5:8,acc=pedal*(sprint?3.6:2.6)*Math.max(0,1-this.v/top);this.v+=(acc-slope*7.5-this.v*this.v*.006-(this.v>0?.12:0)-brake*7*Math.sign(this.v))*dt;if(!pedal&&Math.abs(this.v)<.12&&Math.abs(slope)<.12)this.v=0;if(brake&&this.v<.4)this.v=Math.max(brake&&!pedal?-1.2*k('KeyS','ArrowDown'):0,this.v);this.v=Math.max(-1.6,Math.min(19,this.v));if(pedal&&this.v<.6)this.v+=1.5*dt;
  this.pedalling=pedal;this.sprint=sprint;this.braking=brake;
  this.steer+=(turn*(1.15/(1+Math.abs(this.v)*.16))-this.steer)*Math.min(1,dt*6);if(!this.air)this.yaw+=this.steer*Math.min(1,Math.abs(this.v)/2.2)*Math.sign(this.v||1)*dt*1.5;this.lean+=(this.steer*Math.min(1,this.v/7)*.42-this.lean)*Math.min(1,dt*7);
  p.x+=this.dir.x*this.v*dt;p.z+=this.dir.z*this.v*dt;this.dist+=Math.abs(this.v)*dt;
  const bx=p.x,bz=p.z;if(w.collide(p,.45)){const q=Math.hypot(p.x-bx,p.z-bz);if(q>.02&&this.v>3)this.ctx.emit('bump',this.v);this.v*=Math.max(0,1-q*9)}this.ctx.emit('move',this);
  if(p.x<-5950||p.x>4950||p.z<-5950||p.z>4950){p.x=Math.max(-5950,Math.min(4950,p.x));p.z=Math.max(-5950,Math.min(4950,p.z));this.v=0}
  const g=w.ground(p.x,p.z,p.y);if(this.air){this.vy-=11*dt;p.y+=this.vy*dt;if(p.y<=g){p.y=g;this.air=false;this.ctx.emit('land',this.vy);this.vy=0}}else if(p.y-g>.9){this.air=true;this.vy=0}else p.y+=(g-p.y)*Math.min(1,dt*16);
  this.pitch+=(Math.atan(slope)-this.pitch)*Math.min(1,dt*6);this.camera(dt)}
 camera(dt){if(this.ctx.mode!=='ride'||this.ctx.cameraOwner)return;const c=this.ctx.camera,p=this.pos,d=this.dir;this.bob+=dt*this.v*(this.pedalling?1.5:.4);const b=Math.sin(this.bob)*.012*Math.min(1,this.v/3);c.rotation.order='YXZ';
  const back=this.ctx.input.keys.has('KeyQ')?Math.PI:0;
  if(this.view==='bars'){c.position.set(p.x-d.x*.12,p.y+1.62+b,p.z-d.z*.12);c.rotation.set(this.pitch*.75-.13+this.look.y+this.wheelie*.5,this.yaw+this.look.x+back,this.lean*.55)}
  else{const t=new THREE.Vector3(p.x-d.x*4.6*(back?-1:1),p.y+2.25-this.pitch*2,p.z-d.z*4.6*(back?-1:1));t.y=Math.max(t.y,this.ctx.world.terrain(t.x,t.z)+.6);this._c??=t.clone();if(this._c.distanceTo(t)>30)this._c.copy(t);this._c.lerp(t,Math.min(1,dt*7));c.position.copy(this._c);c.lookAt(p.x+d.x*2,p.y+1.25,p.z+d.z*2)}
  const f=(this.view==='bars'?70:58)+Math.min(9,this.v*.8);if(Math.abs(c.fov-f)>.05){c.fov+=(f-c.fov)*Math.min(1,dt*3);c.updateProjectionMatrix()}}
}
