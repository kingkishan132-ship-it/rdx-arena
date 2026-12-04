import {$,wait,rnd} from "../util.js";import {burst} from "../fx.js";
export const play=root=>new Promise(res=>{
const DUR=100,PZ=3;let pz=0,moves=0,par=0,score=0,eff=[],c=[],dead=false,lock=false;const t0=Date.now();
root.innerHTML=`<div class="gm"><div class="gstats"><div><span>PUZZLE</span><b id="pz">1/${PZ}</b></div><div><span>MOVES</span><b id="mv">0</b></div><div><span>SCORE</span><b id="s">0</b></div><div><span>TIME</span><b id="t">${DUR}</b></div></div><div class="gbar"><i id="pg" style="width:100%"></i></div><p class="gmsg">Turn every light OFF. A tap flips the tile and its neighbours.</p><div class="lgrid" id="lg">${Array.from({length:16},(_,i)=>`<button class="lt" data-i="${i}" aria-label="Light ${i+1}"></button>`).join("")}</div></div>`;
const set=(i,v)=>{const e=$("#"+i,root);if(e)e.textContent=v},B=[...$("#lg",root).children];
const press=i=>{const r=i>>2,k=i&3;[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{const y=r+a,x=k+b;if(y>=0&&y<4&&x>=0&&x<4)c[y*4+x]^=1})};
const draw=()=>B.forEach((b,i)=>b.classList.toggle("on",!!c[i]));
function setup(){par=4+pz*2;do{c=Array(16).fill(0);const s=new Set();while(s.size<par)s.add(rnd(0,15));s.forEach(press)}while(c.every(x=>!x));moves=0;lock=false;set("mv",0);set("pz",`${pz+1}/${PZ}`);draw()}
$("#lg",root).onclick=async e=>{const b=e.target.closest(".lt");if(!b||dead||lock)return;press(+b.dataset.i);moves++;set("mv",moves);draw();
if(c.every(x=>!x)){lock=true;eff.push(Math.min(1,par/moves));score+=100+Math.max(0,par*2-moves)*10;set("s",score);const r=b.getBoundingClientRect();burst(r.left+r.width/2,r.top,40,150,150,6);pz++;if(pz>=PZ){dead=true;return finish()}await wait(700);if(!dead)setup()}};
const iv=setInterval(()=>{if(!root.isConnected){dead=true;clearInterval(iv);return}const l=Math.max(0,DUR-(Date.now()-t0)/1000);set("t",Math.ceil(l));$("#pg",root).style.width=l/DUR*100+"%";if(l<=0&&!dead){dead=true;finish()}},200);
async function finish(){clearInterval(iv);await wait(600);while(eff.length<PZ)eff.push(0);const accuracy=Math.round(eff.reduce((a,b)=>a+b,0)/PZ*100);
res({score,accuracy,duration:Math.round((Date.now()-t0)/1000),coins:Math.round(score/8),xp:15+pz*20+Math.round(accuracy/4),result:pz>=PZ?"All puzzles solved":"Time up",breakdown:[`${pz} of ${PZ} puzzles solved`,"Accuracy = best possible moves divided by your moves","Score = 100 per puzzle + bonus for fewer moves"]})}
setup()});