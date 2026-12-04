import {$,wait,rnd} from "../util.js";import {burst,shake} from "../fx.js";
export const make=o=>root=>new Promise(res=>{
const DUR=o.dur;let score=0,hits=0,miss=0,bad=0,rts=[],dead=false,cur=null;const t0=Date.now();
root.innerHTML=`<div class="gm"><div class="gstats"><div><span>SCORE</span><b id="s">0</b></div><div><span>HITS</span><b id="h">0</b></div><div><span>TIME</span><b id="t">${DUR}</b></div></div><div class="gbar"><i id="pg" style="width:100%"></i></div><p class="gmsg">Tap on GREEN only. Never tap RED or early.</p><button class="pad" id="p" aria-label="Reaction pad"><span id="pt">Get ready\u2026</span></button></div>`;
const P=$("#p",root),set=(i,v)=>{const e=$("#"+i,root);if(e)e.textContent=v},gone=()=>dead||!root.isConnected;
const show=(c,t)=>{P.className="pad "+c;set("pt",t)};
P.onpointerdown=e=>{e.preventDefault();if(gone())return;const r=P.getBoundingClientRect(),x=e.clientX||r.left+r.width/2,y=e.clientY||r.top+r.height/2;
if(cur&&!cur.done&&cur.type==="go"){cur.done=true;const rt=Date.now()-cur.born;rts.push(rt);hits++;score+=o.pts+Math.max(0,Math.round((cur.win-rt)/40));burst(x,y,22,150,100,5);show("go","\u26A1 "+rt+" ms")}
else if(!cur||cur.type==="stop"){if(cur)cur.done=true;bad++;score=Math.max(0,score-o.pen);shake(P);burst(x,y,20,340,30,4);show("stop",cur?"Trap!":"Too early!")}
set("s",score);set("h",hits)};
async function cycle(){while(!gone()){cur=null;if(!P.classList.contains("stop")&&!P.classList.contains("go"))show("","Wait\u2026");await wait(rnd(800,1700));if(gone())return;show("","Wait\u2026");await wait(rnd(300,900));if(gone())return;
const el=(Date.now()-t0)/1000,type=Math.random()<o.stop?"stop":"go",win=Math.max(o.wmin,o.win-el*10);cur={type,born:Date.now(),done:false,win};show(type,type==="go"?"TAP!":"WAIT");
const lim=type==="go"?win:850;while(!cur.done&&Date.now()-cur.born<lim&&!gone())await wait(20);if(type==="go"&&!cur.done)miss++;if(!cur.done){cur.done=true}await wait(type==="go"&&cur.done?500:200)}}
const iv=setInterval(()=>{if(!root.isConnected){dead=true;clearInterval(iv);return}const left=Math.max(0,DUR-(Date.now()-t0)/1000);set("t",Math.ceil(left));$("#pg",root).style.width=left/DUR*100+"%";if(left<=0){dead=true;clearInterval(iv);finish()}},100);
async function finish(){await wait(500);const tot=hits+miss+bad,accuracy=tot?Math.round(hits/tot*100):0,avg=rts.length?Math.round(rts.reduce((a,b)=>a+b,0)/rts.length):0;
res({score,accuracy,duration:DUR,coins:hits*o.coin,xp:10+hits*o.xp+(accuracy>=90&&hits>=6?10:0),result:"Time up",breakdown:[`${hits} correct taps, ${miss} missed, ${bad} traps or early taps`,`Average reaction time: ${avg} ms`,`Score = ${o.pts} + speed bonus per hit, minus ${o.pen} per mistake`,`Coins = ${o.coin} per hit`]})}
cycle()});
export const reflex=make({dur:35,stop:.35,win:900,wmin:450,pts:15,pen:20,coin:6,xp:3});