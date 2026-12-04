import {$,wait,rnd,shuffle} from "../util.js";import {burst,shake} from "../fx.js";
export function play(root){return new Promise(res=>{
const DUR=45;let score=0,ok=0,n=0,streak=0,best=0,qs=0,dead=false,ans=0,lock=false,tt=0;const t0=Date.now();
root.innerHTML=`<div class="gm"><div class="gstats"><div><span>SCORE</span><b id="s">0</b></div><div><span>STREAK</span><b id="st">0</b></div><div><span>TIME</span><b id="t">${DUR}</b></div></div><div class="gbar"><i id="pg" style="width:100%"></i></div><div class="qcard"><div class="qt" id="q"></div></div><div class="opts" id="o"></div></div>`;
const set=(i,v)=>{const e=$("#"+i,root);if(e)e.textContent=v};
function gen(){const lv=Math.min(4,Math.floor(ok/4)),ops=lv<1?["+","-"]:lv<3?["+","-","\u00D7"]:["+","-","\u00D7","\u00F7"],op=ops[rnd(0,ops.length-1)];let a,b,r;
if(op==="+"){a=rnd(5,20+lv*30);b=rnd(5,20+lv*30);r=a+b}else if(op==="-"){a=rnd(15,40+lv*40);b=rnd(3,a-1);r=a-b}else if(op==="\u00D7"){a=rnd(2,6+lv*2);b=rnd(2,9+lv);r=a*b}else{b=rnd(2,9);r=rnd(2,9+lv*2);a=b*r}
const s=new Set([r]);while(s.size<4){const d=r+rnd(-10,10);if(d>=0)s.add(d)}return{text:`${a} ${op} ${b} = ?`,r,opts:shuffle([...s])}}
function ask(){const q=gen();ans=q.r;lock=false;qs=Date.now();const e=$("#q",root);e.style.animation="none";void e.offsetWidth;e.style.animation="";e.textContent=q.text;
$("#o",root).innerHTML=q.opts.map(v=>`<button data-v="${v}">${v}</button>`).join("")}
$("#o",root).onclick=async e=>{const b=e.target.closest("button");if(!b||lock||dead)return;lock=true;n++;const v=+b.dataset.v,r=b.getBoundingClientRect();
if(v===ans){ok++;streak++;best=Math.max(best,streak);tt+=Date.now()-qs;score+=10+Math.max(0,Math.round(5-(Date.now()-qs)/1000))+(streak>=5?5:0);b.classList.add("good");burst(r.left+r.width/2,r.top,16,140,100,4)}
else{streak=0;b.classList.add("bad");[...$("#o",root).children].find(x=>+x.dataset.v===ans).classList.add("good");shake($("#o",root))}
set("s",score);set("st",streak>=3?streak+" \uD83D\uDD25":streak);await wait(380);if(!dead&&root.isConnected)ask()};
const iv=setInterval(()=>{if(!root.isConnected){dead=true;clearInterval(iv);return}const left=Math.max(0,DUR-(Date.now()-t0)/1000);set("t",Math.ceil(left));$("#pg",root).style.width=left/DUR*100+"%";
if(left<=0){dead=true;clearInterval(iv);finish()}},100);
async function finish(){await wait(300);const accuracy=n?Math.round(ok/n*100):0,avg=ok?(tt/ok/1000).toFixed(1):"0";
res({score,accuracy,duration:DUR,coins:ok*5,xp:10+ok*3+(accuracy>=90&&n>=8?10:0),result:"Time up",breakdown:[`${ok} correct out of ${n} answered`,`Average correct answer time: ${avg}s`,`Best streak: ${best}`,"Score = 10 per correct + speed bonus + streak bonus","Coins = 5 per correct answer"]})}
ask()})}