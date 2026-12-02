
import {RM} from "./util.js";
const cv=document.getElementById("fx"),ctx=cv.getContext("2d");let P=[],R=[],raf=0;
function size(){const d=Math.min(2,devicePixelRatio||1);cv.width=innerWidth*d;cv.height=innerHeight*d;ctx.setTransform(d,0,0,d,0,0)}addEventListener("resize",size);size();
function loop(){ctx.clearRect(0,0,innerWidth,innerHeight);
R=R.filter(r=>{r.t++;if(r.t<0)return true;const q=r.t/50;if(q>=1)return false;ctx.beginPath();ctx.arc(r.x,r.y,8+q*r.R,0,6.283);ctx.strokeStyle=`hsla(${r.h},95%,65%,${(1-q)*.85})`;ctx.lineWidth=4*(1-q)+.5;ctx.stroke();return true});
P=P.filter(p=>{p.l++;if(p.l>p.m)return false;const a=1-p.l/p.m;p.x+=p.vx;p.y+=p.vy;if(p.k){p.vy+=.12;p.r+=p.vr;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.fillStyle=`hsl(${p.h},85%,62%)`;ctx.globalAlpha=Math.min(1,a*2);ctx.fillRect(-4,-2,8,4);ctx.restore();ctx.globalAlpha=1}
else{p.vx*=.97;p.vy*=.97;ctx.globalCompositeOperation="lighter";ctx.fillStyle=`hsla(${p.h},95%,60%,${a})`;ctx.beginPath();ctx.arc(p.x,p.y,p.s*a+.3,0,6.283);ctx.fill();ctx.globalCompositeOperation="source-over"}return true});
raf=(P.length||R.length)?requestAnimationFrame(loop):0}
const kick=()=>{if(!raf)raf=requestAnimationFrame(loop)};
export function burst(x,y,n=40,h0=200,hr=120,sp=6){if(RM)return;for(let i=0;i<n;i++){const a=Math.random()*6.283,v=1+Math.random()*sp;P.push({k:0,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:0,m:35+Math.random()*30,s:1.5+Math.random()*2.5,h:h0+Math.random()*hr})}kick()}
export function ring(x,y,h=260,Rr=150){if(RM)return;for(let i=0;i<3;i++)R.push({x,y,t:-i*10,R:Rr+i*50,h:h+i*30});kick()}
export function confetti(){if(RM)return;for(let i=0;i<110;i++)P.push({k:1,x:Math.random()*innerWidth,y:-10,vx:(Math.random()-.5)*3,vy:2+Math.random()*4,l:0,m:120+Math.random()*60,r:Math.random()*6,vr:(Math.random()-.5)*.4,h:Math.random()*360});kick()}
export function flash(){const e=document.getElementById("flash");e.classList.remove("on");void e.offsetWidth;e.classList.add("on")}
export function shake(el){el.classList.remove("shake");void el.offsetWidth;el.classList.add("shake")}
