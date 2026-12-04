import {$,wait,rnd} from "../util.js";import {burst,shake} from "../fx.js";
export const make=o=>root=>new Promise(res=>{
const DUR=o.dur;let score=0,hits=0,miss=0,bad=0,rts=[],dead=false;const t0=Date.now();
root.innerHTML=`<div class="gm"><div class="gstats"><div><span>SCORE</span><b id="s">0</b></div><div><span>HITS</span><b id="h">0</b></div><div><span>TIME</span><b id="t">${DUR}</b></div></div><div class="gbar"><i id="pg" style="width:100%"></i></div><div class="arena" id="a"></div></div>`;
const A=$("#a",root);A.onpointerdown=e=>{if(e.target===A&&o.stray&&!dead){bad++;score=Math.max(0,score-o.stray);shake(A)}};const set=(i,v)=>{const e=$("#"+i,root);if(e)e.textContent=v};
function spawn(){if(dead||!root.isConnected)return;const el=(Date.now()-t0)/1000,life=Math.max(o.lmin,o.life-el*18),red=Math.random()<o.red,w=A.clientWidth,h=A.clientHeight,b=document.createElement("button");
b.className="tgt "+(red?"r":"g");b.textContent=red?"\u2716":"\u25CF";b.style.cssText=`width:${o.size}px;height:${o.size}px;margin:-${o.size/2}px;left:${rnd(40,w-40)}px;top:${rnd(40,h-40)}px;--life:${life}ms`;b.setAttribute("aria-label",red?"Avoid":"Target");const born=Date.now();let done=false;
b.onpointerdown=e=>{if(done||dead)return;done=true;e.preventDefault();const r=b.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
if(red){bad++;score=Math.max(0,score-o.pen);shake(A);burst(x,y,24,340,30,4)}else{const rt=Date.now()-born;rts.push(rt);hits++;score+=o.pts+Math.max(0,Math.round((life-rt)/150));burst(x,y,18,150,100,4)}
b.remove();set("s",score);set("h",hits)};
A.appendChild(b);setTimeout(()=>{if(!done){done=true;if(!red)miss++;b.remove()}},life);setTimeout(spawn,Math.max(o.smin,o.sp-el*10))}
const iv=setInterval(()=>{if(!root.isConnected){dead=true;clearInterval(iv);return}const left=Math.max(0,DUR-(Date.now()-t0)/1000);set("t",Math.ceil(left));$("#pg",root).style.width=left/DUR*100+"%";if(left<=0){dead=true;clearInterval(iv);finish()}},100);
async function finish(){await wait(700);const tot=hits+miss+bad,accuracy=tot?Math.round(hits/tot*100):0,avg=rts.length?Math.round(rts.reduce((a,b)=>a+b,0)/rts.length):0;
res({score,accuracy,duration:DUR,coins:hits*o.coin,xp:10+hits*o.xp+(accuracy>=90&&hits>=8?10:0),result:"Time up",breakdown:[`${hits} targets hit, ${miss} missed, ${bad} red traps tapped`,`Average reaction time: ${avg} ms`,`Score = ${o.pts} + speed bonus per hit, minus ${o.pen} per trap`,`Coins = ${o.coin} per hit`]})}
spawn()});
export const play=make({dur:30,size:64,red:.25,life:1400,lmin:750,pen:15,sp:820,smin:380,pts:10,coin:4,xp:2,stray:0});
export const precision=make({dur:35,size:40,red:.3,life:1100,lmin:620,pen:25,sp:760,smin:340,pts:20,coin:8,xp:4,stray:10});