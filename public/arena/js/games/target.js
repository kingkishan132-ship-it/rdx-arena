import {$,wait,rnd} from "../util.js";import {burst,shake} from "../fx.js";
export function play(root){return new Promise(res=>{
const DUR=30;let score=0,hits=0,miss=0,bad=0,rts=[],dead=false;const t0=Date.now();
root.innerHTML=`<div class="gm"><div class="gstats"><div><span>SCORE</span><b id="s">0</b></div><div><span>HITS</span><b id="h">0</b></div><div><span>TIME</span><b id="t">${DUR}</b></div></div><div class="gbar"><i id="pg" style="width:100%"></i></div><div class="arena" id="a"></div></div>`;
const A=$("#a",root),set=(i,v)=>{const e=$("#"+i,root);if(e)e.textContent=v};
function spawn(){if(dead||!root.isConnected)return;const el=(Date.now()-t0)/1000,life=Math.max(750,1400-el*18),red=Math.random()<.25,w=A.clientWidth,h=A.clientHeight,b=document.createElement("button");
b.className="tgt "+(red?"r":"g");b.textContent=red?"✖":"●";b.style.cssText=`left:${rnd(40,w-40)}px;top:${rnd(40,h-40)}px;--life:${life}ms`;b.setAttribute("aria-label",red?"Avoid":"Target");const born=Date.now();let done=false;
b.onpointerdown=e=>{if(done||dead)return;done=true;e.preventDefault();const r=b.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
if(red){bad++;score=Math.max(0,score-15);shake(A);burst(x,y,24,340,30,4)}else{const rt=Date.now()-born;rts.push(rt);hits++;score+=10+Math.max(0,Math.round((life-rt)/150));burst(x,y,18,150,100,4)}
b.remove();set("s",score);set("h",hits)};
A.appendChild(b);setTimeout(()=>{if(!done){done=true;if(!red)miss++;b.remove()}},life);setTimeout(spawn,Math.max(380,820-el*10))}
const iv=setInterval(()=>{if(!root.isConnected){dead=true;clearInterval(iv);return}const left=Math.max(0,DUR-(Date.now()-t0)/1000);set("t",Math.ceil(left));$("#pg",root).style.width=left/DUR*100+"%";if(left<=0){dead=true;clearInterval(iv);finish()}},100);
async function finish(){await wait(700);const tot=hits+miss+bad,accuracy=tot?Math.round(hits/tot*100):0,avg=rts.length?Math.round(rts.reduce((a,b)=>a+b,0)/rts.length):0;
res({score,accuracy,duration:DUR,coins:hits*4,xp:10+hits*2+(accuracy>=90&&hits>=8?10:0),result:"Time up",breakdown:[`${hits} targets hit, ${miss} missed, ${bad} red traps tapped`,`Average reaction time: ${avg} ms`,"Score = 10 + speed bonus per hit, minus 15 per trap","Coins = 4 per hit"]})}
spawn()})}