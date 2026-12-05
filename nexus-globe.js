(() => {
'use strict';
const canvas = document.getElementById('nexus-globe');
if (!canvas) return;
const ctx = canvas.getContext('2d',{alpha:true});
if(!ctx) return;
const shell=canvas.parentElement;
const PI=Math.PI,TAU=2*PI;
const prefersReduced=matchMedia('(prefers-reduced-motion: reduce)');
let W=500,H=500,dpr=1,angle=-.18,tilt=-.23,targetTilt=-.23,dragging=false,prevX=0,last=0,raf=0,hover=false,rendered=false;
const dots=[],parallels=[],arcs=[];
// Procedural globe geometry; no images or map API, optimized once.
for(let lat=-83;lat<=83;lat+=5.5){ const span=Math.cos(lat*PI/180); const n=Math.max(9,Math.floor(95*span));for(let j=0;j<n;j++){let lon=(j/n)*TAU;let phi=lat*PI/180;dots.push({x:Math.cos(phi)*Math.cos(lon),y:Math.sin(phi),z:Math.cos(phi)*Math.sin(lon),phase:(j*29+lat*3)%17});}}
for(let lat=-60;lat<=60;lat+=30)parallels.push(lat*PI/180);
for(let i=0;i<24;i++){let a=(i/24)*TAU;arcs.push({a,z:(i%4-2)*.1});}
function resize(){const r=shell.getBoundingClientRect();W=Math.max(160,Math.round(r.width));H=Math.max(160,Math.round(r.height));dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);draw();}
function rot(x,y,z){const ca=Math.cos(angle),sa=Math.sin(angle);const xx=x*ca+z*sa, zz=z*ca-x*sa;const ct=Math.cos(tilt),st=Math.sin(tilt);return {x:xx,y:y*ct-zz*st,z:y*st+zz*ct};}
function p(x,y,z,r,cx,cy){let v=rot(x,y,z);return{x:cx+v.x*r,y:cy-v.y*r,z:v.z};}
function draw(){rendered=true;ctx.clearRect(0,0,W,H);const mid=Math.min(W,H);const r=mid*.355,cx=W*.5,cy=H*.49;
// Soft atmospheric backdrop
let glow=ctx.createRadialGradient(cx,cy,r*.15,cx,cy,r*1.35);glow.addColorStop(0,'rgba(24,92,166,.18)');glow.addColorStop(.58,'rgba(23,67,133,.1)');glow.addColorStop(1,'rgba(17,50,103,0)');ctx.fillStyle=glow;ctx.beginPath();ctx.arc(cx,cy,r*1.35,0,TAU);ctx.fill();
const core=ctx.createRadialGradient(cx-r*.24,cy-r*.32,r*.06,cx,cy,r);core.addColorStop(0,'rgba(16,54,102,.6)');core.addColorStop(.72,'rgba(6,23,50,.48)');core.addColorStop(1,'rgba(12,40,81,.1)');ctx.fillStyle=core;ctx.beginPath();ctx.arc(cx,cy,r,0,TAU);ctx.fill();
ctx.strokeStyle='rgba(117,181,238,.18)';ctx.lineWidth=1;ctx.beginPath();ctx.arc(cx,cy,r,0,TAU);ctx.stroke();
// Backside longitudes and latitude lines, intentionally understated
ctx.lineWidth=.6;
for(let lng=0;lng<TAU;lng+=PI/6){for(let lat=-PI/2;lat<PI/2;lat+=.08){let a=p(Math.cos(lat)*Math.cos(lng),Math.sin(lat),Math.cos(lat)*Math.sin(lng),r,cx,cy);let b=p(Math.cos(lat+.08)*Math.cos(lng),Math.sin(lat+.08),Math.cos(lat+.08)*Math.sin(lng),r,cx,cy);if(a.z>.02&&b.z>.02){ctx.strokeStyle=`rgba(92,152,207,${.055+.065*a.z})`;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}}}
for(const lat of parallels){for(let lng=0;lng<TAU;lng+=.08){let a=p(Math.cos(lat)*Math.cos(lng),Math.sin(lat),Math.cos(lat)*Math.sin(lng),r,cx,cy),b=p(Math.cos(lat)*Math.cos(lng+.08),Math.sin(lat),Math.cos(lat)*Math.sin(lng+.08),r,cx,cy);if(a.z>.02&&b.z>.02){ctx.strokeStyle='rgba(91,152,209,.09)';ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}}}
// Bright, fine-grained dotted point cloud giving dimensionality.
for(let i=0;i<dots.length;i++){const v=dots[i],q=p(v.x,v.y,v.z,r,cx,cy);if(q.z<-.09)continue;const depth=(q.z+.12)/1.12;const a=.18+.67*depth;const size=(.38+.75*depth)*(mid<430?.82:1);ctx.fillStyle=i%13===0?`rgba(182,230,255,${a})`:`rgba(92,181,250,${a*.78})`;ctx.beginPath();ctx.arc(q.x,q.y,size,0,TAU);ctx.fill();}
// Independent orbital trajectories, subtle ellipse rings.
ctx.save();ctx.translate(cx,cy);ctx.rotate(-.27);ctx.scale(1,.31);ctx.beginPath();ctx.arc(0,0,r*1.33,0,TAU);ctx.strokeStyle='rgba(140,207,255,.38)';ctx.lineWidth=1.15;ctx.stroke();ctx.restore();
ctx.save();ctx.translate(cx,cy);ctx.rotate(.62);ctx.scale(1,.49);ctx.beginPath();ctx.arc(0,0,r*1.24,0,TAU);ctx.strokeStyle='rgba(115,167,213,.20)';ctx.lineWidth=.9;ctx.stroke();ctx.restore();
// Luminous orbit endpoints
let x=cx+Math.cos(angle*1.45+1.5)*r*1.21,y=cy+Math.sin(angle*1.45+1.5)*r*.44;ctx.shadowBlur=15;ctx.shadowColor='#9ce1ff';ctx.fillStyle='#b9eaff';ctx.beginPath();ctx.arc(x,y,2.7,0,TAU);ctx.fill();ctx.shadowBlur=0;
}
function animate(ts){raf=requestAnimationFrame(animate);if(document.hidden)return;let step=Math.min((ts-last)||16,48);last=ts;const paused=prefersReduced.matches||document.body.classList.contains('no-motion');if(!dragging&&!paused){angle+=step*.00013*(hover?.38:1);tilt+=(targetTilt-tilt)*.03;}if(!paused||!rendered)draw();}
function down(e){if(prefersReduced.matches||document.body.classList.contains('no-motion'))return;dragging=true;prevX=e.clientX;shell.setPointerCapture?.(e.pointerId)}
function move(e){if(dragging){angle+=(e.clientX-prevX)*.006;prevX=e.clientX;draw();} else {const rect=shell.getBoundingClientRect();targetTilt=-.23+((e.clientY-rect.top)/rect.height-.5)*.24;}}
function up(e){dragging=false;try{shell.releasePointerCapture(e.pointerId)}catch{}}
shell.addEventListener('pointerdown',down);shell.addEventListener('pointermove',move,{passive:true});shell.addEventListener('pointerup',up);shell.addEventListener('pointercancel',up);shell.addEventListener('pointerenter',()=>hover=true);shell.addEventListener('pointerleave',()=>{hover=false;targetTilt=-.23});
window.addEventListener('resize',resize,{passive:true});const observer=new ResizeObserver(resize);observer.observe(shell);resize();raf=requestAnimationFrame(animate);
})();
