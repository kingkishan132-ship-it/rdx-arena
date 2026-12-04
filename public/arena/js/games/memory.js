import {$,wait,shuffle} from "../util.js";import {burst,ring,flash,shake} from "../fx.js";
export const make=o=>root=>new Promise(res=>{
const SIZES=o.sizes,N=SIZES.length,VAL=o.val,SHOW=o.show,TL=o.time;let round=0,banked=0,risk=0,found=0,pat=[],ph="",dead=false,total=0,timer=0;const t0=Date.now();
root.innerHTML=`<div class="gm"><div class="gstats"><div><span>ROUND</span><b id="r">1/${N}</b></div><div><span>BANKED</span><b id="b">0</b></div><div><span>AT RISK</span><b id="k">0</b></div><div><span>TIME</span><b id="t">${TL}</b></div></div><div class="gbar"><i id="pg"></i></div><p class="gmsg" id="m"></p><div class="mgrid" id="g">${Array.from({length:25},(_,i)=>`<button class="tile" data-i="${i}" aria-label="Tile ${i+1}"><span class="in"><span class="f front"></span><span class="f back"></span></span></button>`).join("")}</div></div>`;
const g=$("#g",root),tiles=[...g.children],set=(i,v)=>{const e=$("#"+i,root);if(e)e.textContent=v},gone=()=>dead||!root.isConnected;
async function next(){ph="show";risk=0;found=0;set("k",0);const n=SIZES[round];total+=n;pat=shuffle([...Array(25).keys()]).slice(0,n);tiles.forEach(t=>t.className="tile");set("r",`${round+1}/${N}`);set("m","Memorise the glowing tiles");
pat.forEach((i,k)=>{tiles[i].style.setProperty("--d",k*70+"ms");tiles[i].classList.add("lit")});await wait(SHOW+n*70);if(gone())return;
tiles.forEach(t=>{t.style.setProperty("--d","0ms");t.classList.remove("lit")});await wait(450);if(gone())return;
ph="pick";g.classList.add("pick");set("m",`Find the pattern: 0/${n}`);let left=TL;set("t",left);clearInterval(timer);
timer=setInterval(()=>{if(gone()||ph!=="pick"){clearInterval(timer);return}left--;set("t",left);if(left<=0){clearInterval(timer);end("Time up")}},1000)}
g.onclick=async e=>{const t=e.target.closest(".tile");if(!t||ph!=="pick"||t.classList.contains("open"))return;const i=+t.dataset.i,r=t.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
if(pat.includes(i)){t.querySelector(".back").innerHTML='<span class="brain">\uD83E\uDDE0</span>';t.classList.add("ok","open");found++;risk+=VAL;set("k",risk);burst(x,y,14,150,130,4);set("m",`Find the pattern: ${found}/${pat.length}`);
if(found===pat.length){ph="bank";clearInterval(timer);g.classList.remove("pick");await wait(700);if(gone())return;banked+=risk;risk=0;set("b",banked);set("k",0);round++;$("#pg",root).style.width=round/N*100+"%";if(round>=N)return end("Cleared");await wait(600);if(!gone())next()}}
else{ph="boom";clearInterval(timer);g.classList.remove("pick");const b=t.querySelector(".back");b.textContent="\uD83D\uDCA3";t.classList.add("bomb","open");await wait(520);if(gone())return;b.innerHTML='<span class="blast">\uD83D\uDCA5</span>';t.classList.add("boom");flash();shake(root);ring(x,y,20,150);burst(x,y,70,5,50,8);navigator.vibrate&&navigator.vibrate([80,40,120]);end("Bomb",900)}};
async function end(why,d=900){dead=true;clearInterval(timer);if(!root.isConnected)return;pat.forEach(i=>{if(!tiles[i].classList.contains("open"))tiles[i].classList.add("miss")});set("m",why==="Bomb"?"Boom! Unbanked coins lost.":why==="Cleared"?"Every round cleared!":"Time is up!");await wait(d+800);
const correct=banked/VAL+(why==="Cleared"?0:found),accuracy=Math.min(100,Math.round(correct/total*100));
res({score:banked,accuracy,duration:Math.round((Date.now()-t0)/1000),coins:banked,xp:15+round*12+Math.round(accuracy/5),result:why==="Cleared"?"Matrix cleared":"Run ended",
breakdown:[`${round} of ${N} rounds cleared`,`${banked} coins banked (${VAL} per correct tile, secured per round)`,why==="Cleared"?"Perfect run: no bombs hit":why==="Bomb"?"Wrong tile: unbanked coins were lost":"Time ran out: unbanked coins were lost","XP = 15 + 12 per round + accuracy bonus"]})}
next()});
export const play=make({sizes:[4,5,5,6,7],val:10,show:2000,time:20});
export const vault=make({sizes:[6,7,7,8,9],val:15,show:1700,time:18});
export const neural=make({sizes:[8,9,10,11,12,13],val:25,show:1500,time:16});