// Stars drift and link up like a network topology; the cursor acts as an extra node.
const c=document.getElementById('sky'),x=c.getContext('2d');
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let W,H,N=[],m={x:-999,y:-999};
const size=()=>{const d=devicePixelRatio||1;W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);
 N=Array.from({length:Math.min(110,Math.round(W*H/16000))},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25,r:Math.random()*1.4+.4}))};
addEventListener('resize',size);addEventListener('pointermove',e=>{m.x=e.clientX;m.y=e.clientY});
const link=(a,b,max,col)=>{const d=Math.hypot(a.x-b.x,a.y-b.y);if(d<max){x.strokeStyle=`rgba(${col},${(1-d/max)*.35})`;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}};
const frame=()=>{x.clearRect(0,0,W,H);
 for(const a of N){if(!still){a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1}
  x.fillStyle='rgba(232,236,245,.8)';x.beginPath();x.arc(a.x,a.y,a.r,0,7);x.fill();
  link(a,m,170,'56,225,255');
  for(const b of N)if(a<b)link(a,b,120,'139,148,171')}
 if(!still)requestAnimationFrame(frame)};
size();frame();
